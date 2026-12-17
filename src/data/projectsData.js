export const DEVOPS_PROJECTS = [
  {
    id: 'expresshub',
    index: '01',
    title: 'ExpressHub: DevSecOps and Terraform platform',
    status: 'Public repo',
    statusTone: 'success',
    domain: 'AWS · Terraform · Jenkins · Observability',
    repoUrl: 'https://github.com/poVvisal/ExpressHub',
    diagramId: 'expresshub',
    summary:
      'AWS deployment pipeline built with modular Terraform, S3 remote state locking in DynamoDB, Jenkins quality gates, and Prometheus/Grafana host monitoring.',
    tags: [
      'Terraform',
      'AWS EC2',
      'S3 & DynamoDB',
      'Jenkins',
      'SonarQube',
      'Trivy',
      'Prometheus',
      'Grafana',
    ],
    architecture: {
      overview:
        'A push to main triggers Jenkins. The pipeline runs SonarQube static analysis and Trivy scans before anything reaches DockerHub. Terraform provisions the VPC, security groups, scoped IAM roles, and EC2 hosts against a remote S3 backend locked by DynamoDB. After rollout, automated SSH and HTTP checks confirm containers are reachable while Prometheus scrapes metrics into Grafana.',
      steps: [
        { code: '01', label: 'CI gate', detail: 'Jenkins runs SonarQube checks and Trivy scans on push to main.' },
        { code: '02', label: 'Provision', detail: 'Terraform configures the VPC, security groups, IAM roles, and EC2 instances.' },
        { code: '03', label: 'Deploy', detail: 'Docker containers roll out across EC2 nodes with automated SSH and HTTP checks.' },
        { code: '04', label: 'Observe', detail: 'Prometheus collects host and service metrics for Grafana dashboards.' },
      ],
    },
    controls: [
      {
        title: 'Remote state with DynamoDB lock',
        scope: 'Terraform backend',
        enforcement: 'Serialized apply',
        detail:
          'State lives in S3 instead of local disks. DynamoDB holds a lock during every apply so concurrent runs cannot corrupt infrastructure state.',
      },
      {
        title: 'Pre-registry scan gates',
        scope: 'Jenkins CI/CD',
        enforcement: 'Blocks push',
        detail:
          'SonarQube checks static code quality while Trivy scans source files and compiled container images. Failing builds stop before DockerHub publication.',
      },
      {
        title: 'IaC network and IAM boundaries',
        scope: 'AWS VPC & IAM',
        enforcement: 'Version controlled',
        detail:
          'Security group rules and scoped IAM permissions live in Terraform modules rather than manual AWS console clicks.',
      },
      {
        title: 'Post-deploy reachability checks',
        scope: 'EC2 runtime',
        enforcement: 'Automated probe',
        detail:
          'Every rollout runs SSH and HTTP checks against live containers. Prometheus and Grafana track node health and uptime afterward.',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'Store Terraform state in S3 with DynamoDB locking',
        why: 'Local state files break across laptops and invite overlapping writes. Remote state makes every change predictable across machines.',
        tradeoff: 'You have to bootstrap the S3 bucket and DynamoDB table before the main stack runs.',
      },
      {
        id: 'ADR-02',
        decision: 'Block DockerHub pushes behind SonarQube and Trivy',
        why: 'Bad builds fail visibly inside Jenkins instead of landing in the registry or on EC2 hosts.',
        tradeoff: 'Builds take longer, and you have to keep a SonarQube server running next to Jenkins.',
      },
      {
        id: 'ADR-03',
        decision: 'Run Docker on Terraform EC2 nodes instead of EKS',
        why: 'Direct VPC and EC2 provisioning keeps lab AWS bills low and forces hands-on Linux and Docker host work.',
        tradeoff: 'No Kubernetes pod rescheduling or GitOps reconciliation out of the box.',
      },
    ],
  },
  {
    id: 'supply-chain-gate',
    index: '02',
    title: 'Zero-Trust Supply Chain Gate',
    status: 'Public repo',
    statusTone: 'success',
    domain: 'K3s · Kyverno · Trivy · Admission Control',
    repoUrl: 'https://github.com/poVvisal/zero-trust-supply-chain',
    diagramId: 'supply-chain',
    summary:
      'Build-time CVE scanning and K3s admission rules that block unsigned, floating-tag, or high-severity container images before Kubernetes schedules a pod.',
    tags: ['K3s', 'Kyverno', 'Trivy', 'GitHub Actions', 'Docker'],
    architecture: {
      overview:
        'Build checks and cluster admission run as separate boundaries. GitHub Actions builds digest-pinned Docker images and fails the workflow if Trivy finds High or Critical CVEs. Inside the local K3s cluster, Kyverno inspects every pod manifest at the API server so even a manual kubectl apply cannot slip past policy.',
      steps: [
        { code: '01', label: 'Build', detail: 'GitHub Actions builds the Docker image and records its immutable digest.' },
        { code: '02', label: 'Scan', detail: 'Trivy scans repository files and image layers for High or Critical CVEs.' },
        { code: '03', label: 'Publish', detail: 'Passing OCI artifacts push to the container registry.' },
        { code: '04', label: 'Admit', detail: 'Kyverno ClusterPolicies check image digests and non-root rules at the K3s API server.' },
      ],
    },
    controls: [
      {
        title: 'API server admission checks',
        scope: 'K3s + Kyverno',
        enforcement: 'Rejected on apply',
        detail:
          'Kyverno blocks pods with mutable :latest tags, privileged root contexts, or unverified image references before kube-scheduler assigns a node.',
      },
      {
        title: 'CI vulnerability gate',
        scope: 'GitHub Actions + Trivy',
        enforcement: 'Fails workflow',
        detail:
          'Trivy scans both repository source files and compiled container layers on push. Any High or Critical CVE stops publication.',
      },
      {
        title: 'Digest-pinned deployments',
        scope: 'OCI registry',
        enforcement: 'Immutable refs',
        detail:
          'Manifests reference cryptographic image digests instead of floating tags. The exact artifact scanned in CI is the one K3s pulls.',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'Choose Kyverno on K3s over OPA Gatekeeper',
        why: 'Kyverno policies are plain Kubernetes YAML, so you do not need Rego for cluster admission rules. K3s keeps control-plane memory low on a single host.',
        tradeoff: 'Complex policy logic outside Kubernetes is less expressive than Rego in OPA.',
      },
      {
        id: 'ADR-02',
        decision: 'Enforce policy in CI and again at cluster admission',
        why: 'Trivy catches bad images fast during builds. Kyverno stays independent of CI so manual kubectl apply commands cannot bypass security rules.',
        tradeoff: 'Policy changes must be updated in both the workflow file and the ClusterPolicy manifests.',
      },
    ],
  },
  {
    id: 'ai-sre-lab',
    index: '03',
    title: 'AI SRE Triage Agent on K3s',
    status: 'Read-only lab',
    statusTone: 'neutral',
    domain: 'K3s · Python · RBAC · Incident Triage',
    repoUrl: null,
    diagramId: 'ai-sre',
    summary:
      'Local K3s diagnostics lab written in Python. A read-only watcher captures CrashLoopBackOff, OOMKilled, and probe failures, pulls bounded pod logs, and drafts triage notes for manual review.',
    tags: ['K3s', 'Kubernetes', 'Python', 'RBAC', 'LLM Triage'],
    architecture: {
      overview:
        'A Python watcher connects to a local K3s sandbox through a ServiceAccount limited to get, list, and watch verbs. When a pod hits a failure state, the script pulls recent events and a short tail of container logs. It sends that context to an LLM step that prints likely causes and suggested kubectl checks for a human operator.',
      steps: [
        { code: '01', label: 'Watch', detail: 'Python client listens for CrashLoopBackOff, OOMKilled, and probe failures.' },
        { code: '02', label: 'Collect', detail: 'Script fetches the pod spec, recent events, and a bounded container log tail.' },
        { code: '03', label: 'Triage', detail: 'Failure context passes into a structured prompt to summarize likely root causes.' },
        { code: '04', label: 'Review', detail: 'Tool outputs a read-only triage report with manual kubectl commands.' },
      ],
    },
    controls: [
      {
        title: 'Strict read-only RBAC',
        scope: 'K3s ServiceAccount',
        enforcement: 'get / list / watch only',
        detail:
          'The watcher has zero create, patch, or delete permissions on pods, deployments, or cluster config.',
      },
      {
        title: 'Manual remediation boundary',
        scope: 'Triage output',
        enforcement: 'No auto-writes',
        detail:
          'The tool prints root-cause hypotheses and inspection commands only. An engineer checks the evidence and applies any fix by hand.',
      },
      {
        title: 'Failure-scoped log collection',
        scope: 'Local K3s sandbox',
        enforcement: 'Bounded context',
        detail:
          'Logs and events are fetched only when a failure event fires inside an isolated local cluster, away from production workloads.',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'Keep the agent strictly read-only',
        why: 'Letting an LLM mutate a cluster from partial logs carries a large blast radius. Read-only triage speeds up investigation without write risk.',
        tradeoff: 'An operator still has to verify the diagnosis and edit manifests or memory limits manually.',
      },
      {
        id: 'ADR-02',
        decision: 'Test failure drills on single-node K3s',
        why: 'K3s exposes standard Kubernetes APIs and RBAC with low host overhead, so CrashLoopBackOff and OOM drills are repeatable on one machine.',
        tradeoff: 'A single-node lab cannot reproduce multi-zone network splits or cloud load balancer edge cases.',
      },
    ],
  },
];

export const SUB_SYSTEMS = [
  {
    id: 'lemme-grab-dat',
    badge: 'Sub-system · Browser extension',
    meta: 'Chrome · Edge · Firefox (140+) · Manifest V3',
    title: 'lemme-grab-dat: Telegram WebK Media Downloader',
    summary:
      'Chrome, Edge, and Firefox extension for downloading restricted and unrestricted media on Telegram WebK via the media viewer, right-click menu, or batch selection.',
    repoUrl: 'https://github.com/poVvisal/lemme-grab-dat',
    releasesUrl: 'https://github.com/poVvisal/lemme-grab-dat/releases/latest',
    tags: ['Manifest V3', 'Chrome / Edge', 'Firefox', 'Telegram WebK', 'GitHub Releases'],
  },
];

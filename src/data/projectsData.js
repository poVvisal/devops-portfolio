const PROJECTS_EN = [
  {
    id: 'expresshub',
    slug: 'expresshub',
    index: '01',
    shortTitle: 'ExpressHub',
    title: 'ExpressHub: DevSecOps and Terraform platform',
    status: 'Public repo',
    statusTone: 'success',
    categories: ['Cloud Infra', 'DevSecOps'],
    domain: 'AWS · Terraform · Jenkins · Observability',
    repoUrl: 'https://github.com/poVvisal/ExpressHub',
    diagramId: 'expresshub',
    cardBullets: [
      'Automates AWS network and server setup from code—no manual console clicks.',
      'Scans code and containers automatically, blocking risky builds before release.',
      'Tracks server uptime and container health on live monitoring dashboards.',
    ],
    cardTags: ['AWS', 'Terraform', 'Jenkins', 'Grafana'],
    summary:
      'An automated AWS deployment platform that builds cloud infrastructure from code, blocks insecure releases before they ship, and monitors live server health.',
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
    slug: 'supply-chain-gate',
    index: '02',
    shortTitle: 'Zero-Trust Supply Chain Gate',
    title: 'Zero-Trust Supply Chain Gate',
    status: 'Public repo',
    statusTone: 'success',
    categories: ['Security', 'Kubernetes'],
    domain: 'K3s · Kyverno · Trivy · Admission Control',
    repoUrl: 'https://github.com/poVvisal/zero-trust-supply-chain',
    diagramId: 'supply-chain',
    cardBullets: [
      'Scans software packages during build and stops critical security flaws early.',
      'Enforces cluster rules that reject unverified or unsafe apps—even manual deploys.',
      'Pins exact verified builds so nothing can be swapped between test and live.',
    ],
    cardTags: ['K3s', 'Kyverno', 'Trivy', 'GitHub Actions'],
    summary:
      'A two-layer container security gate that scans software during builds and blocks unverified or high-risk images at the Kubernetes cluster boundary.',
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
    id: 'loan-prediction',
    slug: 'loan-prediction',
    index: '03',
    shortTitle: 'Loan Approval Predictor',
    title: 'Loan Approval Predictor: FastAPI & Stacking ML',
    status: 'Public repo',
    statusTone: 'success',
    categories: ['AI / ML', 'Full-Stack'],
    domain: 'FastAPI · scikit-learn · Vercel · Render',
    repoUrl: 'https://github.com/poVvisal/loan-approval-predict',
    liveUrl: 'https://loan-predict.visalpov.cv/',
    diagramId: 'loan-prediction',
    cardBullets: [
      'Live web app that scores single or batch loan applications in seconds.',
      'Combines four machine-learning models for 98.1% test accuracy.',
      'Protected API with rate limits, strict validation, and smooth wake-up handling.',
    ],
    cardTags: ['FastAPI', 'Python', 'scikit-learn', 'Vite'],
    summary:
      'A live credit-scoring web app pairing a fast edge frontend with a guarded Python API running a 4-model machine-learning ensemble.',
    tags: [
      'FastAPI',
      'scikit-learn',
      'Python',
      'Pydantic v2',
      'Vite',
      'Vercel',
      'Render',
      'REST API',
    ],
    architecture: {
      overview:
        'A static Vite frontend on Vercel polls GET /health to wake the free-tier Render backend from cold starts, then submits applicant features to POST /predict or POST /predict/batch. FastAPI validates payloads with Pydantic v2, enforces per-IP sliding-window rate limits and a 1 MiB body cap, and scores four joblib-serialized scikit-learn pipelines in a single uvicorn worker.',
      steps: [
        { code: '01', label: 'Edge UI', detail: 'Vite app on Vercel polls /health during cold starts and formats single or batch requests.' },
        { code: '02', label: 'Validate', detail: 'FastAPI middleware checks 1 MiB max body size, CORS origins, and per-IP rate limits.' },
        { code: '03', label: 'Infer', detail: 'Stacking meta-classifier combines Random Forest, Gradient Boosting, and Decision Tree pipelines.' },
        { code: '04', label: 'Respond', detail: 'API returns approval probability, threshold decision, and X-Request-ID envelope on errors.' },
      ],
    },
    controls: [
      {
        title: 'Per-IP sliding-window rate limit',
        scope: 'FastAPI middleware',
        enforcement: '60 req / 60s (429)',
        detail:
          'Tracks client requests in an in-memory sliding window on /predict endpoints and returns a structured 429 rate_limit_exceeded envelope when exceeded.',
      },
      {
        title: 'Strict payload & schema guards',
        scope: 'Pydantic v2 + ASGI',
        enforcement: '413 / 415 / 422',
        detail:
          'Rejects bodies over 1 MiB, non-JSON content types, NaN values, unknown fields, and out-of-range inputs before they reach scikit-learn.',
      },
      {
        title: 'Unified JSON error envelope',
        scope: 'API error handling',
        enforcement: 'X-Request-ID',
        detail:
          'Every non-2xx response returns a consistent JSON structure with error code, path, and request ID without leaking Python tracebacks.',
      },
      {
        title: 'Cold-start health handshake',
        scope: 'Vercel <-> Render',
        enforcement: 'GET /health probe',
        detail:
          'Frontend polls /health until model_loaded is true so Render free-tier sleep delays are surfaced cleanly instead of failing the first prediction.',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'Decouple Vite frontend on Vercel from FastAPI backend on Render',
        why: 'Separates static asset delivery at the edge from Python ML dependencies, keeping deployments independent and free-tier friendly.',
        tradeoff: 'Requires explicit CORS configuration (ALLOWED_ORIGINS) and handling 30-60s Render free-tier cold starts.',
      },
      {
        id: 'ADR-02',
        decision: 'Run a single uvicorn worker with preloaded joblib pipelines',
        why: 'Loading all four scikit-learn pipelines once at startup keeps RAM within 1 GiB free-tier limits on Render and small EC2 instances.',
        tradeoff: 'Inference throughput is bounded to one process; scaling concurrency requires multiple replicas or workers.',
      },
    ],
  },
];

const PROJECTS_KM = [
  {
    id: 'expresshub',
    slug: 'expresshub',
    index: '01',
    shortTitle: 'ExpressHub',
    title: 'ExpressHub៖ ប្រព័ន្ធ DevSecOps និង Terraform',
    status: 'កូដសាធារណៈ',
    statusTone: 'success',
    categories: ['ហេដ្ឋារចនាសម្ព័ន្ធ Cloud', 'DevSecOps'],
    domain: 'AWS · Terraform · Jenkins · Observability',
    repoUrl: 'https://github.com/poVvisal/ExpressHub',
    diagramId: 'expresshub',
    cardBullets: [
      'បង្កើតបណ្តាញ និងម៉ាស៊ីន AWS ដោយស្វ័យប្រវត្តិតាមកូដ មិនចាំបាច់ចុចកែដៃ។',
      'ស្កេនកូដ និង Container ស្វ័យប្រវត្តិ ដើម្បីរារាំងកូដមានហានិភ័យមុនដាក់ប្រើ។',
      'តាមដានស្ថានភាពម៉ាស៊ីន និង Container ផ្ទាល់លើផ្ទាំង Dashboard។',
    ],
    cardTags: ['AWS', 'Terraform', 'Jenkins', 'Grafana'],
    summary:
      'ប្រព័ន្ធដាក់ពង្រាយ AWS ស្វ័យប្រវត្តិដែលបង្កើតហេដ្ឋារចនាសម្ព័ន្ធតាមកូដ រារាំង Build មិនមានសុវត្ថិភាព និងតាមដានសុខភាពម៉ាស៊ីនផ្ទាល់។',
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
        'ការ Push ទៅ main នឹងចាប់ផ្តើម Jenkins ដោយស្វ័យប្រវត្តិ។ Pipeline ដំណើរការ SonarQube និងស្កេនដោយ Trivy មុននឹងផ្ញើ Image ទៅ DockerHub។ Terraform បង្កើត VPC, Security Groups, IAM Roles មានដែនកំណត់ និងម៉ាស៊ីន EC2 ដោយប្រើ S3 Remote State ដែលមាន DynamoDB Lock។ បន្ទាប់ពីដាក់ពង្រាយ ការត្រួតពិនិត្យ SSH និង HTTP បញ្ជាក់ថា Container ដំណើរការល្អ ខណៈ Prometheus ប្រមូលទិន្នន័យបង្ហាញលើ Grafana។',
      steps: [
        { code: '01', label: 'ការត្រួតពិនិត្យ CI', detail: 'Jenkins ដំណើរការ SonarQube និងស្កេនដោយ Trivy ពេល Push ទៅ main។' },
        { code: '02', label: 'ការបង្កើតហេដ្ឋារចនាសម្ព័ន្ធ', detail: 'Terraform កំណត់រចនាសម្ព័ន្ធ VPC, Security Groups, IAM Roles និងម៉ាស៊ីន EC2។' },
        { code: '03', label: 'ការដាក់ពង្រាយ', detail: 'ដាក់ពង្រាយ Docker Container លើម៉ាស៊ីន EC2 ជាមួយការត្រួតពិនិត្យ SSH និង HTTP ស្វ័យប្រវត្តិ។' },
        { code: '04', label: 'ការតាមដាន', detail: 'Prometheus ប្រមូលទិន្នន័យម៉ាស៊ីន និងសេវាកម្មបង្ហាញលើផ្ទាំង Grafana។' },
      ],
    },
    controls: [
      {
        title: 'S3 Remote State និង DynamoDB Lock',
        scope: 'Terraform backend',
        enforcement: 'អនុវត្តម្តងមួយ',
        detail:
          'ឯកសារ State ត្រូវបានរក្សាទុកក្នុង S3 ជំនួសឱ្យម៉ាស៊ីនផ្ទាល់ខ្លួន។ DynamoDB ចាក់សោរាល់ពេល Apply ដើម្បីការពារការដំណើរការព្រមគ្នាដែលធ្វើឱ្យខូច State។',
      },
      {
        title: 'ការស្កេនមុនផ្ញើទៅ Registry',
        scope: 'Jenkins CI/CD',
        enforcement: 'រារាំងការ Push',
        detail:
          'SonarQube ពិនិត្យគុណភាពកូដ ហើយ Trivy ស្កេនឯកសារកូដ និង Container Image។ Build ដែលមិនឆ្លងកាត់នឹងត្រូវបញ្ឈប់មុនផ្ញើទៅ DockerHub។',
      },
      {
        title: 'ព្រំដែនបណ្តាញ និង IAM ក្នុង IaC',
        scope: 'AWS VPC & IAM',
        enforcement: 'គ្រប់គ្រងដោយកូដ',
        detail:
          'ច្បាប់ Security Group និងសិទ្ធិ IAM ដែលមានដែនកំណត់ត្រូវបានសរសេរក្នុងម៉ូឌុល Terraform ជំនួសឱ្យការចុចកែដៃក្នុង AWS Console។',
      },
      {
        title: 'ការផ្ទៀងផ្ទាត់ក្រោយដាក់ពង្រាយ',
        scope: 'EC2 runtime',
        enforcement: 'ត្រួតពិនិត្យស្វ័យប្រវត្តិ',
        detail:
          'រាល់ការដាក់ពង្រាយត្រូវពិនិត្យ SSH និង HTTP លើ Container ផ្ទាល់។ បន្ទាប់មក Prometheus និង Grafana តាមដានស្ថានភាពម៉ាស៊ីន និងពេលដំណើរការ។',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'រក្សាទុក Terraform State ក្នុង S3 ជាមួយ DynamoDB Lock',
        why: 'ឯកសារ State ក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួនងាយមានបញ្ហាពេលប្រើម៉ាស៊ីនច្រើន និងអាចសរសេរជាន់គ្នា។ Remote State ធ្វើឱ្យការផ្លាស់ប្តូរមានស្ថិរភាពគ្រប់ម៉ាស៊ីន។',
        tradeoff: 'ត្រូវបង្កើត S3 Bucket និងតារាង DynamoDB ជាមុនសិន មុននឹងដំណើរការ Stack មេ។',
      },
      {
        id: 'ADR-02',
        decision: 'រារាំងការ Push ទៅ DockerHub ដោយ SonarQube និង Trivy',
        why: 'Build ដែលមានបញ្ហានឹងបរាជ័យភ្លាមក្នុង Jenkins ជំនួសឱ្យការធ្លាក់ចូល Registry ឬម៉ាស៊ីន EC2។',
        tradeoff: 'ពេល Build យូរជាងមុន ហើយត្រូវថែទាំម៉ាស៊ីន SonarQube មួយទៀតជាប់ជាមួយ Jenkins។',
      },
      {
        id: 'ADR-03',
        decision: 'ដំណើរការ Docker លើម៉ាស៊ីន EC2 ជំនួស EKS',
        why: 'ការបង្កើត VPC និង EC2 ផ្ទាល់ជួយសន្សំថ្លៃ AWS សម្រាប់ឡាប និងហ្វឹកហាត់ការងារ Linux និង Docker Host ផ្ទាល់។',
        tradeoff: 'មិនមានការរៀបចំ Pod ឡើងវិញដោយស្វ័យប្រវត្តិដូច Kubernetes ឬ GitOps ពីដើមមកទេ។',
      },
    ],
  },
  {
    id: 'supply-chain-gate',
    slug: 'supply-chain-gate',
    index: '02',
    shortTitle: 'Zero-Trust Supply Chain Gate',
    title: 'Zero-Trust Supply Chain Gate',
    status: 'កូដសាធារណៈ',
    statusTone: 'success',
    categories: ['សុវត្ថិភាព', 'Kubernetes'],
    domain: 'K3s · Kyverno · Trivy · Admission Control',
    repoUrl: 'https://github.com/poVvisal/zero-trust-supply-chain',
    diagramId: 'supply-chain',
    cardBullets: [
      'ស្កេនរកចន្លោះប្រហោងធ្ងន់ធ្ងរពេល Build ហើយបញ្ឈប់ភ្លាមមុនដាក់ប្រើ។',
      'អនុវត្តច្បាប់ក្នុង Cluster ដើម្បីបដិសេធកម្មវិធីមិនទាន់ផ្ទៀងផ្ទាត់ ទោះដាក់ដោយដៃក៏ដោយ។',
      'ភ្ជាប់កំណែ Build ថេរ ដើម្បីធានាថាមិនមានការប្តូរឯកសារមុនពេលដំណើរការ។',
    ],
    cardTags: ['K3s', 'Kyverno', 'Trivy', 'GitHub Actions'],
    summary:
      'ប្រព័ន្ធការពារ Container ពីរជាន់ដែលស្កេនរកចន្លោះប្រហោងពេល Build និងរារាំង Image មិនមានសុវត្ថិភាពនៅព្រំដែន Kubernetes Cluster។',
    tags: ['K3s', 'Kyverno', 'Trivy', 'GitHub Actions', 'Docker'],
    architecture: {
      overview:
        'ការត្រួតពិនិត្យពេល Build និងពេលចូល Cluster ដំណើរការដាច់ដោយឡែកពីគ្នា។ GitHub Actions បង្កើត Docker Image ដោយភ្ជាប់ Digest ថេរ ហើយបញ្ឈប់ Workflow ប្រសិនបើ Trivy រកឃើញ CVE កម្រិត High ឬ Critical។ ក្នុង K3s Cluster, Kyverno ពិនិត្យ Pod Manifest គ្រប់អស់នៅ API Server ដើម្បីកុំឱ្យការប្រើ kubectl apply ដោយដៃរំលងគោលការណ៍បាន។',
      steps: [
        { code: '01', label: 'ការ Build', detail: 'GitHub Actions បង្កើត Docker Image និងកត់ត្រា Digest ដែលមិនអាចកែប្រែបាន។' },
        { code: '02', label: 'ការស្កេន', detail: 'Trivy ស្កេនឯកសារកូដ និងស្រទាប់ Image រក CVE កម្រិត High ឬ Critical។' },
        { code: '03', label: 'ការផ្សព្វផ្ទាយ', detail: 'ឯកសារ OCI ដែលឆ្លងកាត់ការស្កេនត្រូវបានផ្ញើទៅ Container Registry។' },
        { code: '04', label: 'ការអនុញ្ញាតចូល', detail: 'Kyverno ClusterPolicies ពិនិត្យ Image Digest និងច្បាប់ Non-Root នៅ K3s API Server។' },
      ],
    },
    controls: [
      {
        title: 'ការត្រួតពិនិត្យចូលនៅ API Server',
        scope: 'K3s + Kyverno',
        enforcement: 'បដិសេធពេល Apply',
        detail:
          'Kyverno រារាំង Pod ដែលប្រើ Tag :latest, សិទ្ធិ Root ឬ Image មិនទាន់ផ្ទៀងផ្ទាត់ មុនពេល kube-scheduler បែងចែក Node។',
      },
      {
        title: 'ការស្កេនរកចន្លោះប្រហោងក្នុង CI',
        scope: 'GitHub Actions + Trivy',
        enforcement: 'បញ្ឈប់ Workflow',
        detail:
          'Trivy ស្កេនទាំងកូដប្រភព និងស្រទាប់ Container ពេល Push។ CVE កម្រិត High ឬ Critical ណាមួយនឹងបញ្ឈប់ការផ្ញើ Image។',
      },
      {
        title: 'ការដាក់ពង្រាយដោយ Digest ថេរ',
        scope: 'OCI registry',
        enforcement: 'ឯកសារយោងថេរ',
        detail:
          'Manifest យោងតាម Cryptographic Digest ជំនួស Tag ដែលអាចផ្លាស់ប្តូរបាន ដើម្បីធានាថា K3s ទាញយក Image ដដែលដែលបានស្កេនក្នុង CI។',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'ជ្រើសរើស Kyverno លើ K3s ជំនួស OPA Gatekeeper',
        why: 'ច្បាប់ Kyverno សរសេរជា Kubernetes YAML ធម្មតា មិនចាំបាច់ប្រើ Rego ទេ។ K3s ក៏ប្រើ RAM តិចសម្រាប់ Control Plane លើម៉ាស៊ីនតែមួយ។',
        tradeoff: 'ច្បាប់ស្មុគស្មាញក្រៅពី Kubernetes មានភាពបត់បែនតិចជាង Rego ក្នុង OPA។',
      },
      {
        id: 'ADR-02',
        decision: 'អនុវត្តច្បាប់ទាំងក្នុង CI និងនៅ Cluster Admission',
        why: 'Trivy រកឃើញ Image មានបញ្ហាលឿនពេល Build ចំណែក Kyverno ដំណើរការដាច់ដោយឡែកពី CI ដើម្បីការពារការប្រើ kubectl apply ដោយដៃ។',
        tradeoff: 'ការកែប្រែគោលការណ៍ត្រូវធ្វើបច្ចុប្បន្នភាពទាំងក្នុង Workflow និង ClusterPolicy Manifest។',
      },
    ],
  },
  {
    id: 'loan-prediction',
    slug: 'loan-prediction',
    index: '03',
    shortTitle: 'Loan Approval Predictor',
    title: 'Loan Approval Predictor៖ FastAPI និង Stacking ML',
    status: 'កូដសាធារណៈ',
    statusTone: 'success',
    categories: ['AI / ML', 'Full-Stack'],
    domain: 'FastAPI · scikit-learn · Vercel · Render',
    repoUrl: 'https://github.com/poVvisal/loan-approval-predict',
    liveUrl: 'https://loan-predict.visalpov.cv/',
    diagramId: 'loan-prediction',
    cardBullets: [
      'កម្មវិធីវេបផ្ទាល់ដែលវាយតម្លៃសំណើឥណទានទោល ឬជាបាច់ក្នុងប៉ុន្មានវិនាទី។',
      'រួមបញ្ចូលម៉ូដែល Machine Learning ៤ ដើម្បីទទួលបានភាពត្រឹមត្រូវ 98.1%។',
      'API មានការការពារ Rate Limit ការផ្ទៀងផ្ទាត់ទិន្នន័យ និងដាស់ម៉ាស៊ីនដោយរលូន។',
    ],
    cardTags: ['FastAPI', 'Python', 'scikit-learn', 'Vite'],
    summary:
      'កម្មវិធីវាយតម្លៃឥណទានផ្ទាល់ដែលភ្ជាប់ Frontend លឿនជាមួយ Python API មានការការពារ និងម៉ូដែល Machine Learning ៤ រួមគ្នា។',
    tags: [
      'FastAPI',
      'scikit-learn',
      'Python',
      'Pydantic v2',
      'Vite',
      'Vercel',
      'Render',
      'REST API',
    ],
    architecture: {
      overview:
        'Frontend លើ Vercel ហៅ GET /health ដើម្បីដាស់ Backend លើ Render ពីស្ថានភាព Sleep រួចបញ្ជូនទិន្នន័យទៅ POST /predict ឬ POST /predict/batch។ FastAPI ផ្ទៀងផ្ទាត់ទិន្នន័យដោយ Pydantic v2 អនុវត្ត Rate Limit និងកំណត់ទំហំ Body 1 MiB មុននឹងគណនាលទ្ធផលលើ Pipeline ទាំង ៤ ក្នុង Uvicorn Worker តែមួយ។',
      steps: [
        { code: '01', label: 'ចំណុចប្រទាក់ Edge', detail: 'កម្មវិធី Vite លើ Vercel ពិនិត្យ /health ពេល Cold Start និងបញ្ជូនសំណើទោល ឬជាបាច់។' },
        { code: '02', label: 'ការផ្ទៀងផ្ទាត់', detail: 'FastAPI ត្រួតពិនិត្យទំហំ Body អតិបរមា 1 MiB, CORS និងដែនកំណត់សំណើតាម IP។' },
        { code: '03', label: 'ការទស្សន៍ទាយ', detail: 'Stacking Meta-Classifier រួមបញ្ចូល Random Forest, Gradient Boosting និង Decision Tree។' },
        { code: '04', label: 'ការឆ្លើយតប', detail: 'API ត្រឡប់ប្រូបាប៊ីលីតេ ការសម្រេចចិត្ត និង X-Request-ID ពេលមានបញ្ហា។' },
      ],
    },
    controls: [
      {
        title: 'ការកំណត់អត្រាសំណើតាម IP',
        scope: 'FastAPI middleware',
        enforcement: '60 req / 60s (429)',
        detail:
          'តាមដានចំនួនសំណើតាម IP លើ Endpoint /predict និងឆ្លើយតប 429 rate_limit_exceeded ពេលលើសកំណត់។',
      },
      {
        title: 'ការការពារទម្រង់ និងទំហំទិន្នន័យ',
        scope: 'Pydantic v2 + ASGI',
        enforcement: '413 / 415 / 422',
        detail:
          'បដិសេធទិន្នន័យលើស 1 MiB ទម្រង់មិនមែន JSON តម្លៃ NaN និងវាលមិនត្រឹមត្រូវមុនដល់ scikit-learn។',
      },
      {
        title: 'ទម្រង់កំហុស JSON ឯកភាព',
        scope: 'API error handling',
        enforcement: 'X-Request-ID',
        detail:
          'រាល់ការឆ្លើយតបមិនមែន 2xx ប្រើទម្រង់ JSON ដូចគ្នាដោយមានកូដកំហុស និង Request ID ដោយមិនបង្ហាញ Traceback ទេ។',
      },
      {
        title: 'ការត្រួតពិនិត្យ /health ពេល Cold Start',
        scope: 'Vercel <-> Render',
        enforcement: 'GET /health probe',
        detail:
          'Frontend ពិនិត្យ /health រហូតដល់ model_loaded ជា true ដើម្បីកុំឱ្យសំណើដំបូងបរាជ័យពេលម៉ាស៊ីន Render កំពុងភ្ញាក់។',
      },
    ],
    tradeoffs: [
      {
        id: 'ADR-01',
        decision: 'បំបែក Vite Frontend លើ Vercel ពី FastAPI Backend លើ Render',
        why: 'ជួយឱ្យការដាក់ពង្រាយឯកសារ Static ដាច់ពីកញ្ចប់ Python ML និងសមស្របសម្រាប់គម្រោង Free Tier។',
        tradeoff: 'ត្រូវកំណត់ CORS (ALLOWED_ORIGINS) ច្បាស់លាស់ និងគ្រប់គ្រងរយៈពេលរង់ចាំ 30-60 វិនាទីពេល Render ភ្ញាក់។',
      },
      {
        id: 'ADR-02',
        decision: 'ប្រើ Uvicorn Worker តែមួយដោយផ្ទុក Joblib Pipeline ជាមុន',
        why: 'ការផ្ទុក Pipeline ទាំង ៤ តែម្តងពេលចាប់ផ្តើមជួយសន្សំ RAM ក្រោម 1 GiB លើ Render Free Tier ឬ EC2 ខ្នាតតូច។',
        tradeoff: 'សមត្ថភាពទទួលសំណើព្រមគ្នាត្រូវកំណត់ក្នុង Process តែមួយ ហើយត្រូវបន្ថែម Replica ឬ Worker ពេលពង្រីក។',
      },
    ],
  },
];

export function getDevopsProjects(lang) {
  return lang === 'km' ? PROJECTS_KM : PROJECTS_EN;
}

export function getProjectBySlug(slug, lang) {
  const list = getDevopsProjects(lang);
  return list.find((p) => p.slug === slug) || null;
}

const SUB_SYSTEMS_BY_LANG = {
  en: [
    {
      id: 'lemme-grab-dat',
      badge: 'Browser extension',
      meta: 'Chrome · Edge · Firefox (140+) · Manifest V3',
      title: 'lemme-grab-dat: Telegram WebK Media Downloader',
      summary:
        'Chrome, Edge, and Firefox extension for downloading restricted and unrestricted media on Telegram WebK via the media viewer, right-click menu, or batch selection.',
      repoUrl: 'https://github.com/poVvisal/lemme-grab-dat',
      releasesUrl: 'https://github.com/poVvisal/lemme-grab-dat/releases/latest',
      tags: ['Manifest V3', 'Chrome / Edge', 'Firefox', 'Telegram WebK'],
    },
  ],
  km: [
    {
      id: 'lemme-grab-dat',
      badge: 'ផ្នែកបន្ថែម Browser',
      meta: 'Chrome · Edge · Firefox (140+) · Manifest V3',
      title: 'lemme-grab-dat៖ កម្មវិធីទាញយកមេឌៀ Telegram WebK',
      summary:
        'ផ្នែកបន្ថែមសម្រាប់ Chrome, Edge និង Firefox ដើម្បីទាញយកមេឌៀទាំងមានកំណត់សិទ្ធិ និងធម្មតាលើ Telegram WebK តាមរយៈផ្ទាំងមើលមេឌៀ ម៉ឺនុយចុចកណ្តុរស្តាំ ឬការជ្រើសរើសទាញយកច្រើនដំណាលគ្នា។',
      repoUrl: 'https://github.com/poVvisal/lemme-grab-dat',
      releasesUrl: 'https://github.com/poVvisal/lemme-grab-dat/releases/latest',
      tags: ['Manifest V3', 'Chrome / Edge', 'Firefox', 'Telegram WebK'],
    },
  ],
};

export function getSubSystems(lang) {
  return SUB_SYSTEMS_BY_LANG[lang] || SUB_SYSTEMS_BY_LANG.en;
}

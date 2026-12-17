# Khmer Translation Review Sheet (`EN -> KM`)

Review and edit the **Khmer (Draft)** column below before we wire up the `EN / ខ្មែរ` language toggle in `devops-portfolio`.

## Recommended Khmer Font Pairing

- **Primary (Recommended): `Kantumruy Pro`** (Google Fonts, weights `400;500;600;700`) — clean geometric Khmer neo-grotesque that pairs naturally with `Space Grotesk` headings and `IBM Plex Sans` body prose, with open counters that stay sharp at 12–16px.
- **Fallback: `Noto Sans Khmer`** — neutral humanist Khmer fallback if needed.
- **Khmer Typography Rules (applied when `<html lang="km">`)**:
  - Increase body `line-height` from `1.55` to `1.75` and headings to `1.25` so Khmer stacked subscripts (`ជើង`) and above-base vowels (`ស្រៈ`) never clip or collide.
  - Keep `text-transform: uppercase` off Khmer labels (Khmer has no case) and remove wide letter-spacing on Khmer buttons/kickers so vowel attachments stay joined properly.

## Untranslated Terms (Kept in English)

Brand & domain (`visalpov.cv`, `ExpressHub`, `CamboLink21`, `lemme-grab-dat`), personal handles/email (`P.visal6927@gmail.com`, `@poVvisal`), proper technical nouns (`AWS`, `EC2`, `S3`, `IAM`, `VPC`, `DynamoDB`, `Terraform`, `Docker`, `Kubernetes`, `K3s`, `Helm`, `Jenkins`, `GitHub Actions`, `Kyverno`, `Trivy`, `SonarQube`, `Prometheus`, `Grafana`, `Python`, `Bash`, `Go`, `JavaScript`, `PostgreSQL`, `NGINX`, `TCP/IP`, `DNS / DHCP`, `RBAC`, `CI/CD`, `DevSecOps`, `OCI`, `CVE`, `SSH`, `HTTP`, `kubectl`, `CrashLoopBackOff`, `OOMKilled`, `Figma`, `WCAG AA`, `Manifest V3`, `AUPP`, `Credly`, `ADR-01`..`03`, hex codes, and promo/ticket codes `PCHUMBEN10`, `CAMBOPASS3`, `CL21-88492`).

---

## 1. Navigation & Global UI

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `a11y.skipToMain` | Skip to main content | រំលងទៅខ្លឹមសារសំខាន់ |
| `nav.systems` | Systems | ប្រព័ន្ធ |
| `nav.stack` | Stack | បច្ចេកវិទ្យា |
| `nav.about` | About | អំពីខ្ញុំ |
| `nav.experience` | Experience | បទពិសោធន៍ |
| `nav.contact` | Contact | ទំនាក់ទំនង |
| `nav.resumePdf` | Resume PDF | ប្រវត្តិរូប PDF |
| `nav.resumeShort` | Resume | ប្រវត្តិរូប |
| `nav.openMenu` | Open menu | បើកម៉ឺនុយ |
| `nav.closeMenu` | Close menu | បិទម៉ឺនុយ |
| `nav.langToggle` | Switch language | ប្តូរភាសា |

---

## 2. Hero & Engineer Specification

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `hero.name` | Pov Visal | ពៅ វិសាល |
| `hero.role` | Cloud Infrastructure & DevOps Engineer | ហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល |
| `hero.lead` | I build AWS environments in Terraform and enforce container security from CI builds through K3s admission. | ខ្ញុំសាងសង់បរិស្ថាន AWS ដោយប្រើ Terraform និងពង្រឹងសុវត្ថិភាព Container ចាប់ពីដំណាក់កាល CI រហូតដល់ការត្រួតពិនិត្យចូល Cluster K3s។ |
| `hero.ctaSystems` | Read systems | មើលស្នាដៃ |
| `hero.ctaResume` | Resume PDF | ប្រវត្តិរូប PDF |
| `spec.header` | Engineer specification | ព័ត៌មានសង្ខេប |
| `spec.location.label` | Location | មកពី |
| `spec.location.value` | Phnom Penh, Cambodia (UTC+7) | ភ្នំពេញ, កម្ពុជា (UTC+7) |
| `spec.education.label` | Education | ការសិក្សា |
| `spec.education.value` | AUPP · B.S. Digital Infrastructure (2027) | បរិញ្ញាបត្រហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល |
| `spec.track.label` | Primary track | ជំនាញស្នូល |
| `spec.track.value` | AWS · Terraform · K3s · DevSecOps | AWS · Terraform · K3s · DevSecOps |
| `spec.repos.label` | Public repos | Public repository |

---

## 3. Section 01: Systems & Architecture

### Section Chrome & Common Controls

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `systems.kicker` | 01 / Systems | 01 / ប្រព័ន្ធ |
| `systems.heading` | Infrastructure and security builds | គម្រោងហេដ្ឋារចនាសម្ព័ន្ធ និងសុវត្ថិភាព |
| `systems.lead` | Public repositories for AWS DevSecOps and K3s admission security, plus a read-only K3s triage lab. | គម្រោងកូដសាធារណៈផ្នែក AWS DevSecOps និងសុវត្ថិភាព K3s Admission រួមជាមួយឡាបវិភាគបញ្ហា K3s បែប Read-Only។ |
| `systems.expandAll` | Expand all projects | បើកមើលគម្រោងទាំងអស់ |
| `systems.collapseAll` | Collapse all projects | បិទបង្រួមគម្រោងទាំងអស់ |
| `systems.expand` | Expand | បើកមើល |
| `systems.collapse` | Collapse | បិទបង្រួម |
| `systems.status.publicRepo` | Public repo | កូដសាធារណៈ |
| `systems.status.readOnlyLab` | Read-only lab | ឡាប Read-Only |
| `systems.noPublicRepo` | No public repo | មិនមានកូដសាធារណៈ |
| `systems.githubAria` | Open on GitHub | បើកលើ GitHub |
| `systems.tabs.architecture` | Architecture | ស្ថាបត្យកម្ម |
| `systems.tabs.controls` | Controls | ការគ្រប់គ្រងសុវត្ថិភាព |
| `systems.tabs.tradeoffs` | Tradeoffs | ការសម្រេចចិត្ត |
| `systems.howItRuns` | How it runs | ដំណើរការប្រព័ន្ធ |
| `systems.reason` | Reason | មូលហេតុ |
| `systems.tradeoff` | Tradeoff | ចំណុចពិចារណា |

### Project 01: ExpressHub

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `p1.title` | ExpressHub: DevSecOps and Terraform platform | ExpressHub៖ ប្រព័ន្ធ DevSecOps និង Terraform |
| `p1.summary` | AWS deployment pipeline built with modular Terraform, S3 remote state locking in DynamoDB, Jenkins quality gates, and Prometheus/Grafana host monitoring. | ប្រព័ន្ធដាក់ពង្រាយលើ AWS ដោយប្រើ Terraform ជាម៉ូឌុល ការរក្សាទុក S3 Remote State ជាមួយ DynamoDB Lock ការត្រួតពិនិត្យគុណភាពក្នុង Jenkins និងការតាមដានដោយ Prometheus/Grafana។ |
| `p1.overview` | A push to main triggers Jenkins. The pipeline runs SonarQube static analysis and Trivy scans before anything reaches DockerHub. Terraform provisions the VPC, security groups, scoped IAM roles, and EC2 hosts against a remote S3 backend locked by DynamoDB. After rollout, automated SSH and HTTP checks confirm containers are reachable while Prometheus scrapes metrics into Grafana. | ការ Push ទៅ main នឹងចាប់ផ្តើម Jenkins ដោយស្វ័យប្រវត្តិ។ Pipeline ដំណើរការ SonarQube និងស្កេនដោយ Trivy មុននឹងផ្ញើ Image ទៅ DockerHub។ Terraform បង្កើត VPC, Security Groups, IAM Roles មានដែនកំណត់ និងម៉ាស៊ីន EC2 ដោយប្រើ S3 Remote State ដែលមាន DynamoDB Lock។ បន្ទាប់ពីដាក់ពង្រាយ ការត្រួតពិនិត្យ SSH និង HTTP បញ្ជាក់ថា Container ដំណើរការល្អ ខណៈ Prometheus ប្រមូលទិន្នន័យបង្ហាញលើ Grafana។ |
| `p1.step1.label` | CI gate | ការត្រួតពិនិត្យ CI |
| `p1.step1.detail` | Jenkins runs SonarQube checks and Trivy scans on push to main. | Jenkins ដំណើរការ SonarQube និងស្កេនដោយ Trivy ពេល Push ទៅ main។ |
| `p1.step2.label` | Provision | ការបង្កើតហេដ្ឋារចនាសម្ព័ន្ធ |
| `p1.step2.detail` | Terraform configures the VPC, security groups, IAM roles, and EC2 instances. | Terraform កំណត់រចនាសម្ព័ន្ធ VPC, Security Groups, IAM Roles និងម៉ាស៊ីន EC2។ |
| `p1.step3.label` | Deploy | ការដាក់ពង្រាយ |
| `p1.step3.detail` | Docker containers roll out across EC2 nodes with automated SSH and HTTP checks. | ដាក់ពង្រាយ Docker Container លើម៉ាស៊ីន EC2 ជាមួយការត្រួតពិនិត្យ SSH និង HTTP ស្វ័យប្រវត្តិ។ |
| `p1.step4.label` | Observe | ការតាមដាន |
| `p1.step4.detail` | Prometheus collects host and service metrics for Grafana dashboards. | Prometheus ប្រមូលទិន្នន័យម៉ាស៊ីន និងសេវាកម្មបង្ហាញលើផ្ទាំង Grafana។ |
| `p1.ctrl1.title` | Remote state with DynamoDB lock | S3 Remote State និង DynamoDB Lock |
| `p1.ctrl1.enforcement` | Serialized apply | អនុវត្តម្តងមួយ |
| `p1.ctrl1.detail` | State lives in S3 instead of local disks. DynamoDB holds a lock during every apply so concurrent runs cannot corrupt infrastructure state. | ឯកសារ State ត្រូវបានរក្សាទុកក្នុង S3 ជំនួសឱ្យម៉ាស៊ីនផ្ទាល់ខ្លួន។ DynamoDB ចាក់សោរាល់ពេល Apply ដើម្បីការពារការដំណើរការព្រមគ្នាដែលធ្វើឱ្យខូច State។ |
| `p1.ctrl2.title` | Pre-registry scan gates | ការស្កេនមុនផ្ញើទៅ Registry |
| `p1.ctrl2.enforcement` | Blocks push | រារាំងការ Push |
| `p1.ctrl2.detail` | SonarQube checks static code quality while Trivy scans source files and compiled container images. Failing builds stop before DockerHub publication. | SonarQube ពិនិត្យគុណភាពកូដ ហើយ Trivy ស្កេនឯកសារកូដ និង Container Image។ Build ដែលមិនឆ្លងកាត់នឹងត្រូវបញ្ឈប់មុនផ្ញើទៅ DockerHub។ |
| `p1.ctrl3.title` | IaC network and IAM boundaries | ព្រំដែនបណ្តាញ និង IAM ក្នុង IaC |
| `p1.ctrl3.enforcement` | Version controlled | គ្រប់គ្រងដោយកូដ |
| `p1.ctrl3.detail` | Security group rules and scoped IAM permissions live in Terraform modules rather than manual AWS console clicks. | ច្បាប់ Security Group និងសិទ្ធិ IAM ដែលមានដែនកំណត់ត្រូវបានសរសេរក្នុងម៉ូឌុល Terraform ជំនួសឱ្យការចុចកែដៃក្នុង AWS Console។ |
| `p1.ctrl4.title` | Post-deploy reachability checks | ការផ្ទៀងផ្ទាត់ក្រោយដាក់ពង្រាយ |
| `p1.ctrl4.enforcement` | Automated probe | ត្រួតពិនិត្យស្វ័យប្រវត្តិ |
| `p1.ctrl4.detail` | Every rollout runs SSH and HTTP checks against live containers. Prometheus and Grafana track node health and uptime afterward. | រាល់ការដាក់ពង្រាយត្រូវពិនិត្យ SSH និង HTTP លើ Container ផ្ទាល់។ បន្ទាប់មក Prometheus និង Grafana តាមដានស្ថានភាពម៉ាស៊ីន និងពេលដំណើរការ។ |
| `p1.adr1.decision` | Store Terraform state in S3 with DynamoDB locking | រក្សាទុក Terraform State ក្នុង S3 ជាមួយ DynamoDB Lock |
| `p1.adr1.why` | Local state files break across laptops and invite overlapping writes. Remote state makes every change predictable across machines. | ឯកសារ State ក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួនងាយមានបញ្ហាពេលប្រើម៉ាស៊ីនច្រើន និងអាចសរសេរជាន់គ្នា។ Remote State ធ្វើឱ្យការផ្លាស់ប្តូរមានស្ថិរភាពគ្រប់ម៉ាស៊ីន។ |
| `p1.adr1.tradeoff` | You have to bootstrap the S3 bucket and DynamoDB table before the main stack runs. | ត្រូវបង្កើត S3 Bucket និងតារាង DynamoDB ជាមុនសិន មុននឹងដំណើរការ Stack មេ។ |
| `p1.adr2.decision` | Block DockerHub pushes behind SonarQube and Trivy | រារាំងការ Push ទៅ DockerHub ដោយ SonarQube និង Trivy |
| `p1.adr2.why` | Bad builds fail visibly inside Jenkins instead of landing in the registry or on EC2 hosts. | Build ដែលមានបញ្ហានឹងបរាជ័យភ្លាមក្នុង Jenkins ជំនួសឱ្យការធ្លាក់ចូល Registry ឬម៉ាស៊ីន EC2។ |
| `p1.adr2.tradeoff` | Builds take longer, and you have to keep a SonarQube server running next to Jenkins. | ពេល Build យូរជាងមុន ហើយត្រូវថែទាំម៉ាស៊ីន SonarQube មួយទៀតជាប់ជាមួយ Jenkins។ |
| `p1.adr3.decision` | Run Docker on Terraform EC2 nodes instead of EKS | ដំណើរការ Docker លើម៉ាស៊ីន EC2 ជំនួស EKS |
| `p1.adr3.why` | Direct VPC and EC2 provisioning keeps lab AWS bills low and forces hands-on Linux and Docker host work. | ការបង្កើត VPC និង EC2 ផ្ទាល់ជួយសន្សំថ្លៃ AWS សម្រាប់ឡាប និងហ្វឹកហាត់ការងារ Linux និង Docker Host ផ្ទាល់។ |
| `p1.adr3.tradeoff` | No Kubernetes pod rescheduling or GitOps reconciliation out of the box. | មិនមានការរៀបចំ Pod ឡើងវិញដោយស្វ័យប្រវត្តិដូច Kubernetes ឬ GitOps ពីដើមមកទេ។ |

### Project 02: Zero-Trust Supply Chain Gate

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `p2.title` | Zero-Trust Supply Chain Gate | Zero-Trust Supply Chain Gate |
| `p2.summary` | Build-time CVE scanning and K3s admission rules that block unsigned, floating-tag, or high-severity container images before Kubernetes schedules a pod. | ការស្កេនរកចន្លោះប្រហោង CVE ពេល Build និងច្បាប់ K3s Admission ដើម្បីរារាំង Image ដែលគ្មានហត្ថលេខា ប្រើ Tag `:latest` ឬមាន CVE កម្រិតខ្ពស់មុនពេល Kubernetes បើក Pod។ |
| `p2.overview` | Build checks and cluster admission run as separate boundaries. GitHub Actions builds digest-pinned Docker images and fails the workflow if Trivy finds High or Critical CVEs. Inside the local K3s cluster, Kyverno inspects every pod manifest at the API server so even a manual kubectl apply cannot slip past policy. | ការត្រួតពិនិត្យពេល Build និងពេលចូល Cluster ដំណើរការដាច់ដោយឡែកពីគ្នា។ GitHub Actions បង្កើត Docker Image ដោយភ្ជាប់ Digest ថេរ ហើយបញ្ឈប់ Workflow ប្រសិនបើ Trivy រកឃើញ CVE កម្រិត High ឬ Critical។ ក្នុង K3s Cluster, Kyverno ពិនិត្យ Pod Manifest គ្រប់អស់នៅ API Server ដើម្បីកុំឱ្យការប្រើ `kubectl apply` ដោយដៃរំលងគោលការណ៍បាន។ |
| `p2.step1.label` | Build | ការ Build |
| `p2.step1.detail` | GitHub Actions builds the Docker image and records its immutable digest. | GitHub Actions បង្កើត Docker Image និងកត់ត្រា Digest ដែលមិនអាចកែប្រែបាន។ |
| `p2.step2.label` | Scan | ការស្កេន |
| `p2.step2.detail` | Trivy scans repository files and image layers for High or Critical CVEs. | Trivy ស្កេនឯកសារកូដ និងស្រទាប់ Image រក CVE កម្រិត High ឬ Critical។ |
| `p2.step3.label` | Publish | ការផ្សព្វផ្សាយ |
| `p2.step3.detail` | Passing OCI artifacts push to the container registry. | ឯកសារ OCI ដែលឆ្លងកាត់ការស្កេនត្រូវបានផ្ញើទៅ Container Registry។ |
| `p2.step4.label` | Admit | ការអនុញ្ញាតចូល |
| `p2.step4.detail` | Kyverno ClusterPolicies check image digests and non-root rules at the K3s API server. | Kyverno ClusterPolicies ពិនិត្យ Image Digest និងច្បាប់ Non-Root នៅ K3s API Server។ |
| `p2.ctrl1.title` | API server admission checks | ការត្រួតពិនិត្យចូលនៅ API Server |
| `p2.ctrl1.enforcement` | Rejected on apply | បដិសេធពេល Apply |
| `p2.ctrl1.detail` | Kyverno blocks pods with mutable :latest tags, privileged root contexts, or unverified image references before kube-scheduler assigns a node. | Kyverno រារាំង Pod ដែលប្រើ Tag `:latest`, សិទ្ធិ Root ឬ Image មិនទាន់ផ្ទៀងផ្ទាត់ មុនពេល kube-scheduler បែងចែក Node។ |
| `p2.ctrl2.title` | CI vulnerability gate | ការស្កេនរកចន្លោះប្រហោងក្នុង CI |
| `p2.ctrl2.enforcement` | Fails workflow | បញ្ឈប់ Workflow |
| `p2.ctrl2.detail` | Trivy scans both repository source files and compiled container layers on push. Any High or Critical CVE stops publication. | Trivy ស្កេនទាំងកូដប្រភព និងស្រទាប់ Container ពេល Push។ CVE កម្រិត High ឬ Critical ណាមួយនឹងបញ្ឈប់ការផ្ញើ Image។ |
| `p2.ctrl3.title` | Digest-pinned deployments | ការដាក់ពង្រាយដោយ Digest ថេរ |
| `p2.ctrl3.enforcement` | Immutable refs | ឯកសារយោងថេរ |
| `p2.ctrl3.detail` | Manifests reference cryptographic image digests instead of floating tags. The exact artifact scanned in CI is the one K3s pulls. | Manifest យោងតាម Cryptographic Digest ជំនួស Tag ដែលអាចផ្លាស់ប្តូរបាន ដើម្បីធានាថា K3s ទាញយក Image ដដែលដែលបានស្កេនក្នុង CI។ |
| `p2.adr1.decision` | Choose Kyverno on K3s over OPA Gatekeeper | ជ្រើសរើស Kyverno លើ K3s ជំនួស OPA Gatekeeper |
| `p2.adr1.why` | Kyverno policies are plain Kubernetes YAML, so you do not need Rego for cluster admission rules. K3s keeps control-plane memory low on a single host. | ច្បាប់ Kyverno សរសេរជា Kubernetes YAML ធម្មតា មិនចាំបាច់ប្រើ Rego ទេ។ K3s ក៏ប្រើ RAM តិចសម្រាប់ Control Plane លើម៉ាស៊ីនតែមួយ។ |
| `p2.adr1.tradeoff` | Complex policy logic outside Kubernetes is less expressive than Rego in OPA. | ច្បាប់ស្មុគស្មាញក្រៅពី Kubernetes មានភាពបត់បែនតិចជាង Rego ក្នុង OPA។ |
| `p2.adr2.decision` | Enforce policy in CI and again at cluster admission | អនុវត្តច្បាប់ទាំងក្នុង CI និងនៅ Cluster Admission |
| `p2.adr2.why` | Trivy catches bad images fast during builds. Kyverno stays independent of CI so manual kubectl apply commands cannot bypass security rules. | Trivy រកឃើញ Image មានបញ្ហាលឿនពេល Build ចំណែក Kyverno ដំណើរការដាច់ដោយឡែកពី CI ដើម្បីការពារការប្រើ `kubectl apply` ដោយដៃ។ |
| `p2.adr2.tradeoff` | Policy changes must be updated in both the workflow file and the ClusterPolicy manifests. | ការកែប្រែគោលការណ៍ត្រូវធ្វើបច្ចុប្បន្នភាពទាំងក្នុង Workflow និង ClusterPolicy Manifest។ |

### Project 03: AI SRE Triage Agent on K3s

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `p3.title` | AI SRE Triage Agent on K3s | AI SRE Triage Agent លើ K3s |
| `p3.summary` | Local K3s diagnostics lab written in Python. A read-only watcher captures CrashLoopBackOff, OOMKilled, and probe failures, pulls bounded pod logs, and drafts triage notes for manual review. | ឡាបវិភាគបញ្ហា K3s សរសេរដោយ Python។ កម្មវិធីតាមដានបែប Read-Only ចាប់យកបញ្ហា CrashLoopBackOff, OOMKilled និង Probe មិនដំណើរការ រួចទាញយក Log មានកំណត់ និងសង្ខេបរបាយការណ៍វិភាគសម្រាប់វិស្វករពិនិត្យ។ |
| `p3.overview` | A Python watcher connects to a local K3s sandbox through a ServiceAccount limited to get, list, and watch verbs. When a pod hits a failure state, the script pulls recent events and a short tail of container logs. It sends that context to an LLM step that prints likely causes and suggested kubectl checks for a human operator. | កម្មវិធី Python ភ្ជាប់ទៅ K3s Sandbox តាម ServiceAccount ដែលមានសិទ្ធិត្រឹម get, list និង watch ប៉ុណ្ណោះ។ ពេល Pod មានបញ្ហា ស្គ្រីបទាញយក Event ថ្មីៗ និង Log ខ្លីៗ រួចបញ្ជូនទៅ LLM ដើម្បីបង្ហាញមូលហេតុដែលអាចកើតមាន និងពាក្យបញ្ជា kubectl សម្រាប់វិស្វករត្រួតពិនិត្យ។ |
| `p3.step1.label` | Watch | ការតាមដាន |
| `p3.step1.detail` | Python client listens for CrashLoopBackOff, OOMKilled, and probe failures. | កម្មវិធី Python តាមដានបញ្ហា CrashLoopBackOff, OOMKilled និង Probe បរាជ័យ។ |
| `p3.step2.label` | Collect | ការប្រមូលទិន្នន័យ |
| `p3.step2.detail` | Script fetches the pod spec, recent events, and a bounded container log tail. | ស្គ្រីបទាញយក Pod Spec, Event ថ្មីៗ និង Log ខ្លីមានកំណត់របស់ Container។ |
| `p3.step3.label` | Triage | ការវិភាគបញ្ហា |
| `p3.step3.detail` | Failure context passes into a structured prompt to summarize likely root causes. | ទិន្នន័យបញ្ហាត្រូវបញ្ជូនទៅ Prompt មានរចនាសម្ព័ន្ធ ដើម្បីសង្ខេបមូលហេតុដែលអាចកើតមាន។ |
| `p3.step4.label` | Review | ការពិនិត្យដោយវិស្វករ |
| `p3.step4.detail` | Tool outputs a read-only triage report with manual kubectl commands. | បង្ហាញរបាយការណ៍វិភាគបែប Read-Only ជាមួយពាក្យបញ្ជា kubectl សម្រាប់ពិនិត្យដៃ។ |
| `p3.ctrl1.title` | Strict read-only RBAC | សិទ្ធិ RBAC បែប Read-Only តឹងរ៉ឹង |
| `p3.ctrl1.enforcement` | get / list / watch only | ត្រឹម get / list / watch |
| `p3.ctrl1.detail` | The watcher has zero create, patch, or delete permissions on pods, deployments, or cluster config. | កម្មវិធីតាមដានគ្មានសិទ្ធិ create, patch ឬ delete លើ Pod, Deployment ឬការកំណត់ Cluster ទេ។ |
| `p3.ctrl2.title` | Manual remediation boundary | ការកែតម្រូវដោយវិស្វករផ្ទាល់ |
| `p3.ctrl2.enforcement` | No auto-writes | មិនកែដោយស្វ័យប្រវត្តិ |
| `p3.ctrl2.detail` | The tool prints root-cause hypotheses and inspection commands only. An engineer checks the evidence and applies any fix by hand. | ឧបករណ៍បង្ហាញតែការសន្និដ្ឋានមូលហេតុ និងពាក្យបញ្ជាត្រួតពិនិត្យប៉ុណ្ណោះ។ វិស្វករជាអ្នកផ្ទៀងផ្ទាត់ និងកែដោយផ្ទាល់។ |
| `p3.ctrl3.title` | Failure-scoped log collection | ការទាញ Log តាមព្រឹត្តិការណ៍បញ្ហា |
| `p3.ctrl3.enforcement` | Bounded context | ទិន្នន័យមានកំណត់ |
| `p3.ctrl3.detail` | Logs and events are fetched only when a failure event fires inside an isolated local cluster, away from production workloads. | ទាញយក Log និង Event តែពេលមានបញ្ហាកើតឡើងក្នុង Cluster ឡាបដាច់ដោយឡែក មិនប៉ះពាល់ប្រព័ន្ធ Production ទេ។ |
| `p3.adr1.decision` | Keep the agent strictly read-only | កំណត់ឱ្យ Agent ប្រើបានតែ Read-Only |
| `p3.adr1.why` | Letting an LLM mutate a cluster from partial logs carries a large blast radius. Read-only triage speeds up investigation safely. | ការឱ្យ LLM កែប្រែ Cluster ដោយផ្អែកលើ Log មិនពេញលេញមានហានិភ័យខ្ពស់។ ការវិភាគបែប Read-Only ជួយស្វែងរកបញ្ហាលឿនដោយសុវត្ថិភាព។ |
| `p3.adr1.tradeoff` | An operator still has to verify the diagnosis and edit manifests or memory limits manually. | វិស្វករនៅតែត្រូវផ្ទៀងផ្ទាត់ការវិភាគ និងកែ Manifest ឬដែនកំណត់ Memory ដោយដៃ។ |
| `p3.adr2.decision` | Test failure drills on single-node K3s | សាកល្បងលំហាត់បញ្ហាលើ K3s មួយ Node |
| `p3.adr2.why` | K3s exposes standard Kubernetes APIs and RBAC with low host overhead, so CrashLoopBackOff and OOM drills are repeatable on one machine. | K3s ផ្តល់ API និង RBAC ស្តង់ដារ Kubernetes ដោយប្រើធនធានតិច ធ្វើឱ្យការសាកល្បង CrashLoopBackOff និង OOM ងាយស្រួលធ្វើម្តងទៀតលើម៉ាស៊ីនតែមួយ។ |
| `p3.adr2.tradeoff` | A single-node lab cannot reproduce multi-zone network splits or cloud load balancer edge cases. | ឡាបមួយ Node មិនអាចសាកល្បងបញ្ហាបណ្តាញឆ្លង Zone ឬ Cloud Load Balancer បានទេ។ |

### Secondary Cards (CamboLink21 & lemme-grab-dat)

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `ux.badge` | Selected UX work | ស្នាដៃ UX ជ្រើសរើស |
| `ux.title` | CamboLink21: Bus Booking App Redesign | CamboLink21៖ ការរចនាឡើងវិញកម្មវិធីកក់សំបុត្រឡានក្រុង |
| `ux.shortSummary` | Mobile UX redesign for bus riders in Cambodia. Fixes missing boarding tickets and VPN crash screens while wiring up buried support and 10% app promos. | ការរចនា UX លើទូរស័ព្ទសម្រាប់អ្នកដំណើរឡានក្រុងនៅកម្ពុជា ដើម្បីដោះស្រាយបញ្ហាបាត់សំបុត្រ ការគាំងពេលប្រើ VPN ការលាក់ទំនាក់ទំនងជំនួយ និងប្រូម៉ូសិនបញ្ចុះតម្លៃ 10%។ |
| `ux.openCaseStudy` | Open case study | បើកមើលករណីសិក្សា |
| `sub1.badge` | Sub-system · Browser extension | ប្រព័ន្ធរង · ផ្នែកបន្ថែម Browser |
| `sub1.title` | lemme-grab-dat: Telegram WebK Media Downloader | lemme-grab-dat៖ កម្មវិធីទាញយកមេឌៀ Telegram WebK |
| `sub1.summary` | Chrome, Edge, and Firefox extension for downloading restricted and unrestricted media on Telegram WebK via the media viewer, right-click menu, or batch selection. | ផ្នែកបន្ថែមសម្រាប់ Chrome, Edge និង Firefox ដើម្បីទាញយកមេឌៀទាំងមានកំណត់សិទ្ធិ និងធម្មតាលើ Telegram WebK តាមរយៈផ្ទាំងមើលមេឌៀ ម៉ឺនុយចុចកណ្តុរស្តាំ ឬការជ្រើសរើសទាញយកច្រើនដំណាលគ្នា។ |
| `sub1.releases` | Releases | កំណែចេញផ្សាយ |

---

## 4. Section 02: Tech Stack

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `stack.kicker` | 02 / Stack | 02 / បច្ចេកវិទ្យា |
| `stack.heading` | Core tools and environments | ឧបករណ៍ និងបរិស្ថានស្នូល |
| `stack.lead` | Tools I use across AWS provisioning, Linux hosts, K3s labs, and automated build gates. | ឧបករណ៍ដែលខ្ញុំប្រើសម្រាប់ការបង្កើតហេដ្ឋារចនាសម្ព័ន្ធ AWS ម៉ាស៊ីន Linux ឡាប K3s និងការត្រួតពិនិត្យ Build ស្វ័យប្រវត្តិ។ |
| `stack.domainPrefix` | Domain | ផ្នែក |
| `stack.toolsUnit` | tools | ឧបករណ៍ |
| `stack.d1.title` | Cloud & Networking | Cloud និងបណ្តាញ |
| `stack.d1.summary` | AWS VPC and compute setup on Ubuntu and CentOS hosts behind NGINX. | ការរៀបចំ AWS VPC និងម៉ាស៊ីន Compute លើ Ubuntu និង CentOS នៅពីក្រោយ NGINX។ |
| `stack.d2.title` | IaC & Containers | IaC និង Container |
| `stack.d2.summary` | Terraform modules for cloud resources alongside Docker and K3s workloads. | ម៉ូឌុល Terraform សម្រាប់ធនធាន Cloud រួមជាមួយការដំណើរការ Docker និង K3s។ |
| `stack.d3.title` | CI/CD & Security | CI/CD និងសុវត្ថិភាព |
| `stack.d3.summary` | Jenkins and GitHub Actions pipelines backed by Trivy scans and Prometheus alerts. | Pipeline ក្នុង Jenkins និង GitHub Actions ភ្ជាប់ជាមួយការស្កេន Trivy និងការជូនដំណឹង Prometheus។ |
| `stack.d4.title` | Languages & Data | ភាសាកម្មវិធី និងទិន្នន័យ |
| `stack.d4.summary` | Operations scripting in Python and Bash alongside PostgreSQL. | ការសរសេរស្គ្រីបប្រតិបត្តិការដោយ Python និង Bash រួមជាមួយ PostgreSQL។ |

---

## 5. Section 03: About & Credentials

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `about.kicker` | 03 / About | 03 / អំពីខ្ញុំ |
| `about.heading` | Background and cloud credentials | ប្រវត្តិសិក្សា និងវិញ្ញាបនបត្រ Cloud |
| `about.lead` | Degree coursework at AUPP paired with AWS Academy labs and networking fundamentals. | ការសិក្សាថ្នាក់បរិញ្ញាបត្រនៅ AUPP រួមជាមួយឡាប AWS Academy និងមូលដ្ឋានគ្រឹះបណ្តាញ។ |
| `about.profileLabel` | Profile | ប្រវត្តិសង្ខេប |
| `about.classBadge` | AUPP · Class of 2027 | AUPP · ជំនាន់ 2027 |
| `about.p1` | I am in my final year of a B.S. in Digital Infrastructure at the American University of Phnom Penh, majoring in Cloud Infrastructure. | ខ្ញុំជានិស្សិតឆ្នាំចុងក្រោយថ្នាក់បរិញ្ញាបត្រ Digital Infrastructure ជំនាញ Cloud Infrastructure នៅសាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ (AUPP)។ |
| `about.p2` | Most of my work starts from a blank Linux host or an empty AWS account. I write the Terraform modules and lock down IAM and container policies. Each system records its tradeoffs so another engineer can reproduce the setup without guessing. | ការងារភាគច្រើនរបស់ខ្ញុំចាប់ផ្តើមពីម៉ាស៊ីន Linux ទទេ ឬគណនី AWS ថ្មី។ ខ្ញុំសរសេរម៉ូឌុល Terraform និងរឹតបន្តឹងគោលការណ៍ IAM និង Container។ ប្រព័ន្ធនីមួយៗមានកំណត់ត្រាចំណុចពិចារណាច្បាស់លាស់ ដើម្បីឱ្យវិស្វករផ្សេងអាចដំឡើងឡើងវិញបានដោយមិនបាច់ស្មាន។ |
| `about.eduLabel` | Education | ការសិក្សា |
| `about.eduGraduation` | Expected early 2027 | រំពឹងបញ្ចប់ដើមឆ្នាំ 2027 |
| `about.eduInstitution` | American University of Phnom Penh (AUPP) | សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ (AUPP) |
| `about.eduDegree` | B.S. in Digital Infrastructure (Cloud Infrastructure Major) | បរិញ្ញាបត្រ Digital Infrastructure (ជំនាញ Cloud Infrastructure) |
| `about.course1` | Cloud Architecture | ស្ថាបត្យកម្ម Cloud |
| `about.course2` | Linux Administration | ការគ្រប់គ្រងប្រព័ន្ធ Linux |
| `about.course3` | Networking | បណ្តាញកុំព្យូទ័រ |
| `about.course4` | Cybersecurity | សុវត្ថិភាពសាយប័រ |
| `about.credlyLabel` | Credly records | កំណត់ត្រា Credly |
| `about.credlyHeading` | AWS Academy lab badges | ផ្លាកសញ្ញាឡាប AWS Academy |
| `about.credlySub` | Select any badge to open the public Credly verification page. | ចុចលើផ្លាកសញ្ញាណាមួយ ដើម្បីបើកទំព័រផ្ទៀងផ្ទាត់សាធារណៈលើ Credly។ |
| `about.verify` | Verify | ផ្ទៀងផ្ទាត់ |
| `about.extraHeading` | Additional coursework and workshops | វគ្គសិក្សា និងសិក្ខាសាលាបន្ថែម |
| `about.metaCoursework` | Coursework | វគ្គសិក្សា |

---

## 6. Section 04: Experience

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `exp.kicker` | 04 / Experience | 04 / បទពិសោធន៍ |
| `exp.heading` | Work experience | បទពិសោធន៍ការងារ |
| `exp.lead` | Production ICT internship plus earlier part-time work in Phnom Penh. | កម្មសិក្សា ICT លើប្រព័ន្ធផលិតកម្ម រួមជាមួយការងារក្រៅម៉ោងមុនៗនៅភ្នំពេញ។ |
| `exp.primary.role` | ICT Intern | អ្នកហាត់ការ ICT |
| `exp.primary.badge` | Technical Internship | កម្មសិក្សាបច្ចេកទេស |
| `exp.primary.period` | May 2026 - August 2026 | ឧសភា 2026 - សីហា 2026 |
| `exp.primary.summary` | Worked with the ICT engineering team and the Delivery Function to gather operational requirements. Documented process flow diagrams and built reporting dashboards on the company production system. | ធ្វើការជាមួយក្រុមវិស្វករ ICT និងផ្នែក Delivery Function ដើម្បីប្រមូលតម្រូវការប្រតិបត្តិការ។ រៀបចំឯកសារដ្យាក្រាមលំហូរការងារ និងសាងសង់ផ្ទាំងរបាយការណ៍លើប្រព័ន្ធផលិតកម្មរបស់ក្រុមហ៊ុន។ |
| `exp.primary.h1` | Requirements gathering | ការប្រមូលតម្រូវការ |
| `exp.primary.h2` | Process flow diagrams | ដ្យាក្រាមលំហូរការងារ |
| `exp.primary.h3` | Reporting dashboards | ផ្ទាំងរបាយការណ៍ |
| `exp.primary.h4` | Production system | ប្រព័ន្ធផលិតកម្ម |
| `exp.earlierHeading` | Earlier roles | ការងារមុនៗ |
| `exp.r1.role` | Food Tour Guide | មគ្គុទ្ទេសក៍ទេសចរណ៍ម្ហូបអាហារ |
| `exp.r1.period` | 2023 - Present | 2023 - បច្ចុប្បន្ន |
| `exp.r1.summary` | Lead live food tours in Phnom Penh for international visitors. | ដឹកនាំដំណើរទេសចរណ៍ម្ហូបអាហារនៅភ្នំពេញសម្រាប់ភ្ញៀវអន្តរជាតិ។ |
| `exp.r2.role` | English Tutor | គ្រូបង្រៀនភាសាអង់គ្លេស |
| `exp.r2.period` | 2022 - 2023 | 2022 - 2023 |
| `exp.r2.summary` | Taught English grammar and speaking to a class of 30 high school students. | បង្រៀនវេយ្យាករណ៍ និងការនិយាយភាសាអង់គ្លេសដល់សិស្សវិទ្យាល័យ 30 នាក់។ |

---

## 7. Section 05: Direct Contact & Footer

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `contact.kicker` | 05 / Contact | 05 / ទំនាក់ទំនង |
| `contact.heading` | Direct contact | ទំនាក់ទំនងផ្ទាល់ |
| `contact.lead` | Reach out directly by email or open my GitHub, LinkedIn, and resume below. | ទាក់ទងផ្ទាល់តាមអ៊ីមែល ឬបើកមើល GitHub, LinkedIn និងប្រវត្តិរូបខាងក្រោម។ |
| `contact.primaryEmail` | Primary email | អ៊ីមែលចម្បង |
| `contact.copyEmail` | Copy email | ចម្លងអ៊ីមែល |
| `contact.copied` | Copied | បានចម្លង |
| `contact.copiedSr` | Email address copied to clipboard. | បានចម្លងអាសយដ្ឋានអ៊ីមែលរួចរាល់។ |
| `contact.openMail` | Open mail | បើកអ៊ីមែល |
| `contact.location` | Phnom Penh, Cambodia · Open to Remote & SEA | ភ្នំពេញ, កម្ពុជា · បើកទទួលការងារពីចម្ងាយ និងអាស៊ីអាគ្នេយ៍ |
| `contact.resumePdf` | Resume PDF | ប្រវត្តិរូប PDF |
| `footer.copyright` | © 2026 Pov Visal. Cloud Infrastructure and DevOps Portfolio. | © 2026 Pov Visal។ ផតហ្វូលីយ៉ូ Cloud Infrastructure និង DevOps។ |
| `footer.top` | Top ↑ | ទៅលើ ↑ |

---

## 8. CamboLink21 Modal (Optional — Confirm if You Want Modal Translated Too)

| Key | English | Khmer (Draft) |
| --- | --- | --- |
| `modal.badge` | Selected UX case study | ករណីសិក្សា UX ជ្រើសរើស |
| `modal.closeAria` | Close case study | បិទករណីសិក្សា |
| `modal.screensHeading` | Exported Figma screens | អេក្រង់ Figma ដែលបាននាំចេញ |
| `modal.prevScreen` | Previous screen | អេក្រង់មុន |
| `modal.nextScreen` | Next screen | អេក្រង់បន្ទាប់ |
| `modal.m1.label` | Android 15 audit | ការត្រួតពិនិត្យ Android 15 |
| `modal.m1.value` | 10 issues (3 Sev-4) | 10 បញ្ហា (កម្រិតធ្ងន់ 3) |
| `modal.m2.label` | User research | ការស្រាវជ្រាវអ្នកប្រើប្រាស់ |
| `modal.m2.value` | 5 interviews + 1 live obs | សម្ភាសន៍ 5 នាក់ + សង្កេតផ្ទាល់ 1 |
| `modal.m3.label` | Primary CTA contrast | កម្រិតពណ៌ប៊ូតុងចម្បង |
| `modal.m3.value` | 8.2:1 Lime + Ink | 8.2:1 Lime + Ink |
| `modal.m4.label` | Touch target floor | ទំហំប៊ូតុងចុចអប្បបរមា |
| `modal.m4.value` | 44-48px across 3 flows | 44-48px លើលំហូរទាំង 3 |
| `modal.s1.title` | Home screen & route search | អេក្រង់ដើម និងការស្វែងរកផ្លូវ |
| `modal.s1.caption` | Khmer/English greeting puts 44px route search, 8.2:1 Lime CTA, and destination cards above the fold. | ការស្វាគមន៍ពីរភាសា ដាក់ប្រអប់ស្វែងរក 44px ប៊ូតុង Lime 8.2:1 និងកាតគោលដៅនៅលើអេក្រង់ដំបូង។ |
| `modal.s2.title` | Active tickets & offline QR | សំបុត្រសកម្ម និង QR គ្មានអ៊ីនធឺណិត |
| `modal.s2.caption` | Dedicated 48px Tickets tab opens an offline-saved pass with seat 14A, Gate 04, and QR code CL21-88492. | ផ្ទាំង Tickets ទំហំ 48px បើកសំបុត្រដែលរក្សាទុកក្រៅបណ្តាញ មានលេខកៅអី 14A, Gate 04 និង QR កូដ CL21-88492។ |
| `modal.s3.title` | Customer support modal | ផ្ទាំងទំនាក់ទំនងសេវាបម្រើអតិថិជន |
| `modal.s3.caption` | Lists daily support hours (5:00 AM - 11:00 PM), 24/7 urgent hotline, Phnom Penh HQ address, and FAQ fallback. | បង្ហាញម៉ោងបម្រើប្រចាំថ្ងៃ (5:00 ព្រឹក - 11:00 យប់) លេខបន្ទាន់ 24/7 អាសយដ្ឋានស្នាក់ការភ្នំពេញ និងសំណួរញឹកញាប់។ |
| `modal.s4.title` | Offers & 10% app promos | ការផ្តល់ជូន និងប្រូម៉ូសិន 10% ក្នុងកម្មវិធី |
| `modal.s4.caption` | Direct promo cards for PCHUMBEN10 (10% off) and CAMBOPASS3 (12,000 KHR) with 1-tap apply buttons. | កាតប្រូម៉ូសិនផ្ទាល់សម្រាប់ PCHUMBEN10 (បញ្ចុះ 10%) និង CAMBOPASS3 (12,000 រៀល) ដោយចុចប្រើតែម្តង។ |
| `modal.s5.title` | Case study deck cover (01 / 14) | ទំព័រក្របករណីសិក្សា (01 / 14) |
| `modal.s5.caption` | Opening sheet of the 14-page Figma case study covering scope, WCAG AA contrast targets, and three flows. | ទំព័រដំបូងនៃករណីសិក្សា Figma 14 ទំព័រ ដែលសង្ខេបវិសាលភាព គោលដៅកម្រិតពណ៌ WCAG AA និងលំហូរទាំង 3។ |
| `modal.sec1.heading` | Audit and core problems | ការត្រួតពិនិត្យ និងបញ្ហាស្នូល |
| `modal.sec1.body` | An Android 15 audit on Sep 11, 2026 found 10 usability issues across three walkthroughs. Three Severity-4 blockers broke search and boarding. | ការត្រួតពិនិត្យលើ Android 15 ថ្ងៃ 11 កញ្ញា 2026 រកឃើញបញ្ហាប្រើប្រាស់ 10 កន្លែង ក្នុងនោះមានបញ្ហាកម្រិតធ្ងន់ 3 ដែលរំខានការស្វែងរក និងការឡើងឡាន។ |
| `modal.sec1.b1` | Empty home search froze the route dropdown until the app restarted. | ការស្វែងរកទទេធ្វើឱ្យប្រអប់ជ្រើសរើសផ្លូវគាំង រហូតដល់បិទបើកកម្មវិធីវិញ។ |
| `modal.sec1.b2` | VPN traffic triggered raw Cloudflare HTML pages. The Tickets tab returned raw `<!DOCTYPE html>` with no offline pass. | ការប្រើ VPN បង្ហាញកូដ HTML របស់ Cloudflare ហើយផ្ទាំង Tickets បង្ហាញ `<!DOCTYPE html>` ដោយគ្មានសំបុត្រក្រៅបណ្តាញ។ |
| `modal.sec1.b3` | Route titles mixed hardcoded Khmer and English, empty searches showed fake Available rows, and translucent checkout buttons overlapped content. | ឈ្មោះផ្លូវលាយឡំខ្មែរនិងអង់គ្លេស ការស្វែងរកទទេបង្ហាញជួរ Available ក្លែងក្លាយ ហើយប៊ូតុងទូទាត់ជាន់លើអក្សរ។ |
| `modal.sec2.heading` | User research | ការស្រាវជ្រាវអ្នកប្រើប្រាស់ |
| `modal.sec2.body` | Five adult rider interviews in Phnom Penh (Sep 5-26, 2026) and one live iPhone observation showed why loyal Cambolink riders still book on RedBus. | ការសម្ភាសន៍អ្នកដំណើរ 5 នាក់នៅភ្នំពេញ (5-26 កញ្ញា 2026) និងការសង្កេតផ្ទាល់លើ iPhone បង្ហាញមូលហេតុដែលអតិថិជននៅតែទៅកក់លើ RedBus។ |
| `modal.sec2.b1` | Riders treat base fares as average. They book direct only when the 10% app promo and ABA or ACLEDA checkout work cleanly. | អ្នកដំណើរគិតថាតម្លៃធម្មតាប្រហាក់ប្រហែលគ្នា ដូច្នេះពួកគេកក់ផ្ទាល់លុះត្រាតែប្រូម៉ូសិន 10% និងការទូទាត់ ABA ឬ ACLEDA ដំណើរការរលូន។ |
| `modal.sec2.b2` | Vanishing post-payment tickets forced riders to call customer service right before boarding. | សំបុត្រដែលបាត់បន្ទាប់ពីបង់ប្រាក់ បង្ខំឱ្យអ្នកដំណើរទូរស័ព្ទទៅសេវាអតិថិជនមុនពេលឡើងឡាន។ |
| `modal.sec2.b3` | During live observation, the rider tapped a quick Siem Reap destination chip right away instead of typing the route. | ក្នុងការសង្កេតផ្ទាល់ អ្នកប្រើប្រាស់ចុចលើប៊ូតុងគោលដៅសៀមរាបភ្លាមៗ ជំនួសឱ្យការវាយឈ្មោះផ្លូវ។ |
| `modal.sec3.heading` | Design system and WCAG AA contrast | ប្រព័ន្ធរចនា និងកម្រិតពណ៌ WCAG AA |
| `modal.sec3.body` | Built an 8pt baseline grid (4 columns, 16px margin, 20px gutter) with Instrument Sans, Inter, and Kantumruy Pro for Khmer text. Every color pair meets WCAG AA (>= 4.5:1). | រៀបចំប្រព័ន្ធ Grid 8pt (4 ជួរឈរ, margin 16px, gutter 20px) ដោយប្រើ Instrument Sans, Inter និង Kantumruy Pro សម្រាប់អក្សរខ្មែរ។ គូពណ៌ទាំងអស់ឆ្លងកាត់ WCAG AA (>= 4.5:1)។ |
| `modal.sec3.b1` | Replaced failing legacy green (#17A36A at 3.24:1) with Lime #92C947 and Ink #181818 (8.2:1). | ប្តូរពណ៌បៃតងចាស់ (#17A36A កម្រិត 3.24:1) មក Lime #92C947 ជាមួយអក្សរ #181818 (8.2:1)។ |
| `modal.sec3.b2` | Set action text on white to #117E52 (5.08:1) and replaced failing red (#ED3636 at 4.05:1) with #CC2424 (5.37:1). | កំណត់អក្សរសកម្មភាពលើផ្ទៃសទៅ #117E52 (5.08:1) និងប្តូរពណ៌ក្រហមចាស់ (#ED3636 កម្រិត 4.05:1) ទៅ #CC2424 (5.37:1)។ |
| `modal.sec3.b3` | Set buttons, inputs, and the 4-tab bottom bar (Home, Tickets, Routes, Account) to 44-48px tap targets. | កំណត់ប៊ូតុង ប្រអប់បញ្ចូល និងរបារខាងក្រោម 4 ផ្ទាំង (Home, Tickets, Routes, Account) ឱ្យមានទំហំចុច 44-48px។ |
| `modal.sec4.heading` | Three redesigned flows | លំហូរទាំង 3 ដែលបានរចនាឡើងវិញ |
| `modal.sec4.body` | Every task path ships with an explicit empty or offline fallback so riders never hit a blank dead end. | គ្រប់លំហូរការងារមានទំព័រទទេ ឬទំព័របម្រុងក្រៅបណ្តាញច្បាស់លាស់ ដើម្បីកុំឱ្យអ្នកដំណើរជាប់គាំង។ |
| `modal.sec4.b1` | Active tickets: Offline-saved boarding card with seat, gate, QR pass (CL21-88492), support link, and a Browse Routes empty state. | សំបុត្រសកម្ម៖ កាតឡើងឡានក្រៅបណ្តាញ មានកៅអី Gate, QR (CL21-88492) តំណជំនួយ និងប៊ូតុងរកផ្លូវពេលគ្មានសំបុត្រ។ |
| `modal.sec4.b2` | Support hub: Fixed the mislabeled Account header, renamed the Support row to Help & Contact Support, and added 5:00 AM - 11:00 PM live hours plus a 24/7 urgent line. | មជ្ឈមណ្ឌលជំនួយ៖ កែចំណងជើង Account ប្តូរឈ្មោះជួរជំនួយទៅ Help & Contact Support និងបន្ថែមម៉ោងបម្រើ 5:00 ព្រឹក - 11:00 យប់ ព្រមទាំងលេខបន្ទាន់ 24/7។ |
| `modal.sec4.b3` | Promotions: Replaced the unlinked grey Home banner with a clickable 10% Pchum Ben card wired to 1-tap Copy & Apply for PCHUMBEN10. | ប្រូម៉ូសិន៖ ប្តូរផ្ទាំងប្រផេះដែលចុចមិនបាន មកជាកាតភ្ជុំបិណ្ឌបញ្ចុះ 10% ដែលចុចចម្លង និងប្រើកូដ PCHUMBEN10 ភ្លាមៗ។ |
| `modal.sec5.heading` | Usability test and limits | ការសាកល្បងប្រើប្រាស់ និងដែនកំណត់ |
| `modal.sec5.body` | A moderated think-aloud test on Nov 11, 2026 caught two defects that were fixed before handoff. UI changes alone cannot solve backend blocks. | ការសាកល្បងជាមួយអ្នកប្រើប្រាស់ថ្ងៃ 11 វិច្ឆិកា 2026 រកឃើញបញ្ហា 2 ដែលបានកែមុនបញ្ចប់។ ការកែ UI តែឯងមិនអាចដោះស្រាយបញ្ហា Backend បានទេ។ |
| `modal.sec5.b1` | Fixed the dead Home promo banner by linking it straight to PCHUMBEN10 with 1-tap apply. | ដោះស្រាយផ្ទាំងប្រូម៉ូសិនដែលចុចមិនបាន ដោយភ្ជាប់ផ្ទាល់ទៅកូដ PCHUMBEN10 ចុចប្រើតែម្តង។ |
| `modal.sec5.b2` | Fixed support discovery by correcting the Account header and surfacing support hours plus an after-hours FAQ. | កែលម្អការស្វែងរកជំនួយ ដោយកែចំណងជើង Account និងបង្ហាញម៉ោងបម្រើ រួមជាមួយ FAQ ក្រៅម៉ោង។ |
| `modal.sec5.b3` | Open limits: Cloudflare VPN blocks and server ticket-sync lag require backend fixes. Next tests need 3-5 bus riders on weak cellular signal plus full ABA/ACLEDA KHR checkout. | ដែនកំណត់នៅសល់៖ ការរារាំង VPN របស់ Cloudflare និងភាពយឺតយ៉ាវនៃការធ្វើសមកាលកម្មសំបុត្រត្រូវការកែ Backend។ ការសាកល្បងបន្ទាប់ត្រូវធ្វើជាមួយអ្នកដំណើរ 3-5 នាក់លើសេវាខ្សោយ និងការទូទាត់ ABA/ACLEDA ជាប្រាក់រៀល។ |

---

## Decisions to Confirm Before Implementation

1. **Name display in Khmer (`hero.name`)**: Keep `Pov Visal` in English (common for international DevOps portfolios) or switch to `ពៅ វិសាល` when Khmer is active?
2. **SVG diagram labels**: Keep the 3 technical SVG architecture diagrams in English (standard for infrastructure labels like `Jenkins CI/CD`, `S3 Remote State`, `Kyverno Policies`) or translate zone headers too?
3. **Toggle placement & persistence**: Compact `EN | ខ្មែរ` pill in `NavBar` saved in `localStorage` (`visalpov_lang`), defaulting to `EN`?

export const ExpressHubDiagram = () => (
  <svg
    viewBox="0 0 920 245"
    className="w-full h-auto min-w-[660px]"
    role="img"
    aria-label="ExpressHub diagram showing Jenkins triggering SonarQube and Trivy checks, Terraform provisioning AWS VPC and EC2 with S3 remote state and DynamoDB locking, and Prometheus scraping metrics into Grafana"
  >
    <defs>
      <pattern id="eh-bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="eh-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
      <marker id="eh-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#B04412" />
      </marker>
    </defs>

    <rect width="920" height="245" rx="8" fill="#F8FAFC" />
    <rect width="920" height="245" rx="8" fill="url(#eh-bp-grid)" />

    <text x="24" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      DEVSECOPS PIPELINE
    </text>
    <text x="394" y="26" fill="#B04412" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      AWS CLOUD &amp; IAC STATE
    </text>
    <text x="720" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      OBSERVABILITY
    </text>

    {/* AWS VPC Boundary */}
    <rect
      x="382"
      y="38"
      width="308"
      height="188"
      rx="8"
      fill="#FFFFFF"
      stroke="#B04412"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />

    {/* Node 1: Jenkins */}
    <g transform="translate(24, 62)">
      <rect width="144" height="82" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="72" y="28" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Jenkins CI/CD
      </text>
      <text x="72" y="48" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Main Push Trigger
      </text>
      <text x="72" y="66" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        DockerHub + Deploy
      </text>
    </g>

    <line x1="168" y1="103" x2="196" y2="103" stroke="#111827" strokeWidth="1.75" markerEnd="url(#eh-ink)" />

    {/* Node 2: SonarQube + Trivy */}
    <g transform="translate(202, 62)">
      <rect width="152" height="82" rx="6" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="76" y="25" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        QUALITY &amp; SEC GATE
      </text>
      <text x="76" y="47" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        SonarQube + Trivy
      </text>
      <text x="76" y="66" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        SAST + Image Scan
      </text>
    </g>

    <line x1="354" y1="103" x2="392" y2="103" stroke="#B04412" strokeWidth="1.75" markerEnd="url(#eh-primary)" />

    {/* Node 3: Terraform IaC */}
    <g transform="translate(398, 54)">
      <rect width="128" height="72" rx="6" fill="#F8FAFC" stroke="#111827" strokeWidth="1.5" />
      <text x="64" y="27" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Terraform IaC
      </text>
      <text x="64" y="45" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Scoped IAM
      </text>
      <text x="64" y="60" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Modular VPC / SG
      </text>
    </g>

    {/* S3 + DynamoDB State */}
    <line x1="462" y1="126" x2="462" y2="156" stroke="#4B5563" strokeWidth="1.4" strokeDasharray="3 3" />
    <g transform="translate(398, 158)">
      <rect width="128" height="52" rx="6" fill="#F8FAFC" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="64" y="23" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        S3 Remote State
      </text>
      <text x="64" y="40" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        + DynamoDB Lock
      </text>
    </g>

    <line x1="526" y1="90" x2="550" y2="90" stroke="#111827" strokeWidth="1.75" markerEnd="url(#eh-ink)" />

    {/* Node 4: AWS EC2 */}
    <g transform="translate(556, 54)">
      <rect width="118" height="156" rx="6" fill="#FFFFFF" stroke="#B04412" strokeWidth="1.75" />
      <text x="59" y="26" textAnchor="middle" fill="#B04412" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        AWS EC2
      </text>
      <text x="59" y="47" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Multi-Node
      </text>
      <rect x="13" y="64" width="92" height="32" rx="4" fill="#F8FAFC" stroke="#D1D5DB" strokeWidth="1.25" />
      <text x="59" y="84" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Docker App
      </text>
      <rect x="13" y="106" width="92" height="34" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.25" />
      <text x="59" y="127" textAnchor="middle" fill="#14532D" fontSize="9.2" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        SSH/HTTP Check
      </text>
    </g>

    <line x1="674" y1="122" x2="714" y2="122" stroke="#111827" strokeWidth="1.75" markerEnd="url(#eh-ink)" />

    {/* Node 5: Prometheus + Grafana */}
    <g transform="translate(720, 54)">
      <rect width="176" height="72" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="88" y="30" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Prometheus
      </text>
      <text x="88" y="50" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Metrics Scrape &amp; Alerts
      </text>
    </g>
    <line x1="808" y1="126" x2="808" y2="152" stroke="#111827" strokeWidth="1.6" markerEnd="url(#eh-ink)" />
    <g transform="translate(720, 158)">
      <rect width="176" height="52" rx="6" fill="#111827" stroke="#111827" strokeWidth="1.5" />
      <text x="88" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Grafana Dashboards
      </text>
      <text x="88" y="40" textAnchor="middle" fill="#F97316" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Host · Container · Uptime
      </text>
    </g>
  </svg>
);

export const SupplyChainDiagram = () => (
  <svg
    viewBox="0 0 920 245"
    className="w-full h-auto min-w-[660px]"
    role="img"
    aria-label="Zero-Trust Supply Chain Gate diagram showing GitHub Actions build with digest pinning, Trivy CVE scan with fail path, OCI registry, Kyverno admission control with deny path, and K3s workloads"
  >
    <defs>
      <pattern id="sc-bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="sc-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
      <marker id="sc-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
      </marker>
      <marker id="sc-success" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803D" />
      </marker>
    </defs>

    <rect width="920" height="245" rx="8" fill="#F8FAFC" />
    <rect width="920" height="245" rx="8" fill="url(#sc-bp-grid)" />

    <text x="24" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      CI BUILD &amp; VULNERABILITY GATE
    </text>
    <text x="526" y="26" fill="#B04412" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      K3S ADMISSION BOUNDARY
    </text>

    <rect
      x="512"
      y="38"
      width="388"
      height="188"
      rx="8"
      fill="#FFFFFF"
      stroke="#B04412"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />

    {/* Node 1: GitHub Actions */}
    <g transform="translate(24, 66)">
      <rect width="136" height="74" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="68" y="29" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        GitHub Actions
      </text>
      <text x="68" y="47" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Docker Build
      </text>
      <text x="68" y="62" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Digest Pinning
      </text>
    </g>

    <line x1="160" y1="103" x2="193" y2="103" stroke="#111827" strokeWidth="1.75" markerEnd="url(#sc-ink)" />

    {/* Node 2: Trivy */}
    <g transform="translate(199, 59)">
      <rect width="146" height="88" rx="6" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="73" y="24" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        SECURITY GATE
      </text>
      <text x="73" y="46" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Trivy Scanner
      </text>
      <text x="73" y="63" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        FS + Image CVEs
      </text>
      <text x="73" y="79" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Block HIGH / CRIT
      </text>
    </g>

    {/* Trivy Fail Path */}
    <line x1="272" y1="147" x2="272" y2="180" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#sc-danger)" />
    <rect x="197" y="186" width="150" height="30" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
    <text x="272" y="205" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" fontWeight="700">
      FAIL BUILD (CVE &gt;= HIGH)
    </text>

    <line x1="345" y1="103" x2="373" y2="103" stroke="#15803D" strokeWidth="1.75" markerEnd="url(#sc-success)" />

    {/* Node 3: OCI Registry */}
    <g transform="translate(379, 70)">
      <rect width="112" height="66" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="56" y="30" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        OCI Registry
      </text>
      <text x="56" y="49" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Pinned Digest
      </text>
    </g>

    <line x1="491" y1="103" x2="529" y2="103" stroke="#111827" strokeWidth="1.75" markerEnd="url(#sc-ink)" />

    {/* Node 4: Kyverno */}
    <g transform="translate(535, 59)">
      <rect width="168" height="88" rx="6" fill="#111827" stroke="#111827" strokeWidth="1.5" />
      <text x="84" y="24" textAnchor="middle" fill="#F97316" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        ADMISSION CONTROL
      </text>
      <text x="84" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Kyverno Policies
      </text>
      <text x="84" y="63" textAnchor="middle" fill="#D1D5DB" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Verify + No :latest
      </text>
      <text x="84" y="79" textAnchor="middle" fill="#F97316" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Enforce Non-Root
      </text>
    </g>

    {/* Kyverno Deny Path */}
    <line x1="619" y1="147" x2="619" y2="180" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#sc-danger)" />
    <rect x="541" y="186" width="156" height="30" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
    <text x="619" y="205" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" fontWeight="700">
      DENY UNVERIFIED POD
    </text>

    <line x1="703" y1="103" x2="734" y2="103" stroke="#15803D" strokeWidth="1.75" markerEnd="url(#sc-success)" />

    {/* Node 5: K3s Workloads */}
    <g transform="translate(740, 66)">
      <rect width="144" height="74" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <text x="72" y="29" textAnchor="middle" fill="#14532D" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        K3s Workloads
      </text>
      <text x="72" y="47" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Approved Pods Only
      </text>
      <text x="72" y="62" textAnchor="middle" fill="#14532D" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        API Server Enforced
      </text>
    </g>
  </svg>
);

export const AiSreDiagram = () => (
  <svg
    viewBox="0 0 920 245"
    className="w-full h-auto min-w-[660px]"
    role="img"
    aria-label="AI SRE Triage Agent read-only lab diagram showing K3s failure events flowing into a read-only Python watcher, LLM triage step, and human-reviewed report"
  >
    <defs>
      <pattern id="ai-bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="ai-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
      <marker id="ai-success" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803D" />
      </marker>
    </defs>

    <rect width="920" height="245" rx="8" fill="#F8FAFC" />
    <rect width="920" height="245" rx="8" fill="url(#ai-bp-grid)" />

    <text x="24" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      K3S LAB SIGNALS
    </text>
    <text x="266" y="26" fill="#B04412" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      READ-ONLY RBAC DIAGNOSTICS BOUNDARY
    </text>
    <text x="706" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      HUMAN REVIEW
    </text>

    <rect
      x="252"
      y="38"
      width="422"
      height="188"
      rx="8"
      fill="#FFFFFF"
      stroke="#B04412"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />

    {/* Node 1: K3s Cluster */}
    <g transform="translate(24, 54)">
      <rect width="190" height="156" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="95" y="28" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        K3s Lab Cluster
      </text>
      <text x="95" y="47" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Pod Events &amp; Logs
      </text>
      <rect x="16" y="63" width="158" height="24" rx="4" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.25" />
      <text x="95" y="79" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        CrashLoopBackOff
      </text>
      <rect x="16" y="93" width="158" height="24" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.25" />
      <text x="95" y="109" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        OOMKilled / Exit 137
      </text>
      <rect x="16" y="123" width="158" height="22" rx="4" fill="#F8FAFC" stroke="#D1D5DB" strokeWidth="1.25" />
      <text x="95" y="138" textAnchor="middle" fill="#374151" fontSize="9" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Readiness Probe Fail
      </text>
    </g>

    <line x1="214" y1="122" x2="266" y2="122" stroke="#111827" strokeWidth="1.75" markerEnd="url(#ai-ink)" />

    {/* Node 2: Python Watcher */}
    <g transform="translate(272, 66)">
      <rect width="168" height="112" rx="6" fill="#F8FAFC" stroke="#111827" strokeWidth="1.5" />
      <text x="84" y="25" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        WATCHER AGENT
      </text>
      <text x="84" y="47" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Python Client
      </text>
      <text x="84" y="67" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        get · list · watch
      </text>
      <rect x="18" y="79" width="132" height="22" rx="4" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.25" />
      <text x="84" y="94" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Bounded Log Tail
      </text>
    </g>

    <line x1="440" y1="122" x2="476" y2="122" stroke="#111827" strokeWidth="1.75" markerEnd="url(#ai-ink)" />

    {/* Node 3: LLM Triage */}
    <g transform="translate(482, 66)">
      <rect width="172" height="112" rx="6" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="86" y="25" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        LLM TRIAGE
      </text>
      <text x="86" y="47" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Root-Cause Prompt
      </text>
      <text x="86" y="67" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Events + Log Tail
      </text>
      <rect x="18" y="79" width="136" height="22" rx="4" fill="#FFFFFF" stroke="#111827" strokeWidth="1.25" />
      <text x="86" y="94" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Structured Summary
      </text>
    </g>

    <text x="463" y="207" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
      GUARDRAIL: ZERO CREATE / PATCH / DELETE PERMISSIONS
    </text>

    <line x1="654" y1="122" x2="696" y2="122" stroke="#15803D" strokeWidth="1.75" markerEnd="url(#ai-success)" />

    {/* Node 4: Triage Report */}
    <g transform="translate(702, 54)">
      <rect width="194" height="156" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <text x="97" y="29" textAnchor="middle" fill="#14532D" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Triage Report
      </text>
      <text x="97" y="48" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Engineer Review Only
      </text>
      <rect x="16" y="66" width="162" height="28" rx="4" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.25" />
      <text x="97" y="84" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Likely Failure Cause
      </text>
      <rect x="16" y="104" width="162" height="30" rx="4" fill="#111827" stroke="#111827" />
      <text x="97" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Manual kubectl Checks
      </text>
    </g>
  </svg>
);

export const LoanPredictDiagram = () => (
  <svg
    viewBox="0 0 920 245"
    className="w-full h-auto min-w-[660px]"
    role="img"
    aria-label="Loan Approval Predictor diagram showing Vite frontend on Vercel polling health and sending requests through FastAPI guardrails and a 4-model stacking ensemble on Render"
  >
    <defs>
      <pattern id="lp-bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="lp-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
      <marker id="lp-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#B04412" />
      </marker>
      <marker id="lp-success" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803D" />
      </marker>
    </defs>

    <rect width="920" height="245" rx="8" fill="#F8FAFC" />
    <rect width="920" height="245" rx="8" fill="url(#lp-bp-grid)" />

    <text x="24" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      EDGE FRONTEND (VERCEL)
    </text>
    <text x="268" y="26" fill="#B04412" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      FASTAPI SERVICE (RENDER · 1 WORKER)
    </text>
    <text x="706" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      INFERENCE OUTPUT
    </text>

    {/* Render Backend Boundary */}
    <rect
      x="254"
      y="38"
      width="420"
      height="188"
      rx="8"
      fill="#FFFFFF"
      stroke="#B04412"
      strokeWidth="1.5"
      strokeDasharray="6 4"
    />

    {/* Node 1: Vite Frontend */}
    <g transform="translate(24, 58)">
      <rect width="192" height="148" rx="6" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="96" y="28" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Vite Web App
      </text>
      <text x="96" y="47" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        loan-predict.visalpov.cv
      </text>
      <rect x="16" y="62" width="160" height="26" rx="4" fill="#F8FAFC" stroke="#D1D5DB" strokeWidth="1.25" />
      <text x="96" y="79" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        GET /health Wake Poll
      </text>
      <rect x="16" y="96" width="160" height="26" rx="4" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.25" />
      <text x="96" y="113" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Single + Batch Scoring
      </text>
    </g>

    <line x1="216" y1="124" x2="268" y2="124" stroke="#B04412" strokeWidth="1.75" markerEnd="url(#lp-primary)" />

    {/* Node 2: FastAPI Guardrails */}
    <g transform="translate(274, 58)">
      <rect width="170" height="122" rx="6" fill="#F8FAFC" stroke="#111827" strokeWidth="1.5" />
      <text x="85" y="25" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        API GUARDRAILS
      </text>
      <text x="85" y="47" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        FastAPI + Pydantic
      </text>
      <text x="85" y="67" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        60 req/min · 1 MiB Cap
      </text>
      <rect x="15" y="80" width="140" height="26" rx="4" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.25" />
      <text x="85" y="97" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        CORS + X-Request-ID
      </text>
    </g>

    <line x1="444" y1="119" x2="476" y2="119" stroke="#111827" strokeWidth="1.75" markerEnd="url(#lp-ink)" />

    {/* Node 3: Stacking Ensemble */}
    <g transform="translate(482, 58)">
      <rect width="174" height="122" rx="6" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="87" y="25" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        STACKING ENSEMBLE
      </text>
      <text x="87" y="47" textAnchor="middle" fill="#111827" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        4 Joblib Pipelines
      </text>
      <text x="87" y="67" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        RF + GB + DT -&gt; LogReg
      </text>
      <rect x="15" y="80" width="144" height="26" rx="4" fill="#FFFFFF" stroke="#111827" strokeWidth="1.25" />
      <text x="87" y="97" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        98.13% Acc · 0.9987 AUC
      </text>
    </g>

    <text x="464" y="207" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
      PRELOADED AT STARTUP · FITS 1 GIB FREE-TIER MEMORY
    </text>

    <line x1="656" y1="119" x2="696" y2="119" stroke="#15803D" strokeWidth="1.75" markerEnd="url(#lp-success)" />

    {/* Node 4: Response & Error Envelope */}
    <g transform="translate(702, 58)">
      <rect width="194" height="148" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <text x="97" y="29" textAnchor="middle" fill="#14532D" fontSize="12.5" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        JSON Response
      </text>
      <text x="97" y="48" textAnchor="middle" fill="#111827" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        POST /predict &amp; /batch
      </text>
      <rect x="16" y="64" width="162" height="28" rx="4" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.25" />
      <text x="97" y="82" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Decision + Probability
      </text>
      <rect x="16" y="102" width="162" height="30" rx="4" fill="#111827" stroke="#111827" />
      <text x="97" y="121" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        422 / 429 Error Envelope
      </text>
    </g>
  </svg>
);

export function ProjectDiagram({ diagramId }) {
  switch (diagramId) {
    case 'expresshub':
      return <ExpressHubDiagram />;
    case 'supply-chain':
      return <SupplyChainDiagram />;
    case 'loan-prediction':
      return <LoanPredictDiagram />;
    default:
      return null;
  }
}

const ExpressHubThumbnail = () => (
  <svg
    viewBox="0 0 400 250"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <pattern id="thumb-eh-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="thumb-eh-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
    </defs>

    <rect width="400" height="250" fill="#F8FAFC" />
    <rect width="400" height="250" fill="url(#thumb-eh-grid)" />

    {/* Node 1: Code Push */}
    <g transform="translate(22, 82)">
      <rect width="98" height="86" rx="8" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="49" y="34" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Code Push
      </text>
      <text x="49" y="54" textAnchor="middle" fill="#4B5563" fontSize="10" fontFamily="'JetBrains Mono', monospace">
        Jenkins CI
      </text>
      <rect x="18" y="64" width="62" height="10" rx="3" fill="#F3F4F6" />
    </g>

    <line x1="120" y1="125" x2="144" y2="125" stroke="#111827" strokeWidth="2" markerEnd="url(#thumb-eh-arrow)" />

    {/* Node 2: Security Gate */}
    <g transform="translate(150, 82)">
      <rect width="100" height="86" rx="8" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="50" y="28" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        GATE
      </text>
      <text x="50" y="48" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Sec Scan
      </text>
      <text x="50" y="68" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Sonar · Trivy
      </text>
    </g>

    <line x1="250" y1="125" x2="274" y2="125" stroke="#111827" strokeWidth="2" markerEnd="url(#thumb-eh-arrow)" />

    {/* Node 3: AWS Live */}
    <g transform="translate(280, 82)">
      <rect width="98" height="86" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <text x="49" y="34" textAnchor="middle" fill="#14532D" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        AWS Live
      </text>
      <text x="49" y="54" textAnchor="middle" fill="#14532D" fontSize="10" fontFamily="'JetBrains Mono', monospace">
        Terraform
      </text>
      <text x="49" y="70" textAnchor="middle" fill="#14532D" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        EC2 + Grafana
      </text>
    </g>

    {/* Bottom outcome strip */}
    <rect x="22" y="196" width="356" height="30" rx="6" fill="#111827" />
    <text x="200" y="215" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.8">
      AUTOMATED IAC · LOCKED STATE · HEALTH CHECKS
    </text>
  </svg>
);

const SupplyChainThumbnail = () => (
  <svg
    viewBox="0 0 400 250"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <pattern id="thumb-sc-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="thumb-sc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
    </defs>

    <rect width="400" height="250" fill="#F8FAFC" />
    <rect width="400" height="250" fill="url(#thumb-sc-grid)" />

    {/* Node 1: Build */}
    <g transform="translate(22, 82)">
      <rect width="98" height="86" rx="8" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="49" y="34" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Build
      </text>
      <text x="49" y="54" textAnchor="middle" fill="#4B5563" fontSize="10" fontFamily="'JetBrains Mono', monospace">
        Docker Image
      </text>
      <text x="49" y="70" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Pinned SHA
      </text>
    </g>

    <line x1="120" y1="125" x2="144" y2="125" stroke="#111827" strokeWidth="2" markerEnd="url(#thumb-sc-arrow)" />

    {/* Node 2: CVE Scan */}
    <g transform="translate(150, 82)">
      <rect width="100" height="86" rx="8" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="50" y="28" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        CI SCAN
      </text>
      <text x="50" y="48" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Trivy Gate
      </text>
      <text x="50" y="68" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Block High CVE
      </text>
    </g>

    <line x1="250" y1="125" x2="274" y2="125" stroke="#111827" strokeWidth="2" markerEnd="url(#thumb-sc-arrow)" />

    {/* Node 3: K3s Policy */}
    <g transform="translate(280, 82)">
      <rect width="98" height="86" rx="8" fill="#111827" stroke="#111827" strokeWidth="1.5" />
      <text x="49" y="28" textAnchor="middle" fill="#F97316" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        ADMISSION
      </text>
      <text x="49" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        K3s Gate
      </text>
      <text x="49" y="68" textAnchor="middle" fill="#D1D5DB" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        Kyverno Rules
      </text>
    </g>

    {/* Bottom outcome strip */}
    <rect x="22" y="196" width="356" height="30" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.25" />
    <text x="200" y="215" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.8">
      DENIES UNVERIFIED, ROOT &amp; :LATEST PODS
    </text>
  </svg>
);

const LoanPredictThumbnail = () => (
  <svg
    viewBox="0 0 400 250"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <pattern id="thumb-lp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(17,24,39,0.06)" strokeWidth="1" />
      </pattern>
      <marker id="thumb-lp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827" />
      </marker>
    </defs>

    <rect width="400" height="250" fill="#F8FAFC" />
    <rect width="400" height="250" fill="url(#thumb-lp-grid)" />

    {/* Node 1: Web UI */}
    <g transform="translate(22, 82)">
      <rect width="98" height="86" rx="8" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
      <text x="49" y="34" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Web App
      </text>
      <text x="49" y="54" textAnchor="middle" fill="#4B5563" fontSize="10" fontFamily="'JetBrains Mono', monospace">
        Vercel Edge
      </text>
      <text x="49" y="70" textAnchor="middle" fill="#B04412" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Single / Batch
      </text>
    </g>

    <line x1="120" y1="125" x2="144" y2="125" stroke="#111827" strokeWidth="2" markerEnd="url(#thumb-lp-arrow)" />

    {/* Node 2: FastAPI */}
    <g transform="translate(150, 82)">
      <rect width="100" height="86" rx="8" fill="#F97316" stroke="#B04412" strokeWidth="1.5" />
      <text x="50" y="28" textAnchor="middle" fill="#111827" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        GUARDED API
      </text>
      <text x="50" y="48" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        FastAPI
      </text>
      <text x="50" y="68" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
        60/min · Schema
      </text>
    </g>

    <line x1="250" y1="125" x2="274" y2="125" stroke="#111827" strokeWidth="2" markerEnd="url(#thumb-lp-arrow)" />

    {/* Node 3: 4x ML */}
    <g transform="translate(280, 82)">
      <rect width="98" height="86" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <text x="49" y="34" textAnchor="middle" fill="#14532D" fontSize="13" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        4-Model ML
      </text>
      <text x="49" y="54" textAnchor="middle" fill="#14532D" fontSize="10" fontFamily="'JetBrains Mono', monospace">
        Stacking AI
      </text>
      <text x="49" y="70" textAnchor="middle" fill="#14532D" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        98.13% Acc
      </text>
    </g>

    {/* Bottom outcome strip */}
    <rect x="22" y="196" width="356" height="30" rx="6" fill="#111827" />
    <text x="200" y="215" textAnchor="middle" fill="#F97316" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.8">
      LIVE APP · 0.9987 ROC-AUC · COLD-START READY
    </text>
  </svg>
);

export function ProjectThumbnail({ diagramId }) {
  switch (diagramId) {
    case 'expresshub':
      return <ExpressHubThumbnail />;
    case 'supply-chain':
      return <SupplyChainThumbnail />;
    case 'loan-prediction':
      return <LoanPredictThumbnail />;
    default:
      return null;
  }
}

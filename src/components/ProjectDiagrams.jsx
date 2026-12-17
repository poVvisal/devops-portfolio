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
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#C4511B" />
      </marker>
    </defs>

    <rect width="920" height="245" rx="8" fill="#F8FAFC" />
    <rect width="920" height="245" rx="8" fill="url(#eh-bp-grid)" />

    <text x="24" y="26" fill="#4B5563" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      DEVSECOPS PIPELINE
    </text>
    <text x="394" y="26" fill="#C4511B" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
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
      stroke="#C4511B"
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
      <text x="72" y="66" textAnchor="middle" fill="#C4511B" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        DockerHub + Deploy
      </text>
    </g>

    <line x1="168" y1="103" x2="196" y2="103" stroke="#111827" strokeWidth="1.75" markerEnd="url(#eh-ink)" />

    {/* Node 2: SonarQube + Trivy */}
    <g transform="translate(202, 62)">
      <rect width="152" height="82" rx="6" fill="#F97316" stroke="#C4511B" strokeWidth="1.5" />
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

    <line x1="354" y1="103" x2="392" y2="103" stroke="#C4511B" strokeWidth="1.75" markerEnd="url(#eh-primary)" />

    {/* Node 3: Terraform IaC */}
    <g transform="translate(398, 54)">
      <rect width="128" height="72" rx="6" fill="#F8FAFC" stroke="#111827" strokeWidth="1.5" />
      <text x="64" y="27" textAnchor="middle" fill="#111827" fontSize="12" fontWeight="700" fontFamily="'Space Grotesk', sans-serif">
        Terraform IaC
      </text>
      <text x="64" y="45" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontFamily="'JetBrains Mono', monospace">
        Scoped IAM
      </text>
      <text x="64" y="60" textAnchor="middle" fill="#C4511B" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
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
      <rect width="118" height="156" rx="6" fill="#FFFFFF" stroke="#C4511B" strokeWidth="1.75" />
      <text x="59" y="26" textAnchor="middle" fill="#C4511B" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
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
    <text x="526" y="26" fill="#C4511B" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
      K3S ADMISSION BOUNDARY
    </text>

    <rect
      x="512"
      y="38"
      width="388"
      height="188"
      rx="8"
      fill="#FFFFFF"
      stroke="#C4511B"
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
      <text x="68" y="62" textAnchor="middle" fill="#C4511B" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        Digest Pinning
      </text>
    </g>

    <line x1="160" y1="103" x2="193" y2="103" stroke="#111827" strokeWidth="1.75" markerEnd="url(#sc-ink)" />

    {/* Node 2: Trivy */}
    <g transform="translate(199, 59)">
      <rect width="146" height="88" rx="6" fill="#F97316" stroke="#C4511B" strokeWidth="1.5" />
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
    <text x="266" y="26" fill="#C4511B" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace" letterSpacing="1.2">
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
      stroke="#C4511B"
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
      <text x="84" y="25" textAnchor="middle" fill="#C4511B" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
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
      <rect width="172" height="112" rx="6" fill="#F97316" stroke="#C4511B" strokeWidth="1.5" />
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

    <text x="463" y="207" textAnchor="middle" fill="#C4511B" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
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

export function ProjectDiagram({ diagramId }) {
  switch (diagramId) {
    case 'expresshub':
      return <ExpressHubDiagram />;
    case 'supply-chain':
      return <SupplyChainDiagram />;
    case 'ai-sre':
      return <AiSreDiagram />;
    default:
      return null;
  }
}

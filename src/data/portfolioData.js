export const siteMeta = {
  brandCode: 'PVS',
  name: 'Pov Visal',
  role: 'Cloud Infrastructure & DevOps Engineer',
  availability: 'Available early 2027 · Junior Cloud & DevOps · Remote & SEA',
  heroLead:
    'I build AWS environments in Terraform and enforce container security from CI builds through K3s admission.',
  specs: [
    { label: 'Location', value: 'Phnom Penh, Cambodia (UTC+7)' },
    { label: 'Education', value: 'AUPP · B.S. Digital Infrastructure (2027)' },
    { label: 'Primary track', value: 'AWS · Terraform · K3s · DevSecOps' },
    {
      label: 'Public repos',
      links: [
        { label: 'ExpressHub', href: 'https://github.com/poVvisal/ExpressHub' },
        { label: 'zero-trust-supply-chain', href: 'https://github.com/poVvisal/zero-trust-supply-chain' },
      ],
    },
  ],
};

export const techStackDomains = [
  {
    id: 'cloud-networking',
    code: '01',
    category: 'Cloud & Networking',
    iconKey: 'cloud',
    summary: 'AWS VPC and compute setup on Ubuntu and CentOS hosts behind NGINX.',
    tools: [
      { name: 'AWS (EC2, S3, IAM, VPC, DynamoDB)', icon: 'cloud' },
      { name: 'Linux (Ubuntu / CentOS)', icon: 'terminal' },
      { name: 'NGINX', icon: 'server' },
      { name: 'TCP/IP', icon: 'network' },
      { name: 'DNS / DHCP', icon: 'globe' },
    ],
  },
  {
    id: 'iac-containers',
    code: '02',
    category: 'IaC & Containers',
    iconKey: 'layers',
    summary: 'Terraform modules for cloud resources alongside Docker and K3s workloads.',
    tools: [
      { name: 'Terraform', icon: 'blocks' },
      { name: 'Docker', icon: 'box' },
      { name: 'Kubernetes (K3s)', icon: 'cpu' },
      { name: 'Helm', icon: 'package' },
    ],
  },
  {
    id: 'cicd-security',
    code: '03',
    category: 'CI/CD & Security',
    iconKey: 'shield',
    summary: 'Jenkins and GitHub Actions pipelines backed by Trivy scans and Prometheus alerts.',
    tools: [
      { name: 'GitHub Actions', icon: 'gitBranch' },
      { name: 'Jenkins', icon: 'workflow' },
      { name: 'Kyverno', icon: 'shieldCheck' },
      { name: 'Trivy', icon: 'scanSearch' },
      { name: 'SonarQube', icon: 'checkCircle' },
      { name: 'Prometheus', icon: 'activity' },
      { name: 'Grafana', icon: 'barChart' },
    ],
  },
  {
    id: 'languages-data',
    code: '04',
    category: 'Languages & Data',
    iconKey: 'code',
    summary: 'Operations scripting in Python and Bash alongside PostgreSQL.',
    tools: [
      { name: 'Python', icon: 'code' },
      { name: 'Bash', icon: 'terminal' },
      { name: 'Go', icon: 'code' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'PostgreSQL', icon: 'database' },
    ],
  },
];

export const aboutProfile = {
  paragraphs: [
    'I am in my final year of a B.S. in Digital Infrastructure at the American University of Phnom Penh, majoring in Cloud Infrastructure.',
    'Most of my work starts from a blank Linux host or an empty AWS account. I write the Terraform modules and lock down IAM and container policies. Each system records its tradeoffs so another engineer can reproduce the setup without guessing.',
  ],
  education: {
    institution: 'American University of Phnom Penh (AUPP)',
    degree: 'B.S. in Digital Infrastructure (Cloud Infrastructure Major)',
    graduation: 'Expected early 2027',
    coursework: ['Cloud Architecture', 'Linux Administration', 'Networking', 'Cybersecurity'],
  },
};

export const awsAcademyBadges = [
  {
    name: 'Cloud Architecting',
    url: 'https://www.credly.com/badges/9f7e4185-d2cf-4b4e-a4de-a7988121e425/public_url',
    imgSrc: 'https://images.credly.com/images/fcafd0c9-42da-4703-a191-0c397203dc1b/blob',
  },
  {
    name: 'Cloud Developing',
    url: 'https://www.credly.com/badges/51b44bfe-0e50-44d5-873d-5e77e61ff798/public_url',
    imgSrc: 'https://images.credly.com/images/bb3211c0-a562-44ec-a8b5-df54deb0e5e9/blob',
  },
  {
    name: 'Cloud Operations',
    url: 'https://www.credly.com/badges/3e1efe88-99a5-48a2-bb3d-d8d1add751cd/public_url',
    imgSrc: 'https://images.credly.com/images/07e7ba52-aea4-431f-ba2d-a4113efd1d5a/blob',
  },
  {
    name: 'Cloud Foundations',
    url: 'https://www.credly.com/badges/0e0a0aa8-9668-4a96-a62d-574a8bccaa3f/public_url',
    imgSrc: 'https://images.credly.com/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob',
  },
];

export const additionalCoursework = [
  { id: 'coursera-devops', label: 'Coursera: Intro to DevOps & CI/CD', meta: 'Coursework' },
  { id: 'cisco-netacad', label: 'Cisco NetAcad: Network Essentials', meta: 'Coursework' },
  { id: 'unipreneurcamp', label: 'UnipreneurCamp 2', meta: 'Oct 2025' },
  { id: 'partner2connect', label: 'Partner2Connect National Roundtable', meta: 'ITU & MPTC · Jul 2024' },
];

export const primaryExperience = {
  role: 'ICT Intern',
  organization: 'One Fraternity',
  period: 'May 2026 - August 2026',
  badge: 'Technical Internship',
  summary:
    'Worked with the ICT engineering team and the Delivery Function to gather operational requirements. Documented process flow diagrams and built reporting dashboards on the company production system.',
  highlights: [
    'Requirements gathering',
    'Process flow diagrams',
    'Reporting dashboards',
    'Production system',
  ],
};

export const earlierRoles = [
  {
    id: 'urban-forage',
    role: 'Food Tour Guide',
    organization: 'Urban Forage',
    period: '2023 - Present',
    summary: 'Lead live food tours in Phnom Penh for international visitors.',
  },
  {
    id: 'phum-yerng',
    role: 'English Tutor',
    organization: 'Phum Yerng Education Center',
    period: '2022 - 2023',
    summary: 'Taught English grammar and speaking to a class of 30 high school students.',
  },
];

export const contactInfo = {
  email: 'P.visal6927@gmail.com',
  githubUsername: 'poVvisal',
  githubUrl: 'https://github.com/poVvisal',
  linkedinUrl: 'https://www.linkedin.com/in/visal-pov-891444296/',
  resumeUrl: '/resume.pdf',
  location: 'Phnom Penh, Cambodia · Open to Remote & SEA',
};

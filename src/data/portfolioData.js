const SITE_META_BY_LANG = {
  en: {
    brandCode: 'PVS',
    name: 'Pov Visal',
    role: 'Cloud Infrastructure & DevOps Engineer',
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
          { label: 'loan-approval-predict', href: 'https://github.com/poVvisal/loan-approval-predict' },
          { label: 'zero-trust-supply-chain', href: 'https://github.com/poVvisal/zero-trust-supply-chain' },
        ],
      },
    ],
  },
  km: {
    brandCode: 'PVS',
    name: 'ពៅ វិសាល',
    role: 'ហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល',
    heroLead:
      'ខ្ញុំសាងសង់បរិស្ថាន AWS ដោយប្រើ Terraform និងពង្រឹងសុវត្ថិភាព Container ចាប់ពីដំណាក់កាល CI រហូតដល់ការត្រួតពិនិត្យចូល Cluster K3s។',
    specs: [
      { label: 'មកពី', value: 'ភ្នំពេញ, កម្ពុជា (UTC+7)' },
      { label: 'ការសិក្សា', value: 'បរិញ្ញាបត្រហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល' },
      { label: 'ជំនាញស្នូល', value: 'AWS · Terraform · K3s · DevSecOps' },
      {
        label: 'Public repository',
        links: [
          { label: 'ExpressHub', href: 'https://github.com/poVvisal/ExpressHub' },
          { label: 'loan-approval-predict', href: 'https://github.com/poVvisal/loan-approval-predict' },
          { label: 'zero-trust-supply-chain', href: 'https://github.com/poVvisal/zero-trust-supply-chain' },
        ],
      },
    ],
  },
};

export function getSiteMeta(lang) {
  return SITE_META_BY_LANG[lang] || SITE_META_BY_LANG.en;
}

const TECH_STACK_BY_LANG = {
  en: [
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
  ],
  km: [
    {
      id: 'cloud-networking',
      code: '01',
      category: 'Cloud និងបណ្តាញ',
      iconKey: 'cloud',
      summary: 'ការរៀបចំ AWS VPC និងម៉ាស៊ីន Compute លើ Ubuntu និង CentOS នៅពីក្រោយ NGINX។',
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
      category: 'IaC និង Container',
      iconKey: 'layers',
      summary: 'ម៉ូឌុល Terraform សម្រាប់ធនធាន Cloud រួមជាមួយការដំណើរការ Docker និង K3s។',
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
      category: 'CI/CD និងសុវត្ថិភាព',
      iconKey: 'shield',
      summary: 'Pipeline ក្នុង Jenkins និង GitHub Actions ភ្ជាប់ជាមួយការស្កេន Trivy និងការជូនដំណឹង Prometheus។',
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
      category: 'ភាសាកម្មវិធី និងទិន្នន័យ',
      iconKey: 'code',
      summary: 'ការសរសេរស្គ្រីបប្រតិបត្តិការដោយ Python និង Bash រួមជាមួយ PostgreSQL។',
      tools: [
        { name: 'Python', icon: 'code' },
        { name: 'Bash', icon: 'terminal' },
        { name: 'Go', icon: 'code' },
        { name: 'JavaScript', icon: 'braces' },
        { name: 'PostgreSQL', icon: 'database' },
      ],
    },
  ],
};

export function getTechStackDomains(lang) {
  return TECH_STACK_BY_LANG[lang] || TECH_STACK_BY_LANG.en;
}

const ABOUT_BY_LANG = {
  en: {
    paragraphs: [
      'Most of my work starts from a blank Linux host or an empty AWS account. I write the Terraform modules, lock down IAM and container policies, and document tradeoffs so another engineer can reproduce the setup without guessing.',
    ],
    education: {
      institution: 'American University of Phnom Penh (AUPP)',
      degree: 'B.S. in Digital Infrastructure (Cloud Infrastructure Major)',
      graduation: 'Expected early 2027',
      coursework: ['Cloud Architecture', 'Linux Administration', 'Networking', 'Cybersecurity'],
    },
  },
  km: {
    paragraphs: [
      'ការងារភាគច្រើនរបស់ខ្ញុំចាប់ផ្តើមពីម៉ាស៊ីន Linux ទទេ ឬគណនី AWS ថ្មី។ ខ្ញុំសរសេរម៉ូឌុល Terraform រឹតបន្តឹងគោលការណ៍ IAM និង Container និងកត់ត្រាចំណុចពិចារណាច្បាស់លាស់ ដើម្បីឱ្យវិស្វករផ្សេងអាចដំឡើងឡើងវិញបានដោយមិនបាច់ស្មាន។',
    ],
    education: {
      institution: 'សាកលវិទ្យាល័យអាមេរិកាំងភ្នំពេញ (AUPP)',
      degree: 'បរិញ្ញាបត្រ Digital Infrastructure (ជំនាញ Cloud Infrastructure)',
      graduation: 'រំពឹងបញ្ចប់ដើមឆ្នាំ 2027',
      coursework: ['ស្ថាបត្យកម្ម Cloud', 'ការគ្រប់គ្រងប្រព័ន្ធ Linux', 'បណ្តាញកុំព្យូទ័រ', 'សុវត្ថិភាពសាយប័រ'],
    },
  },
};

export function getAboutProfile(lang) {
  return ABOUT_BY_LANG[lang] || ABOUT_BY_LANG.en;
}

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
  {
    name: 'Data Engineering',
    url: 'https://www.credly.com/badges/537b5b08-b411-48e7-b631-2cb53e60e660/public_url',
    imgSrc: 'https://images.credly.com/images/8a28a66c-151d-4f2d-b021-ca7d3e146437/blob',
  },
  {
    name: 'Machine Learning Foundations',
    url: 'https://www.credly.com/badges/98c8c434-c2be-439d-b96d-85a2e83cc897/public_url',
    imgSrc: 'https://images.credly.com/images/727c2754-d727-4e27-a1aa-3de2425ce239/blob',
  },
];

const COURSEWORK_BY_LANG = {
  en: [
    { id: 'coursera-devops', label: 'Coursera: Intro to DevOps & CI/CD', meta: 'Coursework' },
    { id: 'cisco-netacad', label: 'Cisco NetAcad: Network Essentials', meta: 'Coursework' },
    { id: 'unipreneurcamp', label: 'UnipreneurCamp 2', meta: 'Oct 2025' },
    { id: 'partner2connect', label: 'Partner2Connect National Roundtable', meta: 'ITU & MPTC · Jul 2024' },
  ],
  km: [
    { id: 'coursera-devops', label: 'Coursera: Intro to DevOps & CI/CD', meta: 'វគ្គសិក្សា' },
    { id: 'cisco-netacad', label: 'Cisco NetAcad: Network Essentials', meta: 'វគ្គសិក្សា' },
    { id: 'unipreneurcamp', label: 'UnipreneurCamp 2', meta: 'តុលា 2025' },
    { id: 'partner2connect', label: 'Partner2Connect National Roundtable', meta: 'ITU & MPTC · កក្កដា 2024' },
  ],
};

export function getAdditionalCoursework(lang) {
  return COURSEWORK_BY_LANG[lang] || COURSEWORK_BY_LANG.en;
}

const EXPERIENCE_BY_LANG = {
  en: {
    primary: {
      role: 'ICT Intern',
      organization: 'One Fraternity',
      period: 'May 2026 - August 2026',
      badge: 'Technical Internship',
      bullets: [
        'Gathered operational requirements alongside the ICT engineering team and Delivery Function.',
        'Mapped and documented internal process flow diagrams for day-to-day operations.',
        'Built reporting dashboards directly on the company production system.',
      ],
      highlights: [
        'Production Systems',
        'Reporting Dashboards',
        'Process Flows',
        'Cross-Team Specs',
      ],
    },
    earlier: [
      {
        id: 'urban-forage',
        icon: 'compass',
        role: 'Food Tour Guide',
        organization: 'Urban Forage',
        period: '2023 - Present',
        summary:
          'Host live Phnom Penh food tours for international guests, managing group pacing and questions on the fly.',
      },
      {
        id: 'phum-yerng',
        icon: 'teaching',
        role: 'English Tutor',
        organization: 'Phum Yerng Education Center',
        period: '2022 - 2023',
        summary:
          'Taught English grammar and speaking to a class of 30 high school students, breaking down rules into clear daily practice.',
      },
    ],
  },
  km: {
    primary: {
      role: 'អ្នកហាត់ការ ICT',
      organization: 'One Fraternity',
      period: 'ឧសភា 2026 - សីហា 2026',
      badge: 'កម្មសិក្សាបច្ចេកទេស',
      bullets: [
        'ប្រមូលតម្រូវការប្រតិបត្តិការរួមជាមួយក្រុមវិស្វករ ICT និងផ្នែក Delivery Function។',
        'គូស និងរៀបចំឯកសារដ្យាក្រាមលំហូរការងារផ្ទៃក្នុងសម្រាប់ប្រតិបត្តិការប្រចាំថ្ងៃ។',
        'សាងសង់ផ្ទាំងរបាយការណ៍ផ្ទាល់លើប្រព័ន្ធផលិតកម្មរបស់ក្រុមហ៊ុន។',
      ],
      highlights: [
        'ប្រព័ន្ធផលិតកម្ម',
        'ផ្ទាំងរបាយការណ៍',
        'លំហូរការងារ',
        'ការប្រមូលតម្រូវការ',
      ],
    },
    earlier: [
      {
        id: 'urban-forage',
        icon: 'compass',
        role: 'មគ្គុទ្ទេសក៍ទេសចរណ៍ម្ហូបអាហារ',
        organization: 'Urban Forage',
        period: '2023 - បច្ចុប្បន្ន',
        summary:
          'ដឹកនាំដំណើរទេសចរណ៍ម្ហូបអាហារផ្ទាល់នៅភ្នំពេញសម្រាប់ភ្ញៀវអន្តរជាតិ ដោយគ្រប់គ្រងល្បឿនក្រុម និងឆ្លើយសំណួរភ្លាមៗ។',
      },
      {
        id: 'phum-yerng',
        icon: 'teaching',
        role: 'គ្រូបង្រៀនភាសាអង់គ្លេស',
        organization: 'Phum Yerng Education Center',
        period: '2022 - 2023',
        summary:
          'បង្រៀនវេយ្យាករណ៍ និងការនិយាយភាសាអង់គ្លេសដល់សិស្សវិទ្យាល័យ 30 នាក់ ដោយពន្យល់ច្បាប់ឱ្យងាយយល់សម្រាប់ការអនុវត្តប្រចាំថ្ងៃ។',
      },
    ],
  },
};

export function getExperience(lang) {
  return EXPERIENCE_BY_LANG[lang] || EXPERIENCE_BY_LANG.en;
}

export const contactInfo = {
  email: 'P.visal6927@gmail.com',
  githubUsername: 'poVvisal',
  githubUrl: 'https://github.com/poVvisal',
  linkedinUrl: 'https://www.linkedin.com/in/visal-pov-891444296/',
  resumeUrl: '/resume.pdf',
  location: {
    en: 'Phnom Penh, Cambodia · Open to Remote & SEA',
    km: 'ភ្នំពេញ, កម្ពុជា · បើកទទួលការងារពីចម្ងាយ និងអាស៊ីអាគ្នេយ៍',
  },
};

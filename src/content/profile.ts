export const PROFILE = {
  name: 'Srijib Bose',
  role: 'Backend engineer · researcher',
  location: 'Bangalore, India',
  bio: 'Works on my machine',
  tagline:
    'I build backend systems, and I do research on medical imaging. Those sound unrelated. They’re really not.',
  email: 'srijibbose@gmail.com',
};

export interface SocialLink {
  label: string;
  short: string;
  href: string;
}

export const LINKS: SocialLink[] = [
  { label: 'GitHub', short: 'GH', href: 'https://github.com/srijibbose' },
  {
    label: 'LinkedIn',
    short: 'LI',
    href: 'https://linkedin.com/in/srijib-bose-697889192',
  },
  {
    label: 'Scholar',
    short: 'GS',
    href: 'https://scholar.google.com/citations?user=nCAe0IsAAAAJ',
  },
  {
    label: 'ResearchGate',
    short: 'RG',
    href: 'https://www.researchgate.net/profile/Srijib-Bose',
  },
  { label: 'X', short: 'X', href: 'https://x.com/srijibbose' },
  { label: 'Email', short: '@', href: 'mailto:srijibbose@gmail.com' },
];

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  points: string[];
}

export const EXPERIENCE: Role[] = [
  {
    company: 'Electrolux',
    title: 'Software Engineer — Core Commerce',
    period: '2026 — present',
    location: 'Bangalore',
    points: [
      'Core Commerce, end to end.',
      'Started recently — there will be more here in a year.',
    ],
  },
  {
    company: 'Tata Digital',
    title: 'Senior Digital Engineer → Dev Lead',
    period: '2022 — 2026',
    location: 'Bangalore',
    points: [
      'Built a fraud and risk management service from scratch, covering multiple Tata brands, and led the team as it grew.',
      'Built the anonymous journey, consumer service, user consent service and SSO admin console across identity and single sign-on.',
      'Built a centralised reCAPTCHA engine used company-wide.',
      'Drove a cloud cost-optimisation programme saving approximately $365,000 annually.',
      'Worked on loyalty accrual, balance and redemption.',
      'Built and maintained the engineering documentation portal.',
    ],
  },
  {
    company: 'VMware',
    title: 'R&D Intern',
    period: '2021 · 6 months',
    location: 'Bangalore',
    points: [
      'Built the discovery half of a backup and restore service — you cannot protect an estate you have not enumerated.',
      'Java and Spring, at enterprise scale, for the first time.',
    ],
  },
];

export const EDUCATION = [
  {
    school: 'KIIT, Bhubaneswar',
    degree: 'B.Tech, Computer Science',
    period: '2018 — 2022',
    note: 'CGPA 9.59',
  },
];

export const PUBLICATIONS = [
  {
    title:
      'Deep learning-based ensemble model for brain tumor segmentation using multi-parametric MR scans',
    venue: 'Open Computer Science, vol. 12, no. 1, pp. 211–226',
    date: '30 May 2022',
    doi: '10.1515/comp-2022-0242',
    href: 'https://doi.org/10.1515/comp-2022-0242',
    authors: 'Suchismita Das, Srijib Bose, Gopal Krishna Nayak, Sanjay Saxena',
    citations: 29,
    licence: 'CC BY 4.0 — open access',
    results:
      'F1 — whole tumour 0.92 · tumour core 0.95 · enhancing tumour 0.93 · edema 0.84',
  },
  {
    title:
      'Light-UNet++: A Simplified U-NET++ Architecture for Multimodal Biomedical Image Segmentation',
    venue: 'IEEE International Conference on Contemporary Computing and Communications (InC4)',
    date: '21 April 2023',
    doi: '10.1109/InC457730.2023.10263001',
    href: 'https://doi.org/10.1109/InC457730.2023.10263001',
    authors: 'Suchismita Das, S. Bose, Ritu, Rahul Jain, M. Rout',
    citations: 6,
    licence: 'Closed access',
    results:
      'F1 0.9069 · sensitivity 0.9984 · specificity 0.8075 · accuracy 0.9966 · Jaccard 0.6885 · ROC-AUC 0.9029',
  },
];

export const CITATIONS_TOTAL = 35;

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: 'Languages',
    items: ['Java 17 / 21', 'Kotlin', 'Python', 'TypeScript', 'SQL'],
  },
  {
    group: 'Frameworks',
    items: ['Spring Boot', 'Ktor', 'Dapr', 'TensorFlow / Keras'],
  },
  {
    group: 'Data',
    items: ['Kafka', 'MongoDB', 'PostgreSQL', 'CosmosDB', 'Redis'],
  },
  {
    group: 'Platform',
    items: ['Azure', 'Kubernetes', 'Docker', 'GitHub Actions', 'Azure OpenAI'],
  },
  {
    group: 'Domains',
    items: [
      'Identity & SSO',
      'Fraud & risk',
      'Payments-adjacent',
      'Medical image segmentation',
    ],
  },
];

export const CERTIFICATIONS = [
  'Microsoft Technology Associate — Python',
  'AMCAT — 99th percentile',
  'Foxmula — Machine Learning',
];

/** Numbers that appear on screen. Anything here is either verified or clearly hedged. */
export const FACTS = {
  cgpa: '9.59',
  citations: 35,
  papers: 2,
  repos: 16,
  tataYears: 4,
  savings: '$365,000',
  savingsHedge: 'a six-figure annual saving',
};

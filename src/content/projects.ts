import type { EraId } from './journey';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  era: EraId;
  years: string;
  /** which reusable 3D archetype the centrepiece uses */
  archetype: 'graph' | 'flow' | 'volume' | 'document' | 'commit';
  problem: string;
  built: string[];
  myPart: string;
  stack: string[];
  outcome: string[];
  links?: ProjectLink[];
  /** copy still awaiting Srijib's own paragraph — placeholder prose in the meantime */
  provisional?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: 'boston-house-price-prediction',
    index: '01',
    title: 'Boston House Price Prediction',
    era: 'kiit',
    years: '2019',
    archetype: 'graph',
    problem:
      'The second repository I ever pushed. A regression notebook on the Boston housing set — the assignment every ML course starts with.',
    built: [
      'It is not impressive and it is not supposed to be. It is here because it is the floor of the graph: thirteen features, one target, and the first time a model I wrote produced a number I had not typed in myself.',
      'Everything after this on the path is the same loop, run for six more years on larger problems.',
    ],
    myPart: 'Wrote all of it. Alone. Badly.',
    stack: ['Python', 'scikit-learn', 'pandas', 'Jupyter'],
    outcome: ['Pushed 13 Oct 2019 — one day after my first repository ever.'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/srijibbose/Boston-House-Price-Prediction',
      },
    ],
  },
  {
    slug: 'ensemble-model',
    index: '02',
    title: 'Ensemble-Model — BraTS 2017',
    era: 'kiit',
    years: '2021',
    archetype: 'volume',
    problem:
      'Three different encoder–decoder networks segment a glioma from multi-parametric MR. Each one is better than the others at something, and worse at something else. Picking a single winner throws away the thing the losers were good at.',
    built: [
      'Trained three encoder–decoder segmentation models on BraTS 2017 and scored each one per MRI modality rather than in aggregate.',
      'The ensemble then trusts each model only on the modality where its Matthews Correlation Coefficient is highest. That selection rule is the contribution — it is cheap, it is interpretable, and it beats averaging.',
      'This repository became the code behind the first paper.',
    ],
    myPart:
      'Implementation and experiments. Second author on the resulting publication.',
    stack: ['Python', 'TensorFlow / Keras', 'NumPy', 'Jupyter', 'BraTS 2017'],
    outcome: [
      'F1 — whole tumour 0.92 · tumour core 0.95 · enhancing tumour 0.93 · edema 0.84',
      'Published in Open Computer Science 12(1), 211–226 · 29 citations',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/srijibbose/Ensemble-Model' },
      { label: 'Paper (open access)', href: 'https://doi.org/10.1515/comp-2022-0242' },
    ],
  },
  {
    slug: 'spring5-recipe-app',
    index: '03',
    title: 'spring5-recipe-app',
    era: 'kiit',
    years: '2021',
    archetype: 'document',
    problem:
      'Nine Spring tutorial repositories in eight days, and then this — the first one I built rather than followed.',
    built: [
      'A Spring 5 CRUD service with real persistence, real validation and real templates, written the week after I stopped copying.',
      'It is a small thing. It is also the exact moment the Java half of my career starts, and the timestamps prove it.',
    ],
    myPart: 'Built it, following nobody.',
    stack: ['Java', 'Spring 5', 'Spring Data JPA', 'Thymeleaf'],
    outcome: ['Pushed 28 June 2021 — eight days after the panic began.'],
    links: [
      { label: 'GitHub', href: 'https://github.com/srijibbose/spring5-recipe-app' },
    ],
  },

  // ── VMware ──────────────────────────────────────────────────────────
  {
    slug: 'backup-restore-discovery',
    era: 'vmware',
    index: '04',
    title: 'Backup & Restore Discovery Service',
    years: '2021',
    archetype: 'graph',
    provisional: true,
    problem:
      'A data-centre estate cannot be protected until it has been enumerated. Before you can back anything up you have to know, exactly and continuously, what is out there.',
    built: [
      'A discovery service that walks the virtualisation estate and produces a live inventory of what exists, what it depends on, and what state it is in.',
      'Everything downstream — backup scheduling, restore ordering, coverage reporting — reads from that inventory rather than from a spreadsheet.',
    ],
    myPart:
      'Six-month R&D internship. Contributed the discovery and inventory path.',
    stack: ['Java', 'Spring', 'REST', 'VMware SDKs'],
    outcome: ['Internal tooling — specifics abstracted.'],
  },

  // ── Tata Digital ────────────────────────────────────────────────────
  {
    slug: 'anonymous-journey',
    era: 'tata',
    index: '05',
    title: 'Anonymous Journey',
    years: '2022–2023',
    archetype: 'flow',
    provisional: true,
    problem:
      'Most people who open a consumer app have not signed in and are not going to, yet. If the product only works for authenticated users, you have thrown most of them away at the door.',
    built: [
      'A session and identity path that lets an unidentified visitor browse, build state and be served personally, then upgrades that session cleanly into a real account the moment they choose to sign in — without losing anything they did before.',
      'The hard part is not the anonymous session. The hard part is the merge.',
    ],
    myPart: 'Built the anonymous journey.',
    stack: ['Java 17', 'Spring Boot', 'Redis', 'Kafka'],
    outcome: ['Consumer-scale. Specifics abstracted.'],
  },
  {
    slug: 'consumer-service',
    era: 'tata',
    index: '06',
    title: 'Consumer Service',
    years: '2022–2023',
    archetype: 'flow',
    provisional: true,
    problem:
      'One person, many brands, many apps, many notions of who they are. Somebody has to be the single answer to "who is this".',
    built: [
      'The service that owns the consumer record — profile, identifiers, linkage across brands — and hands a consistent answer to everything else in the estate.',
    ],
    myPart: 'Core contributor.',
    stack: ['Java 17', 'Spring Boot', 'MongoDB', 'Kafka'],
    outcome: ['Specifics abstracted.'],
  },
  {
    slug: 'user-consent-service',
    era: 'tata',
    index: '07',
    title: 'User Consent Service',
    years: '2022–2023',
    archetype: 'document',
    provisional: true,
    problem:
      'Consent is not a boolean and it is not a checkbox. It is a versioned, auditable, revocable statement about a specific purpose at a specific time, and every other system has to respect it.',
    built: [
      'A consent store with versioned purposes, full audit history, and an API that other services call before they do anything with a person’s data.',
    ],
    myPart: 'Core contributor.',
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL'],
    outcome: ['Specifics abstracted.'],
  },
  {
    slug: 'sso-admin-console',
    era: 'tata',
    index: '08',
    title: 'SSO Admin Console',
    years: '2022–2023',
    archetype: 'document',
    provisional: true,
    problem:
      'Single sign-on is invisible when it works, which means the people who operate it are flying blind unless somebody builds them a window.',
    built: [
      'An internal console for client registration, scope and policy management, and session inspection across the SSO estate.',
    ],
    myPart: 'Built the console back end.',
    stack: ['Java 17', 'Spring Boot', 'OAuth 2.0 / OIDC'],
    outcome: ['Internal tooling — specifics abstracted.'],
  },
  {
    slug: 'centralised-recaptcha-engine',
    era: 'tata',
    index: '09',
    title: 'Centralised reCAPTCHA Engine',
    years: '2023',
    archetype: 'graph',
    provisional: true,
    problem:
      'Every team was wiring up its own bot check, with its own thresholds, its own keys and its own idea of what a suspicious score meant. That is a security control with a different opinion in every service.',
    built: [
      'One engine, centrally owned, that every product calls for challenge issuance and verification — with shared thresholds, shared telemetry and one place to change policy.',
    ],
    myPart: 'Built it, for the whole company.',
    stack: ['Java 17', 'Spring Boot', 'Redis'],
    outcome: ['Company-wide. Specifics abstracted.'],
  },
  {
    slug: 'company-documentation-portal',
    era: 'tata',
    index: '10',
    title: 'Company Documentation Portal',
    years: '2023',
    archetype: 'document',
    provisional: true,
    problem:
      'Knowledge that lives in eleven wikis, four Slack channels and one person’s head is not knowledge.',
    built: [
      'A single documentation portal for engineering — searchable, owned, versioned, and close enough to the code that it stands a chance of staying true.',
    ],
    myPart: 'Built and maintained it.',
    stack: ['Java', 'Spring Boot', 'Static site pipeline'],
    outcome: ['Internal tooling — specifics abstracted.'],
  },
  {
    slug: 'fraud-risk-management',
    era: 'tata',
    index: '11',
    title: 'Fraud & Risk Management',
    years: '2023–2026',
    archetype: 'graph',
    provisional: true,
    problem:
      'Fraud is not a property of a transaction. It is a property of a pattern across accounts, devices, instruments and time — and the answer has to arrive before the payment does.',
    built: [
      'A risk service built from nothing: rule evaluation, velocity and device signals, case management, and a decisioning path fast enough to sit inline with checkout.',
      'Rolled out across multiple Tata brands, each with its own rules and its own tolerance, on one engine.',
      'The success condition is that nobody notices. Legitimate customers must never feel it; the ones you stop must not learn why.',
    ],
    myPart:
      'Built the service from scratch and led the team as it grew. Senior Digital Engineer → dev lead.',
    stack: [
      'Java 17',
      'Spring Boot',
      'Kotlin / Ktor',
      'Dapr',
      'Kafka',
      'MongoDB',
      'PostgreSQL',
      'CosmosDB',
      'Azure OpenAI',
    ],
    outcome: [
      'Multi-brand, consumer scale.',
      'Real throughput, latency and decision-rate figures pending an NDA-safe read.',
    ],
  },
  {
    slug: 'cost-optimisation',
    era: 'tata',
    index: '12',
    title: 'Cost Optimisation',
    years: '2024–2026',
    archetype: 'flow',
    provisional: true,
    problem:
      'Cloud spend is the only line on the P&L that grows while everybody is busy. Nobody owns it, so it compounds.',
    built: [
      'Profiled the estate end to end: over-provisioned caches, chatty service-to-service calls, unindexed queries, capacity that was awake at 3 a.m. for nobody.',
      'Then fixed them, one at a time, and measured the curve bending.',
    ],
    myPart: 'Found it, sized it, drove the work.',
    stack: ['Azure', 'Kubernetes', 'Kafka', 'MongoDB', 'PostgreSQL'],
    outcome: [
      'Approximately $365,000 saved annually.',
      'Nobody threw a party.',
    ],
  },
  {
    slug: 'loyalty',
    era: 'tata',
    index: '13',
    title: 'Loyalty',
    years: '2024–2026',
    archetype: 'flow',
    provisional: true,
    problem: 'Points are easy. Points that are correct, once, forever, across brands, are not.',
    built: [
      'Worked on the loyalty path — accrual, balance and redemption — where the only acceptable failure rate is zero and every operation has to be safe to retry.',
    ],
    myPart: 'Contributor.',
    stack: ['Java 17', 'Spring Boot', 'Kafka'],
    outcome: ['Specifics abstracted.'],
  },

  // ── Research ────────────────────────────────────────────────────────
  {
    slug: 'ensemble-segmentation-paper',
    era: 'research',
    index: '14',
    title: 'Deep learning-based ensemble model for brain tumor segmentation',
    years: '2022',
    archetype: 'volume',
    problem:
      'A glioma looks different in every MRI sequence. T1, T1ce, T2 and FLAIR each reveal a different truth about the same tissue, and a single model has to be a compromise across all four.',
    built: [
      'Three encoder–decoder architectures, trained and evaluated on BraTS 2017.',
      'Rather than averaging them, the ensemble selects per MRI modality by highest Matthews Correlation Coefficient — each model is trusted only where it is statistically strongest.',
      'The result is reported across the four clinical sub-regions rather than as a single aggregate score, because that is what a radiologist actually cares about.',
    ],
    myPart: 'Implementation and experiments. Second author.',
    stack: ['Python', 'TensorFlow / Keras', 'BraTS 2017'],
    outcome: [
      'F1 — whole tumour 0.92 · tumour core 0.95 · enhancing tumour 0.93 · edema 0.84',
      'Open Computer Science, vol. 12, no. 1, pp. 211–226 (2022)',
      'CC BY 4.0 · 29 citations',
      'Suchismita Das · Srijib Bose · Gopal Krishna Nayak · Sanjay Saxena',
    ],
    links: [
      { label: 'DOI 10.1515/comp-2022-0242', href: 'https://doi.org/10.1515/comp-2022-0242' },
      { label: 'Code', href: 'https://github.com/srijibbose/Ensemble-Model' },
    ],
  },
  {
    slug: 'light-unet-plus-plus',
    era: 'research',
    index: '15',
    title: 'Light-UNet++',
    years: '2023',
    archetype: 'graph',
    problem:
      'U-Net++ is dense with nested skip connections, and most of them are not carrying their weight. The question was how much of the architecture you can remove before the numbers start to move.',
    built: [
      'A simplified U-Net++ for multimodal biomedical segmentation, with mixed pooling — max and average combined — replacing plain max pooling.',
      'Max pooling keeps the loudest signal. Average pooling keeps the general shape. Taking both costs almost nothing and holds accuracy while the rest of the network gets smaller.',
    ],
    myPart: 'Implementation and experiments. Second author.',
    stack: ['Python', 'TensorFlow / Keras'],
    outcome: [
      'F1 0.9069 · sensitivity 0.9984 · specificity 0.8075 · accuracy 0.9966',
      'Jaccard 0.6885 · MSE 0.0033 · ROC-AUC 0.9029',
      'IEEE InC4 2023 · 6 citations',
      'Suchismita Das · S. Bose · Ritu · Rahul Jain · M. Rout',
    ],
    links: [
      {
        label: 'DOI 10.1109/InC457730.2023.10263001',
        href: 'https://doi.org/10.1109/InC457730.2023.10263001',
      },
      { label: 'Code', href: 'https://github.com/srijibbose/Brain-Tumor-Segmentation' },
    ],
  },

  // ── Electrolux ──────────────────────────────────────────────────────
  {
    slug: 'product-app',
    era: 'electrolux',
    index: '16',
    title: 'product-app',
    years: '2026',
    archetype: 'document',
    problem:
      'A product catalogue where price depends on where the buyer is, and a discount must apply exactly once even if the client retries three times over a flaky connection.',
    built: [
      'A Kotlin/Ktor service on Java 21: country-based VAT resolution, and discount application that is atomic and idempotent against MongoDB.',
      'Docker Compose for the whole stack, GitHub Actions CI, tests, and an ARCHITECTURE.md with sequence diagrams — because a service nobody can run is not a service.',
    ],
    myPart: 'All of it.',
    stack: [
      'Kotlin',
      'Ktor',
      'Java 21',
      'MongoDB',
      'Docker Compose',
      'GitHub Actions',
    ],
    outcome: ['Public. Small, complete, and built the way I would build it at work.'],
    links: [{ label: 'GitHub', href: 'https://github.com/srijibbose/product-app' }],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectsInEra = (era: EraId) => PROJECTS.filter((p) => p.era === era);

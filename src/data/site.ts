// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Vincent Goh',
  tagline: 'Data Science · LLMs · AI Engineering',
  // The first and last sentences of the summary double as the meta / Open Graph description.
  summary: [
    'I’m a final-year Data Science student at NUS and a Data Science Intern at GovTech, building LLM-powered tools from prototype to production.',
    'Before that, I built a RAG agent for analysts at CPF Board.',
    'I care most about measuring whether these systems actually work.',
  ],
  location: 'Singapore',
  email: 'vincentgoh.kaiswee@gmail.com',
  github: 'https://github.com/vincentgoh0902',
  linkedin: 'https://www.linkedin.com/in/goh-kai-swee-vincent/',
  // Shown under the intro so a recruiter sees the start date without scrolling.
  availability: 'Graduating from NUS in May 2027 · Open to AI Engineering, Data Science and Software Engineering roles',
  contact: 'I’m graduating from NUS in May 2027 and open to AI Engineering, Data Science and Software Engineering roles. The fastest way to reach me is email.',
};


export type Experience = {
  role: string;
  company: string;
  // Initials shown in the logo tile until a logo file is added.
  mark: string;
  // File name (no extension) of the company logo in src/assets/logos/. If no such file exists, the mark is shown instead.
  logo?: string;
  // Bigger logo for the phone swipe panels (the full wordmark is fine there). Defaults to `logo`.
  banner?: string;
  // Optional animated version of the banner in src/assets/logos/animated/ (still `banner` is used for reduced motion).
  bannerAnimated?: string;
  // Optional wider banner for laptops/desktops only (e.g. the emblem plus the full name). Phones keep `banner`.
  bannerWide?: string;
  // Shrinks (or grows) this company's logos so heavy, solid logos don't outweigh the others. 1 = default.
  logoScale?: number;
  period: string;
  summary: string;
  points: string[];
  // Phones: fold this role's bullet lists down to one key bullet with a "Show N more" link.
  // Only worth it for the tallest card (it sets the swipe row's height); shorter cards show everything.
  fold?: boolean;
  // The bullet (0-based) with the headline result: shown first and slightly larger, and the one that
  // stays visible when folded. Defaults to the first.
  keyPoint?: number;
  // Optional: several projects under one role, each shown as its own sub-heading.
  projects?: { name: string; summary: string; points: string[]; keyPoint?: number }[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: 'Data Science Intern',
    company: 'GovTech Singapore',
    mark: 'GT',
    logo: 'govtech',
    banner: 'govtech-full',
    bannerAnimated: 'govtech-full',
    fold: true,
    period: 'Jul 2026 – Present',
    summary: 'Building internal tools on Databricks, from prototype to production.',
    points: [],
    projects: [
      {
        name: 'GRC AI Alerter',
        keyPoint: 1,
        summary:
          'An LLM tool that checks product teams’ operational documents against 16 IM8 access controls, so gaps turn up before an audit instead of during it. Piloted with 13 product teams on over 1,300 documents.',
        points: [
          'An LLM pulls each fact the checks need from SOPs, meeting minutes and risk registers, with a quote and page as evidence, and code decides pass or fail against Risk & Assurance’s thresholds, so every result can be repeated and traced',
          'Reached 93% fact-level extraction accuracy on a labelled sample of real documents, and caught 50 of the 54 gaps found in the manual review',
          'Built it solo, end to end: an upload-triggered pipeline, parsers for Word, PDF, Excel and scanned files, a rule engine, email alerts and a dashboard',
        ],
      },
      {
        name: 'CSAT Reporting Platform',
        keyPoint: 0,
        summary:
          'Replaced a manual, spreadsheet-based reporting process with a self-service web app, now in production.',
        points: [
          'Built the full-stack app (Next.js, TypeScript, PostgreSQL) on Databricks, cutting each quarterly report from days of manual work to minutes',
          'Added LLM features in production: draft summaries and trend insights that admins review before publishing, and a chat assistant that answers questions about each product’s results, with output quality checked against the source data',
          'Took the app from prototype to production with single sign-on, role-based access control, automated deployment and a comprehensive test suite',
        ],
      },
    ],
    tags: ['Databricks', 'LLMs', 'Python', 'Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    role: 'Data Science Intern',
    company: 'CPF Board',
    mark: 'CPF',
    logo: 'cpf',
    bannerWide: 'cpf-full',
    period: 'Aug 2025 – Jan 2026',
    summary:
      'Built an AI agent that helps analysts find the right data in a large data warehouse, as part of a multi-agent analytics assistant.',
    keyPoint: 1,
    points: [
      'Built a RAG agent that maps plain-language questions to the right tables and generates PySpark queries for them',
      'Designed a query-rewriting module with DSPy that raised retrieval accuracy (Recall@10) from 63% to 90% on a test set',
      'Built an evaluation harness that measured every prompt change against a golden set before it was kept',
    ],
    tags: ['RAG', 'DSPy', 'PySpark', 'Multi-agent', 'Evaluation'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'DIC Asia Pacific',
    mark: 'DIC',
    logo: 'dic',
    logoScale: 0.8,
    period: 'Jun 2025 – Aug 2025',
    summary:
      'Built the department’s first Power BI dashboard, bringing together HR data from 21 APAC entities for the first time.',
    keyPoint: 1,
    points: [
      'Integrated multi-entity HR data with Power Query and a unified data model, enabling the first cross-entity analysis of productivity and cost',
      'Automated monthly reporting with an auto-refreshing dashboard and DAX KPIs, saving about three days of work each cycle',
    ],
    tags: ['Power BI', 'Power Query', 'DAX', 'Data modelling'],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
  note?: string;
  // File name (no extension) of a 16:10 screenshot of the demo in src/assets/projects/.
  image?: string;
};

export const projects: Project[] = [
  {
    title: 'Trip Feasibility Checker',
    description:
      'Checks chatbot-written itineraries against real opening hours, holidays, travel times and hotel reviews, running six checks as MCP tools in a LangGraph workflow. LLM-proposed fixes are re-checked by code: valid fixes for 39 of 40 problems, with 36 of 36 prompt-injection attacks resisted.',
    tags: ['LangGraph', 'MCP', 'FastAPI', 'Claude API', 'PostgreSQL'],
    repo: 'https://github.com/vincentgoh0902/trip-feasibility',
    demo: 'https://trip-feasibility.tail9b08fe.ts.net/',
    image: 'trip-feasibility',
  },
  {
    title: 'Graph-Based Fraud Detection',
    description:
      'Detects illicit Bitcoin transactions under a strict temporal split. XGBoost reached 0.79 PR-AUC, 7× random precision on an investigator’s top 20, and no graph model beat it. After a dark-market shutdown it caught 2% of known illicit transactions, down from 84%, yet kept raising alerts; the live demo shows it step by step.',
    tags: ['PyTorch Geometric', 'XGBoost', 'Neo4j', 'MLflow', 'SHAP'],
    repo: 'https://github.com/vincentgoh0902/fraud-graph-detection',
    demo: 'https://vincentgoh0902.github.io/fraud-graph-detection/',
    image: 'fraud-graph-detection',
  },
  {
    title: 'Predicting m6A RNA Modification',
    description:
      'Classifying RNA modification sites from nanopore signals, comparing classical models with a multiple-instance learning model, evaluated by PR-AUC on a fully held-out external dataset. My part: I built the classical models (Extra Trees, random forest, gradient boosting, logistic regression and RBF SVM).',
    tags: ['Python', 'scikit-learn', 'Multiple-instance learning', 'Bioinformatics'],
    note: 'Group project',
  },
];

export const education = {
  school: 'National University of Singapore',
  // Logo file in src/assets/logos/ (nus.png, with nus-dark.png for the dark theme).
  logo: 'nus',
  degree: 'BSc Data Science and Analytics (Hons)',
  period: 'Aug 2023 – May 2027 (expected)',
  coursework: [
    { code: 'CS1010S', name: 'Programming Methodology' },
    { code: 'DSA1101', name: 'Introduction to Data Science' },
    { code: 'CS2040', name: 'Data Structures and Algorithms' },
    { code: 'DSA2101', name: 'Data Visualisation' },
    { code: 'ST3131', name: 'Regression Analysis' },
    { code: 'DSA3101', name: 'Data Science in Practice' },
    { code: 'CS3244', name: 'Machine Learning' },
    { code: 'DSA4213', name: 'Natural Language Processing' },
  ],
};

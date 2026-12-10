// Everything the OS shows lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Shyaum Bhardwaj',
  first: 'Shyaum',
  role: 'AI / ML Engineer',
  tagline: 'I build LLM and vision-language systems that do real work.',
  location: 'Guelph, Ontario',
  status: 'Final-year CS · graduating April 2027 · open to full-time AI/ML roles',
  email: 'shyaum@uoguelph.ca',
  github: 'https://github.com/ShyaumBhardwaj',
  linkedin: 'https://www.linkedin.com/in/shyaum-bhardwaj/',
  bio: [
    'I’m a final-year Computer Science student at the University of Guelph with a minor in Mathematics, and I’ve spent three co-op terms at RBC building data and AI tools inside a regulated bank.',
    'Most recently I shipped LLM tools that check contracts against procurement rules, turn agreements into structured data, and let reviewers search a whole contract corpus in plain language.',
    'On my own time I build things that are measured, tested and easy to run: an MCP server that turns Claude into a tutor, a finance copilot with an LLM gateway, and research on vision-language models for autonomous driving.',
  ],
  education: {
    school: 'University of Guelph',
    degree: 'Bachelor of Computing, Computer Science (Co-op)',
    minor: 'Minor in Mathematics',
    when: 'Expected April 2027',
    notes: ['Entrance Scholarship', 'Teaching Assistant in five courses, re-appointed every semester since 2024'],
  },
  interests: ['Formula 1, ideally trackside', 'Teaching', 'Clean, well-measured software'],
}

export const skills = [
  { group: 'AI / ML', items: ['LLM apps & function calling', 'RAG', 'Vision-language models', 'Fine-tuning', 'PyTorch', 'Hugging Face', 'scikit-learn', 'Evaluation (P/R/F1)'] },
  { group: 'Data', items: ['Python', 'Pandas', 'SQL', 'PostgreSQL', 'SQLite', 'Anomaly detection', 'Time series', 'Excel / VBA'] },
  { group: 'Engineering', items: ['TypeScript', 'Java', 'React', 'Node.js', 'FastAPI', 'Docker', 'GitHub Actions', 'Azure'] },
]

export const projects = [
  {
    id: 'recall',
    name: 'Recall',
    repo: 'recall-mcp',
    url: 'https://github.com/ShyaumBhardwaj/recall-mcp',
    category: 'AI Tools',
    color: ['#22c55e', '#0ea5e9'],
    glyph: 'cards',
    summary: 'An MCP server that turns Claude into a spaced-repetition tutor.',
    description:
      'Give Claude your notes, PDFs or pasted text. Recall chunks and embeds them locally, Claude writes flashcards that cite their source chunks, quizzes you when cards are due, grades your answers and schedules each card with the SM-2 algorithm. Everything runs locally and for free.',
    highlights: [
      '11 MCP tools and a one-click “Quiz me” prompt',
      'Local semantic search with Transformers.js, no paid APIs',
      'Pure, fully tested SM-2 scheduler',
      'Learning analytics: streaks, weakest topics, cards at risk',
      'CI on Linux, macOS and Windows with Node 22 and 24',
    ],
    stats: [
      { label: 'Tools', value: '11' },
      { label: 'CI platforms', value: '3' },
      { label: 'License', value: 'MIT' },
    ],
    stack: ['TypeScript', 'MCP', 'SQLite', 'Transformers.js', 'Vitest'],
    media: '/projects/recall.jpg',
  },
  {
    id: 'finance',
    name: 'Finance Copilot',
    repo: 'personal-finance-copilot',
    url: 'https://github.com/ShyaumBhardwaj/personal-finance-copilot',
    category: 'AI Tools',
    color: ['#f59e0b', '#ef4444'],
    glyph: 'chart',
    summary: 'A budget assistant that answers questions about your own transactions.',
    description:
      'Pulls transactions from the Plaid Sandbox API into SQL, categorizes them with a hybrid rules + LLM pipeline, and answers questions with LLM function calling over the structured data. It flags anomalies and recurring subscriptions, and every model call goes through an LLM gateway with caching, retries, provider fallback, circuit breaking and cost tracking.',
    highlights: [
      'Hybrid categorization: rules first, LLM only for what rules can’t decide',
      '13 typed tools plus guarded read-only SQL; the model never invents numbers',
      'Anomaly detection: robust z-scores, duplicates, new merchants, spikes',
      'Runs fully offline with fixture data and a mock model',
      '61 tests, run against SQLite and Postgres in CI',
    ],
    stats: [
      { label: 'Tests', value: '61' },
      { label: 'Coverage', value: '~89%' },
      { label: 'Agent tools', value: '13' },
    ],
    stack: ['Python', 'SQLAlchemy', 'FastAPI', 'Plaid', 'Docker'],
    terminal: [
      '$ copilot ask "Anything unusual in my recent charges?"',
      'I found 6 charges worth a look:',
      ' • Dining $886.06 in the last 30 days vs $189.27 usual',
      ' • Nopa Restaurant $386.40: 13.0x your typical Dining charge',
      ' • Nopa Restaurant $386.40: charged twice on the same day',
      ' • Best Buy $1,249.99: 25.3x your typical Shopping charge',
      'tools: find_anomalies · 2 model calls · 1158 tokens · $0.0000',
    ],
  },
  {
    id: 'crossing',
    name: 'Will they cross?',
    repo: 'paligemma_action_prediction',
    url: 'https://github.com/ShyaumBhardwaj/paligemma_action_prediction',
    category: 'Research',
    color: ['#6366f1', '#a855f7'],
    glyph: 'eye',
    summary: 'Zero-shot vision-language models predicting pedestrian crossings.',
    description:
      'Undergraduate research (CIS*4900): can a general-purpose vision-language model, with no task-specific training, tell whether a pedestrian is about to step into the road in the next 1–2 seconds? I compared PaliGemma and DeepSeek-VL2 on the JAAD driving dataset across three ways of showing a clip to the model.',
    highlights: [
      'Built 16-frame clips and future-action labels from JAAD annotations',
      'Compared single-frame, 4×4 montage and three-frame inputs',
      'Showed that 0.93 accuracy can hide 0.00 F1 under class imbalance',
      'Three frames instead of one more than doubled F1 (0.11 → 0.24)',
      'Structured reasoning prompts reached 0.88 recall on a 96-clip subsample',
    ],
    stats: [
      { label: 'Models', value: '2' },
      { label: 'Pedestrians', value: '267' },
      { label: 'Best recall', value: '0.88' },
    ],
    stack: ['PyTorch', 'Hugging Face', 'Docker', 'JAAD'],
    media: '/projects/crossing.jpg',
  },
]

export const experience = [
  {
    org: 'RBC',
    role: 'Software Developer, SaaS Product Technology',
    when: 'Apr – Aug 2026',
    current: false,
    points: [
      'Built an LLM tool on RBC’s Cohere gateway that evaluates contracts against procurement-defined metrics and flags non-conforming clauses for human review.',
      'Designed and shipped a tool that turns unstructured agreements into structured data (counterparties, renewal dates, obligations, values) for reporting.',
      'Built a contract-intelligence platform that lets reviewers query a large contract corpus in natural language.',
      'Contributed to a leverage risk analysis tool and delivered several applications to production under RBC’s change-management standards.',
    ],
    tags: ['LLMs', 'RAG', 'Extraction', 'Python'],
  },
  {
    org: 'RBC',
    role: 'Developer, MQ Support (Co-op)',
    when: 'Jan – Apr 2026',
    points: [
      'Replaced manual daily tasks with scheduled Python jobs, reclaiming analyst time every week.',
      'Wrote automation that pulls, parses and normalizes mainframe data for reporting; adopted by the wider team.',
      'Enhanced IBM MQ messaging components on z/OS and iSeries.',
    ],
    tags: ['Python', 'Automation', 'IBM MQ'],
  },
  {
    org: 'RBC',
    role: 'Technical Systems Analyst, MQ Support (Co-op)',
    when: 'May – Aug 2025',
    points: [
      'Supported IBM MQ queue managers on z/OS and iSeries for the bank’s core messaging team.',
      'Diagnosed message-flow bottlenecks and resolved incidents, including off-hours support.',
      'Started an automation project to map queue dependencies and wrote SOPs for onboarding.',
    ],
    tags: ['Mainframe', 'Diagnostics', 'SOPs'],
  },
  {
    org: 'University of Guelph',
    role: 'Teaching Assistant, School of Computer Science',
    when: 'Sep 2024 – Present',
    current: true,
    points: [
      'Re-appointed every semester across five courses: OOP, Data Structures, Computer Organization, Excel/VBA and Business Mathematics.',
      'Run labs, tutorials and office hours for large first- and second-year cohorts.',
    ],
    tags: ['Teaching', 'Communication'],
  },
  {
    org: 'University of Guelph',
    role: 'Webmaster, History Department',
    when: 'May – Dec 2024',
    points: [
      'Maintained and improved the department website and built automation for content uploads.',
      'Nominated for Co-op Employee of the Year.',
    ],
    tags: ['Web', 'Automation'],
  },
]

export const awards = [
  {
    title: 'Winner, RBC Pow-Her Women in T&O Hackathon',
    detail: 'An end-to-end AI platform that automates the pre-interview stage of student hiring: resume extraction, background checks, scoring and ranking, plus an AI video-interview stage.',
  },
  {
    title: '3rd place, RBC Business Case Competition',
    detail: 'Pitched a regulatory data hub with LLM tagging and RAG search so wealth advisors can answer cross-border questions in plain language.',
  },
]

export const now = [
  { title: 'Finance Copilot', text: 'Running the categorization eval against real models to measure accuracy and cost per merchant.' },
  { title: 'Recall', text: 'Adding retrieval evals: comparing chunking strategies and embedding models.' },
  { title: 'Looking for', text: 'Full-time AI/ML engineering roles starting 2027.' },
]

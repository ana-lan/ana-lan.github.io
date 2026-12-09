// All portfolio content lives here. Edit this file to update the site.
import type { PatternKind } from '../lib/patterns';

export type Area = 'ml' | 'data' | 'sw' | 'res';

export const areas: Record<Area, { name: string; color: string }> = {
  ml: { name: 'ML & AI', color: '#ffb35c' },
  data: { name: 'Data', color: '#4fd8e8' },
  sw: { name: 'Software', color: '#9ef0a0' },
  res: { name: 'Research', color: '#c7a6ff' },
};

// Files in /public are served from the site root. Spaces are fine, they get encoded.
export const asset = (file: string) => `/assets/${encodeURIComponent(file)}`;

export const profile = {
  name: 'Anagha Langhe',
  email: 'anagha12.langhe@gmail.com',
  headline: 'ML, data and software engineer.',
  status: 'Open to full-time roles · can start now',
  location: 'Dallas, TX · open to relocation',
  degree: 'MS CS, UT Dallas (May 2026)',
  links: {
    github: 'https://github.com/ana-lan',
    linkedin: 'https://www.linkedin.com/in/anagha-langhe',
    x: 'https://x.com/ana_lan_',
    leetcode: 'https://leetcode.com/u/a_lan/',
  },
};

// Put the PDFs in public/resumes/ with these exact names.
export const resumes = [
  { role: 'ML Engineer', file: '/resumes/AnaghaLanghe_Resume_ML.pdf', default: true },
  { role: 'Data Engineer', file: '/resumes/AnaghaLanghe_Resume_DA.pdf' },
  { role: 'Software Engineer', file: '/resumes/AnaghaLanghe_Resume_SE.pdf' },
  { role: 'Robotics Software', file: '/resumes/AnaghaLanghe_Resume_R.pdf' },
];

export interface Experience {
  slug: string;
  short: string;
  role: string;
  org: string;
  date: string;
  area: Area;
  logo: string;
  pattern: PatternKind;
  line: string;
  stack: string[];
  bullets: string[];
}

export const experience: Experience[] = [
  {
    slug: 'saayam',
    short: 'Saayam For All',
    role: 'Generative AI Engineer (Volunteer)',
    org: 'Saayam For All · Remote',
    date: 'Oct 2026 – now',
    area: 'sw',
    logo: asset('saayam logo.png'),
    pattern: 'limit',
    line: 'Kept 5 LLM-backed services working under heavy traffic: a typed 503 with retry-after instead of silent failures under Groq rate limits, with 35 new tests.',
    stack: ['Python', 'AWS Lambda', 'API Gateway', 'Groq', 'LangChain', 'pytest'],
    bullets: [
      'Owned a launch-capacity fix across 5 LLM-backed Lambda services: replaced silent fake outputs and 502s under Groq rate limits with a typed 503 "busy" response carrying retry-after.',
      'Kept auth and bad-output errors as real failures, and shipped the change with 35 new tests.',
      'Building Python microservices for the Generative AI and Data Analytics modules, deployed on AWS EKS with Kafka (MSK).',
    ],
  },
  {
    slug: 'utd-ta',
    short: 'UT Dallas',
    role: 'Teaching Assistant, Data Structures & Algorithms',
    org: 'The University of Texas at Dallas',
    date: 'Sep 2025 – May 2026',
    area: 'data',
    logo: asset('utd.webp'),
    pattern: 'graph',
    line: 'Mentored 100+ students in Java, Python and C++, and built shared test suites so all three languages were graded the same across 3 courses.',
    stack: ['Java', 'Python', 'C++', 'CMake', 'Data Structures', 'Algorithms'],
    bullets: [
      'Mentored 100+ students through code reviews in Java, Python and C++ on trees, graphs and dynamic programming.',
      'Built shared automated test suites and CMake builds so all three languages were graded identically.',
      'Redesigned grading rubrics for 3 courses, standardizing evaluation of OOP principles and time complexity.',
    ],
  },
  {
    slug: 'drdo',
    short: 'DRDO',
    role: 'Machine Learning Intern',
    org: 'DRDO (Defence R&D Organisation), India',
    date: 'Jul – Dec 2023',
    area: 'ml',
    logo: asset('drdo.avif'),
    pattern: 'scan',
    line: 'Built perception for an autonomous ground vehicle: LiDAR-camera fusion under 80ms per frame, KITTI AP +25%, 15% better than its LiDAR-only system.',
    stack: ['C++', 'Python', 'ROS', 'PyTorch', 'OpenCV', 'Sensor Fusion', 'LiDAR'],
    bullets: [
      'Built ROS nodes in C++ and Python for a 2D/3D LiDAR, GPS/IMU and camera sensor suite, feeding real-time data into the perception and navigation stack.',
      'Built an early-fusion LiDAR-camera pipeline running GLENet-VR under 80ms per frame; automated preprocessing, training and evaluation, cutting experiment turnaround 40% across 15+ runs.',
      'Engineered a LiDAR-camera calibration module (ICP + OpenCV) that replaced marker-based calibration, cutting reprojection error 35%.',
      'Added validation checks that removed misaligned frames; fine-tuning on fused data raised KITTI AP 25% and beat the LiDAR-only system by 15%.',
    ],
  },
  {
    slug: 'capgemini',
    short: 'Capgemini',
    role: 'Machine Learning Intern',
    org: 'MIT World Peace University × Capgemini',
    date: 'Jul 2022 – Jun 2023',
    area: 'res',
    logo: asset('capgemini.svg'),
    pattern: 'pulse',
    line: 'Built a smart cradle that reads a baby’s emotions in real time (86% accuracy) and cut on-device latency from ~1s to under 200ms. Led to a patent application.',
    stack: ['CNN', 'SVM', 'TensorFlow Lite', 'Scikit-Learn', 'MQTT', 'Raspberry Pi', 'Flutter'],
    bullets: [
      'Built a real-time computer vision pipeline for infant emotion detection on a custom 5,000+ image dataset; a CNN + SVM hybrid hit 86.09% test accuracy.',
      'Cut Raspberry Pi inference from ~1s to under 200ms per frame by profiling each stage and running capture and inference in parallel over MQTT.',
      'Co-designed the system architecture and model-to-API contract behind a Flutter app; secured an Indian patent application and a Capgemini collaboration.',
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  area: Area;
  date: string;
  metric: string;
  pattern: PatternKind;
  line: string;
  stack: string[];
  bullets: string[];
  github?: string;
  app?: string;
  extra?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    slug: 'marginkv', name: 'MarginKV', area: 'ml', date: 'Nov 2026', metric: '4.2× smaller', pattern: 'compress',
    line: 'LLM rerankers read each document once and reuse the cache across queries; INT4 plus pruning (keeping 75% of doc tokens) shrinks it 4.2× with nDCG@10 within 0.003.',
    stack: ['PyTorch', 'Qwen3', 'LoRA', 'KV cache quantization', 'vLLM', 'Hugging Face', 'Next.js'],
    github: 'https://github.com/ana-lan/marginkv', app: 'https://marginkv.vercel.app',
    extra: [{ label: 'model', url: 'https://huggingface.co/ana-lan/marginkv-qwen3-reranker-0.6b-docfirst' }],
    bullets: [
      'Restructured Qwen3-Reranker-0.6B to read the document first so its KV cache is query-independent; LoRA on MS MARCO recovered nDCG@10 from 0.286 to 0.750 on BEIR SciFact. Weights released on Hugging Face.',
      'Benchmarked FP8, INT8, INT4 and token pruning of the stored KV against pre-registered equivalence margins: KIVI-style INT4 cut storage 3.2× with at most 0.001 nDCG@10 change, and adding uniform token pruning (keeping 75% of doc tokens) reached 4.2× within 0.003.',
      'Served it on vLLM with prefix caching over the real BEIR query stream: 46 to 62% of documents repeat, but eviction and 64-token blocks cap reuse at 17 to 29%. FP8 KV doubled cache capacity and raised reuse 1.3 to 1.4×.',
      'Every compressed format loads from disk faster than recomputing the KV on an RTX 4090; uncompressed BF16 is slower. Total GPU spend: $8.18.',
    ],
  },
  {
    slug: 'thinkabr', name: 'ThinkABR', area: 'ml', date: 'Nov 2026', metric: '333 tasks/hr', pattern: 'cross',
    line: 'When does self-hosting beat paying for an API? A 30B INT4 model on one L4 with vLLM wins above 51% load.',
    stack: ['vLLM', 'GPTQ INT4', 'Python', 'DuckDB', 'Next.js'],
    github: 'https://github.com/ana-lan/thinkABR', app: 'https://thinkabr.vercel.app/',
    bullets: [
      'Self-hosted Meta\u2019s Muse Glimmer 30B (INT4) with vLLM on one NVIDIA L4 for a data-pipeline triage agent graded on 40 cases across 8 failure types.',
      'Tuned batching and prefix caching to 333 tasks/hr, with prefix caching alone adding 1.5×.',
      'Built a cost model showing the L4 beats DeepInfra\u2019s API above 51% load; low reasoning matched high (39/40) with 30% fewer tokens.',
    ],
  },
  {
    slug: 'ignitiq', name: 'IgnitIQ', area: 'sw', date: 'Nov 2026', metric: '15/15 eval', pattern: 'flame',
    line: 'Ask NASA’s ISS fire experiments questions in plain English; the agent checks every number against the data.',
    stack: ['Python', 'FastAPI', 'DuckDB', 'SSE', 'Next.js', 'Docker', 'Vercel', 'Render'],
    github: 'https://github.com/ana-lan/ignit-iq', app: 'https://ignit-iq.vercel.app/',
    bullets: [
      'Full-stack app over 1,999 test rows from 18 ISS combustion experiments: a FastAPI agent with 4 tools streamed over SSE, a Next.js frontend on Vercel and a Docker API on Render.',
      'Locked the agent’s SQL tool to read-only single SELECTs with row caps and timeouts over DuckDB.',
      'Checked every number in an answer against tool results; a 15-question live eval went from 7/15 to 15/15.',
    ],
  },
  {
    slug: 'downshift', name: 'Downshift', area: 'sw', date: 'Sep 2026', metric: '−18% cost', pattern: 'split',
    line: 'Finds every LLM call in a repo and tests cheaper models per call site. Shipped on PyPI and as a GitHub Action.',
    stack: ['Python', 'AST', 'LLM Evals', 'IBM Bob', 'Ollama', 'GitHub Actions', 'Next.js'],
    github: 'https://github.com/ana-lan/downshift', app: 'https://downshift-llm.vercel.app/',
    extra: [{ label: 'pypi', url: 'https://pypi.org/project/downshift/' }],
    bullets: [
      'AST scanner that finds OpenAI and Anthropic call sites and resolves models through constants, imports, env vars and parameter defaults, paired with an IBM Bob auditor for runtime-only models.',
      'Per-call-site evals (181 cases; exact-match, JSON and LLM-judge grading): 3 of 8 call sites downgraded from Qwen2.5-7B to 3B/1.5B for an 18% projected cost cut with no drop in pass rate.',
      'Found a self-graded 7B judge scored 100% where an independent 120B judge scored 14%.',
      'Shipped as a PyPI package and a GitHub Action that posts the projected monthly cost change on every PR (612 tests, ruff, mypy, CI).',
    ],
  },
  {
    slug: 'documentsync-ai', name: 'DocumentSync AI', area: 'ml', date: 'Jul – Nov 2026', metric: '17× throughput', pattern: 'cluster',
    line: 'RAG for document Q&A, self-hosted with vLLM on Google Kubernetes Engine; FP8 served 8 users under a 2s p95.',
    stack: ['vLLM', 'LangChain', 'ChromaDB', 'RAGAS', 'Docker', 'Kubernetes', 'GKE'],
    github: 'https://github.com/ana-lan/DocumentSyncAI-RAG-based-QA-for-Documents',
    bullets: [
      'RAG pipeline (LangChain, ChromaDB, sentence-transformers) with PDF upload and source-cited answers; RAGAS evals across 4 chunking strategies picked fixed-1024, and fixing PDF extraction raised retrieval hit@5 from 0.80 to 0.95.',
      'Self-hosted Qwen2.5-7B with vLLM on an NVIDIA L4: continuous batching scaled throughput 17× (17 to 298 tok/s), and FP8 served 8 users within a 2s p95 TTFT at 59% higher throughput than bf16.',
      'Profiled decode at 98% of the L4’s memory bandwidth; reordering prompts for prefix caching doubled cache hits (12% to 26%).',
      'Deployed on GKE with separate CPU and GPU node pools, a LoadBalancer and HPA autoscaling; caching the embedding model cut retrieval p50 from 1.04s to 9ms.',
    ],
  },
  {
    slug: 'activationlens', name: 'ActivationLens', area: 'res', date: 'Jul 2026', metric: '0.66% overhead', pattern: 'tokens',
    line: 'Trained sparse autoencoders on GPT-2 and turned them into a live harmful-content monitor (0.796 AUROC).',
    stack: ['PyTorch', 'TransformerLens', 'Sparse Autoencoders', 'FastAPI', 'Next.js'],
    github: 'https://github.com/ana-lan/activation-lens', app: 'https://activation-lens.vercel.app/',
    bullets: [
      'Trained a sparse autoencoder (768→8,192 features) on GPT-2-small’s layer-6 residual stream; diagnosed 52–82% dead-feature collapse and resolved it to 0.77% via decoder normalization and periodic resampling.',
      'Built a 100-feature probe on SAE activations for harmful-content detection (0.796 AUROC, 0.801 AUPRC on an untouched holdout), turned into a live per-token monitor with 91.6% recall.',
      'Designed a one-pass monitoring kernel, cutting live-monitor overhead from 4.12% to 0.66%.',
    ],
  },
  {
    slug: 'rag-eval-sidekick', name: 'RAG Eval Sidekick', area: 'ml', date: 'Jul 2026', metric: 'Build Week', pattern: 'bars',
    line: 'Grades any RAG pipeline on faithfulness, relevance and precision, explains failures, and auto-tunes chunk size and top-k.',
    stack: ['Python', 'GPT-5.6', 'Codex', 'RAG', 'LLM Evals', 'Docker'],
    github: 'https://github.com/ana-lan/openai-build-week',
    bullets: [
      'Grades any RAG pipeline on faithfulness, answer relevance and context precision with GPT-5.6 as the judge, and diagnoses failures in plain English.',
      'Auto-tunes chunk size and top-k.',
      'Caught and fixed a rubric bug that scored fabricated stats like harmless omissions.',
    ],
  },
  {
    slug: 'crypto-streaming-pipeline', name: 'Crypto Streaming Pipeline', area: 'data', date: 'May – Jun 2026', metric: '468K records', pattern: 'stream',
    line: 'Kafka + Spark Structured Streaming ran 72 hours straight into a Redshift star schema; partitioning cut Athena scans 88.9%.',
    stack: ['Kafka', 'Spark', 'Airflow', 'AWS Glue', 'Athena', 'Redshift', 'S3'],
    github: 'https://github.com/ana-lan/real-time-crypto-data-pipeline',
    bullets: [
      'Streaming pipeline on EC2 ingesting CoinGecko data for 9 coins at 10s intervals; ran 72 hours straight, landing ~468K records via Kafka + Spark Structured Streaming.',
      'Hive-style partitioning cut Athena bytes scanned 88.9%.',
      'Feeds a Redshift star schema and QuickSight dashboards.',
    ],
  },
  {
    slug: 'url-shortener', name: 'URL Shortener + Analytics', area: 'sw', date: 'Nov 2025 – Jan 2026', metric: '20ms redirects', pattern: 'pulse',
    line: 'Microservices URL shortener with an analytics dashboard; Redis caching cut redirects from 85ms to 20ms.',
    stack: ['Node.js', 'React', 'Redis', 'MongoDB', 'Docker', 'Microservices'],
    bullets: [
      'Microservices architecture handling 3000+ requests/hr at sub-25ms redirects.',
      'Redis caching cut latency from 85ms to 20ms.',
      'Sub-50ms dashboard queries across 5K+ records.',
    ],
  },
  {
    slug: 'codestreak', name: 'CodeStreak Tracker', area: 'sw', date: 'Sep – Dec 2025', metric: '100+ users', pattern: 'graph',
    line: 'Gamified coding-streak tracker that auto-verifies solves from Codeforces and HackerRank.',
    stack: ['Node.js', 'React', 'MongoDB', 'node-cron', 'REST APIs'],
    bullets: [
      'Full-stack gamified streak tracker with 100+ active users and sub-200ms responses.',
      'Auto-verifies solves from Codeforces and HackerRank.',
      '90% email delivery reliability for streak reminders.',
    ],
  },
  {
    slug: 'youtube-etl', name: 'YouTube ETL Pipeline', area: 'data', date: 'Jun – Aug 2025', metric: '99% success', pattern: 'bars',
    line: 'Serverless ETL on AWS over 50K+ trending videos into an S3 data lake, with QuickSight dashboards.',
    stack: ['AWS Glue', 'Lambda', 'Athena', 'S3', 'QuickSight'],
    bullets: [
      'Serverless ETL on 50K+ YouTube trending records: Glue crawlers and Lambda transforms into an S3 data lake.',
      '80% less manual prep and 99%+ daily run success.',
      'QuickSight dashboards on top.',
    ],
  },
  {
    slug: 'invasive-plant-detection', name: 'Invasive Plant Detection', area: 'ml', date: 'Jan – May 2025', metric: '2.66× faster', pattern: 'edges',
    line: 'CNN on texture maps of aerial images (85.2% accuracy); ONNX Runtime cut CPU latency 2.66×.',
    stack: ['PyTorch', 'CNN', 'Optuna', 'ONNX Runtime', 'OpenCV'],
    github: 'https://github.com/ana-lan/invasive-plant-species-detection',
    bullets: [
      'PyTorch CNN on Sobel texture maps of aerial images, tuned over 27 Optuna trials: 85.2% test accuracy, 0.887 F1.',
      'ONNX Runtime cut CPU latency 2.66× (46.4ms → 17.4ms) and p95 5.1×.',
    ],
  },
];

// icon: a file in public/assets, or `si:<simple-icons export>` for a brand icon, or omitted for a plain marker.
export interface Skill { name: string; icon?: string; where?: string }

export const skills: { group: string; items: Skill[] }[] = [
  { group: 'Languages', items: [
    { name: 'Python', icon: 'python.png', where: 'Downshift on PyPI, Saayam services, and most of my projects' },
    { name: 'Java', icon: 'java.svg', where: 'UT Dallas TA code reviews and test suites' },
    { name: 'C++', icon: 'cpp.png', where: 'ROS nodes at DRDO, TA grading builds' },
    { name: 'JavaScript', icon: 'si:siJavascript', where: 'URL shortener, CodeStreak, and the Next.js apps' },
    { name: 'SQL', where: 'Redshift star schema, Athena, DuckDB in IgnitIQ' },
  ] },
  { group: 'ML / AI', items: [
    { name: 'TensorFlow / Keras', icon: 'tensorflow.svg', where: 'Capgemini smart cradle (TF Lite)' },
    { name: 'PyTorch', icon: 'pytorch.svg', where: 'MarginKV, ActivationLens, DRDO perception, plant detection' },
    { name: 'Scikit-Learn', icon: 'sklearn.png', where: 'Capgemini CNN + SVM hybrid' },
    { name: 'Hugging Face', icon: 'si:siHuggingface', where: 'MarginKV reranker weights released' },
    { name: 'LangChain / RAG', icon: 'langchain.svg', where: 'DocumentSync AI, RAG Eval Sidekick, Saayam' },
    { name: 'vLLM / LLM Serving', where: 'MarginKV, ThinkABR, DocumentSync AI' },
    { name: 'KV Cache / Quantization / LoRA', where: 'MarginKV, ThinkABR, DocumentSync AI' },
    { name: 'LLM Evals / RAGAS', where: 'Downshift, RAG Eval Sidekick, DocumentSync AI, IgnitIQ' },
    { name: 'TransformerLens / SAEs', where: 'ActivationLens' },
    { name: 'ONNX Runtime', icon: 'si:siOnnx', where: 'Invasive plant detection' },
  ] },
  { group: 'Data Engineering', items: [
    { name: 'Apache Kafka', icon: 'si:siApachekafka', where: 'Crypto streaming pipeline, Saayam (MSK)' },
    { name: 'Apache Spark', icon: 'spark.svg', where: 'Crypto streaming pipeline' },
    { name: 'Apache Airflow', icon: 'airflow.png', where: 'Crypto streaming pipeline' },
    { name: 'AWS Glue / Lambda', icon: 'aws glue.png', where: 'Crypto pipeline, YouTube ETL, Saayam' },
    { name: 'Hadoop / Hive', icon: 'hadoop.png' },
    { name: 'dbt / Databricks' },
  ] },
  { group: 'Cloud / DevOps', items: [
    { name: 'AWS (S3, Athena, Redshift, EKS)', icon: 'aws.png', where: 'Saayam (EKS), crypto pipeline, YouTube ETL' },
    { name: 'AWS QuickSight', icon: 'aws quicksight.png', where: 'Crypto pipeline and YouTube ETL dashboards' },
    { name: 'GCP (GKE)', icon: 'si:siGooglecloud', where: 'DocumentSync AI on GKE' },
    { name: 'Docker', icon: 'si:siDocker', where: 'DocumentSync AI, IgnitIQ, URL shortener' },
    { name: 'Kubernetes', icon: 'si:siKubernetes', where: 'DocumentSync AI with HPA autoscaling' },
    { name: 'Git / GitHub', icon: 'si:siGithub', where: 'Every project, github.com/ana-lan' },
    { name: 'Linux / ROS', icon: 'linux.png', where: 'DRDO autonomous vehicle' },
    { name: 'CI/CD (GitHub Actions)', icon: 'si:siGithubactions', where: 'Downshift cost check on every PR' },
  ] },
  { group: 'Databases', items: [
    { name: 'MySQL', icon: 'mysql.svg' },
    { name: 'PostgreSQL', icon: 'si:siPostgresql', where: 'Saayam (Aurora)' },
    { name: 'MongoDB', icon: 'mongodb.svg', where: 'URL shortener, CodeStreak' },
    { name: 'Redis', icon: 'si:siRedis', where: 'URL shortener caching' },
    { name: 'Amazon Redshift', icon: 'aws.png', where: 'Crypto pipeline star schema' },
    { name: 'ChromaDB', where: 'DocumentSync AI' },
  ] },
  { group: 'Backend / Frontend', items: [
    { name: 'Node.js / Express', icon: 'si:siNodedotjs', where: 'URL shortener, CodeStreak' },
    { name: 'FastAPI', icon: 'si:siFastapi', where: 'IgnitIQ, ActivationLens' },
    { name: 'React', icon: 'si:siReact', where: 'URL shortener, CodeStreak' },
    { name: 'Next.js', icon: 'si:siNextdotjs', where: 'MarginKV, Downshift, ActivationLens, IgnitIQ' },
    { name: 'REST APIs / JWT', where: 'URL shortener, CodeStreak, Capgemini app backend' },
    { name: 'Streamlit', icon: 'streamlit.png' },
    { name: 'Flutter', icon: 'si:siFlutter', where: 'Capgemini smart cradle mobile app' },
  ] },
];

export const education = [
  {
    city: 'Pune', degree: 'B.Tech, Computer Science & Engineering', school: 'MIT World Peace University',
    when: 'May 2024', gpa: '9.27/10', logo: asset('mitwpu.jpeg'),
    courses: 'Data Structures · Computer Networks · DBMS · Operating Systems · Distributed Computing · AI · ML',
  },
  {
    city: 'Dallas', degree: 'M.S., Computer Science', school: 'UT Dallas',
    when: 'May 2026', gpa: '3.55/4', logo: asset('utd.webp'),
    courses: 'Database Design · Web Programming · Algorithms · Big Data · Machine Learning · AI · NLP',
  },
];

export const papers = [
  { venue: 'IEEE ICETSIS 2024', title: 'Plant Disease Detection Using Machine Learning', url: 'https://ieeexplore.ieee.org/document/10459349' },
  { venue: 'IEEE ICETSIS 2024', title: 'Baby Sentry: A Smart Cradle', url: 'https://ieeexplore.ieee.org/abstract/document/10459610' },
  { venue: 'Journal of Electrical Systems · Vol. 20', title: 'Advancements in Text Summarization Through ML: A Comprehensive Survey', url: 'https://journal.esrgroups.org/jes/article/view/835' },
];

export const awards = {
  patent: {
    kicker: 'Patent application · India',
    title: 'IoT smart cradle system',       // ← copy from index.astro
    note: 'From the MIT WPU × Capgemini internship', // ← copy from index.astro
  },
  leetcode: {
    kicker: 'LeetCode Guardian',
    title: 'Top 2.1% globally',             // ← copy from index.astro
    note: '300+ problems solved across arrays, trees, graphs and dynamic programming',
    url: 'https://leetcode.com/u/a_lan/',
  },
};

export const certifications = [
  {
    title: 'Machine Learning Specialization', issuer: 'DeepLearning.AI · Coursera',
    url: 'https://coursera.org/share/b7e60ac6b5009960e50a18be9e80595e', image: asset('ML specializationcertificate.jpeg'),
  },
  { title: 'AI Fluency: Framework & Foundations', issuer: 'Claude Academy · Anthropic', 
    url: 'https://academy.claude.com/verify/6f4c46d2ab59aa5eba15f3be5bae7358', image: asset('claude-academy-badge-ai-fluency-framework-foundations.jpg') },
  { title: 'Claude 101', issuer: 'Claude Academy · Anthropic', 
    url: 'https://academy.claude.com/verify/323e03668e4f5304f179bf82ba97c2f6', image: asset('claude-academy-badge-claude-101.jpg') },
];

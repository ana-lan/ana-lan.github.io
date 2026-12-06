// Long-form write-ups for project and experience pages.
// Each page shows the stat tiles first, then the sections in order.

export interface Detail {
  stats: { value: string; label: string }[];
  sections: { heading: string; text?: string[]; list?: string[] }[];
}

export const projectDetails: Record<string, Detail> = {
  marginkv: {
    stats: [
      { value: '4.2×', label: 'smaller stored KV per document (6.27 MiB vs 26.4 MiB)' },
      { value: '0.750', label: 'nDCG@10 after LoRA, up from 0.286 doc-first zero-shot' },
      { value: '0.49×', label: 'time to load a compressed KV from disk vs recomputing it' },
      { value: '$8.18', label: 'total GPU spend for the whole project' },
    ],
    sections: [
      {
        heading: 'The problem',
        text: [
          'A reranker scores every (query, document) pair from scratch. In search, the same documents keep coming back for different queries, so the model re-reads them again and again. A decoder-only reranker could read each document once, keep its KV cache, and reuse it for every later query. That only works if the document comes before the query in the prompt, and if the stored cache is small enough to keep around.',
          'MarginKV answers two questions: can Qwen3-Reranker-0.6B score with the document first without losing ranking quality, and how far can that reusable document KV be compressed before quality drops?',
        ],
      },
      {
        heading: 'Making document-first work',
        text: [
          'Zero-shot, the document-first order breaks the model: nDCG@10 on BEIR SciFact falls from 0.756 to 0.286. I trained a LoRA (rank 16, listwise loss, 12k MS MARCO queries) in the document-first order, alongside a query-first control trained the exact same way. The document-first LoRA recovers to 0.750 on SciFact and 0.354 on NFCorpus, within 0.005 of the original model on SciFact and above it on NFCorpus. The weights are on Hugging Face.',
          'Scoring from a stored document KV matches full-prompt scoring to 2.4e-5 log-odds in fp32, so the cached path is exact.',
        ],
      },
      {
        heading: 'How small can the cache get?',
        text: [
          'Every format was tested against a pre-registered equivalence margin of ±0.002 nDCG@10, with paired 95% confidence intervals, and every size comes from real packed files on disk that round-trip bit-exactly.',
        ],
        list: [
          'INT8 halves storage with no measurable loss on either dataset.',
          'KIVI-style INT4 (keys per channel, values per token) cuts storage 3.2× with at most 0.001 nDCG@10 change. The same INT4 budget with per-token keys loses up to 0.10, because Qwen3’s post-RoPE keys have outlier channels. The quantization axis matters more than the bit width.',
          'Dropping tokens is a much weaker lever than dropping bits. Only uniform pruning that keeps 75% of document tokens stays within one point, and attention-based importance scores do no better than random.',
          'Bits and tokens combine: keeping 75% of tokens and quantizing them to INT4 stores 6.27 MiB per document (4.2×) within 0.003 on both datasets, with no sign that the two losses compound.',
        ],
      },
      {
        heading: 'Serving it for real',
        text: [
          'I served the models with vLLM and automatic prefix caching on the real BEIR query stream. 46 to 62% of documents repeat, but LRU eviction and 64-token blocks leave document-first serving only 16 to 29% of prompt tokens from cache. FP8 KV doubles cache capacity and lifts reuse 1.3 to 1.4×. A block-level cache simulator I wrote predicts every measured hit rate, so capacity planning for this workload can be done offline.',
          'On an RTX 4090, loading an uncompressed BF16 document KV from cold disk takes 57 ms, slower than recomputing it (34 ms). Every compressed format loads in 17 to 25 ms, so a disk tier only pays off once the cache is compressed.',
        ],
      },
      {
        heading: 'What I learned',
        list: [
          'Relative KV error is a poor proxy for ranking quality. Measure the task metric.',
          'Pre-registering the margins and gates kept me honest: when SciFact missed the order gate by 0.0013, it went in the write-up as a miss.',
          'In serving, cache capacity, not the hit rate on paper, decides whether reuse pays off. Compression is a capacity lever.',
        ],
      },
    ],
  },

  thinkabr: {
    stats: [
      { value: '51%', label: 'GPU utilization where a spot L4 beats DeepInfra’s API' },
      { value: '333', label: 'tasks/hr on one L4 with 16 concurrent agents' },
      { value: '39/40', label: 'cases solved at low reasoning, same as high' },
      { value: '1.5×', label: 'throughput from prefix caching alone' },
    ],
    sections: [
      {
        heading: 'The question',
        text: [
          'Should you self-host an open model or pay per token? ThinkABR serves Meta’s Muse Glimmer 30B on one cheap cloud GPU, runs a real agent workload on it, and measures exactly when owning the GPU beats the API. Built during the Meta Global AI Developer Hackathon (Oct 29 to Nov 4, 2026).',
        ],
      },
      {
        heading: 'The workload',
        text: [
          'A data-pipeline triage agent. I built a small DuckDB pipeline with 8 injected failure types (missing file, type mismatch, renamed column, duplicate keys, null explosion, bad join key and more) and 40 deterministic test cases. For each failed run, the agent reads the error log and job code, inspects schemas, samples rows, runs SQL and submits a root cause and fix. A rule-based grader checks failure type, file and column.',
        ],
      },
      {
        heading: 'Serving on one L4',
        text: [
          'Glimmer 30B in 4-bit (GPTQ W4A16) on vLLM with a 16K context and prefix caching. Throughput went from 52 tasks/hr with one agent to 333 tasks/hr with 16 concurrent agents. Agent prompts are long and repetitive, so prefix caching hit 93 to 94% and alone gave 1.5× throughput.',
        ],
      },
      {
        heading: 'Results',
        list: [
          'A spot L4 beats DeepInfra’s API once it is about 51% busy (3,843 tasks/day), and never beats the cheapest provider, which would need 185% of one L4.',
          'Low reasoning matched high on accuracy (39/40) with about 30% fewer tokens and 30% less time, even though the model card recommends high for agentic tasks.',
          'Meta’s Muse Spark 1.3 solved 40/40 in about 15 s per task. Glimmer solved 39/40 at a fifth of the price on DeepInfra, but took about 84 s.',
          'For agents, how a provider prices cached input matters more than any serving tweak.',
        ],
      },
    ],
  },

  ignitiq: {
    stats: [
      { value: '15/15', label: 'live eval questions passing, up from 7/15' },
      { value: '1,999', label: 'test rows from 18 ISS combustion experiments' },
      { value: '1.6 s', label: 'median time per answer' },
      { value: '$0', label: 'to run, on open models through free tiers' },
    ],
    sections: [
      {
        heading: 'Why',
        text: [
          'The habitats NASA is designing for the Moon and Mars will run at lower pressure and higher oxygen than the ISS, which changes how fires start and spread. Fifteen years of microgravity combustion experiments on the ISS hold real evidence about that, spread across dozens of investigations and data tables. IgnitIQ puts that evidence in one place and answers fire-safety questions in plain English. Built solo for the NASA Space Apps Challenge 2026 (Flame in Freefall).',
        ],
      },
      {
        heading: 'Numbers come from SQL, never from the model',
        text: [
          'A hand-written tool loop with four tools: read-only SQL over the test tables, semantic search over investigation write-ups, investigation lookup, and a nearest-tested-conditions search for a habitat atmosphere. The SQL tool is locked down in four layers: one SELECT only, a read-only DuckDB connection, no file or network access, and a 200-row cap with a 10 s timeout.',
        ],
      },
      {
        heading: 'Every answer is checked before it is shown',
        text: [
          'Each number in an answer must trace to a tool result and to the investigation its sentence cites. If a number fails, the agent gets one rewrite with the exact failures listed, and anything still unverified is flagged in the UI.',
          'A 15-question eval runs against the live API, with expected numbers computed from the database at run time. The first full run passed 7 of 15. It caught a model computing a share in its head, a minimum taken across two different tests, a number invented for an empty query result and a misread outcome. Fixing those in the tools and the answer check brought it to 15 of 15.',
        ],
      },
      {
        heading: 'Stack',
        text: [
          'FastAPI streaming over SSE in Docker on Render, a Next.js 15 frontend on Vercel, DuckDB, and ONNX embeddings for retrieval. Models: gpt-oss-120b on Groq with fallbacks. The API sleeps when idle, so the first answer can take up to a minute.',
        ],
      },
    ],
  },

  downshift: {
    stats: [
      { value: '18%', label: 'projected monthly cost cut on the demo app' },
      { value: '3 of 8', label: 'call sites safely downgraded to smaller models' },
      { value: '100% → 14%', label: 'self-graded judge vs independent 120B judge' },
      { value: '4.5–7.6×', label: 'more spend found than static analysis alone' },
    ],
    sections: [
      {
        heading: 'The problem',
        text: [
          'Most apps call one big model everywhere, even for small jobs a cheaper model could do. Downshift finds every LLM call in a Python repo, tests cheaper models against evals written for each call site, recommends the safe downgrades, and shows the projected cost impact of every pull request.',
        ],
      },
      {
        heading: 'How it works',
        list: [
          'Scan: an AST scanner finds OpenAI and Anthropic calls and resolves the model through constants, imports, env var defaults, dict lookups and parameter defaults.',
          'Audit: IBM Bob reads only the call sites the scanner could not resolve and splits shared helpers into the features they serve.',
          'Evals: 20 to 25 cases per call site, graded by exact match, JSON fields or an LLM judge.',
          'Decide: a cheaper model wins only if it keeps the baseline’s quality and pass rate. The cheapest winner is recommended.',
          'Diff: a GitHub Action posts the projected monthly cost change on every PR.',
        ],
      },
      {
        heading: 'Results',
        text: [
          'On the SupportDesk demo app (8 LLM features), 182 eval cases on local Qwen 2.5 models found that 3 of 8 call sites can move from 7B to 3B or 1.5B. Projected monthly cost drops from $3,137 to $2,573 (18%) while the mean pass rate goes from 68.3% to 68.9%.',
          'The judge check mattered most: when the 7B model graded its own replies, it passed 22 of 22. Re-grading the same outputs with an independent 120B judge dropped that to 3 of 22. Every reported result uses the independent judge.',
          'On real repos (OrchestrAI and mem0), one shared helper hid most of the spend from static analysis; the Bob audit surfaced 4.5 to 7.6× more projected spend.',
        ],
      },
      {
        heading: 'Shipped',
        text: ['Published on PyPI with a GitHub Action, 612 tests, ruff, mypy and CI.'],
      },
    ],
  },

  'documentsync-ai': {
    stats: [
      { value: '17×', label: 'throughput from continuous batching (17 → 298 tok/s)' },
      { value: '8', label: 'users per L4 within a 2 s p95 time to first token' },
      { value: '+59%', label: 'throughput with FP8 vs bf16, same accuracy' },
      { value: '0.80 → 0.95', label: 'retrieval hit@5 after fixing PDF extraction' },
    ],
    sections: [
      {
        heading: 'What it is',
        text: [
          'A RAG system for document Q&A: upload a PDF, ask a question, and get an answer that cites the passages it came from. The LLM (Qwen2.5-7B) is self-hosted with vLLM on Google Kubernetes Engine on an NVIDIA L4 GPU.',
        ],
      },
      {
        heading: 'Retrieval',
        text: [
          'LangChain, ChromaDB and sentence-transformers embeddings. I compared 4 chunking strategies with RAGAS and picked fixed 1024-character chunks, which won on context precision and recall. Fixing PDF extraction and dropping reference sections raised retrieval hit@5 from 0.80 to 0.95.',
        ],
      },
      {
        heading: 'Serving and benchmarks',
        list: [
          'Continuous batching scaled throughput 17× from 1 to 32 concurrent requests.',
          'Both bf16 and FP8 meet a 2 s p95 time-to-first-token target up to 8 users; FP8 does it at 185 tok/s vs 116 tok/s.',
          'A 120-question paired eval showed no measurable FP8 accuracy loss (71 vs 72/120, McNemar p = 1.0). Given the right passage, both answer 82% correctly, so retrieval is the real accuracy limit.',
          'The GPU profiler put decode at 98% of the L4’s memory bandwidth.',
          'Reordering the prompt for prefix caching doubled cache hits on follow-up questions (12% to 26%) and cut time to first token 8%.',
        ],
      },
      {
        heading: 'Deployment',
        text: [
          'GKE with separate CPU and GPU node pools, a LoadBalancer and HPA autoscaling. One Docker image switches between Groq and vLLM through environment variables, and caching the embedding model cut retrieval p50 from 1.04 s to 9 ms.',
        ],
      },
    ],
  },

  activationlens: {
    stats: [
      { value: '0.796', label: 'AUROC of the 100-feature probe on an untouched holdout' },
      { value: '0.66%', label: 'live-monitor overhead, down from 4.12%' },
      { value: '0.77%', label: 'dead SAE features, down from 52–82%' },
      { value: '8,192', label: 'features in the sparse autoencoder' },
    ],
    sections: [
      {
        heading: 'What it asks',
        list: [
          'Does quantization degrade a model’s behavior and its interpretable features together?',
          'Can sparse autoencoder features power a live, low-overhead safety monitor?',
          'Does turning up one interpretable feature actually steer the model?',
        ],
      },
      {
        heading: 'Building the pipeline',
        text: [
          'I captured about 1.74M activations from GPT-2-small’s layer-6 residual stream with TransformerLens and trained a sparse autoencoder (768 → 8,192 features) from scratch. Early runs had 52 to 82% of features going permanently dead. Adding decoder weight normalization and periodic resampling brought that down to 0.77% while keeping reconstruction quality high. A FastAPI and Next.js dashboard lets you browse features and their top-activating examples.',
        ],
      },
      {
        heading: 'A live safety monitor',
        text: [
          'The best single harm-associated feature only reached 0.653 AUROC. A regularized probe over 100 features reached 0.796 AUROC and 0.801 AUPRC on a holdout it never saw. Converted into a per-token monitor during generation, it scored 0.758 AUROC with 91.6% recall.',
          'Running the full SAE alongside the model cost 4.12% throughput. A one-pass kernel that computes only the 100 features the probe needs cut that to 0.66%, removing about 84% of the overhead.',
        ],
      },
      {
        heading: 'Honest limits',
        list: [
          'Naive 8-bit and 4-bit rounding degraded behavior and features together; 16-bit was a clean negative control.',
          'The monitor’s 65% false-positive rate makes it a research prototype, not something to deploy.',
          'Steering along SAE decoder directions had no effect distinguishable from a matched random perturbation.',
        ],
      },
    ],
  },

  'rag-eval-sidekick': {
    stats: [
      { value: '3', label: 'metrics per answer: faithfulness, relevance, context precision' },
      { value: '0.6', label: 'pass threshold, with a diagnosis for every failure' },
    ],
    sections: [
      {
        heading: 'What it does',
        text: [
          'Built for OpenAI Build Week. RAG Eval Sidekick grades the outputs of any RAG pipeline without someone reading every answer. Give it (question, retrieved chunks, answer) triples and it scores each one for faithfulness, answer relevance and context precision, then explains the likely cause of a failure: irrelevant retrieval, an unsupported claim, or an off-topic answer.',
        ],
      },
      {
        heading: 'Features',
        list: [
          'Scoring and diagnosis with GPT-5.6 as the judge, using explicit rubrics.',
          'Auto-tuning: sweeps chunk size and top-k across a set of questions and highlights the best configuration.',
          'Run history in SQLite, so you can label runs and compare them for regressions.',
          'Streamlit UI and a FastAPI API, packaged with Docker Compose.',
        ],
      },
      {
        heading: 'The rubric bug',
        text: [
          'While reviewing the judge, I found the first faithfulness rubric was too lenient toward a confident fabricated statistic: it scored it like a harmless omission. I tightened the rubric so an unsupported, checkable claim can never score the same as a minor nuance.',
        ],
      },
    ],
  },

  'crypto-streaming-pipeline': {
    stats: [
      { value: '72 h', label: 'continuous collection run on EC2' },
      { value: '~468K', label: 'records across 9 coins' },
      { value: '88.9%', label: 'less data scanned by Athena with partition pruning' },
      { value: '69.8%', label: 'faster query execution' },
    ],
    sections: [
      {
        heading: 'What it is',
        text: [
          'An end-to-end streaming pipeline for crypto market data that covers the full data engineering stack: ingestion, stream processing, storage, orchestration, warehousing, dashboards and alerting.',
        ],
      },
      {
        heading: 'How it works',
        list: [
          'Ingestion: a Kafka producer pulls CoinGecko data for 9 coins every 10 seconds, keyed by coin so each coin stays in order.',
          'Processing: Spark Structured Streaming enforces a schema and routes bad records to a dead-letter folder instead of dropping them.',
          'Storage: Hive-partitioned Parquet in S3 (coin, date, hour), catalogued by a Glue Crawler and queryable in Athena.',
          'Orchestration: an Airflow DAG every 15 minutes runs the crawler, registers new partitions and health-checks the table.',
          'Warehouse: a Redshift Serverless star schema loaded through Redshift Spectrum, with QuickSight dashboards on top.',
          'Alerting: failed DAG tasks raise a CloudWatch alarm that emails through SNS.',
        ],
      },
      {
        heading: 'Results',
        text: [
          'The 72-hour run on an EC2 t3.medium landed about 468,000 records in 91,369 Parquet files (~445 MB) and 116,014 fact rows in Redshift. Filtering on the partition column let Athena skip 8 of 9 coin partitions: data scanned fell 88.9%, execution time 69.8% and query planning time 90.4%.',
        ],
      },
    ],
  },

  'url-shortener': {
    stats: [
      { value: '20 ms', label: 'redirects with Redis caching, down from 85 ms' },
      { value: '3,000+', label: 'requests per hour handled' },
      { value: '<50 ms', label: 'dashboard queries across 5K+ records' },
    ],
    sections: [
      {
        heading: 'What it is',
        text: [
          'A URL shortener with a click-analytics dashboard, split into microservices with Node.js, React, MongoDB and Docker. Adding a Redis cache in front of the redirect path cut redirect latency from 85 ms to 20 ms, and the service handles 3,000+ requests per hour at under 25 ms per redirect.',
        ],
      },
    ],
  },

  codestreak: {
    stats: [
      { value: '100+', label: 'active users' },
      { value: '<200 ms', label: 'response times' },
      { value: '90%', label: 'reminder email delivery reliability' },
    ],
    sections: [
      {
        heading: 'What it is',
        text: [
          'A gamified tracker that keeps coding streaks honest: it auto-verifies solved problems from Codeforces and HackerRank instead of trusting self-reports, and sends scheduled reminder emails with node-cron. Built full-stack with Node.js, React and MongoDB.',
        ],
      },
    ],
  },

  'youtube-etl': {
    stats: [
      { value: '50K+', label: 'trending video records processed' },
      { value: '99%+', label: 'daily run success' },
      { value: '80%', label: 'less manual data prep' },
    ],
    sections: [
      {
        heading: 'What it is',
        text: [
          'A serverless ETL pipeline over YouTube trending data. Glue crawlers and Lambda transforms clean the raw data into an S3 data lake that Athena can query, with QuickSight dashboards on top. It runs daily with 99%+ success and cut manual prep by 80%.',
        ],
      },
    ],
  },

  'invasive-plant-detection': {
    stats: [
      { value: '85.2%', label: 'test accuracy (0.887 F1)' },
      { value: '2.66×', label: 'faster CPU inference with ONNX Runtime' },
      { value: '27', label: 'Optuna tuning trials' },
    ],
    sections: [
      {
        heading: 'What it is',
        text: [
          'A classifier that tells whether an aerial image contains invasive plant species. Instead of feeding raw RGB images into a CNN, it first turns each image into a texture map with Sobel edge detection, then trains a 3-block CNN on that.',
        ],
      },
      {
        heading: 'Tuning and results',
        text: [
          'Optuna searched optimizer, learning rate and batch size over 27 trials, pruning weak trials early. Many Adam and RMSprop trials collapsed to predicting everything as invasive; SGD won consistently. The final model reached 85.2% test accuracy and 0.887 F1.',
          'Exporting to ONNX and running on ONNX Runtime cut CPU latency 2.66× (46.4 ms to 17.4 ms) and p95 latency 5.1×.',
        ],
      },
    ],
  },
};

export const experienceDetails: Record<string, Detail> = {
  saayam: {
    stats: [
      { value: '5', label: 'LLM-backed Lambda services fixed for launch traffic' },
      { value: '35', label: 'new tests shipped with the fix' },
    ],
    sections: [
      {
        heading: 'The role',
        text: [
          'I volunteer on the Generative AI team at Saayam For All, a non-profit that connects people who need help with volunteers. I build Python microservices for the GenAI and Data Analytics modules of its web and mobile platform, working across AWS Lambda, API Gateway, Cognito, CloudWatch, PostgreSQL/Aurora, EKS and Kafka (MSK).',
        ],
      },
      {
        heading: 'Launch-capacity fix',
        text: [
          'Under Groq rate limits, five LLM-backed services were either returning silent fake outputs or failing with 502s. I replaced that with a typed 503 "busy" response that carries a retry-after, so clients know to wait and try again. Auth errors and bad model outputs stay real failures instead of being hidden. The change shipped with 35 new tests.',
        ],
      },
    ],
  },
  'utd-ta': {
    stats: [
      { value: '100+', label: 'students mentored through code reviews' },
      { value: '3', label: 'courses with redesigned rubrics' },
      { value: '3', label: 'languages graded identically' },
    ],
    sections: [
      {
        heading: 'The role',
        text: [
          'Teaching assistant for Data Structures and Algorithms at UT Dallas from September 2025 to May 2026. I reviewed student code in Java, Python and C++ on trees, graphs and dynamic programming.',
        ],
      },
      {
        heading: 'What I built',
        text: [
          'Students could submit in any of three languages, which made grading inconsistent. I built shared automated test suites and CMake builds so every language was graded against the same cases, and redesigned the rubrics for 3 courses to standardize how OOP principles and time complexity were evaluated.',
        ],
      },
    ],
  },
  drdo: {
    stats: [
      { value: '<80 ms', label: 'per frame for LiDAR-camera fusion' },
      { value: '+25%', label: 'KITTI AP after fine-tuning on fused data' },
      { value: '35%', label: 'lower reprojection error from the new calibration' },
      { value: '40%', label: 'faster experiment turnaround' },
    ],
    sections: [
      {
        heading: 'The role',
        text: [
          'Machine learning intern at the Research and Development Establishment (Engineers), DRDO, in Pune, working on perception for an autonomous ground vehicle.',
        ],
      },
      {
        heading: 'Sensors and ROS',
        text: [
          'I built ROS publisher/subscriber nodes in C++ and Python for the vehicle’s 2D LiDAR, 3D LiDAR, GPS/IMU and monocular camera, feeding real-time data from all of them into the perception and navigation stack. A 2D LiDAR node also fed occupancy grid mapping for near-field obstacles.',
        ],
      },
      {
        heading: 'Fusion and calibration',
        text: [
          'I built an early-fusion pipeline that merges camera-derived points into the 3D LiDAR cloud and runs GLENet-VR in a ROS node at under 80 ms per frame. Calibration used to rely on physical markers; I replaced it with an ICP + OpenCV LiDAR-to-camera calibration module that cut reprojection error 35%.',
        ],
      },
      {
        heading: 'Data quality and results',
        text: [
          'Misaligned LiDAR-camera frames were causing duplicate and phantom detections. I added schema checks, row-count assertions and a drop-rate alarm before every run, keeping frame loss under 1%. I also automated preprocessing, training and evaluation, cutting experiment turnaround 40% across 15+ runs. Fine-tuning on the clean fused data raised KITTI AP 25%, halved validation loss and beat the vehicle’s LiDAR-only system by 15%.',
        ],
      },
    ],
  },
  capgemini: {
    stats: [
      { value: '86.09%', label: 'test accuracy on infant emotion detection' },
      { value: '~1 s → <200 ms', label: 'per-frame latency on a Raspberry Pi' },
      { value: '5,000+', label: 'images in the custom dataset' },
    ],
    sections: [
      {
        heading: 'The project',
        text: [
          'A smart baby cradle, built at MIT World Peace University in collaboration with Capgemini. A camera watches the baby, a model reads its emotional state in real time, and a Flutter app lets parents see what is happening and control the cradle’s features.',
        ],
      },
      {
        heading: 'What I built',
        list: [
          'A real-time computer vision pipeline for infant emotion detection, trained on a custom 5,000+ image dataset. A CNN + SVM hybrid reached 86.09% test accuracy.',
          'Cut Raspberry Pi inference from about 1 s to under 200 ms per frame by profiling each stage and running capture and inference in parallel over MQTT.',
          'Co-designed the system architecture and the model-to-API contract behind the Flutter app, which controls 10+ features in real time.',
        ],
      },
      {
        heading: 'Outcome',
        text: [
          'The work led to an Indian patent application for the IoT smart cradle system, an IEEE ICETSIS 2024 paper (Baby Sentry: A Smart Cradle), and an industry collaboration with Capgemini.',
        ],
      },
    ],
  },
};

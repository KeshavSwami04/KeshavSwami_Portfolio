// ============================================================
//  data.js — EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
// ============================================================

export const personal = {
  name: "Keshav Swami",
  nameShort: "KS",
  title: "Software Engineer",
  taglines: [
    "I solemnly swear that I am up to no good.",
    "Building scalable systems and elegant software",
    "Systems design · Full-stack dev · Problem solving",
    "Mischief Managed.",
  ],
  about: `I'm a third-year Electrical Engineering student at IIT Jodhpur who enjoys building software and figuring out how things work under the hood.

Most of my time goes into developing projects, learning new technologies, and strengthening my foundations in computer science. I'm particularly interested in full-stack development, AI, and systems, and I enjoy taking an idea from a rough concept to a working product.

What excites me most about software engineering is the constant learning. Whether it's building applications, solving algorithmic problems, or exploring a new framework, I like challenges that push me to think differently and improve as an engineer.

Outside of academics and coding, I mentor juniors, contribute to student communities, and enjoy working with people who are passionate about building meaningful things.`,
  email: "swamikeshav04@gmail.com",
  github: "https://github.com/KeshavSwami04",
  linkedin: "https://www.linkedin.com/in/keshav-swami-42593b319/",
  phone: "+91 93529 02531",
  resumeUrl: "https://drive.google.com/file/d/1w_RFA5A84IFXm7V_SI9PnGoHFxn758X8/view?usp=sharing",
  resumeLinks: [
    {
      label: "SDE",
      subtitle: "Software Engineering",
      url: "https://drive.google.com/file/d/1w_RFA5A84IFXm7V_SI9PnGoHFxn758X8/view?usp=sharing",
    },
    {
      label: "ML",
      subtitle: "Machine Learning",
      url: "https://drive.google.com/file/d/1cC9bMK8oDA35dAoo5Aq7Lk1pCM4SvhB8/view?usp=sharing",
    },
  ],
};

export const education = [
  {
    degree: "B.Tech, Electrical Engineering",
    institution: "Indian Institute of Technology Jodhpur",
    period: "Aug 2024 – Present",
    cgpa: "7.57 / 10",
    highlights: [
      "JEE Advanced 2024: AIR 5572 (General Category)",
      "CBSE Class XII: 95.6%",
      "Relevant Coursework: Data Structures & Algorithms, Pattern Recognition & Machine Learning, Digital Design, Signals & Systems, Probability, Statistics & Stochastic Processes, Introduction to Computer Science, Foundation of Quantum Information, Maths-I (Calculus), Maths-II (Linear Algebra)",
    ],
  },
];

export const stats = [
  { value: "11+",   label: "Projects Shipped" },
  { value: "7.57",  label: "CGPA / 10" },
  { value: "AIR 5572", label: "JEE Advanced" },
  { value: "95.6%", label: "Class XII" },
];

export const skills = [
  {
    category: "Languages",
    items: ["C", "C++", "Python", "JavaScript", "TypeScript", "SQL", "Verilog"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Next.js", "FastAPI", "Django REST Framework", "Django Channels", "Flask", "Celery", "Scikit-learn", "LightGBM", "River", "Pandas", "NumPy", "Matplotlib", "Streamlit", "Tailwind CSS", "NetworkX", "Sentence Transformers"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "SQLite", "Redis", "Neo4j", "Pinecone", "ChromaDB", "Supabase"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Docker", "Apache Kafka", "RabbitMQ", "Nginx", "Prometheus", "Grafana", "OpenTelemetry", "Google Gemini", "AWS EC2", "n8n", "Jupyter", "Postman", "Linux", "Gunicorn"],
  },
  {
    category: "Concepts",
    items: ["System Design", "Distributed Systems", "Operating Systems", "Computer Networks", "DBMS", "Object-Oriented Programming", "RESTful APIs", "Role-Based Access Control (RBAC)", "Retrieval-Augmented Generation", "Knowledge Graphs", "Online Machine Learning", "Causal Inference", "Uplift Modelling", "Time Series Forecasting", "Inventory Optimization", "Hardware Security"],
  },
];

export const projects = [
  {
    id: "01",
    featured: true,
    domain: "Streaming ML // Online Evaluation",
    name: "Vigilant",
    subtitle: "Real-Time Streaming Toxicity Detection",
    stack: ["Python", "Apache Kafka", "River", "Online Machine Learning", "Multi-label Classification", "Feature Hashing / TF-IDF", "Scikit-learn"],
    description: "A streaming multi-label toxicity classification system that consumes labeled text through Kafka and performs strict prequential (test-then-train) evaluation using online learning models.",
    highlights: [
      "Implemented Kafka-based data ingestion and streaming consumption with a strict five-stage prequential evaluation sequence.",
      "Built a multi-label architecture covering six toxicity categories, with three online learners per label and support for five embedding strategies.",
      "Evaluated the system on a dataset of 159,571 records using stratified train, validation and test partitions.",
      "Recorded 0.3589 Macro-F1 and 0.5201 Micro-F1 on the offline Hashing + Logistic Regression baseline, surfacing limitations in the online ensemble.",
    ],
    github: "https://github.com/KeshavSwami04/Vigilant",
    demo: null,
  },
  {
    id: "02",
    featured: true,
    domain: "AI Systems // RAG & Knowledge Graphs",
    name: "Orbis",
    subtitle: "AI-Powered Peer Mentorship & Knowledge Discovery",
    stack: ["Python", "Django REST Framework", "React", "PostgreSQL / SQLite (Dev)", "Neo4j", "Pinecone", "Google Gemini", "Celery", "Redis", "Docker", "Nginx"],
    description: "An AI-assisted peer mentorship platform that connects students with relevant senior mentors through domain-based discovery, query orchestration and trust-aware response synthesis.",
    highlights: [
      "Designed a multi-stage query orchestration pipeline combining provisional AI responses, mentor assignment and final response synthesis.",
      "Implemented graph-based mentor discovery via domain relationships and trust-weighted matching, alongside a five-factor trust score and semantic conflict detection.",
      "Built authenticated real-time updates, direct messaging and adaptive scheduling workflows.",
      "Tested standalone local development mode with controlled fallbacks; Gemini, Neo4j, Pinecone, Redis workers and Google OAuth require external configuration.",
    ],
    github: "https://github.com/KeshavSwami04/Orbis",
    demo: null,
  },
  {
    id: "03",
    featured: true,
    domain: "Backend // Distributed Systems",
    name: "CacheFlow",
    subtitle: "Scalable URL Shortener & Link Infrastructure",
    stack: ["FastAPI", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "React", "TypeScript", "Nginx", "Prometheus", "Grafana"],
    description: "A horizontally scalable URL shortener and link infrastructure demonstrating distributed backend architecture, cache-aside reads, asynchronous analytics and database replication.",
    highlights: [
      "Designed stateless FastAPI instances behind Nginx round-robin load balancing with PostgreSQL primary-replica streaming replication.",
      "Implemented Redis cache-aside redirects, atomic sliding-window rate limiting and Feistel-based short-code generation.",
      "Built asynchronous click analytics using RabbitMQ competing consumers, retries and dead-letter queues.",
      "Added observability through metrics, worker health and an architecture dashboard.",
    ],
    github: "https://github.com/KeshavSwami04/CacheFlow",
    demo: "http://13.49.57.61.nip.io:3000",
  },
  {
    id: "04",
    name: "Interview OS",
    subtitle: "AI Technical Mock Interview Platform",
    stack: ["Next.js", "Supabase", "OpenRouter", "Monaco Editor", "Tailwind CSS"],
    description: "An interactive, low-latency mock interview platform that dynamically generates customized coding and system design sessions in a Monaco editor workspace using candidate profiles, resumes, and target roles.",
    highlights: [
      "Architected a custom Monaco editor workspace with 4 specialized tracks (Live PR Critique, System Design, DSA Sandbox, Resume Grill) tailored dynamically to candidate profiles",
      "Built a custom Edge runtime stream reader decoupling real-time OpenRouter LLM streaming from Supabase DB logging, eliminating UI lockups and ensuring low latency",
      "Implemented strict scorecard evaluation (analyzing word count and submissions against rubrics) and background session filters that automatically purge stale transcripts",
    ],
    github: "https://github.com/KeshavSwami04/Interview-OS",
    demo: "https://interview-os-brown.vercel.app",
  },
  {
    id: "05",
    name: "FixPoint",
    subtitle: "Workflow-Based Maintenance Management Platform",
    stack: ["React", "Flask", "MySQL", "JWT", "Docker"],
    description: "Full-stack grievance management platform built solo, live on Vercel and Render. Features a complex complaint lifecycle with student resolution verification and background SLA breach auto-escalations.",
    highlights: [
      "Engineered full-stack platform: React/Vite/Tailwind frontend, Flask RESTful API (19 endpoints), and 8-table MySQL schema",
      "Modeled a 6-state complaint lifecycle with student-driven resolution verification and background auto-escalation service",
      "Secured with JWT + RBAC across 4 user roles and all endpoints documented in Postman",
    ],
    github: "https://github.com/KeshavSwami04/FixPoint",
    demo: "https://fixpoint-roan.vercel.app",
  },
  {
    id: "06",
    name: "Drishti",
    subtitle: "Repository Code Understanding System",
    stack: ["Python", "ChromaDB", "LLaMA 3.3 70B", "RAG", "Streamlit"],
    description: "AI-powered codebase Q&A system deployed on Streamlit Cloud that answers natural-language queries about codebases with source attribution using AST-based semantic chunking.",
    highlights: [
      "Answers natural-language queries with source attribution using AST-based semantic chunking into function/class units across 1,500+ lines in 7 modules",
      "Implemented 3-stage retrieval pipeline: ChromaDB vector search (all-MiniLM-L6-v2 embeddings) and CrossEncoder reranking (ms-marco-MiniLM)",
      "Grounded LLaMA 3.3 70B responses in retrieved context with static call graph analysis via NetworkX",
    ],
    github: "https://github.com/KeshavSwami04/Drishti",
    demo: "https://askdrishti.streamlit.app",
  },
  {
    id: "07",
    name: "Power Distribution Simulator",
    subtitle: "Interactive Grid Simulation",
    stack: ["C++", "Raylib", "Graph Algorithms"],
    description: "Interactive power grid simulator modeling a 3-tier hierarchical network of power plants, substations, and consumer nodes with real-time visualization and load routing optimization.",
    highlights: [
      "Co-developed C++ power grid simulator with 9,000+ consumers, 100+ substations, and 10,000+ edges in a 3-tier hierarchy sustaining ~60 FPS via Raylib",
      "Optimised load distribution via a modified Dijkstra widest-path algorithm (O((V + E) log V)) that reroutes edges at >=75% utilisation",
      "Reroutes load to below 70% with proportional throttling as fallback when no sufficient path exists",
    ],
    github: "https://github.com/parv2031/PowerDistributionSimulator",
    demo: null,
  },
  {
    id: "08",
    name: "Treasure Hunt — IITJ Edition",
    subtitle: "Campus-Based 2D Adventure Game",
    stack: ["C", "C++", "Raylib", "RayMob"],
    description: "A campus-based 2D treasure hunt adventure game built with the RayMob framework on top of Raylib. Players explore an interactive IIT Jodhpur campus map, solve clue-based puzzles, collect rewards, and progress through multiple levels.",
    highlights: [
      "Interactive campus map with 10+ real IITJ locations and dynamic clue generation with reward/penalty mechanics",
      "Mobile joystick controls, pinch zoom, camera pan + save/load progress",
      "Compiled to Android APK via RayMob framework",
    ],
    github: "https://github.com/KeshavSwami04/Treasure_Hunt_IITJ_Edition",
    demo: null,
  },
  {
    id: "09",
    name: "Chess (C + GTK3)",
    subtitle: "Desktop Chess Engine",
    stack: ["C", "GTK3"],
    description: "A fully functional chess game built from scratch in C with a GTK3 graphical interface. Implements all standard chess rules including castling, en passant, and pawn promotion.",
    highlights: [
      "Full chess ruleset in C: castling, en passant, pawn promotion",
      "GTK3 GUI with legal move highlighting and board rendering",
      "Move validation engine with board state tracking",
    ],
    github: "https://github.com/KeshavSwami04/chess-c-gtk3",
    demo: null,
  },
  {
    id: "10",
    domain: "Causal Inference // Marketing Analytics",
    name: "Email Uplift",
    subtitle: "Causal Uplift Modelling on the Hillstrom Experiment",
    stack: ["Python", "Scikit-learn", "Pandas", "SQLite", "Causal Inference", "Uplift Modelling"],
    description: "A causal uplift modelling study on the 64,000-customer Hillstrom randomized email experiment, comparing S-, T-, and X-Learners to estimate Conditional Average Treatment Effects (CATE) and guide budget-constrained campaign targeting.",
    highlights: [
      "Audited 64,000 customer records in SQLite and ran Bonferroni-adjusted two-proportion z-tests confirming visit lift for Mens (+7.66 pp) and Womens (+4.52 pp) email arms vs. No E-Mail.",
      "Prevented leakage using a 70/30 stratified 3-arm split prior to arm selection, pipeline-scoped preprocessing, and 5-fold CV hyperparameter tuning on training folds only.",
      "Benchmarked S-, T-, and X-Learners (Logistic Regression, Ridge, Random Forest) with Qini curves, AUUC excess, 200 random rankings, and 1,000-resample test bootstrap CIs.",
      "Showed Mens E-Mail suits broad sending (+7.650 pp lift; T-Learner LR Qini 33.7591), while Womens E-Mail exhibits stronger targeting heterogeneity (X-Learner Qini 51.1118; T-Learner RF top-30% uplift 7.567 pp vs. 4.511 pp overall).",
    ],
    github: "https://github.com/KeshavSwami04/Email-Uplift",
    demo: null,
  },
  {
    id: "11",
    domain: "Time Series // Operations Research",
    name: "Inventory Predictor (DemandLens)",
    subtitle: "Retail Demand Forecasting & Inventory Planning",
    stack: ["Python", "LightGBM", "Scikit-learn", "Pandas", "PyArrow", "Newsvendor Optimization"],
    description: "A retail demand forecasting and periodic-review inventory planning pipeline across 1,500 stratified Walmart M5 series, connecting leakage-free rolling-origin forecasting and uncertainty calibration with cost-aware replenishment decisions.",
    highlights: [
      "Compared Seasonal Naive, Moving Average, Croston, Croston SBA, and global LightGBM (L2 & Tweedie) with causal lag/rolling features across 3 leakage-free 28-day rolling-origin folds.",
      "On combined 3-fold results, Moving Average led unweighted WAPE (0.7994) and RMSSE (0.6974), while LightGBM L2 led RMSE (1.8162) and Sampled Dollar-Weighted RMSSE (0.7971 vs. 0.8013 for Tweedie; distinct from official M5 WRMSSE).",
      "Calibrated empirical asymmetric prediction intervals on prior folds and ran cluster-bootstrapped, Holm-adjusted significance tests across 1,188 item clusters.",
      "Simulated a lead-time-aware periodic-review (R, S) policy using OOS horizon errors; under baseline simulation assumptions (L=7, R=7), Newsvendor optimization lowered total simulated cost vs. fixed 95% empirical buffering ($21,758 vs. $23,505 for L2).",
    ],
    github: "https://github.com/KeshavSwami04/DemandLens-Retail-Demand-Forecasting-Inventory-Planning",
    demo: null,
  },
];

export const research = [
  {
    title: "Verilog Fault Injection & Auto-Hardening Workflow",
    domain: "Agentic Automation // Hardware Security",
    period: "Jan 2026 – Apr 2026",
    supervisor: "Prof. Arpit Khandelwal",
    institution: "IIT Jodhpur",
    description: "Designed a 28-node agentic workflow for automated hardware fault injection, vulnerability classification, AI-assisted RTL hardening and validation.",
    highlights: [
      "Automated single-bit fault injection across four trials per campaign and classified outcomes by severity.",
      "Used Gemini to generate testbenches, analyze simulation results and produce TMR-hardened Verilog with majority-voter logic.",
      "Implemented automated validation and up to four hardening retries when validation fails.",
      "Generated structured security disclosure reports and completed the workflow in approximately 2–5 minutes.",
    ],
    tags: ["n8n", "Verilog", "Gemini 2.5 Flash", "JDoodle API", "Hardware Security", "Triple Modular Redundancy (TMR)"],
    github: "https://github.com/KeshavSwami04/Fault-Injection-Security-Framework",
  },
];

export const experience = [
  {
    role: "Festival Coordinator",
    org: "IGNUS — Annual Socio-Cultural Festival, IIT Jodhpur",
    period: "Current",
    website: "https://ignus.iitj.ac.in/",
    description:
      "Festival Coordinator across multiple verticals for IIT Jodhpur's flagship inter-college socio-cultural festival. Working with 5 third-year heads per vertical overseeing 15 assistant heads and 40 volunteers, driving cross-functional alignment, delegation, stakeholder communication, timeline accountability, and bottleneck resolution under live operational pressure.",
  },
  {
    role: "Student Guide",
    org: "IIT Jodhpur",
    period: "Jul 2025 – May 2026",
    description: "Selected among 50 Student Guides from 360+ applicants; mentored 14 incoming students and supported 50+ freshmen through academic onboarding and campus life.",
  },
  {
    role: "Assistant Head, Logistics",
    org: "TEDx IIT Jodhpur",
    period: "Feb 2026 – Mar 2026",
    description: "Coordinated end-to-end logistics for TEDx IIT Jodhpur with 12 invited speakers; managed speaker coordination and ensured on-schedule execution across all sessions.",
  },
  {
    role: "Assistant Head, Public Relations",
    org: "Prometeo · IIT Jodhpur",
    period: "Sep 2025 – Jan 2026",
    description: "Led 12 volunteers on outreach driving 1500+ registrations and 600+ accommodation bookings; generated over Rs. 10 lakh in combined revenue.",
  },
];

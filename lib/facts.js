// Only reviewed public copy can be returned to visitors.
export const facts = {
  redirect:
    "I can help with Pranjal’s projects, skills, or experience. Would you like to explore IntentBench?",
  unknown:
    "That detail isn’t in Pranjal’s public profile. Please contact him by email or LinkedIn.",
  profile:
    "Pranjal Srivastava is an AI and full-stack engineer based in Lucknow, India. He’s open to India-based positions and international remote roles that allow working from India.",
  contact:
    "Email: pranjal6004@gmail.com\nLinkedIn: https://www.linkedin.com/in/pranjal-srivastava07",
  revive:
    "Pranjal no longer works at Revive Software Systems Inc. He was a Software Engineer there from February 2025 to October 2026. He worked on NINO360, a generative AI platform, using Python, AWS (EC2, S3 and Lambda), Jenkins, Ansible, Docker and Kubernetes.",
  flagship:
    "For examples of Pranjal’s AI engineering, start with IntentBench for code verification, Private Doc Chat for on-device retrieval, and Hallucination Guard for checking claims against local evidence.",
  intentbench:
    "IntentBench — Evidence-Backed AI Code Verification evaluates whether code satisfies software requirements, even when tests pass. Its public demo is a read-only REPLAY of saved evidence and AI reviewer trajectories. It runs no live AI verification.",
  verification:
    "IntentBench breaks a specification into individual requirements, defines what would prove each one, and connects those proof obligations to collected evidence. The verifier checks proposed blockers against the requirements before issuing an inspectable verdict. A verdict is a judgment, not a guarantee.",
  holdout:
    "A1.1 did not improve final accuracy. V0 and A1.1 each scored 8/12 on the same 12 holdout implementations. A1.1 took about 62.5 minutes versus 12.1 minutes for V0. This small comparison does not establish general superiority.",
  links:
    "Read-only REPLAY: https://pranjalmax.github.io/IntentBench/\nRepository: https://github.com/pranjalmax/IntentBench",
  max: "MAX is Pranjal’s portfolio assistant. It helps visitors explore his projects, skills and experience. The React and Tailwind interface connects to a Vercel API that uses Groq to select answers from reviewed public information. MAX was Pranjal’s childhood gaming alias.",
  earlierRoles:
    "- Metahorizon — Software Developer (Feb 2024 – Feb 2025): React, Spring Boot, Microservices migration, Redux, Performance optimization.\n- Tinker Tech Logix — Software Developer (Nov 2022 – Dec 2023): Spring Boot/Swagger APIs, ERP modules, Workflow stabilization.\n- ECS — Intern (May 2019 – Aug 2019): Cloud infra support, backups, monitoring, data migration.",
  education:
    "- M.S., Computer Science — Texas A&M University–Corpus Christi\n- B.Tech., Computer Science — SRM Institute of Science & Technology",
  skills:
    "- APIs/Web: Java, Spring Boot, .NET/C#, REST, Swagger/OpenAPI; Postman/Insomnia\n- ServiceNow: App Engine, Portal, Record Producers, Client Scripts, UI Policies, Business Rules, Flow Designer, Notifications, ACLs/RBAC\n- Data/SQL: SQL Server/Postgres, indexing & performance, SSRS/Power BI\n- AI/ML: Python, embeddings/RAG basics, WebGPU/WebLLM, Transformers.js, retrieval, evaluation metrics\n- DevOps: Git/GitHub, GitHub Actions/Jenkins, Docker, basic AWS/Azure",
  foundations:
    "- Dog Adoption Portal — custom tables, Service Portal mapping, validations, notifications.\n- Helpdesk Ticketing — Tickets/Departments/Technicians tables; portal intake; Business Rules/Flow Designer auto-assignment; notifications; simple dashboards.\n- Academic/ML work: ECG Heart Failure detection (CNN), DDoS on SDN (Mininet/RYU), DB optimizations via DS&A, Fake-News detection, Weather forecasting (RNN/CNN).",
  certifications:
    "- Programming in Python for Everyone (Coursera)\n- Learn C++ Programming — Beginner to Advance — Deep Dive in C++\n- Complete ServiceNow Developer Course (Udemy)\n- micro1 — Certified Software Engineer (AI Interview), Sep 2025\n- ChatGPT Prompt Engineering for Developers\n- Building Real-Time Video AI Applications (Nvidia)",
  interests:
    '- Football (Soccer): Huge Real Madrid fan since age 9 (jerseys, flags, late-night Champions League).\n- Hobbies: Movies (theater experience > laptop), Counter-Strike, FIFA.\n- Music: Bollywood, Indie Indian/Pakistani (Hindi/Urdu), The Weeknd. "Good music and good conversations."',
  playground:
    '- System Console: Simulates live backend logs (RAG pipelines, CI/CD, Training).\n- Token Logic: Real-time token counter & cost estimator comparing GPT-4o vs Claude 3.5 Sonnet.\n- System Health: Interactive chaos sliders ("Temperature" adds text glitches, "Latency" adds network lag).\n- Vector Search: Visual RAG simulator that "scans" for semantic matches (e.g., "job" -> "Experience" node).',
  csv: "Local CSV Analyst — Offline Browser-Based Data Explorer (React + DuckDB-wasm)\n• Browser-only app that turns any CSV into a mini analytics workspace without a server.\n• Infers schema, suggests smart questions (Top N, trends), runs SQL locally via DuckDB-wasm.\n• Renders interactive charts (Chart.js) and generates analyst-style narrative summaries.\n• Tech: React, Vite, Tailwind/shadcn, Framer Motion, DuckDB-wasm, Zustand.\n• Key Skill: Building full data products solo (UX to local SQL engine) with privacy-first architecture.",
  lumina:
    "Lumina — Agentic Web Assistant (Chrome Extension + Gemini AI)\n• AI-powered extension for data extraction, page chat, and automation using natural language.\n• Features: AI Data Scraper (extracts structured JSON), Chat with Page (Q&A), AI Summarize, and Smart Actions (extract tables/prices).\n• Tech: React 18, TypeScript, Manifest V3, Google Gemini API, Framer Motion.\n• Architecture: Message-based communication between popup, content scripts, and background worker.",
  ops: 'Ops Copilot — Autonomous AI Agent for IT Support (Agentic AI)\n• Autonomous agent that acts as a Level 1 SRE: triages tickets, checks logs, and triggers remediation.\n• Workflow: Ingests tickets -> Reasons (Gemini 2.0) -> Plans -> Executes Tools (httpCheck, logTail) -> Resolves.\n• Tech: React/Vite dashboard, Node.js/Express API, SQLite, Docker, n8n automation.\n• Features: RAG with Transformers.js for knowledge base search; real-time "Hacker Terminal" logs.',
  vanessa:
    "Vanessa — Voice AI Acquisitions Agent (Vapi + Node/Express, browser dialer)\n• Detects seller intent in under ~90s; captures price/timing/condition; polite branches (No/CallLater/DNC); ≤180s cap.\n• Webhook → /dashboard with real-time badges (Qualified/Not Qualified); deterministic qualification rule.",
  privateDoc:
    "Private Doc Chat — On-Device RAG (Browser-Only)\n• 100% local: pdf.js extraction; sliding-window chunking; MiniLM embeddings via Transformers.js.\n• WebLLM on WebGPU for generation; IndexedDB storage; zero servers/API keys.",
  guard:
    "Hallucination Guard — Client-Side LLM Hallucination Checker\n• Verifies claims against local evidence (PDFs/text); highlights supported/uncertain claims.\n• Evidence scoring (lexical overlap + date/number checks); privacy-first.",
};

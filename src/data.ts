export const EMAIL = 'chinmaysharma1831@gmail.com'
export const PHONE = '+12403221696'
export const PHONE_LABEL = '+1 240-322-1696'
export const GITHUB = 'https://github.com/chinmay-sh'
export const LINKEDIN = 'https://linkedin.com/in/chinmay001'
export const resumeHref = (track = '') =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`${track}Resume Request - Chinmay Sharma`)}`

export const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'voice-ai', label: 'Voice AI' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'connect', label: 'Connect' },
]

export const stats = [
  { title: 'Experience', to: 3, suffix: '+ yrs', label: 'Production engineering across CI/CD, Kubernetes and cloud' },
  { title: 'Shipped', to: 7, suffix: '', label: 'Shipped systems: RAG, agent CLIs, voice, MCP, OCR, GitOps' },
  { title: 'Hardened', to: 50, suffix: '+', label: 'Enterprise servers hardened and patched' },
  { title: 'Latency', to: 500, prefix: '<', suffix: 'ms', label: 'Voice agent roundtrip on live SIP telephony' },
]

export type Category = 'ai' | 'voice' | 'infra' | 'devops'
export const filters: { value: 'all' | Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'ai', label: 'AI & RAG' },
  { value: 'voice', label: 'Voice AI' },
  { value: 'infra', label: 'Infra & Go' },
  { value: 'devops', label: 'DevOps & Cloud' },
]

export const projects: {
  title: string
  badge: string
  stack: string
  desc: string
  bullets: string[]
  tags: string[]
  cats: Category[]
  featured?: boolean
}[] = [
  {
    title: 'flareRAG',
    badge: 'Serverless RAG',
    stack: 'TypeScript · Cloudflare Workers · Pinecone · Voyage AI · R2',
    desc: 'RAG search engine that turns document collections into a private MCP server on Cloudflare Workers, at zero server cost.',
    bullets: [
      'Two-stage retrieval: Voyage AI embeddings into Pinecone, then dedup and reranking for precision.',
      'Multi-corpus: one codebase serves many collections with per-corpus config and server instances.',
      'Heading-aware chunking, resumable ingestion, Bearer auth and full-document retrieval from R2.',
    ],
    tags: ['Cloudflare Workers', 'TypeScript', 'Pinecone', 'Voyage AI', 'R2', 'MCP'],
    cats: ['ai', 'infra'],
    featured: true,
  },
  {
    title: 'Kash',
    badge: 'Go CLI · Single binary',
    stack: 'Go · Docker · Hybrid GraphRAG · MCP · A2A',
    desc: 'Open-source Go CLI that turns PDFs, Markdown and text into a deployable agent shipped as one small Docker image.',
    bullets: [
      'No Python or external vector DB: parsing and hybrid vector + graph retrieval in one Go binary.',
      'Three interfaces: OpenAI-compatible REST, an MCP server and Agent-to-Agent JSON-RPC.',
      'Built with AI-assisted tooling (Claude Code, OpenCode) and careful memory management in Go.',
    ],
    tags: ['Go', 'Docker', 'GraphRAG', 'MCP', 'A2A', 'OpenAI API'],
    cats: ['ai', 'infra'],
    featured: true,
  },
  {
    title: 'Voice AI Agents',
    badge: 'Live telephony',
    stack: 'LiveKit · Vapi · SIP (Zadarma) · WebRTC',
    desc: 'Production voice agents on a live US number over a custom SIP trunk, holding low-latency real-time conversations.',
    bullets: [
      `Call the live test agent at ${PHONE_LABEL}, hosted on LiveKit.`,
      'Conversation flows and prompting tuned to drop robotic cadence and handle interruptions.',
      'Multi-turn state, latency work, hallucination checks, English / Hindi / Hinglish evaluation.',
    ],
    tags: ['LiveKit', 'Vapi', 'SIP Trunking', 'WebRTC', 'Prompting'],
    cats: ['voice', 'ai'],
  },
  {
    title: 'MCP Servers & Edge Gateways',
    badge: 'Edge gateway',
    stack: 'FastMCP · Python · MongoDB Vector · Cloudflare · Heroku · Koyeb',
    desc: 'MCP servers and routing gateways that put many AI tools and vector stores behind a single endpoint.',
    bullets: [
      'Pyjhora MCP and IndiaHikes MCP (FastMCP with a MongoDB vector store).',
      'Cloudflare Workers gateways for auth, rate limiting and routing across MCP hosts.',
      'Deployed across Koyeb, Heroku, Prefect Horizon and Cloudflare.',
    ],
    tags: ['FastMCP', 'Python', 'MongoDB Vector', 'Cloudflare Workers', 'Koyeb'],
    cats: ['ai', 'infra'],
  },
  {
    title: 'Agentic Book OCR',
    badge: 'Agentic OCR',
    stack: 'Python · LangGraph · Mistral OCR · Sarvam OCR',
    desc: 'Multi-stage pipeline chaining vision models to extract, clean and structure complex scanned books.',
    bullets: [
      'LangGraph graph combining Mistral OCR and Sarvam OCR across layout and extraction.',
      'Handles multi-column type, footnotes, archaic scripts and tables with automated QA.',
      'Schema-normalized output with hallucination filters, exported to Markdown and vector stores.',
    ],
    tags: ['Python', 'LangGraph', 'Mistral OCR', 'Sarvam OCR'],
    cats: ['ai'],
  },
  {
    title: 'Kubernetes GitOps Test Grid',
    badge: 'Kubernetes · GitOps',
    stack: 'Kubernetes · Helm · Jenkins · ArgoCD · Vue.js · Selenium Grid',
    desc: 'Containerized UI and end-to-end test grid on Kubernetes at ZEMA Global Data, driven by GitOps pipelines.',
    bullets: [
      'Selenium Grid, Vue.js and Python microservices packaged as Helm charts.',
      'Jenkins + ArgoCD pipelines validate releases automatically and cut manual QA.',
      'Python and PowerShell automation for Java/Tomcat patching across Windows and Linux.',
    ],
    tags: ['Kubernetes', 'Helm', 'ArgoCD', 'Jenkins', 'Selenium Grid'],
    cats: ['devops', 'infra'],
  },
  {
    title: 'satTrack',
    badge: 'Orbital telemetry',
    stack: 'React · Python · Flask · Skyfield · CelesTrak',
    desc: 'Real-time satellite tracker and API that parses NASA TLE data to compute ground tracks and passes.',
    bullets: [
      'Orbital mechanics with Python Skyfield and CelesTrak ephemeris data.',
      'Flask REST API with in-memory caching and trajectory interpolation.',
      'React frontend showing satellite footprints and upcoming visible passes.',
    ],
    tags: ['Python', 'Skyfield', 'Flask', 'React', 'NASA TLE'],
    cats: ['infra', 'devops'],
  },
]

export const pipeline = [
  'Caller dials the PSTN → Zadarma SIP trunk',
  'WebRTC audio bridge (LiveKit / Vapi)',
  'Deepgram STT → LLM reasoning with guardrails',
  'Cartesia / ElevenLabs TTS streamed back to the caller',
]

export const experience = [
  {
    role: 'Systems Analyst III',
    company: 'ZEMA Global Data Corporation',
    place: 'Richmond, BC, Canada',
    period: 'Sep 2021 — Sep 2023',
    bullets: [
      'Built an automated UI and end-to-end test system (Vue.js, Python, Selenium Grid) as containerized microservices on Kubernetes with Helm.',
      'Set up GitOps CI/CD with Jenkins and ArgoCD, cutting manual QA regression cycles and speeding up releases.',
      'Automated Java and Apache Tomcat upgrades across Windows server fleets with Python and PowerShell.',
      'Wrote Bash deployment automation for Linux apps and standard runbooks for operations.',
      'Led security patching and hardening across 50+ enterprise servers in recurring compliance cycles.',
      'Traced production incidents with the ELK stack and APM dashboards, working with partners within SLAs.',
      'Configured SAML and OAuth2 SSO for institutional clients and mentored junior engineers.',
    ],
    tags: ['Kubernetes', 'Helm', 'Jenkins', 'ArgoCD', 'Python', 'PowerShell', 'ELK', 'SAML / OAuth2'],
  },
  {
    role: 'Network & IT Administrator',
    company: 'Secure Defence Corporation',
    place: 'Richmond, BC, Canada',
    period: 'Jan 2021 — Sep 2021',
    bullets: [
      'Designed a multi-WAN failover network on PfSense for continuous remote camera monitoring.',
      'Provisioned and hardened 20+ bare-metal servers and workstations: OS installs, VLANs, automated backups.',
      'Ran secure remote access with Tailscale, ZeroTier and IPSec VPNs for distributed surveillance feeds.',
    ],
    tags: ['PfSense', 'Multi-WAN', 'VLANs', 'Tailscale', 'Hardening'],
  },
]

export const skills = [
  { title: 'LLMs & Agents', items: ['LangChain', 'LangGraph', 'LlamaIndex', 'MCP', 'Two-stage RAG', 'GraphRAG', 'Reranking', 'Prompt engineering', 'OpenAI-compatible APIs', 'Anthropic Claude', 'Pinecone', 'MongoDB Vector', 'Voyage AI'] },
  { title: 'Voice AI & Telephony', items: ['LiveKit', 'Vapi', 'SIP trunking', 'WebRTC', 'Conversation flows', 'Latency tuning', 'Interruption handling', 'Agent red-teaming', 'Deepgram STT', 'Cartesia / ElevenLabs'] },
  { title: 'Cloud & Edge', items: ['Cloudflare Workers', 'Cloudflare R2', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'Helm', 'Heroku', 'Koyeb', 'Prefect Horizon'] },
  { title: 'Languages & Backends', items: ['Python', 'Go', 'TypeScript', 'JavaScript', 'FastAPI', 'Flask', 'Node.js', 'REST', 'PostgreSQL', 'MySQL'] },
  { title: 'CI/CD & Automation', items: ['Jenkins', 'ArgoCD', 'GitOps', 'Bash', 'PowerShell', 'Selenium Grid', 'Claude Code', 'OpenCode', 'PDQ Deploy'] },
  { title: 'Observability & Networking', items: ['Prometheus', 'Grafana', 'ELK stack', 'APM', 'PfSense', 'SAML / OAuth2', 'Tailscale', 'ZeroTier'] },
]


export const education = [
  {
    degree: 'MTech, Software Systems',
    school: 'BITS Pilani',
    period: '2024 — Nov 2026',
    note: 'Coursework in AI, machine learning and advanced cloud architecture.',
  },
  {
    degree: 'Bachelor of Computer Information Systems',
    school: 'University of the Fraser Valley, BC',
    period: '2017 — 2021',
    note: 'Distributed systems, operating systems, networks and software engineering.',
  },
]

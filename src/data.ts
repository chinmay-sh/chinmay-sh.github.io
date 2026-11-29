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
  { title: 'Shipped', to: 10, suffix: '', label: 'Shipped systems: RAG, agents, voice, MCP, model research, GitOps' },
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
  links?: { label: string; href: string }[]
  featured?: boolean
}[] = [
  {
    title: 'flareRAG',
    badge: 'Serverless RAG',
    stack: 'TypeScript · Cloudflare Workers · Pinecone · Voyage AI · R2',
    desc: 'Turns any folder of documents into a private search engine for MCP clients, running on Cloudflare Workers at zero server cost.',
    bullets: [
      'Two-stage retrieval: Voyage AI embeddings into Pinecone, then dedup and reranking for precision.',
      'Multi-corpus: one codebase serves many collections with per-corpus config and server instances.',
      'Heading-aware chunking, resumable ingestion, Bearer auth and full-document retrieval from R2.',
    ],
    tags: ['Cloudflare Workers', 'TypeScript', 'Pinecone', 'Voyage AI', 'R2', 'MCP'],
    cats: ['ai', 'infra'],
    links: [{ label: 'GitHub', href: `${GITHUB}/flareRAG` }],
    featured: true,
  },
  {
    title: 'Kash',
    badge: 'Go CLI · Single binary',
    stack: 'Go · Docker · Hybrid GraphRAG · MCP · A2A',
    desc: 'Go CLI that turns PDFs, Markdown and text into a deployable agent shipped as one small Docker image.',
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
    title: 'Voice Resume Agent',
    badge: 'Live telephony',
    stack: 'Python · LiveKit Agents · Gemini Live · SIP',
    desc: `A phone agent that answers questions about my background, live on ${PHONE_LABEL}.`,
    bullets: [
      'Realtime speech-to-speech on Gemini Live, with interruption handling and ai-coustics audio enhancement.',
      'A gatekeeper agent detects English, Hindi or Hinglish, then hands the call to a specialist agent; the language carries over.',
      'Guardrails: never gives out contact details or agrees to terms on my behalf, and takes messages instead.',
    ],
    tags: ['LiveKit', 'Gemini Live', 'SIP', 'Multi-agent', 'Python'],
    cats: ['voice', 'ai'],
    links: [{ label: 'GitHub', href: `${GITHUB}/livekit-voice-agent` }],
  },
  {
    title: 'Frostbite-30M',
    badge: 'Model research',
    stack: 'Python · PyTorch · CfC liquid networks · REINFORCE · DQN',
    desc: 'A 29.4M-parameter edge model mixing self-attention with CfC liquid dynamics and a learned router that chooses Route, Skip or Halt per token.',
    bullets: [
      'After REINFORCE training, compute tracks difficulty: halt depth rises 2.36 → 4.98 from static to chaotic telemetry.',
      'On LunarLander, only the learned mixture flies (−116 return); forced skip-all or route-all crash (−603, −678).',
      'Trains on a single RTX 3060 in under 5 GiB of VRAM.',
    ],
    tags: ['PyTorch', 'CfC', 'Adaptive compute', 'RL', 'Gymnasium'],
    cats: ['ai'],
    links: [{ label: 'GitHub', href: `${GITHUB}/frostbite-30m` }],
  },
  {
    title: 'opencode-bridge-mcp',
    badge: 'Agent tooling',
    stack: 'TypeScript · Node · MCP · OpenCode',
    desc: 'An MCP server that lets Claude Code delegate coding tasks to OpenCode and read the actual answer back, not just a status.',
    bullets: [
      'Pure HTTP and SSE to the OpenCode service, so the Windows shell and argv-length bugs of CLI wrappers cannot happen.',
      'opencode_wait returns the final assistant text, cost and tokens.',
      'Restart-safe: state rebuilds from the service, behind six small, well-documented tools.',
    ],
    tags: ['TypeScript', 'MCP', 'Claude Code', 'OpenCode', 'SSE'],
    cats: ['ai', 'infra'],
    links: [{ label: 'GitHub', href: `${GITHUB}/opencode-bridge-mcp` }],
  },
  {
    title: 'MCP Servers & Edge Gateways',
    badge: 'Edge gateway',
    stack: 'FastMCP · Python · MongoDB Vector · Cloudflare · Docker',
    desc: 'MCP servers and routing gateways that put many AI tools and vector stores behind a single endpoint.',
    bullets: [
      'PyJHora MCP: 26 typed Vedic-astrology tools on FastMCP, Dockerized behind Caddy TLS.',
      'IndiaHikes MCP on FastMCP with a MongoDB vector store, plus Cloudflare Workers gateways for auth, rate limits and routing.',
      'Deployed across Koyeb, Heroku, Prefect Horizon and Cloudflare.',
    ],
    tags: ['FastMCP', 'Python', 'MongoDB Vector', 'Cloudflare Workers', 'Docker'],
    cats: ['ai', 'infra', 'devops'],
    links: [{ label: 'PyJHora MCP', href: `${GITHUB}/pyjhora-mcp` }],
  },
  {
    title: 'Fine-Tuning Showdown',
    badge: 'LLM benchmark',
    stack: 'Python · Transformers · PEFT · Unsloth · Qwen2-0.5B',
    desc: 'A controlled benchmark of Full FT, LoRA, QLoRA and Prefix-Tuning on Qwen2-0.5B: same data, seed and recipe, only the method changes.',
    bullets: [
      'LoRA reaches 94% of full fine-tuning’s ROUGE-1 while training 1.75% of the weights, 34% faster with 43% less GPU memory.',
      'QLoRA lands within about 0.01 of LoRA on every overlap metric despite 4-bit weights.',
      'Scored on 13 automatic metrics across 954 test prompts.',
    ],
    tags: ['LoRA', 'QLoRA', 'PEFT', 'Unsloth', 'Qwen2'],
    cats: ['ai'],
    links: [{ label: 'GitHub', href: `${GITHUB}/finetuning-showdown` }],
  },
  {
    title: 'Maya TTS on Modal',
    badge: 'GPU serving',
    stack: 'Python · Modal · MCP · Maya2 Native',
    desc: 'Serves the Maya2 Native speech model as a remote MCP tool on Modal, with a public HTTPS URL and bearer auth.',
    bullets: [
      'L4 GPU with A10 fallback; scales to zero after 3 idle minutes and caps at one container to stay inside $30 a month.',
      'Measured: about 4 s for a warm 6.6 s line, and four parallel lines in about 4 s.',
      'Documents a real client limit: Python MCP SDKs reject replies over 1 MiB (about 16 s of audio).',
    ],
    tags: ['Modal', 'MCP', 'TTS', 'GPU', 'Python'],
    cats: ['voice', 'ai', 'infra'],
    links: [{ label: 'GitHub', href: `${GITHUB}/maya-tts-modal` }],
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

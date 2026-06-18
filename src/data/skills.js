/**
 * NIVA PORTFOLIO — Skills Data
 * Used by Skills section constellation layout.
 */

export const SKILL_CATEGORIES = {
  AI_ML:    'ai-ml',
  FRONTEND: 'frontend',
  BACKEND:  'backend',
  TOOLS:    'tools',
}

export const skills = [
  // ── AI/ML Core ──
  {
    id: 'python',
    label: 'Python',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '🐍',
    description: 'Primary language for all ML, scripting, and backend work.',
    level: 5,
    color: '#FFB7C5',
  },
  {
    id: 'pytorch',
    label: 'PyTorch',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '🔥',
    description: 'Deep learning framework used for RoBERTa fine-tuning and custom models.',
    level: 4,
    color: '#FFB7C5',
  },
  {
    id: 'langchain',
    label: 'LangChain',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '⛓️',
    description: 'Orchestration framework for building RAG pipelines and LLM apps.',
    level: 5,
    color: '#FFB7C5',
  },
  {
    id: 'langgraph',
    label: 'LangGraph',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '🕸️',
    description: 'Multi-agent state machine orchestration for EduPilot\'s agent workflows.',
    level: 4,
    color: '#FFB7C5',
  },
  {
    id: 'crewai',
    label: 'CrewAI',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '🤖',
    description: 'Multi-agent coordination for autonomous research pipelines.',
    level: 4,
    color: '#FFB7C5',
  },
  {
    id: 'rag',
    label: 'RAG',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '📚',
    description: 'Retrieval-Augmented Generation — core architecture of StudyAI.',
    level: 5,
    color: '#FFB7C5',
  },
  {
    id: 'gemini',
    label: 'Gemini API',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '✨',
    description: 'Google Gemini 2.5 Flash for StudyAI\'s generative layer.',
    level: 4,
    color: '#FFB7C5',
  },
  {
    id: 'pinecone',
    label: 'Pinecone',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '🌲',
    description: 'Vector database powering 50K+ program embeddings in EduPilot.',
    level: 4,
    color: '#FFB7C5',
  },
  {
    id: 'chromadb',
    label: 'ChromaDB',
    category: SKILL_CATEGORIES.AI_ML,
    icon: '🎨',
    description: 'Local vector store for StudyAI\'s PDF semantic search.',
    level: 4,
    color: '#FFB7C5',
  },

  // ── Frontend ──
  {
    id: 'react',
    label: 'React.js',
    category: SKILL_CATEGORIES.FRONTEND,
    icon: '⚛️',
    description: 'Primary frontend framework for all projects including this portfolio.',
    level: 5,
    color: '#A8F0FF',
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    category: SKILL_CATEGORIES.FRONTEND,
    icon: '▲',
    description: 'App Compiler built with Next.js 16 for SSR and streaming.',
    level: 4,
    color: '#A8F0FF',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    category: SKILL_CATEGORIES.FRONTEND,
    icon: '🔷',
    description: 'Type-safe development for App Compiler pipeline and component work.',
    level: 4,
    color: '#A8F0FF',
  },
  {
    id: 'vite',
    label: 'Vite',
    category: SKILL_CATEGORIES.FRONTEND,
    icon: '⚡',
    description: 'Lightning-fast build tool — used in StudyAI and this portfolio.',
    level: 4,
    color: '#A8F0FF',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    category: SKILL_CATEGORIES.FRONTEND,
    icon: '🌊',
    description: 'Utility-first CSS for rapid, consistent UI development.',
    level: 5,
    color: '#A8F0FF',
  },

  // ── Backend ──
  {
    id: 'fastapi',
    label: 'FastAPI',
    category: SKILL_CATEGORIES.BACKEND,
    icon: '🚀',
    description: 'Async Python backend for RAG, ML inference APIs, and data pipelines.',
    level: 5,
    color: '#C9B8FF',
  },
  {
    id: 'rest',
    label: 'REST APIs',
    category: SKILL_CATEGORIES.BACKEND,
    icon: '🔌',
    description: 'API design and integration across all projects.',
    level: 5,
    color: '#C9B8FF',
  },
  {
    id: 'async-python',
    label: 'Async Python',
    category: SKILL_CATEGORIES.BACKEND,
    icon: '⚙️',
    description: 'Async/await patterns for concurrent ML inference and streaming.',
    level: 4,
    color: '#C9B8FF',
  },
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    category: SKILL_CATEGORIES.BACKEND,
    icon: '🐘',
    description: 'Relational database for user data, sessions, and structured records.',
    level: 4,
    color: '#C9B8FF',
  },

  // ── Tools ──
  {
    id: 'git',
    label: 'Git',
    category: SKILL_CATEGORIES.TOOLS,
    icon: '🌿',
    description: 'Version control and collaborative development across all projects.',
    level: 5,
    color: '#FFE8A3',
  },
  {
    id: 'docker',
    label: 'Docker',
    category: SKILL_CATEGORIES.TOOLS,
    icon: '🐳',
    description: 'Containerization for consistent deployment environments.',
    level: 3,
    color: '#FFE8A3',
  },
  {
    id: 'vercel',
    label: 'Vercel',
    category: SKILL_CATEGORIES.TOOLS,
    icon: '▲',
    description: 'Frontend deployment — StudyAI and this portfolio hosted on Vercel.',
    level: 4,
    color: '#FFE8A3',
  },
  {
    id: 'railway',
    label: 'Railway',
    category: SKILL_CATEGORIES.TOOLS,
    icon: '🚂',
    description: 'Backend deployment platform for FastAPI services.',
    level: 4,
    color: '#FFE8A3',
  },
]

/** Skills grouped by category for constellation layout */
export const skillsByCategory = skills.reduce((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = []
  acc[skill.category].push(skill)
  return acc
}, {})

/** Category metadata for display */
export const categoryMeta = {
  [SKILL_CATEGORIES.AI_ML]: {
    label: 'AI / ML',
    description: 'The core of everything I build',
    color: '#FFB7C5',
    orbitRadius: 160,
  },
  [SKILL_CATEGORIES.FRONTEND]: {
    label: 'Frontend',
    description: 'The interface layer — where AI meets humans',
    color: '#A8F0FF',
    orbitRadius: 240,
  },
  [SKILL_CATEGORIES.BACKEND]: {
    label: 'Backend',
    description: 'Async systems that power the intelligence',
    color: '#C9B8FF',
    orbitRadius: 200,
  },
  [SKILL_CATEGORIES.TOOLS]: {
    label: 'DevOps & Tools',
    description: 'The infrastructure behind every deployment',
    color: '#FFE8A3',
    orbitRadius: 280,
  },
}

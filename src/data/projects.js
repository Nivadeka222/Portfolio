/**
 * NIVA PORTFOLIO — Projects Data
 */

export const projects = [
  {
    id: 'fake-research-detector',
    title: 'Fake Research Paper Detector',
    subtitle: 'AI-powered authenticity analysis at arXiv scale',
    description:
      'Fine-tuned RoBERTa on 10,000+ samples to detect AI-generated or plagiarized research papers. Ships as a Chrome Extension (MV3) that auto-analyzes arXiv pages in under 3 seconds — no manual copy-paste needed.',
    tags: ['RoBERTa', 'PyTorch', 'FastAPI', 'Chrome Extension'],
    tagColors: {
      'RoBERTa':          '#FFB7C5',
      'PyTorch':          '#FFB7C5',
      'FastAPI':          '#C9B8FF',
      'Chrome Extension': '#A8F0FF',
    },
    metrics: [
      { label: 'F1 Score',    value: '97%',  highlight: true },
      { label: 'Process Time', value: '<3s',  highlight: false },
      { label: 'Training Samples', value: '10K+', highlight: false },
    ],
    github: 'https://github.com/Nivadeka222',
    date: 'May–Jun 2026',
    featured: true,
    gradient: 'linear-gradient(135deg, #FFB7C520, #A8F0FF20)',
    borderGlow: '#FFB7C5',
  },
  {
    id: 'studyai',
    title: 'StudyAI',
    subtitle: 'RAG-powered learning companion with 100+ active users',
    description:
      'Full-stack RAG platform built on LangChain + ChromaDB + Gemini 2.5 Flash. Ingests PDFs with semantic chunking, generates MCQs, and auto-scores submissions. Reduced hallucination by 35% through hybrid retrieval and prompt engineering.',
    tags: ['RAG', 'LangChain', 'ChromaDB', 'Gemini', 'FastAPI', 'React'],
    tagColors: {
      'RAG':      '#FFB7C5',
      'LangChain':'#FFB7C5',
      'ChromaDB': '#FFB7C5',
      'Gemini':   '#A8F0FF',
      'FastAPI':  '#C9B8FF',
      'React':    '#A8F0FF',
    },
    metrics: [
      { label: 'Active Users',     value: '100+', highlight: true },
      { label: 'Latency Reduction', value: '40%',  highlight: true },
      { label: 'Hallucination Cut', value: '35%',  highlight: false },
    ],
    github: 'https://github.com/Nivadeka222',
    date: 'Feb–Mar 2026',
    featured: true,
    gradient: 'linear-gradient(135deg, #C9B8FF20, #FFB7C520)',
    borderGlow: '#C9B8FF',
  },
  {
    id: 'edupilot',
    title: 'EduPilot',
    subtitle: 'Multi-agent AI platform for international education decisions',
    description:
      'Built for TenzorX 2026 National AI Hackathon. LangGraph multi-agent system using Claude API + Pinecone (50K+ program embeddings) to recommend graduate programs, predict admission chances, forecast ROI, and auto-fill ~80% of loan applications.',
    tags: ['LangGraph', 'Claude API', 'Pinecone', 'LangChain', 'ML'],
    tagColors: {
      'LangGraph':  '#FFB7C5',
      'Claude API': '#A8F0FF',
      'Pinecone':   '#FFB7C5',
      'LangChain':  '#FFB7C5',
      'ML':         '#C9B8FF',
    },
    metrics: [
      { label: 'Research Time Cut', value: '60%',   highlight: true },
      { label: 'Model Accuracy',    value: '85%+',  highlight: true },
      { label: 'Program Embeddings', value: '50K+', highlight: false },
    ],
    github: 'https://github.com/Nivadeka222',
    date: 'Apr–May 2026',
    featured: true,
    gradient: 'linear-gradient(135deg, #A8F0FF20, #C9B8FF20)',
    borderGlow: '#A8F0FF',
  },
  {
    id: 'app-compiler',
    title: 'App Compiler',
    subtitle: 'Natural language → live app blueprint in seconds',
    description:
      'Describe an app in plain English, get a structured blueprint with live iframe preview. Built on Next.js + FastAPI + Groq (Llama 3.1) with SSE streaming and a Pydantic-validated 5-stage generation pipeline.',
    tags: ['Next.js', 'FastAPI', 'Groq', 'LangChain', 'TypeScript'],
    tagColors: {
      'Next.js':    '#A8F0FF',
      'FastAPI':    '#C9B8FF',
      'Groq':       '#FFB7C5',
      'LangChain':  '#FFB7C5',
      'TypeScript': '#A8F0FF',
    },
    metrics: [
      { label: 'Pipeline Stages', value: '5',      highlight: false },
      { label: 'Streaming',       value: 'SSE',    highlight: false },
      { label: 'Live Preview',    value: 'iframe', highlight: false },
    ],
    github: 'https://github.com/Nivadeka222',
    date: 'Apr–Jun 2026',
    featured: false,
    gradient: 'linear-gradient(135deg, #FFE8A320, #FFB7C520)',
    borderGlow: '#FFE8A3',
  },
]

export const featuredProjects = projects.filter(p => p.featured)

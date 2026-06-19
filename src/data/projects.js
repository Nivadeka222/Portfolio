// src/data/projects.js
export const PROJECTS = [
  {
    id: 1,
    featured: true,
    emoji: "🔬",
    title: "Fake Research Paper Detector",
    description:
      "Fine-tuned RoBERTa on 10K+ labeled samples to detect AI-generated academic papers. Chrome Extension MV3 auto-analyzes arXiv pages in under 3 seconds. FastAPI backend with full Swagger docs.",
    tags: ["RoBERTa", "PyTorch", "FastAPI", "Chrome Extension", "HuggingFace"],
    metrics: [
      { value: "97%", label: "F1 Score" },
      { value: "<3s", label: "Processing" },
    ],
    github: "https://github.com/Nivadeka222",
    accentFrom: "#FFB7C5",
    accentTo: "#C9B8FF",
  },
  {
    id: 2,
    featured: true,
    emoji: "📚",
    title: "StudyAI",
    description:
      "RAG pipeline with semantic chunking over PDFs. Gemini 2.5 Flash as the backbone LLM, ChromaDB for vector storage. Generates MCQs + auto-scores answers. 40% latency reduction vs naive retrieval.",
    tags: ["RAG", "LangChain", "ChromaDB", "Gemini", "FastAPI", "React"],
    metrics: [
      { value: "100+", label: "Active users" },
      { value: "40%", label: "Latency cut" },
    ],
    github: "https://github.com/Nivadeka222",
    accentFrom: "#A8F0FF",
    accentTo: "#C9B8FF",
  },
  {
    id: 3,
    featured: true,
    emoji: "🎓",
    title: "EduPilot",
    description:
      "Multi-agent LangGraph platform for graduate program research. 50K+ program embeddings in Pinecone. Admit Predictor + ROI Forecaster ML models. LangGraph agent auto-fills ~80% of loan application fields.",
    tags: ["LangGraph", "Claude API", "Pinecone", "LangChain", "ML"],
    metrics: [
      { value: "60%", label: "Research time cut" },
      { value: "85%+", label: "Model accuracy" },
    ],
    github: "https://github.com/Nivadeka222",
    accentFrom: "#C9B8FF",
    accentTo: "#FFE8A3",
  },
  {
    id: 4,
    featured: false,
    emoji: "⚙️",
    title: "App Compiler",
    description:
      "Natural language → full app blueprint with live iframe preview. SSE streaming, Pydantic-validated 5-stage pipeline, Groq (Llama 3.1) as the generation backend.",
    tags: ["Next.js", "FastAPI", "Groq", "LangChain", "TypeScript", "SSE"],
    metrics: [],
    github: "https://github.com/Nivadeka222",
    accentFrom: "#FFE8A3",
    accentTo: "#FFB7C5",
  },
];
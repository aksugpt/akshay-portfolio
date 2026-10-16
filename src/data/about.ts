import type { AboutData, SkillCategory } from '../types';

export const aboutData: AboutData = {
  bioParagraphs: [
    "I am currently pursuing an M.Tech in Data & Computational Science at IIT Jodhpur, after more than two years of professional web development experience (PHP, SQL, JavaScript) in Nepal.",
    "My work focuses on Deep Learning, Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Agentic AI Systems, and Machine Learning. I am particularly interested in building intelligent systems that combine reasoning, retrieval, and real-world data to solve practical problems, and in making them secure by design.",
    "I co-developed SujhavSewa, a ~20,000-line AI-assisted hospital booking and referral platform, and I am researching memory poisoning in LLM agents with a write-time defence called Memory Write-Gate. My research experience also includes a published patent on autonomous drone detection and immobilization using Wi-Fi deauthentication techniques."
  ],
  learningAreas: [
    "AI Security & LLM Agent Memory Safety",
    "Retrieval-Augmented Generation (RAG)",
    "Agentic AI & Multi-Agent Systems",
    "Deep Learning & Neural Networks",
    "Secure, Fault-Tolerant System Design"
  ],
  personalInterests: [
    "Exploring Open-Source AI Repositories",
    "Reading Tech Blogs & Research Papers",
    "Building Side Projects",
    "Photography & Traveling",
    "Playing Badminton"
  ]
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "PHP", "Java"]
  },
  {
    category: "AI & ML",
    skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "LangChain", "LangGraph", "Hugging Face", "ChromaDB", "FAISS", "RAG", "Prompt Engineering"]
  },
  {
    category: "Web & Tools",
    skills: ["React", "Spring Boot", "FastAPI", "Flask", "PostgreSQL", "Tailwind CSS", "Bootstrap", "Git", "Docker"]
  }
];

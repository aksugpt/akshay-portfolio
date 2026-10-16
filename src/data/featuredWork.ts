import { FeaturedWorkItem } from '../types';

export const featuredWorkItems: FeaturedWorkItem[] = [
  {
    id: "sujhavsewa",
    title: "SujhavSewa",
    subtitle: "AI-Assisted Hospital Booking & Referral Platform · Digital Health | Public Services",
    description: "Co-developed a full-stack health platform (~20,000 lines of code) that routes each patient to the doctor they can reach soonest. Separate portals for patients, doctors, hospital staff and administrators work on one shared record.",
    architectureOverview: "React + TypeScript frontend and a Java Spring Boot backend on PostgreSQL, with Python (Flask, PyTorch, SymSpell) powering the doctor-ranking and clinical text features. Delivered with Docker, with a rule-based fallback so booking never stops.",
    challengesSolved: [
      "Built a token-booking engine that enforces daily limits and holidays and predicts each patient's visit time.",
      "Ranked doctors with a PyTorch neural network over 11 inputs (urgency, waiting days, distance, travel cost and time, hospital tier, etc.), trained on 150,000 simulated cases, with a rule-based fallback so booking never stops.",
      "Developed clinical autocomplete and spell-check for doctors' notes over a 254,000-item medicine list, running on an ordinary CPU.",
      "Implemented second-opinion and handover referrals that carry a tamper-evident copy of the full record."
    ],
    results: [
      "~56% fewer keystrokes with clinical autocomplete.",
      "99% of typos flagged, with responses under 5 ms from 12 MB models.",
      "PDF visit reports and a bilingual (English/Hindi) interface."
    ],
    tags: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Python", "Flask", "PyTorch", "SymSpell", "Docker"],
    status: "ongoing"
  },
  {
    id: "memory-write-gate",
    title: "Memory Write-Gate",
    subtitle: "Defending LLM Agents Against Memory Poisoning · M.Tech Research, IIT Jodhpur (2026–Present)",
    description: "Researching memory safety in LLM-based agents with persistent long-term memory: retrieval, updating, staleness, forgetting and adversarial memory injection (poisoning).",
    architectureOverview: "A write-time defence (Gate v1) sits between memory extraction and storage. A source-trust lookup and one LLM risk classification (fact / preference / instruction) feed an auditable rule table that writes, quarantines or blocks each memory, failing closed on malformed output. Built on a ChromaDB-backed baseline agent with a Streamlit interface.",
    challengesSolved: [
      "Built a vulnerable baseline agent with ChromaDB long-term memory and an indirect-injection attack in which a poisoned email plants a false \"preference\" that resurfaces in later sessions.",
      "Designed Gate v1 so the poisoned memory is quarantined and never retrieved.",
      "Reviewed TMA-NM (arXiv:2606.24322) and found Gate v1 can be bypassed by \"laundering\" poison through the trusted user channel."
    ],
    results: [
      "Baseline attack success rate of 98.9% (89/90 trials).",
      "Poisoned memory quarantined and never retrieved under Gate v1.",
      "Now automating the laundering attack and designing Gate v2 with non-malleable origin propagation."
    ],
    tags: ["Python", "ChromaDB", "FAISS", "Sentence Transformers", "Hugging Face", "Claude API", "Groq API", "Streamlit"],
    status: "ongoing"
  },
  {
    id: "ta-assignment-portal",
    title: "Intelligent TA Assignment & Recommendation Platform",
    subtitle: "Full-Stack Web Application for Academic Management",
    description: "React + TypeScript frontend communicates with a FastAPI backend through REST APIs. PostgreSQL stores workflow data while Redis and Celery support scalable asynchronous processing. Phase 2 introduces an ML recommendation engine using SBERT embeddings and optimization algorithms for intelligent TA allocation.",
    architectureOverview: "Client-server architecture using React on the frontend and Node.js with Express on the backend. PostgreSQL serves as the primary relational database for managing complex entity relationships, deployed via Docker containers.",
    challengesSolved: [
      "Designed role-based workflows for Admins, Faculty, and Students",
      "Built a scalable architecture supporting future ML integration",
      "Created recommendation scoring using academic, skill, and preference signals",
      "Planned semantic matching using SBERT embeddings",
      "Addressed workload balancing and allocation optimization"
    ],
    results: [
      "Complete system architecture designed.",
      "Two-phase implementation roadmap created",
      "ML recommendation workflow defined",
      "Scalable infrastructure selected for production deployment"
    ],
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"],
    status: "ongoing"
  }
];

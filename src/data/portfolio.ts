export const links = {
  email: 'akshay.gpt505@gmail.com',
  academic: 'm25mac017@iitj.ac.in',
  github: 'https://github.com/aksugpt',
  linkedin: 'https://www.linkedin.com/in/akshay-gupta-a16201164/',
  campus: 'https://maps.google.com/?q=Indian+Institute+of+Technology+Jodhpur',
  resume: '/resume.pdf',
}

export const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Research', 'research'], ['Experience', 'experience'], ['Contact', 'contact'],
]

export const capabilities = [
  ['Machine learning', 'Python, PyTorch, TensorFlow, scikit-learn'],
  ['LLMs & retrieval', 'LangChain, LangGraph, ChromaDB, FAISS'],
  ['Web & mobile', 'React, TypeScript, React Native, Expo'],
  ['Backend systems', 'Spring Boot, Flask, FastAPI, PHP'],
  ['Data & deployment', 'PostgreSQL, MySQL, Docker, Git'],
]

export interface Project {
  title: string
  id: 'medroute' | 'memory' | 'lab' | 'npl'
  category: string
  intro: string
  detail: string
  tools: string
  link?: string
}

export const projects: Project[] = [
  {
    title: 'MedRoute',
    id: 'medroute',
    category: 'Hospital booking & referrals',
    intro: 'The closest hospital may have the longest wait. MedRoute helps patients compare travel and waiting times, choose a doctor and book a visit.',
    detail: 'I co-developed the booking and referral platform across web and mobile. Patients can book for a family member, track a token and retrieve visit reports. Doctors can request a second opinion or transfer a case, while hospital staff manage the daily queue. If the prediction service is unavailable, the app switches to rule-based recommendations.',
    tools: 'React, TypeScript, Expo, Spring Boot, PostgreSQL, Flask, PyTorch',
  },
  {
    title: 'Memory Write-Gate',
    id: 'memory',
    category: 'M.Tech research · AI security',
    intro: 'What should an AI agent remember? My research at IIT Jodhpur studies how a false preference in an email can change an agent’s behavior in a later session.',
    detail: 'In my baseline experiment, a false memory took hold in 89 of 90 trials. I built a gate that checks the source and classifies each proposed memory before saving, quarantining or blocking it. I’m now studying cases where the original source gets lost.',
    tools: 'Python, ChromaDB, Streamlit, Groq',
    link: links.github + '/Memory-in-Agentic-AI-Systems',
  },
  {
    title: 'Guarded Agent Lab',
    id: 'lab',
    category: 'AI systems · Developer tools',
    intro: 'A local test environment for studying how an AI assistant handles untrusted instructions in the documents it reads.',
    detail: 'I use synthetic documents and a read-only test inbox to compare agent behavior with and without safeguards. Rules and a small classifier check incoming text and proposed tool calls so that requests inside a document can’t silently authorize edits.',
    tools: 'Python, MCP, Ollama, Groq',
    link: links.github + '/ai-agent-memory-poison',
  },
  {
    title: 'Nepal Pharmaceuticals Laboratory',
    id: 'npl',
    category: 'Industry work · Web development',
    intro: 'A website and custom content management system for a pharmaceutical company in Nepal.',
    detail: 'I built product search for visitors and publishing tools for staff. The content management system lets the team update product information directly, without changing the website code.',
    tools: 'JavaScript, PHP, MySQL, HTML, CSS',
    link: 'https://npl.com.np/',
  },
]

export const process = [
  ['Understand', 'I start with a real decision, like choosing a doctor when travel time and queue length both matter.'],
  ['Prototype', 'I build a small working version and choose a baseline to compare it against.'],
  ['Evaluate', 'I test the cases that could change the outcome, from missing data to an unreliable model.'],
  ['Refine', 'I use the results to improve the interface and decide what the system should do when a service fails.'],
]

export const research = [
  ['memory', 'Agent memory safety', 'M.Tech research · IIT Jodhpur', 'I study which information an AI agent should keep across conversations. Memory Write-Gate checks the source and content of a proposed memory before it reaches long-term storage.'],
  ['retrieval', 'Retrieval systems', 'Question answering · Ongoing', 'I’m building a document question-answering system with LangChain and ChromaDB. I’m exploring how splitting a document into passages changes which evidence reaches the model.'],
  ['allocation', 'Teaching assistant allocation', 'Academic software · In progress', 'I’m designing a portal for faculty and students to manage teaching assistant assignments. The recommendation step weighs course requirements, preferences and workload.'],
  ['sensing', 'Wireless sensing', 'Published patent application · 16 May 2025', 'My work at Chandigarh University led to an Indian patent application on dual-band drone detection and immobilization. The application was published under number 202511038869 A.'],
  ['hackathon', 'Neuro Robotics Hackathon', 'Third place · IIT Jodhpur, 2026', 'My team placed third at the Neuro Robotics Hackathon hosted by the School of Artificial Intelligence and Data Science at IIT Jodhpur.'],
] as const

export const timeline = [
  {
    year: '2025', date: '2025 – Present', type: 'Education', location: 'Jodhpur, India',
    place: 'IIT Jodhpur', role: 'M.Tech in Data & Computational Science',
    website: 'https://www.iitj.ac.in/',
    highlight: 'I study how AI agents decide what to remember. I built Memory Write-Gate to check proposed memories before saving them. My team also placed third at the 2026 Neuro Robotics Hackathon.',
    skills: ['Python', 'LangChain', 'Hugging Face', 'Streamlit'],
    image: '/images/study.webp',
    link: { label: 'Explore the research', href: links.github + '/Memory-in-Agentic-AI-Systems' },
  },
  {
    year: '2024', date: 'Jul – Dec 2024', type: 'Education', location: 'Mohali, India',
    place: 'Chandigarh University', role: 'Master of Engineering in Robotics and Automation · One semester',
    website: 'https://www.cuchd.in/',
    highlight: 'I explored how wireless signals can help distinguish drones from other devices. That work led to Indian patent application 202511038869 A, published in May 2025.',
    skills: ['Robotics', 'Wi-Fi', 'Wireless sensing'],
    image: '/images/drone.webp',
  },
  {
    year: '2022', date: 'Aug 2022 – Dec 2023', type: 'Experience', location: 'Nepal',
    place: 'Annofi Technologies', role: 'Associate Software Engineer',
    website: 'https://annofi.com/',
    highlight: 'I helped build an in-house content management system that our team reused across client websites. I also organized customer records and account data for those sites.',
    skills: ['PHP', 'SQL', 'JavaScript', 'Bootstrap'],
    image: '/images/server.webp',
    link: { label: 'Industry project · APPON', href: 'https://appon.org.np/' },
  },
  {
    year: '2021', date: 'Jul 2021 – Jun 2022', type: 'Experience', location: 'Nepal',
    place: 'Click Vision International', role: 'Frontend Developer',
    link: { label: 'Company listing · Linx', href: 'https://www.linxglobal.com/en/our-distributors/?country=170' },
    highlight: 'I built the company’s product website, turning catalog information into pages where visitors could browse the range and read the details of each product.',
    skills: ['HTML5', 'JavaScript', 'jQuery', 'Bootstrap'],
    image: '/images/laptop.webp',
  },
  {
    year: '2016', date: '2016 – 2020', type: 'Education', location: 'Bhubaneswar, India',
    place: 'KIIT, Bhubaneswar', role: 'Computer Science & Engineering',
    website: 'https://kiit.ac.in/',
    highlight: 'For my final-year project, I built a tourism website where travelers could plan a trek, book a trekking package and reserve bus tickets in one place.',
    skills: ['Web development', 'Trip planning', 'Bookings'],
    image: '/images/trek.webp',
  },
] as const

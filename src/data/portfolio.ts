export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  credentialId?: string;
  type: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & Deep Learning' | 'Generative AI' | 'Full Stack & Web';
  scope: string;
  summary: string;
  highlights: string[];
  architectureSteps: { label: string; detail: string }[];
  techStack: string[];
  metrics: string[];
  githubUrl?: string;
  featured: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  skills: { name: string; level?: string }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'AI & GenAI' | 'Full Stack' | 'Python & CS';
  credentialId?: string;
  verifyUrl?: string;
  details: string;
}

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  badge: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  coursework?: string[];
}

export const PROFILE = {
  name: 'Narahari Derangula',
  monogram: 'ND.',
  headlineRole: 'AI & ML Engineer · Full-Stack Developer',
  location: 'Kodad, Telangana, India',
  email: 'narahariderangula77@gmail.com',
  phone: '+91-7207127153',
  linkedin: 'https://www.linkedin.com/in/narahariderangula',
  github: 'https://github.com/narahariderangula',
  resumeUrl: '/Narahari-Derangula-Resume.pdf',
  portraitUrl: '/images/narahari-portrait.jpg',
  availability: 'Open to AI/ML & Full-Stack Internships',
  summary:
    'Motivated B.Tech Computer Science (AI & ML) student with a 9.30 CGPA, crafting practical Generative AI tools, PyTorch deep learning systems, and responsive full-stack web applications. Driven by clean architecture, rigorous model evaluation, and solving real-world problems through code.',
  stats: [
    { value: '9.30', label: 'B.Tech CGPA', sub: 'CSE (AI & ML)' },
    { value: '9.8/10', label: 'SSC Score', sub: 'Academic Excellence' },
    { value: '2', label: 'Internships', sub: 'AI & Full Stack' },
    { value: '7+', label: 'Certifications', sub: 'Verified Credentials' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'novitech',
    role: 'Full Stack Development MasterClass Intern',
    company: 'NoviTech R&D Pvt. Ltd.',
    period: 'July 2026 – September 2026',
    duration: '30-Day Intensive',
    credentialId: 'NT_B26FSDEE163',
    type: 'Full Stack Internship',
    highlights: [
      'Completed a 30-day intensive MasterClass in Full Stack Development covering front-end and back-end fundamentals.',
      'Built and debugged full stack components as part of hands-on, project-based training modules.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Full Stack', 'Debugging'],
  },
  {
    id: 'codtech',
    role: 'Artificial Intelligence Intern',
    company: 'Codtech IT Solutions Pvt. Ltd.',
    period: 'July 2026 – August 2026',
    duration: '4-Week Internship',
    credentialId: 'CITS7299',
    type: 'AI Internship',
    highlights: [
      'Completed a 4-week internship in Artificial Intelligence, demonstrating consistent technical contribution and a strong learning attitude.',
      'Applied AI concepts to practical tasks and delivered assigned project milestones on schedule.',
    ],
    tags: ['Artificial Intelligence', 'Python', 'Applied ML', 'Milestone Delivery'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hybrid-steganalysis',
    title: 'HYBRID STEGANALYSIS',
    subtitle: 'AI-Powered Image Steganalysis using Hybrid Deep Learning',
    category: 'AI & Deep Learning',
    scope: 'Personal Research & Engineering Project',
    summary:
      'An end-to-end Python & PyTorch forensics system that detects hidden steganographic payloads in images by fusing Spatial Rich Model (SRM) residual feature extraction with ResNet deep learning classifiers inside an authenticated Flask web app.',
    highlights: [
      'Built an AI-powered system in Python and PyTorch that detects whether an image contains hidden steganographic information, combining ResNet-based deep learning classification with Spatial Rich Model (SRM) feature extraction.',
      'Trained ResNet and SRM-ResNet models to capture subtle image artifacts caused by steganographic embedding, and combined them in a hybrid prediction pipeline to classify suspicious (stego) images.',
      'Developed a Flask web application with login and registration pages for automated image upload and prediction.',
      'Evaluated model performance using confusion matrices, ROC curves, and calibration curves, storing evaluation metrics for rigorous analysis.',
    ],
    architectureSteps: [
      { label: '01 · Image Ingestion', detail: 'Authenticated Flask web portal with user login/registration and automated image upload.' },
      { label: '02 · Dual Feature Extraction', detail: 'Parallel Spatial Rich Model (SRM) high-pass noise residuals + ResNet spatial representation.' },
      { label: '03 · Hybrid Fusion Pipeline', detail: 'Combined ResNet and SRM-ResNet classifiers detect subtle pixel-level embedding artifacts.' },
      { label: '04 · Calibration & Metrics', detail: 'Benchmarked via Confusion Matrices, ROC-AUC curves, and probability calibration metrics.' },
    ],
    techStack: ['Python', 'PyTorch', 'ResNet', 'SRM Filters', 'Flask', 'OpenCV', 'Scikit-learn'],
    metrics: ['Hybrid ResNet + SRM', 'ROC & Calibration Validated', 'Flask Auth Web App'],
    githubUrl: 'https://github.com/narahariderangula/HYBRID-STEGANALYSIS',
    featured: true,
  },
  {
    id: 'codemorph-ai',
    title: 'CODEMORPH AI',
    subtitle: 'AI-Powered Code Transformation & Refactoring Tool',
    category: 'Generative AI',
    scope: 'Personal Project',
    summary:
      'A Generative AI application engineered to transform, translate, and refactor source code through structured prompt engineering and clean modular AI orchestration.',
    highlights: [
      'Built CODEMORPH AI, a Generative AI-powered application that transforms and refactors code, applying prompt engineering and AI foundation concepts learned through industry training.',
      'Designed the project architecture and implemented core logic to process and generate code using AI models.',
      'Documented the project and maintained a public GitHub repository following clean coding practices.',
    ],
    architectureSteps: [
      { label: '01 · Source Input', detail: 'Parses user source code alongside target refactoring or transformation directives.' },
      { label: '02 · Prompt Engineering', detail: 'Applies structured system prompts and constraints for deterministic code quality.' },
      { label: '03 · AI Model Processing', detail: 'Executes Generative AI inference to rewrite, optimize, or convert code cleanly.' },
      { label: '04 · Clean Repository', detail: 'Modular architecture documented for maintainability on public GitHub.' },
    ],
    techStack: ['Python', 'Generative AI', 'Prompt Engineering', 'Google Gemini API', 'Streamlit', 'Git'],
    metrics: ['Prompt-Engineered Pipeline', 'Clean Code Refactoring', 'Public GitHub Repo'],
    githubUrl: 'https://github.com/narahariderangula/CODEMORPH-AI',
    featured: true,
  },
  {
    id: 'web-dev-suite',
    title: 'Web Development Practice Suite',
    subtitle: 'Responsive Multi-Page Interfaces & Client-Side Validation',
    category: 'Full Stack & Web',
    scope: 'Personal Projects (3+ Builds)',
    summary:
      'A collection of 3+ responsive, accessible web interfaces built with semantic HTML5 and modern CSS3 Flexbox/Grid layouts, complete with multi-page navigation and client-side form validation.',
    highlights: [
      'Built 3+ responsive web interfaces using semantic HTML5 and modern CSS3 incorporating Flexbox and Grid for cross-device, mobile-friendly compatibility.',
      'Implemented structured layouts, client-side form validation, and multi-page navigation components ensuring user-friendly design.',
      'Maintained clean code, proper documentation, and organized file backup practices for each project.',
    ],
    architectureSteps: [
      { label: '01 · Semantic Structure', detail: 'Accessible HTML5 landmarks and clean hierarchical document structure.' },
      { label: '02 · Responsive Grids', detail: 'Modern CSS3 Flexbox and CSS Grid breakpoints tailored for mobile, tablet, and desktop.' },
      { label: '03 · Interactive UX', detail: 'Client-side form validation and smooth multi-page navigation flows.' },
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox', 'CSS Grid', 'Responsive Design'],
    metrics: ['3+ Responsive Interfaces', 'Cross-Device Tested', 'Client-Side Validation'],
    githubUrl: 'https://github.com/narahariderangula',
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    label: 'AI, ML & Generative AI',
    description: 'Deep learning pipelines, computer vision, prompt engineering, and LLM integrations.',
    skills: [
      { name: 'PyTorch', level: 'Deep Learning' },
      { name: 'TensorFlow', level: 'Neural Nets' },
      { name: 'Keras', level: 'Modeling' },
      { name: 'Scikit-learn', level: 'Classical ML' },
      { name: 'Google Gemini API', level: 'GenAI' },
      { name: 'Prompt Engineering', level: 'LLM Systems' },
      { name: 'OpenCV', level: 'Vision' },
      { name: 'NumPy', level: 'Numerical' },
      { name: 'Pandas', level: 'Data Analysis' },
    ],
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    description: 'Core languages for algorithms, backend logic, and modern interactive web UIs.',
    skills: [
      { name: 'Python', level: 'Primary' },
      { name: 'Java', level: 'OOP & DSA' },
      { name: 'JavaScript', level: 'Web & UI' },
      { name: 'HTML5', level: 'Semantic' },
      { name: 'CSS3', level: 'Modern UI' },
    ],
  },
  {
    id: 'web',
    label: 'Web & Full Stack',
    description: 'Responsive front-end architecture, Python web backends, and rapid AI app deployment.',
    skills: [
      { name: 'Full Stack Development' },
      { name: 'Flask' },
      { name: 'Streamlit' },
      { name: 'Responsive Design' },
      { name: 'Flexbox & Grid Layouts' },
      { name: 'SEO Basics' },
    ],
  },
  {
    id: 'tools-cms',
    label: 'Tools, CMS & Core Strengths',
    description: 'Version control, data tooling, e-commerce customization, and collaborative execution.',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'VS Code' },
      { name: 'Jupyter Notebook' },
      { name: 'Microsoft Excel' },
      { name: 'WordPress (familiar)' },
      { name: 'Shopify (basic)' },
      { name: 'Theme Customization' },
      { name: 'Problem Solving' },
      { name: 'Team Collaboration' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'fcc-python',
    title: 'Python Developer Certification',
    issuer: 'freeCodeCamp.org',
    date: 'July 2026',
    category: 'Python & CS',
    verifyUrl: 'https://www.freecodecamp.org/certification/narahari/python-v9',
    details: 'Approximately 300 hours coursework in Python fundamentals, data structures, and applied programming.',
  },
  {
    id: 'tcs-ai',
    title: 'TCS iON Career Edge — AI Foundation',
    issuer: 'Tata Consultancy Services',
    date: 'August 2026',
    category: 'AI & GenAI',
    credentialId: '279243-33309649-1016',
    details: 'Covered Introduction to AI, Generative AI Essentials, Prompt Engineering Basics, AI Tools, and Responsible AI.',
  },
  {
    id: 'novitech-fs',
    title: 'Full Stack Development — 30-Day MasterClass',
    issuer: 'NoviTech R&D Pvt. Ltd.',
    date: 'September 2026',
    category: 'Full Stack',
    credentialId: 'NT_B26FSDEE163',
    details: 'Hands-on full stack architecture covering frontend interfaces, backend APIs, and project debugging.',
  },
  {
    id: 'codtech-ai',
    title: 'Artificial Intelligence Internship',
    issuer: 'Codtech IT Solutions Pvt. Ltd.',
    date: 'August 2026',
    category: 'AI & GenAI',
    credentialId: 'CITS7299',
    details: '4-week practical AI internship delivering assigned milestones and applied ML tasks on schedule.',
  },
  {
    id: 'innomatics-ds',
    title: 'Data Science with Gen AI — 5-Day Foundational Course',
    issuer: 'Innomatics Research Labs',
    date: 'August 2026',
    category: 'AI & GenAI',
    details: 'Intensive foundation bridging exploratory data science workflows with modern Generative AI techniques.',
  },
  {
    id: 'innomatics-fs',
    title: 'Full Stack Development — 5-Day Foundational Course',
    issuer: 'Full Stack Experts Academy (Innomatics)',
    date: 'August 2026',
    category: 'Full Stack',
    details: 'Foundational full stack web engineering concepts and structured application design.',
  },
  {
    id: 'growthschool-genai',
    title: 'Generative AI Workshop',
    issuer: 'GrowthSchool (Vaibhav Sisinty)',
    date: '2026',
    category: 'AI & GenAI',
    details: 'Applied Generative AI workflows, rapid prototyping, and AI productivity systems.',
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'best-student',
    title: 'Best Student Award',
    organization: 'Anurag Engineering College',
    year: '2025',
    badge: 'Academic & Leadership',
    description: 'Recognized for outstanding academic excellence and leadership across departmental activities.',
  },
  {
    id: 'agentic-hackathon',
    title: 'Agentic AI Hackathon Participant',
    organization: 'Smartr AI',
    year: '2025',
    badge: 'Competitive AI Build',
    description: 'Developed and presented a working AI prototype in a competitive team-based environment.',
  },
  {
    id: 'shaastra-quiz',
    title: 'Shaastra Main Quiz Participant',
    organization: 'IIT Madras Technical Festival',
    year: '2025',
    badge: 'National Level',
    description: 'Competed in a prestigious national-level technical quiz demonstrating strong technical depth.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech — Computer Science and Engineering (AI & ML)',
    institution: 'Anurag Engineering College',
    location: 'Kodad, Telangana',
    period: '2024 – 2028',
    score: 'CGPA: 9.30 / 10',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Machine Learning Fundamentals',
    ],
  },
  {
    id: 'inter',
    degree: 'Intermediate — MPC (Mathematics, Physics, Chemistry)',
    institution: 'NCL Junior College',
    location: 'Mattapalli, Telangana',
    period: '2022 – 2024',
    score: 'Completed',
  },
  {
    id: 'ssc',
    degree: 'SSC — 10th Grade',
    institution: 'NCL High School',
    location: 'Mattapalli, Telangana',
    period: '2022',
    score: 'Score: 9.8 / 10',
  },
];


// ═══════════════════════════════════════════════════════════════
// PLACEHOLDER CONFIG — Search "[...]" to find and replace all
// ═══════════════════════════════════════════════════════════════

export const PLACEHOLDERS = {
  LAST_NAME: 'Kasthuriarachchi',
  YOUR_EMAIL: 'osanda2002@gmail.com',
  GITHUB_PROFILE_URL: 'https://github.com/Osanda-Induwara',
  GITHUB_PROJECT_URL: 'https://github.com/Osanda-Induwara?tab=repositories',
  LINKEDIN_URL: 'https://www.linkedin.com/in/osanda-kasthuriarachchi-2442b931a/',
  CERT_VERIFY_URL: 'https://coursera.org/verify/FSIPBU7NK60Z',
  CV_DOWNLOAD_URL: '/Osanda_Kasthuriarachchi.pdf',
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certs' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const TYPEWRITER_ROLES = [
  'AI/ML Engineer',
  'Full Stack Developer',
  'Researcher',
];

export const STAT_CARDS = [
  { label: 'GPA', value: '3.41' },
  { label: 'Projects', value: '5+' },
  { label: 'ML In Progress', value: '2' },
];

export const SKILL_GROUPS = [
  {
    title: 'AI/ML',
    icon: '🧠',
    skills: ['Python', 'scikit-learn', 'ML pipelines', 'Regression/Classification'],
    level: 92,
  },
  {
    title: 'Frontend',
    icon: '⚡',
    skills: ['React', 'HTML5', 'CSS3'],
    level: 88,
  },
  {
    title: 'Backend',
    icon: '🔧',
    skills: ['Node.js', 'Express', 'Spring Boot'],
    level: 85,
  },
  {
    title: 'Databases',
    icon: '🗄️',
    skills: ['MySQL', 'MongoDB', 'SQL Server'],
    level: 82,
  },
  {
    title: 'Tools',
    icon: '🛠️',
    skills: ['Docker', 'Git', 'JWT', 'WebSocket'],
    level: 86,
  },
  {
    title: 'Languages',
    icon: '💻',
    skills: ['Python', 'Java', 'JavaScript', 'C', 'C#'],
    level: 90,
  },
];

export const PROJECTS = [
  {
    title: 'Loan Approval Prediction',
    description:
      'ML model predicting loan eligibility using supervised learning techniques and feature engineering on financial datasets.',
    stack: ['Python', 'scikit-learn'],
    category: 'ml',
    inProgress: false,
  },
  {
    title: 'Course Recommender System',
    description:
      'Intelligent recommender built on the Udemy dataset with collaborative filtering and content-based hybrid approaches.',
    stack: ['Python', 'ML'],
    category: 'ml',
    inProgress: true,
  },
  {
    title: 'UniVerse',
    description:
      'University club management platform with role-based access (Super Admin, Club Admin, Member), Stripe payments, and a rule-based chatbot.',
    stack: ['React', 'Spring Boot', 'MySQL', 'Stripe'],
    category: 'web',
    inProgress: false,
  },
  {
    title: 'TaskFlow',
    description:
      'Kanban task manager with drag-and-drop, real-time WebSocket sync, JWT authentication, and Docker deployment.',
    stack: ['React', 'Node.js', 'WebSocket', 'Docker'],
    category: 'web',
    inProgress: false,
  },
  {
    title: 'G5 CARS',
    description:
      'Premium automotive leasing platform with secure authentication, SQL injection prevention, and server-side validation.',
    stack: ['PHP', 'MySQL'],
    category: 'web',
    inProgress: false,
  },
  {
    title: 'Shopping Management System',
    description:
      'Console-based Java application with inventory management, billing, and role-restricted login system.',
    stack: ['Java', 'OOP'],
    category: 'desktop',
    inProgress: false,
  },
  {
    title: 'Car Rental System',
    description:
      'C# rental management system built in Visual Studio with data visualization dashboards and automated report generation.',
    stack: ['C#', 'Visual Studio', 'SQL Server'],
    category: 'desktop',
    inProgress: false,
  },
];

export const PROJECT_CATEGORIES = [
  {
    id: 'web',
    title: 'Web Applications',
    icon: '🌐',
    subtitle: 'Full-stack web platforms and production-ready deployments.',
  },
  {
    id: 'desktop',
    title: 'Desktop & Console Applications',
    icon: '🖥️',
    subtitle: 'Java console programs and C# desktop systems built with Visual Studio.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Coursera',
    icon: '🎓',
    verifyUrl: 'https://coursera.org/verify/FSIPBU7NK60Z',
    inProgress: false,
  },
  {
    title: 'Artificial Intelligence Foundations: Neural Networks',
    issuer: 'LinkedIn Learning',
    icon: '🧠',
    verifyUrl: 'https://www.linkedin.com/learning/certificates/4a84204151a61c9a1303c35a819dcde4bcf5d49ead7944f71adedcba3e686e39',
    inProgress: false,
  },
  {
    title: 'Complete AI Engineer Training: Python, NLP, Transformers, LLMs, LangChain, Hugging Face, APIs',
    issuer: 'Ongoing learning track',
    icon: '🚀',
    verifyUrl: null,
    inProgress: true,
  },
];

export const EDUCATION = [
  {
    degree: 'BSc (Hons) Computer Science',
    institution: 'University of Kelaniya',
    period: '2023 – Present',
    detail: 'GPA: 3.41/4.00',
    current: true,
  },
  {
    degree: 'Diploma in IT',
    institution: 'University of Colombo',
    period: '2021 – 2023',
    detail: null,
    current: false,
  },
  {
    degree: 'G.C.E. A/L Physical Science',
    institution: "St. Joseph's College, Wattala",
    period: '2018 – 2020',
    detail: 'Z-score: 1.054',
    current: false,
  },
];

export const ACHIEVEMENTS = [
  { icon: '🥇', text: 'Gold Medalist — Sri Lankan Astronomy Olympiad (2015)' },
  { icon: '🥉', text: 'Bronze Medalist — Sri Lankan Science Olympiad (2017)' },
  { icon: '🏆', text: '1st Place — Zonal IT Competition (2016)' },
  { icon: '🏆', text: '1st Place — Zonal Mathematics Competition (2015, 2016, 2017)' },
  { icon: '📜', text: 'Certificate of Distinction — Australian Chemistry Competition (2016)' },
];

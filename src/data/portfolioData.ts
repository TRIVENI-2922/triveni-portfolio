import { PersonalInfo, InterestArea, SkillCategory, Project, Certification, EducationItem, ExperienceItem } from '../types';

/* ============================================================================
   CENTRAL LINKEDIN CONFIGURATION
   ============================================================================ */
export const LINKEDIN_URL = "https://www.linkedin.com/in/triveni-ch-652b28357/";

/* ============================================================================
   1. PERSONAL INFORMATION
   Update your contact info, social links, resume link, and profile photo here.
   ============================================================================ */
export const personalData: PersonalInfo = {
  name: 'Chilaka Triveni',
  title: 'AI & Data Science Student | Full Stack Developer',
  tagline: 'Passionate about building responsive, user-friendly, real-world web and mobile applications using modern technologies.',
  shortBio: 'I am a B.Tech Artificial Intelligence & Data Science student with a strong interest in Full Stack Web Development, Application Development, iOS Development, Artificial Intelligence and Data Science. I enjoy building responsive, user-friendly and real-world applications using modern technologies.',
  fullAbout: 'I am a B.Tech Artificial Intelligence & Data Science student at Dhanalakshmi Srinivasan University with a strong interest in Full Stack Web Development, Frontend Development, Backend Development, Application Development and iOS Development. I also have an interest in Artificial Intelligence and Data Science and enjoy exploring modern technologies through practical projects. I am passionate about building real-world applications, learning new technologies and continuously improving my development skills.',
  university: 'Dhanalakshmi Srinivasan University',
  degree: 'B.Tech – Artificial Intelligence & Data Science',
  graduationYear: '2027',
  cgpa: '7.60',
  currentFocus: 'Full Stack Development & Web Development',
  github: 'https://github.com/TRIVENI-2922',
  portfolio: 'https://triveni-site.netlify.app/',
  portfolioUrl: 'https://triveni-site.netlify.app/',
  linkedin: LINKEDIN_URL,
  email: 'chilakatriveni0@gmail.com',
  phone: '+91 7671055608',
  location: 'Trichy, Tamil Nadu, India – 621112',
  resumeUrl: '[ADD RESUME LINK HERE]', // Replace with Google Drive or local PDF link
  profilePhoto: '/src/assets/profile.jpg', // Place your photo at src/assets/profile.jpg
};

/* ============================================================================
   2. INTERESTS & DEVELOPMENT AREAS
   ============================================================================ */
export const interestsData: InterestArea[] = [
  {
    id: 'fullstack',
    title: 'Full Stack Web Development',
    description: 'Building end-to-end web applications connecting frontend interfaces with backend logic and databases.',
    iconName: 'Layers',
    tags: ['React', 'Node.js', 'Express', 'APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Crafting responsive, pixel-perfect, accessible user interfaces with clean CSS and modern frameworks.',
    iconName: 'Layout',
    tags: ['React.js', 'Tailwind CSS', 'TypeScript', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing RESTful APIs, server logic, user authentication, and data pipelines.',
    iconName: 'Server',
    tags: ['Node.js', 'Express.js', 'Firebase', 'REST APIs'],
  },
  {
    id: 'webapp',
    title: 'Web Application Development',
    description: 'Developing high-performance client-server web apps with real-time features and database storage.',
    iconName: 'Globe',
    tags: ['Single Page Apps', 'WebSockets', 'State Management'],
  },
  {
    id: 'appdev',
    title: 'App Development',
    description: 'Building multi-platform application interfaces focused on performance and seamless UX.',
    iconName: 'Smartphone',
    tags: ['Mobile UI', 'Cross-Platform', 'APIs'],
  },
  {
    id: 'ios',
    title: 'iOS Development',
    description: 'Exploring Apple ecosystem development with Swift and SwiftUI for iOS devices.',
    iconName: 'Apple',
    tags: ['Swift', 'SwiftUI', 'Xcode', 'iOS'],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Integrating AI models, generative APIs, and intelligent decision features into web apps.',
    iconName: 'Cpu',
    tags: ['Gemini API', 'Machine Learning', 'Python'],
  },
  {
    id: 'datascience',
    title: 'Data Science',
    description: 'Analyzing structured datasets, extracting insights, and training predictive classification models.',
    iconName: 'BarChart3',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'MySQL'],
  },
];

/* ============================================================================
   3. TECHNICAL SKILLS
   Categorized technologies and areas of practical exposure (No percentage bars).
   ============================================================================ */
export const skillsCategoriesData: SkillCategory[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'JavaScript', highlight: true },
      { name: 'Java', highlight: false },
      { name: 'Data Structures & Algorithms (DSA Concepts)', highlight: true },
    ],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    skills: [
      { name: 'HTML5', highlight: true },
      { name: 'CSS3', highlight: true },
      { name: 'JavaScript', highlight: true },
      { name: 'React.js', highlight: true },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Vite', highlight: true },
      { name: 'TypeScript', highlight: true },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    skills: [
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
      { name: 'REST APIs', highlight: true },
      { name: 'Firebase', highlight: true },
      { name: 'Firestore', highlight: true },
    ],
  },
  {
    id: 'database',
    title: 'DATABASE',
    skills: [
      { name: 'MySQL', highlight: true },
      { name: 'SQLite', highlight: true },
      { name: 'Firestore', highlight: true },
    ],
  },
  {
    id: 'mobile',
    title: 'MOBILE & iOS',
    skills: [
      { name: 'Swift', highlight: true },
      { name: 'SwiftUI', highlight: true },
      { name: 'Xcode', highlight: true },
      { name: 'iOS Development', highlight: true },
    ],
  },
  {
    id: 'aids',
    title: 'AI & DATA SCIENCE',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'Pandas', highlight: true },
      { name: 'Scikit-learn', highlight: true },
      { name: 'Machine Learning', highlight: true },
      { name: 'Data Analysis', highlight: true },
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS',
    skills: [
      { name: 'Git', highlight: true },
      { name: 'GitHub', highlight: true },
      { name: 'VS Code', highlight: true },
      { name: 'Netlify', highlight: true },
      { name: 'Vercel', highlight: true },
    ],
  },
];

export const skillCategories = skillsCategoriesData;

/* ============================================================================
   4. PROJECTS SECTION (EDITABLE ARRAY)
   To add, edit or remove projects, update this array directly or use the in-app editor.
   ============================================================================ */
export const projectsData: Project[] = [
  {
    id: 'lacp-iot-server',
    title: 'LACP-IoT Secure Server',
    name: 'LACP-IoT Secure Server',
    description: 'A secure IoT monitoring and communication platform designed for authentication, telemetry monitoring, GPS tracking and real-time device communication.',
    category: 'Full Stack / IoT',
    highlights: [
      'Secure authentication',
      'MQTT telemetry',
      'GPS tracking',
      'Real-time monitoring',
      'Live route updates',
      'Geofencing alerts',
      'IoT communication',
    ],
    features: [
      'Secure user authentication via JWT & encrypted protocols',
      'Real-time MQTT telemetry stream ingestion from IoT devices',
      'GPS tracking with live map updates and geofencing alerts',
      'Socket.IO integration for instant bidirectional server notifications',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MQTT', 'Mosquitto', 'SQLite', 'Firebase', 'JWT', 'Socket.IO'],
    githubUrl: 'https://github.com/TRIVENI-2922',
    liveDemoUrl: '[ADD LIVE DEMO LINK HERE]',
    liveUrl: '[ADD LIVE DEMO LINK HERE]',
    featured: true,
  },
  {
    id: 'drop-off-detection-ecommerce',
    title: 'Drop-Off Detection E-Commerce Website',
    name: 'Drop-Off Detection E-Commerce Website',
    description: 'An e-commerce web application with integrated drop-off detection to identify when shoppers abandon cart flows and trigger retention prompts.',
    category: 'Full Stack / Web',
    highlights: [
      'Responsive product storefront & shopping cart',
      'Real-time drop-off detection algorithm',
      'User exit intent prompts & state recovery',
      'Checkout analytics & session logging',
    ],
    features: [
      'Complete e-commerce product catalog with category search',
      'Drop-off detection mechanism tracking user cursor velocity & inactivity',
      'Cart persistence and seamless checkout modal interface',
      'REST API backend for storing orders and user event telemetry',
    ],
    tags: ['React', 'JavaScript', 'Node.js', 'Express.js', 'Tailwind CSS', 'REST API', 'Local Storage'],
    githubUrl: 'https://github.com/TRIVENI-2922',
    liveDemoUrl: '[ADD LIVE DEMO LINK HERE]',
    liveUrl: '[ADD LIVE DEMO LINK HERE]',
    featured: true,
  },
  {
    id: 'health-prediction-app',
    title: 'Health Prediction Application',
    name: 'Health Prediction Application',
    description: 'A health prediction application developed using machine learning and web technologies to provide prediction-based insights through a user-friendly application interface.',
    category: 'AI & Data Science',
    highlights: [
      'Machine learning predictive diagnostics model',
      'Clean interactive web form interface',
      'Flask backend REST API integration',
      'MySQL database storage for historical patient logs',
    ],
    features: [
      'Supervised machine learning model trained on diagnostic parameters',
      'Web-based interactive input questionnaire for health metrics',
      'Instant confidence scoring and report generation',
      'Database integration for securely saving user prediction logs',
    ],
    tags: ['Python', 'Flask', 'Machine Learning', 'Scikit-learn', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
    githubUrl: 'https://github.com/TRIVENI-2922',
    liveDemoUrl: '[ADD LIVE DEMO LINK HERE]',
    liveUrl: '[ADD LIVE DEMO LINK HERE]',
    featured: true,
  },
  {
    id: 'ai-interview-prep',
    title: 'AI Interview Preparation Application',
    name: 'AI Interview Preparation Application',
    description: 'An AI-powered application designed to help users practice and prepare for technical interviews with intelligent response evaluation and feedback.',
    category: 'AI / Full Stack',
    highlights: [
      'Gemini AI automated question generation',
      'Real-time response evaluation & improvement hints',
      'Firebase cloud storage for user session records',
      'Domain-specific technical mock interview tracks',
    ],
    features: [
      'Interactive speech-to-text / text response submission',
      'AI analysis of technical accuracy, communication clarity, and confidence',
      'Progress dashboard tracking performance score trends over time',
      'Firebase Authentication and persistent cloud data synchronization',
    ],
    tags: ['React', 'JavaScript', 'Gemini API', 'Firebase', 'Tailwind CSS', 'Node.js'],
    githubUrl: 'https://github.com/TRIVENI-2922',
    liveDemoUrl: '[ADD LIVE DEMO LINK HERE]',
    liveUrl: '[ADD LIVE DEMO LINK HERE]',
    featured: true,
  },
];

export const projects = projectsData;

/* ============================================================================
   5. CERTIFICATIONS SECTION (EDITABLE ARRAY)
   To add your real certificates later, replace or append items in this array.
   ============================================================================ */
export const certificationsData: Certification[] = [
  {
    id: 'cert-placeholder-1',
    title: '[ADD CERTIFICATE NAME HERE]',
    name: '[ADD CERTIFICATE NAME HERE]',
    issuer: '[ADD ISSUING ORGANIZATION]',
    organization: '[ADD ISSUING ORGANIZATION]',
    issuingOrganization: '[ADD ISSUING ORGANIZATION]',
    date: '2024',
    description: 'Editable certification record. Update with your actual certificate name, issuing body (e.g. Meta, IBM, NPTEL, Coursera), date, and verification URL.',
    credentialUrl: '[ADD CERTIFICATE LINK HERE]',
    certificateUrl: '[ADD CERTIFICATE LINK HERE]',
    certificateLink: '[ADD CERTIFICATE LINK HERE]',
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-2',
    title: '[ADD CERTIFICATE NAME HERE]',
    name: '[ADD CERTIFICATE NAME HERE]',
    issuer: '[ADD ISSUING ORGANIZATION]',
    organization: '[ADD ISSUING ORGANIZATION]',
    issuingOrganization: '[ADD ISSUING ORGANIZATION]',
    date: '2024',
    description: 'Add your second certificate here (e.g., Python for Data Science, Full Stack Development, Cloud Foundation).',
    credentialUrl: '[ADD CERTIFICATE LINK HERE]',
    certificateUrl: '[ADD CERTIFICATE LINK HERE]',
    certificateLink: '[ADD CERTIFICATE LINK HERE]',
    isPlaceholder: true,
  },
];

export const certifications = certificationsData;

/* ============================================================================
   6. EDUCATION SECTION
   ============================================================================ */
export const education: EducationItem = {
  degree: 'B.Tech – Artificial Intelligence & Data Science',
  institution: 'Dhanalakshmi Srinivasan University',
  duration: '2023 – 2027',
  cgpa: '7.60',
  location: 'Trichy, Tamil Nadu, India – 621112',
  careerFocus: 'Full Stack Development & Web Development',
  relevantCourses: [
    'Data Structures & Algorithms',
    'Object Oriented Programming',
    'Database Management Systems (MySQL)',
    'Web Development & Web Technologies',
    'Artificial Intelligence & Machine Learning',
    'Software Engineering Principles',
  ],
  highlights: [
    'Enrolled in B.Tech AI & Data Science (2023–2027)',
    'Maintaining a strong academic standing with a 7.60 CGPA',
    'Career Focus: Full Stack Development & Web Development',
  ],
};

export const educationData = [education];

/* ============================================================================
   7. EXPERIENCE / INTERNSHIPS (EDITABLE ARRAY)
   Add your internships or practical experience details here.
   ============================================================================ */
export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-placeholder-1',
    role: '[ADD YOUR ROLE / INTERNSHIP TITLE]',
    company: '[ADD COMPANY / ORGANISATION NAME]',
    period: '2023 – Present',
    duration: '2023 – Present',
    description: 'Editable experience entry. Update this section with your internship, freelance projects, or practical developer training details.',
    highlights: [
      'Developed responsive full stack web application features',
      'Implemented RESTful APIs and connected cloud databases',
      'Collaborated on practical software engineering and machine learning projects',
    ],
    certificateUrl: '[ADD CERTIFICATE LINK HERE]',
    isPlaceholder: true,
  },
];

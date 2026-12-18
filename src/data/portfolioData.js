// Centralized portfolio data for Yash Thubokar.

export const profile = {
  name: 'Yash Thubokar',
  shortName: 'YT',
  headline: '2026 Computer Science Engineering Graduate',
  roles: [
    'Java Backend Developer',
    'Spring Boot & REST API Developer',
    'Java Full Stack Trainee',
  ],
  tagline:
    '2026 Computer Science Engineering graduate focused on building structured Java backend applications, RESTful APIs, and database-driven web systems.',
  avatar: '/profile.png',
  resumeUrl: '/Yash_Thubokar_Resume.pdf',
  resumeFileName: 'Yash_Thubokar_Resume.pdf',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to Java Backend Developer Roles & Internships',
  email: 'yashthubokar037@gmail.com',
  phone: '+91 7038411569',
  githubUrl: 'https://github.com/Thubokar',
  githubUsername: 'Thubokar',
  linkedinUrl: 'https://www.linkedin.com/in/yash037',
};

export const about = {
  summary: [
    "I'm Yash Thubokar, a 2026 Computer Science Engineering graduate from P.R. Pote Patil College of Engineering and Management, Amravati, currently based in Pune and pursuing Java Full Stack training at Kiran Academy.",
    'I enjoy building clean, layered Java applications with Spring Boot, Spring MVC, Spring Data JPA, Hibernate, and MySQL—turning business requirements into well-structured REST APIs.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.E. CSE (2026)' },
    { label: 'Location', value: 'Pune, India' },
    { label: 'Core Focus', value: 'Java & Spring Boot' },
  ],
  educationHistory: [
    {
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      institution: 'P.R. Pote Patil College of Engineering and Management, Amravati, Maharashtra',
      period: '2022 – 2026',
      score: 'CGPA: 7.03',
    },
    {
      degree: 'Higher Secondary Education (12th)',
      institution: 'Independent Junior College Rural Institute, Amravati, Maharashtra',
      period: '2019 – 2021',
      score: '79.5%',
    },
    {
      degree: 'Secondary Education (10th)',
      institution: 'Abhayasa English School, Amravati, Maharashtra',
      period: '2018 – 2019',
      score: '72.2%',
    },
  ],
  interests: [
    'Java Backend Development',
    'Java Full Stack Development',
    'Spring Boot & Microservices',
    'RESTful API Design',
    'Software Development Engineer (SDE-1)',
    'Database Design & SQL Optimization',
  ],
};

export const skillCategories = [
  {
    id: 'programming-core',
    title: 'Programming & Core Java',
    icon: 'Code2',
    skills: [
      'Java',
      'SQL',
      'JavaScript Fundamentals',
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'Java Collections',
      'Java Streams',
      'Exception Handling',
    ],
  },
  {
    id: 'java-backend',
    title: 'Java Web & Backend',
    icon: 'Server',
    skills: [
      'Spring Boot',
      'Spring MVC',
      'Servlets',
      'JSP',
      'JDBC',
      'Spring Data JPA',
      'Hibernate',
      'REST APIs',
      'HTTP Sessions',
    ],
  },
  {
    id: 'frontend-db',
    title: 'Frontend & Databases',
    icon: 'Database',
    skills: [
      'HTML',
      'CSS',
      'Responsive Layouts',
      'MySQL',
      'Supabase',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Servers',
    icon: 'Wrench',
    skills: [
      'Git',
      'GitHub',
      'Maven',
      'Postman',
      'Eclipse IDE',
      'Apache Tomcat',
    ],
  },
];

export const projects = [
  {
    id: 'employee-performance-api',
    title: 'Employee Performance Management API',
    category: 'Java Backend Development | Training Project',
    description:
      'A RESTful API developed using Spring Boot to manage employee information and perform department-level performance analysis.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Jakarta Validation'],
    features: [
      'Employee creation and retrieval',
      'Department-based employee filtering & active employee filtering',
      'Performance-based bonus calculations & department-wise summaries',
      'Java Streams for calculating totals and averages',
      'Highest-paid and best-performing employee retrieval',
      'DTO-based responses, request validation, and centralized exception handling',
    ],
    githubUrl: 'https://github.com/Thubokar/Kiran-academy-tasks',
  },
  {
    id: 'webguard-phishing-detection',
    title: 'WebGuard – Multi-Level Phishing Detection System',
    category: 'Java Web Development | Academic Project',
    description:
      'A Java-based web application designed to identify potential phishing threats by analyzing email content, EML files, and URLs through a multi-layered detection process.',
    tech: ['Java', 'Servlets', 'JSP', 'JDBC', 'Supabase', 'Apache Tomcat', 'VirusTotal API'],
    features: [
      'Email content and EML file analysis',
      'Aho-Corasick algorithm for keyword matching',
      'Regular expression-based detection & URL analysis',
      'Trusted-sender verification & conditional VirusTotal URL reputation checks',
      'Supabase integration for security data and dynamic configuration',
      'MVC architecture with Service and DAO layers',
    ],
    githubUrl: 'https://github.com/Thubokar/WebGuard-Multilevel-Phishing-Detection-System.git',
  },
  {
    id: 'shopmate-prototype',
    title: 'Shopmate – Java Shopping Web Application',
    category: 'Java Full Stack | Learning Project / Prototype',
    badge: 'Prototype',
    description:
      'A Java-based shopping application prototype demonstrating customer registration, login workflows, and session management using Spring Boot and Spring MVC.',
    tech: ['Java 21', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'MySQL', 'JSP', 'HTTP Sessions', 'Maven'],
    features: [
      'Customer registration & username availability checking',
      'Customer data persistence using Spring Data JPA',
      'Login verification & HTTP session-based customer state management',
      'Protected customer page',
      'Controller-Service-Repository architecture with JSP-based UI',
    ],
    githubUrl: 'https://github.com/Thubokar/Shoping_app',
  },
  {
    id: 'student-management-api',
    title: 'Student Management REST API',
    category: 'Java Backend Development | Training Project',
    description:
      'A Spring Boot application developed as part of Java Full Stack training to demonstrate student information management through REST APIs and database integration.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'REST APIs', 'Maven'],
    features: [
      'RESTful API endpoints for student information management',
      'Relational database integration using Spring Data JPA and Hibernate',
      'Layered Spring Boot project structure built with Maven',
    ],
    githubUrl: 'https://github.com/Thubokar/Kiran-academy-tasks',
  },
];

export const timeline = [
  {
    kind: 'internship',
    badge: 'Internship',
    title: 'Web Developer Intern',
    organization: 'YugaYatra',
    workMode: 'Remote',
    duration: '2 Months',
    certificate: 'Upon successful completion',
    description:
      'Selected/shortlisted for a remote Web Developer Internship opportunity involving practical web development exposure. The internship communication mentioned a two-month duration and a certificate upon successful completion.',
    documentUrl: '/YugaYatra_Offer_Letter.pdf',
    documentLabel: 'View Offer Letter',
  },
  {
    kind: 'training',
    badge: 'Ongoing Training',
    title: 'Java Full Stack Training',
    organization: 'Kiran Academy, Pune',
    workMode: 'Pune',
    duration: '2026 – Ongoing',
    description:
      'Currently pursuing Java Full Stack training with practical experience developing Java applications and backend systems, including Employee Performance Management API, Student Management, and Library Management assignments.',
    trainingAreas: [
      'Core Java and OOP',
      'Collections and Java Streams',
      'Spring Boot and Spring MVC',
      'REST API development',
      'Spring Data JPA and Hibernate',
      'MySQL',
      'Servlets and JSP',
      'HTML, CSS & JavaScript',
      'CRUD operations',
      'MVC and layered architecture',
    ],
    tech: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'Servlets',
      'JSP',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/Thubokar/Kiran-academy-tasks',
  },
];

export const githubHighlights = {
  username: 'Thubokar',
  profileUrl: 'https://github.com/Thubokar',
  stats: [
    { label: 'GitHub Handle', value: '@Thubokar' },
    { label: 'Primary Language', value: 'Java' },
    { label: 'Focus', value: 'Spring Boot & Web' },
  ],
  pinnedRepos: [
    {
      name: 'Kiran-academy-tasks',
      description:
        'Java Full Stack training assignments including Employee Performance Management API, Student Management, and Library Management.',
      language: 'Java',
      url: 'https://github.com/Thubokar/Kiran-academy-tasks',
    },
    {
      name: 'WebGuard-Multilevel-Phishing-Detection-System',
      description:
        'Multi-level phishing detection web app using Java Servlets, JSP, JDBC, Aho-Corasick, Supabase, and VirusTotal API.',
      language: 'Java',
      url: 'https://github.com/Thubokar/WebGuard-Multilevel-Phishing-Detection-System.git',
    },
    {
      name: 'Shoping_app',
      description:
        'Shopmate prototype built with Java 21, Spring Boot, Spring MVC, JPA/Hibernate, MySQL, JSP, and HTTP Sessions.',
      language: 'Java',
      url: 'https://github.com/Thubokar/Shoping_app',
    },
  ],
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

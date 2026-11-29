// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Rugved Gaikwad',
  firstName: 'Rugved',
  title: 'Data Engineer',
  roles: [
    'reliable data pipelines',
    'SQL data quality checks',
    'analytics on Microsoft Fabric',
    'full-stack web apps',
  ],
  summary:
    'Computer Engineering graduate and Microsoft Certified Fabric Analytics Engineer Associate with hands-on experience in SQL, Python, data pipelines, data quality and cloud technologies. I enjoy the unglamorous parts that keep data trustworthy: validation, monitoring, troubleshooting and root cause analysis.',
  location: 'Pune, India',
  email: 'rugvedgkwd12@gmail.com',
  phone: '+91 7083613433',
  phoneHref: 'tel:+917083613433',
  availability: 'Immediately available for full-time roles',
  relocation: 'Open to relocation and flexible work arrangements',
  resumeUrl: '/Rugved-Gaikwad-Resume.pdf',
}

export const socials = {
  linkedin: 'https://www.linkedin.com/in/rugvedgaikwad',
  github: 'https://github.com/Rugved1204',
  leetcode: 'https://leetcode.com/u/Rugved1204/',
  cloudSkills:
    'https://www.cloudskillsboost.google/public_profiles/78d98f21-493e-4a51-bfdb-f2fd8f616d07',
}

export const stats = [
  { value: 9.1, decimals: 2, suffix: '', label: 'CGPA out of 10' },
  { value: 2, suffix: '', label: 'Professional certifications' },
  { value: 2, suffix: '', label: 'Research papers published' },
  { value: 90, suffix: '%', label: 'Mentor rating at internship' },
]

export const education = [
  {
    degree: 'Bachelor of Engineering in Computer Engineering',
    school: 'Ajeenkya DY Patil School of Engineering, Pune',
    period: 'May 2022 – Jun 2026',
    score: 'CGPA 9.10 / 10',
  },
  {
    degree: 'Higher Secondary (HSC)',
    school: 'Creative Public School and Jr. College, Pune',
    period: 'Mar 2022',
    score: '79.00%',
  },
  {
    degree: 'Secondary School (SSC)',
    school: 'Sant Dnyaneshwar English Medium School, Pune',
    period: 'Mar 2020',
    score: '87.40%',
  },
]

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'German', level: 'B2' },
  { name: 'Hindi', level: 'Native' },
  { name: 'Marathi', level: 'Native' },
]

export const skillGroups = [
  {
    id: 'data',
    title: 'Data Engineering & Analytics',
    icon: 'workflow',
    skills: [
      'ETL / ELT',
      'Data Pipelines',
      'Data Cleaning',
      'Data Transformation',
      'Data Validation',
      'EDA',
      'Power BI',
      'DAX',
    ],
  },
  {
    id: 'lang',
    title: 'Programming',
    icon: 'code',
    skills: ['Python', 'SQL / T-SQL', 'Java', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'cloud',
    title: 'Microsoft & Cloud',
    icon: 'cloud',
    skills: ['Microsoft Fabric', 'Microsoft Azure', 'Google Cloud Platform', 'BigQuery'],
  },
  {
    id: 'db',
    title: 'Databases & Development',
    icon: 'database',
    skills: ['MySQL', 'SQLite', 'MongoDB', 'Database Design', 'REST APIs', 'React', 'Node.js', 'Express.js'],
  },
  {
    id: 'ops',
    title: 'Systems & Tooling',
    icon: 'server',
    skills: [
      'Linux (Ubuntu, Red Hat)',
      'Windows Server 2016',
      'Networking',
      'Git & GitHub',
      'VS Code',
      'Wireshark',
      'Figma',
    ],
  },
  {
    id: 'core',
    title: 'Core Competencies',
    icon: 'brain',
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Root Cause Analysis',
      'Troubleshooting',
      'Agile',
    ],
  },
]

export const marquee = [
  'Python',
  'SQL',
  'Microsoft Fabric',
  'Power BI',
  'DAX',
  'Pandas',
  'Azure',
  'GCP',
  'BigQuery',
  'MySQL',
  'MongoDB',
  'React',
  'Node.js',
  'Linux',
  'Git',
  'NLTK',
]

export const experience = [
  {
    role: 'Data Science Intern',
    company: 'iGuru Consultancy Services LLP',
    location: 'Pune, India',
    period: 'Jan 2025 – Apr 2025',
    highlights: ['90% mentor rating', 'Letter of Recommendation', '50+ hours hands-on'],
    points: [
      'Performed data cleaning, preprocessing, transformation and exploratory data analysis with Python, Pandas and Matplotlib to surface patterns, inconsistencies and actionable insights.',
      'Ran a full EDA on a Malaysian web-platform dataset, then documented and presented the findings, which earned a Letter of Recommendation.',
      'Built a WhatsApp chat sentiment analysis project using NLP and visualisation tools.',
      'Wrote reusable, documented Python scripts for data processing and kept them under version control on GitHub.',
    ],
    link: { label: 'Internship repository', href: 'https://github.com/Rugved1204/Data-Science-Internship' },
  },
  {
    role: 'Technical Analyst Training',
    company: 'Professional training program',
    location: '',
    period: 'Training',
    highlights: ['Windows Server', 'Linux', 'Azure'],
    points: [
      'Hands-on work with networking fundamentals, Linux commands and Windows Server administration.',
      'Worked with Microsoft Azure, storage systems and system administration concepts.',
      'Built a practical understanding of troubleshooting, system operations and infrastructure management in SLA-driven settings.',
    ],
  },
]

export const projects = [
  {
    title: 'Data Pipeline Monitoring & Quality Platform',
    category: 'Data Engineering',
    featured: true,
    description:
      'An end-to-end ELT pipeline that takes dirty CSV data through a staging-to-curated warehouse, with SQL quality gates and run logging at every step.',
    points: [
      'Staging-to-curated warehouse architecture to ingest, transform, clean and validate dirty CSV data.',
      'SQL checks for missing values, duplicates, invalid dates, wrong data types, referential integrity and row reconciliation.',
      'Pipeline and data-quality logging that tracks run status, rejected records and critical issues.',
      'Simulated an upstream schema-drift incident, ran the root cause analysis, added resilient parsing and verified later runs.',
    ],
    tech: ['Python', 'SQL / T-SQL', 'SQLite', 'Power BI'],
    github: 'https://github.com/Rugved1204/Data-Pipeline-Monitoring-Quality-Platform',
    accent: 'from-indigo-500 via-violet-500 to-cyan-400',
    icon: 'workflow',
  },
  {
    title: 'Chat-Based Sentiment Analysis',
    category: 'Data Science',
    description:
      'An NLP tool that classifies WhatsApp messages as positive, negative or neutral and turns chat history into visual insights.',
    points: [
      'Extracts structured data from exported .txt chats, then cleans, tokenizes and removes stopwords.',
      'Classifies sentiment per message and analyses message patterns over time.',
      'Visualises the results with Pandas, Matplotlib and Seaborn.',
    ],
    tech: ['Python', 'NLP', 'NLTK', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/Rugved1204/WhatsApp-Sentiment-Explorer',
    accent: 'from-emerald-500 via-teal-500 to-cyan-400',
    icon: 'message',
  },
  {
    title: 'Full-Stack Property Management System',
    category: 'Full-Stack',
    description:
      'A MERN web app for adding, viewing, updating and managing property listings, with authentication and a responsive UI.',
    points: [
      'RESTful APIs in Node.js and Express.js backed by MongoDB.',
      'User authentication and full CRUD, wired into a React front end.',
      'Responsive interface built with React, HTML and CSS.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    github: 'https://github.com/Rugved1204/Full-Stack-Property-Management-System',
    accent: 'from-amber-400 via-orange-500 to-rose-500',
    icon: 'building',
  },
]

export const certifications = [
  {
    name: 'Fabric Analytics Engineer Associate (DP-600)',
    issuer: 'Microsoft',
    status: 'Completed',
    description: 'Designing, building and deploying analytics solutions on Microsoft Fabric: lakehouses, warehouses, semantic models and Power BI.',
    mark: 'MS',
    color: 'from-sky-500 to-blue-600',
  },
  {
    name: 'Oracle Database@AWS Certified Architect Professional',
    issuer: 'Oracle',
    status: 'Completed',
    description: 'Architecting and running Oracle Database services deployed inside AWS.',
    mark: 'OR',
    color: 'from-red-500 to-rose-600',
  },
  {
    name: 'Google Cloud Arcade Program',
    issuer: 'Google Cloud',
    status: 'In progress',
    description: 'Hands-on Google Cloud labs across Cloud Functions, Compute Engine, BigQuery, IAM and serverless apps.',
    mark: 'GC',
    color: 'from-emerald-500 to-yellow-400',
    href: socials.cloudSkills,
  },
]

export const achievements = [
  {
    icon: 'trophy',
    title: 'Smart India Hackathon Finalist',
    text: 'Reached the national finals building tech-based solutions under national mentorship.',
  },
  {
    icon: 'paper',
    title: '2 Research Papers Published',
    text: 'One on an AI-powered academic timetable scheduler, one on the cybersecurity challenges faced by SMBs.',
  },
  {
    icon: 'award',
    title: 'Letter of Recommendation',
    text: 'Earned at iGuru Consultancy for a Malaysian web-platform exploratory data analysis.',
  },
  {
    icon: 'star',
    title: '90% Mentor Rating',
    text: 'For consistently high-quality analysis and insights during the data science internship.',
  },
  {
    icon: 'cloud',
    title: 'Google Cloud Arcade',
    text: 'Advanced labs on Cloud Functions, Compute Engine, BigQuery, IAM and serverless apps.',
    href: socials.cloudSkills,
  },
  {
    icon: 'code',
    title: 'Problem Solving on LeetCode',
    text: 'Practising data structures and algorithms regularly.',
    href: socials.leetcode,
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

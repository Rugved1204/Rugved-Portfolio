export const profile = {
  name: 'Rugved Gaikwad',
  title: 'Computer Engineer',
  location: 'Pune, India',
  email: 'rugvedgkwd12@gmail.com',
  phone: '+91 7083613433',
  phoneHref: 'tel:+917083613433',
  resumeUrl: '/Rugved-Gaikwad-Resume.pdf',
  photo: '',
}

export const socials = {
  linkedin: 'https://www.linkedin.com/in/rugvedgaikwad',
  github: 'https://github.com/Rugved1204',
  leetcode: 'https://leetcode.com/u/Rugved1204/',
  cloudSkills: 'https://www.cloudskillsboost.google/public_profiles/78d98f21-493e-4a51-bfdb-f2fd8f616d07',
}

const drive = (id) => `https://drive.google.com/file/d/${id}/view`

export const certificatesFolder = 'https://drive.google.com/drive/folders/1QiJbCXNOz_ikIawMZNb7HZnRjbDmLSbP'

export const lenses = {
  software: {
    label: 'Software',
    line: 'I build software,',
    intro:
      'Computer engineer who builds web and mobile apps with React, Node.js and React Native, from REST APIs to the screens people use.',
  },
  data: {
    label: 'Data',
    line: 'read the data',
    intro:
      'Computer engineer and Microsoft Certified Fabric Analytics Engineer. I clean, validate and analyse data with Python, SQL and Power BI.',
  },
  marketing: {
    label: 'Marketing',
    line: 'and get it found.',
    intro:
      'Computer engineer working in SEO. I handle off-page SEO and content for seven client accounts, and before that I ran e-commerce SEO and social media for clients.',
  },
}

export const defaultIntro =
  "I'm Rugved, a computer engineer from Pune. I've interned in data science and digital marketing, I currently work in SEO, and I build web and mobile apps."

export const facts = [
  { value: '3', label: 'internships across data, marketing and SEO' },
  { value: '7', label: 'client accounts in my current SEO role' },
  { value: '2', label: 'published research papers' },
  { value: 'Finalist', label: 'Smart India Hackathon' },
]

export const experience = [
  {
    role: 'SEO Analyst Intern',
    company: 'Tru Performance, Pune',
    period: 'Oct 2026 – Present',
    lens: ['marketing', 'data', 'software'],
    points: [
      'Own off-page SEO and content across seven client accounts.',
      'Build GA4 reports on website traffic and performance.',
      'Create interactive web tools, brand kits and company PDFs.',
    ],
  },
  {
    role: 'Digital Marketing Intern (SEO & Content)',
    company: 'Fibonce Tech Solutions, Pune',
    period: 'Aug 2025 – Mar 2026',
    lens: ['marketing'],
    points: [
      'Handled SEO and social media marketing for four to five clients, mostly e-commerce SEO.',
      'Managed client LinkedIn and Instagram accounts.',
      'Ran the graphic design and digital marketing work.',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'iGurus Consultancy Services LLP, Pune',
    period: 'Jan 2025 – Mar 2025',
    lens: ['data'],
    points: [
      'Analysed a Malaysian web-platform dataset end to end and presented the findings, which earned a Letter of Recommendation.',
      'Cleaned, transformed and explored data with Python, Pandas and Matplotlib.',
      'Finished with a 90% mentor rating.',
    ],
    links: [
      { label: 'Certificate', href: drive('1y8nDKGuSQp28w1_ezsCvAJP3UKPnVcOy') },
      { label: 'Internship repository', href: 'https://github.com/Rugved1204/Data-Science-Internship' },
    ],
  },
]

export const projects = [
  {
    title: 'Data Pipeline Monitoring & Quality Platform',
    lens: ['data'],
    description:
      'Takes messy CSV files through a staging-to-curated warehouse, with SQL quality checks and logging at every step. I simulated a schema change upstream, traced the failure and made the parser survive it.',
    tech: ['Python', 'SQL', 'SQLite', 'Power BI'],
    href: 'https://github.com/Rugved1204/Data-Pipeline-Monitoring-Quality-Platform',
    visual: 'pipeline',
    image: '',
  },
  {
    title: 'Property Management System',
    lens: ['software'],
    description:
      'A MERN web app for adding, viewing, updating and managing property listings, with user authentication and a REST API behind it.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    href: 'https://github.com/Rugved1204/Full-Stack-Property-Management-System',
    visual: 'listings',
    image: '',
  },
  {
    title: 'RentManager',
    lens: ['software'],
    description:
      'An Android app I built for a family member to keep track of rental properties, tenants and rent collection.',
    tech: ['React Native', 'Expo'],
    href: '',
    visual: 'phone',
    image: '',
  },
  {
    title: 'WhatsApp Sentiment Explorer',
    lens: ['data'],
    description:
      'Reads an exported chat, labels each message positive, negative or neutral, and charts how the conversation changes over time.',
    tech: ['Python', 'NLTK', 'Pandas', 'Matplotlib'],
    href: 'https://github.com/Rugved1204/WhatsApp-Sentiment-Explorer',
    visual: 'sentiment',
    image: '',
  },
  {
    title: 'Meridian Diagnostics',
    lens: ['software'],
    description:
      'A pathology lab website with multi-test booking, PDF reports generated in the browser and an admin dashboard.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    href: '',
    visual: 'tubes',
    image: '',
  },
  {
    title: "A graphic designer's portfolio",
    lens: ['software', 'marketing'],
    description:
      'A freelance site presenting 27 projects across 13 categories, with a custom lightbox and carousel.',
    tech: ['React', 'TypeScript', 'Framer Motion'],
    href: '',
    visual: 'gallery',
    image: '',
  },
  {
    title: 'This portfolio',
    lens: ['software', 'marketing'],
    description:
      'Built to be found as well as read: structured data, share cards, a generated sitemap, and a view for each kind of role.',
    tech: ['React', 'Vite', 'JSON-LD', 'Technical SEO'],
    href: '',
    visual: 'lines',
    image: '',
  },
]

export const skills = {
  software: ['JavaScript', 'TypeScript', 'React', 'React Native', 'Node.js', 'Express', 'REST APIs', 'Java', 'MongoDB', 'Git', 'Linux'],
  data: ['Python', 'SQL', 'Pandas', 'Power BI', 'DAX', 'Microsoft Fabric', 'ETL / ELT', 'Data validation', 'BigQuery', 'MySQL'],
  marketing: ['Off-page SEO', 'E-commerce SEO', 'SEO content', 'Social media marketing', 'Google Analytics 4', 'Search Console', 'Google Ads', 'WordPress', 'Graphic design', 'Figma'],
}

export const certifications = [
  { name: 'Fabric Analytics Engineer Associate (DP-600)', issuer: 'Microsoft', lens: ['data'], href: '' },
  { name: 'OCI 2025 DevOps Professional', issuer: 'Oracle', lens: ['software'], href: drive('16cfN0V_D6TYmm7Fa7Mm-cph8JtBsyv1Q') },
  { name: 'Database@AWS Architect Professional', issuer: 'Oracle', lens: ['data', 'software'], href: drive('1ttqp6FfEjzHBHMEefdtzr3iN4wZyVG0R') },
  { name: 'OCI Generative AI', issuer: 'Oracle', lens: ['software', 'data'], href: '' },
  { name: 'Google Ads Creative', issuer: 'Google', lens: ['marketing'], href: drive('1cpIHZCgcCW9VrGm85XO_OlqaLYcuEsO9') },
  { name: 'Cybersecurity Entry-level Technician (PCCET)', issuer: 'Palo Alto Networks', lens: ['software'], href: '' },
  { name: 'Google Cloud Arcade (in progress)', issuer: 'Google Cloud', lens: ['software', 'data'], href: socials.cloudSkills },
]

export const virtualInternships = [
  { name: 'Data Analytics using AI-LLMs', issuer: 'VOIS, AICTE', lens: ['data'], href: drive('1ed6y2uz0ovtcIrwmjyReNRBabBX8X2iY') },
  { name: 'AI and Data Analytics', issuer: 'Shell, Edunet', lens: ['data'], href: drive('1oyJT4qI459nQCaQvXAv2ZO3yAV2g3H7X') },
  { name: 'AI: Transformative Learning', issuer: 'Microsoft, SAP', lens: ['data', 'software'], href: drive('1MxhIUgMj5R29L0Ls0mrZ-69I8r7xjvXV') },
  { name: 'Python Full Stack Developer', issuer: 'EduSkills, AICTE', lens: ['software'], href: drive('1UzPOipIXvLPeCrftGxB9qfGNBm3H1-0t') },
  { name: 'Cyber Security', issuer: 'Edunet, AICTE', lens: ['software'], href: drive('1_r5PbltXtlxrbtZzTI34UlhCF9KqC9rW') },
  { name: 'Cybersecurity', issuer: 'Palo Alto Networks', lens: ['software'], href: drive('1FmuCrP9J01MSGQzOaHUWzHYzFwLKRCXO') },
]

export const courses = [
  { name: 'Software and Network Security (93/100)', issuer: 'C-DAC', lens: ['software'], href: drive('1hsA38JW_dqzoT9fJtvDf6-ZkQ-Uo6XFY') },
  { name: 'Gen AI Academy', issuer: 'Google Cloud', lens: ['software', 'data'], href: drive('1r4DhQRSTKTVoLqvkhhZesVXSua4HN1Mx') },
  { name: 'Machine Learning for Data Science', issuer: 'IBM', lens: ['data'], href: drive('1hCEwhXBuatP1TLse-e69S8hzgzB27Nh0') },
  { name: 'Cloud Computing (AWS)', issuer: 'IIT Kanpur', lens: ['software', 'data'], href: drive('1eVBTx7Ki3MxGl-RUdNXuNWgus5bXRMeP') },
]

export const achievements = [
  { title: 'Smart India Hackathon finalist', text: 'Reached the national finals.' },
  { title: 'Paper: AI-powered academic timetable scheduler', text: 'Published research.' },
  { title: 'Paper: cybersecurity challenges faced by SMBs', text: 'Published research.' },
]

export const education = [
  { degree: 'B.E. Computer Engineering', school: 'Ajeenkya DY Patil School of Engineering, Pune', period: '2022 – 2026', score: '9.10 CGPA' },
  { degree: 'Higher Secondary (HSC)', school: 'Creative Public School and Jr. College, Pune', period: '2022', score: '77.33%' },
  { degree: 'Secondary School (SSC)', school: 'Sant Dnyaneshwar English Medium School, Pune', period: '2020', score: '87.40%' },
]

export const languages = 'English, German (A1), Hindi and Marathi'

export const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'background', label: 'Background' },
  { id: 'contact', label: 'Contact' },
]

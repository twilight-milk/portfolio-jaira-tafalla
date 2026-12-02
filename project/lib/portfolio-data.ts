export type SectionId =
  | 'profile'
  | 'overview'
  | 'education'
  | 'internship'
  | 'projects'
  | 'technical'
  | 'soft-skills'
  | 'certificates'

export const sections: ReadonlyArray<{ id: SectionId; label: string }> = [
  { id: 'profile', label: 'Profile' },
  { id: 'overview', label: 'Overview' },
  { id: 'education', label: 'Education' },
  { id: 'internship', label: 'Internship' },
  { id: 'projects', label: 'Projects' },
  { id: 'technical', label: 'Technical' },
  { id: 'soft-skills', label: 'Soft skills' },
  { id: 'certificates', label: 'Certificates' },
]

export const profile = {
  name: 'Jaira Mae M. Tafalla',
  headline: 'Computer Science graduate',
  email: 'jaimaetafalla@gmail.com',
  location: 'Cavite, Philippines',
  linkedinUrl: 'https://www.linkedin.com/in/jaira-tafalla',
  linkedinLabel: 'linkedin.com/in/jaira-tafalla',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61593930399983',
  facebookLabel: 'facebook.com/profile.php?id=61593930399983',
}

export const overview = {
  summary:
    'Computer Science graduate with internship experience in software quality assurance, UAT, test case execution, defect tracking, and technical documentation. Experienced in developing web-based applications involving AI, machine learning, and API integration through academic projects. Strong in problem-solving, documentation, collaboration, and process analysis, with hands-on experience using Microsoft Excel and productivity tools.',
  focusAreas: [
    'Software Quality Assurance',
    'UAT',
    'Defect Tracking',
    'Technical Documentation',
    'Web Development',
    'AI and Machine Learning',
    'API Integration',
  ],
}

export const education = {
  degree: 'BS in Computer Science',
  imageSrc: '/images/education/graduation.png',
  imageAlt:
    'Jaira Mae M. Tafalla holding a bouquet at her graduation, captioned LPU - Cavite, Bachelor of Science in Computer Science',
  school: 'Lyceum of the Philippines University - Cavite',
  location: 'General Trias, Cavite',
  date: 'August 2026',
  coursework: [
    'Artificial Intelligence',
    'Data Structures and Algorithms',
    'Database Management',
    'Software Development',
    'Software Engineering',
    'Software Testing and Quality Assurance',
    'Web Development',
  ],
}

export type Internship = {
  role: string
  company: string
  location: string
  addressUrl: string
  period: string
  details: string[]
  photos: ReadonlyArray<{ src: string; alt: string }>
}

export const internships: Internship[] = [
  {
    role: 'Quality Assurance Specialist',
    company: 'NOAH Business Applications',
    location: 'Makati, Philippines',
    addressUrl: 'https://www.google.com/maps/search/?api=1&query=NOAH+Business+Applications+Makati+Philippines',
    period: 'June 2025 - August 2025',
  details: [
  'Prepared and organized Excel-based test cases using provided templates before system testing.',
  'Executed software testing procedures to identify bugs, errors, and system inconsistencies.',
  'Documented test results, defects, and findings with screenshots and supporting evidence.',
  'Performed quality checks to help ensure system functionality and reliability.',
  'Prepared and submitted system testing documentation to the Financial Consolidation Department.',
  'Collaborated with the team to support software quality assurance and testing activities.',
  ],
    photos: [
      {
        src: '/images/internship/boardroom.jpg',
        alt: 'NOAH Business Applications boardroom with a long oval table and black leather chairs',
      },
      {
        src: '/images/internship/team.jpg',
        alt: 'Jaira Mae M. Tafalla and team members gathered around the boardroom table',
      },
    ],
  },
]

export type Project = {
  title: string
  subtitle?: string
  date: string
  description: string
  tags: string[]
  linkUrl: string
  imageUrl?: string
  altText?: string
  images?: ReadonlyArray<{ src: string; alt: string }>
  isMainProject?: boolean
  linkLabel?: string
  role?: string
  skillNote?: string
  referenceLinks?: ReadonlyArray<{ label: string; url: string }>
}

export const projects: Project[] = [
  {
    title: 'DengueGuard',
    subtitle: 'Dengue Surveillance Platform',
    role: 'Team Lead, Thesis Project I & II',
    date: 'June 2026',
    description:
      'DengueGuard is an innovative dengue surveillance platform that utilizes predictive analytics and geospatial analysis to assist health officials in identifying high-risk areas, improving resource planning, and strengthening dengue outbreak prevention and response efforts.',
    tags: ['Thesis Project', 'Predictive Analytics', 'Geospatial Analysis', 'Machine Learning'],
    linkUrl: 'https://www.facebook.com/share/p/14zJZeoE25S',
    linkLabel: 'View on Facebook',
    isMainProject: true,
    skillNote:
      'As Team Lead, I applied project management by planning, organizing, and overseeing resources to achieve specific goals within a set timeline and budget.',
    referenceLinks: [
      {
        label: 'Project management reference (spreadsheet)',
        url: 'https://docs.google.com/spreadsheets/d/1YmNA1CijjCulQFmfAtV4vN7BlR-vAjTVH-RJ7_MObT0/edit?usp=sharing',
      },
    ],
    images: [
      {
        src: '/images/projects/dengueguard/poster.webp',
        alt: 'DengueGuard research poster covering methodology, system architecture, conclusions, and recommendations',
      },
      {
        src: '/images/projects/dengueguard/tarpaulin.png',
        alt: 'DengueGuard technology transfer tarpaulin for the Bacoor City dengue early warning and surveillance system, June 2026',
      },
      {
        src: '/images/projects/dengueguard/logo.jpg',
        alt: 'DengueGuard logo: a white mosquito on a blue background',
      },
      {
        src: '/images/projects/dengueguard/technology-transfer-group.jpg',
        alt: 'Team holding the DengueGuard banner during the technology transfer',
      },
      {
        src: '/images/projects/dengueguard/team-review.jpg',
        alt: 'Team members reviewing the DengueGuard system on a laptop at the PESU office',
      },
      {
        src: '/images/projects/dengueguard/signing-opho.jpg',
        alt: 'OPHO Cavite staff member signing documents at a desk during the DengueGuard turnover',
      },
      {
        src: '/images/projects/dengueguard/handover-donation.jpg',
        alt: 'Official signing a deed of donation at a government office counter during the DengueGuard turnover',
      },
    ],
  },
  {
    title: 'Diabetes Risk Scanner',
    date: 'December 2025',
    description:
      'Built a website that evaluates diabetes risk using user biometrics and clinical indicators, combining data analysis and predictive modeling with a user-friendly frontend to provide fast and accessible risk assessments.',
    tags: ['Software and Website Development', 'Project Management', 'Machine Learning'],
    linkUrl: 'https://csel.vercel.app/',
  },
  {
    title: 'Pokechat',
    subtitle: 'Customized Chatbot',
    date: 'May 2025',
    description:
      'Built a conversational web platform featuring AI-driven Pokémon characters, with prompt engineering and API integration to generate character-specific responses and create a more engaging and interactive user experience.',
    tags: [
      'Software and Website Development',
      'Project Management',
      'Software Testing',
      'Artificial Intelligence',
    ],
    linkUrl: 'https://pokechat-kappa.vercel.app/',
  },
  {
    title: 'Looksy',
    subtitle: 'Face Recognition Website',
    date: 'February 2025',
    description:
      'Built a website for real-time object and face detection and recognition, implementing facial embedding and profile matching to support accurate identification and improve the overall performance and functionality of the system.',
    tags: ['Software and Website Development', 'Machine Learning'],
    linkUrl: 'https://face-recognition-theta-beryl.vercel.app/',
  },
]

export const technicalSkillGroups: ReadonlyArray<{ category: string; skills: string[] }> = [
  {
    category: 'Software Quality Assurance',
    skills: ['Test Case Preparation', 'Software Testing', 'Bug Identification', 'Defect Tracking', 'UAT'],
  },
  {
    category: 'Project Coordination',
    skills: ['Project Planning', 'Task Management', 'Document Management', 'Issue Tracking'],
  },
  {
    category: 'Office & Collaboration',
    skills: ['Microsoft 365', 'Google Workspace', 'Notion', 'Microsoft Teams', 'WPS Office', 'Zoom'],
  },
  {
    category: 'Technical & Design',
    skills: ['Technical Documentation', 'Flowcharting', 'Wireframing', 'Microsoft Visio', 'Canva', 'Figma'],
  },
  {
    category: 'Programming & Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'Java', 'SQL'],
  },
]

export const softSkills: string[] = [
  'Reviews test results and system behavior to identify issues, analyze findings, and support defect resolution.',
  'Continuously develops technical knowledge by learning and adapting to new tools and technologies.',
  'Collaborates with team members while maintaining clear communication and working toward shared project goals.',
]

export type CertificateScore = {
  label: string
  value: string
}

export type Certificate = {
  title: string
  issuer?: string
  date?: string
  file?: string
  scores?: ReadonlyArray<CertificateScore>
  validUntil?: string
}

export const certificates: ReadonlyArray<Certificate> = [
  {
    title: 'Certified AI Amplified Scholar',
    issuer: 'InnoVision',
    date: 'February 23, 2026',
    file: '/certificates/certified-ai-amplified-scholar-innovision.pdf',
  },
  {
    title: 'Certified Artificial Intelligence Professional (CAIP)',
    date: 'March 27, 2026',
    file: '/certificates/certified-artificial-intelligence-professional-caip.pdf',
  },
  {
    title: 'Certificate of Appreciation: CyberSafety Seminar',
    issuer: 'RCQC MediaTech and Marilabs',
    date: 'April 28, 2025',
    file: '/certificates/cybersafety-seminar-appreciation.pdf',
  },
  {
    title: 'Certificate of Attendance: Innovision 2026',
    issuer: 'Philippines Coding Camp',
    date: 'February 19, 2026',
    file: '/certificates/innovision-2026-attendance.pdf',
  },
  {
    title: 'Certificate of Completion: IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    date: 'September 22, 2026',
    file: '/certificates/it-customer-support-basics-cisco.pdf',
  },
  {
    title: 'Certificate of Completion: Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: 'May 28, 2025',
    file: '/certificates/networking-basics-cisco.pdf',
  },
  {
    title: 'Certificate of Completion: NOAH Business Applications',
    issuer: 'NOAH Business Applications',
    date: 'August 1, 2025',
    file: '/certificates/noah-business-applications-completion.pdf',
  },
  {
    title: 'Certificate of Completion: SAP Business One',
    issuer: 'Erudite',
    date: 'December 20, 2024',
    file: '/certificates/sap-business-one-completion.pdf',
  },
  {
    title: 'Certificate of Participation: CyberJump Seminar',
    issuer: 'Lyceum of the Philippines University – Cavite',
    date: 'October 6, 2025',
    file: '/certificates/cyberjump-seminar-participation.pdf',
  },
  {
    title: 'Certificate of Participation: Genesis: Expanding Horizons',
    issuer: 'CCS Student Government',
    date: 'September 19, 2025',
    file: '/certificates/genesis-expanding-horizons-participation.pdf',
  },
  {
    title: 'Certificate of Participation: TechTalk IT',
    date: 'May 14, 2024',
    file: '/certificates/techtalk-it-participation.pdf',
  },
  {
    title: 'TOEIC Listening and Reading Score Report',
    issuer: 'ETS, LPU - Cavite',
    date: 'March 28, 2026',
    scores: [
      { label: 'Listening', value: '390 / 495' },
      { label: 'Reading', value: '325 / 495' },
      { label: 'Total', value: '715' },
    ],
    validUntil: 'March 28, 2029',
  },
]

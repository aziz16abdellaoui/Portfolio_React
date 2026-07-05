// src/constants.js

import portfolioImage from './assets/portfolio.png';
import appointmentManagerImage from './assets/appointment-manager.png';
import f1CarRacingImage from './assets/f1-car-racing.png';
import loginPageImage from './assets/login-page.png';
import realTimeObjectDetectionImage from './assets/real-time-object-detection.png';
import nategImage from './assets/nateg.png';
import sndpImage from './assets/sndp.png';

export const name = 'Mohamed Aziz Abdellaoui';

// Professional Summary
export const summary = {
    title: 'Junior Cybersecurity Analyst | Security Automation & AI',
    description: 'Recent Information Technology graduate from ENET’Com targeting junior Cybersecurity Analyst, SOC Analyst, and Security Automation roles. I build vulnerability scanning platforms, SOC-style monitoring dashboards, and automated security workflows, combining practical Python/Linux/networking skills with a SOC-ready, automation-first mindset.',
    location: 'Ariana, Tunisia',
    email: 'azizabdellewi@gmail.com',
    phone: '+216 52 881 966',
    linkedin: 'https://www.linkedin.com/in/abdellaoui-mouhamed-aziz/',
    github: 'https://github.com/aziz16abdellaoui',
    twitter: 'https://x.com/azizAbdellaou20'
};

// Skills & Technologies (aligned with current CV)
export const skills = {
    development: ['Python (Flask)', 'JavaScript (React.js)', 'Java', 'PHP', 'RESTful APIs'],
    security: ['Vulnerability Assessment', 'Penetration Testing', 'Web Application Security', 'SOC Monitoring', 'IDS Alerting (Snort/Suricata)', 'CVSS Scoring', 'Incident Response Support', 'Risk Assessment'],
    dataAndBI: ['SQL', 'MySQL', 'Power BI', 'Data Visualization', 'Data Cleaning', 'Web Scraping'],
    cloudAndTools: ['Azure', 'AWS (S3, VPC, CloudFront)', 'Kali Linux', 'Nmap', 'Burp Suite', 'Wireshark', 'Metasploit', 'Nikto', 'Git', 'Linux', 'VS Code', 'Postman']
};

// Education
export const education = [
    {
        institution: 'National School of Electronics and Telecommunications of Sfax (ENET’Com)',
        degree: 'Bachelor’s Degree in Information Technology',
        field: 'Information Technology',
        duration: '2022 - 2026',
        description: 'Graduated. Focused on cybersecurity, security automation, and IT fundamentals.',
        achievements: [
            'President, ARSII Club (Jan 2026 - May 2026)',
            'IEEEXtreme 18.0: 1st place, IEEE ENET’Com',
            'Reply Challenge: Rank 155',
        ]
    }
];

// Enhanced Experience with more details (matches CV exactly, most recent first)
export const experiences = [
    {
        company: 'Amaris Consulting',
        role: 'End of Studies Intern (PFE) – Security Automation & Data Monitoring',
        duration: 'Feb 2026 - Jun 2026',
        type: 'End of Studies Internship',
        logo: sndpImage,
        points: [
            'Automated intervention-security workflows using Python data collection and web scraping pipelines, reducing manual monitoring effort across the end-to-end PFE platform',
            'Engineered SOC-style dashboards using KPI tracking and cyber monitoring views, improving visibility across 3 operational areas: data collection, alerting, and reporting',
            'Integrated secure API handling, role-based access control, and data integrity checks across automation components, hardening 3 core security controls',
            'Applied Agile Scrum methodology across sprint planning, daily standups, and iterative delivery cycles for the PFE platform'
        ],
        skills: ['Python', 'Flask', 'Power BI', 'SQL', 'REST APIs', 'Git', 'Agile Scrum'],
    },
    {
        company: 'Defensy',
        role: 'Security Intern',
        duration: 'Jul 2025',
        type: 'Cybersecurity Internship',
        logo: sndpImage,
        points: [
            'Developed a Python/Flask vulnerability detection platform with 10+ scanning modules, expanding automated assessment coverage for web security checks',
            'Scanned 25+ subdomains using automated reconnaissance and vulnerability testing methods, producing prioritized remediation reports for discovered risks',
            'Triaged findings with CVSS scoring and IDS alert hooks, improving risk classification across 3 areas: exploitability, severity, and remediation priority'
        ],
        skills: ['Python', 'Flask', 'Nmap', 'Nikto', 'Burp Suite', 'Snort/Suricata', 'CVSS', 'Kali Linux', 'Git'],
    },
    {
        company: 'AGIL TUNISIE',
        role: 'Intern – Payment Systems Infrastructure',
        duration: 'Jul 2023',
        type: 'Internship',
        logo: sndpImage,
        points: [
            'Monitored payment-system infrastructure using network security observation practices, supporting secure operations for a critical business environment',
            'Supported deployment and verification of secure IT infrastructure controls, strengthening availability and security awareness across payment workflows'
        ],
        skills: ['Network Security', 'IT Infrastructure', 'Payment Systems', 'Linux', 'Monitoring', 'Documentation'],
        url: 'https://www.linkedin.com/company/agil-tunisie/about/',
    },
];

// Associative activities & competitions (kept separate from professional experience)
export const activities = [
    {
        role: 'President',
        organization: 'ARSII Club, ENET’Com',
        duration: 'Jan 2026 - May 2026',
        logo: nategImage,
    },
    {
        role: 'Vice President',
        organization: 'North American Tunisian Engineers Group (NATEG)',
        duration: 'Jan 2023 - Jan 2024',
        logo: nategImage,
        url: 'https://www.linkedin.com/company/north-american-tunisian-engineers-group-nateg/about/',
    },
    {
        role: 'Football Captain',
        organization: 'ENET’Com',
        duration: '2023 - 2025',
        logo: nategImage,
    },
];

export const competitions = [
    'IEEEXtreme 18.0 — 1st place, IEEE ENET’Com',
    'Reply Challenge — Rank 155',
    'We-Spice — 2nd place',
    'Duathlon — 1st place',
];

// Certifications & Achievements (from CV)
export const achievements = [
    {
        title: 'Check Point Endpoint Security',
        issuer: 'Cisco',
        date: 'Apr 2026',
    },
    {
        title: 'OPSWAT ICIP',
        issuer: 'OPSWAT',
        date: 'Apr 2026',
    },
    {
        title: 'Network Defense',
        issuer: 'Cisco',
        date: 'Jan 2026',
    },
    {
        title: 'Ethical Hacker',
        issuer: 'Cisco',
        date: 'Aug 2025',
    },
    {
        title: 'Introduction to Cybersecurity',
        issuer: 'Cisco',
        date: 'Aug 2025',
    },
    {
        title: 'CCNA Intro',
        issuer: 'Cisco',
        date: 'May 2025',
    },
    {
        title: 'Cybersecurity Fundamentals',
        issuer: 'Coursera',
        date: 'Nov 2025',
    },
    {
        title: 'AWS VPC',
        issuer: 'Coursera',
        date: 'Apr 2025',
    },
    {
        title: 'AWS CloudFront',
        issuer: 'Coursera',
        date: 'Apr 2025',
    },
    {
        title: 'NVIDIA Disaster Risk Monitoring',
        issuer: 'NVIDIA',
        date: 'Jan 2026',
    },
    {
        title: 'Generative AI with Diffusion Models',
        issuer: 'NVIDIA',
        date: 'Apr 2024',
    },
];

export const projects = [
  {
    title: 'Modern Portfolio Website',
    description: 'A responsive, performance-optimized portfolio website built with modern React. Features lazy loading, error boundaries, SEO optimization, and smooth animations. Deployed on Heroku with CI/CD integration.',
    image: portfolioImage,
    git: 'https://github.com/aziz16abdellaoui/portfolio',
    live: 'https://mohamedazizabdellaoui.dev/', // Will be live after DNS setup
    technologies: ['React 18', 'TailwindCSS', 'Framer Motion', 'Three.js', 'Heroku'],
    features: [
      'Responsive design with mobile-first approach',
      'Performance optimized with lazy loading',
      'SEO friendly with meta tags and structured data',
      'Contact form integration with EmailJS',
      'Smooth animations and 3D graphics'
    ]
  },
  {
    title: 'Healthcare Appointment Manager',
    description: 'A comprehensive appointment management system designed to streamline scheduling between doctors and patients. Features real-time availability, automated reminders, and patient history management.',
    image: appointmentManagerImage,
    git: 'https://github.com/aziz16abdellaoui/Appointment-Manager',
    technologies: ['Python', 'Django', 'SQLite', 'HTML/CSS', 'JavaScript'],
    features: [
      'Patient registration and profile management',
      'Doctor availability scheduling system',
      'Automated appointment reminders',
      'Medical history tracking',
      'Admin dashboard for clinic management'
    ]
  },
  {
    title: 'F1 Racing Game with AI',
    description: 'An immersive Formula 1 racing game with AI-powered opponents. Features realistic physics, multiple racing tracks, and competitive gameplay mechanics with machine learning-based racing intelligence.',
    image: f1CarRacingImage,
    git: 'https://github.com/aziz16abdellaoui/F1-Car-Racing-By-Med-Aziz-Abdellaoui',
    technologies: ['Python', 'Physics Engine', 'AI', 'Machine Learning', 'Game Development'],
    features: [
      'Realistic car physics and handling',
      'Multiple F1 tracks and environments',
      'AI-powered racing opponents',
      'Performance optimization for smooth gameplay',
      'Dynamic weather and time-of-day system'
    ]
  },
  {
    title: 'Secure Authentication System',
    description: 'A robust user authentication and login system with advanced security features including encryption, session management, and multi-factor authentication.',
    image: loginPageImage,
    git: 'https://github.com/aziz16abdellaoui/Login-page',
    technologies: ['Python', 'Flask', 'JWT', 'bcrypt', 'SQLAlchemy'],
    features: [
      'Secure password hashing with bcrypt',
      'JWT token-based authentication',
      'Session management and timeout',
      'Password reset functionality',
      'Rate limiting and security headers'
    ]
  },
  {
    title: 'AI-Powered Object Detection',
    description: 'Real-time object detection system using OpenCV and SSD MobileNet. Capable of identifying and tracking multiple objects simultaneously with high accuracy and optimized performance.',
    image: realTimeObjectDetectionImage,
    git: 'https://github.com/aziz16abdellaoui/Real-Time-Object-Detection-with-OpenCV-and-SSD-MobileNet',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'SSD MobileNet', 'NumPy'],
    features: [
      'Real-time object detection and classification',
      'Multi-object tracking capabilities',
      'Optimized for various hardware configurations',
      'Customizable detection confidence thresholds',
      'Export detection results and analytics'
    ]
  },
];

export const EMAIL_JS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
export const EMAIL_JS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
export const EMAIL_JS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

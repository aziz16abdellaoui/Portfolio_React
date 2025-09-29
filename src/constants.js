// src/constants.js

import portfolioImage from './assets/portfolio.png';
import appointmentManagerImage from './assets/appointment-manager.png';
import loginPageImage from './assets/login-page.png';
import realTimeObjectDetectionImage from './assets/real-time-object-detection.png';
import nategImage from './assets/nateg.png';
import sndpImage from './assets/sndp.png';

export const services = [
    {
        title: "Technology Enthusiast",
        icon: 'https://csgeeek.github.io/web.png',
    },
    {
        title: "AI & machin learning ",
        icon: 'https://csgeeek.github.io/web.png',
    },
    {
        title: "Graphic Designer",
        icon: 'https://csgeeek.github.io/web.png',
    },
];

export const name = 'Mohamed Aziz Abdellaoui';

// Professional Summary
export const summary = {
    title: 'Full Stack Developer & Backend Specialist',
    description: 'Passionate full-stack developer with expertise in building scalable backend systems and modern web applications. I love learning new technologies and creating optimized solutions that make a real impact.',
    location: 'Tunisia',
    email: 'azizabdellewi@gmail.com',
    phone: '+216 XX XXX XXX', // Add your phone number
    linkedin: 'https://www.linkedin.com/in/abdellaoui-mouhamed-aziz/',
    github: 'https://github.com/aziz16abdellaoui',
    twitter: 'https://x.com/azizAbdellaou20'
};

// Skills & Technologies
export const skills = {
    programming: ['Python', 'JavaScript', 'C#', 'Java', 'TypeScript'],
    frontend: ['React', 'HTML5', 'CSS3', 'TailwindCSS', 'Bootstrap', 'Framer Motion'],
    backend: ['Node.js', 'Express.js', 'Django', 'Flask', '.NET'],
    databases: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'],
    tools: ['Git', 'Docker', 'Heroku', 'AWS', 'VS Code', 'Jupyter'],
    design: ['Figma', 'Adobe Photoshop', 'UI/UX Design'],
    cybersecurity: ['Penetration Testing', 'Network Security', 'Ethical Hacking', 'Vulnerability Assessment'],
    machinelearning: ['TensorFlow', 'Scikit-learn', 'OpenCV', 'NLP', 'Data Analysis', 'Pandas'],
    other: ['REST APIs', 'GraphQL', 'Machine Learning', 'Cybersecurity', 'Data Science']
};

// Education
export const education = [
    {
        institution: 'Your University Name', // Update with your actual university
        degree: 'Your Degree', // Update with your actual degree
        field: 'Computer Science / Software Engineering', // Update with your field
        duration: '2020 - 2024', // Update with your actual dates
        description: 'Specialized in software development, algorithms, and system design.',
        achievements: [
            'Relevant coursework in data structures, algorithms, and software engineering',
            'Participated in coding competitions and hackathons',
            'Developed multiple academic projects using various technologies'
        ]
    }
];

// Enhanced Experience with more details
export const experiences = [
    {
        company: 'Defensy Lab',
        role: 'Red Team Intern',
        duration: 'Sep 2025 - Present',
        type: 'Cybersecurity Internship',
        logo: sndpImage, // We'll update this with actual logo later
        points: [
            'Conducted penetration testing and vulnerability assessments on web applications and networks',
            'Performed red team exercises to simulate real-world cyberattacks and identify security weaknesses',
            'Developed custom exploit payloads and attack scenarios using various security tools',
            'Collaborated with blue team to improve defensive security measures and incident response',
            'Documented security findings and provided detailed remediation recommendations',
            'Gained hands-on experience with tools like Metasploit, Burp Suite, Nmap, and Kali Linux'
        ],
        skills: ['Penetration Testing', 'Vulnerability Assessment', 'Ethical Hacking', 'Security Tools', 'Network Security', 'Web Application Security'],
        url: 'https://defensylab.com/', // Update with actual URL if different
    },
    {
        company: 'North American Tunisian Engineers Group (NATEG)',
        role: 'Vice-President',
        duration: 'Jan 2023 - Jan 2024',
        type: 'Leadership Role',
        logo: nategImage,
        points: [
            'Led strategic initiatives and coordinated engineering projects across North America and Tunisia',
            'Managed cross-functional teams and facilitated knowledge sharing between international engineers',
            'Organized technical workshops and networking events for 500+ members',
            'Developed partnerships with industry leaders and academic institutions',
            'Improved organizational efficiency through digital transformation initiatives'
        ],
        skills: ['Leadership', 'Project Management', 'Strategic Planning', 'Cross-cultural Communication'],
        url: 'https://www.linkedin.com/company/north-american-tunisian-engineers-group-nateg/about/',
    },
    {
        company: 'AGIL TUNISIE',
        role: 'Payment Systems Developer',
        duration: 'Jul 2023 - Jul 2023',
        type: 'Internship',
        logo: sndpImage,
        points: [
            'Developed and maintained payment processing systems using C# and .NET framework',
            'Implemented secure transaction protocols and fraud detection mechanisms',
            'Collaborated with senior developers to optimize payment gateway performance',
            'Conducted testing and debugging of financial applications',
            'Gained hands-on experience with banking APIs and payment card industry standards'
        ],
        skills: ['C#', '.NET', 'Payment Systems', 'Security', 'API Development'],
        url: 'https://www.linkedin.com/company/agil-tunisie/about/',
    },
];

// Certifications & Achievements
export const achievements = [
    {
        title: 'React Development Certificate',
        issuer: 'Your Certification Body',
        date: '2024',
        description: 'Advanced React development including hooks, context, and performance optimization'
    },
    {
        title: 'Machine Learning Fundamentals',
        issuer: 'Your Certification Body', 
        date: '2023',
        description: 'Completed comprehensive course on ML algorithms and implementation'
    }
    // Add more certifications as needed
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
    title: 'Aziz Personal Assistant AI',
    description: 'An intelligent personal assistant powered by machine learning algorithms. Features natural language processing, task automation, and personalized recommendations for productivity enhancement.',
    image: appointmentManagerImage,
    git: 'https://github.com/aziz16abdellaoui/aziz-ai-assistant',
    technologies: ['Python', 'TensorFlow', 'NLP', 'Flask', 'OpenAI API'],
    features: [
      'Natural language understanding and processing',
      'Task scheduling and reminder system',
      'Personalized productivity recommendations',
      'Voice recognition and text-to-speech',
      'Machine learning-based habit tracking'
    ]
  },
  {
    title: 'Cybersecurity Threat Detection ML',
    description: 'A machine learning system designed to detect and classify cybersecurity threats in network traffic. Uses advanced ML algorithms to identify malicious patterns and potential security breaches.',
    image: realTimeObjectDetectionImage,
    git: 'https://github.com/aziz16abdellaoui/cybersecurity-ml-detection',
    technologies: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas', 'Network Analysis'],
    features: [
      'Real-time network traffic analysis',
      'Anomaly detection using unsupervised learning',
      'Threat classification with high accuracy',
      'Automated alert system for security incidents',
      'Integration with security information systems'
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
    title: 'Predictive Analytics Dashboard',
    description: 'A comprehensive machine learning dashboard for predictive analytics and data visualization. Implements various ML algorithms for forecasting and pattern recognition across different datasets.',
    image: portfolioImage,
    git: 'https://github.com/aziz16abdellaoui/ml-predictive-dashboard',
    technologies: ['Python', 'Streamlit', 'Plotly', 'Scikit-learn', 'Pandas'],
    features: [
      'Interactive data visualization and exploration',
      'Multiple ML algorithm implementations',
      'Real-time prediction capabilities',
      'Automated model selection and tuning',
      'Export reports and prediction results'
    ]
  },
];

export const EMAIL_JS_SERVICE_ID = 'service_90wb9t5';
export const EMAIL_JS_TEMPLATE_ID = 'template_8l87rew';
export const EMAIL_JS_PUBLIC_KEY = 'pHPjc9RGGkF66r86N';

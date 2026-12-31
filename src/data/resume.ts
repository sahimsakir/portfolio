import type {
  SocialLink,
  SkillCategory,
  ExperienceItem,
  ProjectItem,
  EducationItem,
  CertificationItem,
  AchievementStat,
  VolunteerItem,
} from '@/types';

import profilePhoto from '@/assets/images/profile.jpeg';
import logoJbConnect from '@/assets/images/jbc-favicon.jpg';
import logoAdplay from '@/assets/images/adplay_mobile_logo.jpeg';
import logoNvisio from '@/assets/images/nvisio_solutions_logo.jpeg';
import logoBanglamark from '@/assets/images/banglamark.jpg';
import project1Placeholder from '@/assets/images/project-porfolio-1.png';
import project4Placeholder from '@/assets/images/project-4-placeholder.svg';

export const personal = {
  name: 'Sahim Sakir',
  firstName: 'Sahim',
  title: 'Senior Software Engineer',
  headline: 'Backend & Cloud Engineer building scalable Laravel systems on AWS',
  location: 'Dhaka, Bangladesh',
  email: 'sahimsakir@gmail.com',
  phone: '01516117503',
  photo: profilePhoto,
  summary:
    'I am a dedicated Software Engineer specializing in Laravel and PHP, with expertise in MySQL, MongoDB, AWS, and Docker. I focus on building scalable, high-performance applications while ensuring efficient backend architecture, security, and server management. Proficient in HTML, CSS, and JavaScript, I create seamless user experiences. My skills in cloud deployment and DevOps enhance system efficiency and reliability. Passionate about problem-solving and continuous learning, I thrive on developing innovative, user-friendly solutions.',
  languages: ['Bengali', 'English'],
  resumeUrl: '/resume.pdf',
};

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/sahimsakir', icon: 'github' },
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/sahim-sakir-443459141',
    icon: 'linkedin',
  },
  { label: 'Email', url: 'mailto:sahimsakir@gmail.com', icon: 'email' },
  { label: 'Phone', url: 'tel:+8801516117503', icon: 'phone' },
];

export const skills: SkillCategory[] = [
  {
    category: 'Languages',
    items: [
      { name: 'PHP', percentage: 96 },
      { name: 'JavaScript', percentage: 88 },
      { name: 'Python', percentage: 78 },
      { name: 'TypeScript', percentage: 72 },
    ],
  },
  {
    category: 'Frameworks',
    items: [
      { name: 'Laravel', percentage: 97 },
      { name: 'FastAPI', percentage: 68 },
      { name: 'Bootstrap', percentage: 85 },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML', percentage: 88 },
      { name: 'CSS', percentage: 86 },
      { name: 'JavaScript', percentage: 88 },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MySQL', percentage: 90 },
      { name: 'PostgreSQL', percentage: 72 },
      { name: 'MongoDB', percentage: 85 },
      { name: 'Redis', percentage: 70 },
    ],
  },
  {
    category: 'Cloud',
    items: [
      { name: 'AWS', percentage: 75 },
      { name: 'AWS CDK', percentage: 70 },
    ],
  },
  {
    category: 'DevOps',
    items: [
      { name: 'Docker', percentage: 78 },
      { name: 'CI/CD', percentage: 80 },
      { name: 'Terraform', percentage: 68 },
      { name: 'Nginx', percentage: 74 },
      { name: 'Apache', percentage: 85 },
    ],
  },
  {
    category: 'Version Control',
    items: [{ name: 'Git', percentage: 88 }],
  },
  {
    category: 'Tools',
    items: [
      { name: 'CentOS', percentage: 72 },
      { name: 'Ubuntu', percentage: 74 },
    ],
  },
  {
    category: 'Soft Skills',
    items: [
      { name: 'Problem Solving', percentage: 96 },
      { name: 'System Architecture', percentage: 90 },
      { name: 'Team Collaboration', percentage: 88 },
      { name: 'Agile Delivery', percentage: 85 },
    ],
  },
];

// Featured subset shown as circular progress indicators at the top of the Skills dashboard
export const featuredSkills: { name: string; percentage: number }[] = [
  { name: 'Laravel', percentage: 97 },
  { name: 'PHP', percentage: 96 },
  { name: 'MySQL', percentage: 90 },
  { name: 'AWS', percentage: 75 },
  { name: 'Docker', percentage: 78 },
  { name: 'MongoDB', percentage: 85 },
];

export const experience: ExperienceItem[] = [
  {
    id: 'jbconnect',
    company: 'JB Connect Ltd.',
    logo: logoJbConnect,
    position: 'Senior Lead Software Engineer',
    duration: '06/2024 — Present',
    location: 'Dhaka, Bangladesh',
    summary: [
      'Designed and enhanced system architectures for 10+ large-scale projects, improving scalability and maintainability.',
      'Used Laravel, AWS, Docker and CI/CD to achieve 30% faster deployment cycles.',
      'Work across AWS services including EC2, ECS, S3, RDS, SQS, Lambda and CloudWatch.',
      'Manage containers and infrastructure as code with Docker, AWS CDK and Terraform.',
      'Build RESTful APIs and WebSocket services backed by MySQL, PostgreSQL and Redis.',
    ],
    technologies: [
      'Laravel',
      'PHP',
      'Python',
      'TypeScript',
      'AWS',
      'Docker',
      'Terraform',
      'AWS CDK',
      'MySQL',
      'PostgreSQL',
      'Redis',
    ],
  },
  {
    id: 'adplay',
    company: 'AdPlay Technology Ltd.',
    logo: logoAdplay,
    position: 'Software Engineer',
    duration: '09/2023 — 05/2024',
    location: 'Dhaka, Bangladesh',
    summary: [
      'Built and maintained high-performance backend services using Laravel (8–10) and PHP 7–8 for high-traffic ad-tech platforms.',
      'Designed and optimized RESTful APIs handling millions of ad requests with low latency.',
      'Refactored legacy codebases, reducing technical debt by 30%.',
      'Optimized MySQL and MongoDB queries and indexes, improving data retrieval speed by 40%.',
      'Implemented automated data pipelines and scheduled jobs to process large volumes of ad analytics data.',
      'Integrated third-party ad and real-time bidding (RTB) APIs, improving targeting and fill rates.',
      'Tuned Apache/Nginx and PHP-FPM configurations, cutting response times by 35% and sustaining 99.9% uptime.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'MongoDB', 'AWS', 'Apache', 'Nginx', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 'nvisio',
    company: 'Nvisio Solutions Ltd.',
    logo: logoNvisio,
    position: 'Full Stack Developer',
    duration: '02/2022 — 08/2023',
    location: 'Dhaka, Bangladesh',
    summary: [
      'Built scalable Laravel (5–10) / PHP (5–8) applications serving 100K+ daily users.',
      'Implemented 50+ stored procedures across MongoDB, MySQL and SQL Server to optimize data processing.',
      'Automated database jobs, cutting manual intervention by 40%.',
      'Delivered 100% mobile-responsive UIs with HTML, CSS, JavaScript and Bootstrap.',
      'Expanded a multi-database report-syncing application, reducing sync time by 40%.',
      'Improved server configurations, boosting site speed by 50% and cutting crashes by 30%.',
    ],
    technologies: [
      'Laravel',
      'PHP',
      'MongoDB',
      'MySQL',
      'SQL Server',
      'AWS',
      'Apache',
      'JavaScript',
      'Bootstrap',
    ],
  },
  {
    id: 'banglamark',
    company: 'Banglamark Group Ltd.',
    logo: logoBanglamark,
    position: 'Development & Project Engineer',
    duration: '02/2021 — 02/2022',
    location: 'Dhaka, Bangladesh',
    summary: [
      'Enhanced catalogue-based company and product websites with Laravel, improving engagement by 20%.',
      'Grew a coupon and deals platform, increasing daily transactions by 35%.',
      'Managed the admin panel and front end for an e-commerce platform with 500K+ products.',
      'Built tender-request sites for multiple business units, cutting processing time by 50%.',
    ],
    technologies: ['Laravel', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
];

// Entries marked `draft: true` are never shown on the site. Fill in the real details, then
// delete the `draft` line to publish. The section and nav link appear once one is published.
const allProjects: ProjectItem[] = [
  {
    id: 'ad-serving-backend',
    title: 'Ad-Tech Backend & Reporting',
    context: 'AdPlay Technology',
    description:
      'Backend services and RESTful APIs for high-traffic ad platforms, handling millions of ad requests with low latency.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'MongoDB', 'AWS', 'Nginx'],
    github: null,
    demo: null,
    features: [
      'Query and index tuning that improved data retrieval speed by 40%',
      'Real-time bidding and third-party ad API integrations',
      'Tracking and reporting for advertisers and publishers',
      'Server tuning that cut response times by 35%',
    ],
    featured: true,
  },
  {
    id: 'report-sync',
    title: 'Multi-Database Report Sync',
    context: 'Nvisio Solutions',
    description:
      'Expanded a report-syncing application that brings together data from MongoDB, MySQL and SQL Server on AWS.',
    technologies: ['Laravel', 'MongoDB', 'MySQL', 'SQL Server', 'AWS'],
    github: null,
    demo: null,
    features: ['Reduced data sync time by 40%', 'Worked across three database engines'],
    featured: true,
  },
  {
    id: 'ecommerce-admin',
    title: 'E-Commerce Admin & Storefront',
    context: 'Banglamark Group',
    description:
      'Managed and upgraded the admin panel and front end of an e-commerce platform with 500K+ products.',
    technologies: ['Laravel', 'JavaScript', 'Bootstrap', 'HTML', 'CSS'],
    github: null,
    demo: null,
    features: ['Catalogue of 500K+ products', 'Covered both the admin panel and the front end'],
    featured: false,
  },
  {
    id: 'coupon-platform',
    title: 'Coupon & Deals Platform',
    context: 'Banglamark Group',
    description: 'Expanded a coupon and deals platform and optimized its front-end performance.',
    technologies: ['Laravel', 'JavaScript', 'Bootstrap', 'HTML', 'CSS'],
    github: null,
    demo: null,
    features: ['Increased daily transactions by 35%', 'Optimized front-end performance'],
    featured: false,
  },
  {
    id: 'project-1',
    title: 'PLACEHOLDER — Ad Analytics Platform',
    description:
      'PLACEHOLDER — A high-throughput ad analytics dashboard processing real-time bidding data with automated reporting pipelines. Replace with your real project description.',
    screenshot: project1Placeholder,
    draft: true,
    technologies: ['Laravel', 'MySQL', 'MongoDB', 'AWS', 'Redis'],
    github: null,
    demo: null,
    challenges: 'PLACEHOLDER — describe the hardest technical problem you solved.',
    solution: 'PLACEHOLDER — describe your approach and why it worked.',
    architecture: 'PLACEHOLDER — describe the system architecture (services, queues, DB layout).',
    features: ['PLACEHOLDER feature one', 'PLACEHOLDER feature two', 'PLACEHOLDER feature three'],
    featured: true,
  },
  {
    id: 'project-4',
    title: 'PLACEHOLDER — Infrastructure-as-Code Toolkit',
    description:
      'PLACEHOLDER — A Terraform + AWS CDK toolkit standardizing deployments across environments, cutting release time by 30%. Replace with your real project description.',
    screenshot: project4Placeholder,
    draft: true,
    technologies: ['Terraform', 'AWS CDK', 'Docker', 'CI/CD'],
    github: null,
    demo: null,
    challenges: 'PLACEHOLDER — describe the hardest technical problem you solved.',
    solution: 'PLACEHOLDER — describe your approach and why it worked.',
    architecture: 'PLACEHOLDER — describe the system architecture.',
    features: ['PLACEHOLDER feature one', 'PLACEHOLDER feature two', 'PLACEHOLDER feature three'],
    featured: false,
  },
];

export const projects = allProjects.filter((project) => !project.draft);

export const education: EducationItem[] = [
  {
    id: 'aiub',
    institution: 'American International University-Bangladesh',
    degree: 'Bachelor of Science in Computer Science & Engineering',
    duration: '01/2017 — 06/2020',
    location: 'Dhaka, Bangladesh',
    result: 'CGPA 3.68 / 4.00',
  },
];

export const certifications: CertificationItem[] = [
  { id: 'cert-1', title: 'Certified DevOps Engineering' },
  { id: 'cert-2', title: 'The Ideas Challenge', year: '2018' },
  {
    id: 'cert-3',
    title: 'Hult Prize — Organizing Committee',
    issuer: 'American International University-Bangladesh',
    year: '2018–19',
  },
  {
    id: 'cert-4',
    title: 'Disaster Response Exercise & Exchange (DREE)',
    issuer: 'Ministry of Disaster Management and Relief & Armed Forces Division',
    year: '2019',
    location: 'Dhaka, Bangladesh',
  },
  {
    id: 'cert-9',
    title: 'Search and Rescue Training',
    issuer: 'Bangladesh Red Crescent Society',
    year: '2015',
    location: 'Chattogram, Bangladesh',
  },
  {
    id: 'cert-5',
    title: 'Community Volunteer Training',
    issuer: 'Fire Service and Civil Defense',
    year: '2015',
    location: 'Chattogram, Bangladesh',
  },
  {
    id: 'cert-6',
    title: 'Training of Trainers',
    issuer: 'Red Crescent Youth Chittagong',
    year: '2014',
    location: 'Chattogram, Bangladesh',
  },
  {
    id: 'cert-10',
    title: '4th Divisional Red Crescent Youth Training Camp',
    issuer: 'Bangladesh Red Crescent Society',
    year: '2010',
    location: 'Chattogram, Bangladesh',
  },
  {
    id: 'cert-7',
    title: 'Red Cross & Red Crescent Basic Training',
    issuer: 'Bangladesh Red Crescent Society',
    year: '2007',
    location: 'Chattogram, Bangladesh',
  },
  { id: 'cert-8', title: 'Cyber Crime Awareness Program' },
];

export const volunteering: VolunteerItem[] = [
  {
    id: 'red-crescent',
    role: 'Deputy Chief, Blood & Service',
    organisation: 'Bangladesh Red Crescent Society, Chattogram',
  },
  {
    id: 'fire-service',
    role: 'Community Volunteer',
    organisation: 'Fire Service & Civil Defense, Chattogram',
  },
  {
    id: 't20-world-cup',
    role: 'Medical Officer',
    organisation: 'ICC T20 World Cup 2014, Chattogram',
  },
  {
    id: 'shomoy',
    role: 'General Member',
    organisation: 'AIUB Social Welfare Club Shomoy',
  },
];

export const achievements: AchievementStat[] = [
  { label: 'Years of Experience', value: 5, suffix: '+' },
  { label: 'Large-Scale Projects', value: 10, suffix: '+' },
  { label: 'Companies Worked', value: 4 },
  { label: 'Core Technologies', value: 20, suffix: '+' },
];

export const techStack: string[] = [
  'Laravel',
  'PHP',
  'Python',
  'TypeScript',
  'JavaScript',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'AWS',
  'Docker',
  'Terraform',
  'AWS CDK',
  'Nginx',
  'Apache',
  'Git',
  'CI/CD',
  'FastAPI',
  'Ubuntu',
  'CentOS',
];

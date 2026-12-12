export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  screenshots: { label: string; caption: string; accent: string }[];
  githubUrl: string;
  liveUrl: string;
}

export type SkillLevel = 'Core' | 'Proficient' | 'Familiar';

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    level: SkillLevel;
    note: string;
  }[];
}

export type ExperienceKind = 'work' | 'education' | 'responsibility';

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface PortfolioConfig {
  profile: {
    name: string;
    role: string;
    profileImage: string;
    bio: string;
    background: string;
    location: string;
    phone: string;
    availability: string;
    interests: string[];
    currentFocus: string;
    email: string;
    github: string;
    linkedin: string;
    website: string;
    resumePdf: string;
  };
  resumeStructured: {
    headerName: string;
    location: string;
    phone: string;
    email: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
    portfolioLabel: string;
    portfolioUrl: string;
    education: {
      institution: string;
      period: string;
      degree: string;
      location: string;
    }[];
    technicalSkills: {
      label: string;
      values: string[];
    }[];
    experience: {
      company: string;
      period: string;
      role: string;
      location: string;
      bullets: string[];
    }[];
    projects: {
      name: string;
      url: string;
      tech: string;
      date: string;
      bullets: string[];
    }[];
    responsibilities: {
      organization: string;
      period: string;
      role: string;
      location: string;
    }[];
  };
  projectsSectionLabel: string;
  projects: ProjectItem[];
  skillsSectionLabel: string;
  skillCategories: SkillCategory[];
  experienceSectionLabel: string;
  experience: ExperienceItem[];
  contact: {
    formEndpoint: string;
    responseExpectation: string;
  };
  safariBookmarks: {
    id: string;
    title: string;
    subtitle: string;
    url: string;
    badge: string;
  }[];
}

/**
 * Centralized Portfolio Configuration
 * Populated directly from resume.tex & AshritCV.pdf.
 */
export const PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    name: 'Ashrit Anshuman Pradhan',
    role: 'Web Developer',
    profileImage: '/avatr.jpeg',
    bio: 'Computer Science undergraduate at ITM University Gwalior (2025–2029), Full-Stack Web Developer, Graphic Designer, and Technical Head at ITM Developer Club (IDC).',
    background:
      'Working as a freelance Web Developer and Graphic Designer since May 2025, delivering responsive customized websites for 10+ local business clients and partnering with 3 schools on promotional campaigns and event creatives.',
    location: 'Gwalior, Madhya Pradesh, India',
    phone: '+91 6370205656',
    availability: 'B.Tech CS (2025–2029)',
    interests: [
      'Full-Stack Web Development',
      'AI-Powered Web Tools',
      'Graphic & UI Design',
      'Python & Data Analysis',
    ],
    currentFocus:
      'Building collaborative and AI-assisted web applications with React.js, Tailwind CSS, Firebase, and Express.js while leading technical initiatives at ITM Developer Club (IDC).',
    email: 'ashrit39@gmail.com',
    github: 'https://github.com/ashritanshuman',
    linkedin: 'https://linkedin.com/in/ashritanshuman/',
    website: 'https://ashritai.vercel.app',
    resumePdf: '/AshritCV.pdf',
  },
  resumeStructured: {
    headerName: 'ASHRIT ANSHUMAN PRADHAN',
    location: 'Gwalior, Madhya Pradesh, India',
    phone: '+91 6370205656',
    email: 'ashrit39@gmail.com',
    linkedinLabel: 'linkedin.com/in/ashritanshuman',
    linkedinUrl: 'https://linkedin.com/in/ashritanshuman/',
    githubLabel: 'github.com/ashritanshuman',
    githubUrl: 'https://github.com/ashritanshuman',
    portfolioLabel: 'Portfolio',
    portfolioUrl: 'https://ashritai.vercel.app',
    education: [
      {
        institution: 'ITM University Gwalior',
        period: 'August 2025 – September 2029',
        degree: 'Bachelor of Technology in Computer Science',
        location: 'Gwalior, MP',
      },
    ],
    technicalSkills: [
      { label: 'Languages', values: ['Python', 'Java', 'JavaScript', 'SQL'] },
      { label: 'Developer Tools', values: ['Git', 'GitHub', 'VS Code', 'Docker', 'Linux'] },
      {
        label: 'Technologies/Frameworks',
        values: [
          'React.js',
          'Tailwind CSS',
          'MongoDB',
          'Express.js',
          'Firebase',
          'NumPy',
          'Pandas',
          'Matplotlib',
        ],
      },
    ],
    experience: [
      {
        company: 'Freelancer',
        period: 'May 2025 – Present',
        role: 'Web Developer and Graphic Designer',
        location: 'Gwalior, Madhya Pradesh',
        bullets: [
          'Delivered responsive and customized websites for 10+ local business clients, translating business requirements into functional and user-friendly digital experiences.',
          'Partnered with 3 schools to design promotional campaigns and event creatives, supporting institutional events, student engagement, and outreach initiatives.',
        ],
      },
    ],
    projects: [
      {
        name: 'Study Group Finder',
        url: 'https://sgfphoneix.vercel.app/',
        tech: 'React.js, Tailwind CSS, Firebase',
        date: 'September 2025',
        bullets: [
          'Developed a full-stack student collaboration platform that enables users to discover and connect with study groups based on shared academic interests and learning goals.',
          'Implemented secure user authentication, profile management, group discovery, and group creation workflows to streamline peer-to-peer academic collaboration.',
          'Designed a responsive and intuitive user interface with reusable components, ensuring a consistent experience across desktop and mobile devices.',
          'Integrated real-time cloud data management and authentication to support dynamic user profiles, group information, and scalable application workflows.',
        ],
      },
      {
        name: 'PathGen - Skills Roadmap Generator',
        url: 'https://ashritanshuman.github.io/skill-roadmap-generator/',
        tech: 'HTML, Tailwind CSS, JavaScript',
        date: 'January 2026',
        bullets: [
          'Developed an AI-powered learning roadmap platform that generates structured and personalized learning paths based on users target skills and career roles. Structured learning journeys into progressive stages with curated resources and estimated learning timelines, enabling users to follow goal-oriented technical roadmaps.',
          'Designed skill-based and role-based roadmap discovery for technologies and career paths including Python, React, Docker, DevOps, AI/ML Engineering, and Data Science.',
          'Built a responsive, modern user interface with roadmap exploration, search functionality, dark/light theme support, and intuitive navigation across technical learning paths.',
        ],
      },
      {
        name: 'Skillora AI – AI-Powered Resume Builder',
        url: 'https://skilloraai.vercel.app/',
        tech: 'React.js, Tailwind CSS, OpenRouter AI API Integration',
        date: 'February 2026',
        bullets: [
          'Developed an AI-powered resume-building platform that enables users to create structured and professional resumes through an intuitive, guided interface.',
          'Implemented dynamic resume customization and real-time preview functionality, allowing users to efficiently edit and visualize resume content.',
          'Integrated AI-assisted content generation to help users improve resume sections, refine descriptions, and create impactful, role-specific content.',
        ],
      },
    ],
    responsibilities: [
      {
        organization: 'ITM Developer Club (IDC)',
        period: 'August 2026 – Present',
        role: 'Technical Head',
        location: 'ITM University Gwalior',
      },
    ],
  },
  projectsSectionLabel: '3 Featured Projects',
  projects: [
    {
      id: 'study-group-finder',
      title: 'Study Group Finder',
      category: 'Full-Stack Web',
      year: 'September 2025',
      summary:
        'Full-stack student collaboration platform enabling peers to discover and connect with study groups based on shared academic goals.',
      overview:
        'Developed a full-stack student collaboration platform that enables users to discover and connect with study groups based on shared academic interests and learning goals.',
      problem:
        'Students needed a centralized, streamlined space to discover peers with matching academic goals and organize study groups without friction.',
      solution:
        'Implemented secure authentication, profile management, group discovery, and group creation workflows backed by real-time Firebase cloud data management and reusable responsive UI components.',
      highlights: [
        'Secure user authentication, profile management, group discovery, and group creation workflows.',
        'Responsive and intuitive UI built with reusable React.js & Tailwind CSS components across desktop and mobile.',
        'Real-time cloud data management and authentication supporting dynamic user profiles and scalable workflows.',
      ],
      technologies: ['React.js', 'Tailwind CSS', 'Firebase'],
      screenshots: [
        {
          label: 'Study Group Discovery & Matching',
          caption: 'Filter and discover study groups aligned with shared academic interests.',
          accent: '#0A84FF',
        },
        {
          label: 'Auth & Real-Time Group Workflows',
          caption: 'Cloud-backed user profiles, authentication, and group creation.',
          accent: '#30D158',
        },
      ],
      githubUrl: 'https://github.com/ashritanshuman',
      liveUrl: 'https://sgfphoneix.vercel.app/',
    },
    {
      id: 'pathgen-roadmap',
      title: 'PathGen - Skills Roadmap Generator',
      category: 'AI & EdTech',
      year: 'January 2026',
      summary:
        'AI-powered learning roadmap platform generating progressive, stage-based paths for technical skills and career roles.',
      overview:
        'Developed an AI-powered learning roadmap platform that generates structured and personalized learning paths based on users’ target skills and career roles.',
      problem:
        'Learners exploring roles like Python, React, Docker, DevOps, AI/ML Engineering, and Data Science often lack structured, stage-by-stage guidance with curated resources and timelines.',
      solution:
        'Structured learning journeys into progressive stages with curated resources, estimated timelines, skill- and role-based discovery, search functionality, and dark/light theme support.',
      highlights: [
        'Skill-based and role-based discovery across Python, React, Docker, DevOps, AI/ML Engineering, and Data Science.',
        'Progressive learning stages with curated resources and estimated learning timelines.',
        'Responsive interface with search functionality and dark/light theme support.',
      ],
      technologies: ['HTML', 'Tailwind CSS', 'JavaScript'],
      screenshots: [
        {
          label: 'Personalized Learning Stages',
          caption: 'Goal-oriented roadmaps with curated resources and timeline estimates.',
          accent: '#BF5AF2',
        },
        {
          label: 'Skill & Role Discovery',
          caption: 'Searchable paths with dark and light theme modes.',
          accent: '#5E5CE6',
        },
      ],
      githubUrl: 'https://github.com/ashritanshuman',
      liveUrl: 'https://ashritanshuman.github.io/skill-roadmap-generator/',
    },
    {
      id: 'skillora-ai',
      title: 'Skillora AI – AI-Powered Resume Builder',
      category: 'AI Productivity',
      year: 'February 2026',
      summary:
        'AI-assisted resume-building platform featuring guided section editing, real-time preview, and OpenRouter AI content refinement.',
      overview:
        'Developed an AI-powered resume-building platform that enables users to create structured and professional resumes through an intuitive, guided interface.',
      problem:
        'Crafting role-specific, cleanly formatted resumes with impactful bullet points is time-consuming without live layout feedback and guided content suggestions.',
      solution:
        'Combined dynamic resume customization and real-time preview with OpenRouter AI API integration to assist users in refining descriptions and tailoring role-specific content.',
      highlights: [
        'Guided resume creation interface with dynamic customization.',
        'Real-time preview functionality for instant content editing and visualization.',
        'OpenRouter AI API integration for refining descriptions and role-specific content.',
      ],
      technologies: ['React.js', 'Tailwind CSS', 'OpenRouter AI API Integration'],
      screenshots: [
        {
          label: 'Guided Editor & Live Preview',
          caption: 'Instant visualization while customizing structured resume sections.',
          accent: '#FF9F0A',
        },
        {
          label: 'OpenRouter AI Content Refinement',
          caption: 'AI-assisted bullet improvement tailored to target roles.',
          accent: '#0A84FF',
        },
      ],
      githubUrl: 'https://github.com/ashritanshuman',
      liveUrl: 'https://skilloraai.vercel.app/',
    },
  ],
  skillsSectionLabel: 'Technical Skills (from resume.tex)',
  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      description: 'Core languages used for software, web, and data workflows.',
      items: [
        { name: 'Python', level: 'Core', note: 'Scripting & data analysis' },
        { name: 'JavaScript', level: 'Core', note: 'Frontend & full-stack web' },
        { name: 'Java', level: 'Proficient', note: 'Object-oriented programming' },
        { name: 'SQL', level: 'Proficient', note: 'Relational querying' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      description: 'Component architecture, responsive design, and styling.',
      items: [
        { name: 'React.js', level: 'Core', note: 'Reusable UI components' },
        { name: 'Tailwind CSS', level: 'Core', note: 'Responsive utility styling' },
        { name: 'HTML / CSS', level: 'Core', note: 'Semantic web interfaces' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      description: 'Server-side frameworks, cloud auth, and AI integrations.',
      items: [
        { name: 'Express.js', level: 'Proficient', note: 'REST APIs & Node backend' },
        { name: 'Firebase', level: 'Proficient', note: 'Auth & real-time cloud data' },
        { name: 'OpenRouter AI API', level: 'Proficient', note: 'AI content generation' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data',
      description: 'NoSQL, relational storage, and Python data libraries.',
      items: [
        { name: 'MongoDB', level: 'Proficient', note: 'Document database' },
        { name: 'Firebase Cloud Data', level: 'Proficient', note: 'Real-time cloud sync' },
        { name: 'NumPy / Pandas / Matplotlib', level: 'Familiar', note: 'Data analysis & plotting' },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      description: 'Version control, containers, and OS environments.',
      items: [
        { name: 'Git & GitHub', level: 'Core', note: 'Version control & collaboration' },
        { name: 'VS Code', level: 'Core', note: 'Primary IDE' },
        { name: 'Docker', level: 'Familiar', note: 'Containerization' },
        { name: 'Linux', level: 'Proficient', note: 'CLI & development environment' },
      ],
    },
    {
      id: 'design',
      title: 'Design and Creativity',
      description: 'Client graphics, branding, and visual communication.',
      items: [
        { name: 'Graphic Design', level: 'Core', note: 'Promotional campaigns & creatives' },
        { name: 'Responsive UI Design', level: 'Core', note: 'Desktop & mobile layouts' },
      ],
    },
  ],
  experienceSectionLabel: 'Experience, Education & Leadership',
  experience: [
    {
      id: 'exp-freelance',
      kind: 'work',
      title: 'Web Developer and Graphic Designer',
      organization: 'Freelancer',
      location: 'Gwalior, Madhya Pradesh',
      period: 'May 2025 – Present',
      summary:
        'Delivering responsive customized websites for local businesses and designing promotional campaigns for schools.',
      highlights: [
        'Delivered responsive and customized websites for 10+ local business clients, translating business requirements into functional and user-friendly digital experiences.',
        'Partnered with 3 schools to design promotional campaigns and event creatives, supporting institutional events, student engagement, and outreach initiatives.',
      ],
      tags: ['Web Development', 'Graphic Design', 'Client Delivery'],
    },
    {
      id: 'exp-idc',
      kind: 'responsibility',
      title: 'Technical Head',
      organization: 'ITM Developer Club (IDC)',
      location: 'ITM University Gwalior',
      period: 'August 2026 – Present',
      summary: 'Position of Responsibility leading technical initiatives at ITM Developer Club.',
      highlights: ['Serving as Technical Head for ITM Developer Club (IDC) at ITM University Gwalior.'],
      tags: ['Leadership', 'Developer Community'],
    },
    {
      id: 'exp-edu',
      kind: 'education',
      title: 'Bachelor of Technology in Computer Science',
      organization: 'ITM University Gwalior',
      location: 'Gwalior, MP',
      period: 'August 2025 – September 2029',
      summary: 'Undergraduate degree program in Computer Science.',
      highlights: ['Pursuing B.Tech in Computer Science at ITM University Gwalior.'],
      tags: ['Computer Science', 'B.Tech'],
    },
  ],
  contact: {
    formEndpoint: 'https://formspree.io/f/xoewejdw',
    responseExpectation: 'Typically responds within 24–48 hours.',
  },
  safariBookmarks: [
    {
      id: 'github',
      title: 'GitHub — ashritanshuman',
      subtitle: 'Repositories, code & open-source projects',
      url: 'https://github.com/ashritanshuman',
      badge: 'Code',
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      subtitle: 'Professional profile & connections',
      url: 'https://linkedin.com/in/ashritanshuman/',
      badge: 'Network',
    },
    {
      id: 'website',
      title: 'Personal Portfolio',
      subtitle: 'Live portfolio deployment (ashritai.vercel.app)',
      url: 'https://ashritai.vercel.app',
      badge: 'Web',
    },
    {
      id: 'sgf',
      title: 'Study Group Finder',
      subtitle: 'React.js, Tailwind CSS, Firebase',
      url: 'https://sgfphoneix.vercel.app/',
      badge: 'Project',
    },
    {
      id: 'pathgen',
      title: 'PathGen — Skills Roadmap Generator',
      subtitle: 'HTML, Tailwind CSS, JavaScript',
      url: 'https://ashritanshuman.github.io/skill-roadmap-generator/',
      badge: 'Project',
    },
    {
      id: 'skillora',
      title: 'Skillora AI — Resume Builder',
      subtitle: 'React.js, Tailwind CSS, OpenRouter AI',
      url: 'https://skilloraai.vercel.app/',
      badge: 'Project',
    },
  ],
};

export function isRealUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

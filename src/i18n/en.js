export default {
  meta: {
    title: 'Yassine Ed-Daadoua — Full-Stack Developer · Laravel, React, DevOps',
    description:
      'Portfolio of Yassine Ed-Daadoua — full-stack developer (Laravel, React, DevOps) and Computer Engineering & AI student in Marrakech, Morocco. Available for freelance projects and internships.',
  },
  nav: { about: 'About', work: 'Work', skills: 'Skills', experience: 'Experience', publication: 'Publication', contact: 'Contact' },
  header: {
    skip: 'Skip to content',
    primaryNav: 'Primary Navigation',
    mobileNav: 'Mobile Navigation',
    toggleTheme: 'Toggle color theme',
    themeTitle: 'Switch Dark / Light Mode',
    switchLang: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    available: 'Available for freelance projects & internships',
    role: 'Computer Engineering & AI Student',
    location: 'Marrakech, Morocco',
    title1: 'Full-stack developer.',
    title2: 'Laravel, React & DevOps.',
    text: 'I design and build full-stack web applications, automate containerized Linux infrastructure, and explore applied artificial intelligence. My focus is on clean architecture, maintainable code, and dependable deployment workflows.',
    cv: 'Download CV',
    sculptureHint: 'Drag or move cursor to rotate 3D sculpture',
  },
  about: {
    title: 'About',
    p1: 'Currently pursuing an Engineering Cycle in Artificial Intelligence & Data Science alongside a Master’s degree in Computer Engineering at SUP2I in Marrakech, I approach software engineering with a focus on system reliability, clarity, and maintainability.',
    p2: 'My work spans full-stack web development, DevOps and Linux server automation, and applied artificial intelligence & data science—building structured interfaces, resilient REST APIs, relational data models, and reproducible Docker deployments.',
    tags: ['Software Engineering', 'Full-Stack Development', 'DevOps & Linux', 'AI & Data Science'],
    photoAlt: 'Yassine Ed-Daadoua portrait',
    photoPlace: 'Marrakech, MA',
  },
  work: {
    title: 'Selected Work',
    hint: 'Hover or tap DeployHub for details',
    details: 'Details',
    cardLabel: 'project card',
    screenshot: 'screenshot',
    demo: 'Live demo',
    showMore: 'Show more',
    showLess: 'Show less',
    projects: {
      deployhub: {
        label: 'CI/CD Architecture',
        summary: 'Automated CI/CD pipeline and self-hosted Ubuntu infrastructure with Docker, Nginx SSL, and GitHub Actions.',
        description:
          'An end-to-end automated CI/CD deployment pipeline and self-hosted server infrastructure setup. Streamlines containerized delivery on Ubuntu Server with Nginx SSL reverse proxy, Bash automation, GitHub Actions, and PostgreSQL persistence.',
      },
      'tunisia-invest': {
        label: '3LM Solutions',
        side: '3LM Solutions',
        summary: 'Role-based investor and expert dashboards built with Angular, Spring Boot, and stateless JWT auth.',
        description:
          'Role-based investor and expert dashboards engineered during my full-stack internship. Implemented protected workspace views, reactive RxJS state flows, RBAC guards, and stateless JWT authentication across frontend and backend layers.',
      },
      'learning-platform': {
        label: 'IEEE GAST 2026',
        side: 'IEEE GAST 2026',
        summary: 'License-verified learning platform on Laravel 12 and React 19 — the system behind my IEEE paper.',
        description:
          'Full-stack learning management system with license verification and controlled content access. Designed the MySQL relational schema, Sanctum REST API authentication flow, and React 19 interface behind my IEEE research paper.',
      },
      edumanager: {
        label: 'Academic',
        side: 'Academic',
        summary: 'Flask MVC school management app for student records, enrollments, and grade calculation.',
        description:
          'Clean MVC school management web application built to organize student records, course enrollments, and automated grade calculations with lightweight SQLite relational persistence.',
      },
    },
  },
  skills: {
    title: 'Skills',
    coreLabel: 'Core',
    legend: 'My main stack',
    groupNames: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', data: 'Data & AI' },
  },
  experience: {
    title: 'Experience',
    items: [
      { role: 'Full-Stack Developer Intern', org: '3LM Solutions', description: 'Developed full-stack features and role-based web modules in a remote engineering setup.', period: 'July 2026 – September 2026', place: 'Tunisia — Remote' },
      { role: 'Frontend & Web Developer Intern', org: 'Stryve Solutions', description: 'Built responsive user interfaces and improved frontend component structure for client web platforms.', period: 'July 2025 – October 2025', place: 'Marrakech, Morocco — Hybrid' },
      { role: 'Web Developer Intern', org: 'M CLINIC', description: 'Implemented web modules and supported internal digital workflows and database operations.', period: 'July 2024 – August 2024', place: 'Marrakech, Morocco' },
      { role: 'IT Support Technician Intern', org: 'Radisson Blu Hotel', description: 'Maintained workstation infrastructure, resolved network connectivity issues, and assisted daily IT operations.', period: 'July 2023 – August 2023', place: 'Marrakech, Morocco' },
    ],
  },
  publication: {
    title: 'Scientific Publication',
    venue: 'IEEE GAST 2026',
    link: 'IEEE Xplore',
    paperTitle: '“Conception et évaluation d’une plateforme d’apprentissage sous licence”',
    text: 'Co-authored research presenting the software architecture, license-verification mechanism, and functional evaluation of a controlled-access digital learning platform.',
  },
  education: {
    title: 'Education',
    items: [
      { title: 'Engineering Cycle — Artificial Intelligence & Data Science', school: 'SUP2I', date: 'Expected 2028' },
      { title: 'Master — Computer Engineering', school: 'SUP2I', date: 'Expected 2027' },
      { title: 'Professional Bachelor — Computer Engineering', school: 'ESMA', date: '2025' },
    ],
  },
  contact: {
    title: 'Contact',
    line1: 'Have an interesting idea?',
    line2: 'Let\'s build something.',
    text: 'Available for freelance projects — web apps, dashboards, and deployment setups — as well as software engineering internships and applied AI collaborations. Tell me what you\'re building, by email or on LinkedIn.',
    subject: 'Project inquiry',
    copy: 'Copy Email',
    copied: 'Copied',
  },
  footer: { top: 'Back to top' },
};

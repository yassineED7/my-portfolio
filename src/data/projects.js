import TunisiaInvestDiagram from '../components/work/diagrams/TunisiaInvestDiagram.jsx';
import LearningPlatformDiagram from '../components/work/diagrams/LearningPlatformDiagram.jsx';
import EduManagerDiagram from '../components/work/diagrams/EduManagerDiagram.jsx';

// Texts (label, summary, description) are in src/i18n/*.js under work.projects[id].
// Optional fields: repos ([{ label, href }]), demo (live demo URL), image { src, label }.
export const PROJECTS = [
  {
    id: 'deployhub',
    name: 'DeployHub',
    dot: '#6B71E3',
    stack: 'Docker · Nginx · GitHub Actions',
    image: { src: '/projects/deployhub.png', label: 'Add DeployHub screenshot (16:9)' },
    repos: [{ label: 'GitHub', href: 'https://github.com/yassineED7/deployhub' }],
    tags: ['Docker', 'PostgreSQL', 'Ubuntu Server', 'Bash', 'Nginx', 'GitHub Actions', 'CI/CD'],
  },
  {
    id: 'tunisia-invest',
    name: 'Tunisia Invest Platform',
    dot: '#6B71E3',
    stack: 'Angular · Spring Boot · JWT',
    Diagram: TunisiaInvestDiagram,
    tags: ['Angular', 'Spring Boot', 'JWT', 'RBAC', 'RxJS'],
  },
  {
    id: 'learning-platform',
    name: 'License-Managed Learning Platform',
    dot: '#EB3D35',
    stack: 'Laravel 12 · React 19 · MySQL',
    Diagram: LearningPlatformDiagram,
    compactTitle: true,
    repos: [
      { label: 'Frontend', href: 'https://github.com/yassineED7/license-platform-frontend' },
      { label: 'Backend', href: 'https://github.com/yassineED7/license-platform-backend' },
    ],
    tags: ['Laravel 12', 'React 19', 'Sanctum', 'MySQL', 'REST API'],
  },
  {
    id: 'edumanager',
    name: 'EduManager',
    dot: '#6B71E3',
    stack: 'Python · Flask · SQLite',
    Diagram: EduManagerDiagram,
    tags: ['Python', 'Flask', 'SQLite', 'MVC'],
  },
];

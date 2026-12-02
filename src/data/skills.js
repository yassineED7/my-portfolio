// Group labels live in src/i18n/*.js (t.skills.groupNames[id]).
// Icons: brand ones are in skillIcons.js, the rest are drawn in components/SkillIcon.jsx.
// `core: true` highlights a skill; `names` overrides the label per language.
export const SKILLS = [
  {
    id: 'frontend',
    items: [
      { id: 'react', name: 'React', core: true },
      { id: 'angular', name: 'Angular' },
      { id: 'rxjs', name: 'RxJS' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    items: [
      { id: 'laravel', name: 'Laravel', core: true },
      { id: 'springboot', name: 'Spring Boot' },
      { id: 'flask', name: 'Flask' },
      { id: 'java', name: 'Java', core: true },
      { id: 'rest', name: 'REST APIs', names: { fr: 'API REST' } },
      { id: 'jwt', name: 'JWT & Sanctum' },
    ],
  },
  {
    id: 'devops',
    items: [
      { id: 'docker', name: 'Docker' },
      { id: 'linux', name: 'Linux' },
      { id: 'ubuntu', name: 'Ubuntu Server' },
      { id: 'nginx', name: 'Nginx' },
      { id: 'githubactions', name: 'GitHub Actions' },
      { id: 'cicd', name: 'CI/CD' },
      { id: 'bash', name: 'Bash' },
    ],
  },
  {
    id: 'data',
    items: [
      { id: 'python', name: 'Python', core: true },
      { id: 'postgresql', name: 'PostgreSQL', core: true },
      { id: 'mysql', name: 'MySQL' },
      { id: 'sqlite', name: 'SQLite' },
      { id: 'nosql', name: 'NoSQL' },
      { id: 'bigdata', name: 'Big Data' },
    ],
  },
];

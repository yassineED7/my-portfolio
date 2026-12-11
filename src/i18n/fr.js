export default {
  meta: {
    title: 'Yassine Ed-Daadoua — Développeur Full-Stack · Laravel, React, DevOps',
    description:
      'Portfolio de Yassine Ed-Daadoua — développeur full-stack (Laravel, React, DevOps) et étudiant en génie informatique & IA à Marrakech, Maroc. Disponible pour des missions freelance et des stages.',
  },
  nav: { about: 'À propos', work: 'Projets', skills: 'Compétences', experience: 'Expérience', publication: 'Publication', contact: 'Contact' },
  header: {
    skip: 'Aller au contenu',
    primaryNav: 'Navigation principale',
    mobileNav: 'Navigation mobile',
    toggleTheme: 'Changer le thème de couleur',
    themeTitle: 'Basculer mode sombre / clair',
    switchLang: 'Langue',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
  },
  hero: {
    available: 'Disponible pour missions freelance & stages',
    role: 'Étudiant en génie informatique & IA',
    location: 'Marrakech, Maroc',
    title1: 'Développeur full-stack.',
    title2: 'Laravel, React & DevOps.',
    text: 'Je conçois et développe des applications web full-stack, j’automatise des infrastructures Linux conteneurisées et j’explore l’intelligence artificielle appliquée. Mon approche : une architecture propre, un code maintenable et des déploiements fiables.',
    cv: 'Télécharger le CV',
    sculptureHint: 'Faites glisser ou bougez le curseur pour faire tourner la sculpture 3D',
  },
  about: {
    title: 'À propos',
    p1: 'Actuellement en cycle ingénieur Intelligence Artificielle & Data Science, en parallèle d’un Master en génie informatique à SUP2I (Marrakech), j’aborde le génie logiciel avec un souci constant de fiabilité, de clarté et de maintenabilité.',
    p2: 'Mon travail couvre le développement web full-stack, le DevOps et l’automatisation de serveurs Linux, ainsi que l’IA appliquée & la data science : interfaces structurées, API REST robustes, modèles de données relationnels et déploiements Docker reproductibles.',
    tags: ['Génie logiciel', 'Développement full-stack', 'DevOps & Linux', 'IA & Data Science'],
    photoAlt: 'Portrait de Yassine Ed-Daadoua',
    photoPlace: 'Marrakech, MA',
  },
  work: {
    title: 'Projets sélectionnés',
    hint: 'Survolez ou touchez DeployHub pour les détails',
    details: 'Détails',
    cardLabel: 'carte projet',
    screenshot: 'capture d’écran',
    demo: 'Démo en ligne',
    showMore: 'Voir plus',
    showLess: 'Voir moins',
    projects: {
      deployhub: {
        label: 'Architecture CI/CD',
        summary: 'Pipeline CI/CD automatisé et infrastructure Ubuntu auto-hébergée avec Docker, Nginx SSL et GitHub Actions.',
        description:
          'Pipeline de déploiement CI/CD automatisé de bout en bout et infrastructure serveur auto-hébergée. Simplifie la livraison conteneurisée sur Ubuntu Server avec reverse proxy Nginx SSL, scripts Bash, GitHub Actions et persistance PostgreSQL.',
      },
      'tunisia-invest': {
        label: '3LM Solutions',
        side: '3LM Solutions',
        summary: 'Tableaux de bord investisseurs et experts par rôle, avec Angular, Spring Boot et authentification JWT stateless.',
        description:
          'Tableaux de bord investisseurs et experts basés sur les rôles, développés pendant mon stage full-stack. Espaces de travail protégés, flux d’état réactifs RxJS, guards RBAC et authentification JWT stateless sur le frontend et le backend.',
      },
      'learning-platform': {
        label: 'IEEE GAST 2026',
        side: 'IEEE GAST 2026',
        summary: 'Plateforme d’apprentissage sous licence avec Laravel 12 et React 19 — le système derrière mon article IEEE.',
        description:
          'Système de gestion d’apprentissage full-stack avec vérification de licence et accès contrôlé au contenu. Conception du schéma relationnel MySQL, du flux d’authentification API REST Sanctum et de l’interface React 19 présentés dans mon article IEEE.',
      },
      edumanager: {
        label: 'Académique',
        side: 'Académique',
        summary: 'Application Flask (MVC) de gestion scolaire : dossiers étudiants, inscriptions et calcul des notes.',
        description:
          'Application web MVC de gestion scolaire pour organiser les dossiers étudiants, les inscriptions aux cours et le calcul automatique des notes, avec une persistance relationnelle légère sous SQLite.',
      },
    },
  },
  skills: {
    title: 'Compétences',
    coreLabel: 'Principal',
    legend: 'Ma stack principale',
    groupNames: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', data: 'Data & IA' },
  },
  experience: {
    title: 'Expérience',
    items: [
      { role: 'Stagiaire développeur full-stack', org: '3LM Solutions', description: 'Développement de fonctionnalités full-stack et de modules web par rôle, en équipe d’ingénierie à distance.', period: 'Juillet 2026 – Septembre 2026', place: 'Tunisie — À distance' },
      { role: 'Stagiaire développeur frontend & web', org: 'Stryve Solutions', description: 'Création d’interfaces responsives et amélioration de la structure des composants frontend de plateformes web clientes.', period: 'Juillet 2025 – Octobre 2025', place: 'Marrakech, Maroc — Hybride' },
      { role: 'Stagiaire développeur web', org: 'M CLINIC', description: 'Mise en œuvre de modules web et support des flux numériques internes et des opérations de base de données.', period: 'Juillet 2024 – Août 2024', place: 'Marrakech, Maroc' },
      { role: 'Stagiaire technicien support informatique', org: 'Radisson Blu Hotel', description: 'Maintenance du parc de postes, résolution de problèmes de connectivité réseau et assistance aux opérations IT quotidiennes.', period: 'Juillet 2023 – Août 2023', place: 'Marrakech, Maroc' },
    ],
  },
  publication: {
    title: 'Publication scientifique',
    venue: 'IEEE GAST 2026',
    link: 'IEEE Xplore',
    paperTitle: '« Conception et évaluation d’une plateforme d’apprentissage sous licence »',
    text: 'Recherche co-signée présentant l’architecture logicielle, le mécanisme de vérification des licences et l’évaluation fonctionnelle d’une plateforme d’apprentissage numérique à accès contrôlé.',
  },
  education: {
    title: 'Formation',
    items: [
      { title: 'Cycle ingénieur — Intelligence Artificielle & Data Science', school: 'SUP2I', date: 'Prévu 2028' },
      { title: 'Master — Génie informatique', school: 'SUP2I', date: 'Prévu 2027' },
      { title: 'Licence professionnelle — Génie informatique', school: 'ESMA', date: '2025' },
    ],
  },
  contact: {
    title: 'Contact',
    line1: 'Une idée intéressante ?',
    line2: 'Construisons quelque chose.',
    text: 'Disponible pour des missions freelance — applications web, tableaux de bord et mises en place de déploiement — ainsi que pour des stages en génie logiciel et des collaborations en IA appliquée. Dites-moi ce que vous construisez, par e-mail ou sur LinkedIn.',
    subject: 'Demande de projet',
    copy: 'Copier l’e-mail',
    copied: 'Copié',
  },
  footer: { top: 'Retour en haut' },
};

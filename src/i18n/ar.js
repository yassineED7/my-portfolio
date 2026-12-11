export default {
  meta: {
    title: 'Yassine Ed-Daadoua — مطوّر Full-Stack · Laravel وReact وDevOps',
    description:
      'الملف الشخصي لـ Yassine Ed-Daadoua — مطوّر full-stack (Laravel وReact وDevOps) وطالب في الهندسة المعلوماتية والذكاء الاصطناعي بمراكش، المغرب. متاح لمشاريع العمل الحر وللتدريب.',
  },
  nav: { about: 'نبذة', work: 'الأعمال', skills: 'المهارات', experience: 'الخبرات', publication: 'المنشور', contact: 'تواصل' },
  header: {
    skip: 'انتقل إلى المحتوى',
    primaryNav: 'التنقل الرئيسي',
    mobileNav: 'التنقل في الهاتف',
    toggleTheme: 'تبديل لون السمة',
    themeTitle: 'التبديل بين الوضع الداكن والفاتح',
    switchLang: 'اللغة',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
  },
  hero: {
    available: 'متاح لمشاريع العمل الحر والتدريب',
    role: 'طالب هندسة معلوماتية وذكاء اصطناعي',
    location: 'مراكش، المغرب',
    title1: 'مطوّر Full-Stack.',
    title2: 'Laravel وReact وDevOps.',
    text: 'أصمّم وأبني تطبيقات ويب متكاملة (full-stack)، وأؤتمت البنى التحتية المبنية على Linux والحاويات، وأستكشف الذكاء الاصطناعي التطبيقي. أركّز على بنية نظيفة، وشيفرة سهلة الصيانة، وسير نشر موثوق.',
    cv: 'تحميل السيرة الذاتية',
    sculptureHint: 'اسحب أو حرّك المؤشر لتدوير المجسّم ثلاثي الأبعاد',
  },
  about: {
    title: 'نبذة',
    p1: 'أتابع حالياً دورة المهندسين في الذكاء الاصطناعي وعلوم البيانات بالتوازي مع ماستر في الهندسة المعلوماتية في SUP2I بمراكش، وأتعامل مع هندسة البرمجيات بتركيز على موثوقية الأنظمة ووضوحها وسهولة صيانتها.',
    p2: 'يشمل عملي تطوير الويب full-stack، وDevOps وأتمتة خوادم Linux، والذكاء الاصطناعي التطبيقي وعلوم البيانات: واجهات منظّمة، وواجهات REST API متينة، ونماذج بيانات علائقية، وعمليات نشر Docker قابلة للتكرار.',
    tags: ['هندسة البرمجيات', 'تطوير Full-Stack', 'DevOps وLinux', 'الذكاء الاصطناعي وعلوم البيانات'],
    photoAlt: 'صورة Yassine Ed-Daadoua',
    photoPlace: 'مراكش، المغرب',
  },
  work: {
    title: 'أعمال مختارة',
    hint: 'مرّر المؤشر أو المس DeployHub لعرض التفاصيل',
    details: 'التفاصيل',
    cardLabel: 'بطاقة مشروع',
    screenshot: 'لقطة شاشة',
    demo: 'عرض مباشر',
    showMore: 'عرض المزيد',
    showLess: 'عرض أقل',
    projects: {
      deployhub: {
        label: 'بنية CI/CD',
        summary: 'خط CI/CD آلي وبنية Ubuntu مستضافة ذاتياً باستخدام Docker وNginx SSL وGitHub Actions.',
        description:
          'خط نشر CI/CD آلي من البداية إلى النهاية وإعداد بنية خوادم مستضافة ذاتياً. يبسّط التسليم المعتمد على الحاويات على Ubuntu Server عبر وكيل عكسي Nginx مع SSL وأتمتة Bash وGitHub Actions وتخزين PostgreSQL.',
      },
      'tunisia-invest': {
        label: '3LM Solutions',
        side: '3LM Solutions',
        summary: 'لوحات تحكم للمستثمرين والخبراء حسب الأدوار، باستخدام Angular وSpring Boot ومصادقة JWT بلا حالة.',
        description:
          'لوحات تحكم للمستثمرين والخبراء قائمة على الأدوار طوّرتها خلال تدريبي full-stack: واجهات عمل محمية، وتدفقات حالة تفاعلية بـ RxJS، وحُرّاس RBAC، ومصادقة JWT بلا حالة عبر الواجهة الأمامية والخلفية.',
      },
      'learning-platform': {
        label: 'IEEE GAST 2026',
        side: 'IEEE GAST 2026',
        summary: 'منصة تعلّم مرتبطة بتراخيص باستخدام Laravel 12 وReact 19 — النظام الذي تقوم عليه ورقتي في IEEE.',
        description:
          'نظام إدارة تعلّم full-stack مع التحقق من التراخيص والتحكم في الوصول إلى المحتوى. صمّمت مخطط MySQL العلائقي، وتدفق مصادقة REST API عبر Sanctum، وواجهة React 19 التي تقوم عليها ورقتي البحثية في IEEE.',
      },
      edumanager: {
        label: 'أكاديمي',
        side: 'أكاديمي',
        summary: 'تطبيق Flask بنمط MVC لإدارة المدارس: سجلات الطلبة والتسجيلات وحساب الدرجات.',
        description:
          'تطبيق ويب بنمط MVC لإدارة المدارس، لتنظيم سجلات الطلبة وتسجيلات المقررات وحساب الدرجات آلياً، مع تخزين علائقي خفيف عبر SQLite.',
      },
    },
  },
  skills: {
    title: 'المهارات',
    coreLabel: 'أساسي',
    legend: 'مجموعتي الأساسية',
    groupNames: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', data: 'البيانات والذكاء الاصطناعي' },
  },
  experience: {
    title: 'الخبرات',
    items: [
      { role: 'متدرّب مطوّر Full-Stack', org: '3LM Solutions', description: 'تطوير ميزات full-stack ووحدات ويب قائمة على الأدوار ضمن فريق هندسي عن بُعد.', period: 'يوليوز 2026 – شتنبر 2026', place: 'تونس — عن بُعد' },
      { role: 'متدرّب مطوّر واجهات وويب', org: 'Stryve Solutions', description: 'بناء واجهات مستخدم متجاوبة وتحسين بنية مكوّنات الواجهة الأمامية لمنصات ويب للعملاء.', period: 'يوليوز 2025 – أكتوبر 2025', place: 'مراكش، المغرب — هجين' },
      { role: 'متدرّب مطوّر ويب', org: 'M CLINIC', description: 'تنفيذ وحدات ويب ودعم سير العمل الرقمي الداخلي وعمليات قواعد البيانات.', period: 'يوليوز 2024 – غشت 2024', place: 'مراكش، المغرب' },
      { role: 'متدرّب تقني دعم معلوماتي', org: 'Radisson Blu Hotel', description: 'صيانة أجهزة العمل، وحلّ مشكلات الاتصال بالشبكة، والمساعدة في العمليات اليومية لتقنية المعلومات.', period: 'يوليوز 2023 – غشت 2023', place: 'مراكش، المغرب' },
    ],
  },
  publication: {
    title: 'منشور علمي',
    venue: 'IEEE GAST 2026',
    link: 'IEEE Xplore',
    paperTitle: '« Conception et évaluation d’une plateforme d’apprentissage sous licence »',
    text: 'بحث مشترك يعرض البنية البرمجية وآلية التحقق من التراخيص والتقييم الوظيفي لمنصة تعلّم رقمية ذات وصول مضبوط.',
  },
  education: {
    title: 'التكوين',
    items: [
      { title: 'دورة المهندسين — الذكاء الاصطناعي وعلوم البيانات', school: 'SUP2I', date: 'متوقع 2028' },
      { title: 'ماستر — الهندسة المعلوماتية', school: 'SUP2I', date: 'متوقع 2027' },
      { title: 'إجازة مهنية — الهندسة المعلوماتية', school: 'ESMA', date: '2025' },
    ],
  },
  contact: {
    title: 'تواصل',
    line1: 'لديك فكرة مثيرة؟',
    line2: 'لنبنِ شيئاً معاً.',
    text: 'متاح لمشاريع العمل الحر — تطبيقات ويب، ولوحات تحكم، وإعدادات النشر — إضافة إلى التدريب في هندسة البرمجيات والتعاون في الذكاء الاصطناعي التطبيقي. أخبرني بما تبنيه عبر البريد الإلكتروني أو LinkedIn.',
    subject: 'استفسار عن مشروع',
    copy: 'نسخ البريد',
    copied: 'تم النسخ',
  },
  footer: { top: 'العودة للأعلى' },
};

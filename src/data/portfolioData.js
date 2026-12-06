// Replace this content to personalize the portfolio.
const english = {
  // CHANGE: Your friend's name and role.
  name: 'Hani Alduais',
  title: 'External Auditor, Accountant & Financial Reporting Specialist',
  // CHANGE: Your friend's short introduction/bio.
  bio: 'Detail-oriented finance professional with hands-on experience in external audit, financial reporting, accounting operations, and regulatory compliance.',
  location: 'Riyadh, Saudi Arabia',
  phone: '+966 55 062 4740',
  education: 'Bachelor’s Degree in Accounting, Sana’a University (2019–2022)',
  qualifications: 'Training: Onx Pro ERP, ICDL, Advanced Diploma in English, and Nursing & First Aid.',
  languages: 'Arabic (native) · English (very good)',
  // CHANGE: Your friend's email and social destinations.
  email: 'hanialduais0099@gmail.com',
  socials: [], // Add verified social links here when available.
};

// CHANGE: Add, remove, or rename skills here.
const skills = ['Financial Reporting', 'External Auditing', 'IFRS & ISA', 'VAT & Zakat Compliance', 'ERP Systems', 'Microsoft Excel'];

// CHANGE: Project titles, descriptions, colors, and links.
const projects = [
  {
    title: 'External Auditor',
    company: 'First Financials Co. Chartered Accountants',
    date: 'Jan 2025 – Present',
    description: 'Prepare IFRS financial statements, perform external audits, assess risk and internal controls, and support Zakat and VAT compliance.',
    color: 'violet',
  },
  {
    title: 'General Accountant',
    company: 'Silver Cube Industries for Steel Fabrication',
    date: 'Sep 2024 – Jan 2025',
    description: 'Prepared financial reports, managed AP and AR, completed bank reconciliations, and supported tax, budget, and control improvements.',
    color: 'coral',
  },
  {
    title: 'Assistant Auditor',
    company: 'Mejanni & Co.',
    date: 'Feb 2023 – Jul 2024',
    description: 'Examined financial records, completed analytical reviews and audit tests, evaluated controls, and maintained audit documentation.',
    color: 'blue',
  },
  {
    title: 'Central Exam Coordinator',
    company: 'SEEDS Institute',
    date: 'Sep 2021 – Feb 2023',
    description: 'Coordinated final exams, maintained documentation and archives, and prepared payroll reports, deductions, and bonuses for finance.',
    color: 'violet',
  },
  {
    title: 'EFL Instructor',
    company: 'American National Institute',
    date: 'Feb 2021 – Jul 2021',
    description: 'Taught English to diverse student groups, designed lesson plans, conducted assessments, and supported student development.',
    color: 'coral',
  },
];

export const portfolioContent = {
  en: {
    profile: english,
    skills,
    projects,
    ui: {
      nav: ['About', 'Experience', 'Contact'], hello: 'Hello, I\'m', hero: ['Financial insight with', 'integrity.'], work: 'View Experience',
      aboutLabel: '01 / About me', aboutTitle: 'Accurate reporting. Reliable decisions.', aboutExtra: 'Hani evaluates controls, reviews financial records, and delivers clear analysis that supports sound business decisions.',
      skillsLabel: '02 / Skills', skillsTitle: 'Built on detail and discipline.', experienceLabel: '03 / Experience', experienceTitle: 'Professional experience.', experienceLead: 'Financial reporting, audit work, and accounting operations across diverse engagements.',
      contactLabel: '04 / Contact', contact: ['Have an idea?', 'Let\'s talk.'], languages: 'Languages:', back: 'Back to top ↑', languageButton: 'العربية', home: 'home',
    },
  },
  ar: {
    profile: {
      ...english,
      title: 'مراجع خارجي ومحاسب وأخصائي تقارير مالية',
      bio: 'محترف مالي دقيق يمتلك خبرة عملية في المراجعة الخارجية والتقارير المالية والعمليات المحاسبية والالتزام بالأنظمة.',
      location: 'الرياض، المملكة العربية السعودية',
      education: 'بكالوريوس في المحاسبة، جامعة صنعاء (2019–2022)',
      qualifications: 'الدورات: نظام أونكس برو ERP، الرخصة الدولية لقيادة الحاسب ICDL، دبلوم متقدم في اللغة الإنجليزية، والإسعافات الأولية.',
      languages: 'العربية (اللغة الأم) · الإنجليزية (جيد جداً)',
    },
    skills: ['التقارير المالية', 'المراجعة الخارجية', 'معايير IFRS وISA', 'الالتزام بالزكاة وضريبة القيمة المضافة', 'أنظمة ERP', 'مايكروسوفت إكسل'],
    projects: [
      { ...projects[0], title: 'مراجع خارجي', company: 'شركة فيرست فاينانشلز للمحاسبين القانونيين', date: 'يناير 2025 – حتى الآن', description: 'إعداد القوائم المالية وفقاً لمعايير IFRS، وتنفيذ المراجعات الخارجية، وتقييم المخاطر والرقابة الداخلية، ودعم الالتزام بالزكاة وضريبة القيمة المضافة.' },
      { ...projects[1], title: 'محاسب عام', company: 'شركة سيلفر كيوب لصناعة الهياكل الفولاذية', date: 'سبتمبر 2024 – يناير 2025', description: 'إعداد التقارير المالية، وإدارة الحسابات الدائنة والمدينة، وإجراء التسويات البنكية، ودعم الضرائب والميزانيات وتحسين الضوابط.' },
      { ...projects[2], title: 'مساعد مراجع', company: 'مجاني وشركاه', date: 'فبراير 2023 – يوليو 2024', description: 'فحص السجلات المالية، وإجراء المراجعات التحليلية والاختبارات، وتقييم الضوابط، والمحافظة على وثائق المراجعة.' },
      { ...projects[3], title: 'منسق مركزي للاختبارات', company: 'معهد سيدز', date: 'سبتمبر 2021 – فبراير 2023', description: 'تنسيق الاختبارات النهائية، وحفظ الوثائق والأرشيف، وإعداد تقارير الرواتب والاستقطاعات والمكافآت للإدارة المالية.' },
      { ...projects[4], title: 'مدرس لغة إنجليزية', company: 'المعهد الوطني الأمريكي', date: 'فبراير 2021 – يوليو 2021', description: 'تدريس اللغة الإنجليزية لمجموعات متنوعة، وإعداد الخطط الدراسية، وإجراء التقييمات، ودعم تطوير الطلاب.' },
    ],
    ui: {
      nav: ['نبذة', 'الخبرات', 'تواصل'], hello: 'مرحباً، أنا', hero: ['رؤية مالية بـ', 'نزاهة.'], work: 'عرض الخبرات',
      aboutLabel: '01 / نبذة عني', aboutTitle: 'تقارير دقيقة. قرارات موثوقة.', aboutExtra: 'يقيم هاني الضوابط، ويراجع السجلات المالية، ويقدم تحليلاً واضحاً يدعم قرارات الأعمال السليمة.',
      skillsLabel: '02 / المهارات', skillsTitle: 'خبرة مبنية على الدقة والانضباط.', experienceLabel: '03 / الخبرات', experienceTitle: 'الخبرة المهنية.', experienceLead: 'خبرة في التقارير المالية والمراجعة والعمليات المحاسبية عبر مهام متنوعة.',
      contactLabel: '04 / تواصل', contact: ['لديك فكرة؟', 'لنتحدث.'], languages: 'اللغات:', back: '↑ العودة للأعلى', languageButton: 'English', home: 'الرئيسية',
    },
  },
};

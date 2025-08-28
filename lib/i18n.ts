
export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      modules: 'Modules',
      contact: 'Contact',
    },
    hero: {
      title: 'Boostez votre Affaires avec l\'IA',
      subtitle: 'Expert en intelligence artificielle basé à Alger avec une portée internationale. Je transforme votre PME avec des solutions IA sur mesure : consulting, audit, formation et développement d\'outils IA.',
      talkToAna: 'Parler à Ana',
      requestDemo: 'Demander une démo',
    },
    modules: {
      title: 'Modules Disponibles',
      description: 'Découvrez nos modules avancés pour optimiser vos opérations',
    },
    contact: {
      title: 'Contact',
      description: 'Contactez-nous pour plus d\'informations',
      name: 'Nom',
      email: 'Email',
      message: 'Message',
      send: 'Envoyer',
    },
    admin: {
      login: 'Connexion Admin',
      dashboard: 'Tableau de bord',
      settings: 'Paramètres',
      sections: 'Sections',
      modules: 'Modules',
      posts: 'Articles',
      leads: 'Prospects',
      logout: 'Déconnexion',
      save: 'Sauvegarder',
      cancel: 'Annuler',
      add: 'Ajouter',
      edit: 'Modifier',
      delete: 'Supprimer',
      confirmDelete: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
    },
  },
  en: {
    nav: {
      home: 'Home',
      modules: 'Modules',
      contact: 'Contact',
    },
    hero: {
      title: 'Boost your Business with AI',
      subtitle: 'AI expert based in Algiers with international reach. I transform your SME with custom AI solutions: consulting, audit, training and AI tools development.',
      talkToAna: 'Talk to Ana',
      requestDemo: 'Request Demo',
    },
    modules: {
      title: 'Available Modules',
      description: 'Discover our advanced modules to optimize your operations',
    },
    contact: {
      title: 'Contact',
      description: 'Contact us for more information',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
    },
    admin: {
      login: 'Admin Login',
      dashboard: 'Dashboard',
      settings: 'Settings',
      sections: 'Sections',
      modules: 'Modules',
      posts: 'Posts',
      leads: 'Leads',
      logout: 'Logout',
      save: 'Save',
      cancel: 'Cancel',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      confirmDelete: 'Are you sure you want to delete this item?',
    },
  },
  ar: {
    nav: {
      home: 'الصفحة الرئيسية',
      modules: 'الوحدات',
      contact: 'اتصل بنا',
    },
    hero: {
      title: 'عزز أعمالك بالذكاء الاصطناعي',
      subtitle: 'خبير في الذكاء الاصطناعي مقره الجزائر مع نطاق دولي. أحول شركتك الصغيرة والمتوسطة بحلول الذكاء الاصطناعي المخصصة: الاستشارات، التدقيق، التدريب وتطوير أدوات الذكاء الاصطناعي.',
      talkToAna: 'تحدث مع آنا',
      requestDemo: 'طلب عرض توضيحي',
    },
    modules: {
      title: 'الوحدات المتاحة',
      description: 'اكتشف وحداتنا المتقدمة لتحسين عملياتك',
    },
    contact: {
      title: 'اتصل بنا',
      description: 'تواصل معنا للحصول على مزيد من المعلومات',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال',
    },
    admin: {
      login: 'تسجيل دخول المدير',
      dashboard: 'لوحة التحكم',
      settings: 'الإعدادات',
      sections: 'الأقسام',
      modules: 'الوحدات',
      posts: 'المقالات',
      leads: 'العملاء المحتملون',
      logout: 'تسجيل خروج',
      save: 'حفظ',
      cancel: 'إلغاء',
      add: 'إضافة',
      edit: 'تعديل',
      delete: 'حذف',
      confirmDelete: 'هل أنت متأكد من أنك تريد حذف هذا العنصر؟',
    },
  },
};

export type Language = 'fr' | 'en' | 'ar';
export type TranslationKey = keyof typeof translations.fr;

export const getTranslation = (lang: Language, key: string): string => {
  const keys = key.split('.');
  let value: any = translations[lang];

  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
};

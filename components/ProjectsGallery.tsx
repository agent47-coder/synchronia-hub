'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getTranslation, Language } from '@/lib/i18n';

const ProjectsGallery = () => {
  const [language, setLanguage] = useState<Language>('fr');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }

    const handleLanguageChange = () => {
      const newLang = localStorage.getItem('language') as Language;
      if (newLang) {
        setLanguage(newLang);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const categories = [
    { id: 'all', label: { fr: 'Tous', en: 'All', ar: 'الكل' } },
    { id: 'automation', label: { fr: 'Automatisation', en: 'Automation', ar: 'الأتمتة' } },
    { id: 'analysis', label: { fr: 'Analyse', en: 'Analysis', ar: 'التحليل' } },
    { id: 'chatbot', label: { fr: 'Chatbots', en: 'Chatbots', ar: 'روبوتات المحادثة' } },
    { id: 'vision', label: { fr: 'Vision IA', en: 'AI Vision', ar: 'الرؤية الاصطناعية' } }
  ];

  const projects = [
    {
      id: 1,
      category: 'automation',
      title: {
        fr: 'Automatisation RH pour StartupTech',
        en: 'HR Automation for StartupTech',
        ar: 'أتمتة الموارد البشرية لشركة StartupTech'
      },
      description: {
        fr: 'Système IA de tri automatique des CV et planification d\'entretiens',
        en: 'AI system for automatic CV sorting and interview scheduling',
        ar: 'نظام ذكاء اصطناعي لفرز السير الذاتية تلقائياً وجدولة المقابلات'
      },
      image: 'https://readdy.ai/api/search-image?query=Modern%20office%20workspace%20with%20AI%20automation%20screens%2C%20clean%20professional%20environment%2C%20HR%20recruitment%20dashboard%20with%20data%20visualization%2C%20minimalist%20design%20with%20blue%20and%20white%20corporate%20colors%2C%20professional%20lighting&width=600&height=400&seq=1&orientation=landscape',
      results: {
        fr: '75% gain de temps',
        en: '75% time savings',
        ar: '75% توفير في الوقت'
      },
      tech: ['Machine Learning', 'NLP', 'API Integration'],
      client: 'StartupTech Alger'
    },
    {
      id: 2,
      category: 'analysis',
      title: {
        fr: 'Analyse prédictive des ventes - RetailPlus',
        en: 'Sales Predictive Analysis - RetailPlus',
        ar: 'التحليل التنبؤي للمبيعات - RetailPlus'
      },
      description: {
        fr: 'Prédiction des tendances de vente et optimisation des stocks',
        en: 'Sales trend prediction and inventory optimization',
        ar: 'التنبؤ بتوجهات المبيعات وتحسين المخزون'
      },
      image: 'https://readdy.ai/api/search-image?query=Business%20analytics%20dashboard%20with%20sales%20charts%20and%20graphs%2C%20data%20visualization%20screens%2C%20modern%20retail%20environment%2C%20clean%20workspace%20with%20multiple%20monitors%20showing%20predictive%20analytics%2C%20professional%20blue%20and%20green%20color%20scheme&width=600&height=400&seq=2&orientation=landscape',
      results: {
        fr: '40% réduction des ruptures',
        en: '40% reduction in stockouts',
        ar: '40% تقليل في نفاد المخزون'
      },
      tech: ['Deep Learning', 'Time Series', 'Business Intelligence'],
      client: 'RetailPlus Oran'
    },
    {
      id: 3,
      category: 'chatbot',
      title: {
        fr: 'Assistant client intelligent - EcomMart',
        en: 'Intelligent Customer Assistant - EcomMart',
        ar: 'مساعد العملاء الذكي - EcomMart'
      },
      description: {
        fr: 'Chatbot multilingue avec recommandations personnalisées',
        en: 'Multilingual chatbot with personalized recommendations',
        ar: 'روبوت محادثة متعدد اللغات مع توصيات مخصصة'
      },
      image: 'https://readdy.ai/api/search-image?query=Modern%20e-commerce%20interface%20with%20AI%20chatbot%20conversation%2C%20customer%20service%20dashboard%2C%20multilingual%20chat%20interface%2C%20clean%20web%20design%20with%20chat%20bubbles%20and%20product%20recommendations%2C%20professional%20green%20and%20white%20theme&width=600&height=400&seq=3&orientation=landscape',
      results: {
        fr: '85% satisfaction client',
        en: '85% customer satisfaction',
        ar: '85% رضا العملاء'
      },
      tech: ['GPT Integration', 'Sentiment Analysis', 'Multi-language'],
      client: 'EcomMart Constantine'
    },
    {
      id: 4,
      category: 'vision',
      title: {
        fr: 'Contrôle qualité automatisé - ManufacAI',
        en: 'Automated Quality Control - ManufacAI',
        ar: 'مراقبة الجودة الآلية - ManufacAI'
      },
      description: {
        fr: 'Système de vision par IA pour détection des défauts de production',
        en: 'AI vision system for production defect detection',
        ar: 'نظام رؤية بالذكاء الاصطناعي لكشف عيوب الإنتاج'
      },
      image: 'https://readdy.ai/api/search-image?query=Industrial%20manufacturing%20facility%20with%20AI%20vision%20systems%2C%20quality%20control%20cameras%20and%20sensors%2C%20modern%20factory%20floor%20with%20automated%20inspection%20equipment%2C%20clean%20industrial%20environment%20with%20blue%20and%20silver%20machinery&width=600&height=400&seq=4&orientation=landscape',
      results: {
        fr: '99.2% précision détection',
        en: '99.2% detection accuracy',
        ar: '99.2% دقة في الكشف'
      },
      tech: ['Computer Vision', 'CNN', 'Real-time Processing'],
      client: 'ManufacAI Blida'
    },
    {
      id: 5,
      category: 'automation',
      title: {
        fr: 'Gestion documentaire IA - LegalPro',
        en: 'AI Document Management - LegalPro',
        ar: 'إدارة الوثائق بالذكاء الاصطناعي - LegalPro'
      },
      description: {
        fr: 'Classification et extraction automatique d\'informations juridiques',
        en: 'Automatic classification and extraction of legal information',
        ar: 'التصنيف والاستخراج التلقائي للمعلومات القانونية'
      },
      image: 'https://readdy.ai/api/search-image?query=Professional%20law%20office%20with%20AI%20document%20processing%20systems%2C%20legal%20document%20scanning%20and%20classification%2C%20modern%20legal%20tech%20workspace%2C%20clean%20environment%20with%20organized%20files%20and%20digital%20screens%2C%20professional%20navy%20and%20gold%20colors&width=600&height=400&seq=5&orientation=landscape',
      results: {
        fr: '60% temps de traitement réduit',
        en: '60% reduced processing time',
        ar: '60% تقليل في وقت المعالجة'
      },
      tech: ['OCR', 'Document AI', 'Legal NLP'],
      client: 'LegalPro Annaba'
    },
    {
      id: 6,
      category: 'analysis',
      title: {
        fr: 'Optimisation énergétique - GreenTech',
        en: 'Energy Optimization - GreenTech',
        ar: 'تحسين الطاقة - GreenTech'
      },
      description: {
        fr: 'Prédiction et optimisation de la consommation énergétique',
        en: 'Energy consumption prediction and optimization',
        ar: 'التنبؤ بالاستهلاك الطاقة وتحسينه'
      },
      image: 'https://readdy.ai/api/search-image?query=Modern%20green%20energy%20facility%20with%20AI%20monitoring%20systems%2C%20solar%20panels%20and%20wind%20turbines%2C%20smart%20grid%20control%20center%20with%20energy%20optimization%20dashboards%2C%20eco-friendly%20technology%20environment%2C%20clean%20green%20and%20blue%20design&width=600&height=400&seq=6&orientation=landscape',
      results: {
        fr: '35% économies d\'énergie',
        en: '35% energy savings',
        ar: '35% توفير في الطاقة'
      },
      tech: ['IoT Integration', 'Predictive Analytics', 'Smart Grids'],
      client: 'GreenTech Sétif'
    }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-24 bg-[#0a0f0a]" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            <span className="text-[#00ff87] drop-shadow-[0_0_15px_#00ff87]">
              {language === 'fr' ? 'Projets Clients' : 
               language === 'en' ? 'Client Projects' : 
               'مشاريع العملاء'}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {language === 'fr' ? 'Découvrez comment nous avons transformé les entreprises algériennes avec nos solutions IA innovantes.' : 
             language === 'en' ? 'Discover how we have transformed Algerian businesses with our innovative AI solutions.' : 
             'اكتشف كيف حولنا الشركات الجزائرية بحلول الذكاء الاصطناعي المبتكرة.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`flex flex-wrap justify-center gap-4 mb-12 ${language === 'ar' ? 'space-x-reverse' : ''}`}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 whitespace-nowrap ${
                activeCategory === category.id
                  ? 'bg-[#00ff87] text-black shadow-[0_0_15px_#00ff87]/30'
                  : 'bg-transparent border border-[#00ff87]/30 text-[#00ff87] hover:border-[#00ff87]/60 hover:bg-[#00ff87]/10'
              }`}
            >
              {category.label[language]}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl overflow-hidden hover:border-[#00ff87]/60 transition-all duration-300 hover:shadow-[0_0_30px_#00ff87]/20"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title[language]}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-[#00ff87] text-black text-sm font-semibold rounded-full">
                    {project.results[language]}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <span className="text-sm text-gray-400">
                    {project.client}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-[#00ff87] transition-colors duration-300">
                  {project.title[language]}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description[language]}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-[#00ff87]/10 text-[#00ff87] text-xs rounded-full border border-[#00ff87]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2 text-sm bg-transparent border border-[#00ff87]/40 text-[#00ff87] rounded-2xl hover:bg-[#00ff87]/10 transition-all duration-300 whitespace-nowrap"
                >
                  {language === 'fr' ? 'Voir les détails' : 
                   language === 'en' ? 'View details' : 
                   'عرض التفاصيل'}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#00ff87] mb-2">50+</div>
              <div className="text-gray-300">
                {language === 'fr' ? 'Projets réalisés' : 
                 language === 'en' ? 'Projects completed' : 
                 'مشاريع منجزة'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#00ff87] mb-2">95%</div>
              <div className="text-gray-300">
                {language === 'fr' ? 'Satisfaction client' : 
                 language === 'en' ? 'Client satisfaction' : 
                 'رضا العملاء'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#00ff87] mb-2">15+</div>
              <div className="text-gray-300">
                {language === 'fr' ? 'Villes couvertes' : 
                 language === 'en' ? 'Cities covered' : 
                 'مدن مغطاة'}
              </div>
            </div>
          </div>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-3 bg-[#00ff87] text-black rounded-2xl font-semibold hover:bg-[#00ff87]/90 transition-all duration-300 whitespace-nowrap shadow-[0_0_20px_#00ff87]/30"
          >
            <i className={`ri-rocket-line ${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'}`}></i>
            {language === 'fr' ? 'Démarrer votre projet' : 
             language === 'en' ? 'Start your project' : 
             'ابدأ مشروعك'}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsGallery;

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CodeRainCanvas from '@/components/CodeRainCanvas';
import { getTranslation, Language } from '@/lib/i18n';

export default function ModulesPage() {
  const [language, setLanguage] = useState<Language>('fr');

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('language') as Language;
      if (savedLang) {
        setLanguage(savedLang);
      }
    } catch (e) {
      console.warn('Unable to access localStorage:', e);
    }

    // Écouter les changements de langue
    const handleLanguageChange = () => {
      const newLang = localStorage.getItem('language') as Language;
      if (newLang) {
        setLanguage(newLang);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    window.addEventListener('storage', handleLanguageChange);

    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
      window.removeEventListener('storage', handleLanguageChange);
    };
  }, []);

  const modules = [
    {
      id: 1,
      name: {
        fr: 'Module de Reconnaissance Vocale',
        en: 'Voice Recognition Module',
        ar: 'وحدة التعرف على الصوت'
      },
      description: {
        fr: 'Traitement avancé du langage naturel avec IA intégrée',
        en: 'Advanced natural language processing with integrated AI',
        ar: 'معالجة متقدمة للغة الطبيعية مع ذكاء اصطناعي مدمج'
      },
      status: 'live',
      price: 299,
      featured: true
    },
    {
      id: 2,
      name: {
        fr: 'Système d\'Analyse Prédictive',
        en: 'Predictive Analysis System',
        ar: 'نظام التحليل التنبؤي'
      },
      description: {
        fr: 'Algorithmes de machine learning pour la prédiction en temps réel',
        en: 'Machine learning algorithms for real-time prediction',
        ar: 'خوارزميات التعلم الآلي للتنبؤ في الوقت الفعلي'
      },
      status: 'beta',
      price: 199,
      featured: false
    },
    {
      id: 3,
      name: {
        fr: 'Interface Neuronale',
        en: 'Neural Interface',
        ar: 'واجهة عصبية'
      },
      description: {
        fr: 'Connexion directe cerveau-machine pour le contrôle avancé',
        en: 'Direct brain-machine connection for advanced control',
        ar: 'اتصال مباشر بين الدماغ والآلة للتحكم المتقدم'
      },
      status: 'alpha',
      price: null,
      featured: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'text-green-400 bg-green-400/20';
      case 'beta': return 'text-yellow-400 bg-yellow-400/20';
      case 'alpha': return 'text-orange-400 bg-orange-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0f0a]" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <CodeRainCanvas />
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-[#00ff87] drop-shadow-[0_0_20px_#00ff87] mb-6">
              {getTranslation(language, 'modules.title')}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {getTranslation(language, 'modules.description')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative p-8 bg-gray-900/50 border rounded-2xl hover:border-[#00ff87]/40 transition-all duration-300 group ${
                  module.featured ? 'border-[#00ff87]/60 shadow-[0_0_20px_#00ff87]/20' : 'border-[#00ff87]/20'
                }`}
              >
                {module.featured && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-[#00ff87] text-black text-sm font-semibold rounded-full">
                      {language === 'fr' ? 'Populaire' : language === 'en' ? 'Popular' : 'شائع'}
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(module.status)}`}>
                      {module.status.toUpperCase()}
                    </span>
                    {module.price && (
                      <span className="text-2xl font-bold text-[#00ff87]">
                        ${module.price}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-4">
                  {module.name[language]}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {module.description[language]}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-300">
                    <i className="ri-check-line text-[#00ff87] mr-2"></i>
                    {language === 'fr' ? 'Support 24/7' : language === 'en' ? '24/7 Support' : 'دعم 24/7'}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <i className="ri-check-line text-[#00ff87] mr-2"></i>
                    {language === 'fr' ? 'API Documentation' : language === 'en' ? 'API Documentation' : 'توثيق API'}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <i className="ri-check-line text-[#00ff87] mr-2"></i>
                    {language === 'fr' ? 'Mises à jour régulières' : language === 'en' ? 'Regular Updates' : 'تحديثات منتظمة'}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-2xl font-semibold transition-all duration-300 whitespace-nowrap ${
                    module.status === 'live'
                      ? 'bg-[#00ff87] text-black hover:bg-[#00ff87]/90 shadow-[0_0_20px_#00ff87]/30'
                      : 'bg-gray-700 text-gray-300 cursor-not-allowed'
                  }`}
                  disabled={module.status !== 'live'}
                >
                  {module.status === 'live' 
                    ? (language === 'fr' ? 'Obtenir ce module' : language === 'en' ? 'Get this module' : 'احصل على هذه الوحدة')
                    : (language === 'fr' ? 'Bientôt disponible' : language === 'en' ? 'Coming soon' : 'قريباً')
                  }
                </motion.button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-16"
          >
            <h2 className="text-2xl font-semibold text-white mb-4">
              {language === 'fr' ? 'Besoin d\'un module personnalisé ?' : 
               language === 'en' ? 'Need a custom module?' : 
               'هل تحتاج إلى وحدة مخصصة؟'}
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              {language === 'fr' ? 'Notre équipe peut développer des solutions sur mesure pour vos besoins spécifiques.' : 
               language === 'en' ? 'Our team can develop custom solutions for your specific needs.' : 
               'يمكن لفريقنا تطوير حلول مخصصة لاحتياجاتك المحددة.'}
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-[#00ff87] text-[#00ff87] rounded-2xl hover:bg-[#00ff87] hover:text-black transition-all duration-300 font-semibold whitespace-nowrap"
            >
              <i className="ri-message-3-line mr-2"></i>
              {language === 'fr' ? 'Nous contacter' : language === 'en' ? 'Contact us' : 'اتصل بنا'}
            </motion.a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

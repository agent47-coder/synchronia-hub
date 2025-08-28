'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getTranslation, Language } from '@/lib/i18n';

const Services = () => {
  const [language, setLanguage] = useState<Language>('fr');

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

  const services = [
    {
      icon: 'ri-brain-line',
      title: {
        fr: 'Consulting IA',
        en: 'AI Consulting',
        ar: 'استشارات الذكاء الاصطناعي'
      },
      description: {
        fr: 'Accompagnement stratégique pour intégrer l\'IA dans votre entreprise. Analyse des besoins, feuille de route et recommandations personnalisées.',
        en: 'Strategic guidance to integrate AI into your business. Needs analysis, roadmap and personalized recommendations.',
        ar: 'إرشاد استراتيجي لدمج الذكاء الاصطناعي في عملك. تحليل الاحتياجات وخارطة طريق وتوصيات مخصصة.'
      },
      features: {
        fr: ['Audit IA complet', 'Stratégie d\'implémentation', 'Formation équipes'],
        en: ['Complete AI audit', 'Implementation strategy', 'Team training'],
        ar: ['تدقيق شامل للذكاء الاصطناعي', 'استراتيجية التنفيذ', 'تدريب الفرق']
      }
    },
    {
      icon: 'ri-search-eye-line',
      title: {
        fr: 'Audit IA',
        en: 'AI Audit',
        ar: 'تدقيق الذكاء الاصطناعي'
      },
      description: {
        fr: 'Évaluation complète de votre maturité IA. Identification des opportunités d\'amélioration et des risques potentiels.',
        en: 'Complete assessment of your AI maturity. Identification of improvement opportunities and potential risks.',
        ar: 'تقييم شامل لنضج الذكاء الاصطناعي لديك. تحديد فرص التحسين والمخاطر المحتملة.'
      },
      features: {
        fr: ['Diagnostic complet', 'Plan d\'optimisation', 'Rapport détaillé'],
        en: ['Complete diagnosis', 'Optimization plan', 'Detailed report'],
        ar: ['تشخيص كامل', 'خطة التحسين', 'تقرير مفصل']
      }
    },
    {
      icon: 'ri-graduation-cap-line',
      title: {
        fr: 'Formation IA',
        en: 'AI Training',
        ar: 'تدريب الذكاء الاصطناعي'
      },
      description: {
        fr: 'Programmes de formation adaptés à vos équipes. Du niveau débutant aux techniques avancées d\'IA et machine learning.',
        en: 'Training programs adapted to your teams. From beginner level to advanced AI and machine learning techniques.',
        ar: 'برامج تدريبية مكيفة لفرقك. من المستوى المبتدئ إلى تقنيات الذكاء الاصطناعي والتعلم الآلي المتقدمة.'
      },
      features: {
        fr: ['Sessions personnalisées', 'Cas pratiques réels', 'Certification'],
        en: ['Personalized sessions', 'Real case studies', 'Certification'],
        ar: ['جلسات مخصصة', 'حالات دراسة حقيقية', 'شهادة']
      }
    },
    {
      icon: 'ri-tools-line',
      title: {
        fr: 'Développement d\'outils IA',
        en: 'AI Tools Development',
        ar: 'تطوير أدوات الذكاء الاصطناعي'
      },
      description: {
        fr: 'Création d\'outils IA sur mesure pour automatiser vos processus métier et améliorer votre productivité.',
        en: 'Creation of custom AI tools to automate your business processes and improve your productivity.',
        ar: 'إنشاء أدوات ذكاء اصطناعي مخصصة لأتمتة عمليات عملك وتحسين إنتاجيتك.'
      },
      features: {
        fr: ['Solutions sur mesure', 'Intégration complète', 'Support continu'],
        en: ['Custom solutions', 'Complete integration', 'Ongoing support'],
        ar: ['حلول مخصصة', 'تكامل كامل', 'دعم مستمر']
      }
    }
  ];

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
              {language === 'fr' ? 'Nos Services' : 
               language === 'en' ? 'Our Services' : 
               'خدماتنا'}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {language === 'fr' ? 'Solutions complètes d\'intelligence artificielle pour transformer votre PME et accélérer votre croissance.' : 
             language === 'en' ? 'Complete artificial intelligence solutions to transform your SME and accelerate your growth.' : 
             'حلول ذكاء اصطناعي متكاملة لتحويل شركتك الصغيرة والمتوسطة وتسريع نموها.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative p-8 bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl hover:border-[#00ff87]/60 transition-all duration-300 hover:shadow-[0_0_30px_#00ff87]/20"
            >
              <div className={`flex items-start space-x-4 mb-6 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-[#00ff87]/10 group-hover:bg-[#00ff87]/20 transition-colors duration-300">
                  <i className={`${service.icon} text-2xl text-[#00ff87]`}></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#00ff87] transition-colors duration-300">
                    {service.title[language]}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {service.description[language]}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {service.features[language].map((feature, featureIndex) => (
                  <div key={featureIndex} className={`flex items-center text-gray-300 ${language === 'ar' ? 'justify-end' : ''}`}>
                    <i className={`ri-check-line text-[#00ff87] ${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'}`}></i>
                    {feature}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 w-full py-3 bg-transparent border border-[#00ff87] text-[#00ff87] rounded-2xl hover:bg-[#00ff87] hover:text-black transition-all duration-300 font-semibold whitespace-nowrap"
              >
                {language === 'fr' ? 'En savoir plus' : 
                 language === 'en' ? 'Learn more' : 
                 'اعرف المزيد'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="p-8 bg-gradient-to-r from-[#00ff87]/10 to-[#00ff87]/5 border border-[#00ff87]/30 rounded-2xl">
            <h3 className="text-2xl font-semibold text-white mb-4">
              {language === 'fr' ? 'Prêt à transformer votre entreprise ?' : 
               language === 'en' ? 'Ready to transform your business?' : 
               'جاهز لتحويل عملك؟'}
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              {language === 'fr' ? 'Contactez-nous pour une consultation gratuite et découvrez comment l\'IA peut révolutionner votre activité.' : 
               language === 'en' ? 'Contact us for a free consultation and discover how AI can revolutionize your business.' : 
               'اتصل بنا للحصول على استشارة مجانية واكتشف كيف يمكن للذكاء الاصطناعي أن يحدث ثورة في عملك.'}
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-3 bg-[#00ff87] text-black rounded-2xl font-semibold hover:bg-[#00ff87]/90 transition-all duration-300 whitespace-nowrap shadow-[0_0_20px_#00ff87]/30"
            >
              <i className={`ri-phone-line ${language === 'ar' ? 'ml-2 mr-0' : 'mr-2'}`}></i>
              {language === 'fr' ? 'Consultation gratuite' : 
               language === 'en' ? 'Free consultation' : 
               'استشارة مجانية'}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
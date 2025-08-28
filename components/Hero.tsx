
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getTranslation, Language } from '@/lib/i18n';
import NeonButton from './NeonButton';

const Hero = () => {
  const [language, setLanguage] = useState<Language>('fr');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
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

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 bg-[#0a0f0a] overflow-hidden"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Background AI Images */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full overflow-hidden opacity-20 blur-sm">
          <img 
            src="https://readdy.ai/api/search-image?query=Futuristic%20artificial%20intelligence%20neural%20network%20visualization%20with%20glowing%20blue%20and%20green%20connections%2C%20abstract%20digital%20brain%20patterns%2C%20high-tech%20cyberpunk%20aesthetic%2C%20dark%20background%20with%20neon%20accents%2C%20floating%20data%20particles%20and%20geometric%20shapes&width=256&height=256&seq=bg1&orientation=squarish"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full overflow-hidden opacity-15 blur-sm">
          <img 
            src="https://readdy.ai/api/search-image?query=Abstract%20AI%20technology%20visualization%20with%20flowing%20digital%20streams%2C%20machine%20learning%20algorithms%20represented%20as%20glowing%20geometric%20patterns%2C%20cyberpunk%20neon%20colors%2C%20futuristic%20data%20visualization%2C%20dark%20space%20background%20with%20luminous%20particles&width=192&height=192&seq=bg2&orientation=squarish"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full overflow-hidden opacity-10 blur-sm">
          <img 
            src="https://readdy.ai/api/search-image?query=Holographic%20AI%20interface%20with%20floating%20digital%20elements%2C%20advanced%20artificial%20intelligence%20visualization%2C%20glowing%20circuit%20patterns%2C%20high-tech%20futuristic%20design%2C%20dark%20background%20with%20electric%20blue%20and%20green%20light%20effects&width=128&height=128&seq=bg3&orientation=squarish"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-1/3 left-1/4 w-40 h-40 rounded-full overflow-hidden opacity-12 blur-sm">
          <img 
            src="https://readdy.ai/api/search-image?query=Digital%20transformation%20concept%20with%20AI%20elements%2C%20glowing%20network%20connections%2C%20abstract%20technological%20patterns%2C%20cyberpunk%20aesthetic%20with%20neon%20green%20and%20blue%20colors%2C%20futuristic%20data%20flow%20visualization%2C%20dark%20space%20environment&width=160&height=160&seq=bg4&orientation=squarish"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
        >
          <span className="text-[#50C878] drop-shadow-[0_0_20px_#50C878]">
            {getTranslation(language, 'hero.title')}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
        >
          {getTranslation(language, 'hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className={`flex flex-col sm:flex-row gap-6 justify-center items-center ${language === 'ar' ? 'sm:flex-row-reverse' : ''}`}
        >
          <NeonButton href="https://t.me/anarkia_notifier" variant="primary">
            <i className="ri-telegram-line mr-2"></i>
            {getTranslation(language, 'hero.talkToAna')}
          </NeonButton>
          
          <NeonButton href="/contact" variant="secondary">
            <i className="ri-phone-line mr-2"></i>
            {getTranslation(language, 'hero.requestDemo')}
          </NeonButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="mt-16"
        >
          <div className="w-px h-16 bg-gradient-to-b from-[#50C878] to-transparent mx-auto"></div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#50C878] mt-4"
          >
            <i className="ri-arrow-down-line text-2xl"></i>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
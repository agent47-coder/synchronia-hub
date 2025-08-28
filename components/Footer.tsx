
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getTranslation, Language } from '@/lib/i18n';

const Footer = () => {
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
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-[#0a0f0a]/80 border-t border-[#50C878]/20 py-12"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-[\'Pacifico\'] text-3xl text-[#50C878] drop-shadow-[0_0_10px_#50C878]">Synchronia-labs.ai</span>
            </Link>
            <p className="text-gray-400 max-w-md">
              {language === 'fr' 
                ? 'Système avancé de gestion et d\'optimisation pour l\'ère digitale.'
                : language === 'en'
                ? 'Advanced management and optimization system for the digital era.'
                : 'نظام متقدم للإدارة والتحسين للعصر الرقمي.'
              }
            </p>
            <div className={`flex space-x-4 mt-6 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
              <a 
                href="https://t.me/anarkia_notifier" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-2xl bg-[#50C878]/10 text-[#50C878] hover:bg-[#50C878]/20 transition-colors duration-300"
              >
                <i className="ri-telegram-line text-lg"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-2xl bg-[#50C878]/10 text-[#50C878] hover:bg-[#50C878]/20 transition-colors duration-300"
              >
                <i className="ri-github-line text-lg"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-2xl bg-[#50C878]/10 text-[#50C878] hover:bg-[#50C878]/20 transition-colors duration-300"
              >
                <i className="ri-twitter-x-line text-lg"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              {language === 'ar' ? 'التنقل' : 'Navigation'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-[#50C878] transition-colors duration-300">
                  {getTranslation(language, 'nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/modules" className="text-gray-400 hover:text-[#50C878] transition-colors duration-300">
                  {getTranslation(language, 'nav.modules')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-[#50C878] transition-colors duration-300">
                  {getTranslation(language, 'nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              {language === 'fr' ? 'Légal' : language === 'en' ? 'Legal' : 'قانوني'}
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#50C878] transition-colors duration-300">
                  {language === 'fr' ? 'Conditions d\'utilisation' : language === 'en' ? 'Terms of Service' : 'شروط الخدمة'}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#50C878] transition-colors duration-300">
                  {language === 'fr' ? 'Politique de confidentialité' : language === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#50C878]/20 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Synchronia-labs.ai. {language === 'fr' ? 'Tous droits réservés.' : language === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

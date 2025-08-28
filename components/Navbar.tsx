
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getTranslation, Language } from '@/lib/i18n';

const Navbar = () => {
  const [language, setLanguage] = useState<Language>('fr');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const switchLanguage = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    setIsLangMenuOpen(false);

    // Déclencher un événement personnalisé pour informer les autres composants
    window.dispatchEvent(new Event('languageChanged'));
  };

  const languages = [
    { code: 'fr' as Language, label: 'Français', flag: '🇫🇷' },
    { code: 'en' as Language, label: 'English', flag: '🇬🇧' },
    { code: 'ar' as Language, label: 'العربية', flag: '🇸🇦' },
  ];

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === language) || languages[0];
  };

  const navItems = [
    { name: 'Accueil', href: '/', icon: 'ri-home-line' },
    { name: 'À propos', href: '/about', icon: 'ri-information-line' },
    { name: 'Services', href: '/modules', icon: 'ri-service-line' },
    { name: 'Hub IA', href: '/ai-hub', icon: 'ri-brain-line' },
    { name: 'CRM', href: '/crm', icon: 'ri-customer-service-line' },
    { name: 'Boutique', href: '/sales', icon: 'ri-shopping-cart-line' },
    { name: 'Chat Live', href: '/live-chat', icon: 'ri-chat-3-line' },
    { name: 'Analytics', href: '/analytics', icon: 'ri-bar-chart-line' },
    { name: 'Contact', href: '/contact', icon: 'ri-mail-line' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gray-800/90 backdrop-blur-md border-b border-gray-700/50 shadow-lg"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center">
            <span className="font-['Pacifico'] text-2xl text-[#50C878] drop-shadow-sm">Synchronia-labs.ai</span>
          </Link>

          <div className="hidden md:block">
            <div className={`ml-10 flex items-baseline space-x-8 ${language === 'ar' ? 'space-x-reverse mr-10 ml-0' : ''}`}>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-[#50C878] hover:bg-gray-700/50 transition-all duration-300 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap"
                >
                  <i className={`${item.icon} mr-2`}></i>
                  {getTranslation(language, item.name)}
                </Link>
              ))}
              <Link
                href="/admin/login"
                className="text-gray-400 hover:text-[#50C878] hover:bg-gray-700/50 transition-all duration-300 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap"
              >
                <i className="ri-shield-user-line mr-2"></i>
                Admin
              </Link>
            </div>
          </div>

          <div className={`flex items-center space-x-4 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-xl border border-gray-600 text-gray-300 hover:bg-gray-700/50 hover:border-[#50C878] transition-all duration-300 ${language === 'ar' ? 'space-x-reverse' : ''}`}
              >
                <span>{getCurrentLanguage().flag}</span>
                <span className="hidden sm:inline text-sm font-medium">{getCurrentLanguage().label}</span>
                <i className="ri-arrow-down-s-line text-sm"></i>
              </motion.button>

              {isLangMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`absolute top-full mt-2 bg-gray-800/95 backdrop-blur-md border border-gray-600 rounded-xl overflow-hidden shadow-lg ${
                    language === 'ar' ? 'left-0' : 'right-0'
                  }`}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => switchLanguage(lang.code)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-700/50 transition-colors duration-300 ${
                        language === lang.code ? 'text-[#50C878] bg-gray-700/30' : 'text-gray-300'
                      } ${language === 'ar' ? 'space-x-reverse text-right' : ''}`}
                    >
                      <span>{lang.flag}</span>
                      <span className="whitespace-nowrap text-sm font-medium">{lang.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-[#50C878] focus:outline-none p-2"
              >
                <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-700">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-[#50C878] hover:bg-gray-700/50 block px-4 py-3 rounded-xl transition-all duration-300 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <i className={`${item.icon} mr-3`}></i>
                  {getTranslation(language, item.name)}
                </Link>
              ))}
              <Link
                href="/admin/login"
                className="text-gray-400 hover:text-[#50C878] hover:bg-gray-700/50 block px-4 py-3 rounded-xl transition-all duration-300 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="ri-shield-user-line mr-3"></i>
                Admin
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;

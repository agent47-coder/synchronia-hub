
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CodeRainCanvas from '@/components/CodeRainCanvas';
import NeonButton from '@/components/NeonButton';
import { getTranslation, Language } from '@/lib/i18n';

export default function ContactPage() {
  const [language, setLanguage] = useState<Language>('fr');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated send
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSubmitMessage(
      language === 'fr'
        ? 'Message envoyé avec succès ! Nous vous recontacterons bientôt.'
        : language === 'en'
        ? 'Message sent successfully! We will contact you soon.'
        : 'تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.'
    );
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);

    setTimeout(() => setSubmitMessage(''), 5000);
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
              {getTranslation(language, 'contact.title')}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {language === 'fr'
                ? "Prêt à révolutionner votre infrastructure ? Contactez notre équipe d'experts."
                : language === 'en'
                ? 'Ready to revolutionize your infrastructure? Contact our expert team.'
                : 'هل أنت مستعد لإحداث ثورة في بنيتك التحتية؟ اتصل بفريق خبرائنا.'
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h2 className="text-2xl font-semibold text-white mb-8">
                {language === 'fr' ? 'Demander une démonstration' : language === 'en' ? 'Request a Demo' : 'طلب عرض توضيحي'}
              </h2>

              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    {getTranslation(language, 'contact.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87] focus:shadow-[0_0_10px_#00ff87]/30 transition-all duration-300 text-sm"
                    placeholder={
                      language === 'fr' ? 'Votre nom' : 
                      language === 'en' ? 'Your name' : 
                      'اسمك'
                    }
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    {getTranslation(language, 'contact.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87] focus:shadow-[0_0_10px_#00ff87]/30 transition-all duration-300 text-sm"
                    placeholder={
                      language === 'fr' ? 'votre@email.com' : 
                      language === 'en' ? 'your@email.com' : 
                      'your@email.com'
                    }
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    {getTranslation(language, 'contact.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    maxLength={500}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87] focus:shadow-[0_0_10px_#00ff87]/30 transition-all duration-300 resize-none text-sm"
                    placeholder={
                      language === 'fr'
                        ? 'Décrivez votre projet et vos besoins...'
                        : language === 'en'
                        ? 'Describe your project and needs...'
                        : 'صف مشروعك واحتياجاتك...'
                    }
                  />
                  <div className={`text-xs text-gray-400 mt-1 ${language === 'ar' ? 'text-left' : 'text-right'}`}>
                    {formData.message.length}/500
                  </div>
                </div>

                <NeonButton type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line mr-2 animate-spin"></i>
                      {language === 'fr' ? 'Envoi...' : language === 'en' ? 'Sending...' : 'جارٍ الإرسال...'}
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line mr-2"></i>
                      {getTranslation(language, 'contact.send')}
                    </>
                  )}
                </NeonButton>

                {submitMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-[#00ff87]/20 border border-[#00ff87]/40 rounded-2xl text-[#00ff87]"
                  >
                    <i className="ri-check-line mr-2"></i>
                    {submitMessage}
                  </motion.div>
                )}
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {language === 'fr' ? 'Contact direct' : language === 'en' ? 'Direct Contact' : 'اتصال مباشر'}
                </h3>
                <div className="space-y-4">
                  <a
                    href="https://t.me/anarkia_notifier"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl hover:border-[#00ff87]/40 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 flex items-center justify-center bg-[#00ff87]/20 rounded-2xl mr-4 group-hover:bg-[#00ff87]/30">
                      <i className="ri-telegram-line text-xl text-[#00ff87]"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">
                        {language === 'fr' ? 'Chat Telegram' : language === 'en' ? 'Telegram Chat' : 'محادثة تليجرام'}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {language === 'fr' ? 'Réponse immédiate' : language === 'en' ? 'Immediate response' : 'استجابة فورية'}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center p-4 bg-gray-900/50 border border-[#00ff87]/20 rounded-2xl">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#00ff87]/20 rounded-2xl mr-4">
                      <i className="ri-mail-line text-xl text-[#00ff87]"></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">
                        {language === 'ar' ? 'بريد إلكتروني' : 'Email'}
                      </h4>
                      <p className="text-sm text-gray-400">ana@system.local</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {language === 'fr' ? "Heures d'assistance" : language === 'en' ? 'Support Hours' : 'ساعات الدعم'}
                </h3>
                <div className="space-y-2 text-gray-400">
                  <p>
                    {language === 'fr' ? 'Lundi - Vendredi' : language === 'en' ? 'Monday - Friday' : 'الاثنين - الجمعة'}: 9:00 - 18:00
                  </p>
                  <p>
                    {language === 'fr' ? 'Samedi' : language === 'en' ? 'Saturday' : 'السبت'}: 10:00 - 16:00
                  </p>
                  <p>
                    {language === 'fr' ? 'Dimanche' : language === 'en' ? 'Sunday' : 'الأحد'}:{' '}
                    {language === 'fr' ? 'Fermé' : language === 'en' ? 'Closed' : 'مغلق'}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {language === 'fr' ? 'Temps de réponse' : language === 'en' ? 'Response Time' : 'وقت الاستجابة'}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-2xl">
                    <span className="text-gray-300">
                      {language === 'fr' ? 'Chat en direct' : language === 'en' ? 'Live Chat' : 'محادثة مباشرة'}
                    </span>
                    <span className="text-[#00ff87]">
                      {language === 'fr' ? 'Immédiat' : language === 'en' ? 'Immediate' : 'فوري'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-2xl">
                    <span className="text-gray-300">
                      {language === 'ar' ? 'بريد إلكتروني' : 'Email'}
                    </span>
                    <span className="text-[#00ff87]">&lt; 4h</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

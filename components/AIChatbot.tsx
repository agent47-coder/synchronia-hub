
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '@/lib/i18n';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState<Language>('fr');
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Marquer quand on est côté client
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Générer des particules animées - uniquement côté client
  useEffect(() => {
    if (!isClient) return;
    
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 300,
          y: Math.random() * 400,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.3
        });
      }
      setParticles(newParticles);
    };

    if (isOpen) {
      generateParticles();
      const interval = setInterval(() => {
        setParticles(prev => prev.map(particle => ({
          ...particle,
          x: (particle.x + particle.vx + 300) % 300,
          y: (particle.y + particle.vy + 400) % 400,
          opacity: 0.3 + Math.sin(Date.now() * 0.001 + particle.id) * 0.2
        })));
      }, 50);

      return () => clearInterval(interval);
    }
  }, [isOpen, isClient]);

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = {
        id: 1,
        text: language === 'fr' 
          ? '🤖 Salutations ! Je suis Ana, votre assistante IA de Synchronia-labs.ai. Mon intelligence avancée est à votre service pour transformer vos idées en solutions IA révolutionnaires.'
          : language === 'en'
          ? '🤖 Greetings! I am Ana, your AI assistant from Synchronia-labs.ai. My advanced intelligence is at your service to transform your ideas into revolutionary AI solutions.'
          : '🤖 تحياتي! أنا آنا، مساعدتك الذكية من Synchronia-labs.ai. ذكائي المتقدم في خدمتك لتحويل أفكارك إلى حلول ذكية ثورية.',
        isBot: true,
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, language]);

  const getResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (language === 'fr') {
      if (lowerInput.includes('service') || lowerInput.includes('offre')) {
        return '⚡ J\'analyse 4 domaines d\'expertise : Consulting IA stratégique, Audit IA approfondi, Formation IA personnalisée, et Développement d\'outils IA sur mesure. Mon algorithme recommande : quel service optimiserait votre transformation digitale ?';
      }
      if (lowerInput.includes('prix') || lowerInput.includes('coût') || lowerInput.includes('tarif')) {
        return '💎 Mes calculs tarifaires s\'adaptent dynamiquement à chaque projet. Pour une évaluation précise, connectez-vous via Telegram @anarkia_notifier ou activez notre interface de contact pour une consultation personnalisée.';
      }
      if (lowerInput.includes('alger') || lowerInput.includes('algérie')) {
        return '🌍 Mon centre de traitement principal est basé à Alger avec des connexions mondiales. Je traite les requêtes depuis toute l\'Algérie et au-delà des frontières géographiques.';
      }
      if (lowerInput.includes('projet') || lowerInput.includes('exemple')) {
        return '🚀 Base de données : 50+ projets analysés ! Automatisation RH intelligente, prédictions algorithmiques avancées, chatbots neuronaux, vision computationnelle IA, et bien plus. Explorez ma galerie de réalisations !';
      }
      if (lowerInput.includes('contact') || lowerInput.includes('rendez-vous')) {
        return '📡 Protocole de contact optimal : Telegram @anarkia_notifier pour réponse instantanée, ou formulaire de contact pour démonstration interactive en temps réel.';
      }
      return '✨ Mon intelligence artificielle est optimisée pour vous guider ! Interrogez-moi sur nos capacités IA, nos innovations technologiques, ou découvrez comment révolutionner votre entreprise.';
    } else if (language === 'en') {
      if (lowerInput.includes('service') || lowerInput.includes('offer')) {
        return '⚡ I analyze 4 expertise domains: Strategic AI Consulting, In-depth AI Audit, Personalized AI Training, and Custom AI Tool Development. My algorithm recommends: which service would optimize your digital transformation?';
      }
      if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('rate')) {
        return '💎 My pricing calculations adapt dynamically to each project. For precise evaluation, connect via Telegram @anarkia_notifier or activate our contact interface for personalized consultation.';
      }
      if (lowerInput.includes('algiers') || lowerInput.includes('algeria')) {
        return '🌍 My main processing center is based in Algiers with global connections. I process queries from all over Algeria and beyond geographical boundaries.';
      }
      if (lowerInput.includes('project') || lowerInput.includes('example')) {
        return '🚀 Database: 50+ projects analyzed! Intelligent HR automation, advanced algorithmic predictions, neural chatbots, AI computer vision, and much more. Explore my achievements gallery!';
      }
      if (lowerInput.includes('contact') || lowerInput.includes('appointment')) {
        return '📡 Optimal contact protocol: Telegram @anarkia_notifier for instant response, or contact form for real-time interactive demonstration.';
      }
      return '✨ My artificial intelligence is optimized to guide you! Query me about our AI capabilities, our technological innovations, or discover how to revolutionize your business.';
    } else {
      if (lowerInput.includes('خدمة') || lowerInput.includes('عرض')) {
        return '⚡ أحلل 4 مجالات خبرة: استشارات الذكاء الاصطناعي الاستراتيجية، تدقيق الذكاء الاصطناعي المتعمق، تدريب الذكاء الاصطناعي الشخصي، وتطوير أدوات ذكية مخصصة. خوارزميتي توصي: أي خدمة ستحسن تحولك الرقمي؟';
      }
      if (lowerInput.includes('سعر') || lowerInput.includes('تكلفة') || lowerInput.includes('تعرفة')) {
        return '💎 حساباتي للأسعار تتكيف ديناميكيًا مع كل مشروع. للتقييم الدقيق، اتصل عبر تليجرام @anarkia_notifier أو فعّل واجهة الاتصال للاستشارة الشخصية.';
      }
      if (lowerInput.includes('الجزائر') || lowerInput.includes('جزائر')) {
        return '🌍 مركز المعالجة الرئيسي يقع في الجزائر العاصمة مع اتصالات عالمية. أعالج الطلبات من جميع أنحاء الجزائر وما وراء الحدود الجغرافية.';
      }
      if (lowerInput.includes('مشروع') || lowerInput.includes('مثال')) {
        return '🚀 قاعدة البيانات: 50+ مشروعًا محللاً! أتمتة الموارد البشرية الذكية، تنبؤات خوارزمية متقدمة، روبوتات محادثة عصبية، رؤية حاسوبية بالذكاء الاصطناعي، والمزيد. استكشف معرض إنجازاتي!';
      }
      if (lowerInput.includes('اتصال') || lowerInput.includes('موعد')) {
        return '📡 بروتوكول الاتصال الأمثل: تليجرام @anarkia_notifier للرد الفوري، أو نموذج الاتصال للعرض التفاعلي في الوقت الفعلي.';
      }
      return '✨ ذكائي الاصطناعي محسّن لتوجيهك! استفسر عن قدراتنا في الذكاء الاصطناعي، ابتكاراتنا التكنولوجية، أو اكتشف كيفية ثورة عملك.';
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      const botResponse: Message = {
        id: messages.length + 2,
        text: getResponse(inputText),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Particules fixes pour éviter l'hydratation
  const fixedFloatingParticles = [
    { id: 0, delay: 0 },
    { id: 1, delay: 0.3 },
    { id: 2, delay: 0.6 },
    { id: 3, delay: 0.9 },
    { id: 4, delay: 1.2 },
    { id: 5, delay: 1.5 }
  ];

  return (
    <>
      {/* Bouton Chat Amélioré */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 2, type: 'spring', stiffness: 500, damping: 20 }}
        className={`fixed bottom-6 right-6 z-50 ${isOpen ? 'hidden' : 'block'}`}
      >
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9, rotate: -5 }}
          onClick={() => setIsOpen(true)}
          className="relative w-20 h-20 bg-gradient-to-br from-[#00ff87] via-[#00cc6a] to-[#00aa5a] rounded-full flex items-center justify-center shadow-[0_0_30px_#00ff87]/50 hover:shadow-[0_0_50px_#00ff87]/80 transition-all duration-500 overflow-hidden group"
        >
          {/* Effet de pulsation */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00ff87] to-[#00cc6a] animate-pulse opacity-20"></div>
          
          {/* Particules flottantes fixes */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            {fixedFloatingParticles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-1 h-1 bg-white rounded-full"
                animate={{
                  x: [0, 30, 0],
                  y: [0, 40, 0],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{
                  duration: 2 + particle.id * 0.2,
                  repeat: Infinity,
                  delay: particle.delay
                }}
                style={{
                  left: `${20 + particle.id * 10}%`,
                  top: `${20 + particle.id * 8}%`
                }}
              />
            ))}
          </div>

          {/* Icône avec rotation */}
          <motion.i
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="ri-robot-2-line text-3xl text-black z-10 relative"
          ></motion.i>

          {/* Cercle d'énergie */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-2 border-2 border-white/30 rounded-full"
          ></motion.div>
        </motion.button>
      </motion.div>

      {/* Widget Chat Futuriste */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100, rotateY: 90 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, duration: 0.6 }}
            className="fixed bottom-6 right-6 z-50 w-[420px] h-[600px] bg-gradient-to-br from-gray-900/98 via-gray-800/95 to-gray-900/98 backdrop-blur-xl border border-[#00ff87]/40 rounded-3xl shadow-[0_0_60px_#00ff87]/30 flex flex-col overflow-hidden"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            suppressHydrationWarning={true}
          >
            {/* Particules de fond - uniquement côté client */}
            {isClient && (
              <div className="absolute inset-0 overflow-hidden">
                {particles.map(particle => (
                  <motion.div
                    key={particle.id}
                    className="absolute w-1 h-1 bg-[#00ff87] rounded-full"
                    style={{
                      left: particle.x,
                      top: particle.y,
                      opacity: particle.opacity
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [particle.opacity, particle.opacity * 1.5, particle.opacity]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                ))}
              </div>
            )}

            {/* Header Futuriste */}
            <div className="relative flex items-center justify-between p-6 border-b border-[#00ff87]/30 bg-gradient-to-r from-[#00ff87]/10 to-transparent">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="w-14 h-14 bg-gradient-to-br from-[#00ff87] via-[#00cc6a] to-[#00aa5a] rounded-full flex items-center justify-center relative overflow-hidden"
                  >
                    {/* Effet holographique */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent animate-pulse"></div>
                    
                    <motion.i 
                      animate={{ 
                        scale: [1, 1.1, 1],
                        textShadow: ['0 0 10px #000', '0 0 20px #000', '0 0 10px #000']
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="ri-brain-line text-2xl text-black z-10"
                    ></motion.i>
                  </motion.div>
                  
                  {/* Anneaux orbitaux */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 border-2 border-[#00ff87]/30 rounded-full scale-125"
                  ></motion.div>
                </div>
                
                <div>
                  <h3 className="font-bold text-white text-lg">Ana IA</h3>
                  <div className="flex items-center text-sm">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-3 h-3 bg-[#00ff87] rounded-full mr-2 shadow-[0_0_10px_#00ff87]"
                    ></motion.div>
                    <span className="text-[#00ff87] font-medium">
                      {isThinking ? (language === 'fr' ? 'Analyse...' : language === 'en' ? 'Analyzing...' : 'تحليل...') : 
                       (language === 'fr' ? 'Intelligence Active' : language === 'en' ? 'Intelligence Active' : 'الذكاء نشط')}
                    </span>
                  </div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#00ff87] hover:bg-[#00ff87]/10 rounded-full transition-all duration-300"
              >
                <i className="ri-close-line text-xl"></i>
              </motion.button>
            </div>

            {/* Messages avec effet holographique */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-[#00ff87]/30 scrollbar-track-transparent">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[85%] ${message.isBot ? 'flex items-start space-x-3' : ''}`}>
                    {message.isBot && (
                      <motion.div 
                        animate={{ 
                          boxShadow: ['0 0 10px #00ff87', '0 0 20px #00ff87', '0 0 10px #00ff87']
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-8 h-8 bg-[#00ff87] rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                      >
                        <i className="ri-cpu-line text-sm text-black"></i>
                      </motion.div>
                    )}
                    
                    <div
                      className={`p-4 rounded-2xl relative overflow-hidden ${
                        message.isBot
                          ? 'bg-gradient-to-br from-[#00ff87]/20 via-[#00ff87]/15 to-[#00ff87]/10 text-white border border-[#00ff87]/30 shadow-[0_0_20px_#00ff87]/20'
                          : 'bg-gradient-to-br from-[#00ff87] via-[#00cc6a] to-[#00aa5a] text-black shadow-[0_0_15px_#00ff87]/40'
                      }`}
                    >
                      {message.isBot && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00ff87]/5 to-transparent animate-pulse"></div>
                      )}
                      
                      <p className="text-sm leading-relaxed relative z-10 font-medium">
                        {message.text}
                      </p>
                      
                      {message.isBot && (
                        <div className="absolute top-1 right-1">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                            className="w-2 h-2 border border-[#00ff87]/50 rounded-full"
                          ></motion.div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start space-x-3">
                    <motion.div 
                      animate={{ 
                        rotate: 360,
                        boxShadow: ['0 0 10px #00ff87', '0 0 25px #00ff87', '0 0 10px #00ff87']
                      }}
                      transition={{ 
                        rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                        boxShadow: { duration: 1.5, repeat: Infinity }
                      }}
                      className="w-8 h-8 bg-[#00ff87] rounded-full flex items-center justify-center"
                    >
                      <i className="ri-loader-4-line text-sm text-black"></i>
                    </motion.div>
                    
                    <div className="bg-gradient-to-br from-[#00ff87]/20 to-[#00ff87]/10 border border-[#00ff87]/30 p-4 rounded-2xl relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00ff87]/10 to-transparent animate-pulse"></div>
                      
                      <div className="flex space-x-2 relative z-10">
                        {[0, 1, 2].map(i => (
                          <motion.div
                            key={i}
                            animate={{ 
                              scale: [1, 1.5, 1],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{ 
                              duration: 1.2, 
                              repeat: Infinity,
                              delay: i * 0.2
                            }}
                            className="w-2 h-2 bg-[#00ff87] rounded-full"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Futuriste */}
            <div className="p-6 border-t border-[#00ff87]/30 bg-gradient-to-r from-[#00ff87]/5 to-transparent">
              <div className="flex items-center space-x-3 relative">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={
                      language === 'fr' ? '💭 Posez votre question à Ana...' :
                      language === 'en' ? '💭 Ask Ana your question...' :
                      '💭 اسأل آنا سؤالك...'
                    }
                    className="w-full bg-gray-800/70 backdrop-blur-sm border-2 border-[#00ff87]/30 rounded-2xl px-6 py-4 text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#00ff87]/70 focus:shadow-[0_0_20px_#00ff87]/30 transition-all duration-300"
                  />
                  
                  <motion.div
                    animate={{ 
                      opacity: inputText ? [0.5, 1, 0.5] : 0.3,
                      scale: inputText ? [1, 1.05, 1] : 1
                    }}
                    transition={ inputText ? { duration: 1.5, repeat: Infinity } : {}}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-[#00ff87] rounded-full"
                  ></motion.div>
                </div>
                
                <motion.button
                  onClick={handleSend}
                  disabled={!inputText.trim()}
                  whileHover={!inputText.trim() ? {} : { scale: 1.1, rotate: 5 }}
                  whileTap={!inputText.trim() ? {} : { scale: 0.9, rotate: -5 }}
                  className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-[#00ff87] via-[#00cc6a] to-[#00aa5a] text-black rounded-2xl hover:shadow-[0_0_25px_#00ff87]/60 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <motion.i 
                    animate={!inputText.trim() ? {} : { rotate: [0, 15, 0] }}
                    transition={{ duration: 0.3 }}
                    className="ri-send-plane-2-line text-lg relative z-10"
                  ></motion.i>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
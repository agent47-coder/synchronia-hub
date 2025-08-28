'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CodeRainCanvas from '@/components/CodeRainCanvas';

interface AIMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
  aiType: 'consulting' | 'audit' | 'formation';
  confidence?: number;
  suggestions?: string[];
}

interface AIService {
  id: 'consulting' | 'audit' | 'formation';
  name: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  expertise: string[];
}

const AIHubPage = () => {
  const [selectedAI, setSelectedAI] = useState<'consulting' | 'audit' | 'formation'>('consulting');
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [apiKeys, setApiKeys] = useState({
    consulting: localStorage.getItem('consulting_api_key') || '',
    audit: localStorage.getItem('audit_api_key') || '',
    formation: localStorage.getItem('formation_api_key') || ''
  });
  const [showApiModal, setShowApiModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const aiServices: AIService[] = [
    {
      id: 'consulting',
      name: 'Ana Consulting',
      description: 'Expert en stratégie d\'entreprise et transformation digitale',
      icon: 'ri-lightbulb-line',
      color: '#00ff87',
      gradient: 'from-[#00ff87] to-[#00cc6a]',
      expertise: ['Stratégie', 'Digital', 'Innovation', 'Management', 'Croissance']
    },
    {
      id: 'audit',
      name: 'Ana Audit',
      description: 'Spécialiste en audit et conformité réglementaire',
      icon: 'ri-search-eye-line',
      color: '#00a8ff',
      gradient: 'from-[#00a8ff] to-[#0078d4]',
      expertise: ['Conformité', 'Risques', 'Processus', 'Qualité', 'Sécurité']
    },
    {
      id: 'formation',
      name: 'Ana Formation',
      description: 'Coach IA pour développement des compétences',
      icon: 'ri-graduation-cap-line',
      color: '#ff6b6b',
      gradient: 'from-[#ff6b6b] to-[#ee5a52]',
      expertise: ['Apprentissage', 'Compétences', 'Certification', 'Coaching', 'Pédagogie']
    }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) {
      const currentAI = aiServices.find(ai => ai.id === selectedAI);
      const welcomeMessage: AIMessage = {
        id: 1,
        text: `🤖 Bonjour ! Je suis ${currentAI?.name}. ${currentAI?.description}. Comment puis-je vous aider avec vos défis en ${selectedAI} ?`,
        isUser: false,
        timestamp: new Date(),
        aiType: selectedAI,
        confidence: 95
      };
      setMessages([welcomeMessage]);
    }
  }, [selectedAI]);

  const generateAIResponse = (input: string, aiType: 'consulting' | 'audit' | 'formation'): AIMessage => {
    const lowerInput = input.toLowerCase();
    let response = '';
    let confidence = 85;
    let suggestions: string[] = [];

    switch (aiType) {
      case 'consulting':
        if (lowerInput.includes('stratégie') || lowerInput.includes('croissance')) {
          response = '🎯 **Analyse Stratégique Complète :**\n\n• **Diagnostic** : J\'identifie 3 axes d\'amélioration prioritaires\n• **Opportunités** : Potentiel de croissance de +25% détecté\n• **Plan d\'action** : Roadmap sur 6 mois avec KPIs mesurables\n• **ROI estimé** : Retour sur investissement prévu à 180%\n\nVoulez-vous que je détaille une recommandation spécifique ?';
          confidence = 92;
          suggestions = ['Détailler la roadmap', 'Analyser la concurrence', 'Calculer le budget nécessaire'];
        } else if (lowerInput.includes('digital') || lowerInput.includes('transformation')) {
          response = '🚀 **Transformation Digitale Optimisée :**\n\n• **Audit numérique** : État des lieux de votre maturité digitale\n• **Technologies** : Stack tech recommandée (Cloud, IA, Automation)\n• **Change management** : Plan d\'accompagnement des équipes\n• **Sécurité** : Protocoles de cybersécurité intégrés\n\nJe peux vous préparer un plan d\'implémentation détaillé.';
          confidence = 89;
          suggestions = ['Évaluer la maturité digitale', 'Comparer les solutions', 'Former les équipes'];
        } else {
          response = '💡 **Conseil Stratégique Personnalisé :**\n\nJ\'analyse votre problématique sous plusieurs angles :\n• Diagnostic de situation\n• Benchmark concurrentiel\n• Opportunités d\'optimisation\n• Recommandations actionables\n\nPouvez-vous préciser votre secteur d\'activité et vos objectifs principaux ?';
          confidence = 78;
          suggestions = ['Préciser le secteur', 'Définir les objectifs', 'Analyser les ressources'];
        }
        break;

      case 'audit':
        if (lowerInput.includes('conformité') || lowerInput.includes('réglementation')) {
          response = '🔍 **Audit de Conformité Réglementaire :**\n\n• **Gap Analysis** : Écarts détectés vs normes en vigueur\n• **Risques identifiés** : Classification par niveau de criticité\n• **Plan de mise en conformité** : Actions correctives prioritaires\n• **Timeline** : Planning de déploiement optimisé\n\nScore de conformité actuel estimé : 72%. Voulez-vous le rapport détaillé ?';
          confidence = 94;
          suggestions = ['Générer le rapport', 'Prioriser les actions', 'Estimer les coûts'];
        } else if (lowerInput.includes('processus') || lowerInput.includes('qualité')) {
          response = '⚙️ **Audit Processus & Qualité :**\n\n• **Cartographie** : Analyse complète de vos processus métier\n• **Inefficacités** : 12 points d\'amélioration identifiés\n• **Optimisations** : Gains de productivité potentiels +35%\n• **Standards** : Mise en conformité ISO/qualité\n\nJe recommande un audit approfondi de 3 processus critiques.';
          confidence = 87;
          suggestions = ['Auditer les processus critiques', 'Calculer les gains', 'Planifier les améliorations'];
        } else {
          response = '📊 **Audit Général :**\n\nMa méthodologie d\'audit couvre :\n• Analyse des risques opérationnels\n• Évaluation des contrôles internes\n• Recommandations d\'amélioration\n• Suivi des plans d\'action\n\nSur quel domaine souhaitez-vous concentrer l\'audit ?';
          confidence = 81;
          suggestions = ['Définir le périmètre', 'Évaluer les risques', 'Planifier l\'audit'];
        }
        break;

      case 'formation':
        if (lowerInput.includes('compétences') || lowerInput.includes('skills')) {
          response = '🎓 **Programme de Développement des Compétences :**\n\n• **Assessment** : Évaluation des compétences actuelles\n• **Gap analysis** : Identification des besoins de formation\n• **Parcours personnalisé** : Programme adapté à vos objectifs\n• **Certification** : Validation des acquis et reconnaissance\n\nJe propose un parcours de formation sur 3 mois avec suivi personnalisé.';
          confidence = 91;
          suggestions = ['Évaluer les compétences', 'Créer le parcours', 'Planifier les sessions'];
        } else if (lowerInput.includes('équipe') || lowerInput.includes('formation')) {
          response = '👥 **Formation d\'Équipe Optimisée :**\n\n• **Diagnostic collectif** : Analyse des besoins de l\'équipe\n• **Modules interactifs** : Formation pratique et engageante\n• **Suivi personnalisé** : Coaching individuel intégré\n• **Mesure d\'impact** : ROI formation et montée en compétences\n\nFormat recommandé : 70% pratique, 30% théorie avec cas d\'usage réels.';
          confidence = 88;
          suggestions = ['Analyser les besoins', 'Concevoir les modules', 'Mesurer l\'impact'];
        } else {
          response = '📚 **Coaching Formation Personnalisé :**\n\nJe vous accompagne dans :\n• L\'identification de vos besoins d\'apprentissage\n• La création de parcours sur mesure\n• Le suivi de progression\n• La validation des acquis\n\nQuel est votre objectif principal de formation ?';
          confidence = 84;
          suggestions = ['Définir les objectifs', 'Évaluer le niveau', 'Créer le plan'];
        }
        break;
    }

    return {
      id: messages.length + 2,
      text: response,
      isUser: false,
      timestamp: new Date(),
      aiType: aiType,
      confidence: confidence,
      suggestions: suggestions
    };
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Vérifier si l'API key est configurée
    if (!apiKeys[selectedAI]) {
      setShowApiModal(true);
      return;
    }

    const userMessage: AIMessage = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      timestamp: new Date(),
      aiType: selectedAI
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsProcessing(true);

    // Simulation d'appel API
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText, selectedAI);
      setMessages(prev => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const saveApiKey = (service: 'consulting' | 'audit' | 'formation', key: string) => {
    localStorage.setItem(`${service}_api_key`, key);
    setApiKeys(prev => ({ ...prev, [service]: key }));
  };

  const currentAI = aiServices.find(ai => ai.id === selectedAI)!;

  return (
    <div className="min-h-screen bg-[#0a0f0a] relative overflow-hidden">
      <CodeRainCanvas />
      <Navbar />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="https://readdy.ai/api/search-image?query=Advanced%20AI%20hub%20interface%20with%20multiple%20neural%20network%20connections%2C%20futuristic%20consulting%20environment%2C%20digital%20brain%20networks%2C%20holographic%20data%20visualization%20with%20green%20blue%20red%20accents&width=1920&height=1080&seq=aihub&orientation=landscape"
          alt="AI Hub Background"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              Hub IA <span className="text-[#00ff87]">Consulting</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Trois experts IA spécialisés pour résoudre vos défis business. 
              Consulting stratégique, audit approfondi et formation personnalisée.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-[800px]">
            {/* AI Services Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-4"
            >
              <h3 className="text-xl font-bold text-white mb-6">Experts IA Disponibles</h3>
              
              {aiServices.map((service) => (
                <motion.button
                  key={service.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAI(service.id)}
                  className={`w-full p-6 rounded-2xl border transition-all duration-300 text-left relative overflow-hidden ${
                    selectedAI === service.id
                      ? `border-[${service.color}]/50 bg-gradient-to-br ${service.gradient}/20`
                      : 'border-gray-700/50 bg-gray-900/30 hover:border-gray-600/50'
                  }`}
                >
                  {selectedAI === service.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
                  )}
                  
                  <div className="relative z-10">
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-4 ${
                        selectedAI === service.id 
                          ? `bg-gradient-to-br ${service.gradient}`
                          : 'bg-gray-700/50'
                      }`}>
                        <i className={`${service.icon} text-xl ${
                          selectedAI === service.id ? 'text-black' : 'text-gray-400'
                        }`}></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg">{service.name}</h4>
                        <div className={`flex items-center ${
                          apiKeys[service.id] ? 'text-[#00ff87]' : 'text-red-400'
                        }`}>
                          <div className={`w-2 h-2 rounded-full mr-2 ${
                            apiKeys[service.id] ? 'bg-[#00ff87]' : 'bg-red-400'
                          }`}></div>
                          <span className="text-xs">
                            {apiKeys[service.id] ? 'API Connectée' : 'API Non configurée'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-4">{service.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {service.expertise.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            selectedAI === service.id
                              ? `bg-[${service.color}]/20 text-[${service.color}]`
                              : 'bg-gray-700/50 text-gray-400'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.button>
              ))}
              
              <button
                onClick={() => setShowApiModal(true)}
                className="w-full p-4 bg-gray-900/50 border border-gray-700/50 rounded-2xl text-gray-300 hover:border-[#00ff87]/50 hover:text-[#00ff87] transition-all duration-300"
              >
                <i className="ri-settings-line mr-2"></i>
                Configurer les APIs
              </button>
            </motion.div>

            {/* Chat Interface */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3 bg-black/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl flex flex-col overflow-hidden"
            >
              {/* Chat Header */}
              <div className={`p-6 border-b border-gray-700/50 bg-gradient-to-r ${currentAI.gradient}/10`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${currentAI.gradient}`}>
                      <i className={`${currentAI.icon} text-2xl text-black`}></i>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{currentAI.name}</h2>
                      <p className="text-gray-400">{currentAI.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm text-gray-400">Statut API</div>
                      <div className={`flex items-center ${
                        apiKeys[selectedAI] ? 'text-[#00ff87]' : 'text-red-400'
                      }`}>
                        <div className={`w-2 h-2 rounded-full mr-2 ${
                          apiKeys[selectedAI] ? 'bg-[#00ff87] animate-pulse' : 'bg-red-400'
                        }`}></div>
                        <span className="text-sm font-medium">
                          {apiKeys[selectedAI] ? 'Connecté' : 'Déconnecté'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.filter(msg => msg.aiType === selectedAI).map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] ${message.isUser ? '' : 'flex items-start space-x-4'}`}>
                      {!message.isUser && (
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br ${currentAI.gradient} flex-shrink-0 mt-1`}>
                          <i className={`${currentAI.icon} text-sm text-black`}></i>
                        </div>
                      )}
                      
                      <div className={`rounded-3xl p-6 relative ${
                        message.isUser
                          ? `bg-gradient-to-br ${currentAI.gradient} text-black`
                          : 'bg-gray-900/60 text-white border border-gray-700/50'
                      }`}>
                        <div className="whitespace-pre-wrap font-medium leading-relaxed">
                          {message.text}
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-600/30">
                          <span className="text-xs opacity-70">
                            {message.timestamp.toLocaleTimeString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                          
                          {!message.isUser && message.confidence && (
                            <div className="flex items-center space-x-2">
                              <span className="text-xs opacity-70">Confiance: {message.confidence}%</span>
                              <div className={`w-2 h-2 rounded-full ${
                                message.confidence > 85 ? 'bg-[#00ff87]' : 
                                message.confidence > 70 ? 'bg-yellow-400' : 'bg-orange-400'
                              }`}></div>
                            </div>
                          )}
                        </div>
                        
                        {!message.isUser && message.suggestions && (
                          <div className="mt-4 space-y-2">
                            <div className="text-xs opacity-70 mb-2">Suggestions d'actions :</div>
                            {message.suggestions.map((suggestion, index) => (
                              <button
                                key={index}
                                onClick={() => setInputText(suggestion)}
                                className="block w-full text-left p-3 bg-white/10 rounded-2xl text-sm hover:bg-white/20 transition-all duration-300"
                              >
                                💡 {suggestion}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start space-x-4">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br ${currentAI.gradient}`}
                      >
                        <i className="ri-loader-4-line text-sm text-black"></i>
                      </motion.div>
                      
                      <div className="bg-gray-900/60 border border-gray-700/50 rounded-3xl p-6">
                        <div className="flex space-x-2">
                          {[0, 1, 2].map(i => (
                            <motion.div
                              key={i}
                              animate={{ 
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 1, 0.5]
                              }}
                              transition={{ 
                                duration: 1.2, 
                                repeat: Infinity,
                                delay: i * 0.2
                              }}
                              className={`w-3 h-3 rounded-full`}
                              style={{ backgroundColor: currentAI.color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-6 border-t border-gray-700/50">
                <div className="flex items-end space-x-4">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={`Posez votre question à ${currentAI.name}...`}
                      rows={3}
                      className="w-full bg-gray-900/50 border border-gray-700/50 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87]/50 resize-none"
                    />
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || !apiKeys[selectedAI]}
                    className={`w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-br ${currentAI.gradient} text-black hover:shadow-lg`}
                  >
                    <i className="ri-send-plane-2-line text-xl"></i>
                  </motion.button>
                </div>
                
                <div className="flex items-center justify-between mt-3 text-sm text-gray-400">
                  <span>Entrée pour envoyer • Shift+Entrée pour nouvelle ligne</span>
                  <span className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      apiKeys[selectedAI] ? 'bg-[#00ff87]' : 'bg-red-400'
                    }`}></div>
                    {apiKeys[selectedAI] ? 'API Active' : 'Configurez votre API'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* API Configuration Modal */}
      <AnimatePresence>
        {showApiModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowApiModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 border border-gray-700 rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">Configuration des APIs IA</h2>
                <button
                  onClick={() => setShowApiModal(false)}
                  className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 rounded-2xl transition-all duration-300"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              <div className="space-y-8">
                {aiServices.map((service) => (
                  <div key={service.id} className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${service.gradient}`}>
                        <i className={`${service.icon} text-xl text-black`}></i>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{service.name}</h3>
                        <p className="text-sm text-gray-400">{service.description}</p>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <input
                        type="password"
                        value={apiKeys[service.id]}
                        onChange={(e) => saveApiKey(service.id, e.target.value)}
                        placeholder={`Clé API pour ${service.name}`}
                        className="w-full bg-gray-800/50 border border-gray-700/50 rounded-2xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87]/50"
                      />
                      <div className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full ${
                        apiKeys[service.id] ? 'bg-[#00ff87]' : 'bg-gray-500'
                      }`}></div>
                    </div>
                  </div>
                ))}
                
                <div className="bg-gray-800/30 border border-gray-700/50 rounded-2xl p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">🔐 Instructions de Configuration</h4>
                  <div className="space-y-3 text-sm text-gray-300">
                    <p><strong>Ana Consulting:</strong> Utilisez votre clé OpenAI GPT-4 ou Claude Anthropic</p>
                    <p><strong>Ana Audit:</strong> API spécialisée en analyse de conformité et audit</p>
                    <p><strong>Ana Formation:</strong> Service IA pour la création de contenu pédagogique</p>
                  </div>
                  
                  <div className="mt-4 p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-2xl">
                    <div className="flex items-start space-x-3">
                      <i className="ri-information-line text-yellow-400 text-lg mt-0.5"></i>
                      <div className="text-sm text-yellow-200">
                        <strong>Sécurité:</strong> Vos clés API sont stockées localement dans votre navigateur et ne sont jamais transmises à nos serveurs.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-8">
                <button
                  onClick={() => setShowApiModal(false)}
                  className="px-6 py-3 bg-[#00ff87] text-black rounded-2xl font-semibold hover:bg-[#00cc6a] transition-all duration-300"
                >
                  Sauvegarder et Fermer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AIHubPage;
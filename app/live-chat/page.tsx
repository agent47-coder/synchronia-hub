'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface ChatMessage {
  id: number;
  userId: string;
  userName: string;
  message: string;
  timestamp: Date;
  type: 'user' | 'agent' | 'system';
  status: 'sent' | 'delivered' | 'read';
  avatar?: string;
}

interface ChatRoom {
  id: string;
  name: string;
  participants: number;
  isActive: boolean;
  lastMessage?: string;
  unreadCount: number;
}

const LiveChatPage = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      userId: 'agent-1',
      userName: 'Ana Support',
      message: 'Bonjour ! Je suis Ana, votre assistante IA. Comment puis-je vous aider aujourd\'hui ?',
      timestamp: new Date(Date.now() - 300000),
      type: 'agent',
      status: 'read',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20AI%20assistant%20avatar%20with%20green%20neon%20accents%2C%20futuristic%20customer%20service%20representative%2C%20friendly%20artificial%20intelligence%20character%2C%20modern%20support%20agent%20design&width=100&height=100&seq=avatar1&orientation=squarish'
    },
    {
      id: 2,
      userId: 'user-1',
      userName: 'Marie Dubois',
      message: 'Salut ! J\'aimerais en savoir plus sur vos solutions IA pour mon entreprise.',
      timestamp: new Date(Date.now() - 240000),
      type: 'user',
      status: 'read'
    },
    {
      id: 3,
      userId: 'agent-1',
      userName: 'Ana Support',
      message: 'Parfait ! Pouvez-vous me parler de votre secteur d\'activité et de vos besoins spécifiques ? Cela m\'aidera à vous recommander la meilleure solution.',
      timestamp: new Date(Date.now() - 180000),
      type: 'agent',
      status: 'read',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20AI%20assistant%20avatar%20with%20green%20neon%20accents%2C%20futuristic%20customer%20service%20representative%2C%20friendly%20artificial%20intelligence%20character%2C%20modern%20support%20agent%20design&width=100&height=100&seq=avatar1&orientation=squarish'
    },
    {
      id: 4,
      userId: 'user-1',
      userName: 'Marie Dubois',
      message: 'Nous sommes dans le e-commerce. Nous cherchons à automatiser notre service client et améliorer nos recommandations produits.',
      timestamp: new Date(Date.now() - 120000),
      type: 'user',
      status: 'read'
    },
    {
      id: 5,
      userId: 'agent-1',
      userName: 'Ana Support',
      message: 'Excellent ! Pour le e-commerce, je recommande Ana Professional avec le module Analytics Pro. Voulez-vous que je programme une démonstration personnalisée ?',
      timestamp: new Date(Date.now() - 60000),
      type: 'agent',
      status: 'delivered',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20AI%20assistant%20avatar%20with%20green%20neon%20accents%2C%20futuristic%20customer%20service%20representative%2C%20friendly%20artificial%20intelligence%20character%2C%20modern%20support%20agent%20design&width=100&height=100&seq=avatar1&orientation=squarish'
    }
  ]);

  const [chatRooms] = useState<ChatRoom[]>([
    { id: 'general', name: 'Support Général', participants: 12, isActive: true, lastMessage: 'Comment puis-je vous aider ?', unreadCount: 2 },
    { id: 'sales', name: 'Équipe Ventes', participants: 8, isActive: true, lastMessage: 'Démonstration disponible', unreadCount: 0 },
    { id: 'technical', name: 'Support Technique', participants: 5, isActive: false, lastMessage: 'Problème résolu', unreadCount: 1 },
    { id: 'enterprise', name: 'Solutions Enterprise', participants: 3, isActive: true, lastMessage: 'Devis personnalisé', unreadCount: 0 }
  ]);

  const [currentMessage, setCurrentMessage] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('general');
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers] = useState(15);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!currentMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: messages.length + 1,
      userId: 'current-user',
      userName: 'Vous',
      message: currentMessage,
      timestamp: new Date(),
      type: 'user',
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    // Simulation réponse agent
    setTimeout(() => {
      const agentResponse: ChatMessage = {
        id: messages.length + 2,
        userId: 'agent-1',
        userName: 'Ana Support',
        message: 'Merci pour votre message ! Je vais analyser votre demande et vous répondre dans quelques instants.',
        timestamp: new Date(),
        type: 'agent',
        status: 'sent',
        avatar: 'https://readdy.ai/api/search-image?query=Professional%20AI%20assistant%20avatar%20with%20green%20neon%20accents%2C%20futuristic%20customer%20service%20representative%2C%20friendly%20artificial%20intelligence%20character%2C%20modern%20support%20agent%20design&width=100&height=100&seq=avatar1&orientation=squarish'
      };
      setMessages(prev => [...prev, agentResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f0a] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="https://readdy.ai/api/search-image?query=Futuristic%20live%20chat%20interface%20with%20holographic%20communication%20elements%2C%20modern%20customer%20service%20environment%2C%20digital%20conversation%20visualization%2C%20green%20neon%20chat%20bubbles%20floating&width=1920&height=1080&seq=chatbg&orientation=landscape"
          alt="Chat Background"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="relative z-10 h-screen flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-80 bg-black/30 border-r border-[#00ff87]/20 backdrop-blur-sm flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#00ff87]/20">
            <h1 className="text-2xl font-bold text-white mb-2">Chat Live</h1>
            <div className="flex items-center text-sm text-gray-400">
              <div className="w-2 h-2 bg-[#00ff87] rounded-full mr-2 animate-pulse"></div>
              {onlineUsers} agents en ligne
            </div>
          </div>

          {/* Chat Rooms */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wide">Salles de discussion</h3>
            <div className="space-y-2">
              {chatRooms.map((room) => (
                <motion.button
                  key={room.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedRoom(room.id)}
                  className={`w-full p-4 rounded-2xl transition-all duration-300 text-left ${
                    selectedRoom === room.id
                      ? 'bg-[#00ff87]/20 border border-[#00ff87]/30'
                      : 'bg-black/20 hover:bg-black/40 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-semibold">{room.name}</h4>
                    {room.unreadCount > 0 && (
                      <span className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                        {room.unreadCount}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400 truncate">{room.lastMessage}</p>
                    <div className="flex items-center ml-2">
                      <div className={`w-2 h-2 rounded-full mr-2 ${room.isActive ? 'bg-[#00ff87]' : 'bg-gray-500'}`}></div>
                      <span className="text-xs text-gray-500">{room.participants}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-[#00ff87]/20">
            <div className="grid grid-cols-2 gap-2">
              <button className="p-3 bg-[#00ff87]/20 rounded-xl text-[#00ff87] text-sm font-semibold hover:bg-[#00ff87]/30 transition-all duration-300 whitespace-nowrap">
                <i className="ri-calendar-line mr-2"></i>
                Réserver démo
              </button>
              <button className="p-3 bg-blue-500/20 rounded-xl text-blue-400 text-sm font-semibold hover:bg-blue-500/30 transition-all duration-300 whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                Appel urgent
              </button>
            </div>
          </div>
        </motion.div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-6 bg-black/20 border-b border-[#00ff87]/20 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-[#00ff87]/20 rounded-full flex items-center justify-center">
                    <i className="ri-customer-service-2-line text-[#00ff87] text-xl"></i>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#00ff87] rounded-full border-2 border-[#0a0f0a]"></div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {chatRooms.find(room => room.id === selectedRoom)?.name}
                  </h2>
                  <p className="text-sm text-gray-400">Agent disponible • Temps de réponse ~2 min</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#00ff87] hover:bg-[#00ff87]/10 rounded-full transition-all duration-300">
                  <i className="ri-video-line"></i>
                </button>
                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#00ff87] hover:bg-[#00ff87]/10 rounded-full transition-all duration-300">
                  <i className="ri-phone-line"></i>
                </button>
                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#00ff87] hover:bg-[#00ff87]/10 rounded-full transition-all duration-300">
                  <i className="ri-more-line"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-end space-x-3 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    {message.type === 'agent' && message.avatar && (
                      <Image
                        src={message.avatar}
                        alt={message.userName}
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    
                    <div className={`rounded-2xl p-4 relative ${
                      message.type === 'user'
                        ? 'bg-[#00ff87] text-black rounded-br-sm'
                        : 'bg-black/40 text-white border border-[#00ff87]/20 rounded-bl-sm'
                    }`}>
                      {message.type === 'agent' && (
                        <div className="text-[#00ff87] text-sm font-semibold mb-1">{message.userName}</div>
                      )}
                      <p className="leading-relaxed">{message.message}</p>
                      
                      <div className={`flex items-center justify-between mt-2 pt-2 border-t ${
                        message.type === 'user' ? 'border-black/20' : 'border-[#00ff87]/20'
                      }`}>
                        <span className={`text-xs ${message.type === 'user' ? 'text-black/70' : 'text-gray-400'}`}>
                          {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {message.type === 'user' && (
                          <div className="flex items-center space-x-1">
                            <i className={`ri-check-double-line text-sm ${
                              message.status === 'read' ? 'text-black/70' :
                              message.status === 'delivered' ? 'text-black/50' : 'text-black/30'
                            }`}></i>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-center space-x-3">
                  <Image
                    src="https://readdy.ai/api/search-image?query=Professional%20AI%20assistant%20avatar%20with%20green%20neon%20accents%2C%20futuristic%20customer%20service%20representative%2C%20friendly%20artificial%20intelligence%20character%2C%20modern%20support%20agent%20design&width=100&height=100&seq=avatar1&orientation=squarish"
                    alt="Ana"
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="bg-black/40 border border-[#00ff87]/20 rounded-2xl rounded-bl-sm p-4">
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

          {/* Message Input */}
          <div className="p-6 bg-black/20 border-t border-[#00ff87]/20 backdrop-blur-sm">
            <div className="flex items-end space-x-4">
              <div className="flex-1 relative">
                <textarea
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tapez votre message..."
                  rows={1}
                  className="w-full bg-black/40 border border-[#00ff87]/20 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87]/40 resize-none"
                  style={{ minHeight: '60px', maxHeight: '120px' }}
                />
                
                <div className="absolute right-4 bottom-4 flex items-center space-x-2">
                  <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#00ff87] transition-all duration-300">
                    <i className="ri-emotion-line"></i>
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#00ff87] transition-all duration-300">
                    <i className="ri-attachment-line"></i>
                  </button>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={sendMessage}
                disabled={!currentMessage.trim()}
                className="w-14 h-14 flex items-center justify-center bg-[#00ff87] text-black rounded-2xl hover:bg-[#00cc6a] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                <i className="ri-send-plane-2-line text-xl"></i>
              </motion.button>
            </div>
            
            <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
              <div className="flex items-center space-x-4">
                <span>Appuyez sur Entrée pour envoyer</span>
                <span>•</span>
                <span>Shift + Entrée pour nouvelle ligne</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#00ff87] rounded-full"></div>
                <span>Sécurisé end-to-end</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveChatPage;
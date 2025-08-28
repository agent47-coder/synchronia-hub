'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  features: string[];
  image: string;
  popular: boolean;
  badge?: string;
  included: string[];
}

interface CartItem {
  product: Product;
  quantity: number;
}

const SalesPage = () => {
  const [products] = useState<Product[]>([
    {
      id: 1,
      name: 'Ana IA Starter',
      description: 'Solution IA parfaite pour débuter votre transformation digitale',
      price: 49,
      originalPrice: 99,
      category: 'Starter',
      features: ['Chatbot IA basique', 'Analytics de base', '100 requêtes/mois', 'Support email'],
      image: 'https://readdy.ai/api/search-image?query=Modern%20AI%20starter%20package%20icon%20with%20green%20neon%20glow%2C%20minimalist%20tech%20design%2C%20entry%20level%20artificial%20intelligence%20product%20visualization%2C%20clean%20geometric%20shapes%2C%20professional%20look&width=400&height=300&seq=starter&orientation=landscape',
      popular: false,
      badge: '50% OFF',
      included: ['Installation gratuite', 'Formation de base', 'Documentation complète']
    },
    {
      id: 2,
      name: 'Ana IA Professional',
      description: 'Solution complète pour entreprises ambitieuses',
      price: 199,
      originalPrice: 299,
      category: 'Professional',
      features: ['Chatbot IA avancé', 'Analytics avancées', '10,000 requêtes/mois', 'Support prioritaire', 'API intégration', 'Rapports personnalisés'],
      image: 'https://readdy.ai/api/search-image?query=Professional%20AI%20software%20package%20with%20holographic%20interface%2C%20advanced%20technology%20visualization%2C%20business-grade%20artificial%20intelligence%20product%2C%20sleek%20professional%20design%20with%20green%20accents&width=400&height=300&seq=pro&orientation=landscape',
      popular: true,
      badge: 'POPULAIRE',
      included: ['Installation personnalisée', 'Formation avancée', 'Support téléphonique', 'Maintenance incluse']
    },
    {
      id: 3,
      name: 'Ana IA Enterprise',
      description: 'Solution sur mesure pour grandes entreprises',
      price: 999,
      category: 'Enterprise',
      features: ['IA personnalisée', 'Analytics illimitées', 'Requêtes illimitées', 'Support 24/7', 'Intégrations sur mesure', 'Déploiement cloud/on-premise'],
      image: 'https://readdy.ai/api/search-image?query=Enterprise%20AI%20solution%20visualization%20with%20complex%20neural%20networks%2C%20corporate-grade%20artificial%20intelligence%20interface%2C%20premium%20technology%20product%20design%2C%20sophisticated%20digital%20architecture&width=400&height=300&seq=enterprise&orientation=landscape',
      popular: false,
      badge: 'ENTERPRISE',
      included: ['Déploiement dédié', 'Formation équipe complète', 'Account manager dédié', 'SLA garanti']
    },
    {
      id: 4,
      name: 'Ana Voice Assistant',
      description: 'Assistant vocal intelligent nouvelle génération',
      price: 79,
      originalPrice: 129,
      category: 'Add-on',
      features: ['Reconnaissance vocale avancée', 'Synthèse vocale naturelle', 'Multi-langues', 'Intégration facile'],
      image: 'https://readdy.ai/api/search-image?query=Voice%20AI%20assistant%20visualization%20with%20sound%20waves%2C%20modern%20microphone%20interface%2C%20speech%20recognition%20technology%2C%20futuristic%20voice%20control%20system%20with%20green%20neon%20effects&width=400&height=300&seq=voice&orientation=landscape',
      popular: false,
      badge: 'NOUVEAU',
      included: ['SDK complet', 'Modèles pré-entraînés', 'Documentation API', 'Exemples d\'intégration']
    },
    {
      id: 5,
      name: 'Ana Analytics Pro',
      description: 'Analyses prédictives et insights IA avancés',
      price: 149,
      category: 'Analytics',
      features: ['Prédictions IA', 'Tableaux de bord interactifs', 'Alertes intelligentes', 'Export avancé'],
      image: 'https://readdy.ai/api/search-image?query=Advanced%20AI%20analytics%20dashboard%20with%20charts%20and%20graphs%2C%20data%20visualization%20interface%2C%20predictive%20analytics%20display%2C%20modern%20business%20intelligence%20design%20with%20green%20highlights&width=400&height=300&seq=analytics&orientation=landscape',
      popular: false,
      included: ['Templates pré-configurés', 'Connecteurs de données', 'Formation utilisateur', 'Support technique']
    },
    {
      id: 6,
      name: 'Ana Security Shield',
      description: 'Protection IA contre cybermenaces et fraudes',
      price: 299,
      category: 'Security',
      features: ['Détection d\'anomalies', 'Protection temps réel', 'Analyse comportementale', 'Rapports sécurité'],
      image: 'https://readdy.ai/api/search-image?query=AI%20security%20shield%20interface%20with%20cybersecurity%20elements%2C%20digital%20protection%20visualization%2C%20advanced%20threat%20detection%20system%2C%20secure%20technology%20design%20with%20green%20safety%20indicators&width=400&height=300&seq=security&orientation=landscape',
      popular: false,
      badge: 'SÉCURISÉ',
      included: ['Monitoring 24/7', 'Alertes instantanées', 'Analyse forensique', 'Support sécurité expert']
    }
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [showCart, setShowCart] = useState(false);

  const categories = ['Tous', 'Starter', 'Professional', 'Enterprise', 'Add-on', 'Analytics', 'Security'];

  const filteredProducts = selectedCategory === 'Tous' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    // Ici on intégrerait Stripe pour le paiement
    alert('Redirection vers le paiement sécurisé...');
  };

  return (
    <div className="min-h-screen bg-[#0a0f0a] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="https://readdy.ai/api/search-image?query=Futuristic%20e-commerce%20interface%20with%20AI%20products%2C%20digital%20marketplace%20background%2C%20technology%20shopping%20experience%2C%20modern%20retail%20visualization%20with%20green%20neon%20accents&width=1920&height=1080&seq=salesbg&orientation=landscape"
          alt="Sales Background"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="relative z-10 p-6">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Boutique <span className="text-[#00ff87]">IA</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Découvrez nos solutions d'intelligence artificielle révolutionnaires
            pour transformer votre entreprise
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center bg-[#00ff87]/20 rounded-full px-4 py-2">
              <i className="ri-shield-check-line text-[#00ff87] mr-2"></i>
              <span className="text-white text-sm">Garantie 30 jours</span>
            </div>
            <div className="flex items-center bg-[#00ff87]/20 rounded-full px-4 py-2">
              <i className="ri-customer-service-line text-[#00ff87] mr-2"></i>
              <span className="text-white text-sm">Support 24/7</span>
            </div>
            <div className="flex items-center bg-[#00ff87]/20 rounded-full px-4 py-2">
              <i className="ri-secure-payment-line text-[#00ff87] mr-2"></i>
              <span className="text-white text-sm">Paiement sécurisé</span>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-[#00ff87] text-black'
                  : 'bg-black/30 text-white border border-[#00ff87]/20 hover:border-[#00ff87]/40'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12" data-product-shop>
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-black/30 rounded-3xl overflow-hidden border backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-300 ${
                product.popular ? 'border-[#00ff87]/50 shadow-[0_0_30px_#00ff87]/20' : 'border-[#00ff87]/20'
              }`}
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    product.badge === 'POPULAIRE' ? 'bg-[#00ff87] text-black' :
                    product.badge === '50% OFF' ? 'bg-red-500 text-white' :
                    product.badge === 'NOUVEAU' ? 'bg-blue-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Product Image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#00ff87]/10 to-[#00ff87]/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                {/* Product Info */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  
                  {/* Price */}
                  <div className="flex items-center mb-4">
                    <span className="text-3xl font-bold text-[#00ff87]">{product.price}€</span>
                    {product.originalPrice && (
                      <span className="text-gray-500 line-through ml-3 text-lg">
                        {product.originalPrice}€
                      </span>
                    )}
                    <span className="text-gray-400 text-sm ml-2">/mois</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Fonctionnalités :</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-300">
                        <i className="ri-check-line text-[#00ff87] mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addToCart(product)}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#00ff87] to-[#00cc6a] text-black font-bold hover:from-[#00cc6a] hover:to-[#00ff87] transition-all duration-300 whitespace-nowrap"
                  >
                    <i className="ri-shopping-cart-line mr-2"></i>
                    Ajouter au panier
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-2xl border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:bg-[#00ff87]/10 transition-all duration-300 whitespace-nowrap"
                  >
                    <i className="ri-eye-line mr-2"></i>
                    Voir démo
                  </motion.button>
                </div>

                {/* What's Included */}
                <div className="mt-4 pt-4 border-t border-[#00ff87]/20">
                  <h5 className="text-xs text-gray-400 mb-2">INCLUS :</h5>
                  <div className="flex flex-wrap gap-1">
                    {product.included.slice(0, 2).map((item, itemIndex) => (
                      <span key={itemIndex} className="text-xs bg-[#00ff87]/10 text-[#00ff87] px-2 py-1 rounded">
                        {item}
                      </span>
                    ))}
                    {product.included.length > 2 && (
                      <span className="text-xs bg-gray-500/20 text-gray-400 px-2 py-1 rounded">
                        +{product.included.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cart Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowCart(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-[#00ff87] rounded-full flex items-center justify-center text-black shadow-[0_0_30px_#00ff87]/50 z-50"
        >
          <i className="ri-shopping-cart-line text-xl"></i>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {totalItems}
            </span>
          )}
        </motion.button>

        {/* Cart Modal */}
        {showCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowCart(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-[#0a0f0a] rounded-3xl border border-[#00ff87]/30 p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Panier ({totalItems})</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white rounded-full hover:bg-white/10"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <i className="ri-shopping-cart-line text-6xl text-gray-500 mb-4"></i>
                  <p className="text-gray-400">Votre panier est vide</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-8">
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex items-center space-x-4 bg-black/30 rounded-2xl p-4">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={80}
                          height={60}
                          className="rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="text-white font-semibold">{item.product.name}</h3>
                          <p className="text-[#00ff87] font-bold">{item.product.price}€/mois</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/30"
                          >
                            <i className="ri-subtract-line"></i>
                          </button>
                          <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center bg-[#00ff87]/20 text-[#00ff87] rounded-full hover:bg-[#00ff87]/30"
                          >
                            <i className="ri-add-line"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#00ff87]/20 pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xl text-white">Total :</span>
                      <span className="text-3xl font-bold text-[#00ff87]">{totalPrice}€/mois</span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCheckout}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#00ff87] to-[#00cc6a] text-black font-bold text-lg hover:from-[#00cc6a] hover:to-[#00ff87] transition-all duration-300 whitespace-nowrap"
                    >
                      <i className="ri-secure-payment-line mr-2"></i>
                      Procéder au paiement
                    </motion.button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SalesPage;
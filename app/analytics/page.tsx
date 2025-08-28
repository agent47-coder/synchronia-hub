'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Image from 'next/image';

interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
}

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('conversions');

  const metrics: MetricCard[] = [
    {
      title: 'Revenus Totaux',
      value: '€124,563',
      change: '+23.5%',
      changeType: 'positive',
      icon: 'ri-money-euro-circle-line',
      color: 'text-green-400'
    },
    {
      title: 'Nouveaux Clients',
      value: '1,429',
      change: '+18.2%',
      changeType: 'positive',
      icon: 'ri-user-add-line',
      color: 'text-blue-400'
    },
    {
      title: 'Taux Conversion',
      value: '68.4%',
      change: '+5.1%',
      changeType: 'positive',
      icon: 'ri-exchange-line',
      color: 'text-[#00ff87]'
    },
    {
      title: 'Score Satisfaction',
      value: '9.2/10',
      change: '+0.3',
      changeType: 'positive',
      icon: 'ri-star-line',
      color: 'text-yellow-400'
    },
    {
      title: 'Temps Réponse IA',
      value: '0.8s',
      change: '-0.2s',
      changeType: 'positive',
      icon: 'ri-timer-line',
      color: 'text-purple-400'
    },
    {
      title: 'Tickets Résolus',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'positive',
      icon: 'ri-check-double-line',
      color: 'text-emerald-400'
    }
  ];

  const revenueData = [
    { name: 'Jan', revenue: 65000, clients: 120, predictions: 68000 },
    { name: 'Fév', revenue: 72000, clients: 145, predictions: 74000 },
    { name: 'Mar', revenue: 81000, clients: 168, predictions: 83000 },
    { name: 'Avr', revenue: 88000, clients: 192, predictions: 91000 },
    { name: 'Mai', revenue: 95000, clients: 215, predictions: 98000 },
    { name: 'Jun', revenue: 124563, clients: 268, predictions: 128000 },
  ];

  const conversionData = [
    { name: 'Lun', conversions: 68, visits: 1250 },
    { name: 'Mar', conversions: 72, visits: 1180 },
    { name: 'Mer', conversions: 65, visits: 1320 },
    { name: 'Jeu', conversions: 78, visits: 1450 },
    { name: 'Ven', conversions: 82, visits: 1380 },
    { name: 'Sam', conversions: 69, visits: 980 },
    { name: 'Dim', conversions: 64, visits: 890 },
  ];

  const productData = [
    { name: 'Ana Starter', value: 35, color: '#00ff87' },
    { name: 'Ana Pro', value: 45, color: '#00cc6a' },
    { name: 'Ana Enterprise', value: 15, color: '#3b82f6' },
    { name: 'Add-ons', value: 5, color: '#f59e0b' },
  ];

  const aiInsights = [
    {
      type: 'opportunity',
      title: 'Opportunité Détectée',
      message: 'Les conversions e-commerce augmentent de 34% le jeudi. Recommandation : intensifier les campagnes ce jour.',
      confidence: 89,
      impact: 'Haut'
    },
    {
      type: 'warning',
      title: 'Anomalie Identifiée',
      message: 'Baisse inhabituelle du trafic mobile (-12%). Investigation recommandée sur l\'expérience mobile.',
      confidence: 76,
      impact: 'Moyen'
    },
    {
      type: 'prediction',
      title: 'Prédiction IA',
      message: 'Croissance prévue de 18% le mois prochain basée sur les tendances actuelles et saisonnières.',
      confidence: 94,
      impact: 'Haut'
    }
  ];

  const realTimeData = [
    { metric: 'Visiteurs Actifs', value: '1,247', icon: 'ri-eye-line' },
    { metric: 'Ventes en Cours', value: '23', icon: 'ri-shopping-cart-line' },
    { metric: 'Requêtes IA/min', value: '456', icon: 'ri-brain-line' },
    { metric: 'Support Actif', value: '12', icon: 'ri-customer-service-line' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0f0a] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="https://readdy.ai/api/search-image?query=Advanced%20AI%20analytics%20dashboard%20with%20holographic%20data%20visualization%2C%20futuristic%20business%20intelligence%20interface%2C%20digital%20charts%20and%20graphs%20floating%20in%20space%2C%20green%20neon%20data%20streams%2C%20modern%20analytics%20environment&width=1920&height=1080&seq=analyticsbg&orientation=landscape"
          alt="Analytics Background"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Analytics <span className="text-[#00ff87]">IA</span>
            </h1>
            <p className="text-xl text-gray-400">
              Insights prédictifs et analyses en temps réel alimentés par l'IA
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-black/30 border border-[#00ff87]/20 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-[#00ff87]/40 pr-8"
            >
              <option value="24h">Dernières 24h</option>
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">90 derniers jours</option>
            </select>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-[#00ff87] text-black font-semibold rounded-2xl hover:bg-[#00cc6a] transition-all duration-300 whitespace-nowrap"
            >
              <i className="ri-download-line mr-2"></i>
              Export
            </motion.button>
          </div>
        </motion.div>

        {/* Real-time Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Temps Réel</h2>
            <div className="flex items-center text-[#00ff87]">
              <div className="w-2 h-2 bg-[#00ff87] rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm font-semibold">Live</span>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-4 gap-4">
            {realTimeData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-black/30 rounded-2xl p-4 border border-[#00ff87]/20 backdrop-blur-sm hover:border-[#00ff87]/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <i className={`${item.icon} text-[#00ff87] text-xl`}></i>
                  <motion.span
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-2xl font-bold text-white"
                  >
                    {item.value}
                  </motion.span>
                </div>
                <p className="text-sm text-gray-400">{item.metric}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm hover:border-[#00ff87]/40 hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 flex items-center justify-center bg-${metric.color.split('-')[1]}-500/20 rounded-xl`}>
                  <i className={`${metric.icon} ${metric.color} text-xl`}></i>
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                  metric.changeType === 'positive' ? 'bg-green-500/20 text-green-400' :
                  metric.changeType === 'negative' ? 'bg-red-500/20 text-red-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {metric.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{metric.value}</h3>
              <p className="text-sm text-gray-400">{metric.title}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Revenus & Prédictions IA</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#00ff87] rounded-full mr-2"></div>
                  <span className="text-sm text-gray-400">Réalisé</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-400">Prédiction IA</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00ff87" opacity={0.1} />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1a1a', 
                    border: '1px solid #00ff87', 
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="#00ff87" fill="#00ff87" fillOpacity={0.3} />
                <Line type="monotone" dataKey="predictions" stroke="#3b82f6" strokeDasharray="5 5" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Conversion Chart */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Taux de Conversion</h3>
              <span className="text-sm bg-[#00ff87]/20 text-[#00ff87] px-3 py-1 rounded-full">
                Optimisé par IA
              </span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00ff87" opacity={0.1} />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1a1a', 
                    border: '1px solid #00ff87', 
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
                <Bar dataKey="conversions" fill="#00ff87" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Products Distribution & AI Insights */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Product Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <h3 className="text-xl font-bold text-white mb-6">Répartition Produits</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={productData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {productData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Insights IA</h3>
              <div className="flex items-center text-[#00ff87]">
                <i className="ri-brain-line mr-2"></i>
                <span className="text-sm font-semibold">Alimenté par Ana IA</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`p-4 rounded-2xl border-l-4 ${
                    insight.type === 'opportunity' ? 'bg-green-500/10 border-green-400' :
                    insight.type === 'warning' ? 'bg-yellow-500/10 border-yellow-400' :
                    'bg-blue-500/10 border-blue-400'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className={`font-semibold ${
                      insight.type === 'opportunity' ? 'text-green-400' :
                      insight.type === 'warning' ? 'text-yellow-400' :
                      'text-blue-400'
                    }`}>
                      {insight.title}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs bg-white/10 text-white px-2 py-1 rounded">
                        Impact: {insight.impact}
                      </span>
                      <span className="text-xs bg-[#00ff87]/20 text-[#00ff87] px-2 py-1 rounded">
                        {insight.confidence}% conf.
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{insight.message}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Advanced Analytics Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
        >
          <h3 className="text-xl font-bold text-white mb-6">Outils d'Analyse Avancés</h3>
          
          <div className="grid lg:grid-cols-4 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-[#00ff87]/20 to-[#00ff87]/10 rounded-2xl border border-[#00ff87]/30 text-left hover:border-[#00ff87]/50 transition-all duration-300"
            >
              <i className="ri-line-chart-line text-[#00ff87] text-2xl mb-3 block"></i>
              <h4 className="text-white font-semibold mb-1">Prédictions Avancées</h4>
              <p className="text-gray-400 text-sm">Modèles ML personnalisés</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-2xl border border-blue-500/30 text-left hover:border-blue-500/50 transition-all duration-300"
            >
              <i className="ri-search-eye-line text-blue-400 text-2xl mb-3 block"></i>
              <h4 className="text-white font-semibold mb-1">Analyse Comportementale</h4>
              <p className="text-gray-400 text-sm">Patterns utilisateurs IA</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-2xl border border-purple-500/30 text-left hover:border-purple-500/50 transition-all duration-300"
            >
              <i className="ri-robot-line text-purple-400 text-2xl mb-3 block"></i>
              <h4 className="text-white font-semibold mb-1">Automatisation</h4>
              <p className="text-gray-400 text-sm">Rapports automatiques</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 rounded-2xl border border-yellow-500/30 text-left hover:border-yellow-500/50 transition-all duration-300"
            >
              <i className="ri-alarm-warning-line text-yellow-400 text-2xl mb-3 block"></i>
              <h4 className="text-white font-semibold mb-1">Alertes Intelligentes</h4>
              <p className="text-gray-400 text-sm">Notifications proactives</p>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
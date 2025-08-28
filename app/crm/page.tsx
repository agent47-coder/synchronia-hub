'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Lead {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  source: string;
  status: 'nouveau' | 'contacté' | 'qualifié' | 'proposition' | 'négociation' | 'gagné' | 'perdu';
  score: number;
  lastContact: string;
  potentialValue: number;
  notes: string;
  tags: string[];
}

interface Activity {
  id: number;
  leadId: number;
  type: 'email' | 'appel' | 'meeting' | 'demo';
  description: string;
  date: string;
  outcome: 'positif' | 'neutre' | 'négatif';
}

const CRMPage = () => {
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 1,
      name: 'Marie Dubois',
      email: 'marie.dubois@techcorp.fr',
      company: 'TechCorp Solutions',
      phone: '+33 6 12 34 56 78',
      source: 'Site Web',
      status: 'qualifié',
      score: 85,
      lastContact: '2024-01-20',
      potentialValue: 15000,
      notes: 'Très intéressée par Ana Enterprise. Budget confirmé.',
      tags: ['Enterprise', 'Priorité']
    },
    {
      id: 2,
      name: 'Jean Martin',
      email: 'j.martin@innovate.com',
      company: 'Innovate Ltd',
      phone: '+33 6 87 65 43 21',
      source: 'LinkedIn',
      status: 'proposition',
      score: 92,
      lastContact: '2024-01-19',
      potentialValue: 25000,
      notes: 'Demande une démo personnalisée pour son équipe de 50 personnes.',
      tags: ['Enterprise', 'Demo']
    },
    {
      id: 3,
      name: 'Sophie Laurent',
      email: 'sophie@startup-ai.io',
      company: 'Startup AI',
      phone: '+33 7 11 22 33 44',
      source: 'Référence',
      status: 'nouveau',
      score: 65,
      lastContact: '2024-01-18',
      potentialValue: 5000,
      notes: 'Startup en recherche de solutions IA abordables.',
      tags: ['Startup', 'Budget limité']
    },
    {
      id: 4,
      name: 'Pierre Moreau',
      email: 'p.moreau@banque-digital.fr',
      company: 'Banque Digital',
      phone: '+33 6 99 88 77 66',
      source: 'Salon Tech',
      status: 'négociation',
      score: 78,
      lastContact: '2024-01-17',
      potentialValue: 45000,
      notes: 'Secteur bancaire, besoins de sécurité élevés.',
      tags: ['Banque', 'Sécurité']
    },
    {
      id: 5,
      name: 'Amélie Rousseau',
      email: 'amelie@retailplus.com',
      company: 'RetailPlus',
      phone: '+33 6 55 44 33 22',
      source: 'Chatbot',
      status: 'contacté',
      score: 71,
      lastContact: '2024-01-16',
      potentialValue: 12000,
      notes: 'Commerce de détail, intéressée par l\'automatisation.',
      tags: ['Retail', 'Automatisation']
    }
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 1,
      leadId: 1,
      type: 'email',
      description: 'Envoi de proposition commerciale Ana Enterprise',
      date: '2024-01-20T14:30:00',
      outcome: 'positif'
    },
    {
      id: 2,
      leadId: 2,
      type: 'demo',
      description: 'Démonstration Ana IA Core - 45 minutes',
      date: '2024-01-19T10:00:00',
      outcome: 'positif'
    },
    {
      id: 3,
      leadId: 4,
      type: 'appel',
      description: 'Appel de suivi négociation contrat',
      date: '2024-01-17T16:15:00',
      outcome: 'neutre'
    }
  ]);

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('tous');
  const [searchTerm, setSearchTerm] = useState('');

  const statusColors = {
    'nouveau': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'contacté': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    'qualifié': 'bg-green-500/20 text-green-400 border-green-500/30',
    'proposition': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'négociation': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    'gagné': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    'perdu': 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  const filteredLeads = leads.filter(lead => {
    const matchesStatus = filterStatus === 'tous' || lead.status === filterStatus;
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalValue = leads.reduce((sum, lead) => sum + lead.potentialValue, 0);
  const avgScore = leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length;

  return (
    <div className="min-h-screen bg-[#0a0f0a] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="https://readdy.ai/api/search-image?query=Futuristic%20CRM%20dashboard%20with%20holographic%20data%20visualization%2C%20green%20neon%20interface%20elements%2C%20digital%20customer%20relationship%20graphics%2C%20modern%20business%20analytics%20display%2C%20cyberpunk%20aesthetic%20background&width=1920&height=1080&seq=crmbg&orientation=landscape"
          alt="CRM Background"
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
          className="mb-8"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            CRM <span className="text-[#00ff87]">Intelligence</span>
          </h1>
          <p className="text-xl text-gray-400">
            Gestion avancée des prospects avec IA prédictive
          </p>
        </motion.div>

        {/* Stats Dashboard */}
        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#00ff87]/20 rounded-xl">
                <i className="ri-contacts-line text-[#00ff87] text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-white">{leads.length}</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Total Prospects</h3>
            <p className="text-gray-400 text-sm">+12% ce mois</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-green-500/20 rounded-xl">
                <i className="ri-money-euro-circle-line text-green-400 text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-white">{totalValue.toLocaleString()}€</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Valeur Pipeline</h3>
            <p className="text-gray-400 text-sm">Potentiel total</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-500/20 rounded-xl">
                <i className="ri-brain-line text-blue-400 text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-white">{avgScore.toFixed(0)}%</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Score Moyen IA</h3>
            <p className="text-gray-400 text-sm">Prédiction conversion</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-purple-500/20 rounded-xl">
                <i className="ri-trophy-line text-purple-400 text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-white">68%</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">Taux Conversion</h3>
            <p className="text-gray-400 text-sm">Ce trimestre</p>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Rechercher prospects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/30 border border-[#00ff87]/20 rounded-2xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87]/40"
              />
            </div>
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-black/30 border border-[#00ff87]/20 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-[#00ff87]/40 pr-8"
          >
            <option value="tous">Tous les statuts</option>
            <option value="nouveau">Nouveau</option>
            <option value="contacté">Contacté</option>
            <option value="qualifié">Qualifié</option>
            <option value="proposition">Proposition</option>
            <option value="négociation">Négociation</option>
            <option value="gagné">Gagné</option>
            <option value="perdu">Perdu</option>
          </select>
        </div>

        {/* Leads Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {filteredLeads.map((lead, index) => (
            <motion.div
              key={lead.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm hover:border-[#00ff87]/40 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedLead(lead)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#00ff87]/20 rounded-full flex items-center justify-center">
                    <span className="text-[#00ff87] font-bold">
                      {lead.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{lead.name}</h3>
                    <p className="text-gray-400 text-sm">{lead.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[#00ff87]">{lead.score}%</div>
                  <div className="text-xs text-gray-400">Score IA</div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-300">
                  <i className="ri-mail-line mr-2 text-[#00ff87]"></i>
                  {lead.email}
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <i className="ri-phone-line mr-2 text-[#00ff87]"></i>
                  {lead.phone}
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <i className="ri-money-euro-circle-line mr-2 text-[#00ff87]"></i>
                  {lead.potentialValue.toLocaleString()}€ potentiel
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[lead.status]}`}>
                  {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                </span>
                <span className="text-xs text-gray-400">
                  Derniers contact: {new Date(lead.lastContact).toLocaleDateString('fr-FR')}
                </span>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {lead.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-2 py-1 bg-[#00ff87]/10 text-[#00ff87] text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-400 line-clamp-2">{lead.notes}</p>

              <div className="mt-4 flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-[#00ff87]/20 text-[#00ff87] rounded-xl text-sm font-semibold hover:bg-[#00ff87]/30 transition-all duration-300 whitespace-nowrap">
                  Contacter
                </button>
                <button className="px-3 py-2 bg-blue-500/20 text-blue-400 rounded-xl text-sm font-semibold hover:bg-blue-500/30 transition-all duration-300 whitespace-nowrap">
                  Démo
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredLeads.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-[#00ff87]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-search-line text-[#00ff87] text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Aucun prospect trouvé</h3>
            <p className="text-gray-400">Essayez de modifier vos filtres de recherche</p>
          </div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-6 right-6 flex flex-col space-y-3"
        >
          <button className="w-14 h-14 bg-[#00ff87] rounded-full flex items-center justify-center text-black hover:bg-[#00ff87]/90 shadow-[0_0_20px_#00ff87]/50 transition-all duration-300">
            <i className="ri-add-line text-xl"></i>
          </button>
          <button className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 shadow-[0_0_20px_blue]/50 transition-all duration-300">
            <i className="ri-upload-line text-xl"></i>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default CRMPage;
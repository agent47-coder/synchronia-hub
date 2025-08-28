'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import AdminGuard from '@/components/AdminGuard';
import { logout } from '@/lib/auth';
import SettingsForm from '@/components/AdminForm/SettingsForm';
import SectionForm from '@/components/AdminForm/SectionForm';
import ModuleForm from '@/components/AdminForm/ModuleForm';
import PostForm from '@/components/AdminForm/PostForm';
import Table from '@/components/Table/Table';
import Row from '@/components/Table/Row';
import Cell from '@/components/Table/Cell';
import Actions from '@/components/Table/Actions';

type TabType = 'settings' | 'sections' | 'modules' | 'posts' | 'leads';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

interface Section {
  id: number;
  slug: string;
  title: string;
  content_md: string;
  order: number;
}

interface Module {
  id: number;
  name: string;
  description: string;
  status: 'alpha' | 'beta' | 'live';
  tags: string[];
  price?: number;
  featured: boolean;
}

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content_md: string;
  cover_url?: string;
  published_at?: string;
}

interface Lead {
  id: number;
  name: string;
  email: string;
  message: string;
  source: string;
  created_at: string;
}

const mockData = {
  sections: [
    { id: 1, slug: 'hero', title: 'Section Hero', content_md: '# Hero Section\nContenu principal...', order: 1 },
    { id: 2, slug: 'services', title: 'Services', content_md: '# Services\nNos services...', order: 2 },
    { id: 3, slug: 'about', title: 'À propos', content_md: '# À propos\nNotre histoire...', order: 3 },
  ] as Section[],
  
  modules: [
    { id: 1, name: 'Ana AI Core', description: 'Intelligence artificielle avancée', status: 'live' as const, tags: ['IA', 'Core'], price: 99, featured: true },
    { id: 2, name: 'Ana Analytics', description: 'Analyses et rapports', status: 'beta' as const, tags: ['Analytics', 'Data'], price: 49, featured: false },
    { id: 3, name: 'Ana Voice', description: 'Assistant vocal', status: 'alpha' as const, tags: ['Voice', 'AI'], price: 0, featured: false },
  ] as Module[],
  
  posts: [
    { id: 1, title: 'Lancement d\'Ana 2.0', slug: 'ana-2-0-launch', excerpt: 'Découvrez les nouvelles fonctionnalités...', content_md: '# Ana 2.0\nContenu...', published_at: '2024-01-15T10:00:00Z' },
    { id: 2, title: 'Guide IA pour débutants', slug: 'guide-ia-debutants', excerpt: 'Apprenez les bases de l\'IA...', content_md: '# Guide IA\nContenu...', published_at: null },
    { id: 3, title: 'Ana dans l\'entreprise', slug: 'ana-entreprise', excerpt: 'Solutions pour les entreprises...', content_md: '# Ana Entreprise\nContenu...', published_at: '2024-01-10T14:00:00Z' },
  ] as Post[],
  
  leads: [
    { id: 1, name: 'Marie Dubois', email: 'marie@example.com', message: 'Intéressée par Ana Pro', source: 'Contact Form', created_at: '2024-01-20T09:30:00Z' },
    { id: 2, name: 'Jean Martin', email: 'jean@company.com', message: 'Demo pour notre équipe', source: 'Newsletter', created_at: '2024-01-19T16:45:00Z' },
    { id: 3, name: 'Sophie Laurent', email: 'sophie@startup.io', message: 'Pricing pour startup', source: 'Website', created_at: '2024-01-18T11:20:00Z' },
  ] as Lead[],
};

const AdminDashboardContent = () => {
  const [activeTab, setActiveTab] = useState<TabType>('settings');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [sections, setSections] = useState<Section[]>(mockData.sections);
  const [modules, setModules] = useState<Module[]>(mockData.modules);
  const [posts, setPosts] = useState<Post[]>(mockData.posts);
  const [leads, setLeads] = useState<Lead[]>(mockData.leads);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const showToast = (message: string, type: 'success' | 'error') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  const fetchData = async (tab: TabType) => {
    if (tab === 'settings') return;
    
    // Simulation d'un chargement
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData(activeTab);
  }, [activeTab]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setShowForm(false);
    setEditingItem(null);
  };

  const handleDelete = async (id: number, type: TabType) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) return;

    // Simulation de suppression
    switch (type) {
      case 'sections':
        setSections(prev => prev.filter(item => item.id !== id));
        break;
      case 'modules':
        setModules(prev => prev.filter(item => item.id !== id));
        break;
      case 'posts':
        setPosts(prev => prev.filter(item => item.id !== id));
        break;
      case 'leads':
        setLeads(prev => prev.filter(item => item.id !== id));
        break;
    }
    
    showToast('Élément supprimé avec succès', 'success');
  };

  const handleFormSuccess = () => {
    showToast('Sauvegardé avec succès', 'success');
    setShowForm(false);
    setEditingItem(null);
  };

  const handleFormError = (message: string) => {
    showToast(message, 'error');
  };

  const tabs = [
    { id: 'settings', label: 'Paramètres', icon: 'ri-settings-line' },
    { id: 'sections', label: 'Sections', icon: 'ri-layout-line' },
    { id: 'modules', label: 'Modules', icon: 'ri-puzzle-line' },
    { id: 'posts', label: 'Articles', icon: 'ri-article-line' },
    { id: 'leads', label: 'Prospects', icon: 'ri-contacts-line' },
  ] as const;

  const renderContent = () => {
    if (activeTab === 'settings') {
      return (
        <SettingsForm
          onSuccess={() => showToast('Paramètres sauvegardés', 'success')}
          onError={handleFormError}
        />
      );
    }

    if (showForm) {
      switch (activeTab) {
        case 'sections':
          return (
            <SectionForm
              section={editingItem}
              onSuccess={handleFormSuccess}
              onError={handleFormError}
              onCancel={() => {
                setShowForm(false);
                setEditingItem(null);
              }}
            />
          );
        case 'modules':
          return (
            <ModuleForm
              module={editingItem}
              onSuccess={handleFormSuccess}
              onError={handleFormError}
              onCancel={() => {
                setShowForm(false);
                setEditingItem(null);
              }}
            />
          );
        case 'posts':
          return (
            <PostForm
              post={editingItem}
              onSuccess={handleFormSuccess}
              onError={handleFormError}
              onCancel={() => {
                setShowForm(false);
                setEditingItem(null);
              }}
            />
          );
      }
    }

    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-[#00ff87]">
            {tabs.find(tab => tab.id === activeTab)?.label}
          </h2>
          {activeTab !== 'leads' && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setEditingItem(null);
                setShowForm(true);
              }}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#00ff87]/20 to-[#00ff87]/40 border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:from-[#00ff87]/30 hover:to-[#00ff87]/50 transition-all duration-300 whitespace-nowrap"
            >
              <i className="ri-add-line mr-2"></i>
              Ajouter
            </motion.button>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00ff87]"></div>
          </div>
        ) : (
          renderTable()
        )}
      </div>
    );
  };

  const renderTable = () => {
    let data: any[] = [];
    let columns: string[] = [];

    switch (activeTab) {
      case 'sections':
        data = sections;
        columns = ['Titre', 'Slug', 'Ordre', 'Actions'];
        break;
      case 'modules':
        data = modules;
        columns = ['Nom', 'Statut', 'Prix', 'Vedette', 'Tags', 'Actions'];
        break;
      case 'posts':
        data = posts;
        columns = ['Titre', 'Slug', 'Publié', 'Actions'];
        break;
      case 'leads':
        data = leads;
        columns = ['Nom', 'Email', 'Source', 'Date', 'Actions'];
        break;
    }

    return (
      <Table>
        <Row isHeader>
          {columns.map(column => (
            <Cell key={column} isHeader>
              {column}
            </Cell>
          ))}
        </Row>
        {data.map(item => (
          <Row key={item.id}>
            {renderTableCells(item)}
            <Cell>
              <Actions
                onEdit={activeTab !== 'leads' ? () => {
                  setEditingItem(item);
                  setShowForm(true);
                } : undefined}
                onDelete={() => handleDelete(item.id, activeTab)}
              />
            </Cell>
          </Row>
        ))}
      </Table>
    );
  };

  const renderTableCells = (item: any) => {
    switch (activeTab) {
      case 'sections':
        return [
          <Cell key="title">{item.title}</Cell>,
          <Cell key="slug">
            <code className="px-2 py-1 bg-[#00ff87]/10 rounded text-[#00ff87] text-sm">
              {item.slug}
            </code>
          </Cell>,
          <Cell key="order">{item.order}</Cell>
        ];
      case 'modules':
        return [
          <Cell key="name">{item.name}</Cell>,
          <Cell key="status">
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
              item.status === 'live' ? 'bg-green-500/20 text-green-400' :
              item.status === 'beta' ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {item.status.toUpperCase()}
            </span>
          </Cell>,
          <Cell key="price">
            {item.price ? `${item.price}€` : 'Gratuit'}
          </Cell>,
          <Cell key="featured">
            {item.featured ? (
              <i className="ri-star-fill text-yellow-400"></i>
            ) : (
              <i className="ri-star-line text-gray-500"></i>
            )}
          </Cell>,
          <Cell key="tags">
            <div className="flex flex-wrap gap-1">
              {item.tags.slice(0, 2).map((tag: string, index: number) => (
                <span key={index} className="px-2 py-1 bg-[#00ff87]/10 text-[#00ff87] text-xs rounded">
                  {tag}
                </span>
              ))}
              {item.tags.length > 2 && (
                <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded">
                  +{item.tags.length - 2}
                </span>
              )}
            </div>
          </Cell>
        ];
      case 'posts':
        return [
          <Cell key="title">{item.title}</Cell>,
          <Cell key="slug">
            <code className="px-2 py-1 bg-[#00ff87]/10 rounded text-[#00ff87] text-sm">
              {item.slug}
            </code>
          </Cell>,
          <Cell key="published">
            {item.published_at ? (
              <span className="text-green-400">
                {new Date(item.published_at).toLocaleDateString('fr-FR')}
              </span>
            ) : (
              <span className="text-gray-500">Brouillon</span>
            )}
          </Cell>
        ];
      case 'leads':
        return [
          <Cell key="name">{item.name}</Cell>,
          <Cell key="email">{item.email}</Cell>,
          <Cell key="source">
            <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">
              {item.source}
            </span>
          </Cell>,
          <Cell key="date">
            {new Date(item.created_at).toLocaleDateString('fr-FR')}
          </Cell>
        ];
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f0a]">
      <div className="flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 bg-black/30 border-r border-[#00ff87]/20 min-h-screen"
        >
          <div className="p-6">
            <h1 className="font-['Pacifico'] text-2xl text-[#00ff87] drop-shadow-[0_0_10px_#00ff87] mb-8">
              Ana Admin
            </h1>
            
            <nav className="space-y-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id as TabType)}
                  className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-[#00ff87]/20 text-[#00ff87] border border-[#00ff87]/30'
                      : 'text-gray-300 hover:text-[#00ff87] hover:bg-[#00ff87]/10'
                  }`}
                >
                  <i className={`${tab.icon} mr-3`}></i>
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="mt-8 pt-8 border-t border-[#00ff87]/20">
              <button
                onClick={logout}
                className="w-full flex items-center px-4 py-3 rounded-2xl text-red-400 hover:bg-red-500/20 transition-all duration-300"
              >
                <i className="ri-logout-box-line mr-3"></i>
                Déconnexion
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {renderContent()}
        </div>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`px-4 py-3 rounded-2xl border ${
              toast.type === 'success'
                ? 'bg-green-500/20 border-green-500/30 text-green-400'
                : 'bg-red-500/20 border-red-500/30 text-red-400'
            }`}
          >
            <div className="flex items-center space-x-2">
              <i className={`${
                toast.type === 'success' ? 'ri-check-line' : 'ri-error-warning-line'
              }`}></i>
              <span>{toast.message}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <AdminGuard>
      <Suspense fallback={
        <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00ff87]"></div>
        </div>
      }>
        <AdminDashboardContent />
      </Suspense>
    </AdminGuard>
  );
};

export default AdminDashboard;
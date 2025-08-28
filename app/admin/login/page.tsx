
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { login, getCurrentAuthMode } from '@/lib/auth';

const AdminLogin = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [authMode, setAuthMode] = useState('local');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const currentAuthMode = getCurrentAuthMode();
    setAuthMode(currentAuthMode);
    
    // Pré-remplir les champs selon le mode
    if (currentAuthMode === 'supabase') {
      setFormData({
        email: 'admin@ana.local',
        password: 'Admin2025!'
      });
    }

    // Configuration automatique de l'admin au chargement
    if (currentAuthMode === 'supabase') {
      setupAdmin();
    }
  }, []);

  const setupAdmin = async () => {
    try {
      const response = await fetch('https://vitayojqzavobuyofknl.supabase.co/functions/v1/setup-admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      const result = await response.json();
      console.log('Configuration admin:', result);
    } catch (error) {
      console.warn('Erreur configuration admin:', error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    setCapsLockOn(e.getModifierState('CapsLock'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(formData);
      router.push('/admin');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur de connexion';
      setError(errorMessage);
      
      // Si erreur de credentials, essayer de reconfigurer
      if (errorMessage.includes('Invalid login credentials') && authMode === 'supabase') {
        console.log('Tentative de reconfiguration admin...');
        await setupAdmin();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getDefaultCredentials = () => {
    if (authMode === 'local') {
      return {
        email: 'admin@synchronia-labs.ai',
        password: 'admin123'
      };
    } else {
      return {
        email: 'admin@ana.local',
        password: 'Admin2025!'
      };
    }
  };

  // Empêcher le rendu avant l'hydratation
  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-black/30 rounded-2xl p-8 border border-[#00ff87]/20 backdrop-blur-sm">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00ff87] mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const defaultCreds = getDefaultCredentials();

  return (
    <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-black/30 rounded-2xl p-8 border border-[#00ff87]/20 backdrop-blur-sm">
          <div className="text-center mb-8">
            <h1 className="font-['Pacifico'] text-3xl text-[#00ff87] drop-shadow-[0_0_10px_#00ff87] mb-2">
              Ana Admin
            </h1>
            <p className="text-gray-300">Accès administrateur</p>
            <div className="mt-2 text-xs text-gray-400">
              Mode: <span className={`font-semibold ${authMode === 'supabase' ? 'text-blue-400' : 'text-yellow-400'}`}>
                {authMode === 'supabase' ? 'Supabase (Production)' : 'Local (Développement)'}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#00ff87] mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87] focus:ring-2 focus:ring-[#00ff87]/20 transition-all duration-300"
                placeholder={defaultCreds.email}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#00ff87] mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  onKeyDown={handleKeyDown}
                  className="w-full px-4 py-3 pr-12 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white placeholder-gray-400 focus:outline-none focus:border-[#00ff87] focus:ring-2 focus:ring-[#00ff87]/20 transition-all duration-300"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#00ff87] transition-colors duration-300 w-6 h-6 flex items-center justify-center cursor-pointer"
                >
                  {showPassword ? (
                    <i className="ri-eye-off-line text-lg w-5 h-5 flex items-center justify-center"></i>
                  ) : (
                    <i className="ri-eye-line text-lg w-5 h-5 flex items-center justify-center"></i>
                  )}
                </button>
              </div>
              
              {capsLockOn && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-xs text-yellow-400 flex items-center space-x-1"
                >
                  <i className="ri-alert-line"></i>
                  <span>Attention : Caps Lock est activé</span>
                </motion.div>
              )}
            </div>

            <div className="p-3 rounded-2xl bg-[#00ff87]/10 border border-[#00ff87]/20 text-[#00ff87] text-sm">
              <div className="flex items-center space-x-2 mb-2">
                <i className="ri-information-line"></i>
                <span className="font-semibold">Identifiants :</span>
              </div>
              <div className="ml-6 space-y-1 text-xs">
                <div>Email : <code className="bg-black/30 px-1 rounded">{defaultCreds.email}</code></div>
                <div>Mot de passe : <code className="bg-black/30 px-1 rounded">{defaultCreds.password}</code></div>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 rounded-2xl bg-red-500/20 border border-red-500/30 text-red-400 text-sm"
              >
                <div className="flex items-center space-x-2">
                  <i className="ri-error-warning-line"></i>
                  <span>{error}</span>
                </div>
                {error.includes('Invalid login credentials') && (
                  <div className="mt-2 text-xs text-yellow-400">
                    Configuration automatique en cours... Réessayez dans quelques secondes.
                  </div>
                )}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-[#00ff87]/20 to-[#00ff87]/40 border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:from-[#00ff87]/30 hover:to-[#00ff87]/50 hover:shadow-[0_0_20px_#00ff87/30] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#00ff87]"></div>
                  <span>Connexion...</span>
                </div>
              ) : (
                'Se connecter'
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center text-xs text-gray-400">
            <p>
              {authMode === 'supabase' ? 
                'Production: authentification sécurisée via Supabase' : 
                'Développement: authentification locale pour tests'
              }
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;

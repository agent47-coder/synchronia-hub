'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetcher } from '@/lib/api';

interface SiteSettings {
  id?: number;
  site_title: string;
  tagline: string;
  hero_pitch: string;
  telegram_url: string;
  theme_primary: string;
  theme_secondary: string;
}

interface SettingsFormProps {
  onSuccess?: () => void;
  onError?: (message: string) => void;
}

const SettingsForm: React.FC<SettingsFormProps> = ({ onSuccess, onError }) => {
  const [settings, setSettings] = useState<SiteSettings>({
    site_title: '',
    tagline: '',
    hero_pitch: '',
    telegram_url: '',
    theme_primary: '#00ff87',
    theme_secondary: '#0a0f0a'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const data = await fetcher.get<SiteSettings>('/settings');
      setSettings(data);
    } catch (error) {
      console.error('Erreur lors du chargement des paramètres:', error);
    } finally {
      setIsFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await fetcher.put('/settings', settings);
      onSuccess?.();
    } catch (error) {
      onError?.('Erreur lors de la sauvegarde des paramètres');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00ff87]"></div>
      </div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Titre du site
          </label>
          <input
            type="text"
            value={settings.site_title}
            onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="Ana – QG d'IA autonome"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Tagline
          </label>
          <input
            type="text"
            value={settings.tagline}
            onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="Intelligence souveraine. Bots. Automation"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#00ff87] mb-2">
          Message Hero
        </label>
        <textarea
          value={settings.hero_pitch}
          onChange={(e) => setSettings({ ...settings, hero_pitch: e.target.value })}
          rows={3}
          className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
          placeholder="Tous les systèmes sont prêts pour le chaos, Commandant Na."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#00ff87] mb-2">
          URL Telegram
        </label>
        <input
          type="url"
          value={settings.telegram_url}
          onChange={(e) => setSettings({ ...settings, telegram_url: e.target.value })}
          className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
          placeholder="https://t.me/anarkia_notifier"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Couleur primaire
          </label>
          <input
            type="color"
            value={settings.theme_primary}
            onChange={(e) => setSettings({ ...settings, theme_primary: e.target.value })}
            className="w-full h-12 rounded-2xl bg-black/50 border border-[#00ff87]/30 cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Couleur secondaire
          </label>
          <input
            type="color"
            value={settings.theme_secondary}
            onChange={(e) => setSettings({ ...settings, theme_secondary: e.target.value })}
            className="w-full h-12 rounded-2xl bg-black/50 border border-[#00ff87]/30 cursor-pointer"
          />
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isLoading}
        className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#00ff87]/20 to-[#00ff87]/40 border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:from-[#00ff87]/30 hover:to-[#00ff87]/50 transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
      >
        {isLoading ? 'Sauvegarde...' : 'Sauvegarder'}
      </motion.button>
    </motion.form>
  );
};

export default SettingsForm;
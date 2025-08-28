'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetcher } from '@/lib/api';

interface Section {
  id?: number;
  slug: string;
  title: string;
  content_md: string;
  order: number;
}

interface SectionFormProps {
  section?: Section;
  onSuccess?: () => void;
  onError?: (message: string) => void;
  onCancel?: () => void;
}

const SectionForm: React.FC<SectionFormProps> = ({ 
  section, 
  onSuccess, 
  onError, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<Section>({
    slug: '',
    title: '',
    content_md: '',
    order: 0
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (section) {
      setFormData(section);
    }
  }, [section]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (section?.id) {
        await fetcher.put(`/sections/${section.id}`, formData);
      } else {
        await fetcher.post('/sections', formData);
      }
      onSuccess?.();
    } catch (error) {
      onError?.('Erreur lors de la sauvegarde de la section');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-[#00ff87]">
          {section ? 'Modifier la section' : 'Nouvelle section'}
        </h3>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Slug
            </label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
              placeholder="section-slug"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Ordre
            </label>
            <input
              type="number"
              required
              value={formData.order}
              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Titre
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="Titre de la section"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Contenu (Markdown)
          </label>
          <textarea
            required
            value={formData.content_md}
            onChange={(e) => setFormData({ ...formData, content_md: e.target.value })}
            rows={8}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="## Contenu de la section..."
          />
        </div>

        <div className="flex items-center space-x-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#00ff87]/20 to-[#00ff87]/40 border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:from-[#00ff87]/30 hover:to-[#00ff87]/50 transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
          >
            {isLoading ? 'Sauvegarde...' : 'Sauvegarder'}
          </motion.button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 rounded-2xl border border-gray-600 text-gray-300 hover:bg-gray-600/20 transition-all duration-300 whitespace-nowrap"
            >
              Annuler
            </button>
          )}
        </div>
      </form>
    </motion.div>
  );
};

export default SectionForm;
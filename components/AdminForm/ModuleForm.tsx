'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetcher } from '@/lib/api';

interface Module {
  id?: number;
  name: string;
  description: string;
  status: 'alpha' | 'beta' | 'live';
  tags: string[];
  price?: number;
  featured: boolean;
}

interface ModuleFormProps {
  module?: Module;
  onSuccess?: () => void;
  onError?: (message: string) => void;
  onCancel?: () => void;
}

const ModuleForm: React.FC<ModuleFormProps> = ({ 
  module, 
  onSuccess, 
  onError, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<Module>({
    name: '',
    description: '',
    status: 'alpha',
    tags: [],
    price: undefined,
    featured: false
  });
  const [tagInput, setTagInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (module) {
      setFormData(module);
    }
  }, [module]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend = {
        ...formData,
        price: formData.price || null
      };

      if (module?.id) {
        await fetcher.put(`/modules/${module.id}`, dataToSend);
      } else {
        await fetcher.post('/modules', dataToSend);
      }
      onSuccess?.();
    } catch (error) {
      onError?.('Erreur lors de la sauvegarde du module');
    } finally {
      setIsLoading(false);
    }
  };

  const addTag = (tag: string) => {
    if (tag.trim() && !formData.tags.includes(tag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tag.trim()]
      });
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
      setTagInput('');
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
          {module ? 'Modifier le module' : 'Nouveau module'}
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
        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Nom
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="Nom du module"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Description
          </label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="Description du module"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Statut
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as Module['status'] })}
              className="w-full px-4 py-3 pr-8 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            >
              <option value="alpha">Alpha</option>
              <option value="beta">Beta</option>
              <option value="live">Live</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Prix (optionnel)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.price || ''}
              onChange={(e) => setFormData({ ...formData, price: e.target.value ? parseFloat(e.target.value) : undefined })}
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#00ff87] mb-2">
            Tags
          </label>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={handleTagKeyPress}
            onBlur={() => {
              if (tagInput.trim()) {
                addTag(tagInput);
                setTagInput('');
              }
            }}
            className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
            placeholder="Ajouter un tag (Entrée ou virgule pour valider)"
          />
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#00ff87]/20 text-[#00ff87] text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="ml-2 text-[#00ff87]/60 hover:text-[#00ff87]"
                  >
                    <i className="ri-close-line text-sm"></i>
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="featured"
            checked={formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            className="w-4 h-4 rounded border-[#00ff87]/30 bg-black/50 text-[#00ff87] focus:ring-[#00ff87]/20"
          />
          <label htmlFor="featured" className="text-sm text-[#00ff87]">
            Module en vedette
          </label>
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

export default ModuleForm;
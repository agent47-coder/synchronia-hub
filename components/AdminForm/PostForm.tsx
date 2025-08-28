'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetcher } from '@/lib/api';

interface Post {
  id?: number;
  title: string;
  slug: string;
  excerpt: string;
  content_md: string;
  cover_url?: string;
  published_at?: string;
}

interface PostFormProps {
  post?: Post;
  onSuccess?: () => void;
  onError?: (message: string) => void;
  onCancel?: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ 
  post, 
  onSuccess, 
  onError, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<Post>({
    title: '',
    slug: '',
    excerpt: '',
    content_md: '',
    cover_url: '',
    published_at: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (post) {
      setFormData({
        ...post,
        published_at: post.published_at ? new Date(post.published_at).toISOString().slice(0, 16) : ''
      });
    }
  }, [post]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (title: string) => {
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend = {
        ...formData,
        published_at: formData.published_at || null,
        cover_url: formData.cover_url || null
      };

      if (post?.id) {
        await fetcher.put(`/posts/${post.id}`, dataToSend);
      } else {
        await fetcher.post('/posts', dataToSend);
      }
      onSuccess?.();
    } catch (error) {
      onError?.('Erreur lors de la sauvegarde de l\'article');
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
          {post ? 'Modifier l\'article' : 'Nouvel article'}
        </h3>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="px-3 py-1 rounded-xl bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors text-sm whitespace-nowrap"
          >
            {showPreview ? 'Éditer' : 'Aperçu'}
          </button>
          {onCancel && (
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          )}
        </div>
      </div>

      {showPreview ? (
        <div className="space-y-4">
          <div className="bg-black/50 rounded-2xl p-6 border border-[#00ff87]/10">
            <h2 className="text-2xl font-bold text-[#00ff87] mb-2">{formData.title}</h2>
            <p className="text-gray-300 mb-4">{formData.excerpt}</p>
            {formData.cover_url && (
              <img 
                src={formData.cover_url} 
                alt={formData.title}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
            )}
            <div className="prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-gray-300">{formData.content_md}</pre>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Titre
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
              placeholder="Titre de l'article"
            />
          </div>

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
              placeholder="slug-de-l-article"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Extrait
            </label>
            <textarea
              required
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
              placeholder="Résumé de l'article"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#00ff87] mb-2">
                Image de couverture (URL)
              </label>
              <input
                type="url"
                value={formData.cover_url}
                onChange={(e) => setFormData({ ...formData, cover_url: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#00ff87] mb-2">
                Date de publication
              </label>
              <input
                type="datetime-local"
                value={formData.published_at}
                onChange={(e) => setFormData({ ...formData, published_at: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#00ff87] mb-2">
              Contenu (Markdown)
            </label>
            <textarea
              required
              value={formData.content_md}
              onChange={(e) => setFormData({ ...formData, content_md: e.target.value })}
              rows={12}
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-[#00ff87]/30 text-white focus:outline-none focus:border-[#00ff87] transition-all duration-300 font-mono text-sm"
              placeholder="# Votre contenu en Markdown..."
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
      )}
    </motion.div>
  );
};

export default PostForm;
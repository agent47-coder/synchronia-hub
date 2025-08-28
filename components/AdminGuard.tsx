
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, checkAdminPermissions, getCurrentAuthMode } from '@/lib/auth';

interface AdminGuardProps {
  children: React.ReactNode;
}

const AdminGuard: React.FC<AdminGuardProps> = ({ children }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authenticated = isAuthenticated();
        
        if (!authenticated) {
          router.push('/admin/login');
          return;
        }

        // Vérifier les permissions admin en mode Supabase
        const authMode = getCurrentAuthMode();
        if (authMode === 'supabase') {
          const hasAdminPermissions = await checkAdminPermissions();
          
          if (!hasAdminPermissions) {
            setError('Accès refusé - Permissions administrateur requises');
            setTimeout(() => {
              router.push('/admin/login');
            }, 2000);
            return;
          }
        }
        
        setIsAuthed(true);
        setIsLoading(false);
      } catch (error) {
        console.error('Erreur lors de la vérification des permissions:', error);
        setError('Erreur lors de la vérification des permissions');
        setTimeout(() => {
          router.push('/admin/login');
        }, 2000);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00ff87] mx-auto mb-4"></div>
          <p className="text-gray-300">Vérification des permissions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0f0a] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4">
            <i className="ri-error-warning-line text-4xl"></i>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Accès refusé</h2>
          <p className="text-gray-300 mb-4">{error}</p>
          <p className="text-sm text-gray-400">Redirection en cours...</p>
        </div>
      </div>
    );
  }

  if (!isAuthed) {
    return null;
  }

  return <>{children}</>;
};

export default AdminGuard;

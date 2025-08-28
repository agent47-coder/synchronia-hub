
'use client';

import { setToken as setApiToken, getToken, removeToken } from './api';
import { getSupabaseClient, isSupabaseConfigured } from './supabase';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user?: any;
}

// Configuration des modes d'authentification
const getAuthMode = () => {
  return process.env.NEXT_PUBLIC_AUTH_MODE || 'local';
};

const getLocalCredentials = () => {
  return {
    email: process.env.LOCAL_ADMIN_EMAIL || 'admin@synchronia-labs.ai',
    password: process.env.LOCAL_ADMIN_PASSWORD || 'admin123'
  };
};

// Fonction pour créer l'utilisateur admin si nécessaire
const ensureAdminUserExists = async () => {
  try {
    const response = await fetch('/api/create-admin-user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      console.warn('Impossible de créer l\'utilisateur admin automatiquement');
    }
  } catch (error) {
    console.warn('Erreur lors de la création automatique de l\'admin:', error);
  }
};

export const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const authMode = getAuthMode();

  if (authMode === 'supabase' && isSupabaseConfigured()) {
    // Authentification via Supabase
    try {
      const supabase = getSupabaseClient();
      
      console.log('Mode Supabase activé, tentative de connexion pour:', credentials.email);
      
      // Essayer de créer l'utilisateur admin si c'est le premier login
      if (credentials.email === 'admin@ana.local') {
        await ensureAdminUserExists();
      }
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (error) {
        console.error('Erreur Supabase:', error);
        
        // Messages d'erreur plus clairs
        if (error.message.includes('Invalid login credentials')) {
          throw new Error('Email ou mot de passe incorrect. Utilisez: admin@ana.local / Admin2025!');
        } else if (error.message.includes('Email not confirmed')) {
          throw new Error('Email non confirmé. Vérifiez votre boîte mail.');
        } else {
          throw new Error(`Erreur de connexion: ${error.message}`);
        }
      }

      if (!data.session || !data.user) {
        throw new Error('Aucune session créée');
      }

      console.log('Utilisateur connecté:', data.user.email);
      
      // Vérifier les permissions admin de plusieurs façons
      const isAdminByMetadata = data.user.user_metadata?.is_admin === true;
      const isAdminByEmail = credentials.email === 'admin@ana.local';
      
      // Vérifier si l'utilisateur est dans la table admin_users
      let isAdminByTable = false;
      try {
        const { data: adminCheck, error: adminError } = await supabase
          .from('admin_users')
          .select('is_admin, user_id')
          .eq('email', credentials.email)
          .single();

        if (!adminError && adminCheck) {
          isAdminByTable = adminCheck.is_admin === true;
          
          // Mettre à jour l'user_id si manquant
          if (!adminCheck.user_id) {
            await supabase
              .from('admin_users')
              .update({ user_id: data.user.id })
              .eq('email', credentials.email);
          }
        }
      } catch (dbError) {
        console.warn('Erreur vérification table admin:', dbError);
      }
      
      const isAdmin = isAdminByMetadata || isAdminByTable || isAdminByEmail;
      
      console.log('Vérification admin:', {
        metadata: isAdminByMetadata,
        table: isAdminByTable,
        email: isAdminByEmail,
        final: isAdmin
      });
      
      if (!isAdmin) {
        await supabase.auth.signOut();
        throw new Error('Permissions administrateur requises');
      }

      const response: LoginResponse = {
        access_token: data.session.access_token,
        token_type: 'Bearer',
        user: data.user
      };

      setApiToken(response.access_token);
      return response;
    } catch (error) {
      console.error('Erreur complète:', error);
      throw new Error(error instanceof Error ? error.message : 'Erreur de connexion Supabase');
    }
  } else {
    // Authentification locale
    console.log('Mode local activé');
    const localCreds = getLocalCredentials();
    
    if (credentials.email === localCreds.email && 
        credentials.password === localCreds.password) {
      
      const mockToken = btoa(`${credentials.email}:${Date.now()}`);
      const response: LoginResponse = {
        access_token: mockToken,
        token_type: 'Bearer'
      };
      
      setApiToken(response.access_token);
      return response;
    }
    
    throw new Error('Email ou mot de passe incorrect');
  }
};

export const logout = async () => {
  const authMode = getAuthMode();

  if (authMode === 'supabase' && isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      await supabase.auth.signOut();
    } catch (error) {
      console.warn('Erreur lors de la déconnexion Supabase:', error);
    }
  }

  removeToken();
  if (typeof window !== 'undefined') {
    window.location.href = '/admin/login';
  }
};

export const isAuthenticated = (): boolean => {
  return !!getToken();
};

export const getCurrentUser = async () => {
  const authMode = getAuthMode();
  
  if (authMode === 'supabase' && isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data: { user } } = await supabase.auth.getUser();
      return user;
    } catch (error) {
      return null;
    }
  }
  
  return null;
};

export const checkAdminPermissions = async (): Promise<boolean> => {
  const authMode = getAuthMode();
  
  if (authMode === 'supabase' && isSupabaseConfigured()) {
    try {
      const user = await getCurrentUser();
      return user?.user_metadata?.is_admin === true;
    } catch (error) {
      return false;
    }
  }
  
  return isAuthenticated();
};

export const getStoredToken = (): string | null => {
  return getToken();
};

export const getCurrentAuthMode = () => {
  return getAuthMode();
};

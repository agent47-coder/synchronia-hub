'use client';

import { useEffect } from 'react';

const ConsoleLogger = () => {
  useEffect(() => {
    // Supprimer les erreurs PWA communes
    const originalError = console.error;
    console.error = (...args: any[]) => {
      const message = args[0];
      
      // Filtrer les erreurs PWA non critiques
      if (typeof message === 'string') {
        if (message.includes('manifest') && message.includes('icon')) return;
        if (message.includes('Failed to load resource') && message.includes('icon')) return;
        if (message.includes('favicon')) return;
      }
      
      originalError.apply(console, args);
    };

    // Log des infos de démarrage
    console.log(
      '%c🚀 Synchronia Labs AI',
      'color: #00ff87; font-size: 20px; font-weight: bold;'
    );
    console.log(
      '%cMode Auth:',
      'color: #00ff87; font-weight: bold;',
      process.env.NEXT_PUBLIC_AUTH_MODE || 'local'
    );
    console.log(
      '%cEnvironment:',
      'color: #00ff87; font-weight: bold;',
      process.env.NODE_ENV
    );

    return () => {
      console.error = originalError;
    };
  }, []);

  return null;
};

export default ConsoleLogger;
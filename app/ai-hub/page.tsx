'use client';

import { useEffect, useState } from 'react';

export const dynamic = 'force-dynamic';   // évite la pré-génération statique
export const revalidate = 0;

export default function AiHubPage() {
  // exemple : lecture d'une préférence stockée
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem('theme');
      setTheme(v);
    } catch {
      // ignore si indisponible
    }
  }, []);

  // ... le reste de ta page; utilise "theme" au lieu de lire localStorage pendant le render
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">AI Hub</h1>
      <p className="opacity-70">Theme: {theme ?? 'default'}</p>
      {/* ton UI */}
    </main>
  );
}

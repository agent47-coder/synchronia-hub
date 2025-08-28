'use client';

import { useEffect, useState } from 'react';

// optionnel mais pratique pour éviter la pré-génération
export const dynamic = 'force-dynamic';

export default function AiHubPage() {
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem('theme');
      setTheme(v);
    } catch {}
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">AI Hub</h1>
      <p className="opacity-70">Theme: {theme ?? 'default'}</p>
    </main>
  );
}

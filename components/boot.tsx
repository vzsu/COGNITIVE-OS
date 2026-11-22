'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { ensureContent } from '@/lib/store/content';

/** Seeds content from items.json, applies theme, registers the offline service worker. */
export function Boot({ children }: { children: ReactNode }) {
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    ensureContent().catch((e) => setError(String(e?.message ?? e)));
    try {
      const t = localStorage.getItem('mindos.theme');
      if (t === 'light') document.documentElement.dataset.theme = 'light';
    } catch {}
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production')
      navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return (
    <>
      {error && <p className="mx-auto max-w-md px-4 pt-4 text-sm text-amber-400">Content didn&apos;t load: {error}</p>}
      {children}
    </>
  );
}

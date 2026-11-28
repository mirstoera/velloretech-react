import { useEffect } from 'react';
import { registerEnquiryBackend } from '../lib/supabase';

const loaded = new Set();

function loadScript(file) {
  return new Promise((resolve, reject) => {
    const src = `${import.meta.env.BASE_URL}legacy/${file}`;
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.dataset.legacy = file;
    s.onload = resolve;
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(s);
  });
}

/**
 * Runs the original (unchanged) vanilla JS files, in order, once React has
 * committed the markup. They find their elements by id/class exactly like before.
 * Each page is a separate HTML entry, so every visit is a fresh load.
 */
export function useLegacyScripts(files) {
  useEffect(() => {
    let cancelled = false;
    registerEnquiryBackend();
    (async () => {
      // lucide.js auto-ran at DOMContentLoaded, before React rendered: draw the icons now.
      try { window.lucide && window.lucide.createIcons(); } catch (e) { console.error(e); }
      for (const f of files) {
        if (cancelled || loaded.has(f)) continue;
        loaded.add(f);
        try { await loadScript(f); } catch (e) { console.error(e); }
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

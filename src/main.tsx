import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/index.css';
import App from './app/App';

// ── Inject PWA meta tags at runtime ──────────────────────────
// (Figma Make doesn't expose index.html, so we do this here)
(function injectPWAMeta() {
  const head = document.head;

  const links: Array<{ rel: string; href: string; sizes?: string }> = [
    { rel: 'manifest',         href: '/manifest.json' },
    { rel: 'apple-touch-icon', href: '/icons/icon-192.png' },
    { rel: 'apple-touch-icon', href: '/icons/icon-152.png', sizes: '152x152' },
  ];
  links.forEach(({ rel, href, sizes }) => {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const el = document.createElement('link');
    el.rel = rel;
    el.href = href;
    if (sizes) el.setAttribute('sizes', sizes);
    head.appendChild(el);
  });

  const metas: Array<{ name: string; content: string }> = [
    { name: 'theme-color',                          content: '#111111'   },
    { name: 'apple-mobile-web-app-capable',         content: 'yes'       },
    { name: 'apple-mobile-web-app-status-bar-style',content: 'black'     },
    { name: 'apple-mobile-web-app-title',           content: 'Afterword' },
  ];
  metas.forEach(({ name, content }) => {
    if (document.querySelector(`meta[name="${name}"]`)) return;
    const el = document.createElement('meta');
    el.name = name;
    el.content = content;
    head.appendChild(el);
  });
})();

// ── App ──────────────────────────────────────────────────────
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// ── Service Worker ───────────────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => console.log('[SW] registered:', reg.scope))
      .catch((err) => console.warn('[SW] failed:', err));
  });
}
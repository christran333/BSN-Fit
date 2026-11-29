import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import App, { EMBED } from './App.jsx';
import { useRoute } from './router.js';
import './styles.css';

// The site has three parts, all on hash routes so it runs as static files:
//   #/home          landing page: choose the presentation or the product
//   #/deck/<n>      the presentation (#/print: every slide, for PDF)
//   everything else the Fit Check prototype (#/coach, #/r/<token>, #/sms/…)
const Landing = lazy(() => import('./deck/Landing.jsx'));
const Deck = lazy(() => import('./deck/Deck.jsx'));
const Print = lazy(() => import('./deck/Print.jsx'));

// Agentation: click-to-annotate toolbar for design feedback to an AI agent.
// On by default everywhere while we polish. ?annotate=off hides it in that
// browser (remembered); ?annotate turns it back on. Hide it before presenting.
const Agentation = lazy(() => import('agentation').then((m) => ({ default: m.Agentation })));

function annotateEnabled() {
  if (EMBED) return false;
  if (import.meta.env.DEV || import.meta.env.VITE_ANNOTATE === '1') return true;
  try {
    const param = new URLSearchParams(window.location.search).get('annotate');
    if (param !== null) {
      const on = param !== 'off' && param !== '0';
      localStorage.setItem('bsn-annotate', on ? '1' : '0');
      return on;
    }
    return localStorage.getItem('bsn-annotate') !== '0'; // on by default while we polish
  } catch {
    return false;
  }
}

if (EMBED) {
  document.documentElement.classList.add('embed');
  // Esc inside a phone hands control back to the presentation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.parent.postMessage({ fitcheck: 'esc' }, window.location.origin);
  });
}

function Root() {
  const path = useRoute();
  if (EMBED) return <App />;
  if (path === '/home') return <Landing />;
  if (path === '/print') return <Print />;
  if (path === '/deck' || path.startsWith('/deck/')) return <Deck />;
  return <App />;
}

createRoot(document.getElementById('root')).render(
  <>
    <Suspense fallback={null}>
      <Root />
    </Suspense>
    {annotateEnabled() && (
      <Suspense fallback={null}>
        <Agentation />
      </Suspense>
    )}
  </>
);

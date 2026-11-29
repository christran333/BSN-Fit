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
  </>
);

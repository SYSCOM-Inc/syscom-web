import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Production builds are pre-rendered (scripts/prerender.mjs), so #root has
// real DOM already — use hydrateRoot to attach to it. In dev, #root is empty,
// so fall back to createRoot.
//
// Every page with prerendered HTML is imported eagerly in App.tsx (only the 404 page is lazy, and it has no
// prerendered HTML), so hydration never waits on a route chunk. The ROUTE_PRELOAD map that used to await lazy
// chunks here is gone (site audit, 2026-12-06).

const root = document.getElementById('root')!;
const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

function boot() {
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, tree);
  else ReactDOM.createRoot(root).render(tree);
}

boot();

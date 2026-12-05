import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ErrorBoundary } from '@shared/components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

// Manages scroll on navigation:
//  - With a hash (e.g. search-result deep links to /services#capture), scroll to
//    that section. Lazy pages render after a tick, so retry briefly.
//  - Without a hash, reset to the top for a fresh view on every navigation —
//    including clicking the logo/Home while already on a page (keyed on
//    location.key, which changes on each navigation even to the same path).
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 72; // fixed navbar offset
          window.scrollTo({ top, behavior: 'smooth' });
        } else if (tries++ < 12) {
          window.setTimeout(tryScroll, 60);
        }
      };
      tryScroll();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, key]);
  return null;
}

// Home is eager (originally to fix the Suspense-fallback footer CLS — #14/#16).
//
// All platform pages are *also* eager. Reason: even with prerendered HTML in
// place + main.tsx awaiting the route chunk before hydrateRoot, React 18's
// hydration with React.lazy still races against the chunk fetch under
// real-world latency (we measured CLS 0.322 in 4/5 mobile Lighthouse runs on
// the lazy platform routes — the same footer-shift bug as #14, just on
// different routes). When the platform component is statically imported,
// Suspense never activates, the prerendered DOM hydrates cleanly, CLS = 0.
//
// Cost: ~30 KB added to the main entry bundle (6 platform pages, ~5 KB each
// post-gzip). Acceptable since platform pages are the highest-value
// direct-land SEO surface and need predictable CWV.
//
import Home from './pages/Home';
import TungstenTotalAgility from './pages/platforms/TungstenTotalAgility';
import TungstenCapture from './pages/platforms/TungstenCapture';
import IbmFileNet from './pages/platforms/IbmFileNet';
import IbmBaw from './pages/platforms/IbmBaw';
import IbmDatacap from './pages/platforms/IbmDatacap';
import HylandOnBase from './pages/platforms/HylandOnBase';
import IbmContentManager from './pages/platforms/IbmContentManager';
// Service, industry and ImagePlus pages: DRAFTS waiting on Mark (each shows a draft box and is noindex). Eager
// for the same reason as the platform pages.
import IbmImagePlus from './pages/platforms/IbmImagePlus';
import AiDocumentProcessing from './pages/services/AiDocumentProcessing';
import ManagedServices from './pages/services/ManagedServices';
import Staffing from './pages/services/Staffing';
import CustomApplications from './pages/services/CustomApplications';
import Government from './pages/industries/Government';
import FinancialServices from './pages/industries/FinancialServices';
// Product pages are eager for the same reason as the platform pages: they are direct-land search pages.
import ProductPage from './components/ProductPage';
// The remaining pages are eager too (site audit, 2026-12-06): on the live site /services, /products and /contact
// still showed the footer shift (CLS 0.32, the whole of their low Lighthouse scores) while the eager platform pages
// showed 0.02. Their chunks were 3-5 KB each, so the bundle cost is small. Only the 404 page stays lazy; it has no
// prerendered HTML to protect.
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import PlatformsIndex from './pages/platforms/PlatformsIndex';
import Privacy from './pages/Privacy';
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <ErrorBoundary>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main id="main-content" className="flex-1 pt-16">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/ai-document-processing" element={<AiDocumentProcessing />} />
              <Route path="/services/managed-services" element={<ManagedServices />} />
              <Route path="/services/staffing" element={<Staffing />} />
              <Route path="/services/custom-applications" element={<CustomApplications />} />
              <Route path="/industries/government" element={<Government />} />
              <Route path="/industries/financial-services" element={<FinancialServices />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/anysource-migrator" element={<ProductPage id="asm" />} />
              <Route path="/products/ais-bridge" element={<ProductPage id="ais-bridge" />} />
              <Route path="/products/ibig" element={<ProductPage id="ibig" />} />
              <Route path="/products/content-services" element={<ProductPage id="content-services" />} />
              <Route path="/products/content-viewer" element={<ProductPage id="content-viewer" />} />
              <Route path="/products/ais-ee" element={<ProductPage id="ais-ee" />} />
              <Route path="/products/asimport" element={<ProductPage id="asimport" />} />
              <Route path="/products/ip2cm" element={<ProductPage id="ip2cm" />} />
              <Route path="/products/mvs-connect" element={<ProductPage id="mvs-connect" />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/platforms" element={<PlatformsIndex />} />
              <Route path="/platforms/tungsten-totalagility" element={<TungstenTotalAgility />} />
              <Route path="/platforms/tungsten-capture" element={<TungstenCapture />} />
              <Route path="/platforms/ibm-filenet" element={<IbmFileNet />} />
              <Route path="/platforms/ibm-baw" element={<IbmBaw />} />
              <Route path="/platforms/ibm-datacap" element={<IbmDatacap />} />
              <Route path="/platforms/hyland-onbase" element={<HylandOnBase />} />
              <Route path="/platforms/ibm-content-manager" element={<IbmContentManager />} />
              <Route path="/platforms/ibm-imageplus" element={<IbmImagePlus />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

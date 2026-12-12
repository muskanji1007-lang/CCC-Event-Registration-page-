import React, { Suspense, lazy, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CccBackdrop from './components/CccBackdrop';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';

const AboutSection = lazy(() => import('./components/AboutSection'));
const EventHighlights = lazy(() => import('./components/EventHighlights'));
const RegistrationSection = lazy(() => import('./components/RegistrationSection'));
const ReceiptLookupModal = lazy(() => import('./components/ReceiptLookupModal'));

function ViewFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex w-full max-w-4xl items-center justify-center px-4 py-20 font-mono text-xs text-[#9A9AA2]"
    >
      Loading view...
    </div>
  );
}

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const navigateTo = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="editorial-grid-bg relative flex min-h-screen flex-col bg-[#0B0B0D] text-[#F4F3EE]">
      <CccBackdrop />

      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        onOpenReceipt={() => setShowReceiptModal(true)}
      />

      <main className="relative z-10 flex flex-1 items-start">
        <Suspense fallback={<ViewFallback />}>
          <AnimatePresence mode="wait">
            {activeView === 'home' && (
              <HeroSection
                key="view-home"
                onOpenRegister={() => navigateTo('register')}
                onOpenHighlights={() => navigateTo('highlights')}
              />
            )}

            {activeView === 'about' && (
              <AboutSection
                key="view-about"
                onBackHome={() => navigateTo('home')}
                onOpenRegister={() => navigateTo('register')}
              />
            )}

            {activeView === 'highlights' && (
              <EventHighlights
                key="view-highlights"
                onBackHome={() => navigateTo('home')}
                onOpenRegister={() => navigateTo('register')}
              />
            )}

            {activeView === 'register' && (
              <RegistrationSection
                key="view-register"
                onBackHome={() => navigateTo('home')}
                onOpenReceipt={() => setShowReceiptModal(true)}
                isReceiptModalOpen={showReceiptModal}
              />
            )}
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />

      {showReceiptModal && (
        <Suspense fallback={null}>
          <ReceiptLookupModal
            open={showReceiptModal}
            onClose={() => setShowReceiptModal(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

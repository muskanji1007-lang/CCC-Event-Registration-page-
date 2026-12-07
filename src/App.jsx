import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CccBackdrop from './components/CccBackdrop';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EventHighlights from './components/EventHighlights';
import RegistrationSection from './components/RegistrationSection';
import ReceiptLookupModal from './components/ReceiptLookupModal';
import Footer from './components/Footer';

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
      </main>

      <Footer />

      <ReceiptLookupModal
        open={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
      />
    </div>
  );
}

import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EventHighlights from './components/EventHighlights';
import RegistrationSection from './components/RegistrationSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#101113] text-[#F5F5F5]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EventHighlights />
        <RegistrationSection />
      </main>
      <Footer />
    </div>
  );
}

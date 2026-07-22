/**
 * Undangan Digital Pernikahan Pudriyansah & Siti Alawiyah
 */

import React, { useState, useEffect } from 'react';
import { Envelope } from './components/Envelope';
import { AudioPlayer } from './components/AudioPlayer';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuranVerse } from './components/QuranVerse';
import { Couple } from './components/Couple';
import { Events } from './components/Events';
import { Location } from './components/Location';
import { RsvpAndGuestbook } from './components/RsvpAndGuestbook';
import { DigitalGift } from './components/DigitalGift';
import { Footer } from './components/Footer';
import { LinkGeneratorModal } from './components/LinkGeneratorModal';
import { VercelGuideModal } from './components/VercelGuideModal';
import { RomanticBackground } from './components/RomanticBackground';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [autoPlayAudio, setAutoPlayAudio] = useState(false);
  const [isLinkGeneratorOpen, setIsLinkGeneratorOpen] = useState(false);
  const [isVercelGuideOpen, setIsVercelGuideOpen] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    // Read ?to= and owner query parameters from URL
    const searchParams = new URLSearchParams(window.location.search);
    const toParam = searchParams.get('to');
    const ownerParam = searchParams.get('owner') || searchParams.get('admin') || searchParams.get('mode');

    if (toParam) {
      setGuestName(toParam);
    }

    if (ownerParam === 'true' || ownerParam === '1' || ownerParam === 'owner' || window.location.hash === '#owner') {
      setIsOwner(true);
      localStorage.setItem('wedding_is_owner', 'true');
    } else if (toParam) {
      // Guest opened an invitation link - default to guest view
      setIsOwner(false);
    } else {
      const storedOwner = localStorage.getItem('wedding_is_owner');
      if (storedOwner === 'true') {
        setIsOwner(true);
      }
    }
  }, []);

  const handleToggleOwnerMode = () => {
    setIsOwner((prev) => {
      const next = !prev;
      localStorage.setItem('wedding_is_owner', next ? 'true' : 'false');
      return next;
    });
  };

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setAutoPlayAudio(true);
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-[#2c3e35] font-sans-body relative overflow-x-hidden selection:bg-[#d4af37] selection:text-white">
      {/* Dynamic Animated Romantic Background */}
      <RomanticBackground />

      {/* 1. Cover Envelope Overlay */}
      {!isEnvelopeOpen && (
        <Envelope onOpen={handleOpenEnvelope} guestName={guestName} />
      )}

      {/* 2. Audio Background Player */}
      <AudioPlayer autoPlayTrigger={autoPlayAudio} />

      {/* 3. Floating Navigation */}
      {isEnvelopeOpen && (
        <Navbar
          isOwner={isOwner}
          onOpenVercelGuide={() => setIsVercelGuideOpen(true)}
          onOpenLinkGenerator={() => setIsLinkGeneratorOpen(true)}
        />
      )}

      {/* Main Content Sections */}
      <main>
        <Hero
          guestName={guestName}
          isOwner={isOwner}
          onOpenLinkGenerator={() => setIsLinkGeneratorOpen(true)}
          onOpenVercelGuide={() => setIsVercelGuideOpen(true)}
        />

        <QuranVerse />

        <Couple />

        <Events />

        <Location />

        <RsvpAndGuestbook initialGuestName={guestName} />

        <DigitalGift />
      </main>

      {/* Footer */}
      <Footer
        isOwner={isOwner}
        onOpenVercelGuide={() => setIsVercelGuideOpen(true)}
        onOpenLinkGenerator={() => setIsLinkGeneratorOpen(true)}
        onToggleOwnerMode={handleToggleOwnerMode}
      />

      {/* Link Generator Modal */}
      <LinkGeneratorModal
        isOpen={isLinkGeneratorOpen}
        onClose={() => setIsLinkGeneratorOpen(false)}
      />

      {/* Vercel Deployment Step-by-Step Guide Modal */}
      <VercelGuideModal
        isOpen={isVercelGuideOpen}
        onClose={() => setIsVercelGuideOpen(false)}
      />
    </div>
  );
}

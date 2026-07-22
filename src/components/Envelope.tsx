import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, Heart, Sparkles, User, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COUPLE_ILLUSTRATION } from '../data/weddingData';

interface EnvelopeProps {
  onOpen: () => void;
  guestName: string;
}

export const Envelope: React.FC<EnvelopeProps> = ({ onOpen, guestName }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    
    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c5a059', '#e5c158', '#0d3b2e', '#ffffff', '#fdfbf7']
      });
    } catch (e) {
      console.log('Confetti triggered', e);
    }

    setTimeout(() => {
      onOpen();
    }, 900);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d3b2e] text-[#fdfbf7] p-4 overflow-hidden"
        >
          {/* Subtle Islamic Pattern Overlay */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#d4af37 1px, transparent 1px), radial-gradient(#d4af37 1px, #0d3b2e 1px)`,
              backgroundSize: '40px 40px',
              backgroundPosition: '0 0, 20px 20px'
            }}
          />

          {/* Golden Corner Floral Ornaments */}
          <div className="absolute top-4 left-4 w-20 h-20 border-t-2 border-l-2 border-[#d4af37]/60 pointer-events-none rounded-tl-xl" />
          <div className="absolute top-4 right-4 w-20 h-20 border-t-2 border-r-2 border-[#d4af37]/60 pointer-events-none rounded-tr-xl" />
          <div className="absolute bottom-4 left-4 w-20 h-20 border-b-2 border-l-2 border-[#d4af37]/60 pointer-events-none rounded-bl-xl" />
          <div className="absolute bottom-4 right-4 w-20 h-20 border-b-2 border-r-2 border-[#d4af37]/60 pointer-events-none rounded-br-xl" />

          {/* Envelope Body Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative max-w-md w-full bg-[#114b3d] border border-[#d4af37]/40 rounded-2xl shadow-2xl p-8 text-center backdrop-blur-md"
          >
            {/* Header Bismillah */}
            <div className="text-center mb-6">
              <span className="font-arabic text-2xl md:text-3xl text-[#e5c158] block leading-relaxed">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </span>
              <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]/80 mt-2 font-medium">
                Undangan Pernikahan
              </p>
            </div>

            {/* Couple Illustration Badge */}
            <div className="flex justify-center mb-4">
              <div className="w-24 h-24 rounded-full p-1 bg-[#d4af37]/30 border-2 border-[#d4af37] shadow-lg overflow-hidden">
                <img 
                  src={COUPLE_ILLUSTRATION} 
                  alt="Mempelai Pudriyansah & Siti Alawiyah" 
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Couple Names */}
            <div className="my-6">
              <h1 className="font-serif-title text-3xl md:text-4xl font-bold gold-gradient-text tracking-wide">
                PUDRIYANSAH
              </h1>
              <div className="flex items-center justify-center gap-3 my-2 text-[#e5c158]">
                <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#d4af37]"></span>
                <Heart className="w-5 h-5 fill-[#d4af37] text-[#d4af37] animate-pulse" />
                <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#d4af37]"></span>
              </div>
              <h1 className="font-serif-title text-3xl md:text-4xl font-bold gold-gradient-text tracking-wide">
                SITI ALAWIYAH
              </h1>
            </div>

            {/* Event Date */}
            <p className="text-sm text-[#fdfbf7]/90 font-light mb-8">
              Kamis, 27 Agustus 2026
            </p>

            {/* Guest Invitation Card */}
            <div className="bg-[#0d3b2e]/80 border border-[#d4af37]/30 rounded-xl p-5 mb-8 shadow-inner">
              <p className="text-xs text-[#d4af37] uppercase tracking-widest mb-1 flex items-center justify-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Kepada Yth. Bapak/Ibu/Saudara/i:
              </p>
              <h3 className="text-xl font-semibold text-[#ffffff] capitalize mt-1 font-sans-body">
                {guestName || 'Tamu Undangan'}
              </h3>
              <p className="text-[11px] text-[#fdfbf7]/60 italic mt-2">
                *Mohon maaf bila ada kesalahan penulisan nama/gelar
              </p>
            </div>

            {/* Open Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenInvitation}
              className="w-full py-3.5 px-6 bg-gradient-to-r from-[#d4af37] via-[#f0d683] to-[#9e7b32] text-[#0d3b2e] font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <MailOpen className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>Buka Undangan</span>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

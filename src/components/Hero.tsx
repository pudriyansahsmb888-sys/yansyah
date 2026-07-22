import React from 'react';
import { motion } from 'motion/react';
import { Heart, Share2, Rocket, Calendar, Clock, MapPin } from 'lucide-react';
import { Countdown } from './Countdown';
import { GROOM_DATA, BRIDE_DATA, AKAD_DATA, RESEPSI_DATA, QURAN_VERSE, COUPLE_ILLUSTRATION } from '../data/weddingData';

interface HeroProps {
  guestName: string;
  isOwner: boolean;
  onOpenLinkGenerator: () => void;
  onOpenVercelGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ guestName, isOwner, onOpenLinkGenerator, onOpenVercelGuide }) => {
  return (
    <section id="utama" className="relative min-h-screen flex flex-col items-center justify-center pt-12 pb-24 px-3 sm:px-6 bg-[#092920] text-[#2c3e35] overflow-hidden">
      {/* Background Outer Pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#d4af37 1px, transparent 1px), radial-gradient(#d4af37 1px, #092920 1px)`,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px'
        }}
      />

      {/* Main Luxury Invitation Card Container - Mirroring the Image Frame */}
      <div className="relative max-w-2xl w-full mx-auto my-4 bg-[#fdfbf7] border-8 border-[#d4af37]/30 rounded-[40px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
        
        {/* Double Gold Line Inner Frame */}
        <div className="p-6 sm:p-10 border-2 border-[#d4af37] rounded-[32px] m-2 relative">
          
          {/* Top Hanging Lanterns Graphic */}
          <div className="absolute top-2 left-4 sm:left-8 flex gap-2 pointer-events-none opacity-80">
            <div className="flex flex-col items-center">
              <div className="w-[1px] h-8 sm:h-12 bg-[#d4af37]" />
              <div className="w-5 h-7 sm:w-6 sm:h-8 border border-[#d4af37] bg-[#f5e6be] rounded-b-md shadow-md flex items-center justify-center">
                <div className="w-2 h-3 bg-[#e5c158] rounded-full animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-[1px] h-12 sm:h-16 bg-[#d4af37]" />
              <div className="w-6 h-8 sm:w-7 sm:h-9 border border-[#d4af37] bg-[#f5e6be] rounded-b-md shadow-md flex items-center justify-center">
                <div className="w-2.5 h-3.5 bg-[#e5c158] rounded-full animate-pulse" />
              </div>
            </div>
          </div>

          {/* Top Right White Floral Ornament Placeholder Graphic */}
          <div className="absolute top-0 right-0 w-32 sm:w-44 h-32 sm:h-44 pointer-events-none overflow-hidden rounded-tr-[30px]">
            <div className="absolute top-[-20px] right-[-20px] w-36 h-36 bg-gradient-to-br from-[#f0e6d2] via-[#ffffff] to-[#d4af37]/20 rounded-full blur-sm opacity-90" />
            <div className="absolute top-2 right-2 text-[#2c4c3e] text-xs font-serif italic opacity-75">
              🌸 🌹 🌿
            </div>
          </div>

          {/* Guest Greeting Header if specified */}
          {guestName && (
            <div className="text-center mb-6 pt-4">
              <span className="inline-block px-4 py-1.5 bg-[#0d3b2e] text-[#e5c158] border border-[#d4af37] rounded-full text-xs font-medium shadow-sm">
                Kepada Yth. <strong className="text-white capitalize">{guestName}</strong>
              </span>
            </div>
          )}

          {/* Bismillah Arabic Header */}
          <div className="text-center mt-2 mb-4">
            <span className="font-arabic text-3xl sm:text-5xl text-[#0d3b2e] leading-relaxed block tracking-wide">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </span>
          </div>

          {/* Salam Greeting */}
          <p className="text-center text-xs sm:text-sm font-semibold text-[#0d3b2e] mb-3">
            Assalamu’alaikum Warahmatullahi Wabarakatuh
          </p>

          <p className="text-center text-xs sm:text-sm text-[#4a5d52] max-w-md mx-auto leading-relaxed mb-6">
            Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
          </p>

          {/* Couple Illustration Photo */}
          <div className="flex justify-center my-6">
            <div className="relative p-2 bg-[#f5e6be] rounded-full border-4 border-[#d4af37] shadow-xl max-w-[200px] sm:max-w-[240px]">
              <img 
                src={COUPLE_ILLUSTRATION} 
                alt="Foto Mempelai Pudriyansah & Siti Alawiyah" 
                className="w-full h-auto rounded-full object-cover shadow-inner"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#0d3b2e] text-[#e5c158] border border-[#d4af37] px-3 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap shadow-md">
                Pudriyansah &amp; Siti
              </div>
            </div>
          </div>

          {/* GROOM SECTION */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center my-6"
          >
            <h1 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#0d3b2e] tracking-wider uppercase">
              {GROOM_DATA.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-[#7a8d81] font-medium mt-1">
              {GROOM_DATA.childNumber} dari <br className="sm:hidden" />
              <strong className="text-[#0d3b2e]">{GROOM_DATA.fatherName}</strong> &amp; <strong className="text-[#0d3b2e]">{GROOM_DATA.motherName}</strong>
            </p>
          </motion.div>

          {/* Divider "dengan" */}
          <div className="flex items-center justify-center gap-3 my-4">
            <span className="h-[1px] w-12 sm:w-20 bg-[#d4af37]" />
            <span className="font-serif-title text-sm italic text-[#9e7b32] font-semibold">
              dengan
            </span>
            <span className="h-[1px] w-12 sm:w-20 bg-[#d4af37]" />
          </div>

          {/* BRIDE SECTION */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center my-6"
          >
            <h1 className="font-serif-title text-3xl sm:text-4xl font-extrabold text-[#0d3b2e] tracking-wider uppercase">
              {BRIDE_DATA.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-[#7a8d81] font-medium mt-1">
              {BRIDE_DATA.childNumber} dari <br className="sm:hidden" />
              <strong className="text-[#0d3b2e]">{BRIDE_DATA.fatherName}</strong> &amp; <strong className="text-[#0d3b2e]">{BRIDE_DATA.motherName}</strong>
            </p>
          </motion.div>

          {/* Gold Decorative Line */}
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto my-8" />

          {/* EVENT SCHEDULE 2-COLUMN DISPLAY (Mirroring Image) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative my-6 text-center sm:text-left">
            {/* Center Vertical Divider for desktop */}
            <div className="hidden sm:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#d4af37]/60" />

            {/* Column 1: Akad Nikah */}
            <div className="sm:pr-4 flex flex-col items-center sm:items-start">
              <h3 className="font-serif-title text-base sm:text-lg font-bold text-[#0d3b2e] uppercase tracking-wider mb-2">
                AKAD NIKAH
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm text-[#3b4e43]">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#9e7b32] shrink-0" />
                  <span>{AKAD_DATA.dateStr}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9e7b32] shrink-0" />
                  <span>{AKAD_DATA.timeStr}</span>
                </p>
              </div>
            </div>

            {/* Column 2: Resepsi Pernikahan */}
            <div className="sm:pl-4 flex flex-col items-center sm:items-start pt-4 sm:pt-0 border-t sm:border-t-0 border-[#d4af37]/30">
              <h3 className="font-serif-title text-base sm:text-lg font-bold text-[#0d3b2e] uppercase tracking-wider mb-2">
                RESEPSI PERNIKAHAN
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm text-[#3b4e43]">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#9e7b32] shrink-0" />
                  <span>{RESEPSI_DATA.dateStr}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9e7b32] shrink-0" />
                  <span>{RESEPSI_DATA.timeStr}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Gold Decorative Line */}
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto my-8" />

          {/* LOKASI ACARA SECTION */}
          <div className="text-center my-6">
            <h3 className="font-serif-title text-base sm:text-lg font-bold text-[#0d3b2e] uppercase tracking-wider mb-2 flex items-center justify-center gap-1.5">
              <MapPin className="w-5 h-5 text-[#9e7b32]" />
              <span>LOKASI ACARA</span>
            </h3>
            <p className="font-bold text-sm sm:text-base text-[#0d3b2e]">
              {AKAD_DATA.locationName}
            </p>
            <p className="text-xs sm:text-sm text-[#4a5d52] max-w-sm mx-auto mt-1 leading-relaxed">
              {AKAD_DATA.address}
            </p>
          </div>

          {/* Gold Decorative Line */}
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto my-8" />

          {/* QURAN VERSE QUOTE BOX */}
          <div className="text-center my-6 max-w-md mx-auto bg-[#f5efe2] p-5 rounded-2xl border border-[#d4af37]/40 shadow-inner">
            <blockquote className="text-xs sm:text-sm text-[#3b4e43] italic leading-relaxed mb-2 font-serif">
              "{QURAN_VERSE.translation}"
            </blockquote>
            <p className="text-[11px] font-bold text-[#9e7b32] uppercase tracking-widest">
              {QURAN_VERSE.source}
            </p>
          </div>

          {/* CLOSING REMARKS */}
          <div className="text-center mt-8 text-xs sm:text-sm text-[#4a5d52] leading-relaxed space-y-3">
            <p>
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu kepada kedua mempelai.
            </p>
            <div className="flex justify-center my-2">
              <Heart className="w-4 h-4 fill-[#9e7b32] text-[#9e7b32]" />
            </div>
            <p className="font-semibold text-[#0d3b2e]">
              Wassalamu’alaikum Warahmatullahi Wabarakatuh
            </p>
          </div>

          {/* Live Countdown Component */}
          <div className="mt-10 pt-6 border-t border-[#d4af37]/40">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#9e7b32] mb-3">
              Menghitung Hari Menuju Hari Bahagia
            </p>
            <Countdown />
          </div>

          {/* Owner Action Bar - Only shown for Owner */}
          {isOwner && (
            <div className="mt-8 pt-6 border-t border-[#d4af37]/30 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onOpenLinkGenerator}
                className="px-4 py-2 bg-[#0d3b2e] hover:bg-[#114b3d] text-[#e5c158] border border-[#d4af37] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Buat Link Nama Tamu</span>
              </button>

              <button
                onClick={onOpenVercelGuide}
                className="px-4 py-2 bg-gradient-to-r from-[#d4af37] to-[#9e7b32] text-[#0d3b2e] rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md hover:scale-105 transition-all cursor-pointer"
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Cara Deploy Vercel (Panduan)</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};


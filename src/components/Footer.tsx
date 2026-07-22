import React, { useState } from 'react';
import { Heart, Rocket, Share2, ShieldCheck, Lock, Key } from 'lucide-react';
import { GROOM_DATA, BRIDE_DATA } from '../data/weddingData';

interface FooterProps {
  isOwner: boolean;
  onOpenVercelGuide: () => void;
  onOpenLinkGenerator: () => void;
  onRequestOwnerAuth: () => void;
  onLogoutOwner: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  isOwner,
  onOpenVercelGuide,
  onOpenLinkGenerator,
  onRequestOwnerAuth,
  onLogoutOwner,
}) => {
  const [clickCount, setClickCount] = useState(0);

  const handleCopyrightClick = () => {
    const nextCount = clickCount + 1;
    if (nextCount >= 3) {
      if (isOwner) {
        onLogoutOwner();
      } else {
        onRequestOwnerAuth();
      }
      setClickCount(0);
    } else {
      setClickCount(nextCount);
    }
  };

  return (
    <footer className="py-16 px-4 bg-[#08231c] text-[#fdfbf7] text-center border-t border-[#d4af37]/40 pb-28 relative z-10 shadow-2xl">
      <div className="max-w-2xl mx-auto space-y-6 bg-[#092d24]/90 p-6 sm:p-10 rounded-3xl border border-[#d4af37]/30 shadow-2xl backdrop-blur-md">
        <span className="font-arabic text-2xl sm:text-3xl text-[#e5c158] block leading-relaxed drop-shadow-md">
          وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ
        </span>

        <p className="text-xs sm:text-sm text-[#fdfbf7] leading-relaxed font-sans-body italic drop-shadow-sm max-w-lg mx-auto">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu kepada kedua mempelai.
        </p>

        <h3 className="font-serif-title text-2xl sm:text-4xl font-extrabold text-[#e5c158] tracking-wider uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {GROOM_DATA.name} &amp; {BRIDE_DATA.name}
        </h3>

        {/* Owner Menu - Only rendered if isOwner is true */}
        {isOwner && (
          <div className="pt-6 border-t border-[#d4af37]/20 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
              <button
                onClick={onOpenLinkGenerator}
                className="px-4 py-2 bg-[#114b3d] hover:bg-[#d4af37] hover:text-[#0d3b2e] text-[#e5c158] rounded-xl font-medium border border-[#d4af37]/40 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Buat Link Nama Tamu</span>
              </button>

              <button
                onClick={onOpenVercelGuide}
                className="px-4 py-2 bg-[#d4af37] text-[#0d3b2e] rounded-xl font-bold hover:bg-[#e5c158] transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Panduan Deploy Vercel</span>
              </button>
            </div>

            <button
              onClick={onLogoutOwner}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] text-emerald-400 bg-emerald-950/60 hover:bg-rose-950/80 hover:text-rose-300 rounded-full border border-emerald-500/30 hover:border-rose-500/40 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Modus Pemilik (Aktif) &bull; Keluar</span>
            </button>
          </div>
        )}

        <div className="pt-4 flex flex-col items-center gap-1">
          <p
            onClick={handleCopyrightClick}
            className="text-[11px] text-[#fdfbf7]/50 select-none cursor-pointer hover:text-[#e5c158] transition-colors flex items-center justify-center gap-1"
          >
            <span>Undangan Digital Pernikahan Pudriyansah &amp; Siti Alawiyah &copy; 2026. Made with</span>
            <Heart className="w-3 h-3 text-rose-500 inline fill-rose-500 mx-0.5" />
            <span>for Vercel Deployment.</span>
            {!isOwner && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  onRequestOwnerAuth();
                }}
                className="ml-1 opacity-20 hover:opacity-100 transition-opacity p-0.5 cursor-pointer text-[#e5c158]"
                title="Akses Pemilik (pudriyansahsmb888@gmail.com)"
              >
                <Key className="w-3 h-3" />
              </span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};



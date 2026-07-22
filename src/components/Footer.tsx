import React, { useState } from 'react';
import { Heart, Rocket, Share2, ShieldCheck, Lock } from 'lucide-react';
import { GROOM_DATA, BRIDE_DATA } from '../data/weddingData';

interface FooterProps {
  isOwner: boolean;
  onOpenVercelGuide: () => void;
  onOpenLinkGenerator: () => void;
  onToggleOwnerMode: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  isOwner,
  onOpenVercelGuide,
  onOpenLinkGenerator,
  onToggleOwnerMode,
}) => {
  const [clickCount, setClickCount] = useState(0);

  const handleCopyrightClick = () => {
    const nextCount = clickCount + 1;
    if (nextCount >= 3) {
      onToggleOwnerMode();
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
          <div className="pt-6 border-t border-[#d4af37]/20 flex flex-wrap items-center justify-center gap-3 text-xs">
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
        )}

        <div className="pt-4 flex flex-col items-center gap-2">
          <p
            onClick={handleCopyrightClick}
            className="text-[11px] text-[#fdfbf7]/50 select-none cursor-pointer hover:text-[#e5c158] transition-colors"
            title="Klik 3 kali untuk mengubah akses pemilik"
          >
            Undangan Digital Pernikahan Pudriyansah &amp; Siti Alawiyah &copy; 2026. Made with{' '}
            <Heart className="w-3 h-3 text-rose-500 inline fill-rose-500 mx-0.5" /> for Vercel Deployment.
          </p>

          <button
            onClick={onToggleOwnerMode}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] text-[#e5c158]/70 hover:text-[#e5c158] bg-white/5 hover:bg-white/10 rounded-full border border-[#d4af37]/20 transition-all cursor-pointer"
          >
            {isOwner ? (
              <>
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span>Modus Pemilik (Aktif) - Klik untuk sembunyikan</span>
              </>
            ) : (
              <>
                <Lock className="w-3 h-3 text-[#e5c158]/50" />
                <span>Akses Pemilik</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};


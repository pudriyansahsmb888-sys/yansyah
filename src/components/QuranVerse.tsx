import React from 'react';
import { motion } from 'motion/react';
import { QURAN_VERSE } from '../data/weddingData';
import { BookOpen } from 'lucide-react';

export const QuranVerse: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-[#fdfbf7] text-[#2c3e35]">
      <div className="max-w-2xl mx-auto text-center bg-white border border-[#d4af37]/30 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        {/* Subtle Watermark Ornament */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#d4af37]/5 rounded-tr-full pointer-events-none" />

        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0d3b2e]/10 text-[#0d3b2e] mb-6">
          <BookOpen className="w-6 h-6 text-[#9e7b32]" />
        </div>

        {/* Arabic Verse */}
        <p className="font-arabic text-2xl sm:text-3xl text-[#0d3b2e] leading-loose mb-6 dir-rtl">
          {QURAN_VERSE.arabic}
        </p>

        {/* Translation */}
        <blockquote className="text-sm sm:text-base text-[#4a5d52] font-sans-body italic leading-relaxed mb-4">
          "{QURAN_VERSE.translation}"
        </blockquote>

        <p className="text-xs font-semibold uppercase tracking-widest text-[#9e7b32]">
          {QURAN_VERSE.source}
        </p>
      </div>
    </section>
  );
};

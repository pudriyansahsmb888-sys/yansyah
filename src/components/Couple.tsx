import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { GROOM_DATA, BRIDE_DATA, COUPLE_ILLUSTRATION } from '../data/weddingData';

export const Couple: React.FC = () => {
  return (
    <section id="mempelai" className="py-20 px-4 bg-[#f9f6f0] text-[#2c3e35] relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9e7b32] font-semibold mb-2">
            Pasangan Mempelai
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#0d3b2e]">
            Mempelai Pria &amp; Mempelai Wanita
          </h2>
          <p className="text-xs sm:text-sm text-[#5a6e62] max-w-lg mx-auto mt-3">
            Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
          </p>
        </div>

        {/* Central Couple Featured Illustration Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-xs mx-auto mb-12 p-3 bg-white border-2 border-[#d4af37]/40 rounded-3xl shadow-xl relative"
        >
          <div className="rounded-2xl overflow-hidden border border-[#d4af37]/20">
            <img 
              src={COUPLE_ILLUSTRATION} 
              alt="Pudriyansah & Siti Alawiyah" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="mt-3 pb-1">
            <p className="font-serif-title text-lg font-bold text-[#0d3b2e]">Pudriyansah &amp; Siti Alawiyah</p>
            <p className="text-[11px] text-[#9e7b32] font-medium uppercase tracking-wider">Pasangan Mempelai Bahagia</p>
          </div>
        </motion.div>

        {/* Groom & Bride Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Groom Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-[#d4af37]/30 rounded-3xl p-8 shadow-xl text-center relative overflow-hidden group"
          >
            <div className="w-36 h-36 mx-auto mb-6 rounded-full overflow-hidden border-4 border-[#d4af37]/60 p-1 shadow-lg group-hover:border-[#9e7b32] transition-colors">
              <img
                src={GROOM_DATA.avatar}
                alt={GROOM_DATA.name}
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>

            <h3 className="font-serif-title text-2xl font-bold text-[#0d3b2e]">
              {GROOM_DATA.fullName}
            </h3>
            <p className="text-xs text-[#9e7b32] font-semibold uppercase tracking-wider mt-1 mb-3">
              {GROOM_DATA.childNumber}
            </p>

            <div className="text-sm text-[#4a5d52] space-y-1">
              <p className="font-medium text-gray-700">{GROOM_DATA.fatherName}</p>
              <p className="text-xs text-gray-500">&amp;</p>
              <p className="font-medium text-gray-700">{GROOM_DATA.motherName}</p>
            </div>
          </motion.div>

          {/* Bride Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-[#d4af37]/30 rounded-3xl p-8 shadow-xl text-center relative overflow-hidden group"
          >
            <div className="w-36 h-36 mx-auto mb-6 rounded-full overflow-hidden border-4 border-[#d4af37]/60 p-1 shadow-lg group-hover:border-[#9e7b32] transition-colors">
              <img
                src={BRIDE_DATA.avatar}
                alt={BRIDE_DATA.name}
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>

            <h3 className="font-serif-title text-2xl font-bold text-[#0d3b2e]">
              {BRIDE_DATA.fullName}
            </h3>
            <p className="text-xs text-[#9e7b32] font-semibold uppercase tracking-wider mt-1 mb-3">
              {BRIDE_DATA.childNumber}
            </p>

            <div className="text-sm text-[#4a5d52] space-y-1">
              <p className="font-medium text-gray-700">{BRIDE_DATA.fatherName}</p>
              <p className="text-xs text-gray-500">&amp;</p>
              <p className="font-medium text-gray-700">{BRIDE_DATA.motherName}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

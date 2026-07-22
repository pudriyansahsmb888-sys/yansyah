import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Home } from 'lucide-react';
import { AKAD_DATA, MAPS_URL } from '../data/weddingData';

export const Location: React.FC = () => {
  return (
    <section id="lokasi" className="py-20 px-4 bg-[#f9f6f0] text-[#2c3e35] relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9e7b32] font-semibold mb-2">
            Peta &amp; Penunjuk Arah
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#0d3b2e]">
            Lokasi Acara
          </h2>
          <p className="text-xs sm:text-sm text-[#5a6e62] max-w-lg mx-auto mt-3">
            Berikut detail alamat dan peta petunjuk arah menuju tempat acara pernikahan kami:
          </p>
        </div>

        {/* Location Details Box */}
        <div className="bg-white border border-[#d4af37]/30 rounded-3xl p-8 shadow-xl max-w-2xl mx-auto mb-10 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0d3b2e] text-[#e5c158] mb-4">
            <Home className="w-6 h-6" />
          </div>

          <h3 className="font-serif-title text-2xl font-bold text-[#0d3b2e] mb-2">
            {AKAD_DATA.locationName}
          </h3>

          <p className="text-base font-semibold text-[#9e7b32] mb-3">
            {AKAD_DATA.address}
          </p>

          <p className="text-xs text-gray-500 max-w-md mx-auto mb-6">
            Patokan: Kp. Pasir Kolotok RT 03 RW 01, Desa Cikadu, Kec. Pelabuhan Ratu, Kab. Sukabumi, Jawa Barat.
          </p>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0d3b2e] to-[#114b3d] text-[#e5c158] font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
            <span>Buka Google Maps</span>
          </a>
        </div>

        {/* Embedded Interactive Map Frame */}
        <div className="bg-white p-3 rounded-3xl border border-[#d4af37]/30 shadow-xl overflow-hidden max-w-3xl mx-auto relative group">
          <div className="w-full h-80 rounded-2xl overflow-hidden relative">
            <iframe
              title="Lokasi Pernikahan Cikadu Pelabuhanratu"
              src="https://maps.google.com/maps?q=-6.9707148,106.5996595+(Kediaman+Mempelai+Wanita+-+Desa+Cikadu)&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Clickable Overlay Banner linking directly to MAPS_URL */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-3 right-3 bg-[#0d3b2e] text-[#e5c158] border border-[#d4af37] px-4 py-2 rounded-xl text-xs font-semibold shadow-lg flex items-center gap-2 hover:bg-[#114b3d] transition-all cursor-pointer z-10"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Buka di Google Maps App</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

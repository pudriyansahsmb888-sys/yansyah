import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Share2, MessageCircle } from 'lucide-react';

interface LinkGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LinkGeneratorModal: React.FC<LinkGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [copied, setCopied] = useState(false);

  const baseUrl = window.location.origin + window.location.pathname;
  const generatedUrl = guestName.trim()
    ? `${baseUrl}?to=${encodeURIComponent(guestName.trim())}`
    : baseUrl;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsappText = `Assalamu'alaikum Warahmatullahi Wabarakatuh.

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *${guestName || 'Tamu Undangan'}* untuk menghadiri acara pernikahan kami (Pudriyansah & Siti Alawiyah).

Berikut link undangan digital kami:
${generatedUrl}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Wassalamu'alaikum Warahmatullahi Wabarakatuh.`;

  const handleShareWhatsApp = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`;
    window.open(waUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-[#0d3b2e] text-[#fdfbf7] border border-[#d4af37]/50 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#114b3d] text-[#e5c158] hover:bg-[#d4af37] hover:text-[#0d3b2e] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#e5c158] mb-2">
            <Share2 className="w-5 h-5" />
            <h3 className="font-serif-title text-xl font-bold">Pembuat Link Nama Tamu</h3>
          </div>

          <p className="text-xs text-[#fdfbf7]/80 mb-6">
            Ketikkan nama tamu undangan Anda untuk mendapatkan link yang sudah terpersonalisasi secara otomatis.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1.5">
                Nama Tamu Undangan
              </label>
              <input
                type="text"
                placeholder="Contoh: Bapak Ahmad &amp; Keluarga"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#114b3d] border border-[#d4af37]/40 rounded-xl text-sm text-white focus:outline-none focus:border-[#e5c158]"
              />
            </div>

            <div className="bg-[#114b3d] border border-[#d4af37]/30 rounded-2xl p-4">
              <span className="block text-[11px] font-semibold text-[#d4af37] uppercase tracking-wider mb-1">
                Link Hasil Personalisasi:
              </span>
              <p className="font-mono text-xs text-white break-all bg-[#0d3b2e] p-2.5 rounded-lg border border-[#d4af37]/20 select-all">
                {generatedUrl}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleCopy}
                className={`py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#114b3d] text-[#e5c158] border border-[#d4af37]/40 hover:bg-[#d4af37] hover:text-[#0d3b2e]'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Tersalin!' : 'Salin Link'}</span>
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim WhatsApp</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

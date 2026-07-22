import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, CreditCard, Copy, Check, HeartHandshake } from 'lucide-react';
import { BANK_ACCOUNTS, AKAD_DATA } from '../data/weddingData';

export const DigitalGift: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="hadiah" className="py-20 px-4 bg-[#fdfbf7] text-[#2c3e35] relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9e7b32] font-semibold mb-2">
            Amplop Digital &amp; Hadiah
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#0d3b2e]">
            Kirim Hadiah &amp; Angpau
          </h2>
          <p className="text-xs sm:text-sm text-[#5a6e62] max-w-lg mx-auto mt-3">
            Doa restu Anda merupakan hadiah terindah bagi kami. Namun jika Anda ingin memberikan tanda kasih berupa hadiah digital, dapat dikirimkan melalui:
          </p>
        </div>

        {/* Bank Account Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
          {BANK_ACCOUNTS.map((bank) => (
            <motion.div
              key={bank.id}
              whileHover={{ y: -5 }}
              className="bg-white border border-[#d4af37]/40 rounded-3xl p-6 shadow-xl text-center relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0d3b2e]/10 text-[#0d3b2e] mb-4">
                  <CreditCard className="w-5 h-5 text-[#9e7b32]" />
                </div>

                <h3 className="font-serif-title text-xl font-bold text-[#0d3b2e]">
                  {bank.bankName}
                </h3>

                <div className="my-4 bg-[#f9f6f0] border border-[#d4af37]/20 rounded-2xl p-3">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Nomor Rekening</p>
                  <p className="font-mono text-base sm:text-lg font-bold text-[#0d3b2e]">
                    {bank.accountNumber}
                  </p>
                  <p className="text-xs font-medium text-gray-700 mt-1">
                    a.n {bank.accountHolder}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleCopy(bank.id, bank.accountNumber)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  copiedId === bank.id
                    ? 'bg-emerald-700 text-white shadow-inner'
                    : 'bg-[#0d3b2e] text-[#e5c158] hover:bg-[#114b3d]'
                }`}
              >
                {copiedId === bank.id ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Tersalin ke Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Nomor Rekening</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Gift Address Option */}
        <div className="bg-[#f9f6f0] border border-[#d4af37]/30 rounded-3xl p-6 max-w-xl mx-auto text-center shadow-md">
          <div className="flex items-center justify-center gap-2 text-[#9e7b32] mb-2">
            <Gift className="w-5 h-5" />
            <h4 className="font-serif-title text-lg font-bold text-[#0d3b2e]">Kado Fisik / Bungkusan</h4>
          </div>
          <p className="text-xs text-[#5a6e62] leading-relaxed">
            Dapat dikirimkan langsung ke alamat lokasi pernikahan: <br />
            <strong>{AKAD_DATA.locationName}</strong> - {AKAD_DATA.address}
          </p>
        </div>
      </div>
    </section>
  );
};

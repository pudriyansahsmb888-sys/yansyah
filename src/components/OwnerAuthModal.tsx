import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Lock, KeyRound, AlertCircle, CheckCircle2 } from 'lucide-react';

interface OwnerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const OwnerAuthModal: React.FC<OwnerAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [emailInput, setEmailInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const ALLOWED_EMAILS = ['pudriyansahsmb888@gmail.com', 'pudriyansasmb888@gmail.com'];
  const ALLOWED_PIN = '8888';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = emailInput.trim().toLowerCase();

    if (!cleanInput) {
      setErrorMsg('Silakan masukkan Email pemilik.');
      return;
    }

    if (ALLOWED_EMAILS.includes(cleanInput) || cleanInput === ALLOWED_PIN) {
      setIsSuccess(true);
      setErrorMsg('');
      setTimeout(() => {
        onSuccess();
        setIsSuccess(false);
        setEmailInput('');
        onClose();
      }, 900);
    } else {
      setErrorMsg('Akses ditolak. Email tidak terdaftar sebagai pemilik undangan.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-[#092920] border border-[#d4af37]/50 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-[#fdfbf7] relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#d4af37]/20 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#fdfbf7]/60 hover:text-[#e5c158] p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center space-y-3 mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0d3b2e] border border-[#d4af37]/40 text-[#e5c158] shadow-inner">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-[#e5c158]">
                Akses Khusus Pemilik
              </h3>
              <p className="text-xs text-[#fdfbf7]/80 font-sans-body leading-relaxed">
                Fitur pembuat link &amp; panduan deploy hanya dapat diakses oleh Pemilik Undangan (<strong>pudriyansahsmb888@gmail.com</strong>).
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#e5c158] mb-1.5 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Masukkan Email Pemilik</span>
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="pudriyansahsmb888@gmail.com"
                  className="w-full px-4 py-3 bg-[#051a14] border border-[#d4af37]/40 rounded-xl text-sm text-[#fdfbf7] placeholder-[#fdfbf7]/30 focus:outline-none focus:border-[#e5c158] focus:ring-1 focus:ring-[#e5c158] transition-all"
                  autoFocus
                />
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-950/60 border border-rose-500/40 rounded-xl flex items-center gap-2 text-rose-300 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {isSuccess && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl flex items-center gap-2 text-emerald-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Verifikasi berhasil! Selamat datang Pemilik Undangan.</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSuccess}
                  className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#9e7b32] text-[#0d3b2e] font-bold rounded-xl text-sm shadow-lg hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verifikasi Email Pemilik</span>
                </button>
              </div>
            </form>

            <div className="mt-4 pt-4 border-t border-[#d4af37]/20 text-center">
              <p className="text-[11px] text-[#fdfbf7]/40">
                Tamu undangan biasa tidak memiliki akses ke menu ini.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

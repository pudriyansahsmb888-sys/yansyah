import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Rocket, Copy, Check, ExternalLink, Terminal, ChevronRight, CheckCircle2, Globe, Github } from 'lucide-react';
import { VERCEL_STEPS } from '../data/weddingData';

interface VercelGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VercelGuideModal: React.FC<VercelGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const currentStep = VERCEL_STEPS[activeStep];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-[#0d3b2e] text-[#fdfbf7] border border-[#d4af37]/50 rounded-3xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl relative my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#114b3d] text-[#e5c158] hover:bg-[#d4af37] hover:text-[#0d3b2e] transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3 text-[#e5c158] mb-2">
            <div className="p-2.5 rounded-2xl bg-[#114b3d] border border-[#d4af37]/40">
              <Rocket className="w-6 h-6 text-[#e5c158]" />
            </div>
            <div>
              <h3 className="font-serif-title text-2xl font-bold">Panduan Deploy Ke Vercel</h3>
              <p className="text-xs text-[#fdfbf7]/70">
                Langkah demi langkah mempublikasikan undangan digital ini hingga menjadi link online gratis!
              </p>
            </div>
          </div>

          {/* Step Progress Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto py-3 my-4 border-y border-[#d4af37]/20 scrollbar-none">
            {VERCEL_STEPS.map((step, idx) => (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStep(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeStep === idx
                    ? 'bg-[#d4af37] text-[#0d3b2e] shadow-lg font-bold'
                    : 'bg-[#114b3d] text-[#fdfbf7]/70 hover:text-white border border-[#d4af37]/30'
                }`}
              >
                <span>Langkah {step.stepNumber}</span>
              </button>
            ))}
          </div>

          {/* Step Details Body */}
          <div className="bg-[#114b3d] border border-[#d4af37]/30 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#e5c158] uppercase tracking-wider bg-[#0d3b2e] px-3 py-1 rounded-full border border-[#d4af37]/30">
                Langkah {currentStep.stepNumber} dari 6
              </span>
              <span className="text-xs text-[#fdfbf7]/60 font-medium">{currentStep.summary}</span>
            </div>

            <h4 className="font-serif-title text-xl font-bold text-white mb-4">
              {currentStep.title}
            </h4>

            {/* List of action items */}
            <ul className="space-y-3 mb-6">
              {currentStep.details.map((detail, dIdx) => (
                <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#fdfbf7]/90 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Optional Terminal/Git Code Snippet */}
            {currentStep.codeSnippet && (
              <div className="mt-4 bg-[#08231c] border border-[#d4af37]/40 rounded-xl p-4 font-mono text-xs text-emerald-300 relative group">
                <div className="flex items-center justify-between text-gray-400 mb-2 pb-2 border-b border-gray-800">
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <Terminal className="w-3.5 h-3.5 text-[#e5c158]" /> Terminal / Git Command
                  </span>
                  <button
                    onClick={() => handleCopyCode(currentStep.codeSnippet!)}
                    className="p-1 px-2 rounded bg-[#114b3d] hover:bg-[#d4af37] hover:text-[#0d3b2e] text-gray-200 transition-colors flex items-center gap-1 cursor-pointer text-[10px]"
                  >
                    {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode ? 'Tersalin' : 'Salin Perintah'}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap leading-relaxed">{currentStep.codeSnippet}</pre>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={activeStep === 0}
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeStep === 0
                  ? 'opacity-40 cursor-not-allowed bg-gray-800 text-gray-500'
                  : 'bg-[#114b3d] text-white hover:bg-[#d4af37] hover:text-[#0d3b2e] cursor-pointer'
              }`}
            >
              Kembali
            </button>

            <div className="flex items-center gap-2">
              {activeStep < VERCEL_STEPS.length - 1 ? (
                <button
                  onClick={() => setActiveStep((prev) => Math.min(VERCEL_STEPS.length - 1, prev + 1))}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#9e7b32] text-[#0d3b2e] font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg hover:scale-105 transition-all cursor-pointer"
                >
                  <span>Langkah Selanjutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="https://vercel.com/new"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg transition-all cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                  <span>Buka Vercel Dashboard</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

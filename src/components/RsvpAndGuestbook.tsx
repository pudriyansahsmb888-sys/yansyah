import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageSquareHeart, Send, Heart, CheckCircle2, UserCheck, Users, Sparkles } from 'lucide-react';
import { GuestWish } from '../types';
import confetti from 'canvas-confetti';

interface RsvpProps {
  initialGuestName?: string;
}

const INITIAL_WISHES: GuestWish[] = [
  {
    id: 'w-1',
    name: 'Keluarga Besar Bpk. Ahmad',
    attendance: 'hadir',
    guestCount: 2,
    message: 'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fii khair. Selamat untuk Pudriyansah & Siti Alawiyah!',
    createdAt: 'Baru saja',
    likes: 8,
  },
  {
    id: 'w-2',
    name: 'Rian & Teman-Teman',
    attendance: 'hadir',
    guestCount: 3,
    message: 'Selamat menempuh hidup baru sahabatku Pudri & Siti! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.',
    createdAt: '1 jam yang lalu',
    likes: 5,
  },
  {
    id: 'w-3',
    name: 'Ibu Rahmawati',
    attendance: 'hadir',
    guestCount: 2,
    message: 'Semoga acaranya lancar sampai hari H dan senantiasa diberikan kebahagiaan berlimpah. Aamiin yaa Rabbal Alamin.',
    createdAt: '3 jam yang lalu',
    likes: 12,
  },
];

export const RsvpAndGuestbook: React.FC<RsvpProps> = ({ initialGuestName }) => {
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    const saved = localStorage.getItem('wedding_wishes_pudri_siti');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_WISHES; }
    }
    return INITIAL_WISHES;
  });

  const [formName, setFormName] = useState(initialGuestName || '');
  const [attendance, setAttendance] = useState<'hadir' | 'ragu' | 'tidak'>('hadir');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialGuestName && !formName) {
      setFormName(initialGuestName);
    }
  }, [initialGuestName]);

  useEffect(() => {
    localStorage.setItem('wedding_wishes_pudri_siti', JSON.stringify(wishes));
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !message.trim()) return;

    const newWish: GuestWish = {
      id: 'wish-' + Date.now(),
      name: formName.trim(),
      attendance,
      guestCount: attendance === 'hadir' ? guestCount : 0,
      message: message.trim(),
      createdAt: 'Baru saja',
      likes: 1,
    };

    setWishes([newWish, ...wishes]);
    setMessage('');
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#c5a059', '#e5c158', '#0d3b2e']
      });
    } catch (e) {}

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  const handleLike = (id: string) => {
    setWishes(wishes.map(w => w.id === id ? { ...w, likes: w.likes + 1 } : w));
  };

  return (
    <section id="ucapan" className="py-20 px-4 bg-[#0d3b2e] text-[#fdfbf7] relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold mb-2">
            Konfirmasi Kehadiran &amp; Doa Restu
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold gold-gradient-text">
            RSVP &amp; Buku Tamu Digital
          </h2>
          <p className="text-xs sm:text-sm text-[#fdfbf7]/80 max-w-lg mx-auto mt-3">
            Tinggalkan pesan ucapan dan konfirmasi kehadiran Anda untuk kedua mempelai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form RSVP */}
          <div className="lg:col-span-5 bg-[#114b3d] border border-[#d4af37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <h3 className="text-xl font-bold font-serif-title text-white mb-6 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#e5c158]" />
              <span>Formulir RSVP</span>
            </h3>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#0d3b2e] border border-[#d4af37]/50 rounded-2xl p-6 text-center text-[#e5c158]"
              >
                <CheckCircle2 className="w-12 h-12 text-[#e5c158] mx-auto mb-3 animate-bounce" />
                <h4 className="font-bold text-lg text-white">Terima Kasih!</h4>
                <p className="text-xs text-[#fdfbf7]/80 mt-2">
                  Konfirmasi kehadiran dan ucapan Anda telah berhasil terikirim.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Masukkan nama Anda / keluarga"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#0d3b2e] border border-[#d4af37]/30 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#e5c158]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1.5">
                    Konfirmasi Kehadiran
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttendance('hadir')}
                      className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all ${
                        attendance === 'hadir'
                          ? 'bg-[#d4af37] text-[#0d3b2e] border-[#e5c158] font-bold shadow-md'
                          : 'bg-[#0d3b2e] text-[#fdfbf7]/80 border-[#d4af37]/30 hover:border-[#d4af37]'
                      }`}
                    >
                      Hadir
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('ragu')}
                      className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all ${
                        attendance === 'ragu'
                          ? 'bg-[#d4af37] text-[#0d3b2e] border-[#e5c158] font-bold shadow-md'
                          : 'bg-[#0d3b2e] text-[#fdfbf7]/80 border-[#d4af37]/30 hover:border-[#d4af37]'
                      }`}
                    >
                      Ragu-Ragu
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('tidak')}
                      className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all ${
                        attendance === 'tidak'
                          ? 'bg-[#d4af37] text-[#0d3b2e] border-[#e5c158] font-bold shadow-md'
                          : 'bg-[#0d3b2e] text-[#fdfbf7]/80 border-[#d4af37]/30 hover:border-[#d4af37]'
                      }`}
                    >
                      Tidak
                    </button>
                  </div>
                </div>

                {attendance === 'hadir' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Jumlah Tamu Hadir</span>
                      <Users className="w-3.5 h-3.5 text-[#e5c158]" />
                    </label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full px-4 py-2.5 bg-[#0d3b2e] border border-[#d4af37]/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#e5c158]"
                    >
                      <option value={1}>1 Orang</option>
                      <option value={2}>2 Orang</option>
                      <option value={3}>3 Orang</option>
                      <option value={4}>4 Orang atau Lebih</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1.5">
                    Pesan &amp; Doa Restu
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tuliskan harapan & doa restu untuk Pudriyansah & Siti Alawiyah..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#0d3b2e] border border-[#d4af37]/30 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#e5c158]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#9e7b32] text-[#0d3b2e] font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Ucapan</span>
                </button>
              </form>
            )}
          </div>

          {/* Wishes List */}
          <div className="lg:col-span-7 bg-[#114b3d] border border-[#d4af37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-xl font-bold font-serif-title text-white mb-6 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <MessageSquareHeart className="w-5 h-5 text-[#e5c158]" />
                <span>Ucapan &amp; Doa Tamu ({wishes.length})</span>
              </span>
              <Sparkles className="w-4 h-4 text-[#e5c158]" />
            </h3>

            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
              {wishes.map((w) => (
                <div
                  key={w.id}
                  className="bg-[#0d3b2e] border border-[#d4af37]/20 rounded-2xl p-4 shadow-sm relative group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-semibold text-white capitalize">{w.name}</h4>
                      <span className="text-[10px] text-[#fdfbf7]/60">{w.createdAt}</span>
                    </div>

                    <span
                      className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${
                        w.attendance === 'hadir'
                          ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-500/30'
                          : w.attendance === 'ragu'
                          ? 'bg-amber-900/80 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-900/80 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {w.attendance === 'hadir'
                        ? `Hadir (${w.guestCount} orang)`
                        : w.attendance === 'ragu'
                        ? 'Masih Ragu'
                        : 'Tidak Hadir'}
                    </span>
                  </div>

                  <p className="text-xs text-[#fdfbf7]/90 leading-relaxed italic my-2">
                    "{w.message}"
                  </p>

                  <div className="flex items-center justify-end mt-2 pt-2 border-t border-[#d4af37]/10">
                    <button
                      onClick={() => handleLike(w.id)}
                      className="text-xs text-[#d4af37] hover:text-[#e5c158] flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                      <span>{w.likes} Aamiin</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

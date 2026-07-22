import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, CalendarPlus } from 'lucide-react';
import { AKAD_DATA, RESEPSI_DATA } from '../data/weddingData';

export const Events: React.FC = () => {
  const createGoogleCalendarLink = (title: string, startIso: string, details: string, location: string) => {
    // 27 August 2026: 09:00 - 10:30 WIB for Akad, 11:00 - 16:00 WIB for Resepsi
    const startTime = startIso.replace(/-|:|\.\d\d\d/g, '').slice(0, 15) + 'Z';
    // End time +2 hours
    const end = new Date(new Date(startIso).getTime() + 3 * 60 * 60 * 1000).toISOString();
    const endTime = end.replace(/-|:|\.\d\d\d/g, '').slice(0, 15) + 'Z';

    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.append('action', 'TEMPLATE');
    url.searchParams.append('text', title + ' - Pudriyansah & Siti Alawiyah');
    url.searchParams.append('dates', `${startTime}/${endTime}`);
    url.searchParams.append('details', details);
    url.searchParams.append('location', location);
    return url.toString();
  };

  return (
    <section id="acara" className="py-20 px-4 bg-[#0d3b2e] text-[#fdfbf7] relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold mb-2">
            Rangkaian Acara
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl font-bold gold-gradient-text">
            Jadwal &amp; Pelaksanaan Acara
          </h2>
          <p className="text-xs sm:text-sm text-[#fdfbf7]/80 max-w-lg mx-auto mt-3">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Akad Nikah */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#114b3d] border border-[#d4af37]/40 rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/20 border border-[#d4af37]/40 rounded-full text-xs text-[#e5c158] font-semibold uppercase tracking-wider mb-6">
                <Calendar className="w-3.5 h-3.5" />
                <span>{AKAD_DATA.title}</span>
              </div>

              <h3 className="font-serif-title text-2xl font-bold text-white mb-4">
                {AKAD_DATA.title}
              </h3>

              <div className="space-y-4 text-sm text-[#fdfbf7]/90 font-light">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Hari / Tanggal</strong>
                    <span>{AKAD_DATA.dateStr}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Waktu</strong>
                    <span>{AKAD_DATA.timeStr}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Tempat</strong>
                    <span>{AKAD_DATA.locationName}</span>
                    <p className="text-xs text-[#fdfbf7]/70 mt-1">{AKAD_DATA.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#d4af37]/20">
              <a
                href={createGoogleCalendarLink(
                  AKAD_DATA.title,
                  AKAD_DATA.isoDateTime,
                  'Akad Nikah Pernikahan Pudriyansah & Siti Alawiyah',
                  `${AKAD_DATA.locationName}, ${AKAD_DATA.address}`
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-[#0d3b2e] hover:bg-[#d4af37] hover:text-[#0d3b2e] border border-[#d4af37]/50 rounded-xl text-xs text-[#e5c158] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>Pengingat Google Calendar</span>
              </a>
            </div>
          </motion.div>

          {/* Resepsi Pernikahan */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#114b3d] border border-[#d4af37]/40 rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/20 border border-[#d4af37]/40 rounded-full text-xs text-[#e5c158] font-semibold uppercase tracking-wider mb-6">
                <Calendar className="w-3.5 h-3.5" />
                <span>{RESEPSI_DATA.title}</span>
              </div>

              <h3 className="font-serif-title text-2xl font-bold text-white mb-4">
                {RESEPSI_DATA.title}
              </h3>

              <div className="space-y-4 text-sm text-[#fdfbf7]/90 font-light">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Hari / Tanggal</strong>
                    <span>{RESEPSI_DATA.dateStr}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Waktu</strong>
                    <span>{RESEPSI_DATA.timeStr}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Tempat</strong>
                    <span>{RESEPSI_DATA.locationName}</span>
                    <p className="text-xs text-[#fdfbf7]/70 mt-1">{RESEPSI_DATA.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#d4af37]/20">
              <a
                href={createGoogleCalendarLink(
                  RESEPSI_DATA.title,
                  RESEPSI_DATA.isoDateTime,
                  'Resepsi Pernikahan Pudriyansah & Siti Alawiyah',
                  `${RESEPSI_DATA.locationName}, ${RESEPSI_DATA.address}`
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-[#0d3b2e] hover:bg-[#d4af37] hover:text-[#0d3b2e] border border-[#d4af37]/50 rounded-xl text-xs text-[#e5c158] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>Pengingat Google Calendar</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

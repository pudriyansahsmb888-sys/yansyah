import React, { useState, useEffect } from 'react';
import { AKAD_DATA } from '../data/weddingData';

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(AKAD_DATA.isoDateTime).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setLeftTime({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setLeftTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    const setLeftTime = (val: typeof timeLeft) => setTimeLeft(val);

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-sm mx-auto my-6">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-[#0d3b2e]/90 border border-[#d4af37]/40 rounded-xl p-2.5 text-center shadow-lg backdrop-blur-sm"
        >
          <span className="block font-serif-title text-2xl sm:text-3xl font-bold text-[#e5c158]">
            {String(item.value).padStart(2, '0')}
          </span>
          <span className="block text-[10px] sm:text-xs text-[#fdfbf7]/80 uppercase tracking-wider font-sans-body mt-0.5">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

import React from 'react';
import { Home, Heart, Calendar, MapPin, MessageSquareHeart, Gift } from 'lucide-react';

interface NavbarProps {
  onOpenVercelGuide?: () => void;
  onOpenLinkGenerator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const navItems = [
    { href: '#utama', label: 'Utama', icon: Home },
    { href: '#mempelai', label: 'Mempelai', icon: Heart },
    { href: '#acara', label: 'Acara', icon: Calendar },
    { href: '#lokasi', label: 'Lokasi', icon: MapPin },
    { href: '#ucapan', label: 'Ucapan', icon: MessageSquareHeart },
    { href: '#hadiah', label: 'Hadiah', icon: Gift },
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-lg w-[92%] bg-[#0d3b2e]/95 text-[#fdfbf7] border border-[#d4af37]/40 backdrop-blur-md rounded-2xl shadow-2xl px-3 py-2 flex items-center justify-around">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] text-[#fdfbf7]/80 hover:text-[#e5c158] transition-colors group cursor-pointer"
          >
            <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium tracking-tight">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
};

import React from 'react';
import { ClubId } from '../types';

interface FooterProps {
  onSelectClub: (club: ClubId | 'all') => void;
  onOpenBag: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectClub, onOpenBag }) => {
  return (
    <footer className="border-t border-[#1E3B2E] bg-[#0F241B] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="font-serif text-2xl font-semibold text-white">Leorun</span>
          <p className="mt-1 text-xs text-[#B7C8BF]">
            Argentina, Barcelona &amp; Inter Miami match jerseys and firm-ground boots.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#C8D6CE]" aria-label="Footer">
          <button
            type="button"
            onClick={() => onSelectClub('argentina')}
            className="hover:text-[#C6A253] transition-colors cursor-pointer"
          >
            Argentina
          </button>
          <button
            type="button"
            onClick={() => onSelectClub('barcelona')}
            className="hover:text-[#C6A253] transition-colors cursor-pointer"
          >
            Barcelona
          </button>
          <button
            type="button"
            onClick={() => onSelectClub('inter-miami')}
            className="hover:text-[#C6A253] transition-colors cursor-pointer"
          >
            Inter Miami
          </button>
          <button
            type="button"
            onClick={onOpenBag}
            className="hover:text-[#C6A253] transition-colors cursor-pointer"
          >
            Bag &amp; Orders
          </button>
        </nav>

        <p className="text-xs text-[#9BB0A5]">© {new Date().getFullYear()} Leorun</p>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onQuickFilter: (section: string, category?: 'all' | 'jersey' | 'boots') => void;
}

export const Header: React.FC<HeaderProps> = ({ bagCount, onOpenBag, onQuickFilter }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: string, category?: 'all' | 'jersey' | 'boots') => {
    setMobileOpen(false);
    onQuickFilter(section, category);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F241B] text-white border-b border-[#1E3B2E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Leorun
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C8D6CE]" aria-label="Primary">
          <button
            type="button"
            onClick={() => handleNav('catalog', 'all')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => handleNav('catalog', 'jersey')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Jerseys
          </button>
          <button
            type="button"
            onClick={() => handleNav('catalog', 'boots')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Boots
          </button>
          <button
            type="button"
            onClick={() => handleNav('customizer')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Customizer
          </button>
          <button
            type="button"
            onClick={() => handleNav('craft')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Craft
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C6A253] text-[#0F1D17] rounded-md hover:bg-[#D4B36A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A253]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-white hover:bg-[#193A2B] rounded-md transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E3B2E] bg-[#0F241B]">
          <nav className="px-5 py-4 flex flex-col gap-1 text-sm font-medium text-[#E5EDE8]" aria-label="Mobile">
            <button
              type="button"
              onClick={() => handleNav('catalog', 'all')}
              className="py-2.5 text-left border-b border-[#1E3B2E] cursor-pointer"
            >
              Catalog
            </button>
            <button
              type="button"
              onClick={() => handleNav('catalog', 'jersey')}
              className="py-2.5 text-left border-b border-[#1E3B2E] cursor-pointer"
            >
              Jerseys
            </button>
            <button
              type="button"
              onClick={() => handleNav('catalog', 'boots')}
              className="py-2.5 text-left border-b border-[#1E3B2E] cursor-pointer"
            >
              Boots
            </button>
            <button
              type="button"
              onClick={() => handleNav('customizer')}
              className="py-2.5 text-left border-b border-[#1E3B2E] cursor-pointer"
            >
              Customizer
            </button>
            <button
              type="button"
              onClick={() => handleNav('craft')}
              className="py-2.5 text-left cursor-pointer"
            >
              Craft
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

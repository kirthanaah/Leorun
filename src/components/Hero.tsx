import React, { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ClubId } from '../types';

interface HeroProps {
  totalItems: number;
  onSelectClub: (club: ClubId | 'all') => void;
  onJumpCustomizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ totalItems, onSelectClub, onJumpCustomizer }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#112A1F] via-[#133325] to-[#173D2C] text-white border-b border-[#1E4634]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 py-2">
            <div className="space-y-6">
              <p className="text-xs font-medium text-[#C6A253] tracking-wide">
                Argentina <span aria-hidden="true" className="mx-1.5 text-[#5D7B6C]">·</span> Barcelona{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#5D7B6C]">·</span> Inter Miami
              </p>

              <h1 className="font-serif text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.04] font-semibold tracking-[-0.02em] text-white">
                Match kits and boots for three iconic crests.
              </h1>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#C9D7CF] max-w-md tabular-nums">
                Browse {totalItems} curated jerseys and performance boots across home, away, third, retro, and matchday drops. Filter rapidly, customize printing, and check out in seconds.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectClub('all')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#C6A253] text-[#0F1D17] rounded-md hover:bg-[#D4B36A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A253]"
                >
                  Shop Catalog ({totalItems})
                  <ArrowDownRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onJumpCustomizer}
                  className="text-sm font-medium text-white underline underline-offset-4 decoration-[#C6A253]/70 hover:decoration-[#C6A253] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
                >
                  Customize a Kit
                </button>
              </div>
            </div>

            {/* Direct club index */}
            <div className="pt-6 border-t border-[#27513E] grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => onSelectClub('argentina')}
                className="group text-left cursor-pointer focus-visible:outline-none"
              >
                <span className="block text-[11px] font-medium text-[#C6A253] tabular-nums">01</span>
                <span className="mt-1 block text-sm font-medium text-white group-hover:underline underline-offset-4">
                  Argentina
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectClub('barcelona')}
                className="group text-left cursor-pointer focus-visible:outline-none"
              >
                <span className="block text-[11px] font-medium text-[#C6A253] tabular-nums">02</span>
                <span className="mt-1 block text-sm font-medium text-white group-hover:underline underline-offset-4">
                  Barcelona
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectClub('inter-miami')}
                className="group text-left cursor-pointer focus-visible:outline-none"
              >
                <span className="block text-[11px] font-medium text-[#C6A253] tabular-nums">03</span>
                <span className="mt-1 block text-sm font-medium text-white group-hover:underline underline-offset-4">
                  Inter Miami
                </span>
              </button>
            </div>
          </div>

          {/* Right boutique campaign frame */}
          <div className="lg:col-span-7 relative rounded-lg overflow-hidden bg-[#0E2219] border border-[#254D3B] aspect-[16/10] lg:aspect-auto lg:min-h-[440px]">
            {!imgFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Leorun showroom table displaying Argentina sky blue striped, Barcelona navy and garnet, and Inter Miami rose jerseys beside white and gold football boots"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#143627] via-[#102B1F] to-[#0D2118] text-center">
                <span className="font-serif text-4xl font-semibold text-white">Leorun</span>
                <p className="mt-2 text-sm text-[#C6A253]">Argentina · Barcelona · Inter Miami</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CLUB_PALETTES, CUSTOM_PRINT_FEE, JERSEY_SIZES } from '../data/products';
import { ClubId, CustomPrint, KitEdition } from '../types';
import { JerseyArtwork } from './JerseyArtwork';

interface CustomizerSectionProps {
  onAddCustomKit: (payload: {
    club: ClubId;
    edition: KitEdition;
    size: string;
    customPrint?: CustomPrint;
    price: number;
  }) => void;
}

const CLUB_IDS: ClubId[] = ['argentina', 'barcelona', 'inter-miami'];
const EDITION_IDS: KitEdition[] = ['home', 'away', 'third'];

const CRAFT_PILLARS = [
  {
    index: '01',
    title: 'Match-Grade Fabric',
    detail: 'Breathable micro-mesh knit weighted between 138 and 158 gsm for sharp drape and airflow.',
  },
  {
    index: '02',
    title: 'Heat-Set Printing',
    detail: 'Matte custom lettering and numbers pressed to stay crisp through repeated cold washes.',
  },
  {
    index: '03',
    title: 'Express Dispatch',
    detail: 'Orders ship within 24 hours; complimentary tracked delivery once your bag reaches $180.',
  },
  {
    index: '04',
    title: 'Simple Size Exchange',
    detail: 'Unworn standard kits and firm-ground boots qualify for free 30-day size exchanges.',
  },
];

export const CustomizerSection: React.FC<CustomizerSectionProps> = ({ onAddCustomKit }) => {
  const [club, setClub] = useState<ClubId>('argentina');
  const [edition, setEdition] = useState<KitEdition>('home');
  const [view, setView] = useState<'back' | 'front'>('back');
  const [size, setSize] = useState('M');
  const [printName, setPrintName] = useState('MESSI');
  const [printNumber, setPrintNumber] = useState('10');
  const [justAdded, setJustAdded] = useState(false);

  const palette = CLUB_PALETTES[club];
  const kit = palette.editions[edition];
  const hasPrint = printName.trim().length > 0 || printNumber.trim().length > 0;
  const totalPrice = kit.price + (hasPrint ? CUSTOM_PRINT_FEE : 0);

  const handleAdd = () => {
    onAddCustomKit({
      club,
      edition,
      size,
      price: totalPrice,
      customPrint: hasPrint
        ? {
            name: printName.trim().toUpperCase(),
            number: printNumber.trim().replace(/[^0-9]/g, '').slice(0, 2),
          }
        : undefined,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <>
      <section id="customizer" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 border-t border-[#D6DCD7]">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium text-[#14533C]">Bespoke Kit Studio</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1D17]">
            Configure your shirt before it ships.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Live rendered preview */}
          <div className="lg:col-span-7 bg-[#EAECE9] border border-[#D6DCD7] rounded-lg overflow-hidden flex flex-col justify-between">
            <div className="flex-1 aspect-[4/3] w-full flex items-center justify-center p-4 sm:p-8">
              <JerseyArtwork
                club={club}
                edition={edition}
                view={view}
                printName={printName}
                printNumber={printNumber}
                className="max-w-[540px]"
              />
            </div>

            <div className="px-6 py-4 border-t border-[#D6DCD7] bg-white flex flex-wrap items-center justify-between gap-4 text-xs">
              <span className="text-[#4E5D56]">
                {palette.label} <span aria-hidden="true">·</span> {kit.label}{' '}
                {hasPrint && (
                  <>
                    <span aria-hidden="true">·</span> {printName.trim().toUpperCase() || 'CUSTOM'}{' '}
                    {printNumber ? `#${printNumber}` : ''}
                  </>
                )}
              </span>

              <div className="inline-flex items-center gap-1 p-0.5 bg-[#E5EBE7] rounded-sm">
                <button
                  type="button"
                  onClick={() => setView('back')}
                  className={`px-3 py-1 font-medium rounded-sm cursor-pointer transition-colors ${
                    view === 'back' ? 'bg-[#14533C] text-white shadow-xs' : 'text-[#4E5D56] hover:text-[#0F1D17]'
                  }`}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setView('front')}
                  className={`px-3 py-1 font-medium rounded-sm cursor-pointer transition-colors ${
                    view === 'front' ? 'bg-[#14533C] text-white shadow-xs' : 'text-[#4E5D56] hover:text-[#0F1D17]'
                  }`}
                >
                  Front
                </button>
              </div>
            </div>
          </div>

          {/* Controls column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7 bg-white border border-[#D6DCD7] rounded-lg p-6 sm:p-8">
            <div className="space-y-6">
              {/* Club selector */}
              <div>
                <span className="block text-xs font-medium text-[#0F1D17] mb-2.5">Club</span>
                <div className="grid grid-cols-3 gap-2">
                  {CLUB_IDS.map((id) => {
                    const active = club === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setClub(id)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#14533C] text-white border-[#14533C]'
                            : 'bg-white text-[#0F1D17] border-[#D6DCD7] hover:border-[#14533C]'
                        }`}
                      >
                        {CLUB_PALETTES[id].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Edition selector */}
              <div>
                <span className="block text-xs font-medium text-[#0F1D17] mb-2.5">Edition</span>
                <div className="grid grid-cols-3 gap-2">
                  {EDITION_IDS.map((ed) => {
                    const active = edition === ed;
                    const edInfo = palette.editions[ed];
                    return (
                      <button
                        key={ed}
                        type="button"
                        onClick={() => setEdition(ed)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-md border transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                          active
                            ? 'border-[#14533C] text-[#14533C] bg-[#E6EFE9]'
                            : 'border-[#D6DCD7] text-[#4E5D56] hover:border-[#14533C] hover:text-[#0F1D17]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#0F1D17]/20 shrink-0"
                          style={{ backgroundColor: edInfo.primary }}
                          aria-hidden="true"
                        />
                        <span className="capitalize">{ed}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Number */}
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label htmlFor="customizer-name" className="block text-xs font-medium text-[#0F1D17] mb-2">
                    Back name
                  </label>
                  <input
                    id="customizer-name"
                    type="text"
                    maxLength={12}
                    value={printName}
                    onChange={(e) => {
                      setPrintName(e.target.value);
                      setView('back');
                    }}
                    placeholder="Optional name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] uppercase placeholder:normal-case placeholder:text-[#7A8881] focus:outline-none focus:border-[#14533C]"
                  />
                </div>
                <div>
                  <label htmlFor="customizer-number" className="block text-xs font-medium text-[#0F1D17] mb-2">
                    Number
                  </label>
                  <input
                    id="customizer-number"
                    type="text"
                    maxLength={2}
                    inputMode="numeric"
                    value={printNumber}
                    onChange={(e) => {
                      setPrintNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 2));
                      setView('back');
                    }}
                    placeholder="10"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] tabular-nums placeholder:text-[#7A8881] focus:outline-none focus:border-[#14533C]"
                  />
                </div>
              </div>

              {/* Size selector */}
              <div>
                <span className="block text-xs font-medium text-[#0F1D17] mb-2.5">Size</span>
                <div className="flex flex-wrap gap-2">
                  {JERSEY_SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-w-[3rem] px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        size === s
                          ? 'bg-[#14533C] text-white border-[#14533C]'
                          : 'bg-white text-[#0F1D17] border-[#D6DCD7] hover:border-[#14533C]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing summary + CTA */}
            <div className="pt-5 border-t border-[#D6DCD7] space-y-4">
              <div className="flex items-baseline justify-between">
                <div className="text-xs text-[#4E5D56]">
                  Base shirt ${kit.price}
                  {hasPrint && ` + $${CUSTOM_PRINT_FEE} printing`}
                </div>
                <span className="text-xl font-semibold text-[#14533C] tabular-nums">${totalPrice}</span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Custom Kit Added
                  </>
                ) : (
                  <span className="tabular-nums">Add Custom Shirt — ${totalPrice}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Craft & service assurances */}
      <section id="craft" className="max-w-7xl mx-auto px-5 sm:px-8 py-14 border-t border-[#D6DCD7]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <span className="text-xs font-semibold text-[#C6A253] tabular-nums">{pillar.index}.</span>
              <h3 className="text-base font-semibold text-[#0F1D17]">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-[#4E5D56]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

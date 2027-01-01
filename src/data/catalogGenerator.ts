import { BootSurface, ClubId, JerseyPattern, KitEdition, KitVisual, Product } from '../types';

const JERSEY_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const BOOT_SIZES = ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'];

interface ClubMeta {
  id: ClubId;
  label: string;
  code: string;
  accentHex: string;
  heritageName: string;
  jerseyPalettes: Record<string, KitVisual[]>;
  bootColorways: {
    name: string;
    upper: string;
    accent: string;
    soleplate: string;
    collar: string;
  }[];
}

const CLUB_META: ClubMeta[] = [
  {
    id: 'argentina',
    label: 'Argentina',
    code: 'ARG',
    accentHex: '#4A90D9',
    heritageName: 'Albiceleste',
    jerseyPalettes: {
      Home: [
        { primary: '#6EB2E6', secondary: '#FFFFFF', trim: '#C8A96B', text: '#111315', pattern: 'stripes' },
        { primary: '#569FD6', secondary: '#F7F9FB', trim: '#1F3A5F', text: '#111315', pattern: 'stripes' },
      ],
      Away: [
        { primary: '#1E2A4A', secondary: '#2E436E', trim: '#7FBBE8', text: '#F7F7F5', pattern: 'solid' },
        { primary: '#18213A', secondary: '#4A90D9', trim: '#C8A96B', text: '#F7F7F5', pattern: 'sash' },
      ],
      Third: [
        { primary: '#F3F4F2', secondary: '#DCE3EA', trim: '#4A90D9', text: '#111315', pattern: 'pinstripe' },
        { primary: '#E8EFF5', secondary: '#6EB2E6', trim: '#1E2A4A', text: '#111315', pattern: 'hoops' },
      ],
      Retro: [
        { primary: '#75B6E8', secondary: '#FFFFFF', trim: '#111315', text: '#111315', pattern: 'stripes' },
        { primary: '#1B2D52', secondary: '#75B6E8', trim: '#C8A96B', text: '#FFFFFF', pattern: 'hoops' },
      ],
      Training: [
        { primary: '#22314B', secondary: '#2E4266', trim: '#6EB2E6', text: '#FFFFFF', pattern: 'pinstripe' },
        { primary: '#D9E4EE', secondary: '#BDD2E4', trim: '#1E2A4A', text: '#111315', pattern: 'solid' },
      ],
      'Pre-Match': [
        { primary: '#161B26', secondary: '#4A90D9', trim: '#C8A96B', text: '#F7F7F5', pattern: 'sash' },
        { primary: '#5293CE', secondary: '#FFFFFF', trim: '#C8A96B', text: '#111315', pattern: 'split' },
      ],
      Goalkeeper: [
        { primary: '#203E35', secondary: '#2F574A', trim: '#C8A96B', text: '#F7F7F5', pattern: 'solid' },
        { primary: '#262930', secondary: '#363B45', trim: '#6EB2E6', text: '#FFFFFF', pattern: 'pinstripe' },
      ],
      'Special Edition': [
        { primary: '#111315', secondary: '#1F232A', trim: '#D1B16F', text: '#E7CFA0', pattern: 'pinstripe' },
        { primary: '#FFFFFF', secondary: '#EAF2F9', trim: '#C8A96B', text: '#111315', pattern: 'sash' },
      ],
      'Long Sleeve': [
        { primary: '#6EB2E6', secondary: '#FFFFFF', trim: '#C8A96B', text: '#111315', pattern: 'stripes' },
        { primary: '#1E2A4A', secondary: '#2F436E', trim: '#C8A96B', text: '#F7F7F5', pattern: 'solid' },
      ],
    },
    bootColorways: [
      { name: 'Pearl & Gold', upper: '#F2F2EF', accent: '#C8A96B', soleplate: '#4A90D9', collar: '#E4E6E8' },
      { name: 'Sky & Obsidian', upper: '#63A8DF', accent: '#111315', soleplate: '#1E2A4A', collar: '#1E2A4A' },
      { name: 'Noir & Albiceleste', upper: '#1B1E24', accent: '#6EB2E6', soleplate: '#C8A96B', collar: '#111315' },
    ],
  },
  {
    id: 'barcelona',
    label: 'Barcelona',
    code: 'FCB',
    accentHex: '#7D1D3C',
    heritageName: 'Blaugrana',
    jerseyPalettes: {
      Home: [
        { primary: '#1B2D52', secondary: '#7D1D3C', trim: '#C9A86A', text: '#F7F7F5', pattern: 'split' },
        { primary: '#1A2B4F', secondary: '#7D1D3C', trim: '#C9A86A', text: '#F7F7F5', pattern: 'stripes' },
      ],
      Away: [
        { primary: '#14171D', secondary: '#222630', trim: '#C9A86A', text: '#E6D2A2', pattern: 'solid' },
        { primary: '#1D222B', secondary: '#7D1D3C', trim: '#C9A86A', text: '#F7F7F5', pattern: 'sash' },
      ],
      Third: [
        { primary: '#E6E2D8', secondary: '#D4CCBB', trim: '#7D1D3C', text: '#1B2D52', pattern: 'pinstripe' },
        { primary: '#2C4940', secondary: '#395C51', trim: '#C9A86A', text: '#F4F1E8', pattern: 'solid' },
      ],
      Retro: [
        { primary: '#1A2E5A', secondary: '#8A1F3F', trim: '#D1B36B', text: '#FFFFFF', pattern: 'hoops' },
        { primary: '#E3B94B', secondary: '#7D1D3C', trim: '#1B2D52', text: '#1B2D52', pattern: 'sash' },
      ],
      Training: [
        { primary: '#1B2538', secondary: '#293752', trim: '#9B2C4E', text: '#FFFFFF', pattern: 'pinstripe' },
        { primary: '#631A32', secondary: '#7D1D3C', trim: '#C9A86A', text: '#FFFFFF', pattern: 'solid' },
      ],
      'Pre-Match': [
        { primary: '#7D1D3C', secondary: '#1B2D52', trim: '#C9A86A', text: '#FFFFFF', pattern: 'sash' },
        { primary: '#14171D', secondary: '#7D1D3C', trim: '#C9A86A', text: '#F7F7F5', pattern: 'hoops' },
      ],
      Goalkeeper: [
        { primary: '#232830', secondary: '#303640', trim: '#C9A86A', text: '#F7F7F5', pattern: 'solid' },
        { primary: '#2E3B4E', secondary: '#3D4F68', trim: '#D1B36B', text: '#FFFFFF', pattern: 'pinstripe' },
      ],
      'Special Edition': [
        { primary: '#111315', secondary: '#7D1D3C', trim: '#D1B36B', text: '#E7CFA0', pattern: 'split' },
        { primary: '#EFEAE0', secondary: '#7D1D3C', trim: '#1B2D52', text: '#1B2D52', pattern: 'sash' },
      ],
      'Long Sleeve': [
        { primary: '#1B2D52', secondary: '#7D1D3C', trim: '#C9A86A', text: '#F7F7F5', pattern: 'split' },
        { primary: '#14171D', secondary: '#222630', trim: '#C9A86A', text: '#E6D2A2', pattern: 'pinstripe' },
      ],
    },
    bootColorways: [
      { name: 'Garnet & Gold', upper: '#7D1D3C', accent: '#C9A86A', soleplate: '#1B2D52', collar: '#1B2D52' },
      { name: 'Navy & Ivory', upper: '#1B2D52', accent: '#E8E3D5', soleplate: '#7D1D3C', collar: '#14171D' },
      { name: 'Chalk & Blaugrana', upper: '#EFECE6', accent: '#7D1D3C', soleplate: '#1B2D52', collar: '#1B2D52' },
    ],
  },
  {
    id: 'inter-miami',
    label: 'Inter Miami',
    code: 'MIA',
    accentHex: '#D86290',
    heritageName: 'Heron Rose',
    jerseyPalettes: {
      Home: [
        { primary: '#F0B6C8', secondary: '#F6C9D8', trim: '#16181B', text: '#16181B', pattern: 'solid' },
        { primary: '#EBADC1', secondary: '#16181B', trim: '#16181B', text: '#16181B', pattern: 'pinstripe' },
      ],
      Away: [
        { primary: '#16181B', secondary: '#1F2227', trim: '#EA8FB1', text: '#F7CADB', pattern: 'pinstripe' },
        { primary: '#16181B', secondary: '#262A30', trim: '#D86290', text: '#FFFFFF', pattern: 'solid' },
      ],
      Third: [
        { primary: '#FFFFFF', secondary: '#F1ECEE', trim: '#D86290', text: '#16181B', pattern: 'solid' },
        { primary: '#E2E9EC', secondary: '#F0B6C8', trim: '#16181B', text: '#16181B', pattern: 'hoops' },
      ],
      Retro: [
        { primary: '#F0B6C8', secondary: '#FFFFFF', trim: '#16181B', text: '#16181B', pattern: 'hoops' },
        { primary: '#181A1F', secondary: '#EA8FB1', trim: '#FFFFFF', text: '#FFFFFF', pattern: 'sash' },
      ],
      Training: [
        { primary: '#202328', secondary: '#2B2F36', trim: '#EA8FB1', text: '#F7CADB', pattern: 'solid' },
        { primary: '#EED6DF', secondary: '#E5C3CF', trim: '#16181B', text: '#16181B', pattern: 'pinstripe' },
      ],
      'Pre-Match': [
        { primary: '#16181B', secondary: '#D86290', trim: '#FFFFFF', text: '#FFFFFF', pattern: 'sash' },
        { primary: '#F0B6C8', secondary: '#16181B', trim: '#16181B', text: '#16181B', pattern: 'split' },
      ],
      Goalkeeper: [
        { primary: '#26343B', secondary: '#344750', trim: '#EA8FB1', text: '#FFFFFF', pattern: 'solid' },
        { primary: '#181A1F', secondary: '#252932', trim: '#C8D0D4', text: '#FFFFFF', pattern: 'pinstripe' },
      ],
      'Special Edition': [
        { primary: '#F6E8EE', secondary: '#D86290', trim: '#16181B', text: '#16181B', pattern: 'sash' },
        { primary: '#111315', secondary: '#EA8FB1', trim: '#FFFFFF', text: '#FFFFFF', pattern: 'stripes' },
      ],
      'Long Sleeve': [
        { primary: '#F0B6C8', secondary: '#F7C9D8', trim: '#16181B', text: '#16181B', pattern: 'solid' },
        { primary: '#16181B', secondary: '#22262C', trim: '#EA8FB1', text: '#F7CADB', pattern: 'pinstripe' },
      ],
    },
    bootColorways: [
      { name: 'Rose & Noir', upper: '#EFB3C7', accent: '#16181B', soleplate: '#16181B', collar: '#16181B' },
      { name: 'Obsidian & Pink', upper: '#181A1F', accent: '#EA8FB1', soleplate: '#D86290', collar: '#111315' },
      { name: 'Ivory & Blush', upper: '#F5F4F2', accent: '#D86290', soleplate: '#16181B', collar: '#16181B' },
    ],
  },
];

const JERSEY_LINES = [
  'Home',
  'Away',
  'Third',
  'Retro',
  'Training',
  'Pre-Match',
  'Goalkeeper',
  'Special Edition',
  'Long Sleeve',
] as const;

const SEASONS = ['2026/27', '2025/26', '2024/25', '2023/24', '2022/23', 'Heritage'] as const;

const JERSEY_TIERS = [
  { label: 'Match Authentic', priceBump: 22, gsm: '142 gsm aero-weave', cut: 'Athletic slim fit' },
  { label: 'Stadium Edition', priceBump: 0, gsm: '158 gsm breathable interlock', cut: 'Regular tailored fit' },
] as const;

const BOOT_SERIES = [
  { name: 'Aero Speed', basePrice: 225, weight: 194, desc: 'Single-piece micro-knit built for explosive linear pace.' },
  { name: 'Tempo Control', basePrice: 240, weight: 214, desc: 'Weighted textured strike zone for calm distribution and swerve.' },
  { name: 'Touch Heritage', basePrice: 210, weight: 228, desc: 'Soft cushioned forefoot inspired by classic playmaking silhouettes.' },
  { name: 'Apex Knit', basePrice: 255, weight: 198, desc: 'Anatomical compression collar with carbon-injected forefoot responsiveness.' },
  { name: 'Strike Pro', basePrice: 235, weight: 210, desc: 'Raised grip channels across the instep for clean contact in wet play.' },
  { name: 'Velox Low', basePrice: 205, weight: 190, desc: 'Ultra-low profile agile chassis tailored for rapid turns in tight spaces.' },
] as const;

const BOOT_SURFACES: { code: BootSurface; label: string; spec: string; priceBump: number }[] = [
  { code: 'FG', label: 'Firm Ground', spec: 'Natural firm grass pitches', priceBump: 0 },
  { code: 'AG', label: 'Artificial Grass', spec: '3G / 4G synthetic pitches', priceBump: -5 },
  { code: 'SG', label: 'Soft Ground', spec: 'Wet natural turf (metal-tip hybrid)', priceBump: 15 },
  { code: 'TF', label: 'Turf', spec: 'Short-pile turf & small-sided courts', priceBump: -25 },
];

const AVAILABILITY_CYCLE = ['In Stock', 'In Stock', 'In Stock', 'Limited Run', 'Low Stock'];

function editionFromLine(line: string): KitEdition {
  if (line === 'Away' || line === 'Training' || line === 'Goalkeeper') return 'away';
  if (line === 'Third' || line === 'Pre-Match' || line === 'Special Edition') return 'third';
  return 'home';
}

function patternLabel(pattern: JerseyPattern): string {
  switch (pattern) {
    case 'stripes':
      return 'vertical stripe';
    case 'split':
      return 'halved split';
    case 'pinstripe':
      return 'pinstripe';
    case 'sash':
      return 'diagonal sash';
    case 'hoops':
      return 'horizontal hoop';
    default:
      return 'tonal solid';
  }
}

export function generateExtendedCatalog(flagshipProducts: Product[]): Product[] {
  const existingKeys = new Set(flagshipProducts.map((p) => `${p.club}-${p.category}-${p.name}`));
  const generated: Product[] = [];

  for (const club of CLUB_META) {
    let jCounter = 1;
    for (const line of JERSEY_LINES) {
      const palettes = club.jerseyPalettes[line];
      for (let sIdx = 0; sIdx < SEASONS.length; sIdx++) {
        const season = SEASONS[sIdx];
        for (let tIdx = 0; tIdx < JERSEY_TIERS.length; tIdx++) {
          const tier = JERSEY_TIERS[tIdx];
          const visual = palettes[(sIdx + tIdx) % palettes.length];
          const seq = String(jCounter++).padStart(3, '0');
          const sku = `${club.code}-J${seq}`;
          const name = `${club.heritageName} ${line} ${season} ${tier.label}`;
          const key = `${club.id}-jersey-${name}`;
          if (existingKeys.has(key)) continue;

          const baseLinePrice =
            line === 'Special Edition' || line === 'Retro'
              ? 124
              : line === 'Long Sleeve'
              ? 122
              : line === 'Training' || line === 'Pre-Match'
              ? 88
              : 108;
          const seasonAdjust = season === '2026/27' ? 10 : season === '2025/26' ? 4 : season === 'Heritage' ? 14 : -4 * (sIdx - 1);
          const price = Math.max(76, Math.round(baseLinePrice + tier.priceBump + seasonAdjust));
          const availability = AVAILABILITY_CYCLE[(jCounter + sIdx + tIdx) % AVAILABILITY_CYCLE.length];

          generated.push({
            id: `${club.id}-j-${seq.toLowerCase()}`,
            sku,
            slug: `${club.id}-${line.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${season.replace('/', '-')}-${tier.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${seq}`,
            club: club.id,
            clubLabel: club.label,
            category: 'jersey',
            categoryLabel: `${line} Jersey`,
            line,
            season,
            name,
            subtitle: `${season} ${patternLabel(visual.pattern)} knit · ${tier.label}`,
            price,
            imageAlt: `${club.label} ${line} ${season} ${tier.label} jersey flat-lay`,
            edition: editionFromLine(line),
            availability,
            sizes: JERSEY_SIZES,
            accentHex: club.accentHex,
            customizable: true,
            kitVisual: visual,
            description: `Part of the Leorun ${club.label} ${season} archive. Crafted in ${tier.gsm} with a ${tier.cut.toLowerCase()} and crisp woven club trim built for matchdays and daily wear.`,
            specs: [
              { label: 'SKU', value: sku },
              { label: 'Season', value: season },
              { label: 'Cut', value: tier.cut },
              { label: 'Fabric', value: tier.gsm },
              { label: 'Care', value: 'Cold gentle wash inside out' },
            ],
          });
        }
      }
    }

    let bCounter = 1;
    for (let seriesIdx = 0; seriesIdx < BOOT_SERIES.length; seriesIdx++) {
      const series = BOOT_SERIES[seriesIdx];
      for (let surfIdx = 0; surfIdx < BOOT_SURFACES.length; surfIdx++) {
        const surf = BOOT_SURFACES[surfIdx];
        for (let colorIdx = 0; colorIdx < club.bootColorways.length; colorIdx++) {
          const cw = club.bootColorways[colorIdx];
          const seq = String(bCounter++).padStart(3, '0');
          const sku = `${club.code}-B${seq}`;
          const season = SEASONS[(seriesIdx + colorIdx) % 3];
          const name = `${club.heritageName} ${series.name} ${surf.code} — ${cw.name}`;
          const price = Math.max(165, Math.round(series.basePrice + surf.priceBump + colorIdx * 6));
          const availability = AVAILABILITY_CYCLE[(bCounter + seriesIdx + surfIdx) % AVAILABILITY_CYCLE.length];

          generated.push({
            id: `${club.id}-b-${seq.toLowerCase()}`,
            sku,
            slug: `${club.id}-${series.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${surf.code.toLowerCase()}-${seq}`,
            club: club.id,
            clubLabel: club.label,
            category: 'boots',
            categoryLabel: `${surf.label} Boots`,
            line: surf.label,
            season,
            name,
            subtitle: `${cw.name} · ${surf.spec}`,
            price,
            imageAlt: `${club.label} ${series.name} ${surf.code} boots in ${cw.name}`,
            availability,
            sizes: BOOT_SIZES,
            accentHex: club.accentHex,
            customizable: false,
            bootVisual: {
              upper: cw.upper,
              accent: cw.accent,
              soleplate: cw.soleplate,
              collar: cw.collar,
              surface: surf.code,
            },
            description: `${series.desc} Engineered specifically for ${surf.spec.toLowerCase()} with a responsive ${surf.code} outsole tuned in the ${club.label} ${cw.name.toLowerCase()} colorway.`,
            specs: [
              { label: 'SKU', value: sku },
              { label: 'Surface', value: `${surf.label} (${surf.code})` },
              { label: 'Weight', value: `${series.weight + surfIdx * 6} g (EU 42 single boot)` },
              { label: 'Colorway', value: cw.name },
              { label: 'Edition', value: `${season} Drop` },
            ],
          });
        }
      }
    }
  }

  return [...flagshipProducts, ...generated];
}

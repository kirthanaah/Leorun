import heroAtelierImg from '../assets/images/hero_leorun_atelier_1798796213518.jpg';
import jerseyArgentinaHomeImg from '../assets/images/jersey_argentina_home_1798796213206.jpg';
import jerseyBarcelonaHomeImg from '../assets/images/jersey_barcelona_home_1798796213179.jpg';
import jerseyInterMiamiHomeImg from '../assets/images/jersey_inter_miami_home_1798796214328.jpg';
import bootsSpeedWhiteGoldImg from '../assets/images/boots_speed_white_gold_1798796215089.jpg';
import bootsObsidianRoseImg from '../assets/images/boots_obsidian_rose_1798796214349.jpg';
import { ClubId, KitEdition, Product } from '../types';
import { generateExtendedCatalog } from './catalogGenerator';

export const HERO_IMAGE = heroAtelierImg;

export const CUSTOM_PRINT_FEE = 18;
export const FREE_SHIPPING_THRESHOLD = 180;
export const STANDARD_SHIPPING_FEE = 14;
export const PROMO_CODES: Record<string, number> = {
  LEORUN10: 0.1,
};

export interface ClubPalette {
  id: ClubId;
  label: string;
  shortLabel: string;
  accentHex: string;
  editions: Record<
    KitEdition,
    {
      label: string;
      primary: string;
      secondary: string;
      trim: string;
      text: string;
      pattern: 'stripes' | 'split' | 'solid' | 'pinstripe';
      price: number;
    }
  >;
}

export const CLUB_PALETTES: Record<ClubId, ClubPalette> = {
  argentina: {
    id: 'argentina',
    label: 'Argentina',
    shortLabel: 'ARG',
    accentHex: '#4A90D9',
    editions: {
      home: {
        label: 'Home Edition',
        primary: '#6FB2E6',
        secondary: '#FFFFFF',
        trim: '#C8A96B',
        text: '#111315',
        pattern: 'stripes',
        price: 115,
      },
      away: {
        label: 'Away Edition',
        primary: '#1E2A4A',
        secondary: '#2B3B63',
        trim: '#7FBBE8',
        text: '#F7F7F5',
        pattern: 'solid',
        price: 112,
      },
      third: {
        label: 'Third Edition',
        primary: '#F3F4F2',
        secondary: '#E2E6EA',
        trim: '#4A90D9',
        text: '#111315',
        pattern: 'pinstripe',
        price: 118,
      },
    },
  },
  barcelona: {
    id: 'barcelona',
    label: 'Barcelona',
    shortLabel: 'FCB',
    accentHex: '#7D1D3C',
    editions: {
      home: {
        label: 'Home Edition',
        primary: '#1B2D52',
        secondary: '#7D1D3C',
        trim: '#C9A86A',
        text: '#F7F7F5',
        pattern: 'split',
        price: 118,
      },
      away: {
        label: 'Away Edition',
        primary: '#14171D',
        secondary: '#222630',
        trim: '#C9A86A',
        text: '#E6D2A2',
        pattern: 'solid',
        price: 118,
      },
      third: {
        label: 'Third Edition',
        primary: '#E6E2D8',
        secondary: '#D8D1C2',
        trim: '#7D1D3C',
        text: '#1B2D52',
        pattern: 'pinstripe',
        price: 115,
      },
    },
  },
  'inter-miami': {
    id: 'inter-miami',
    label: 'Inter Miami',
    shortLabel: 'MIA',
    accentHex: '#D86290',
    editions: {
      home: {
        label: 'Home Edition',
        primary: '#F0B6C8',
        secondary: '#F5C4D4',
        trim: '#16181B',
        text: '#16181B',
        pattern: 'solid',
        price: 112,
      },
      away: {
        label: 'Away Edition',
        primary: '#16181B',
        secondary: '#1F2227',
        trim: '#EA8FB1',
        text: '#F7CADB',
        pattern: 'pinstripe',
        price: 114,
      },
      third: {
        label: 'Third Edition',
        primary: '#FFFFFF',
        secondary: '#F1ECEE',
        trim: '#D86290',
        text: '#16181B',
        pattern: 'solid',
        price: 115,
      },
    },
  },
};

export const JERSEY_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
export const BOOT_SIZES = ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'];

export const FLAGSHIP_PRODUCTS: Product[] = [
  {
    id: 'arg-home-match',
    sku: 'ARG-001',
    slug: 'argentina-home-match-jersey',
    club: 'argentina',
    clubLabel: 'Argentina',
    category: 'jersey',
    categoryLabel: 'Match Jersey',
    line: 'Home',
    season: '2026/27',
    name: 'Albiceleste Home Match Jersey',
    subtitle: 'Sky blue & white vertical stripe knit with gold collar piping',
    price: 115,
    image: jerseyArgentinaHomeImg,
    imageAlt: 'Argentina sky blue and white vertical striped match jersey laid flat on pale stone',
    edition: 'home',
    availability: 'In Stock',
    sizes: JERSEY_SIZES,
    accentHex: '#4A90D9',
    customizable: true,
    description:
      'Cut in a tailored athletic silhouette with micro-perforated ventilation panels across the back and underarms. Finished with woven gold trim at the V-collar and cuffs.',
    specs: [
      { label: 'SKU', value: 'ARG-001' },
      { label: 'Cut', value: 'Athletic slim fit' },
      { label: 'Fabric', value: '100% recycled breathable mesh (145 gsm)' },
      { label: 'Collar', value: 'Ribbed V-neck with brushed gold piping' },
      { label: 'Care', value: 'Cold gentle wash, hang dry' },
    ],
  },
  {
    id: 'fcb-home-match',
    sku: 'FCB-001',
    slug: 'barcelona-home-match-jersey',
    club: 'barcelona',
    clubLabel: 'Barcelona',
    category: 'jersey',
    categoryLabel: 'Match Jersey',
    line: 'Home',
    season: '2026/27',
    name: 'Blaugrana Split Match Jersey',
    subtitle: 'Midnight navy and deep garnet halved front with antique gold trim',
    price: 118,
    image: jerseyBarcelonaHomeImg,
    imageAlt: 'FC Barcelona navy and burgundy vertical split match jersey laid flat on pale stone',
    edition: 'home',
    availability: 'In Stock',
    sizes: JERSEY_SIZES,
    accentHex: '#7D1D3C',
    customizable: true,
    description:
      'A disciplined modern interpretation of the halved Blaugrana shirt. Engineered with moisture-wicking double-knit weave that drapes cleanly on and off the pitch.',
    specs: [
      { label: 'SKU', value: 'FCB-001' },
      { label: 'Cut', value: 'Structured athletic fit' },
      { label: 'Fabric', value: 'Double-knit aero polyester (150 gsm)' },
      { label: 'Collar', value: 'Dual-tone rib collar with gold welt' },
      { label: 'Care', value: 'Cold wash inside out' },
    ],
  },
  {
    id: 'mia-home-match',
    sku: 'MIA-001',
    slug: 'inter-miami-home-match-jersey',
    club: 'inter-miami',
    clubLabel: 'Inter Miami',
    category: 'jersey',
    categoryLabel: 'Match Jersey',
    line: 'Home',
    season: '2026/27',
    name: 'Miami Rose Home Match Jersey',
    subtitle: 'Muted blush rose mesh framed by crisp matte-black collar trim',
    price: 112,
    image: jerseyInterMiamiHomeImg,
    imageAlt: 'Inter Miami soft rose pink match jersey with black collar piping on pale stone',
    edition: 'home',
    availability: 'In Stock',
    sizes: JERSEY_SIZES,
    accentHex: '#D86290',
    customizable: true,
    description:
      'Tailored in our signature soft rose tone with high-contrast matte black ribbing along the neckline and sleeves. Lightweight enough for humid matchdays.',
    specs: [
      { label: 'SKU', value: 'MIA-001' },
      { label: 'Cut', value: 'Relaxed player fit' },
      { label: 'Fabric', value: 'Ultra-light eyelet mesh (138 gsm)' },
      { label: 'Collar', value: 'Crewneck with contrast black binding' },
      { label: 'Care', value: 'Cold wash, do not tumble dry' },
    ],
  },
  {
    id: 'arg-aero-boots',
    sku: 'ARG-B00',
    slug: 'albiceleste-aero-fg-boots',
    club: 'argentina',
    clubLabel: 'Argentina',
    category: 'boots',
    categoryLabel: 'Firm Ground Boots',
    line: 'Firm Ground',
    season: '2026/27',
    name: 'Albiceleste Aero FG Boots',
    subtitle: 'Pearl-white knit upper with icy sky & brushed gold soleplate',
    price: 230,
    image: bootsSpeedWhiteGoldImg,
    imageAlt: 'Pearl white football boots with sky blue and brushed gold soleplate on light gray concrete',
    availability: 'Limited Run',
    sizes: BOOT_SIZES,
    accentHex: '#4A90D9',
    customizable: false,
    description:
      'Built for rapid acceleration on natural firm ground. Features a single-piece micro-textured knit upper, locked-in anatomical heel, and lightweight Pebax stud frame.',
    specs: [
      { label: 'SKU', value: 'ARG-B00' },
      { label: 'Surface', value: 'Firm ground (FG) natural grass' },
      { label: 'Weight', value: '198 g (EU 42 single boot)' },
      { label: 'Upper', value: '3D micro-textured engineered knit' },
      { label: 'Studs', value: 'Hybrid conical-chevron traction plate' },
    ],
  },
  {
    id: 'mia-obsidian-boots',
    sku: 'MIA-B00',
    slug: 'obsidian-rose-control-fg-boots',
    club: 'inter-miami',
    clubLabel: 'Inter Miami',
    category: 'boots',
    categoryLabel: 'Firm Ground Boots',
    line: 'Firm Ground',
    season: '2026/27',
    name: 'Noir Rose Control FG Boots',
    subtitle: 'Matte obsidian engineered knit accented with garnet and rose lines',
    price: 245,
    image: bootsObsidianRoseImg,
    imageAlt: 'Matte black football boots with subtle burgundy and rose pink heel trim on light gray concrete',
    availability: 'In Stock',
    sizes: BOOT_SIZES,
    accentHex: '#D86290',
    customizable: false,
    description:
      'Balanced for touch and composure across midfield and wide areas. Pairs a matte obsidian knit shell with dual-tone burgundy and rose structural heel lines.',
    specs: [
      { label: 'SKU', value: 'MIA-B00' },
      { label: 'Surface', value: 'Firm ground (FG) & 4G turf' },
      { label: 'Weight', value: '212 g (EU 42 single boot)' },
      { label: 'Upper', value: 'High-grip ribbed knit collar' },
      { label: 'Studs', value: 'Rotational conical heel + blade forefoot' },
    ],
  },
  {
    id: 'fcb-away-match',
    sku: 'FCB-002',
    slug: 'barcelona-away-match-jersey',
    club: 'barcelona',
    clubLabel: 'Barcelona',
    category: 'jersey',
    categoryLabel: 'Away Jersey',
    line: 'Away',
    season: '2026/27',
    name: 'Barcelona Nocturne Away Jersey',
    subtitle: 'Obsidian away edition with antique gold collar and sleeve binding',
    price: 118,
    imageAlt: 'Barcelona obsidian away jersey with antique gold trim rendered in studio flat-lay',
    edition: 'away',
    availability: 'In Stock',
    sizes: JERSEY_SIZES,
    accentHex: '#7D1D3C',
    customizable: true,
    kitVisual: {
      primary: '#14171D',
      secondary: '#222630',
      trim: '#C9A86A',
      text: '#E6D2A2',
      pattern: 'solid',
    },
    description:
      'Our understated away silhouette in matte charcoal-black, edged with muted gold neck binding and tonal woven side seams. Ideal for evening fixtures or everyday wear.',
    specs: [
      { label: 'SKU', value: 'FCB-002' },
      { label: 'Cut', value: 'Structured athletic fit' },
      { label: 'Fabric', value: 'Breathable interlock polyester (148 gsm)' },
      { label: 'Collar', value: 'Split V-neck with satin gold edge' },
      { label: 'Care', value: 'Cold wash inside out' },
    ],
  },
];

export const PRODUCTS: Product[] = generateExtendedCatalog(FLAGSHIP_PRODUCTS);

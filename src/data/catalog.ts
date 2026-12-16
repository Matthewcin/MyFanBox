export interface ProductItem {
  id: string;
  name: string;
  price: number;
  sizes: string[];
  category: 'Hoodie' | 'Camiseta' | 'Crop Top' | 'Mini CD' | 'Stickers';
  artist: string;
  artistSlug: string;
  collection: string;
  collectionSlug: string;
  badge?: string;
  accentColor: string;
  isArchived?: boolean;
}

export interface CollectionMeta {
  slug: string;
  title: string;
  artist: string;
  artistSlug: string;
  eraTag: string;
  year: string;
  accentColor: string;
  discGradient: string;
  description: string;
  isArchived: boolean;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'viajando-por-el-mundo',
    title: 'VIAJANDO POR EL MUNDO',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    eraTag: 'ARCHIVE 01 • TROPICOQUETA',
    year: '2025',
    accentColor: '#F472B6',
    discGradient: 'conic-gradient(from 30deg, #F472B6, #FDE047, #38BDF8, #FB923C, #F472B6)',
    description: 'Hoodies bordados, crop tops y accesorios inspirados en la gira mundial y la estética Tropicoqueta.',
    isArchived: true
  },
  {
    slug: 'manana-sera-bonito-vault',
    title: 'MAÑANA SERÁ BONITO',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    eraTag: 'ARCHIVE 02 • BICHOTA SEASON',
    year: '2024',
    accentColor: '#38BDF8',
    discGradient: 'conic-gradient(from 15deg, #38BDF8, #FBCFE8, #A7F3D0, #FDE047, #38BDF8)',
    description: 'Edición de archivo con piezas oversized, raglan y Llaveros Mini CD con tracklist de estadio.',
    isArchived: true
  },
  {
    slug: 'kg0516-reliquias',
    title: 'KG0516 RELIQUIAS',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    eraTag: 'ARCHIVE 03 • KG0516 ERA',
    year: '2021',
    accentColor: '#C084FC',
    discGradient: 'conic-gradient(from 110deg, #C084FC, #F472B6, #FEF08A, #818CF8, #C084FC)',
    description: 'Piezas clásicas de colección con estética jet privado, tonos lavanda y Mini CDs edición nostalgia.',
    isArchived: true
  },
  {
    slug: 'breach-vault',
    title: 'BREACH FILES',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    eraTag: 'ARCHIVE 01 • BREACH ERA',
    year: '2025',
    accentColor: '#EF4444',
    discGradient: 'conic-gradient(from 35deg, #EF4444, #F97316, #18181B, #DC2626, #EF4444)',
    description: 'Drop oscuro de la era Breach con estética glitch, tonos carmesí y Llaveros Mini CD con tracklist completo.',
    isArchived: true
  },
  {
    slug: 'clancy-tour-vault',
    title: 'CLANCY WORLD TOUR',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    eraTag: 'ARCHIVE 02 • CLANCY',
    year: '2024',
    accentColor: '#FDE047',
    discGradient: 'conic-gradient(from 45deg, #EF4444, #FDE047, #18181B, #FB923C, #EF4444)',
    description: 'Edición inspirada en Paladin Strait y la gira Clancy con cintas amarillas y Mini CDs NFC/QR.',
    isArchived: true
  },
  {
    slug: 'scaled-and-icy-vault',
    title: 'SCALED AND ICY',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    eraTag: 'ARCHIVE 03 • SAI LIVESTREAM',
    year: '2021',
    accentColor: '#38BDF8',
    discGradient: 'conic-gradient(from 190deg, #38BDF8, #F472B6, #FDE047, #67E8F9, #38BDF8)',
    description: 'Colorway pastel saturado con dragón Trash, stickers holográficos y Mini CDs edición Dema propaganda.',
    isArchived: true
  },
  {
    slug: 'trench-bandito-vault',
    title: 'TRENCH / BANDITO',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    eraTag: 'ARCHIVE 04 • TRENCH',
    year: '2018',
    accentColor: '#A3E635',
    discGradient: 'conic-gradient(from 70deg, #FDE047, #65A30D, #18181B, #A3E635, #FDE047)',
    description: 'Camuflaje oliva y cinta amarilla Bandito con Llaveros Mini CD de culto y parches bordados.',
    isArchived: true
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'kg-hoodie-tropicoqueta',
    name: 'Hoodie Tropicoqueta',
    price: 140000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Hoodie',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Viajando por el Mundo',
    collectionSlug: 'viajando-por-el-mundo',
    badge: 'ARCHIVE DROP',
    accentColor: '#F472B6',
    isArchived: true
  },
  {
    id: 'kg-latina-croptop',
    name: 'Latina Crop Top',
    price: 80000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Crop Top',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Viajando por el Mundo',
    collectionSlug: 'viajando-por-el-mundo',
    accentColor: '#F472B6',
    isArchived: true
  },
  {
    id: 'kg-cantar-con-cora',
    name: 'Cantar con Cora Crop Top',
    price: 85000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Crop Top',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Viajando por el Mundo',
    collectionSlug: 'viajando-por-el-mundo',
    accentColor: '#F472B6',
    isArchived: true
  },
  {
    id: 'kg-minicd-tropicoqueta-nfc',
    name: 'Llavero Mini CD Tropicoqueta (NFC)',
    price: 30000,
    sizes: ['NFC'],
    category: 'Mini CD',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Viajando por el Mundo',
    collectionSlug: 'viajando-por-el-mundo',
    badge: 'NFC TAP',
    accentColor: '#F472B6',
    isArchived: true
  },
  {
    id: 'kg-star-hoodie',
    name: 'Star Hoodie',
    price: 140000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Hoodie',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Mañana Será Bonito',
    collectionSlug: 'manana-sera-bonito-vault',
    badge: 'EDICIÓN VAULT',
    accentColor: '#38BDF8',
    isArchived: true
  },
  {
    id: 'kg-nmadst-raglan',
    name: 'NmADst Camiseta Raglan',
    price: 90000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Camiseta',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Mañana Será Bonito',
    collectionSlug: 'manana-sera-bonito-vault',
    accentColor: '#38BDF8',
    isArchived: true
  },
  {
    id: 'kg-sparkly-oversized',
    name: 'Sparkly Oversized Unisex Shirt',
    price: 90000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Camiseta',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Mañana Será Bonito',
    collectionSlug: 'manana-sera-bonito-vault',
    accentColor: '#38BDF8',
    isArchived: true
  },
  {
    id: 'kg-minicd-msb-qr',
    name: 'Llavero Mini CD Bichota Season (QR)',
    price: 28000,
    sizes: ['QR'],
    category: 'Mini CD',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'Mañana Será Bonito',
    collectionSlug: 'manana-sera-bonito-vault',
    accentColor: '#38BDF8',
    isArchived: true
  },
  {
    id: 'kg-minicd-kg0516',
    name: 'Llavero Mini CD KG0516 Jet Edition',
    price: 30000,
    sizes: ['NFC', 'QR'],
    category: 'Mini CD',
    artist: 'Karol G',
    artistSlug: 'karol-g',
    collection: 'KG0516 Reliquias',
    collectionSlug: 'kg0516-reliquias',
    badge: 'NOSTALGIA',
    accentColor: '#C084FC',
    isArchived: true
  },
  {
    id: 'top-breach-hoodie',
    name: 'Hoodie Breach Tape Edition',
    price: 145000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Hoodie',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Breach Files',
    collectionSlug: 'breach-vault',
    badge: 'LIMITED',
    accentColor: '#EF4444',
    isArchived: true
  },
  {
    id: 'top-minicd-breach-nfc',
    name: 'Llavero Mini CD Breach Tracklist (NFC)',
    price: 30000,
    sizes: ['NFC'],
    category: 'Mini CD',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Breach Files',
    collectionSlug: 'breach-vault',
    accentColor: '#EF4444',
    isArchived: true
  },
  {
    id: 'top-clancy-hoodie',
    name: 'Clancy Paladin Strait Hoodie',
    price: 145000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Hoodie',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Clancy World Tour',
    collectionSlug: 'clancy-tour-vault',
    badge: 'TOUR VAULT',
    accentColor: '#FDE047',
    isArchived: true
  },
  {
    id: 'top-minicd-clancy-nfc',
    name: 'Llavero Mini CD Clancy (NFC)',
    price: 30000,
    sizes: ['NFC'],
    category: 'Mini CD',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Clancy World Tour',
    collectionSlug: 'clancy-tour-vault',
    accentColor: '#FDE047',
    isArchived: true
  },
  {
    id: 'top-sai-tee',
    name: 'Camiseta Trash Dragon Pastel',
    price: 88000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Camiseta',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Scaled and Icy',
    collectionSlug: 'scaled-and-icy-vault',
    accentColor: '#38BDF8',
    isArchived: true
  },
  {
    id: 'top-minicd-sai',
    name: 'Llavero Mini CD Scaled and Icy',
    price: 28000,
    sizes: ['QR'],
    category: 'Mini CD',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Scaled and Icy',
    collectionSlug: 'scaled-and-icy-vault',
    accentColor: '#38BDF8',
    isArchived: true
  },
  {
    id: 'top-trench-hoodie',
    name: 'Bandito Trench Heavy Hoodie',
    price: 142000,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    category: 'Hoodie',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Trench / Bandito',
    collectionSlug: 'trench-bandito-vault',
    badge: 'CLÁSICO',
    accentColor: '#A3E635',
    isArchived: true
  },
  {
    id: 'top-minicd-trench',
    name: 'Llavero Mini CD Trench (NFC)',
    price: 30000,
    sizes: ['NFC'],
    category: 'Mini CD',
    artist: 'Twenty One Pilots',
    artistSlug: 'twenty-one-pilots',
    collection: 'Trench / Bandito',
    collectionSlug: 'trench-bandito-vault',
    accentColor: '#A3E635',
    isArchived: true
  }
];

export function getCollectionBySlug(slug: string): CollectionMeta | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.collectionSlug === collectionSlug);
}

export function getProductsByArtist(artistSlug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.artistSlug === artistSlug);
}
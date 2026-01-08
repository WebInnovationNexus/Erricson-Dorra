import productWatch1 from '@/assets/product-watch-1.jpg';
import productWatch2 from '@/assets/product-watch-2.jpg';
import productWatch3 from '@/assets/product-watch-3.jpg';
import productRing from '@/assets/product-ring.jpg';
import productCufflinks from '@/assets/product-cufflinks.jpg';
import productBracelet from '@/assets/product-bracelet.jpg';
import heroWatch from '@/assets/hero-watch.jpg';
import watchesCollection from '@/assets/watches-collection.jpg';
import jewelleryCollection from '@/assets/jewellery-collection.jpg';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: 'watches' | 'jewellery' | 'limited-edition';
  image: string;
  images?: string[];
  isFeatured?: boolean;
  isBestseller?: boolean;
  stockQuantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Watches',
    slug: 'watches',
    description: 'Precision timepieces crafted with Swiss excellence',
    image: watchesCollection,
  },
  {
    id: '2',
    name: 'Jewellery',
    slug: 'jewellery',
    description: 'Timeless elegance in every detail',
    image: jewelleryCollection,
  },
  {
    id: '3',
    name: 'Limited Edition',
    slug: 'limited-edition',
    description: 'Exclusive pieces for the discerning collector',
    image: heroWatch,
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Steel Quartz Watch',
    slug: 'heritage-chronograph',
    description: 'A timeless chronograph featuring Swiss automatic movement, sapphire crystal, and 18k gold accents. Water resistant to 100m with a genuine alligator leather strap.',
    price: 850,
    category: 'watches',
    image: productWatch1,
    isFeatured: true,
    isBestseller: true,
    stockQuantity: 12,
  },
  {
    id: '2',
    name: 'Eclipse Black Series',
    slug: 'eclipse-black-series',
    description: 'Bold and sophisticated, the Eclipse features a black ceramic case with rose gold hands. Limited to 500 pieces worldwide.',
    price: 5800,
    category: 'watches',
    image: productWatch2,
    isFeatured: true,
    stockQuantity: 8,
  },
  {
    id: '3',
    name: 'Metropolitan Gold',
    slug: 'metropolitan-gold',
    description: 'Pure elegance meets precision engineering. Full 18k gold case and bracelet with an in-house caliber movement.',
    price: 8900,
    category: 'watches',
    image: productWatch3,
    isBestseller: true,
    stockQuantity: 5,
  },
  {
    id: '4',
    name: 'Sovereign Cufflinks',
    slug: 'sovereign-cufflinks',
    description: 'Handcrafted 18k gold cufflinks featuring the Erricsson Dorra emblem. Presented in a luxury wooden box.',
    price: 1200,
    category: 'jewellery',
    image: productCufflinks,
    isFeatured: true,
    isBestseller: true,
    stockQuantity: 25,
  },
  {
    id: '5',
    name: 'Imperial Signet Ring',
    slug: 'imperial-signet-ring',
    description: 'A statement piece featuring black onyx set in solid gold. Each ring is individually numbered and comes with a certificate of authenticity.',
    price: 2400,
    category: 'jewellery',
    image: productRing,
    isFeatured: true,
    stockQuantity: 15,
  },
  {
    id: '6',
    name: 'Dynasty Bracelet',
    slug: 'dynasty-bracelet',
    description: 'An iconic chain bracelet in 18k gold with a secure deployment clasp. A timeless symbol of refined masculinity.',
    price: 3200,
    category: 'jewellery',
    image: productBracelet,
    isBestseller: true,
    stockQuantity: 18,
  },
  {
    id: '7',
    name: 'Erricsson Signature Edition',
    slug: 'erricsson-signature-edition',
    description: 'Our flagship timepiece. Featuring a tourbillon movement visible through the sapphire case back. Limited to 100 pieces.',
    price: 15000,
    category: 'limited-edition',
    image: productWatch1,
    isFeatured: true,
    isBestseller: true,
    stockQuantity: 3,
  },
  {
    id: '8',
    name: 'Dorra Collection Set',
    slug: 'dorra-collection-set',
    description: 'The complete gentleman\'s set: chronograph watch, cufflinks, and signet ring. Presented in a handcrafted mahogany box.',
    price: 12000,
    category: 'limited-edition',
    image: heroWatch,
    isFeatured: true,
    stockQuantity: 6,
  },
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((product) => product.category === categorySlug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.isFeatured);
};

export const getBestsellers = (): Product[] => {
  return products.filter((product) => product.isBestseller);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((product) => product.slug === slug);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 0,
  }).format(price);
};

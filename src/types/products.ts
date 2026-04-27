export interface Seller {
  name: string;
  rating: number;
  sales: number;
}

export interface Product {
  id: string;
  name: string;
  sub: string;
  price: number;
  sale?: number;
  cat: 'jewellery' | 'cosmetics';
  badge?: 'new' | 'sale';
  rating: number;
  img: 'ring' | 'lip' | 'pendant' | 'serum' | 'hoops' | 'blush';
  color: string;
  image?: string;
  description?: string;
  // eBay-like fields
  condition: 'New' | 'Used' | 'Refurbished' | 'Open box';
  listingType: 'auction' | 'buy-now';
  bids?: number;
  timeLeft?: string;
  seller: Seller;
  shipping: 'Free' | number;
  watchers: number;
  sold: number;
  imageAspect?: 'square' | 'portrait' | 'tall';
}

const sellers: Seller[] = [
  { name: 'luxury_gems', rating: 99.8, sales: 2847 },
  { name: 'beautyworld_co', rating: 98.5, sales: 1203 },
  { name: 'glam_store', rating: 97.2, sales: 856 },
  { name: 'shimmer_shop', rating: 99.1, sales: 4512 },
  { name: 'jewel_queen', rating: 98.9, sales: 3201 },
];

export const initialProducts: Product[] = [
  {
    id: '1', name: 'Crescent Ring', sub: '18k gold vermeil · size 7',
    price: 89, cat: 'jewellery', badge: 'new', rating: 5, img: 'ring',
    color: '#c9a96e', condition: 'New', listingType: 'auction', bids: 14,
    timeLeft: '2d 14h', seller: sellers[0], shipping: 'Free', watchers: 47,
    sold: 23, imageAspect: 'portrait',
    description: 'Stunning crescent-shaped ring crafted in 18k gold vermeil. Perfect for stacking or wearing alone. Nickel-free and hypoallergenic.',
  },
  {
    id: '2', name: 'Velvet Lip Tint', sub: 'Shade 03 · Berry',
    price: 28, cat: 'cosmetics', rating: 4, img: 'lip',
    color: '#d4748a', condition: 'New', listingType: 'buy-now',
    seller: sellers[1], shipping: 4.99, watchers: 12, sold: 89, imageAspect: 'square',
    description: 'Long-lasting velvet lip tint with a matte finish. Moisturizing formula enriched with vitamin E.',
  },
  {
    id: '3', name: 'Luna Pendant', sub: 'Sterling silver · 18" chain',
    price: 120, cat: 'jewellery', rating: 5, img: 'pendant',
    color: '#e0e0e0', condition: 'New', listingType: 'buy-now',
    seller: sellers[4], shipping: 'Free', watchers: 34, sold: 15, imageAspect: 'tall',
    description: 'Delicate moon-shaped pendant in sterling silver. Comes with an 18-inch cable chain. Gift-boxed.',
  },
  {
    id: '4', name: 'Vitamin C Glow Serum', sub: '30ml · brightening formula',
    price: 54, sale: 42, cat: 'cosmetics', badge: 'sale', rating: 4, img: 'serum',
    color: '#e8d5a3', condition: 'New', listingType: 'buy-now',
    seller: sellers[1], shipping: 'Free', watchers: 89, sold: 234, imageAspect: 'portrait',
    description: 'Professional-grade vitamin C serum with 20% L-ascorbic acid. Brightens skin tone and reduces dark spots in just 4 weeks.',
  },
  {
    id: '5', name: 'Stardust Hoop Earrings', sub: 'Gold-filled · 35mm',
    price: 65, cat: 'jewellery', badge: 'new', rating: 5, img: 'hoops',
    color: '#c9a96e', condition: 'New', listingType: 'auction', bids: 7,
    timeLeft: '4h 23m', seller: sellers[3], shipping: 'Free', watchers: 23,
    sold: 41, imageAspect: 'square',
    description: 'Statement hoop earrings with a scattered stardust texture. 14k gold-filled for lasting shine.',
  },
  {
    id: '6', name: 'Satin Blush', sub: 'Shade Peach Glow',
    price: 32, cat: 'cosmetics', rating: 4, img: 'blush',
    color: '#f0b8c5', condition: 'New', listingType: 'buy-now',
    seller: sellers[2], shipping: 3.99, watchers: 18, sold: 67, imageAspect: 'tall',
    description: 'Silky satin blush with a natural, lit-from-within glow. Buildable coverage for all skin tones.',
  },
];

const aspects: NonNullable<Product['imageAspect']>[] = ['square', 'portrait', 'tall'];
const conditions: Product['condition'][] = ['New', 'Used', 'Refurbished', 'Open box'];
const timeLeftOptions = ['1d 8h', '6h 45m', '3d 2h', '23h 10m', '12h 30m'];
const names = ['Diamond', 'Pearl', 'Ruby', 'Sapphire', 'Emerald', 'Crystal'];
const types = ['Ring', 'Necklace', 'Serum', 'Blush', 'Pendant', 'Earrings'];
const subs = ['18k gold', 'Sterling silver', '30ml formula', 'Peach shade', 'Rose quartz', 'Gold-filled'];
const imgs: Product['img'][] = ['ring', 'lip', 'pendant', 'serum', 'hoops', 'blush'];
const colors = ['#c9a96e', '#d4748a', '#f0f0f0', '#e8d5a3', '#1a1a1a', '#a0c4f0'];

for (let i = 7; i <= 28; i++) {
  const isAuction = i % 3 === 0;
  initialProducts.push({
    id: `${i}`,
    name: `${names[i % 6]} ${types[i % 6]}`,
    sub: subs[i % 6],
    price: ((i * 17) % 150) + 20,
    cat: i % 2 === 0 ? 'jewellery' : 'cosmetics',
    rating: (i % 2) + 4,
    img: imgs[i % 6],
    color: colors[i % 6],
    condition: conditions[i % 4],
    listingType: isAuction ? 'auction' : 'buy-now',
    bids: isAuction ? (i % 15) + 2 : undefined,
    timeLeft: isAuction ? timeLeftOptions[i % 5] : undefined,
    seller: sellers[i % 5],
    shipping: i % 3 === 1 ? 'Free' : parseFloat(((i % 8) + 2).toFixed(2)),
    watchers: (i * 7) % 60 + 5,
    sold: (i * 13) % 200,
    imageAspect: aspects[i % 3],
  });
}

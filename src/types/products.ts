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
}

export const products: Product[] = [
  { id: '1', name:'Crescent ring', sub:'18k gold vermeil', price:89, cat:'jewellery', badge:'new', rating:5, img:'ring', color:'#c9a96e' },
  { id: '2', name:'Velvet lip tint', sub:'Cosmetics · shade 03', price:28, cat:'cosmetics', rating:4, img:'lip', color:'#d4748a' },
  { id: '3', name:'Luna pendant', sub:'Sterling silver', price:120, cat:'jewellery', rating:5, img:'pendant', color:'#e0e0e0' },
  { id: '4', name:'Glow serum', sub:'30ml · vitamin C', price:54, sale:42, cat:'cosmetics', badge:'sale', rating:4, img:'serum', color:'#e8d5a3' },
  { id: '5', name:'Stardust hoops', sub:'Gold-filled', price:65, cat:'jewellery', badge:'new', rating:5, img:'hoops', color:'#c9a96e' },
  { id: '6', name:'Satin blush', sub:'Cosmetics · peach', price:32, cat:'cosmetics', rating:4, img:'blush', color:'#f0b8c5' },
  // Add more to reach 24 for pagination demo
  ...Array.from({length: 18}, (_, i) => ({
    id: `${i+7}`,
    name: `Product ${i+7}`,
    sub: 'Description',
    price: Math.floor(Math.random() * 100) + 20,
    cat: Math.random() > 0.5 ? 'jewellery' : 'cosmetics' as const,
    rating: Math.floor(Math.random() * 2) + 4,
    img: ['ring', 'lip', 'pendant', 'serum', 'hoops', 'blush'][Math.floor(Math.random()*6)] as Product['img'],
    color: ['#c9a96e', '#d4748a', '#f0f0f0', '#e8d5a3', '#1a1a1a', '#a0c4f0'][Math.floor(Math.random()*6)],
  })),
];


import type { Mart, Product, DiscountEvent, Comment, AdminAccount } from './types';

export const products: Product[] = [
  { id: 'p1', name: '삼겹살 600g', originalPrice: 18000, salePrice: 12000, category: '육류', martId: 'm1', martName: '오산축산물도매센터', stock: 50, image: 'product-meat', startDate: '2025-11-20', endDate: '2025-11-27' },
  { id: 'p2', name: '신선 계란 30구', originalPrice: 9000, salePrice: 6500, category: '유제품', martId: 'm1', martName: '오산축산물도매센터', stock: 100, image: 'product-dairy', startDate: '2025-11-20', endDate: '2025-11-27' },
  { id: 'p3', name: '유기농 상추 1봉', originalPrice: 3000, salePrice: 1500, category: '채소', martId: 'm2', martName: '싱싱야채청과', stock: 80, image: 'product-vegetable', startDate: '2025-11-22', endDate: '2025-11-25' },
  { id: 'p4', name: '한우 등심 300g', originalPrice: 25000, salePrice: 20000, category: '육류', martId: 'm2', martName: '싱싱야채청과', stock: 30, image: 'product-meat', startDate: '2025-11-22', endDate: '2025-11-25' },
  { id: 'p5', name: '서울우유 1L', originalPrice: 2800, salePrice: 2500, category: '유제품', martId: 'm3', martName: '세계로마트 오산점', stock: 200, image: 'product-dairy' },
  { id: 'p6', name: '농심 신라면 5입', originalPrice: 4500, salePrice: 3800, category: '과자', martId: 'm3', martName: '세계로마트 오산점', stock: 150, image: 'product-snacks', startDate: '2025-11-21', endDate: '2025-11-28' },
  { id: 'p7', name: '삼겹살 600g', originalPrice: 17500, salePrice: 13500, category: '육류', martId: 'm3', martName: '세계로마트 오산점', stock: 60, image: 'product-meat', startDate: '2025-11-21', endDate: '2025-11-28' },
];

export const marts: Mart[] = [
  {
    id: 'm1',
    name: '오산축산물도매센터',
    address: '오산시 원동로 32',
    phone: '031-378-1234',
    hours: '09:00 - 21:00',
    distance: 1.2,
    deals: 2,
    products: products.filter(p => p.martId === 'm1'),
    events: [
      { date: '2025-11-20', title: '주간 할인 시작' },
      { date: '2025-11-27', title: '주간 할인 종료' },
    ],
    image: 'mart-generic',
  },
  {
    id: 'm2',
    name: '싱싱야채청과',
    address: '오산시 오산로 272',
    phone: '031-372-5678',
    hours: '08:00 - 20:00',
    distance: 2.5,
    deals: 2,
    products: products.filter(p => p.martId === 'm2'),
    events: [
        { date: '2025-11-22', title: '깜짝 세일' },
        { date: '2025-11-25', title: '세일 종료' },
    ],
    image: 'mart-generic-2',
  },
  {
    id: 'm3',
    name: '세계로마트 오산점',
    address: '오산시 성호대로 85',
    phone: '031-376-9000',
    hours: '10:00 - 23:00',
    distance: 3.1,
    deals: 3,
    products: products.filter(p => p.martId === 'm3'),
    events: [
        { date: '2025-11-21', title: '라면 특가' },
        { date: '2025-11-28', title: '라면 특가 종료' },
    ],
    image: 'mart-generic-3',
  },
];

export const comments: Comment[] = [
    { id: 'c1', martId: 'm1', author: '알뜰주부', text: '여기 고기 진짜 신선하고 싸요! 삼겹살 세일할 때 꼭 삽니다.', timestamp: '2024-11-19T10:30:00Z', isVendorReply: false, likes: 5 },
    { id: 'c2', martId: 'm1', author: '오산축산물도매센터', text: '감사합니다! 언제나 좋은 품질로 보답하겠습니다.', timestamp: '2024-11-19T11:00:00Z', isVendorReply: true, likes: 2 },
    { id: 'c3', martId: 'm2', author: '자취생', text: '채소가 정말 싱싱해요. 사장님도 친절하심.', timestamp: '2024-11-20T14:00:00Z', isVendorReply: false, likes: 8 },
];

export const adminAccounts: AdminAccount[] = [
    { id: 'admin1', martName: '총괄 관리자', email: 'hmook2@naver.com', password: '1q2w3e$R' },
    { id: 'admin2', martName: '오산축산물도매센터', email: 'mart1@example.com', password: 'password1' },
    { id: 'admin3', martName: '싱싱야채청과', email: 'mart2@example.com', password: 'password2' },
    { id: 'admin4', martName: '세계로마트 오산점', email: 'mart3@example.com', password: 'password3' },
];

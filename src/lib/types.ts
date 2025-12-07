export type Mart = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  distance: number; // in km
  deals: number;
  products: Product[];
  events: DiscountEvent[];
  image: string;
  isFavorite?: boolean;
};

export type Product = {
  id: string;
  name:string;
  originalPrice: number;
  salePrice: number;
  category: '채소' | '육류' | '유제품' | '과자';
  martId: string;
  martName: string;
  startDate?: string;
  endDate?: string;
  stock: number;
  image: string;
};

export type DiscountEvent = {
  date: string;
  title: string;
};

export type Comment = {
  id: string;
  martId: string;
  author: string;
  text: string;
  timestamp: string;
  isVendorReply: boolean;
  likes: number;
};

export type AdminAccount = {
  id: string;
  martName: string;
  email: string;
  password?: string;
};

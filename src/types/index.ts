export type Category =
  | "sofas"
  | "beds"
  | "dining"
  | "chairs"
  | "tables"
  | "storage"
  | "office"
  | "lighting"
  | "decor"
  | "outdoor";

export type Room =
  | "living"
  | "bedroom"
  | "dining"
  | "office"
  | "outdoor";

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category: Category;
  room: Room;
  price: number;
  compareAt?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  material: string;
  finish: string;
  dimensions: { w: number; d: number; h: number };
  weightKg: number;
  deliveryWeeks: string;
  warrantyYears: number;
  description: string;
  details: string[];
  images: string[];
  tags: ("new" | "bestseller" | "limited")[];
}

export interface CartItem {
  productId: string;
  qty: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  image: string;
  body: string[];
}

export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image?: string;
  description?: string;
};

export type Address = {
  id: string;
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country?: string;
};

export type OrderStatus = "On Process" | "Shipped" | "Delivered";

export type Order = {
  id: number;
  userId: string;
  products: { productId: number; qty: number; price: number }[];
  address: Address;
  total: number;
  createdAt: string;
  status: OrderStatus;
};

export type AppUser = {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  role?: "user" | "admin";
  addresses?: Address[];
  wishlist?: number[]; // list of product IDs
  cart?: { productId: number; qty: number }[];
};

import { api } from "./index";
import type { Product } from "../types";

/**
 * Fetch all products with optional query params: q (search), _sort, _order, category
 */
export const fetchProducts = async (params?: Record<string, any>): Promise<Product[]> => {
  const res = await api.get<Product[]>("/products", { params });
  return res.data;
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const res = await api.get<Product>(`/products/${id}`);
  return res.data;
};

export const updateProduct = async (id: number, payload: Partial<Product>) => {
  const res = await api.patch(`/products/${id}`, payload);
  return res.data;
};

export const createProduct = async (payload: Product) => {
  const res = await api.post("/products", payload);
  return res.data;
};

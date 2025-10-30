import { api } from "./index";
import type { Order } from "../types";

export const fetchOrders = async (params?: Record<string, any>): Promise<Order[]> => {
  const res = await api.get<Order[]>("/orders", { params });
  return res.data;
};

export const fetchOrderById = async (id: number): Promise<Order> => {
  const res = await api.get<Order>(`/orders/${id}`);
  return res.data;
};

export const createOrder = async (order: Omit<Order, "id" | "createdAt">) => {
  const payload = { ...order, createdAt: new Date().toISOString() };
  const res = await api.post("/orders", payload);
  return res.data;
};

export const updateOrderStatus = async (id: number, status: Order["status"]) => {
  const res = await api.patch(`/orders/${id}`, { status });
  return res.data;
};

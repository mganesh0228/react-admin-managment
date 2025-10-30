import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Order } from "../../types";
import { fetchOrders, createOrder, updateOrderStatus } from "../../api/orders";

type OrdersState = {
  list: Order[];
  loading: boolean;
  error?: string | null;
};

const initialState: OrdersState = {
  list: [],
  loading: false,
  error: null,
};

export const loadOrders = createAsyncThunk("orders/load", async (params?: Record<string, any>) => {
  const data = await fetchOrders(params);
  return data;
});

export const placeOrder = createAsyncThunk("orders/place", async (order: Omit<Order, "id" | "createdAt">) => {
  const res = await createOrder(order);
  return res;
});

export const changeOrderStatus = createAsyncThunk("orders/changeStatus", async ({ id, status }: { id: number; status: Order["status"] }) => {
  const res = await updateOrderStatus(id, status);
  return res;
});

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadOrders.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loadOrders.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.list = payload;
    });
    builder.addCase(loadOrders.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to load orders";
    });

    builder.addCase(placeOrder.fulfilled, (state, { payload }) => {
      state.list.push(payload as Order);
    });

    builder.addCase(changeOrderStatus.fulfilled, (state, { payload }) => {
      const idx = state.list.findIndex((o) => o.id === payload.id);
      if (idx !== -1) state.list[idx] = payload as Order;
    });
  },
});

export default ordersSlice.reducer;

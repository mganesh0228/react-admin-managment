import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Product } from "../../types";
import { fetchProducts, fetchProductById } from "../../api/products";

type ProductsState = {
    list: Product[];
    current?: Product | null;
    loading: boolean;
    error?: string | null;
};

const initialState: ProductsState = {
    list: [],
    current: null,
    loading: false,
    error: null,
};

export const loadProducts = createAsyncThunk("products/load", async (params?: Record<string, any>) => {
    const data = await fetchProducts(params);
    return data;
});

export const loadProductById = createAsyncThunk("products/loadById", async (id: number) => {
    const p = await fetchProductById(id);
    return p;
});

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        // local non-API reducers can go here
    },
    extraReducers: (builder) => {
        builder.addCase(loadProducts.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(loadProducts.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.list = payload;
        });
        builder.addCase(loadProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || "Failed to load products";
        });

        builder.addCase(loadProductById.pending, (state) => {
            state.loading = true;
            state.current = null;
        });
        builder.addCase(loadProductById.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.current = payload;
        });
        builder.addCase(loadProductById.rejected, (state) => {
            state.loading = false;
            state.current = null;
        });
    },
});

export default productsSlice.reducer;

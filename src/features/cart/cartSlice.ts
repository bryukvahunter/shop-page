import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Product } from "../../entities/product";

interface CartState {
  items: Product[];
  open: boolean;
}

const initialState: CartState = {
  items: [],
  open: false,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      if (!state.items.find((i) => i.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    openCart: (state) => {
      state.open = true;
    },
    closeCart: (state) => {
      state.open = false;
    },
    toggleCart: (state) => {
      state.open = !state.open;
    },
  },
});

export const { addToCart, removeFromCart, openCart, closeCart, toggleCart } =
  cartSlice.actions;
export default cartSlice.reducer;

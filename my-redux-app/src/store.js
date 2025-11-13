import { configureStore } from "@reduxjs/toolkit";
import { cartReducer, wishReducer } from "./reducer.js";
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wish: wishReducer,
  },
});
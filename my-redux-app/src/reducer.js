import { createSlice } from "@reduxjs/toolkit";
const cartAction = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
  addToCart : (state,action)=>{
  state.push(action.payload);
   },
   deleteFromCart : (state,action)=>{
 return  state.filter((item)=> item.id !== action.payload);
   },
  },
});
const wishAction = createSlice({
  name: "wish",
  initialState: [],
  reducers: {
  addToWish : (state,action)=>{
  state.push(action.payload);
   },
   deleteFromWish : (state,action)=>{
 return  state.filter((w)=> w.id !== action.payload);
   },
  },
});


export const{addToCart,deleteFromCart}= cartAction.actions;
export const { addToWish, deleteFromWish } = wishAction.actions;
export const cartReducer = cartAction.reducer;
  export const wishReducer = wishAction.reducer;
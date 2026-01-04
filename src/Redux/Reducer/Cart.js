import { createSlice } from "@reduxjs/toolkit";

const Cart = createSlice({
  name: "productCart",
  initialState: {
    cartItems: []
  },
  reducers: {
    addTocart(state, action) {
      state.cartItems.push(action.payload);
    },
    // removeFromCart(state, action) {
    //   state.cartItems = state.cartItems.filter(
    //     (item) => item.id !== action.payload
    //   );
    // }

    removeFromCart:(state,action)=>{
      const itemIndex=action.payload
      state.cartItems=state.cartItems.filter((_ ,index) =>index!==itemIndex);
    }
  }

});

export const { addTocart, removeFromCart } = Cart.actions;
export default Cart.reducer;

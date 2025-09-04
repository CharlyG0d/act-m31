import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../state/cart.slice';
import productsReducer from "../state/products.slice"

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

export default store;
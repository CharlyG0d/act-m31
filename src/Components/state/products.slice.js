import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      return response.data.slice(0, 15);
    } catch (error) {
      return rejectWithValue('No se pudieron cargar los productos. Intenta nuevamente más tarde.');
    }
  }
);


const productsSlice = createSlice({
      name: 'products',
      initialState: {
      items: [],
      loading: false,
      error: null
},

reducers: {},
    extraReducers: (builder) => {
    builder
    .addCase(fetchProducts.pending, (state) => {
    state.loading = true;
    state.error = null;
})
    .addCase(fetchProducts.fulfilled, (state, action) => {
    state.items = action.payload;
    state.loading = false;
    })
    .addCase(fetchProducts.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload || 'Error desconocido';
});
}
});

export default productsSlice.reducer;
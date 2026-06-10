import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import API from '../api'; // your axios instance

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const response = await API.get('/products');
  return response.data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  }
});

export default productsSlice.reducer;

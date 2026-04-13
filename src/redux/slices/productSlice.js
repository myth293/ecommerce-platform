import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchProductsFromAPI,
  createProductAPI,
  updateProductAPI,
  deleteProductAPI,
} from '../../services/mockAPI';

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const products = await fetchProductsFromAPI();
      if (products.length > 0) {
        localStorage.setItem('products', JSON.stringify(products));
      }
      return products;
    } catch (error) {
      // Try to load from localStorage as fallback
      const saved = localStorage.getItem('products');
      if (saved) {
        return JSON.parse(saved);
      }
      return rejectWithValue(error.message);
    }
  }
);

export const addProductAsync = createAsyncThunk(
  'products/addProduct',
  async (product) => {
    return await createProductAPI(product);
  }
);

export const updateProductAsync = createAsyncThunk(
  'products/updateProduct',
  async ({ id, updates }) => {
    return await updateProductAPI(id, updates);
  }
);

export const deleteProductAsync = createAsyncThunk(
  'products/deleteProduct',
  async (id) => {
    await deleteProductAPI(id);
    return id;
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addProductAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(addProductAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        localStorage.setItem('products', JSON.stringify(state.items));
      })
      .addCase(addProductAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(updateProductAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProductAsync.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        localStorage.setItem('products', JSON.stringify(state.items));
      })
      .addCase(updateProductAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(deleteProductAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProductAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(p => p.id !== action.payload);
        localStorage.setItem('products', JSON.stringify(state.items));
      })
      .addCase(deleteProductAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productSlice.reducer;

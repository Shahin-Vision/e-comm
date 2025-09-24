import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch all products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    return res.json();
  }
);

// Async thunk to fetch a single product by ID
export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (productId, thunkAPI) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
      const data = await res.json();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to fetch product details");
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    allProducts: [],
    filteredProducts: [],
    category: "all",
    productDetail: null,
    loading: false,
    error: null,
  },
  reducers: {
    filterByCategory: (state, action) => {
      state.category = action.payload;
      state.filteredProducts =
        action.payload === "all"
          ? state.allProducts
          : state.allProducts.filter((p) => p.category === action.payload);
    },
  },
  extraReducers: (builder) => {
    // Fetch all products
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.allProducts = action.payload;
      state.filteredProducts = action.payload;
    });

    // Fetch product detail
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.productDetail = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.productDetail = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { filterByCategory } = productSlice.actions;
export default productSlice.reducer;

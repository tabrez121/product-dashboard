import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "./productsThunks";

const initialState = {
  items: [],
  status: "idle",
  error: null,
  search: "",
  category: "all",
  sort: "none",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload.toLowerCase();
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { setSearch, setCategory, setSort } =
  productsSlice.actions;

export default productsSlice.reducer;

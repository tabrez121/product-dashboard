import { createSelector } from "@reduxjs/toolkit";

export const selectProductsState = (state) => state.products;

export const selectFilteredProducts = createSelector(
  [selectProductsState],
  ({ items, search, category, sort }) => {
    let products = [...items];

    // 🔍 Search
    if (search) {
      products = products.filter((p) =>
        p.title.toLowerCase().includes(search)
      );
    }

    // 📂 Category
    if (category !== "all") {
      products = products.filter(
        (p) => p.category === category
      );
    }

    // 💰 Sort
    if (sort === "asc") {
      products.sort((a, b) => a.price - b.price);
    }
    if (sort === "desc") {
      products.sort((a, b) => b.price - a.price);
    }

    return products;
  }
);

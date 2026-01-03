import { useDispatch } from "react-redux";
import {
  setCategory,
  setSort,
} from "../features/products/productsSlice";

export default function FilterBar() {
  const dispatch = useDispatch();

  return (
    <div className="filter-bar">
      <select onChange={(e) => dispatch(setCategory(e.target.value))}>
        <option value="all">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
        <option value="men's clothing">Men</option>
        <option value="women's clothing">Women</option>
      </select>

      <select onChange={(e) => dispatch(setSort(e.target.value))}>
        <option value="none">Sort By</option>
        <option value="asc">Price ↑</option>
        <option value="desc">Price ↓</option>
      </select>
    </div>
  );
}

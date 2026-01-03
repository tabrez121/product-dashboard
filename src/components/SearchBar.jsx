import { useDispatch } from "react-redux";
import { setSearch } from "../features/products/productsSlice";
import useDebounce from "../hooks/useDebounce";
import { useState, useEffect } from "react";

export default function SearchBar() {
  const [value, setValue] = useState("");
  const debounced = useDebounce(value, 400);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearch(debounced));
  }, [debounced, dispatch]);

  return (
    <input
      className="search-bar"
      placeholder="Search products..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

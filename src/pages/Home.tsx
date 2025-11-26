// src/pages/Home.tsx

import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";

// Components
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";

export default function Home() {
  const ctx = useContext(ProductContext);

  if (!ctx) {
    return <h1>Không thể tải dữ liệu sản phẩm</h1>;
  }

  const { products } = ctx;

  // State xử lý search, filter và pagination
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 6;

  // FILTER + SEARCH
  const filtered = products
    .filter((p) => p.ten.toLowerCase().includes(keyword.toLowerCase()))
    .filter((p) => (category ? p.danhMuc === category : true))
    .filter((p) => (minPrice ? p.gia >= Number(minPrice) : true))
    .filter((p) => (maxPrice ? p.gia <= Number(maxPrice) : true));

  // PAGINATION
  const totalPages = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const showData = filtered.slice(start, start + perPage);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh Sách Sản Phẩm</h1>

      {/* Search */}
      <SearchBar setKeyword={setKeyword} />

      {/* Filter */}
      <Filter
        setCategory={setCategory}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />

      {/* Danh sách sản phẩm */}
      <ProductList products={showData} />

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}

import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";
import type { Product } from "../context/productReducer";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ctx = useContext(ProductContext);

  if (!ctx) return <h1>Lỗi Context</h1>;

  const { products, updateProduct } = ctx;

  // Tìm sản phẩm theo ID
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Không tìm thấy sản phẩm</h2>;
  }

  // Khi submit form
  const handleSubmit = (updated: Product) => {
    updateProduct(updated); // cập nhật sản phẩm
    navigate("/"); // quay về Home
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initialData={product} onSubmit={handleSubmit} />
    </div>
  );
}

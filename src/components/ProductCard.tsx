import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import type { Product } from "../context/productReducer";

export default function ProductCard({ product }: { product: Product }) {
  const ctx = useContext(ProductContext);
  const navigate = useNavigate();

  if (!ctx) return null;

  const { deleteProduct } = ctx;

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      deleteProduct(product.id);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
      }}
    >
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()}đ</p>
      <p>Số lượng: {product.soLuong}</p>

      <button onClick={() => navigate(`/products/${product.id}`)}>
        Xem chi tiết
      </button>
      <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
      <button onClick={handleDelete}>Xóa</button>
    </div>
  );
}

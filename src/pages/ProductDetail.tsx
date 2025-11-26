import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ctx = useContext(ProductContext);

  if (!ctx) return <h1>Lỗi context</h1>;

  const { products } = ctx;

  // Tìm sản phẩm theo ID
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Không tìm thấy sản phẩm</h2>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Chi tiết sản phẩm</h2>

      <p>
        <b>Tên sản phẩm:</b> {product.ten}
      </p>
      <p>
        <b>Danh mục:</b> {product.danhMuc}
      </p>
      <p>
        <b>Giá:</b> {product.gia.toLocaleString()}đ
      </p>
      <p>
        <b>Số lượng:</b> {product.soLuong}
      </p>
      <p>
        <b>Mô tả:</b> {product.moTa}
      </p>

      <br />

      <button onClick={() => navigate("/")}>Quay lại</button>
      <button onClick={() => navigate(`/edit/${product.id}`)}>
        Sửa sản phẩm
      </button>
    </div>
  );
}

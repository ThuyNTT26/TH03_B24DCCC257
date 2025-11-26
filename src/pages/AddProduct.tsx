import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";
import { useNavigate } from "react-router-dom";
import type { Product } from "../context/productReducer";

export default function AddProduct() {
  const ctx = useContext(ProductContext);
  const navigate = useNavigate();

  if (!ctx) return <h1>Lỗi context</h1>;

  const { products, addProduct } = ctx;

  // Tạo ID tự tăng
  const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;

  // Dữ liệu form mặc định
  const initialData: Product = {
    id: newId,
    ten: "",
    danhMuc: "",
    gia: 0,
    soLuong: 0,
    moTa: "",
  };

  const handleSubmit = (data: Product) => {
    addProduct(data);
    navigate("/"); // quay lại trang chủ
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Thêm Sản Phẩm Mới</h2>
      <ProductForm initialData={initialData} onSubmit={handleSubmit} />
    </div>
  );
}

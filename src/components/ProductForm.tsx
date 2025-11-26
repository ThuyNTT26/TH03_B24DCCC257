import { useState } from "react";
import type { Product } from "../context/productReducer";

interface Props {
  initialData: Product;
  onSubmit: (data: Product) => void;
}

export default function ProductForm({ initialData, onSubmit }: Props) {
  const [form, setForm] = useState<Product>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "gia" || name === "soLuong" ? Number(value) : value });
  };

  const validate = () => {
    if (form.ten.trim().length < 3) {
      alert("Tên sản phẩm phải có ít nhất 3 ký tự");
      return false;
    }
    if (form.gia <= 0) {
      alert("Giá phải là số dương");
      return false;
    }
    if (form.soLuong <= 0 || !Number.isInteger(form.soLuong)) {
      alert("Số lượng phải là số nguyên dương");
      return false;
    }
    if (!form.danhMuc) {
      alert("Vui lòng chọn danh mục");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, width: 400 }}>
      <input
        type="text"
        placeholder="Tên sản phẩm"
        name="ten"
        value={form.ten}
        onChange={handleChange}
      />

      <select name="danhMuc" value={form.danhMuc} onChange={handleChange}>
        <option value="">-- Chọn danh mục --</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <input
        type="number"
        placeholder="Giá"
        name="gia"
        value={form.gia}
        onChange={handleChange}
      />

      <input
        type="number"
        placeholder="Số lượng"
        name="soLuong"
        value={form.soLuong}
        onChange={handleChange}
      />

      <textarea
        placeholder="Mô tả"
        name="moTa"
        value={form.moTa}
        onChange={handleChange}
      />

      <button type="submit">Lưu</button>
    </form>
  );
}

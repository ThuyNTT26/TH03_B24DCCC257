export default function Filter({
  setCategory,
  setMinPrice,
  setMaxPrice,
}: {
  setCategory: (v: string) => void;
  setMinPrice: (v: string) => void;
  setMaxPrice: (v: string) => void;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">--Danh mục--</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <input
        type="number"
        placeholder="Giá min"
        onChange={(e) => setMinPrice(e.target.value)}
        style={{ marginLeft: 10 }}
      />

      <input
        type="number"
        placeholder="Giá max"
        onChange={(e) => setMaxPrice(e.target.value)}
        style={{ marginLeft: 10 }}
      />
    </div>
  );
}

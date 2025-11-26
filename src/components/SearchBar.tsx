export default function SearchBar({
  setKeyword,
}: {
  setKeyword: (value: string) => void;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <input
        placeholder="Tìm kiếm sản phẩm..."
        onChange={(e) => setKeyword(e.target.value)}
        style={{ padding: 8, width: "50%" }}
      />
    </div>
  );
}

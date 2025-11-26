import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        padding: "12px 20px",
        background: "#0077cc",
        color: "white",
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        alignItems: "center",
      }}
    >
      {/* Logo */}
      <h2 style={{ margin: 0 }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Quản Lý Sản Phẩm
        </Link>
      </h2>

      {/* Menu */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Trang chủ
        </Link>

        <Link to="/add" style={{ color: "white", textDecoration: "none" }}>
          Thêm sản phẩm
        </Link>
      </div>
    </nav>
  );
}

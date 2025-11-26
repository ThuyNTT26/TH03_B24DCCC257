import type { Product } from "../context/productReducer";
import ProductCard from "./ProductCard";

export default function ProductList({ products }: { products: Product[] }) {
  return (
    <div>
      {products.length === 0 && <p>Không tìm thấy sản phẩm nào</p>}

      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

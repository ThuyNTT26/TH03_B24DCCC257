// src/context/ProductContext.tsx

import { createContext, useReducer } from "react";
import { productReducer } from "./productReducer";
import type { Product } from "./productReducer";
import { initialProducts } from "../data/initialProducts";

// Định nghĩa kiểu dữ liệu cho Context
interface ProductContextType {
  products: Product[];
  addProduct: (p: Product) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: number) => void;
}

// Tạo Context (ban đầu có thể là null)
export const ProductContext = createContext<ProductContextType | null>(null);

// Provider bọc toàn bộ ứng dụng
export const ProductProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  const addProduct = (newProduct: Product) => {
    dispatch({ type: "ADD", payload: newProduct });
  };

  const updateProduct = (updatedProduct: Product) => {
    dispatch({ type: "UPDATE", payload: updatedProduct });
  };

  const deleteProduct = (id: number) => {
    dispatch({ type: "DELETE", payload: id });
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

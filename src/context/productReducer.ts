// src/context/productReducer.ts

export interface Product {
  id: number;
  ten: string;
  danhMuc: string;
  gia: number;
  soLuong: number;
  moTa: string;
}

export type Action =
  | { type: "ADD"; payload: Product }
  | { type: "UPDATE"; payload: Product }
  | { type: "DELETE"; payload: number };

export const productReducer = (state: Product[], action: Action): Product[] => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "UPDATE":
      return state.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );

    case "DELETE":
      return state.filter((item) => item.id !== action.payload);

    default:
      return state;
  }
};

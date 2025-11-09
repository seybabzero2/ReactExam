import React, { createContext, useContext, useReducer } from "react"; // [cite: 115]
import { productReducer, initialState } from "../reducer/productReducer"; // [cite: 116, 118]

const ProductContext = createContext(); // [cite: 117, 119]

export const ProductProvider = ({ children }) => { // [cite: 120]
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
export const useProducts = () => { // [cite: 123]
  return useContext(ProductContext);
};
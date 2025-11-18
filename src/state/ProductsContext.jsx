import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage.js";

const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(load("slx_products", []));

  // Зберігаємо кожну зміну у localStorage
  useEffect(() => {
    save("slx_products", products);
  }, [products]);

  // Додати товар
  const addProduct = (p) => {
    const updated = [...products, p];
    setProducts(updated);
    save("slx_products", updated);
  };

  // Видалити товар
  const deleteProduct = (id) => {
    const updated = products.filter((x) => x.id !== id);
    setProducts(updated);
    save("slx_products", updated);
  };

  // 🔥 ОНОВИТИ товар (фікс редагування)
  const updateProduct = (updatedProd) => {
    const updated = products.map((p) =>
      p.id === updatedProd.id ? { ...p, ...updatedProd } : p
    );
    setProducts(updated);
    save("slx_products", updated);
  };

  return (
    <ProductsContext.Provider
      value={{ products, addProduct, deleteProduct, updateProduct }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => useContext(ProductsContext);

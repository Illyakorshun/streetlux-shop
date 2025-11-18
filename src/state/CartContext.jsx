import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../utils/storage.js";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(load("slx_cart", []));

  useEffect(() => {
    save("slx_cart", cart);
  }, [cart]);

  const addToCart = (product, size, color) => {
    if (!product) return;
    const existing = cart.find(
      (item) => item.id === product.id && item.size === size && item.color === color
    );

    if (existing) {
      const updated = cart.map((item) =>
        item.id === product.id && item.size === size && item.color === color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updated);
    } else {
      const newItem = {
        id: product.id,
        title: product.title,
        price: product.discountPrice || product.price,
        size,
        color,
        image: product.image,
        quantity: 1,
      };
      setCart([...cart, newItem]);
    }
  };

  const removeFromCart = (id, size, color) => {
    const updated = cart.filter(
      (item) => !(item.id === id && item.size === size && item.color === color)
    );
    setCart(updated);
  };

  const clearCart = () => setCart([]);

  // 🧮 Кількість товарів
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

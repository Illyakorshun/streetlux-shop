// src/utils/storage.js

export const KEYS = {
  user: "slx_user",
  products: "slx_products",
};

// Безпечне збереження
export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("❌ Помилка збереження:", error);
  }
}

// Безпечне завантаження
export function load(key, fallback = null) {
  try {
    const data = localStorage.getItem(key);
    if (!data) return fallback;
    return JSON.parse(data);
  } catch (error) {
    console.error("⚠️ Помилка читання localStorage:", error);
    localStorage.removeItem(key); // видаляємо зіпсовані дані
    return fallback;
  }
}


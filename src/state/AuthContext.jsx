import { createContext, useContext, useState, useEffect } from "react";
import { load, save } from "../utils/storage.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(load("slx_user", null));

  // Зберігаємо користувача в localStorage
  useEffect(() => {
    save("slx_user", user);
  }, [user]);

  // 🔹 Реєстрація
  const register = (name, email, password) => {
    const users = load("slx_users", []);
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: "Такий користувач вже існує" };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email: email.toLowerCase().trim(),
      password: password.trim(),
      isAdmin: false,
    };
    const updated = [...users, newUser];
    save("slx_users", updated);
    setUser(newUser);
    return { success: true };
  };

  // 🔐 Вхід
  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    // ✅ Адмін логін
    if (cleanEmail === "korsillua@gmail.com" && cleanPass === "21072010") {
      const admin = {
        id: "admin",
        name: "Illya Admin",
        email: "korsillua@gmail.com",
        isAdmin: true,
      };
      setUser(admin);
      save("slx_user", admin);
      return { success: true };
    }

    // 👤 Звичайний користувач
    const users = load("slx_users", []);
    const found = users.find(
      (u) => u.email === cleanEmail && u.password === cleanPass
    );

    if (found) {
      setUser(found);
      save("slx_user", found);
      return { success: true };
    }

    return { success: false, message: "Невірна пошта або пароль" };
  };

  // 🚪 Вихід
  const logout = () => {
    setUser(null);
    save("slx_user", null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

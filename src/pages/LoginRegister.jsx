import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function LoginRegister() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      const res = login(form.email, form.password);
      if (res.success) {
        // 🔹 Якщо адмін — ведемо в адмінку
        if (form.email.trim().toLowerCase() === "korsillua@gmail.com") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        setError(res.message || "Помилка входу");
      }
    } else {
      const res = register(form.name, form.email, form.password);
      if (res.success) {
        navigate("/");
      } else {
        setError(res.message || "Помилка реєстрації");
      }
    }
  };

  // 🔑 Швидкий вхід як адмін
  const handleAdminLogin = () => {
    const res = login("korsillua@gmail.com", "21072010");
    if (res.success) navigate("/admin");
    else setError("Помилка входу як адмін");
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex justify-center items-center p-6">
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-md shadow-lg">
        <h1 className="text-3xl font-extrabold text-center mb-6">
          {isLogin ? "Вхід у акаунт" : "Реєстрація"}
        </h1>

        {error && (
          <div className="bg-red-900/70 text-red-200 p-2 rounded mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm mb-1">Ім’я</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ваше ім’я"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-sm focus:border-[#c5a356] outline-none"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-sm focus:border-[#c5a356] outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Пароль</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-sm focus:border-[#c5a356] outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#c5a356] text-black py-2 rounded-lg font-semibold hover:bg-[#d4b060] transition-all"
          >
            {isLogin ? "Увійти" : "Зареєструватися"}
          </button>
        </form>

        <p className="text-center text-zinc-400 text-sm mt-4">
          {isLogin ? "Немає акаунту?" : "Вже маєш акаунт?"}{" "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="text-[#c5a356] hover:underline"
          >
            {isLogin ? "Зареєструйся" : "Увійди"}
          </button>
        </p>

        <button
          onClick={handleAdminLogin}
          className="block mx-auto mt-4 text-sm text-[#c5a356] hover:underline"
        >
          🔑 Увійти як адмін
        </button>
      </div>
    </div>
  );
}

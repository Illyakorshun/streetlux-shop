import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { useAuth } from "../state/AuthContext.jsx";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const { totalCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?q=${encodeURIComponent(search.trim())}`);
      setSearch("");
    }
  };

  return (
    <header className="bg-[#0b0b0b] text-white py-4 border-b border-zinc-800 sticky top-0 z-50">
      <div className="container-page flex justify-between items-center flex-wrap gap-4">
        {/* --- ЛОГО --- */}
        <Link to="/" className="text-2xl font-extrabold tracking-wide">
          STREET<span className="text-[#c5a356]">LUX</span>
        </Link>

        {/* --- НАВІГАЦІЯ --- */}
        <nav className="hidden md:flex gap-6 text-sm font-semibold">
          <Link
            to="/"
            className={location.pathname === "/" ? "text-[#c5a356]" : "hover:text-[#c5a356]"}
          >
            Головна
          </Link>
          <Link
            to="/shop"
            className={location.pathname.startsWith("/shop") ? "text-[#c5a356]" : "hover:text-[#c5a356]"}
          >
            Магазин
          </Link>
          <Link to="/delivery" className="hover:text-[#c5a356]">Доставка</Link>
          <Link to="/contacts" className="hover:text-[#c5a356]">Контакти</Link>
          <Link to="/about" className="hover:text-[#c5a356]">Про нас</Link>
        </nav>

        {/* --- ПРАВО --- */}
        <div className="flex items-center gap-4">
          {/* --- Пошук --- */}
          <form onSubmit={handleSearch} className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Пошук..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-zinc-900 text-sm px-3 py-2 rounded-lg border border-zinc-700 focus:border-[#c5a356] focus:outline-none text-white w-44 md:w-60"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#c5a356]"
            >
              🔍
            </button>
          </form>

          {/* --- Кошик з лічильником --- */}
          <Link to="/cart" className="relative hover:text-[#c5a356] text-2xl">
            🛒
            {totalCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-[#c5a356] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </Link>

          {/* --- АВТОРИЗАЦІЯ --- */}
          {!user && (
            <Link
              to="/login"
              className="bg-[#c5a356] text-black px-4 py-1.5 rounded-lg font-semibold hover:bg-[#d3b46b] transition"
            >
              Увійти
            </Link>
          )}
          {user && (
            <div className="relative group">
              <button className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-700 hover:border-[#c5a356]">
                👤
                <span className="text-sm">{user.isAdmin ? "Адмін" : user.name || user.email}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 bg-zinc-900 border border-zinc-800 rounded-lg p-2 hidden group-hover:block w-48 shadow-lg">
                {user.isAdmin && (
                  <Link
                    to="/admin"
                    className="block px-3 py-2 text-sm hover:bg-zinc-800 rounded-md"
                  >
                    🛠️ Адмін панель
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="block text-left w-full px-3 py-2 text-sm hover:bg-zinc-800 rounded-md text-red-400"
                >
                  🚪 Вийти
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

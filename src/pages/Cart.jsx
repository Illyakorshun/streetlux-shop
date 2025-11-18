import { useCart } from "../state/CartContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import { UAH } from "../utils/format.js";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white py-10">
      <div className="container-page">
        <h1 className="text-4xl font-bold mb-8 text-center">
          🛒 Ваш кошик
        </h1>

        {cart.length === 0 ? (
          <div className="text-center mt-20">
            <p className="text-zinc-400 text-lg mb-6">
              Ваш кошик порожній 😔
            </p>
            <Link
              to="/shop"
              className="bg-[#c5a356] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#d3b46b] transition"
            >
              Перейти в магазин →
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[2fr_1fr] gap-10">
            {/* --- Товари --- */}
            <div className="space-y-6">
              {cart.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 bg-zinc-900 border border-zinc-800 rounded-xl p-4 shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-lg border border-zinc-700"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-sm text-zinc-400">{item.brand}</p>

                    <div className="flex gap-4 mt-2 text-sm text-zinc-300">
                      {item.size && <span>📏 {item.size}</span>}
                      {item.color && <span>🎨 {item.color}</span>}
                    </div>

                    <div className="mt-3 font-semibold text-[#c5a356]">
                      {UAH(item.price)} × {item.quantity}
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                    className="text-red-500 hover:text-red-400 text-xl"
                    title="Видалити"
                  >
                    ✖
                  </button>
                </div>
              ))}
            </div>

            {/* --- Підсумок --- */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-fit shadow-xl">
              <h2 className="text-2xl font-semibold mb-4">Підсумок</h2>
              <div className="flex justify-between text-lg mb-3">
                <span>Товарів:</span>
                <span>{cart.length}</span>
              </div>
              <div className="flex justify-between text-xl font-bold mb-6 text-[#c5a356]">
                <span>До оплати:</span>
                <span>{UAH(total)}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-[#c5a356] text-black py-3 rounded-lg font-semibold hover:bg-[#d3b46b] transition"
              >
                ✅ Оформити замовлення
              </button>

              <button
                onClick={clearCart}
                className="w-full mt-3 border border-zinc-700 py-3 rounded-lg text-zinc-300 hover:border-red-500 hover:text-red-400 transition"
              >
                🗑️ Очистити кошик
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

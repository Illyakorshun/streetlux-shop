import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { load, save } from "../utils/storage.js";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    middleName: "",
    phone: "",
    deliveryService: "Нова Пошта",
    city: "",
    branch: "",
    paymentMethod: "При отриманні",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.firstName || !form.lastName || !form.phone || !form.city || !form.branch) {
      Swal.fire({
        icon: "warning",
        title: "Заповніть усі обов’язкові поля!",
        background: "#0b0b0b",
        color: "#fff",
        confirmButtonColor: "#c5a356",
      });
      return;
    }

    setLoading(true);

    const orders = load("slx_orders", []);
    const newOrder = {
      id: crypto.randomUUID(),
      ...form,
      total,
      time: new Date().toLocaleString("uk-UA"),
      items: cart,
      status: "Очікує",
    };

    save("slx_orders", [newOrder, ...orders]);
    clearCart();

    // === Телеграм повідомлення ===
    const TELEGRAM_BOT_TOKEN = "8470726455:AAHF40CZhPElXUO9avP6QQFmYEzAcvUgf8A";
    const ADMIN_CHAT_ID = "5706187283";

    const message = `
🆕 *Нове замовлення StreetLUX!*

👤 Ім’я: ${form.firstName}
👤 Прізвище: ${form.lastName}
📞 Телефон: ${form.phone}

🚚 Доставка: ${form.deliveryService}
🏙️ Місто: ${form.city}
🏤 Відділення: ${form.branch}
💳 Оплата: ${form.paymentMethod}

🛍️ *Товари:*
${cart.map(p => `• ${p.title} (${p.color || "—"}, ${p.size || "—"}) — ${p.price} грн`).join("\n")}

💰 *Разом:* ${total} грн
🕓 *Час:* ${newOrder.time}
`;

    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: ADMIN_CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });
      console.log("✅ Telegram OK");
    } catch (err) {
      console.error("Telegram error:", err);
    }

    // === Email клієнту через EmailJS ===
    try {
      await emailjs.send(
        "service_mza9ige", // 👈 твій Service ID
        "template_umout8h", // 👈 твій Template ID
        {
          firstName: form.firstName,
          orderId: newOrder.id,
          deliveryService: form.deliveryService,
          city: form.city,
          branch: form.branch,
          paymentMethod: form.paymentMethod,
          items: cart
            .map(
              (p) => `${p.title} (${p.color || "-"}, ${p.size || "-"}) — ${p.price} грн`
            )
            .join("\n"),
          total,
          email: form.email,
          year: new Date().getFullYear(),
        },
        "QXz1ZuOpUnTWX9RRS" // 👈 встав свій Public Key із EmailJS
      );
      console.log("✅ Email OK");
    } catch (err) {
      console.error("EmailJS error:", err);
    }

    setLoading(false);

    // === Гарне повідомлення SweetAlert ===
    Swal.fire({
      title: "✅ Замовлення оформлено!",
      html: `
        <div style="text-align:left; font-size:15px; color:#ddd;">
          <p>Дякуємо, <b>${form.firstName}</b>!</p>
          <p>Ваше замовлення <b>№${newOrder.id}</b> прийнято в обробку.</p>
          <p>Сума: <b style="color:#c5a356;">${total} грн</b></p>
          <p>Ми надіслали підтвердження на вашу пошту.</p>
        </div>
      `,
      imageUrl: "/assets/check.png",
      imageWidth: 80,
      imageHeight: 80,
      background: "#0b0b0b",
      color: "#fff",
      confirmButtonColor: "#c5a356",
      confirmButtonText: "Повернутись на головну",
    }).then(() => navigate("/"));
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">🛒 Кошик порожній</h2>
          <button
            onClick={() => navigate("/shop")}
            className="bg-[#c5a356] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#d3b46b] transition"
          >
            Перейти в магазин
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white py-10">
      <div className="container-page grid md:grid-cols-2 gap-10">
        {/* --- ФОРМА --- */}
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-xl"
        >
          <h1 className="text-3xl font-bold mb-8 text-[#c5a356]">
            🧾 Оформлення замовлення
          </h1>

          <div className="space-y-5">
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="input w-full"
              placeholder="Ім’я"
            />
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="input w-full"
              placeholder="Прізвище"
            />
            <input
              name="middleName"
              value={form.middleName}
              onChange={handleChange}
              className="input w-full"
              placeholder="По батькові (необов’язково)"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="input w-full"
              placeholder="+380..."
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="input w-full"
              placeholder="Email"
            />

            <select
              name="deliveryService"
              value={form.deliveryService}
              onChange={handleChange}
              className="input w-full"
            >
              <option value="Нова Пошта">Нова Пошта</option>
              <option value="Укрпошта">Укрпошта</option>
            </select>

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="input w-full"
              placeholder="Місто"
            />
            <input
              name="branch"
              value={form.branch}
              onChange={handleChange}
              className="input w-full"
              placeholder="Відділення / адреса"
            />

            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              className="input w-full"
            >
              <option value="При отриманні">При отриманні</option>
              <option value="На карту">На карту</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full bg-[#c5a356] text-black py-3 rounded-xl font-semibold hover:bg-[#d6b66a] transition disabled:opacity-50"
          >
            {loading ? "Обробка..." : "✅ Підтвердити замовлення"}
          </button>
        </form>

        {/* --- ТОВАРИ --- */}
        <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-[#c5a356]">🛍️ Ваше замовлення</h2>
          {cart.map((p) => (
            <div key={p.id} className="flex justify-between items-center bg-zinc-800/50 p-3 mb-2 rounded-lg">
              <div className="flex items-center gap-3">
                <img src={p.image} alt={p.title} className="w-16 h-16 object-cover rounded-md" />
                <div>
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-zinc-400">{p.color || "-"} | {p.size || "-"}</div>
                </div>
              </div>
              <div className="font-bold text-[#c5a356]">{p.price} ₴</div>
            </div>
          ))}
          <div className="border-t border-zinc-800 mt-6 pt-4 flex justify-between">
            <div className="text-lg font-semibold text-zinc-400">Разом:</div>
            <div className="text-2xl font-bold text-[#c5a356]">{total} ₴</div>
          </div>
        </div>
      </div>
    </div>
  );
}

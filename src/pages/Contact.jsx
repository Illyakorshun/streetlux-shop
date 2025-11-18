import { useState } from "react";
import { motion } from "framer-motion";
import { save, load } from "../utils/storage.js";

export default function Contacts() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    tg: "",
    insta: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msgs = load("slx_messages", []);
    msgs.push({ ...form, time: new Date().toLocaleString() });
    save("slx_messages", msgs);
    setSent(true);
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen py-20 text-white">
      <motion.h1
        className="text-center text-5xl font-extrabold mb-12 tracking-widest"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Контакти <span className="text-[#c5a356]">STREETLUX</span>
      </motion.h1>

      <div className="container-page grid md:grid-cols-2 gap-10 items-start">
        {/* ФОРМА */}
        <motion.form
          onSubmit={handleSubmit}
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl backdrop-blur-md space-y-5"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {sent ? (
            <div className="text-center text-[#c5a356] text-xl font-semibold">
              ✅ Повідомлення надіслано! Ми зв’яжемось із тобою найближчим часом.
            </div>
          ) : (
            <>
              <p className="text-zinc-400 text-sm mb-4">
                Заповни форму, і ми зв’яжемось із тобою:
              </p>
              <input
                className="input"
                placeholder="Ім’я"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                className="input"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <input
                className="input"
                placeholder="Telegram"
                value={form.tg}
                onChange={(e) => setForm({ ...form, tg: e.target.value })}
              />
              <input
                className="input"
                placeholder="Instagram"
                value={form.insta}
                onChange={(e) => setForm({ ...form, insta: e.target.value })}
              />
              <textarea
                className="input h-32"
                placeholder="Повідомлення"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button className="btn-primary w-full mt-4">
                Надіслати повідомлення
              </button>
            </>
          )}
        </motion.form>

        {/* ІНФО */}
        <motion.div
          className="space-y-6 text-zinc-300"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl font-bold mb-4">Як із нами зв’язатись:</h2>
          <div>
            <p className="text-[#c5a356] font-semibold">📍 Адреса</p>
            <p>м. Вінниця, вул. Endurisko , 1</p>
          </div>
          <div>
            <p className="text-[#c5a356] font-semibold">📞 Телефон</p>
            <p>+380 98 100 49 78</p>
          </div>
          <div>
            <p className="text-[#c5a356] font-semibold">📧 Email</p>
            <p>korsillua@gmail.com</p>
          </div>
          <div>
            <p className="text-[#c5a356] font-semibold">🌐 Соціальні мережі</p>
            <div className="flex gap-4 mt-2">
              <a href="https://instagram.com/endurisko" className="hover:text-white">
                Instagram
              </a>
              <a href="https://t.me/endurisko" className="hover:text-white">
                Telegram
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

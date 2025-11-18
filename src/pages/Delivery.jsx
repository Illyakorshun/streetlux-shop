import { motion } from "framer-motion";

export default function Delivery() {
  return (
    <div className="bg-[#0b0b0b] min-h-screen py-20 text-white">
      <motion.h1
        className="text-center text-5xl font-extrabold mb-12 tracking-widest"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Доставка <span className="text-[#c5a356]">та Оплата</span>
      </motion.h1>

      <div className="container-page max-w-4xl space-y-10 text-lg leading-relaxed text-zinc-300">
        <motion.div
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold text-[#c5a356] mb-3">🚚 Доставка</h2>
          <p>
            Ми здійснюємо доставку по всій Україні через:
            <br />
            <span className="text-white font-semibold">• Нова Пошта</span> — 1–3 дні
            <br />
            <span className="text-white font-semibold">• Укрпошта</span> — 3–5 днів
            <br />
            <span className="text-white font-semibold">• Самовивіз</span> У Вінниці — безкоштовно
          </p>
        </motion.div>

        <motion.div
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-[#c5a356] mb-3">💳 Оплата</h2>
          <p>
            Ми приймаємо оплату:
            <br />
            • Карткою онлайн (Visa / Mastercard)
            <br />
            • Apple Pay / Google Pay
            <br />
            • Готівкою при отриманні
          </p>
        </motion.div>

        <motion.div
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-[#c5a356] mb-3">🔁 Повернення товару</h2>
          <p>
            Повернення можливе протягом 14 днів за умови збереження товарного вигляду та бірок.
            Ми покриваємо вартість пересилки при нашій помилці.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

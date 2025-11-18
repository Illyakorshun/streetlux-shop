import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-[#0b0b0b] min-h-screen py-20 text-white">
      <motion.h1
        className="text-center text-5xl font-extrabold mb-12 tracking-widest"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Про <span className="text-[#c5a356]">STREETLUX</span>
      </motion.h1>

      <div className="container-page max-w-4xl space-y-10 text-zinc-300 leading-relaxed">
        <motion.div
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold text-[#c5a356] mb-3">
            🖤 Стиль, що говорить за тебе
          </h2>
          <p>
            STREETLUX — це український бренд вуличного стилю, який поєднує streetwear і
            luxury. Ми надихаємось естетикою Stone Island, Gucci, Stussy, CP Company і
            створюємо місце, де кожен може знайти свій образ — від класичних худі до
            ексклюзивних курток.
          </p>
        </motion.div>

        <motion.div
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-[#c5a356] mb-3">
            💡 Місія STREETLUX
          </h2>
          <p>
            Ми прагнемо створити платформу, яка підтримує українську культуру стилю
            та показує, що streetwear може бути елегантним. Кожна річ — це баланс між
            зручністю та преміальною естетикою.
          </p>
        </motion.div>

        <motion.div
          className="card p-8 bg-[#121212]/80 border border-zinc-800 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-[#c5a356] mb-3">🤝 Наші цінності</h2>
          <ul className="list-disc list-inside">
            <li>Якість понад усе</li>
            <li>Етичне виробництво</li>
            <li>Повага до культури streetwear</li>
            <li>Прозора комунікація з клієнтами</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import homeImage from "../assets/home.png";
import { load } from "../utils/storage.js";
import { UAH } from "../utils/format.js";

export default function Home() {
  // Завантажуємо збережені дані з localStorage
  const brands = load("slx_brands", []);
  const arrivals = load("slx_arrivals", []);

  return (
    <div className="bg-[#0b0b0b] text-white min-h-screen overflow-hidden">
      {/* HERO */}
      <section className="relative h-[95vh] flex items-center justify-center">
        <img
          src={homeImage}
          alt="Streetwear Hero"
          className="absolute inset-0 w-full h-full object-cover brightness-[40%] scale-105 animate-slow-zoom"
        />
        <div className="relative z-10 text-center">
          <motion.h1
            className="text-6xl md:text-7xl font-extrabold tracking-widest mb-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            STREET<span className="text-[#c5a356]">LUX</span>
          </motion.h1>

          <motion.p
            className="text-zinc-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Вуличний стиль з елітним характером. Нові колекції від Stone Island, Gucci, Stussy та CP Company...
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Link
              to="/shop"
              className="bg-[#c5a356] hover:bg-[#b38d3b] text-black px-8 py-3 rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-[#c5a356]/30"
            >
              Перейти в магазин →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* POPULAR BRANDS */}
      <section className="container-page py-24">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Популярні бренди
        </motion.h2>

        {brands.length === 0 ? (
          <p className="text-center text-zinc-500">
            ⚠️ Поки немає брендів. Додай їх у панелі адміністратора.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.id}
                className="relative group overflow-hidden rounded-2xl border border-zinc-800 hover:border-[#c5a356] transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-5">
                  <p className="text-xl font-semibold tracking-wide">{brand.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* NEW ARRIVALS */}
      <section className="bg-[#111111] py-24 border-t border-zinc-800">
        <motion.h2
          className="text-4xl font-bold text-center mb-14 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Нові надходження
        </motion.h2>

        {arrivals.length === 0 ? (
          <p className="text-center text-zinc-500">
            ⚠️ Поки що немає нових надходжень. Додай їх у панелі адміністратора.
          </p>
        ) : (
          <div className="container-page grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {arrivals.map((a, i) => (
              <motion.div
                key={a.id}
                className="group bg-[#181818] rounded-2xl overflow-hidden border border-zinc-700 hover:border-[#c5a356] transition-all"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5 text-center">
                  <p className="text-zinc-400 text-sm">{a.brand}</p>
                  <p className="font-semibold mt-1">{a.title}</p>
                  <p className="text-[#c5a356] font-bold mt-2">{UAH(a.price)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="btn-primary text-lg hover:scale-105 inline-block transition-transform"
          >
            Переглянути всі →
          </Link>
        </div>
      </section>
    </div>
  );
}

import { useMemo } from "react";
import { useProducts } from "../state/ProductsContext.jsx";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";

const uniq = (arr) => Array.from(new Set(arr));

export default function Shop() {
  const { products } = useProducts();
  const [params, setParams] = useSearchParams();

  const q = (params.get("q") || "").toLowerCase();
  const cat = params.get("cat") || "all";
  const brand = params.get("brand") || "all";
  const sort = params.get("sort") || "new";

  const cats = [
    "Куртки",
    "Кофти",
    "Жилетки",
    "Футболки",
    "Штани",
    "Шапки",
    "Кепки",
    "Кросівки",
    "Носки",
    "Нижня білизна",
  ];

  const brands = useMemo(() => uniq(products.map((p) => p.brand)), [products]);

  const filtered = useMemo(() => {
    let list = products;
    if (q)
      list = list.filter((p) =>
        [p.title, p.brand, p.category].some((v) =>
          v?.toLowerCase().includes(q)
        )
      );
    if (cat) list = list.filter((p) => p.category === cat);
    if (brand !== "all") list = list.filter((p) => p.brand === brand);
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, q, cat, brand, sort]);

  const set = (k, v) => {
    const n = new URLSearchParams(params);
    if (v === "all" || v === "") n.delete(k);
    else n.set(k, v);
    setParams(n, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white py-10">
      <h1 className="text-center text-4xl md:text-5xl font-extrabold mb-10">
        STREET<span className="text-[#c5a356]">LUX</span> STORE
      </h1>

      {/* Категорії */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => set("cat", c)}
            className={`px-4 py-2 md:px-6 md:py-2 rounded-full font-medium transition border ${
              cat === c
                ? "bg-[#c5a356] text-black border-[#c5a356] shadow-lg"
                : "border-zinc-700 hover:bg-zinc-800 hover:border-[#c5a356] hover:text-[#c5a356]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="container-page grid md:grid-cols-[280px_1fr] gap-10">
        {/* --- Фільтри --- */}
        <aside className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 h-fit shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-[#c5a356]">Фільтри</h2>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-1 text-zinc-300">
                Бренд
              </label>
              <select
                className="input w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2"
                value={brand}
                onChange={(e) => set("brand", e.target.value)}
              >
                <option value="all">Усі</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1 text-zinc-300">
                Сортування
              </label>
              <select
                className="input w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2"
                value={sort}
                onChange={(e) => set("sort", e.target.value)}
              >
                <option value="new">Нові</option>
                <option value="price_asc">Ціна ↑</option>
                <option value="price_desc">Ціна ↓</option>
              </select>
            </div>
          </div>
        </aside>

        {/* --- Товари --- */}
        <section>
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filtered.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="text-center text-zinc-500 text-lg mt-10">
              Нічого не знайдено.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

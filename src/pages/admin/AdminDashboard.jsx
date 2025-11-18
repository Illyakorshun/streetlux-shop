import { useEffect, useMemo, useState } from "react";
import { useProducts } from "../../state/ProductsContext.jsx";
import { load, save } from "../../utils/storage.js";
import { UAH } from "../../utils/format.js";

/**
 * AdminDashboard
 * - Товари: додавання, редагування (модалка), видалення
 * - Замовлення: повний перегляд, статуси, видалення
 * - Бренди: додавання/видалення
 * - Нові надходження: додавання/видалення
 * - Повідомлення: список/видалення
 *
 * Дані для brands / arrivals / orders / messages беруться з localStorage
 * через ключі: slx_brands, slx_arrivals, slx_orders, slx_messages
 *
 * Важливо:
 * - Кольори товару: [{ name, images: [url, url2...] }]
 *   Під час введення у формах — images вводяться "через кому"
 */

export default function AdminDashboard() {
  const { products, addProduct, deleteProduct, updateProduct } = useProducts();

  // -------------------- STATE TABS --------------------
  const [activeTab, setActiveTab] = useState("products");

  // -------------------- STORAGE STATE --------------------
  const [orders, setOrders] = useState(load("slx_orders", []));
  const [brands, setBrands] = useState(load("slx_brands", []));
  const [arrivals, setArrivals] = useState(load("slx_arrivals", []));
  const [messages, setMessages] = useState(load("slx_messages", []));

  // -------------------- CONSTANTS --------------------
  const categories = [
    "Куртки",
    "Кофти",
    "Футболки",
    "Штани / Шорти",
    "Кросівки",
    "Кепки",
    "Шапки",
    "Жилетки",
    "Нижня білизна",
    "Носки",
  ];

  // Тип → дефолтні розміри
  const defaultSizesByType = {
    "Кросівки": ["38", "39", "40", "41", "42", "43", "44", "45"],
    "Штани / Шорти": ["XS", "S", "M", "L", "XL", "XXL"],
    "Кофти": ["S", "M", "L", "XL", "XXL"],
    "Футболки": ["S", "M", "L", "XL", "XXL"],
    "Кепки": ["One Size"],
    "Шапки": ["One Size"],
    "Жилетки": ["S", "M", "L", "XL", "XXL"],
    "Куртки": ["S", "M", "L", "XL", "XXL"],
    "Нижня білизна": ["S", "M", "L", "XL", "XXL"],
    "Носки": ["One Size"],
  };

  // Повний список розмірів (для чекбоксів у редагуванні)
  const allSizes = useMemo(() => {
    const uniq = new Set(
      Object.values(defaultSizesByType).flat().concat([
        "XS",
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL",
        "One Size",
        "38",
        "39",
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
      ])
    );
    return Array.from(uniq);
  }, []);

  // -------------------- NEW PRODUCT --------------------
  const [newProd, setNewProd] = useState({
    title: "",
    brand: "",
    category: "",
    price: "",
    discountPrice: "",
    image: "",
    type: "",
    sizes: [],
    colors: [], // { name: string, images: "url1, url2" } -> збережемо як [{name, images:[]}]
    desc: "",
    stock: 10,
  });

  const [newColor, setNewColor] = useState({ name: "", images: "" });

  // -------------------- EDIT PRODUCT MODAL --------------------
  const [editProd, setEditProd] = useState(null); // повний об'єкт
  const [editColor, setEditColor] = useState({ name: "", images: "" }); // temp для додавання кольору у модалці

  // -------------------- EFFECTS: SYNC LOCAL CHANGES --------------------
  useEffect(() => save("slx_orders", orders), [orders]);
  useEffect(() => save("slx_brands", brands), [brands]);
  useEffect(() => save("slx_arrivals", arrivals), [arrivals]);
  useEffect(() => save("slx_messages", messages), [messages]);

  // -------------------- UTILS --------------------
  const notify = (text) => {
    // стильний тост без залежностей
    const id = "toast-" + crypto.randomUUID();
    const node = document.createElement("div");
    node.id = id;
    node.innerHTML = `
      <div style="
        position: fixed; right: 16px; bottom: 16px; z-index: 9999;
        background: #111; color: #fff; border:1px solid #3f3f46;
        padding: 10px 14px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.35);
        font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial; 
      ">
        <span style="color:#c5a356; margin-right:8px">★</span>${text}
      </div>`;
    document.body.appendChild(node);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.remove();
    }, 1300);
  };

  // ===========================================================
  //                         PRODUCTS
  // ===========================================================

  // Автопідбір розмірів по типу
  const handleTypeChange = (val) => {
    const sizes = defaultSizesByType[val] || [];
    setNewProd((p) => ({ ...p, type: val, sizes }));
  };

  const addColorToNew = () => {
    if (!newColor.name.trim() || !newColor.images.trim()) {
      notify("Вкажи назву кольору та фото (через кому)");
      return;
    }
    setNewProd((prev) => ({
      ...prev,
      colors: [...prev.colors, { ...newColor }],
    }));
    setNewColor({ name: "", images: "" });
  };

  const removeNewColor = (name) => {
    setNewProd((prev) => ({
      ...prev,
      colors: prev.colors.filter((c) => c.name !== name),
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProd.title || !newProd.category || !newProd.price || !newProd.image) {
      notify("Заповни мінімум: назва, категорія, ціна, фото");
      return;
    }
    const colors = newProd.colors.map((c) => ({
      name: c.name.trim(),
      images: c.images
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    }));

    const payload = {
      id: crypto.randomUUID(),
      title: newProd.title.trim(),
      brand: newProd.brand.trim(),
      category: newProd.category,
      price: parseFloat(newProd.price),
      discountPrice: newProd.discountPrice ? parseFloat(newProd.discountPrice) : null,
      image: newProd.image.trim(),
      type: newProd.type,
      sizes: Array.isArray(newProd.sizes) ? newProd.sizes : [],
      colors,
      desc: newProd.desc?.trim() || "",
      stock: Number.isFinite(newProd.stock) ? newProd.stock : 10,
    };

    addProduct(payload);
    setNewProd({
      title: "",
      brand: "",
      category: "",
      price: "",
      discountPrice: "",
      image: "",
      type: "",
      sizes: [],
      colors: [],
      desc: "",
      stock: 10,
    });
    notify("Товар додано");
  };

  // ----------- EDIT PRODUCT -----------
  const openEdit = (p) => {
    // приводимо структуру
    setEditProd({
      ...p,
      price: String(p.price ?? ""),
      discountPrice: p.discountPrice ? String(p.discountPrice) : "",
      sizes: Array.isArray(p.sizes) ? [...p.sizes] : [],
      colors: Array.isArray(p.colors)
        ? p.colors.map((c) => ({
            name: c.name,
            images: Array.isArray(c.images) ? [...c.images] : String(c.images || "")
          }))
        : [],
    });
    setEditColor({ name: "", images: "" });
  };

  const closeEdit = () => setEditProd(null);

  const saveEdit = () => {
    if (!editProd) return;
    if (!editProd.title || !editProd.category || !editProd.price || !editProd.image) {
      notify("Заповни мінімум: назва, категорія, ціна, фото");
      return;
    }
    const normalizedColors = editProd.colors.map((c) => ({
      name: c.name.trim(),
      images: Array.isArray(c.images)
        ? c.images
        : c.images
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean),
    }));

    const payload = {
      ...editProd,
      price: parseFloat(editProd.price),
      discountPrice: editProd.discountPrice ? parseFloat(editProd.discountPrice) : null,
      colors: normalizedColors,
      stock: Number.isFinite(editProd.stock) ? editProd.stock : 10,
    };

    updateProduct(payload);
    setEditProd(null);
    notify("Збережено");
  };

  const addEditColor = () => {
    if (!editColor.name.trim() || !editColor.images.trim()) {
      notify("Вкажи назву/фото кольору");
      return;
    }
    setEditProd((prev) => ({
      ...prev,
      colors: [
        ...prev.colors,
        { name: editColor.name.trim(), images: editColor.images.trim() },
      ],
    }));
    setEditColor({ name: "", images: "" });
  };

  const removeEditColor = (name) => {
    setEditProd((prev) => ({
      ...prev,
      colors: prev.colors.filter((c) => c.name !== name),
    }));
  };

  const toggleEditSize = (size) => {
    setEditProd((prev) => {
      const has = prev.sizes.includes(size);
      return { ...prev, sizes: has ? prev.sizes.filter((s) => s !== size) : [...prev.sizes, size] };
    });
  };

  // ===========================================================
  //                          ORDERS
  // ===========================================================
  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    notify("Замовлення видалено");
  };

  // ===========================================================
  //                          BRANDS
  // ===========================================================
  const [newBrand, setNewBrand] = useState({ name: "", image: "" });

  const addBrand = (e) => {
    e.preventDefault();
    if (!newBrand.name || !newBrand.image) {
      notify("Вкажи назву й URL зображення");
      return;
    }
    const updated = [{ id: crypto.randomUUID(), ...newBrand }, ...brands];
    setBrands(updated);
    setNewBrand({ name: "", image: "" });
    notify("Бренд додано");
  };

  const deleteBrand = (id) => {
    setBrands((prev) => prev.filter((b) => b.id !== id));
    notify("Бренд видалено");
  };

  // ===========================================================
  //                          ARRIVALS
  // ===========================================================
  const [newArrival, setNewArrival] = useState({
    title: "",
    brand: "",
    price: "",
    image: "",
  });

  const addArrival = (e) => {
    e.preventDefault();
    if (!newArrival.title || !newArrival.image) {
      notify("Вкажи назву і фото");
      return;
    }
    const updated = [
      { id: crypto.randomUUID(), ...newArrival, price: Number(newArrival.price || 0) },
      ...arrivals,
    ];
    setArrivals(updated);
    setNewArrival({ title: "", brand: "", price: "", image: "" });
    notify("Надходження додано");
  };

  const deleteArrival = (id) => {
    setArrivals((prev) => prev.filter((a) => a.id !== id));
    notify("Надходження видалено");
  };

  // ===========================================================
  //                         MESSAGES
  // ===========================================================
  const deleteMsg = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    notify("Повідомлення видалено");
  };

  // ===========================================================
  //                             UI
  // ===========================================================
  return (
    <div className="container-page py-10 text-white">
      <h1 className="text-3xl font-extrabold mb-8 text-center">
        👑 Street<span className="text-[#c5a356]">LUX</span> • Адмін панель
      </h1>

      {/* Tabs */}
      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {[
          ["products", "📦 Товари"],
          ["orders", "🧾 Замовлення"],
          ["brands", "🏷️ Бренди"],
          ["arrivals", "🆕 Нові надходження"],
          ["messages", "💬 Повідомлення"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-4 py-2 rounded-lg font-semibold border transition ${
              activeTab === key
                ? "bg-[#c5a356] text-black border-[#c5a356]"
                : "border-zinc-700 hover:border-[#c5a356]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ========================= PRODUCTS ========================= */}
      {activeTab === "products" && (
        <>
          {/* Add product form */}
          <form
            onSubmit={handleAddProduct}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 grid md:grid-cols-2 gap-4 mb-10"
          >
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Назва товару"
              value={newProd.title}
              onChange={(e) => setNewProd({ ...newProd, title: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Бренд"
              value={newProd.brand}
              onChange={(e) => setNewProd({ ...newProd, brand: e.target.value })}
            />
            <select
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              value={newProd.category}
              onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
            >
              <option value="">Оберіть категорію</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Ціна ₴"
              value={newProd.price}
              onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Акційна ціна (необов'язково)"
              value={newProd.discountPrice}
              onChange={(e) => setNewProd({ ...newProd, discountPrice: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="URL головного фото"
              value={newProd.image}
              onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
            />

            {/* Тип + авто-розміри */}
            <div>
              <label className="block text-sm mb-1 text-zinc-400">Тип товару</label>
              <select
                className="bg-zinc-800 border border-zinc-700 p-2 rounded-md w-full"
                value={newProd.type}
                onChange={(e) => handleTypeChange(e.target.value)}
              >
                <option value="">Виберіть тип</option>
                {Object.keys(defaultSizesByType).map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {newProd.sizes.length > 0 && (
                <div className="text-xs text-zinc-500 mt-1">
                  Розміри: {newProd.sizes.join(", ")}
                </div>
              )}
            </div>

            {/* Опис + кількість */}
            <textarea
              placeholder="Опис (необов'язково)"
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md md:col-span-2 min-h-[80px]"
              value={newProd.desc}
              onChange={(e) => setNewProd({ ...newProd, desc: e.target.value })}
            />
            <input
              type="number"
              min="0"
              placeholder="Кількість на складі"
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md w-full"
              value={newProd.stock}
              onChange={(e) => setNewProd({ ...newProd, stock: parseInt(e.target.value || 0, 10) })}
            />

            {/* Кольори */}
            <div className="md:col-span-2 bg-zinc-800 p-4 rounded-lg border border-zinc-700">
              <h3 className="font-semibold mb-2 text-[#c5a356]">Кольори (фото через кому)</h3>
              <div className="flex flex-wrap gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Назва кольору"
                  className="bg-zinc-900 border border-zinc-700 p-2 rounded-md"
                  value={newColor.name}
                  onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="https://img1.jpg, https://img2.jpg"
                  className="bg-zinc-900 border border-zinc-700 p-2 rounded-md w-[380px] max-w-full"
                  value={newColor.images}
                  onChange={(e) => setNewColor({ ...newColor, images: e.target.value })}
                />
                <button
                  type="button"
                  onClick={addColorToNew}
                  className="bg-[#c5a356] text-black px-3 rounded-md"
                >
                  ➕ Додати
                </button>
              </div>

              {newProd.colors.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {newProd.colors.map((c) => (
                    <div
                      key={c.name}
                      className="bg-zinc-900 p-2 rounded-lg flex items-center gap-2 border border-zinc-700"
                    >
                      <span className="font-medium">{c.name}</span>
                      <span className="text-xs text-zinc-400">
                        ({c.images.split(",").filter(Boolean).length} фото)
                      </span>
                      <button
                        type="button"
                        onClick={() => removeNewColor(c.name)}
                        className="text-red-400 ml-2"
                      >
                        ✖
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="md:col-span-2 bg-[#c5a356] hover:bg-[#d6b66a] text-black font-semibold rounded-lg py-2">
              ➕ Додати товар
            </button>
          </form>

          {/* Products list */}
          {products.length === 0 ? (
            <p className="text-zinc-500">Немає товарів</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 hover:border-[#c5a356] transition"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="rounded-lg mb-3 h-40 w-full object-cover"
                  />
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-zinc-400">{p.brand}</div>
                  <div className="font-bold text-[#c5a356] mt-1">
                    {p.discountPrice ? (
                      <>
                        <span className="line-through text-zinc-500 mr-2">{UAH(p.price)}</span>
                        <span>{UAH(p.discountPrice)}</span>
                      </>
                    ) : (
                      UAH(p.price)
                    )}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => openEdit(p)}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-500 py-1 rounded-md text-black font-semibold"
                    >
                      ✏️ Редагувати
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 py-1 rounded-md"
                    >
                      🗑 Видалити
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Edit modal */}
          {editProd && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 w-[95%] max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-2xl font-bold text-[#c5a356]">✏️ Редагування товару</h2>
                  <button onClick={closeEdit} className="text-zinc-400 hover:text-white">✖</button>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  <input
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="Назва"
                    value={editProd.title}
                    onChange={(e) => setEditProd({ ...editProd, title: e.target.value })}
                  />
                  <input
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="Бренд"
                    value={editProd.brand || ""}
                    onChange={(e) => setEditProd({ ...editProd, brand: e.target.value })}
                  />

                  <select
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    value={editProd.category || ""}
                    onChange={(e) => setEditProd({ ...editProd, category: e.target.value })}
                  >
                    <option value="">Оберіть категорію</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>

                  <input
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="Тип (для розмірів)"
                    value={editProd.type || ""}
                    onChange={(e) => setEditProd({ ...editProd, type: e.target.value })}
                  />

                  <input
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="Ціна"
                    value={editProd.price}
                    onChange={(e) => setEditProd({ ...editProd, price: e.target.value })}
                  />
                  <input
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="Акційна ціна"
                    value={editProd.discountPrice || ""}
                    onChange={(e) => setEditProd({ ...editProd, discountPrice: e.target.value })}
                  />
                  <input
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="URL головного фото"
                    value={editProd.image || ""}
                    onChange={(e) => setEditProd({ ...editProd, image: e.target.value })}
                  />
                  <input
                    type="number"
                    min="0"
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
                    placeholder="Кількість на складі"
                    value={editProd.stock ?? 0}
                    onChange={(e) =>
                      setEditProd({ ...editProd, stock: parseInt(e.target.value || 0, 10) })
                    }
                  />

                  <textarea
                    placeholder="Опис"
                    className="bg-zinc-800 border border-zinc-700 p-2 rounded-md md:col-span-2 min-h-[80px]"
                    value={editProd.desc || ""}
                    onChange={(e) => setEditProd({ ...editProd, desc: e.target.value })}
                  />
                </div>

                {/* Sizes */}
                <div className="mt-4">
                  <h3 className="font-semibold mb-2 text-[#c5a356]">Розміри</h3>
                  <div className="flex flex-wrap gap-3">
                    {allSizes.map((s) => {
                      const checked = editProd.sizes?.includes(s);
                      return (
                        <label key={s} className="flex items-center gap-2 text-sm bg-zinc-800 px-3 py-1 rounded-md border border-zinc-700">
                          <input
                            type="checkbox"
                            checked={!!checked}
                            onChange={() => toggleEditSize(s)}
                          />
                          {s}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Colors */}
                <div className="mt-5 bg-zinc-800 p-4 rounded-xl border border-zinc-700">
                  <h3 className="font-semibold text-[#c5a356] mb-3">Кольори</h3>

                  {editProd.colors?.length > 0 && (
                    <div className="space-y-2 mb-3">
                      {editProd.colors.map((c) => (
                        <div
                          key={c.name}
                          className="flex items-center justify-between bg-zinc-900 px-3 py-2 rounded-lg border border-zinc-700"
                        >
                          <div className="flex items-center gap-3">
                            <div className="font-medium">{c.name}</div>
                            <div className="text-xs text-zinc-400">
                              {Array.isArray(c.images)
                                ? `${c.images.length} фото`
                                : `${c.images.split(",").filter(Boolean).length} фото`}
                            </div>
                          </div>
                          <button
                            onClick={() => removeEditColor(c.name)}
                            className="text-red-400"
                            type="button"
                          >
                            ✖
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <input
                      className="bg-zinc-900 border border-zinc-700 p-2 rounded-md flex-1 min-w-[180px]"
                      placeholder="Назва кольору"
                      value={editColor.name}
                      onChange={(e) => setEditColor({ ...editColor, name: e.target.value })}
                    />
                    <input
                      className="bg-zinc-900 border border-zinc-700 p-2 rounded-md flex-[2] min-w-[260px]"
                      placeholder="URL фото (через кому)"
                      value={editColor.images}
                      onChange={(e) => setEditColor({ ...editColor, images: e.target.value })}
                    />
                    <button
                      onClick={addEditColor}
                      type="button"
                      className="bg-[#c5a356] hover:bg-[#d6b66a] text-black px-3 rounded-md font-semibold"
                    >
                      ➕ Додати
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 justify-end mt-5">
                  <button
                    onClick={saveEdit}
                    className="bg-green-600 hover:bg-green-500 px-5 py-2 rounded-md font-semibold"
                  >
                    💾 Зберегти
                  </button>
                  <button
                    onClick={closeEdit}
                    className="bg-zinc-700 hover:bg-zinc-600 px-5 py-2 rounded-md font-semibold"
                  >
                    ✖ Закрити
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ========================= ORDERS ========================= */}
      {activeTab === "orders" && (
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-[#c5a356]">🧾 Усі замовлення</h2>
          {orders.length === 0 ? (
            <p className="text-zinc-500">Немає замовлень</p>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-[#c5a356] transition"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <div className="text-lg font-bold text-white">
                        👤 {o.firstName} {o.lastName} {o.middleName ? `(${o.middleName})` : ""} &nbsp;|&nbsp; {o.phone}
                      </div>
                      <div className="text-zinc-400 text-sm">
                        🚚 {o.deliveryService} • {o.city}, відділення: {o.branch}
                        <br />
                        💳 Оплата: <span className="text-[#c5a356]">{o.paymentMethod || "Не вказано"}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#c5a356] text-xl">
                        {o.total ? `${o.total} грн` : "—"}
                      </div>
                      <div className="text-zinc-400 text-sm">{o.time}</div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-zinc-400">Статус:</span>
                      <select
                        value={o.status || "Очікує"}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className={`rounded-lg p-1.5 text-sm font-semibold border ${
                          o.status === "Очікує"
                            ? "border-yellow-600 text-yellow-400 bg-yellow-950/50"
                            : o.status === "Виконано"
                            ? "border-green-600 text-green-400 bg-green-950/40"
                            : o.status === "Скасовано"
                            ? "border-red-600 text-red-400 bg-red-950/40"
                            : "border-zinc-700 text-zinc-400 bg-zinc-900"
                        }`}
                      >
                        <option value="Очікує">🕓 Очікує</option>
                        <option value="Виконано">✅ Виконано</option>
                        <option value="Скасовано">❌ Скасовано</option>
                      </select>
                    </div>

                    <button
                      onClick={() => deleteOrder(o.id)}
                      className="text-red-400 hover:text-white hover:bg-red-600/30 border border-red-600 px-3 py-1 rounded-lg"
                    >
                      🗑 Видалити
                    </button>
                  </div>

                  {/* Items */}
                  {o.items?.length > 0 && (
                    <div className="mt-5 border-t border-zinc-800 pt-4">
                      <h4 className="font-semibold mb-2 text-[#c5a356]">🛍️ Товари:</h4>
                      <div className="space-y-2">
                        {o.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 bg-zinc-800/50 p-3 rounded-lg">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-16 h-16 object-cover rounded-md border border-zinc-700"
                            />
                            <div className="flex-1">
                              <div className="font-semibold">{item.title}</div>
                              <div className="text-sm text-zinc-400">
                                Колір: {item.color || "—"} | Розмір: {item.size || "—"}
                              </div>
                            </div>
                            <div className="text-[#c5a356] font-bold">{item.price} грн</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================= BRANDS ========================= */}
      {activeTab === "brands" && (
        <div>
          <form
            onSubmit={addBrand}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 grid md:grid-cols-2 gap-4 mb-8"
          >
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Назва бренду"
              value={newBrand.name}
              onChange={(e) => setNewBrand({ ...newBrand, name: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="URL зображення"
              value={newBrand.image}
              onChange={(e) => setNewBrand({ ...newBrand, image: e.target.value })}
            />
            <button className="md:col-span-2 bg-[#c5a356] text-black font-semibold rounded-lg py-2">
              Додати бренд
            </button>
          </form>

          {brands.length === 0 ? (
            <p className="text-zinc-500">Немає брендів</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {brands.map((b) => (
                <div key={b.id} className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <img
                    src={b.image}
                    alt={b.name}
                    className="rounded-lg mb-3 h-40 w-full object-cover"
                  />
                  <div className="font-semibold">{b.name}</div>
                  <button
                    onClick={() => deleteBrand(b.id)}
                    className="mt-3 bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md w-full"
                  >
                    Видалити
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================= ARRIVALS ========================= */}
      {activeTab === "arrivals" && (
        <div>
          <form
            onSubmit={addArrival}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 grid md:grid-cols-2 gap-4 mb-8"
          >
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Назва"
              value={newArrival.title}
              onChange={(e) => setNewArrival({ ...newArrival, title: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Бренд"
              value={newArrival.brand}
              onChange={(e) => setNewArrival({ ...newArrival, brand: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="Ціна ₴"
              value={newArrival.price}
              onChange={(e) => setNewArrival({ ...newArrival, price: e.target.value })}
            />
            <input
              className="bg-zinc-800 border border-zinc-700 p-2 rounded-md"
              placeholder="URL зображення"
              value={newArrival.image}
              onChange={(e) => setNewArrival({ ...newArrival, image: e.target.value })}
            />
            <button className="md:col-span-2 bg-[#c5a356] text-black font-semibold rounded-lg py-2">
              Додати
            </button>
          </form>

          {arrivals.length === 0 ? (
            <p className="text-zinc-500">Немає нових надходжень</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-4">
              {arrivals.map((a) => (
                <div key={a.id} className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="rounded-lg mb-3 h-40 w-full object-cover"
                  />
                  <div className="font-semibold">{a.title}</div>
                  <div className="text-sm text-zinc-400">{a.brand}</div>
                  <div className="font-bold text-[#c5a356]">{UAH(a.price)}</div>
                  <button
                    onClick={() => deleteArrival(a.id)}
                    className="mt-3 bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md w-full"
                  >
                    Видалити
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================= MESSAGES ========================= */}
      {activeTab === "messages" && (
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-[#c5a356]">💬 Повідомлення</h2>
          {messages.length === 0 ? (
            <p className="text-zinc-500">Немає повідомлень</p>
          ) : (
            <div className="space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className="bg-zinc-900 p-4 rounded-lg border border-zinc-800 hover:border-[#c5a356] transition"
                >
                  <div className="font-semibold text-lg text-white">{m.name}</div>
                  <div className="text-sm text-zinc-400">{m.email}</div>
                  <p className="mt-2 text-zinc-300 whitespace-pre-wrap">{m.text}</p>
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => deleteMsg(m.id)}
                      className="bg-red-600 hover:bg-red-700 px-4 py-1.5 rounded-md font-semibold text-white text-sm"
                    >
                      🗑️ Видалити
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

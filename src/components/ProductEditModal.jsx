import { useState } from "react";

export default function ProductEditModal({ product, onSave, onClose, onDelete }) {
  const [edited, setEdited] = useState({ ...product });
  const [newColor, setNewColor] = useState({ name: "", image: "" });
  const [newSize, setNewSize] = useState("");

  if (!product) return null;

  const addColor = () => {
    if (!newColor.name || !newColor.image) return;
    setEdited({
      ...edited,
      colors: [...(edited.colors || []), { ...newColor }],
    });
    setNewColor({ name: "", image: "" });
  };

  const removeColor = (name) =>
    setEdited({
      ...edited,
      colors: edited.colors.filter((c) => c.name !== name),
    });

  const addSize = () => {
    if (!newSize) return;
    setEdited({
      ...edited,
      sizes: [...(edited.sizes || []), newSize],
    });
    setNewSize("");
  };

  const removeSize = (size) =>
    setEdited({
      ...edited,
      sizes: edited.sizes.filter((s) => s !== size),
    });

  const handleSave = () => onSave(edited);

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-zinc-900 text-white p-6 rounded-2xl border border-zinc-700 w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">Редагування товару</h2>

        <div className="space-y-3">
          <input
            className="input w-full"
            value={edited.title}
            onChange={(e) => setEdited({ ...edited, title: e.target.value })}
            placeholder="Назва товару"
          />
          <input
            className="input w-full"
            value={edited.brand}
            onChange={(e) => setEdited({ ...edited, brand: e.target.value })}
            placeholder="Бренд"
          />
          <input
            className="input w-full"
            value={edited.category}
            onChange={(e) => setEdited({ ...edited, category: e.target.value })}
            placeholder="Категорія"
          />
          <input
            className="input w-full"
            type="number"
            value={edited.price}
            onChange={(e) => setEdited({ ...edited, price: e.target.value })}
            placeholder="Стара ціна ₴"
          />
          <input
            className="input w-full"
            type="number"
            value={edited.discountPrice || ""}
            onChange={(e) =>
              setEdited({ ...edited, discountPrice: e.target.value })
            }
            placeholder="Нова (акційна) ціна ₴"
          />
          <input
            className="input w-full"
            value={edited.image}
            onChange={(e) => setEdited({ ...edited, image: e.target.value })}
            placeholder="Головне фото (URL)"
          />
        </div>

        {/* --- КОЛЬОРИ --- */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2 text-[#c5a356]">Кольори</h3>
          <div className="flex gap-2 mb-3">
            <input
              className="input flex-1"
              placeholder="Назва кольору"
              value={newColor.name}
              onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
            />
            <input
              className="input flex-1"
              placeholder="URL фото кольору"
              value={newColor.image}
              onChange={(e) => setNewColor({ ...newColor, image: e.target.value })}
            />
            <button onClick={addColor} className="btn-primary px-4">
              ➕
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {edited.colors?.map((c) => (
              <div
                key={c.name}
                className="bg-zinc-800 p-2 rounded-md flex items-center gap-2 border border-zinc-700"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-8 h-8 rounded-md object-cover"
                />
                <span>{c.name}</span>
                <button
                  onClick={() => removeColor(c.name)}
                  className="text-red-500 text-lg ml-2"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* --- РОЗМІРИ --- */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2 text-[#c5a356]">Розміри</h3>
          <div className="flex gap-2 mb-3">
            <input
              className="input flex-1"
              placeholder="Новий розмір (наприклад M)"
              value={newSize}
              onChange={(e) => setNewSize(e.target.value)}
            />
            <button onClick={addSize} className="btn-primary px-4">
              ➕
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {edited.sizes?.map((s) => (
              <div
                key={s}
                className="bg-zinc-800 px-3 py-1 rounded-md flex items-center gap-2 border border-zinc-700"
              >
                {s}
                <button
                  onClick={() => removeSize(s)}
                  className="text-red-500 ml-2"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* --- ДІЇ --- */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => onDelete(edited.id)}
            className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-semibold"
          >
            🗑️ Видалити
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="bg-zinc-700 hover:bg-zinc-600 px-5 py-2 rounded-lg font-semibold"
            >
              Закрити
            </button>
            <button
              onClick={handleSave}
              className="bg-[#c5a356] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#d3b46b]"
            >
              💾 Зберегти
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

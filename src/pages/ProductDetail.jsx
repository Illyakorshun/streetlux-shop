import { useParams } from "react-router-dom";
import { useProducts } from "../state/ProductsContext.jsx";
import { useCart } from "../state/CartContext.jsx";
import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";

export default function ProductDetail() {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [mainImage, setMainImage] = useState(product?.image || "");
  const scrollRef = useRef(null);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">
        <h2 className="text-2xl font-bold">Товар не знайдено 😢</h2>
      </div>
    );
  }

  // Знайти обраний колір
  const colorObj = product.colors?.find((c) => c.name === selectedColor);
  const colorImages = colorObj?.images || [];

  // Якщо вибраний колір має свої фото — показуємо тільки їх у галереї
  const galleryImages = colorImages.length > 0 ? colorImages : [];

  // Міняємо головне фото при зміні кольору
  useEffect(() => {
    if (colorImages.length > 0) setMainImage(colorImages[0]);
    else setMainImage(product.image);
  }, [selectedColor]);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      color: selectedColor,
      size: selectedSize,
    });

    Swal.fire({
      icon: "success",
      title: "🛍️ Товар додано в кошик!",
      background: "#0b0b0b",
      color: "#fff",
      confirmButtonColor: "#c5a356",
      timer: 1200,
      showConfirmButton: false,
    });
  };

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 250;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white py-10">
      <div className="container-page grid md:grid-cols-2 gap-10">
        {/* ==================== Фото ==================== */}
        <div className="flex flex-col items-center">
          {/* --- Головне фото --- */}
          <div className="w-full max-w-md h-[420px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex items-center justify-center mb-5">
            <img
              src={mainImage}
              alt={product.title}
              className="object-contain w-full h-full transition-all duration-300"
            />
          </div>

          {/* --- Галерея знизу --- */}
          {galleryImages.length > 0 && (
            <div className="relative w-full max-w-md">
              {galleryImages.length > 3 && (
                <button
                  onClick={() => handleScroll("left")}
                  className="absolute left-0 top-1/2 -translate-y-1/2 bg-zinc-900 text-[#c5a356] px-3 py-2 rounded-full hover:bg-[#c5a356] hover:text-black transition z-10 shadow-md"
                >
                  ←
                </button>
              )}

              <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide px-8"
              >
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(img)}
                    className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      mainImage === img
                        ? "border-[#c5a356]"
                        : "border-zinc-700 hover:border-[#c5a356]"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Фото ${i + 1}`}
                      className="object-cover w-full h-full"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  </button>
                ))}
              </div>

              {galleryImages.length > 3 && (
                <button
                  onClick={() => handleScroll("right")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 bg-zinc-900 text-[#c5a356] px-3 py-2 rounded-full hover:bg-[#c5a356] hover:text-black transition z-10 shadow-md"
                >
                  →
                </button>
              )}
            </div>
          )}
        </div>

        {/* ==================== Інформація ==================== */}
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8 shadow-xl">
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-zinc-400 mb-6">{product.desc}</p>

          {/* Ціна */}
          <div className="mb-6">
            {product.discountPrice ? (
              <div>
                <span className="text-zinc-500 line-through mr-3">
                  {product.price} ₴
                </span>
                <span className="text-3xl font-extrabold text-[#c5a356]">
                  {product.discountPrice} ₴
                </span>
              </div>
            ) : (
              <div className="text-3xl font-extrabold text-[#c5a356]">
                {product.price} ₴
              </div>
            )}
          </div>

          {/* Кольори */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Кольори:</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`px-4 py-1.5 rounded-lg border transition-all duration-200 ${
                      selectedColor === color.name
                        ? "border-[#c5a356] bg-[#c5a356] text-black"
                        : "border-zinc-700 hover:border-[#c5a356]"
                    }`}
                  >
                    {color.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Розміри */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold mb-2">Розміри:</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-1.5 rounded-lg border transition-all duration-200 ${
                      selectedSize === size
                        ? "border-[#c5a356] bg-[#c5a356] text-black"
                        : "border-zinc-700 hover:border-[#c5a356]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Кнопка */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-[#c5a356] text-black py-3 rounded-xl font-semibold hover:bg-[#d6b66a] transition"
          >
            🛒 Додати в кошик
          </button>
        </div>
      </div>
    </div>
  );
}

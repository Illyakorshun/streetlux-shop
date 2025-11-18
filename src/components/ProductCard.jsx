import { Link } from "react-router-dom";
import { UAH } from "../utils/format.js";

export default function ProductCard({ p }) {
  return (
    <Link
      to={`/product/${p.id}`}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-[#c5a356] transition group"
    >
      <img
        src={p.image}
        alt={p.title}
        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-4">
        <h3 className="font-semibold text-white text-lg">{p.title}</h3>
        <p className="text-zinc-400 text-sm mb-2">{p.brand}</p>

        {p.discountPrice ? (
          <div>
            <span className="text-zinc-500 line-through mr-2">
              {UAH(p.price)}
            </span>
            <span className="text-[#c5a356] font-bold">
              {UAH(p.discountPrice)}
            </span>
          </div>
        ) : (
          <div className="text-[#c5a356] font-bold">{UAH(p.price)}</div>
        )}
      </div>
    </Link>
  );
}

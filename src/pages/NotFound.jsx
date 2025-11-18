import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <h2 className="text-4xl font-bold mb-4">404</h2>
      <p className="text-zinc-600 mb-6">Сторінку не знайдено</p>
      <Link to="/" className="btn-primary">На головну</Link>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 py-10 mt-20">
      <div className="container-page flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-white text-xl font-bold mb-1">STREETLUX</h3>
          <p className="text-sm">© 2025 StreetLux. Всі права захищені.</p>
        </div>

        <div className="flex gap-5 text-lg">
          <a href="https://instagram.com/" target="_blank" className="hover:text-white">📸 Instagram</a>
          <a href="https://t.me/" target="_blank" className="hover:text-white">💬 Telegram</a>
          <a href="mailto:info@streetlux.shop" className="hover:text-white">📧 Email</a>
        </div>
      </div>
    </footer>
  );
}

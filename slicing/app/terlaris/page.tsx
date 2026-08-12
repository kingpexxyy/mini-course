import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { terlaris } from "../lib/data";

export default function TerlarisPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Produk Terlaris</h1>
          <p className="text-sm text-gray-500 mt-1">Buku pilihan dengan penjualan tertinggi</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {terlaris.map((buku) => (
            <div key={buku.title} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
              <div className="h-44 bg-gray-100 overflow-hidden">
                <img src={buku.img} alt={buku.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-3 flex flex-col flex-1">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="text-amber-400">{"★".repeat(buku.rating)}{"☆".repeat(5 - buku.rating)}</span>
                  <span className="text-gray-400">{buku.sold} terjual</span>
                </div>
                <p className="text-xs text-gray-800 line-clamp-2 leading-snug flex-1">{buku.title}</p>
                <p className="text-xs font-bold text-[#e8281e] mt-2">{buku.price}</p>
                <p className="text-[10px] text-gray-400 line-through">{buku.originalPrice}</p>
                <button className="mt-2 w-full bg-[#1e3a5f] hover:bg-[#e8281e] text-white text-xs py-1.5 rounded font-semibold transition">
                  Beli Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

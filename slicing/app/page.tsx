import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { bestSeller, terlaris, teknologi, events } from "./lib/data";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6 space-y-10">

        {/* Hero Banner */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 rounded-xl bg-linear-to-r from-[#1e3a5f] to-[#2b5288] p-8 text-white flex flex-col justify-center shadow-md">
            <span className="inline-block bg-[#e8281e] text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit">
              DISKON 15% WEBSITE
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-3 leading-tight">
              Buku Best Seller Bulan Ini
            </h2>
            <p className="text-blue-100 text-xs mt-2 max-w-md">
              Dapatkan koleksi buku referensi kuliah & umum terlengkap dengan harga spesial diskon 15%!
            </p>
            <Link href="/best-seller" className="mt-5 bg-[#e8281e] hover:bg-red-700 text-white font-bold px-6 py-2 rounded-full text-xs transition w-fit">
              Lihat Katalog Sekarang
            </Link>
          </div>
          <div className="flex flex-row md:flex-col gap-4 w-full md:w-64">
            <div className="flex-1 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 p-4 text-white flex flex-col justify-between">
              <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded w-fit">GRATIS</span>
              <div className="mt-2">
                <p className="font-bold text-sm">Program Buku Gratis</p>
                <p className="text-[11px] text-orange-100">Daftar & Dapatkan Bukumu</p>
              </div>
            </div>
            <div className="flex-1 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 p-4 text-white flex flex-col justify-between">
              <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded w-fit">KOMISI 30%</span>
              <div className="mt-2">
                <p className="font-bold text-sm">Jadi Reseller Buku</p>
                <p className="text-[11px] text-emerald-100">Tanpa Modal & Komisi Tinggi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Keunggulan */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Pengiriman Cepat", desc: "JNE, J&T, SiCepat ke seluruh Indonesia", icon: "📦" },
            { title: "100% Buku Original", desc: "Langsung dari Penerbit Deepublish", icon: "🛡️" },
            { title: "Pembayaran Mudah", desc: "Transfer, QRIS, & COD Bayar Tempat", icon: "💳" },
            { title: "Garansi Retur", desc: "Garansi jika terjadi kerusakan/salah kirim", icon: "🔄" },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl p-4 flex items-center gap-3 border border-gray-200 shadow-sm">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-xs font-bold text-[#1e3a5f]">{item.title}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Best Seller Preview */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-bold text-[#1e3a5f]">Buku Best Seller</h2>
              <p className="text-xs text-gray-500">Diskon hingga 15% khusus pembelian via website</p>
            </div>
            <Link href="/best-seller" className="text-xs text-[#e8281e] font-bold hover:underline">LIHAT SEMUA →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {bestSeller.slice(0, 6).map((buku) => (
              <div key={buku.title} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <img src={buku.img} alt={buku.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 right-2 bg-[#e8281e] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    -{buku.discount}
                  </span>
                </div>
                <div className="p-3 flex flex-col flex-1">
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
        </section>

        {/* Terlaris Preview */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
            <h2 className="text-lg font-bold text-[#1e3a5f]">Produk Terlaris</h2>
            <Link href="/terlaris" className="text-xs text-[#e8281e] font-bold hover:underline">LIHAT SEMUA →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {terlaris.slice(0, 6).map((buku) => (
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
        </section>

        {/* CTA */}
        <div className="bg-[#1e3a5f] rounded-xl p-6 text-white text-center">
          <h2 className="text-xl font-bold mb-2">Apakah Kamu Butuh Buku Referensi Kuliah?</h2>
          <p className="text-blue-100 text-xs max-w-xl mx-auto leading-relaxed">
            Dapatkan buku kuliah terlengkap dengan harga terjangkau khusus mahasiswa di Deepublish Store.
          </p>
          <Link href="/best-seller" className="mt-4 inline-block bg-[#e8281e] hover:bg-red-700 text-white font-bold px-6 py-2 rounded-full text-xs transition">
            LIHAT BUKU BEST SELLER
          </Link>
        </div>

        {/* Teknologi Preview */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-bold text-[#1e3a5f]">Buku Teknologi Best Seller</h2>
              <p className="text-xs text-gray-500">Buku IoT, AI, Komputer, & Pemrograman</p>
            </div>
            <Link href="/teknologi" className="text-xs text-[#e8281e] font-bold hover:underline">LIHAT SEMUA →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {teknologi.slice(0, 6).map((buku) => (
              <div key={buku.title} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
                <div className="h-44 bg-gray-100 overflow-hidden">
                  <img src={buku.img} alt={buku.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-3 flex flex-col flex-1">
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
        </section>

        {/* Event Preview */}
        <section>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
            <h2 className="text-lg font-bold text-[#1e3a5f]">Event Deepublish Store</h2>
            <Link href="/event" className="text-xs text-[#e8281e] font-bold hover:underline">Lihat Semua →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {events.slice(0, 3).map((event) => (
              <div key={event.title} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="h-40 bg-gray-100 overflow-hidden">
                  <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] text-gray-400 mb-1">{event.date}</p>
                  <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug">{event.title}</h3>
                  <Link href="/event" className="mt-2 inline-block text-[11px] text-[#1e3a5f] font-bold hover:text-[#e8281e]">
                    Baca selengkapnya →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

const articles = [
  { id: 1, title: "Supabase: Solusi Open-Source untuk Backend Aplikasi Modern", category: "Berita", author: "John Doe", date: "21 Juni 2026" },
  { id: 2, title: "Mengenal Cloudflare Workers: Serverless di Edge Network", category: "Berita", author: "Jane Smith", date: "18 Juni 2026" },
  { id: 3, title: "Domain .id Kini Makin Terjangkau untuk UMKM Indonesia", category: "Berita", author: "Budi Santoso", date: "15 Juni 2026" },
  { id: 4, title: "Hosting SSD NVMe: Kenapa Lebih Cepat dari HDD Biasa?", category: "Berita", author: "Rina Wati", date: "12 Juni 2026" },
  { id: 5, title: "DomaiNesia Raih Penghargaan Hosting Terbaik 2026", category: "Berita", author: "Admin", date: "10 Juni 2026" },
  { id: 6, title: "Update cPanel Terbaru: Fitur Apa Saja yang Berubah?", category: "Berita", author: "Dedi Kurniawan", date: "7 Juni 2026" },
  { id: 7, title: "WordPress 6.5 Dirilis, Ini Fitur Terbarunya", category: "Berita", author: "Siti Aminah", date: "4 Juni 2026" },
  { id: 8, title: "Perbedaan Shared Hosting dan VPS untuk Pemula", category: "Berita", author: "Agus Prabowo", date: "1 Juni 2026" },
];

export default function BeritaPage() {
  return (
    <div>
      <div className="md:px-20 px-8 pt-10 pb-4 bg-white">
        <div className="text-lg text-blue-500">Blog</div>
        <div className="text-2xl font-bold text-black">Berita Terbaru</div>
        <p className="text-gray-500 text-sm mt-1">Update terkini seputar domain, hosting, dan dunia web</p>
      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 md:px-20 px-8 py-6 bg-white">
        {articles.map((item) => (
          <div key={item.id} className="drop-shadow-lg rounded-lg bg-white overflow-hidden hover:-translate-y-1 transition-transform duration-300">
            <div className="w-full h-48 bg-blue-100 flex items-center justify-center">
              <Image src="/images/blog1.webp" alt={item.title} width={300} height={200} className="w-full h-48 object-cover" />
            </div>
            <div className="p-4">
              <div className="text-sm text-blue-500 mb-1">{item.category}</div>
              <div className="text-base font-bold text-black line-clamp-2 leading-snug">{item.title}</div>
              <div className="flex justify-between text-xs mt-3 text-gray-500">
                <span>Oleh {item.author}</span>
                <span>{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pb-10">
        <button className="px-6 py-2 rounded-full border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition text-sm font-semibold">
          Muat Lebih Banyak
        </button>
      </div>
    </div>
  );
}

const ebooks = [
  { id: 1, title: "Panduan Lengkap Membangun Website dari Nol", halaman: "120 Halaman", level: "Pemula" },
  { id: 2, title: "Buku Pintar WordPress untuk Toko Online", halaman: "98 Halaman", level: "Menengah" },
  { id: 3, title: "Optimasi SEO Modern: Strategi 2026", halaman: "75 Halaman", level: "Menengah" },
  { id: 4, title: "Keamanan Website & Cara Mengatasinya", halaman: "60 Halaman", level: "Pemula" },
  { id: 5, title: "Panduan cPanel untuk Pemula", halaman: "55 Halaman", level: "Pemula" },
  { id: 6, title: "Email Marketing dengan Domain Sendiri", halaman: "45 Halaman", level: "Pemula" },
];

const levelColor: Record<string, string> = {
  Pemula: "bg-green-100 text-green-700",
  Menengah: "bg-yellow-100 text-yellow-700",
  Lanjutan: "bg-red-100 text-red-700",
};

export default function EbookPage() {
  return (
    <div>
      <div className="md:px-20 px-8 pt-10 pb-4 bg-white">
        <div className="text-lg text-blue-500">Gratis</div>
        <div className="text-2xl font-bold text-black">Ebook Gratis</div>
        <p className="text-gray-500 text-sm mt-1">Download ebook gratis seputar domain, hosting, dan website</p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 md:px-20 px-8 py-6 bg-white">
        {ebooks.map((item) => (
          <div key={item.id} className="drop-shadow-lg rounded-xl bg-white overflow-hidden p-5 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-full h-36 bg-blue-50 rounded-lg flex items-center justify-center text-5xl">
              📘
            </div>
            <div>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${levelColor[item.level]}`}>
                {item.level}
              </span>
              <div className="text-base font-bold text-black mt-2 line-clamp-2">{item.title}</div>
              <div className="text-xs text-gray-400 mt-1">{item.halaman}</div>
            </div>
            <button className="mt-auto w-full py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold transition">
              Download Gratis
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

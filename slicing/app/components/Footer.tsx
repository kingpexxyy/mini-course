export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white mt-12 border-t border-blue-900">
      <div className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-xs">
        <div>
          <div className="flex items-center mb-2">
            <span className="text-xl font-extrabold text-white">deep</span>
            <span className="text-xl font-extrabold text-[#e8281e]">publish</span>
            <span className="text-xs font-bold text-white ml-1">store</span>
          </div>
          <p className="text-blue-200 text-[11px] leading-relaxed">
            Toko buku online resmi terpercaya yang menyediakan buku kuliah, fiksi, non-fiksi, dan referensi akademik terlengkap di Indonesia.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-2 text-white">LAYANAN KAMI</h4>
          <ul className="space-y-1 text-blue-200 text-[11px]">
            {["Menerbitkan Buku", "Pengadaan Perpustakaan", "Afiliasi Buku", "Reseller Buku", "Katalog Terbaru"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white">• {l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-2 text-white">INFORMASI</h4>
          <ul className="space-y-1 text-blue-200 text-[11px]">
            {["Cara Belanja", "Metode Pembayaran", "Proses Pengiriman", "Syarat Retur", "Promo Spesial"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white">• {l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-2 text-white">KONTAK & ALAMAT</h4>
          <p className="text-blue-200 text-[11px]">CS Retail: 0815-1989-7193 (WA)</p>
          <p className="text-blue-200 text-[11px] mt-1 leading-relaxed">
            Jl. Rajawali G. Elang 6 No 3, Drono, Sardonoharjo, Ngaglik, Sleman, D.I Yogyakarta 55581
          </p>
        </div>
      </div>

      <div className="bg-[#11233b] py-3 text-center text-[11px] text-blue-300 border-t border-blue-950">
        <p>© 2026 Deepublish Store – CV. Budi Utama. Slicing Project XI RPL.</p>
      </div>
    </footer>
  );
}

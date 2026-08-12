import React from "react";
import { Phone, MapPin, Clock, ExternalLink, ShieldCheck, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1e3a5f] text-white mt-16 border-t border-blue-900">
      {/* Upper Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-baseline">
            <span className="text-2xl font-black text-white">deep</span>
            <span className="text-2xl font-black text-[#e8281e]">publish</span>
            <span className="text-xs font-bold text-white ml-1 bg-blue-950 px-1.5 py-0.5 rounded border border-blue-800">
              store
            </span>
          </div>

          <p className="text-blue-200 leading-relaxed text-[11px]">
            Deepublish Store adalah toko buku online resmi terpercaya yang menyediakan buku kuliah, fiksi, non-fiksi, dan karya ilmiah akademik berkualitas terlengkap di Indonesia.
          </p>

          <div>
            <p className="text-[10px] text-blue-300 font-extrabold uppercase tracking-wider mb-2">
              IKUTI KAMI
            </p>
            <div className="flex items-center gap-2 text-xs">
              {["Facebook", "Instagram", "YouTube", "TikTok"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="bg-blue-900/80 hover:bg-[#e8281e] text-blue-100 hover:text-white px-2.5 py-1 rounded transition text-[11px] font-medium"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Layanan Column */}
        <div>
          <h4 className="font-extrabold text-sm mb-4 text-white uppercase tracking-wider border-b border-blue-800/80 pb-2">
            LAYANAN KAMI
          </h4>
          <ul className="space-y-2 text-blue-200 text-[11px]">
            {[
              "Menerbitkan Buku Kuliah",
              "Pengadaan Perpustakaan",
              "Program Afiliasi Buku",
              "Pendaftaran Reseller Buku",
              "Download Ebook Bisnis [Free]",
              "Katalog Buku Terbaru",
              "Mitra Toko Buku Daerah",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-white hover:underline transition">
                  • {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Belanja & Informasi Column */}
        <div>
          <h4 className="font-extrabold text-sm mb-4 text-white uppercase tracking-wider border-b border-blue-800/80 pb-2">
            BELANJA & BANTUAN
          </h4>
          <ul className="space-y-2 text-blue-200 text-[11px]">
            {[
              "Cara Pembelian Buku",
              "Metode Pembayaran",
              "Proses & Cek Pengiriman",
              "Syarat & Garansi Retur",
              "Promo Buku Spesial ⚡",
              "FAQ & Pertanyaan Umum",
              "Tentang Deepublish Store",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-white hover:underline transition">
                  • {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontak & Alamat Column */}
        <div>
          <h4 className="font-extrabold text-sm mb-4 text-white uppercase tracking-wider border-b border-blue-800/80 pb-2">
            KONTAK & ALAMAT
          </h4>
          <div className="space-y-3 text-blue-200 text-[11px]">
            <div className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Layanan Customer Service WA:</p>
                <p>Retail: 0815-1989-7193</p>
                <p>Reseller: 0858-7818-8344</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Alamat Kantor Penerbit:</p>
                <p className="leading-snug">
                  Jl. Rajawali G. Elang 6 No 3, Drono, Sardonoharjo, Ngaglik, Sleman, D.I. Yogyakarta 55581
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <p>Senin – Jumat: 08.00 – 17.00 WIB</p>
            </div>
          </div>
        </div>

      </div>

      {/* Official Marketplace Links Bar */}
      <div className="border-t border-blue-900 bg-[#162e4c] py-5">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs">
          <p className="font-extrabold text-white uppercase tracking-wider mb-3 text-[11px]">
            TOKO RESMI DI MARKETPLACE
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { name: "Shopee Official", color: "hover:bg-orange-600" },
              { name: "Tokopedia Official", color: "hover:bg-green-600" },
              { name: "Lazada Store", color: "hover:bg-blue-600" },
              { name: "Gramedia Digital", color: "hover:bg-sky-600" },
              { name: "TikTok Shop", color: "hover:bg-pink-600" },
            ].map((market) => (
              <a
                key={market.name}
                href="#"
                className={`bg-blue-950 border border-blue-800 ${market.color} text-white px-3.5 py-1.5 rounded-full transition text-[11px] font-semibold inline-flex items-center gap-1`}
              >
                <span>{market.name}</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-[#11233b] border-t border-blue-950 py-4 text-center text-[11px] text-blue-300">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 Deepublish Store – CV. Budi Utama. All rights reserved.</p>
          <p className="flex items-center gap-1 text-blue-400">
            <span>Slicing Project XI RPL</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <div className="bg-[#1e3a5f] text-white text-xs py-2 px-4 text-center">
        Jam Pelayanan: Senin–Jumat 08.00–17.00 WIB &nbsp;|&nbsp; CS Retail: 0815-1989-7193 (WA)
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center shrink-0">
            <span className="text-2xl font-extrabold text-[#1e3a5f]">deep</span>
            <span className="text-2xl font-extrabold text-[#e8281e]">publish</span>
            <span className="text-xs font-bold text-[#1e3a5f] ml-1 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
              store
            </span>
          </Link>

          <div className="flex flex-1 max-w-xl items-center rounded-full border-2 border-[#1e3a5f] overflow-hidden">
            <input
              type="text"
              placeholder="Cari judul buku, penulis, atau kata kunci..."
              className="flex-1 px-4 py-1.5 text-xs text-gray-700 outline-none"
            />
            <button className="bg-[#1e3a5f] hover:bg-[#16304f] px-4 py-1.5 text-white text-xs font-semibold transition">
              Cari
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#1e3a5f] shrink-0">
            <button className="flex items-center gap-1.5 hover:text-[#e8281e] font-semibold transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span>Keranjang (0)</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-[#e8281e] font-semibold transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Akun</span>
            </button>
          </div>
        </div>

        <nav className="bg-[#1e3a5f]">
          <div className="mx-auto max-w-7xl flex items-center gap-1 px-4 overflow-x-auto text-xs">
            {[
              { label: "KATEGORI BUKU", href: "/" },
              { label: "PENGHASILAN TAMBAHAN", href: "/" },
              { label: "PROMO SPESIAL", href: "/best-seller" },
              { label: "BUKU GRATIS", href: "/" },
              { label: "PEMBELIAN BUKU", href: "/terlaris" },
              { label: "BLOG", href: "/event" },
              { label: "EBOOK RESELLER", href: "/teknologi" },
            ].map((menu) => (
              <Link
                key={menu.label}
                href={menu.href}
                className="px-3 py-2.5 font-semibold text-white hover:bg-[#e8281e] transition whitespace-nowrap"
              >
                {menu.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

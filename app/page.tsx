export default function Home() {
  const categories = [
    { name: "Elektronik", icon: "💻" },
    { name: "Fashion", icon: "👗" },
    { name: "Makanan", icon: "🍔" },
    { name: "Olahraga", icon: "⚽" },
    { name: "Kecantikan", icon: "💄" },
    { name: "Otomotif", icon: "🚗" },
    { name: "Rumah", icon: "🏠" },
    { name: "Mainan", icon: "🧸" },
  ];

  const products = [
    { title: "Wireless Earbuds Pro", price: "Rp 299.000", originalPrice: "Rp 450.000", sold: "2.3rb terjual", rating: 4.8, badge: "Terlaris", badgeColor: "bg-red-500" },
    { title: "Mechanical Keyboard TKL", price: "Rp 549.000", originalPrice: "Rp 700.000", sold: "1.1rb terjual", rating: 4.9, badge: "Diskon 21%", badgeColor: "bg-orange-500" },
    { title: "Mouse Gaming 6400 DPI", price: "Rp 189.000", originalPrice: "Rp 250.000", sold: "5.6rb terjual", rating: 4.7, badge: "Terlaris", badgeColor: "bg-red-500" },
    { title: "USB-C Hub 7-in-1", price: "Rp 249.000", originalPrice: "Rp 320.000", sold: "890 terjual", rating: 4.6, badge: "Diskon 22%", badgeColor: "bg-orange-500" },
    { title: "Webcam Full HD 1080p", price: "Rp 379.000", originalPrice: "Rp 500.000", sold: "430 terjual", rating: 4.5, badge: "Promo", badgeColor: "bg-green-500" },
    { title: "Mousepad XL Gaming", price: "Rp 99.000", originalPrice: "Rp 150.000", sold: "8.2rb terjual", rating: 4.9, badge: "Terlaris", badgeColor: "bg-red-500" },
    { title: "Smart Watch Series 5", price: "Rp 899.000", originalPrice: "Rp 1.200.000", sold: "3.4rb terjual", rating: 4.8, badge: "Diskon 25%", badgeColor: "bg-orange-500" },
    { title: "Power Bank 20000mAh", price: "Rp 199.000", originalPrice: "Rp 280.000", sold: "12rb terjual", rating: 4.7, badge: "Terlaris", badgeColor: "bg-red-500" },
    { title: "LED Desk Lamp USB", price: "Rp 89.000", originalPrice: "Rp 130.000", sold: "6.7rb terjual", rating: 4.6, badge: "Promo", badgeColor: "bg-green-500" },
    { title: "Tripod Mini Flexible", price: "Rp 45.000", originalPrice: "Rp 80.000", sold: "14rb terjual", rating: 4.5, badge: "Diskon 44%", badgeColor: "bg-orange-500" },
  ];

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">

      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 bg-[#f53d2d] shadow-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">

          {/* Logo */}
          <div className="text-2xl font-bold text-white shrink-0">TokoKita</div>

          {/* Search Bar */}
          <div className="flex flex-1 items-center overflow-hidden rounded-sm bg-white">
            <input
              type="text"
              placeholder="Cari produk, brand, atau kategori..."
              className="flex-1 px-4 py-2 text-sm outline-none text-gray-700"
            />
            <button className="bg-[#f53d2d] px-4 py-2 text-white hover:bg-[#d43320] transition">
              🔍
            </button>
          </div>

          {/* Nav Icons */}
          <div className="flex items-center gap-5 text-white text-sm shrink-0">
            <button className="flex flex-col items-center hover:text-yellow-300 transition">
              <span className="text-xl">🛒</span>
              <span>Keranjang</span>
            </button>
            <button className="flex flex-col items-center hover:text-yellow-300 transition">
              <span className="text-xl">💬</span>
              <span>Chat</span>
            </button>
            <button className="flex flex-col items-center hover:text-yellow-300 transition">
              <span className="text-xl">🔔</span>
              <span>Notifikasi</span>
            </button>
            <button className="rounded bg-white px-4 py-1 text-[#f53d2d] font-semibold hover:bg-gray-100 transition">
              Masuk
            </button>
            <button className="rounded border border-white px-4 py-1 text-white font-semibold hover:bg-[#d43320] transition">
              Daftar
            </button>
          </div>
        </div>

        {/* Sub navbar */}
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-1 text-xs text-white">
          <a href="#" className="hover:text-yellow-300">Semua Kategori</a>
          <a href="#" className="hover:text-yellow-300">Flash Sale</a>
          <a href="#" className="hover:text-yellow-300">Voucher</a>
          <a href="#" className="hover:text-yellow-300">Gratis Ongkir</a>
          <a href="#" className="hover:text-yellow-300">COD</a>
          <a href="#" className="hover:text-yellow-300">Terlaris</a>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-4 space-y-4">

        {/* ===== BANNER HERO ===== */}
        <div className="flex gap-4">
          {/* Main Banner */}
          <div className="flex-1 rounded-lg bg-linear-to-r from-[#f53d2d] to-[#f8a623] h-48 flex items-center justify-center text-white text-center px-8">
            <div>
              <div className="text-xs font-semibold bg-white text-[#f53d2d] rounded-full px-3 py-0.5 w-fit mx-auto mb-2">⚡ FLASH SALE</div>
              <h2 className="text-2xl font-bold">Diskon s/d 90%</h2>
              <p className="text-sm mt-1 text-orange-100">Setiap hari jam 10.00, 13.00 & 19.00</p>
              <button className="mt-3 bg-white text-[#f53d2d] font-bold px-5 py-1.5 rounded-full text-sm hover:bg-orange-50 transition">
                Belanja Sekarang
              </button>
            </div>
          </div>

          {/* Side Banners */}
          <div className="flex flex-col gap-4 w-64">
            <div className="flex-1 rounded-lg bg-linear-to-r from-blue-500 to-blue-400 flex items-center justify-center text-white font-bold text-sm">
              📦 Gratis Ongkir Semua Produk
            </div>
            <div className="flex-1 rounded-lg bg-linear-to-r from-green-500 to-green-400 flex items-center justify-center text-white font-bold text-sm">
              💳 Cicilan 0% 12 Bulan
            </div>
          </div>
        </div>

        {/* ===== KATEGORI ===== */}
        <div className="rounded-lg bg-white p-4">
          <h3 className="text-sm font-bold mb-3 text-gray-700">Kategori Populer</h3>
          <div className="grid grid-cols-8 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-orange-50 transition group"
              >
                <div className="text-3xl">{cat.icon}</div>
                <span className="text-xs text-gray-600 group-hover:text-[#f53d2d]">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===== FLASH SALE STRIP ===== */}
        <div className="rounded-lg bg-white p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-[#f53d2d]">⚡ Flash Sale</span>
              <div className="flex gap-1 text-xs">
                <span className="bg-gray-900 text-white px-2 py-0.5 rounded">02</span>
                <span className="font-bold">:</span>
                <span className="bg-gray-900 text-white px-2 py-0.5 rounded">47</span>
                <span className="font-bold">:</span>
                <span className="bg-gray-900 text-white px-2 py-0.5 rounded">13</span>
              </div>
            </div>
            <a href="#" className="text-xs text-[#f53d2d] hover:underline">Lihat Semua →</a>
          </div>

          {/* Flash sale product strip */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {products.slice(0, 6).map((p) => (
              <div key={p.title} className="shrink-0 w-32 cursor-pointer group">
                <div className="relative h-32 w-32 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs overflow-hidden">
                  <span>Foto</span>
                  <span className={`absolute top-0 left-0 ${p.badgeColor} text-white text-[10px] px-1.5 py-0.5 rounded-br-lg font-bold`}>
                    {p.badge}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#f53d2d] mt-1">{p.price}</p>
                <p className="text-[10px] text-gray-400 line-through">{p.originalPrice}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ===== PRODUK REKOMENDASI ===== */}
        <div className="rounded-lg bg-white p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-800">🛍️ Rekomendasi Untukmu</h3>
            <a href="#" className="text-xs text-[#f53d2d] hover:underline">Lihat Semua →</a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {products.map((product) => (
              <div
                key={product.title}
                className="cursor-pointer rounded-lg border border-gray-100 bg-white hover:shadow-lg transition-shadow overflow-hidden group"
              >
                {/* Gambar */}
                <div className="relative h-40 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                  <span>Foto Produk</span>
                  <span className={`absolute top-0 left-0 ${product.badgeColor} text-white text-[10px] px-2 py-0.5 font-bold`}>
                    {product.badge}
                  </span>
                </div>

                {/* Info */}
                <div className="p-2">
                  <p className="text-xs text-gray-700 line-clamp-2 leading-4 group-hover:text-[#f53d2d] transition">
                    {product.title}
                  </p>
                  <p className="text-sm font-bold text-[#f53d2d] mt-1">{product.price}</p>
                  <p className="text-[10px] text-gray-400 line-through">{product.originalPrice}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] text-yellow-500">⭐ {product.rating}</span>
                    <span className="text-[10px] text-gray-400">| {product.sold}</span>
                  </div>
                  <div className="text-[10px] text-gray-500 mt-0.5">📍 Jakarta</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ===== FOOTER ===== */}
      <footer className="mt-8 bg-white border-t border-gray-200 py-8">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-4 gap-6 text-sm text-gray-600">
          <div>
            <h4 className="font-bold text-gray-800 mb-2">TokoKita</h4>
            <p className="text-xs">Belanja online aman dan mudah. Jutaan produk tersedia untuk kamu.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Layanan</h4>
            <ul className="space-y-1 text-xs">
              <li><a href="#" className="hover:text-[#f53d2d]">Pusat Bantuan</a></li>
              <li><a href="#" className="hover:text-[#f53d2d]">Cara Belanja</a></li>
              <li><a href="#" className="hover:text-[#f53d2d]">Pengembalian Barang</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Tentang</h4>
            <ul className="space-y-1 text-xs">
              <li><a href="#" className="hover:text-[#f53d2d]">Tentang TokoKita</a></li>
              <li><a href="#" className="hover:text-[#f53d2d]">Karir</a></li>
              <li><a href="#" className="hover:text-[#f53d2d]">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-2">Ikuti Kami</h4>
            <div className="flex gap-3 text-xl">
              <a href="#" className="hover:scale-110 transition">📘</a>
              <a href="#" className="hover:scale-110 transition">📸</a>
              <a href="#" className="hover:scale-110 transition">🎵</a>
            </div>
          </div>
        </div>
        <div className="text-center text-xs text-gray-400 mt-6">© 2026 TokoKita. All rights reserved.</div>
      </footer>

    </main>
  );
}

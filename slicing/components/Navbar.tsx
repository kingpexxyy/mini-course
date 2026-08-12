import React, { useState } from "react";
import { ChevronDown, Tag, Gift, DollarSign, BookOpen, Newspaper, Percent } from "lucide-react";

interface NavbarProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const menuItems = [
    { name: "KATEGORI BUKU", hasDropdown: true, href: "#categories" },
    { name: "PENGHASILAN TAMBAHAN", icon: DollarSign, href: "#reseller" },
    { name: "PROMO SPESIAL", icon: Percent, href: "#promo" },
    { name: "PROGRAM BUKU GRATIS", icon: Gift, href: "#free-books" },
    { name: "PEMBELIAN BUKU", icon: BookOpen, href: "#purchase" },
    { name: "BLOG & ARTIKEL", icon: Newspaper, href: "#blog" },
    { name: "EBOOK RESELLER", icon: Tag, href: "#ebook" },
  ];

  const categoriesList = [
    "Buku Teknik & Teknologi",
    "Buku Kedokteran & Kesehatan",
    "Buku Hukum & Perundang-undangan",
    "Buku Ekonomi & Manajemen",
    "Buku Pendidikan & Keguruan",
    "Buku Pertanian & Peternakan",
    "Buku Sosial & Politik",
    "Buku Agama & Islam",
  ];

  return (
    <nav className="bg-[#1e3a5f] text-white sticky top-[61px] z-30 shadow-md">
      <div className="mx-auto max-w-7xl px-4">
        {/* Desktop Navbar */}
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto py-0">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="relative group"
              onMouseEnter={() => item.hasDropdown && setActiveCategory(item.name)}
              onMouseLeave={() => item.hasDropdown && setActiveCategory(null)}
            >
              <a
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-3 text-xs font-bold tracking-wide uppercase hover:bg-[#e8281e] transition whitespace-nowrap"
              >
                {item.icon && <item.icon className="w-3.5 h-3.5 opacity-80" />}
                <span>{item.name}</span>
                {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform" />}
              </a>

              {/* Mega Dropdown for Categories */}
              {item.hasDropdown && (
                <div className="absolute top-full left-0 hidden group-hover:block bg-white text-gray-800 shadow-xl border border-gray-100 rounded-b-xl py-3 w-64 z-50 animate-fadeIn">
                  <div className="px-4 py-2 border-b border-gray-100 font-bold text-xs text-[#1e3a5f] uppercase tracking-wider">
                    Kategori Pilihan
                  </div>
                  <ul className="py-1">
                    {categoriesList.map((cat) => (
                      <li key={cat}>
                        <a
                          href="#buku"
                          className="block px-4 py-2 text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-[#e8281e] transition"
                        >
                          {cat}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#162e4c] border-t border-blue-900 px-4 py-3 space-y-2">
          <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider mb-2">Menu Utama</p>
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded hover:bg-[#e8281e] transition text-white"
            >
              {item.icon && <item.icon className="w-4 h-4" />}
              <span>{item.name}</span>
            </a>
          ))}
          
          <div className="border-t border-blue-800 pt-3 mt-3">
            <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider mb-2">Kategori Buku Popular</p>
            <div className="grid grid-cols-2 gap-1 text-xs">
              {categoriesList.map((cat) => (
                <a
                  key={cat}
                  href="#buku"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-1 px-2 text-[11px] text-gray-200 hover:text-white hover:underline truncate"
                >
                  • {cat}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

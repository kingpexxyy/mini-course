import React from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  onOpenCart?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  onOpenCart,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-6">
        
        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden p-2 text-gray-700 hover:text-[#1e3a5f] rounded-lg border border-gray-200"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Logo */}
        <a href="#" className="shrink-0 flex items-center gap-1 group">
          <div className="flex items-baseline">
            <span className="text-2xl font-black text-[#1e3a5f] tracking-tight">deep</span>
            <span className="text-2xl font-black text-[#e8281e] tracking-tight">publish</span>
            <span className="text-xs font-bold text-[#1e3a5f] ml-1 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
              store
            </span>
          </div>
        </a>

        {/* Search Bar (Desktop & Tablet) */}
        <form
          onSubmit={onSearchSubmit}
          className="hidden sm:flex flex-1 items-center max-w-2xl rounded-full border-2 border-[#1e3a5f] overflow-hidden focus-within:ring-2 focus-within:ring-[#e8281e]/30 transition"
        >
          <select className="bg-gray-100 px-3 py-2 text-xs text-gray-700 font-medium border-r border-gray-300 outline-none cursor-pointer hidden md:block">
            <option value="all">Semua Kategori</option>
            <option value="teknologi">Teknologi</option>
            <option value="kedokteran">Kedokteran</option>
            <option value="hukum">Hukum</option>
            <option value="ekonomi">Ekonomi & Bisnis</option>
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul buku, penulis, atau kata kunci..."
            className="flex-1 px-4 py-2 text-xs sm:text-sm text-gray-800 outline-none placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-[#1e3a5f] hover:bg-[#16304f] text-white px-5 py-2 flex items-center gap-1.5 font-semibold text-xs transition"
          >
            <Search className="w-4 h-4" />
            <span className="hidden md:inline">Cari</span>
          </button>
        </form>

        {/* Header Right Action Icons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 text-[#1e3a5f] transition group"
            title="Keranjang Belanja"
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#e8281e] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-[10px] text-gray-400 uppercase font-semibold leading-tight">Keranjang</span>
              <span className="text-xs font-bold text-[#1e3a5f] leading-tight">
                {cartCount} Buku
              </span>
            </div>
          </button>

          {/* Account Button */}
          <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 text-[#1e3a5f] transition group">
            <User className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-[10px] text-gray-400 uppercase font-semibold leading-tight">Akun Saya</span>
              <span className="text-xs font-bold text-[#1e3a5f] leading-tight">Masuk / Daftar</span>
            </div>
          </button>
        </div>

      </div>

      {/* Search Input for Mobile View */}
      <div className="p-2 border-t border-gray-100 sm:hidden">
        <form onSubmit={onSearchSubmit} className="flex items-center rounded-lg border border-[#1e3a5f] overflow-hidden">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul buku..."
            className="flex-1 px-3 py-1.5 text-xs text-gray-800 outline-none"
          />
          <button type="submit" className="bg-[#1e3a5f] text-white px-3 py-1.5">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
};

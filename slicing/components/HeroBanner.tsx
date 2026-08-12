import React, { useState } from "react";
import { Gift, DollarSign, ArrowRight, BookOpen, Sparkles } from "lucide-react";

export const HeroBanner: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      badge: "DISKON 15% WEBSITE",
      title: "Buku Best Seller Juni 2026",
      subtitle: "Dapatkan koleksi buku referensi kuliah & umum terlengkap dengan potongan 15% khusus pembelian online!",
      buttonText: "Lihat Katalog Buku",
      bgGradient: "from-[#1e3a5f] via-[#2a4d7c] to-[#162e4c]",
      accentColor: "bg-[#e8281e]",
    },
    {
      badge: "PROMO MAHASISWA",
      title: "Paket Hemat Buku Kuliah & Vokasi",
      subtitle: "Buku berkualitas bergaransi 100% original langsung dari penerbit utama Yogyakarta.",
      buttonText: "Beli Paket Mahasiswa",
      bgGradient: "from-indigo-900 via-blue-900 to-[#1e3a5f]",
      accentColor: "bg-amber-500",
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Main Hero Banner Slider */}
      <div className="flex-1 rounded-2xl bg-gradient-to-r overflow-hidden shadow-lg relative min-h-[240px] sm:min-h-[260px] flex items-center p-6 sm:p-10 text-white">
        <div className={`absolute inset-0 bg-gradient-to-br ${slides[activeSlide].bgGradient} transition-all duration-700`} />
        
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

        {/* Content */}
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-[#e8281e] text-white text-[10px] sm:text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm mb-3">
            <Sparkles className="w-3 h-3" />
            <span>{slides[activeSlide].badge}</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black leading-tight text-white drop-shadow-xs">
            {slides[activeSlide].title}
          </h2>
          
          <p className="text-blue-100 text-xs sm:text-sm mt-2 leading-relaxed opacity-95">
            {slides[activeSlide].subtitle}
          </p>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="#buku"
              className="inline-flex items-center gap-2 bg-[#e8281e] hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm transition-all transform hover:-translate-y-0.5 shadow-md"
            >
              <span>{slides[activeSlide].buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Decorative Graphic Symbol */}
        <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none hidden sm:block">
          <BookOpen className="w-64 h-64 text-white" />
        </div>

        {/* Slider Dots Indicator */}
        <div className="absolute bottom-3 right-4 flex items-center gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                activeSlide === index ? "w-6 bg-[#e8281e]" : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Side Promos */}
      <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full lg:w-64 shrink-0">
        
        {/* Program Buku Gratis Card */}
        <a
          href="#free-books"
          className="flex-1 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-5 text-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group"
        >
          <div className="flex items-start justify-between">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl">
              <Gift className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-[10px] font-extrabold bg-white/30 px-2 py-0.5 rounded text-white uppercase">
              GRATIS
            </span>
          </div>
          <div className="mt-4">
            <h3 className="font-bold text-base leading-tight">Program Buku Gratis</h3>
            <p className="text-xs text-orange-100 mt-1 leading-snug">
              Daftar & dapatkan hibah buku untuk perpustakaan atau pribadi.
            </p>
          </div>
        </a>

        {/* Jadi Reseller Buku Card */}
        <a
          href="#reseller"
          className="flex-1 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between group"
        >
          <div className="flex items-start justify-between">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl">
              <DollarSign className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-[10px] font-extrabold bg-white/30 px-2 py-0.5 rounded text-white uppercase">
              KOMISI 30%
            </span>
          </div>
          <div className="mt-4">
            <h3 className="font-bold text-base leading-tight">Jadi Reseller Buku</h3>
            <p className="text-xs text-emerald-100 mt-1 leading-snug">
              Penghasilan tambahan mahasiswa & umum tanpa modal awal!
            </p>
          </div>
        </a>

      </div>
    </div>
  );
};

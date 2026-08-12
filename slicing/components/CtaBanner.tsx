import React from "react";
import { GraduationCap, ArrowRight } from "lucide-react";

export const CtaBanner: React.FC = () => {
  return (
    <section className="relative rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#244775] to-[#162e4c] p-6 sm:p-10 text-white shadow-xl overflow-hidden text-center">
      {/* Decorative SVG Icons Background */}
      <div className="absolute top-1/2 left-8 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
        <GraduationCap className="w-48 h-48 text-white" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold px-3 py-1 rounded-full mb-3">
          <GraduationCap className="w-4 h-4 text-amber-400" />
          <span>REKOMENDASI DOSEN & MAHASISWA</span>
        </div>

        <h2 className="text-xl sm:text-3xl font-black mb-3 leading-tight">
          Apakah Kamu Butuh Buku Referensi Kuliah berkualitas?
        </h2>
        
        <p className="text-blue-100 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-normal">
          Dapatkan buku kuliah terlengkap dengan harga terjangkau khusus mahasiswa di Deepublish Store.
          Tersedia berbagai pilihan disiplin ilmu: Teknik, Kedokteran, Ekonomi, Hukum, Pendidikan, dan Pertanian.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-3">
          <a
            href="#buku"
            className="inline-flex items-center gap-2 bg-[#e8281e] hover:bg-red-700 text-white font-bold px-8 py-3 rounded-full text-xs sm:text-sm transition-all shadow-lg transform hover:-translate-y-0.5"
          >
            <span>LIHAT BUKU BEST SELLER</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

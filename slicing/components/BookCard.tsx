import React from "react";
import { Book } from "../types";
import { Star, ShoppingBag, BookOpen } from "lucide-react";

interface BookCardProps {
  book: Book;
  onAddToCart: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onAddToCart }) => {
  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="bg-white rounded-xl shadow-xs border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col group h-full">
      {/* Book Cover Container */}
      <div className={`relative h-48 bg-gradient-to-br ${book.coverGradient} p-3 flex flex-col justify-between overflow-hidden shadow-inner`}>
        {/* Book Spine Simulation */}
        <div className={`w-2.5 h-full absolute left-0 top-0 bottom-0 ${book.spineColor} shadow-md opacity-80`} />
        
        {/* Top Badges */}
        <div className="flex items-center justify-between z-10 pl-2">
          {book.tag ? (
            <span className="bg-amber-400 text-gray-900 text-[9px] font-black px-1.5 py-0.5 rounded tracking-wide uppercase">
              {book.tag}
            </span>
          ) : (
            <span className="text-[9px] text-white/80 font-bold tracking-wide uppercase">
              {book.category}
            </span>
          )}

          {book.discountPercent > 0 && (
            <span className="bg-[#e8281e] text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm">
              -{book.discountPercent}%
            </span>
          )}
        </div>

        {/* Decorative Cover Design */}
        <div className="relative z-10 pl-2">
          <BookOpen className="w-6 h-6 text-white/40 mb-1" />
          <h4 className="text-[11px] font-bold text-white leading-tight line-clamp-2 drop-shadow-xs">
            {book.title}
          </h4>
          {book.author && (
            <p className="text-[9px] text-white/70 mt-1 line-clamp-1 italic">
              {book.author}
            </p>
          )}
        </div>

        {/* Subtle Watermark Logo */}
        <div className="absolute right-[-10px] bottom-[-10px] text-white/10 text-6xl font-black pointer-events-none uppercase">
          DS
        </div>
      </div>

      {/* Book Information Body */}
      <div className="p-3 flex flex-col justify-between flex-1">
        <div>
          {/* Star Rating & Sold Count */}
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < book.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-gray-400 font-medium">
              Terjual {book.soldCount}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xs font-semibold text-gray-800 group-hover:text-[#1e3a5f] transition line-clamp-2 leading-snug">
            {book.title}
          </h3>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-3 pt-2 border-t border-gray-100">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs font-bold text-[#e8281e]">
                {formatRupiah(book.price)}
              </p>
              <p className="text-[10px] text-gray-400 line-through">
                {formatRupiah(book.originalPrice)}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(book);
            }}
            className="mt-2.5 w-full bg-[#1e3a5f] hover:bg-[#e8281e] text-white text-xs py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-colors duration-200 shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Beli Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
};

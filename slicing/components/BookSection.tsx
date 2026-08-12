import React from "react";
import { Book } from "../types";
import { BookCard } from "./BookCard";
import { ChevronRight } from "lucide-react";

interface BookSectionProps {
  title: string;
  subtitle?: string;
  books: Book[];
  onAddToCart: (book: Book) => void;
  sectionId?: string;
}

export const BookSection: React.FC<BookSectionProps> = ({
  title,
  subtitle,
  books,
  onAddToCart,
  sectionId,
}) => {
  return (
    <section id={sectionId} className="scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 gap-2 pb-2 border-b border-gray-200">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-[#1e3a5f] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-0.5 font-medium">
              {subtitle}
            </p>
          )}
        </div>
        <a
          href="#katalog"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#e8281e] hover:text-red-700 hover:underline transition self-start sm:self-auto"
        >
          <span>LIHAT SEMUA</span>
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
};

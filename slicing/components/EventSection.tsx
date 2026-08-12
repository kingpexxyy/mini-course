import React from "react";
import { eventItems } from "../data/events";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";

export const EventSection: React.FC = () => {
  return (
    <section className="scroll-mt-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-[#1e3a5f]" />
          <h2 className="text-lg sm:text-xl font-black text-[#1e3a5f] tracking-tight">
            Event & Kabar Deepublish Store
          </h2>
        </div>
        <a
          href="#blog"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#e8281e] hover:underline"
        >
          <span>Lihat Semua</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {eventItems.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden hover:shadow-lg transition duration-300 group flex flex-col justify-between"
          >
            {/* Header Banner */}
            <div className={`h-40 bg-gradient-to-br ${item.imageBg} p-4 flex flex-col justify-between relative overflow-hidden`}>
              <span className="inline-flex items-center gap-1 bg-black/40 text-white text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-xs self-start">
                <Calendar className="w-3 h-3" />
                <span>{item.date}</span>
              </span>

              <span className="text-white/30 text-5xl font-black uppercase pointer-events-none absolute right-2 bottom-0">
                EVENT
              </span>
            </div>

            {/* Body */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#e8281e] uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-gray-800 group-hover:text-[#1e3a5f] transition leading-snug mt-1 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2 line-clamp-3 leading-relaxed">
                  {item.snippet}
                </p>
              </div>

              <a
                href="#read-more"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1e3a5f] group-hover:text-[#e8281e] transition self-start"
              >
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

import React from "react";
import { Phone, Clock, MessageSquare } from "lucide-react";

export const TopBar: React.FC = () => {
  return (
    <div className="bg-[#1e3a5f] text-gray-200 text-xs py-2 border-b border-blue-900/50">
      <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-4 text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-300" />
            <span>Jam Pelayanan: Senin–Jumat 08.00–17.00 WIB</span>
          </span>
          <span className="hidden md:inline text-blue-400">|</span>
          <span className="hidden md:flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-green-400" />
            <span>CS Retail: <strong>0815-1989-7193</strong> (WA)</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <a
            href="https://wa.me/6281519897193"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-2.5 py-0.5 rounded transition text-[11px]"
          >
            <MessageSquare className="w-3 h-3" />
            <span>Hubungi CS via WA</span>
          </a>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { Truck, ShieldCheck, CreditCard, RotateCcw } from "lucide-react";

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Truck,
      title: "Pengiriman Cepat",
      desc: "Ke seluruh Indonesia via JNE, J&T, & SiCepat",
      bgColor: "bg-blue-50 text-blue-700",
    },
    {
      icon: ShieldCheck,
      title: "100% Buku Original",
      desc: "Langsung dari Penerbit Deepublish Yogyakarta",
      bgColor: "bg-emerald-50 text-emerald-700",
    },
    {
      icon: CreditCard,
      title: "Pembayaran Mudah",
      desc: "Transfer Bank, QRIS, & COD Bayar Tempat",
      bgColor: "bg-purple-50 text-purple-700",
    },
    {
      icon: RotateCcw,
      title: "Garansi Retur 100%",
      desc: "Bebas retur jika terjadi kerusakan atau kesalahan",
      bgColor: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {features.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-xl p-4 flex items-center gap-3.5 border border-gray-100 shadow-xs hover:shadow-md transition duration-200"
        >
          <div className={`p-3 rounded-xl ${item.bgColor} shrink-0`}>
            <item.icon className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#1e3a5f]">{item.title}</h4>
            <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

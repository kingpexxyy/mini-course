import Image from "next/image";

const tips = [
  { id: 1, title: "10 Tips Memilih Domain yang Bagus untuk Bisnis Online", category: "Tips", author: "Rina Wati", date: "20 Juni 2026" },
  { id: 2, title: "Cara Mempercepat Loading Website WordPress di 2026", category: "Tips", author: "John Doe", date: "17 Juni 2026" },
  { id: 3, title: "Tips Keamanan Website: Hindari Serangan Hacker", category: "Tips", author: "Budi Santoso", date: "14 Juni 2026" },
  { id: 4, title: "Cara Backup Website Secara Otomatis dengan cPanel", category: "Tips", author: "Siti Aminah", date: "11 Juni 2026" },
  { id: 5, title: "Tips Memilih Hosting yang Tepat untuk Toko Online", category: "Tips", author: "Dedi Kurniawan", date: "8 Juni 2026" },
  { id: 6, title: "Optimasi SEO On-Page untuk Pemula: Mulai dari Mana?", category: "Tips", author: "Jane Smith", date: "5 Juni 2026" },
];

export default function TipsPage() {
  return (
    <div>
      <div className="md:px-20 px-8 pt-10 pb-4 bg-white">
        <div className="text-lg text-blue-500">Blog</div>
        <div className="text-2xl font-bold text-black">Tips & Trik</div>
        <p className="text-gray-500 text-sm mt-1">Tips berguna seputar website, hosting, dan domain</p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 md:px-20 px-8 py-6 bg-white">
        {tips.map((item) => (
          <div key={item.id} className="drop-shadow-lg rounded-lg bg-white overflow-hidden hover:-translate-y-1 transition-transform duration-300 flex gap-4 p-4">
            <Image src="/images/blog1.webp" alt={item.title} width={100} height={100} className="w-24 h-24 object-cover rounded-lg shrink-0" />
            <div>
              <div className="text-xs text-blue-500 mb-1">{item.category}</div>
              <div className="text-sm font-bold text-black line-clamp-2 leading-snug">{item.title}</div>
              <div className="flex gap-3 text-xs mt-2 text-gray-400">
                <span>{item.author}</span>
                <span>·</span>
                <span>{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

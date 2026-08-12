const videos = [
  { id: 1, title: "Cara Daftar Domain .com di DomaiNesia — Tutorial Lengkap", durasi: "12:34", views: "8.2rb", tanggal: "20 Juni 2026" },
  { id: 2, title: "Install WordPress di Hosting Hanya 5 Menit", durasi: "5:21", views: "14rb", tanggal: "17 Juni 2026" },
  { id: 3, title: "Setting Email Bisnis dengan Domain Sendiri", durasi: "9:45", views: "6.5rb", tanggal: "14 Juni 2026" },
  { id: 4, title: "Cara Migrasi Website ke Hosting Baru Tanpa Down", durasi: "18:02", views: "4.1rb", tanggal: "11 Juni 2026" },
  { id: 5, title: "Tutorial Membuat Landing Page dengan Elementor", durasi: "22:17", views: "11rb", tanggal: "8 Juni 2026" },
  { id: 6, title: "Cara Pasang SSL Gratis di cPanel DomaiNesia", durasi: "7:58", views: "9.3rb", tanggal: "5 Juni 2026" },
];

export default function VideoPage() {
  return (
    <div>
      <div className="md:px-20 px-8 pt-10 pb-4 bg-white">
        <div className="text-lg text-blue-500">Tutorial</div>
        <div className="text-2xl font-bold text-black">Video Tutorial</div>
        <p className="text-gray-500 text-sm mt-1">Belajar lebih mudah lewat video panduan step-by-step</p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 md:px-20 px-8 py-6 bg-white">
        {videos.map((item) => (
          <div key={item.id} className="drop-shadow-lg rounded-xl bg-white overflow-hidden hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">
            <div className="relative w-full h-44 bg-gray-800 flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-900/60" />
              <div className="relative z-10 w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-blue-600 border-b-[10px] border-b-transparent ml-1" />
              </div>
              <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                {item.durasi}
              </span>
            </div>
            <div className="p-4">
              <div className="text-sm font-bold text-black line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                {item.title}
              </div>
              <div className="flex justify-between text-xs mt-2 text-gray-400">
                <span>{item.views} ditonton</span>
                <span>{item.tanggal}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const panduan = [
  {
    id: 1,
    title: "Cara Membeli Domain di DomaiNesia",
    desc: "Langkah demi langkah cara registrasi dan pembayaran domain baru di DomaiNesia.",
    icon: "🌐",
    tag: "Domain",
  },
  {
    id: 2,
    title: "Cara Order Hosting di DomaiNesia",
    desc: "Tutorial lengkap memilih paket hosting dan proses pemesanan hingga aktif.",
    icon: "🖥️",
    tag: "Hosting",
  },
  {
    id: 3,
    title: "Cara Install WordPress via cPanel",
    desc: "Install WordPress hanya dengan beberapa klik menggunakan Softaculous di cPanel.",
    icon: "⚙️",
    tag: "WordPress",
  },
  {
    id: 4,
    title: "Cara Membuat Email Bisnis dengan Domain Sendiri",
    desc: "Panduan setting email profesional menggunakan domain kamu sendiri.",
    icon: "📧",
    tag: "Email",
  },
  {
    id: 5,
    title: "Cara Pasang SSL Gratis di Website",
    desc: "Aktifkan HTTPS gratis di website kamu menggunakan Let's Encrypt via cPanel.",
    icon: "🔒",
    tag: "Keamanan",
  },
  {
    id: 6,
    title: "Cara Migrasi Website ke DomaiNesia",
    desc: "Pindahkan website dari hosting lain ke DomaiNesia tanpa kehilangan data.",
    icon: "🔄",
    tag: "Migrasi",
  },
  {
    id: 7,
    title: "Cara Mengelola File di File Manager cPanel",
    desc: "Upload, edit, dan kelola file website kamu langsung dari browser.",
    icon: "📁",
    tag: "cPanel",
  },
  {
    id: 8,
    title: "Cara Backup dan Restore Website",
    desc: "Lindungi data website kamu dengan backup rutin dan cara restore jika terjadi masalah.",
    icon: "💾",
    tag: "Backup",
  },
];

const tagColor: Record<string, string> = {
  Domain: "bg-blue-100 text-blue-600",
  Hosting: "bg-indigo-100 text-indigo-600",
  WordPress: "bg-cyan-100 text-cyan-600",
  Email: "bg-green-100 text-green-600",
  Keamanan: "bg-red-100 text-red-600",
  Migrasi: "bg-orange-100 text-orange-600",
  cPanel: "bg-purple-100 text-purple-600",
  Backup: "bg-yellow-100 text-yellow-600",
};

export default function PanduanPage() {
  return (
    <div>
      <div className="md:px-20 px-8 pt-10 pb-4 bg-white">
        <div className="text-lg text-blue-500">Dokumentasi</div>
        <div className="text-2xl font-bold text-black">Panduan Pengguna</div>
        <p className="text-gray-500 text-sm mt-1">Panduan lengkap penggunaan layanan DomaiNesia</p>
      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 md:px-20 px-8 py-6 bg-white">
        {panduan.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${tagColor[item.tag]}`}>
              {item.tag}
            </span>
            <div className="text-sm font-bold text-black mt-2 group-hover:text-blue-600 transition-colors leading-snug">
              {item.title}
            </div>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{item.desc}</p>
            <a href="#" className="mt-3 inline-block text-xs text-blue-500 font-semibold hover:underline">
              Baca panduan →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

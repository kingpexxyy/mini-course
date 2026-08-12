import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <div>
      {/* Bagian Hero */}
      <div className="flex md:flex-row flex-col justify-between md:px-20 px-8 bg-gradient-to-b from-[#009eed] to-[#00aeef] w-full py-12 md:py-20">
        <div className="flex flex-col justify-center items-start gap-4 md:w-1/2 w-full">
          <h1 className="text-3xl font-bold text-white">Selamat datang di Domainesia</h1>
          <p className="text-white">Temukan domain impianmu di sini dengan harga yang kompetitif</p>
        </div>
        <div className="md:w-1/2 w-full flex justify-center mt-8 md:mt-0">
          <Image
            src="/images/ilustrasi-domainesia.svg"
            alt="Domainesia Hero" 
            width={450} 
            height={250}
          />
        </div>
      </div>

      {/* Bagian Judul Artikel */}
      <div className="flex justify-between items-center md:px-20 px-8 pt-10 w-full bg-white">
        <div>
          <div className="text-lg text-blue-500">Artikel</div>
          <div className="text-xl font-bold text-black">Berita Pilihan</div>
        </div>
        <Link href="/berita" className="px-5 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition text-sm font-semibold">
          Lainnya
        </Link>
      </div>

      {/* Bagian List Artikel */}
      <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 md:px-20 px-8 py-10 bg-white">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="drop-shadow-lg rounded-lg bg-white overflow-hidden">
            {/* Foto di-pasin dengan w-full h-48 dan object-cover */}
            <Image
              className="w-full h-48 object-cover"
              src="/images/blog1.webp"
              alt="Artikel"
              width={300}
              height={200}
            />
            <div className="p-4">
              <div className="text-sm text-blue-500 mb-1">Berita</div>
              <div className="text-lg font-bold text-black line-clamp-2">Supabase: Solusi Open-Source untuk Backend Aplikasi Modern</div>
              <div className="flex justify-between text-black mt-4 text-xs">
                <div className="text-gray-500">Oleh John Doe</div>
                <div className="text-gray-500">21 June 2026</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

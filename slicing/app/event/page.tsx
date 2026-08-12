import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { events } from "../lib/data";

export default function EventPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Event Deepublish Store</h1>
          <p className="text-sm text-gray-500 mt-1">Kegiatan & berita terbaru dari Deepublish Store</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.title} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="h-48 bg-gray-100 overflow-hidden">
                <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <p className="text-[10px] text-gray-400 mb-2">{event.date}</p>
                <h3 className="text-sm font-bold text-gray-800 leading-snug hover:text-[#e8281e] cursor-pointer">
                  {event.title}
                </h3>
                <a href="#" className="mt-3 inline-block text-xs text-[#1e3a5f] font-bold hover:text-[#e8281e]">
                  Baca selengkapnya →
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

'use client'
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="md:px-20 px-8 py-4 bg-gray-100">
      <div className="flex justify-between items-center gap-10">
        <Link href="/">
          <Image
            src="/images/logo-domainesia.svg"
            alt="Logo Domainesia"
            className="h-8 w-auto"
            width={180}
            height={37}
          />
        </Link>
        <div className="hidden md:block flex-1 max-w-xl">
          <input type="text" className="w-full rounded-full px-6 py-2 border border-gray-400" placeholder="Searching ..." />
        </div>
        
        <Image src="/images/burger-icon.svg"
          onClick={() => setIsOpened(!isOpened)}
          alt="Menu Icon"
          className="md:hidden block cursor-pointer"
          width={24}
          height={24}
        />
        
        <div className="md:flex hidden gap-5 justify-between items-center text-sm font-semibold text-gray-700">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link href="/berita" className="hover:text-blue-600 transition-colors">Berita</Link>
          <Link href="/tips" className="hover:text-blue-600 transition-colors">Tips</Link>
          <Link href="/ebook" className="hover:text-blue-600 transition-colors">Ebook</Link>
          <Link href="/video" className="hover:text-blue-600 transition-colors">Video</Link>
          <Link href="/panduan" className="hover:text-blue-600 transition-colors">Panduan</Link>
          <div className="flex gap-2 ml-4">
            <Image src="/images/fb.svg" alt="Facebook" width={20} height={20} className="cursor-pointer" />
            <Image src="/images/youtube.svg" alt="Youtube" width={20} height={20} className="cursor-pointer" />
          </div>
        </div>
      </div>
      
      {/* Menu kalau di klik dari HP */}
      {isOpened && (
        <div className="md:hidden flex flex-col mt-4 bg-white p-4 rounded shadow">
          <Link href="/" className="py-2 text-gray-700 hover:text-blue-600">Home</Link>
          <Link href="/berita" className="py-2 text-gray-700 hover:text-blue-600">Berita</Link>
          <Link href="/tips" className="py-2 text-gray-700 hover:text-blue-600">Tips</Link>
          <Link href="/ebook" className="py-2 text-gray-700 hover:text-blue-600">Ebook</Link>
          <Link href="/video" className="py-2 text-gray-700 hover:text-blue-600">Video</Link>
          <Link href="/panduan" className="py-2 text-gray-700 hover:text-blue-600">Panduan</Link>
        </div>
      )}
    </div>
  );
}

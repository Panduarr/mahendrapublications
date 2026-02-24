"use client";
import { Fullscreen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function IndexingMarquee() {
  return (
    <div className="overflow-hidden whitespace-nowrap  bg-white p-5">
        <h2 className="text-3xl text-center mb-4 font-sans">Indexing</h2>
      <div className="flex lg:w-[150%] w-[400%]   animate-marquee gap-10 px-6">
        
        <Image
          src="/images/indexing.jpg"
          alt="Indexing and Abstracting Services"
          width={2000}
          height={120}
          className="h-20 w-auto object-contain"
          priority
        />
        <Image
          src="/images/indexing.jpg"
          alt="Indexing and Abstracting Services"
          width={2000}
          height={120}
          className="h-20 w-auto object-contain"
          priority
        />
      </div>
    </div>
  );
}

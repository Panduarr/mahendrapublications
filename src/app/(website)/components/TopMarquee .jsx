"use client";

import Link from "next/link";

export default function TopMarquee() {
  return (
    <div className="overflow-hidden whitespace-nowrap  bg-white p-5">
      <div className="flex w-max animate-marquee gap-10 px-6  bg-[linear-gradient(73deg,rgb(244,67,54),rgb(255,87,34),rgb(255,152,0))] bg-clip-text text-transparent font-semibold font-sans">
        
        <Link href="#" className="hover:underline">
          ++ Explore full text of IJASE in Google Scholar ++ 
        </Link>

        <span>|</span>

        <Link href="#" className="hover:underline">
           ++ Explore Google Citations ++ 
        </Link>

        <span>|</span>

        <span> Scopus Indexed Journal</span>

        <span>|</span>

        {/* duplicate content for smooth loop */}
        <Link href="#" className="hover:underline">
          ++ Explore full text of IJASE in Google Scholar ++
        </Link>

        <span>|</span>

        <Link href="#" className="hover:underline">
          ++ Explore Google Citations ++
        </Link>

        <span>|</span>

        <span>Scopus Indexed Journal</span>
      </div>
    </div>
  );
}
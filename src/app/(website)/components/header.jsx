"use client";
import Image from "next/image";
import React from "react";

function Header() {
  return (
    <div className="relative bg-[#000fa5] py-3 cursor-pointer overflow-hidden">
      
      {/* MAIN CONTAINER */}
      <div className="flex items-center">
        
        {/* LOGO */}
        <div className="relative w-[25%] sm:w-[20%] lg:w-[13%] pl-2">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={200}
            height={120}
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        {/* TEXT BLOCK */}
        <div
          className=" absolute top-3 sm:top-8 lg:top-5 left-[23%] sm:left-[18%] lg:left-[12%] text-left "
        >
          {/* TITLE */}
          <h1 className="text-white font-bold font-sans leading-tight text-[14px] sm:text-[15px] lg:text-3xl">
            International Journal of Advanced Computing and Engineering Sciences
          </h1>

          {/* ISSN */}
          <div className="text-[#FFD700] font-bold flex gap-2 lg:gap-5 text-[8px] sm:text-[10px] lg:text-[16px] px-8 lg:px-20">
            <span>ISSN 2349-5359 (Online)</span>
            <span>ISSN 2454-9967 (Print)</span>
          </div>

          {/* FOOTER TEXT */}
          <div className="text-white font-bold flex gap-2 lg:gap-5 text-[8px] sm:text-[10px] lg:text-[16px] px-8 lg:px-20">
            <span>A Peer Reviewed Journal</span>
            <span>info@amritasai.org.in</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Header;
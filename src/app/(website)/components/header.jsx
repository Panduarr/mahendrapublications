"use client";
import Image from "next/image";
import React from "react";

function Header() {
  return (
    <div className="flex lg:flex-row flex-col lg:gap-25 justify-around bg-[#000fa5] py-4 px-5 cursor-pointer">
      <div className="relative w-full lg:w-[89%] h-15 lg:h-auto">
        <Image
          src="/images/ijase_logo_left.png"
          alt="Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div className="relative w-full lg:w-[15%] h-10 lg:h-25">
        <Image
          src="/images/ijase_logo_right.png"
          alt="Logo"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}

export default Header;

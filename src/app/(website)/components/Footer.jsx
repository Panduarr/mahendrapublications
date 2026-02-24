"use client"
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a1fb8] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row gap-3 lg:gap-10">
          {/* LEFT LINKS */}
          <div className="w-full lg:w-1/5 space-y-3 text-[13px] text-center lg:text-left">
            <Link href="#" className="block hover:underline">
              Editorial Board
            </Link>
            <Link href="#" className="block hover:underline">
              Current Issue
            </Link>
            <Link href="#" className="block hover:underline">
              Archive
            </Link>
            <Link href="#" className="block hover:underline">
              Submit Article
            </Link>
            <Link href="#" className="block hover:underline">
              Guidelines
            </Link>
          </div>

          {/* CENTER ADDRESS */}
          <div className="w-full lg:w-[20%] text-[15px] leading-relaxed text-center lg:text-left">
            <p className="font-semibold mb-2 hover:underline">
              Mahendra Publications
            </p>
            <div className="hover:underline">
              <p>Salem–Tiruchengode Highway,</p>
              <p>Mahendrapuri, Mallasamudram,</p>
              <p>Namakkal – 637503,</p>
              <p>Tamilnadu, India.</p>
            </div>
          </div>

          {/* RIGHT BRAND */}
          <div className="relative w-full lg:w-[70%] overflow-hidden">
            <div className="flex items-start relative">
              {/* LOGO */}
              <div className="relative w-[26%] sm:w-[22%] lg:w-[20%] pl-2 flex-shrink-0">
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
                className=" absolute top-1.5 sm:top-6 lg:top-4 left-[24%] sm:left-[20%] lg:left-[18%] text-left max-w-full"
              >
                {/* TITLE */}
                <h1
                  className=" text-white font-bold font-sans leading-tight text-[14px] sm:text-[18px] lg:text-xl "
                >
                  International Journal of Advanced Computing and Engineering
                  Sciences
                </h1>

                {/* ISSN */}
                <div
                  className=" text-[#FFD700] font-bold flex gap-4 text-[9px] sm:text-[12px] lg:text-[16px] mt-1 px-4 lg:px-8"
                >
                  <span>ISSN 2349-5359 (Online)</span>
                  <span>ISSN 2454-9967 (Print)</span>
                </div>

                {/* SUB LINE */}
                <div
                  className=" text-white font-bold flex gap-6 text-[9px] sm:text-[12px] lg:text-[16px] mt-0.5 px-4 lg:px-8 "
                >
                  <span>A Peer Reviewed Journal</span>
                  <span>info@amritasai.org.in</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LICENSE ROW */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 text-[13px] sm:text-[14px] lg:text-[16px] text-center lg:text-left mt-4">
          <p>
            The publication is licensed under a Creative Commons Attribution 4.0
            International License (CC BY)
          </p>
          <Image
            src="/images/warning.png"
            alt="Creative Commons License"
            width={120}
            height={40}
          />
        </div>

        {/* FINAL ROW */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mt-2 text-[14px] text-center">
          {/* <a href="mailto:ijase@mahendrapublications.com" className="underline">
            ijase@mahendrapublications.com
          </a> */}
          <a href="info@amritasai.org.in" className="underline">
            info@amritasai.org.in
          </a>
          <span>© Copyright; All Right Reserved 2025,AmritaSai</span>
        </div>
      </div>
    </footer>
  );
}

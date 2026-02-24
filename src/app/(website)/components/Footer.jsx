import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a1fb8] text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row gap-10">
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
          <div className="w-full lg:w-1/3 text-[15px] leading-relaxed text-center lg:text-left ">
            <p className="font-semibold mb-2 block hover:underline">
              Mahendra Publications
            </p>
            <div className="block hover:underline">
              <p>Salem–Tiruchengode Highway,</p>
              <p>Mahendrapuri, Mallasamudram,</p>
              <p>Namakkal – 637503,</p>
              <p>Tamilnadu, India.</p>
            </div>
          </div>

          {/* RIGHT BRAND */}
          <div className="w-full h-auto">
            <Image
              src="/images/ijase_logo_left.png"
              alt="Mahendra Publications"
              width={2000}
              height={60}
              className="w-full h-auto"
            />
          </div>
        </div>

        <div />

        {/* LICENSE ROW */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 text-[16px] text-center lg:text-left">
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
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mt-4 text-[15px] text-center">
          <a href="mailto:ijase@mahendrapublications.com" className="underline">
            ijase@mahendrapublications.com
          </a>
          <a href="mailto:ijasemp@gmail.com" className="underline">
            ijasemp@gmail.com
          </a>
          <span>© {new Date().getFullYear()} Mahendra Publications</span>
        </div>
      </div>
    </footer>
  );
}

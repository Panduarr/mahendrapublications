import { Freckle_Face } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaLinkedinIn } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoMdShare } from "react-icons/io";

export default function JournalPage() {
  return (
    <>
      <main className="max-w-7xl mx-auto pb-6">
        {/* MAIN FLEX */}
        <div className="flex flex-col lg:flex-row gap-2 px-5 lg:px-0">
          {/* ========== LEFT SIDEBAR ========== */}
          <div className="lg:w-[40%] space-y-3 order-1 lg:max-h-[400px] ">
            <div>
              <Link href="#">
                <img
                  src="/images/submit.gif"
                  alt="Submit Paper Here"
                  className="w-full rounded"
                />
              </Link>
            </div>

            <div className="border bg-white flex justify-center p-2">
              <Image
                src="/images/scopus.png"
                alt="Scopus"
                width={220}
                height={220}
                className="w-full h-40"
              />
            </div>

            <div className=" bg-white flex justify-center">
              <Image
                src="/images/cfp.jpg"
                alt="CFP"
                width={320}
                height={220}
                className="w-full h-20"
              />
            </div>
          </div>

          {/* ========== CENTER CONTENT ========== */}
          <div className="w-full lg:w-[60%]  bg-white order-2 relative lg:max-h-[355px]">
            <Image
              src="/images/banner_bg.jpg"
              alt="Journal Banner"
              width={800}
              height={0}
              className="w-full lg:h-full object-cover"
            />

            {/* CONTENT (absolute only on desktop) */}
            <div className=" static lg:absolute   lg:inset-x-0 lg:top-[160px]  bg-white/95 px-4 py-3">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                About the journal
              </h2>

              <p className="text-gray-700 text-sm leading-relaxed text-justify">
                As the very name indicates, International Journal of Advanced
                Science and Engineering is a journal across the world. The main
                intention behind the journal is to cater to the specific needs
                of industrial professionals, academicians and researchers in the
                fields of Science and Technology. IJASE publishes articles,
                reviews and letters to the editors pertaining to the fields of
                Science, Engineering and Technology.
                <Link
                  href="#"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Find out more
                </Link>
              </p>
            </div>
          </div>

          {/* ========== RIGHT SIDEBAR (EDITOR) ========== */}
          <div className="w-full lg:max-w-[20%] space-y-4 order-3 ">
            <div className="border bg-[#fafafa] px-4 py-6 text-center max-h-[500px]">
              <h3 className="font-semibold text-sm">Editor-in-Chief</h3>

              <p className="text-blue-700 font-bold text-lg mt-1">
                Dr. V. Aroulmoji
              </p>

              <div className="text-sm mt-3 space-y-1">
                <p>Print ISSN : 2454-9967</p>
                <p>Online ISSN : 2349-5359</p>
                <p>Frequency : Quarterly</p>
              </div>

              <div className="mt-4 text-blue-600 font-semibold">
                Impact Factor
                <div>2.75</div>
              </div>

              <div className="mt-3 text-blue-600 font-semibold">
                CiteScore
                <div>0.6</div>
              </div>

              <div className="flex justify-center gap-3 mt-4">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  <FaFacebook />
                </span>
                <span className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <IoLogoWhatsapp />
                </span>
                <span className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center">
                  <FaLinkedinIn />
                </span>
                <span className="w-8 h-8 rounded-full bg-green-400 text-white flex items-center justify-center">
                  <IoMdShare />
                </span>
              </div>
            </div>
          </div>

          {/* ========== FAR RIGHT LOGOS ========== */}
          <div className="w-full lg:w-[20%] space-y-2 order-4  grid grid-rows-4 max-h-[350px]">
            <div className="border bg-white p-1 flex justify-center ">
              <Image
                src="/images/googlesch.jpg"
                alt="Google Scholar"
                width={120}
                height={70}
                className="w-full h-auto"
              />
            </div>

            <div className="border bg-white p-1 flex justify-center">
              <Image
                src="/images/academia.jpg"
                alt="Academia"
                width={120}
                height={70}
                className="w-full h-auto"
              />
            </div>

            <div className=" bg-white flex justify-center">
              <Image
                src="/images/scentific.jpg"
                alt="Scientific"
                width={100}
                height={70}
                className="w-full h-auto lg:h-20"
              />
            </div>

            <div className="border bg-white p-3 flex justify-center">
              <Image
                src="/images/doi.jpg"
                alt="DOI"
                width={120}
                height={70}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </main>
      <InfoSection />
    </>
  );
}

function InfoSection() {
  return (
    <section className="bg-[#e8eaee] py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* ================= Publication Ethics ================= */}
          <div className="bg-white border shadow-sm">
            <Image
              src="/images/ethics.jpg"
              alt="Publication Ethics"
              width={400}
              height={220}
              className="w-full h-[160px] object-cover"
            />

            <div className="p-4">
              <h3 className="inline-block px-3 py-1 text-xl font-semibold mb-3">
                Publication Ethics
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed">
                All manuscripts are subject to peer review and are expected to
                meet the stipulated standards of academic excellence. Once
                approved by the editor, the manuscripts will be sent to
                peer-reviewers, and the identity of the peer viewers remains
                confidential. If necessary our research integrity team will
                resort to the reviewers outside our panel.
              </p>

              <Link
                href="#"
                className="inline-block mt-3 text-blue-600 text-sm hover:underline"
              >
                Read More...
              </Link>
            </div>
          </div>

          {/* ================= Why to Publish ================= */}
          <div className="bg-white border shadow-sm">
            <Image
              src="/images/publish.jpg"
              alt="Why to publish with us"
              width={400}
              height={220}
              className="w-full h-[160px] object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2">
                Why to publish with us...
              </h3>

              <p className="text-sm text-gray-700 leading-relaxed">
                IJASE is a reputed journal across the world and it is dedicated
                to publish genuine and original scientific research articles,
                review papers and short communications. To screen un-ethical
                practices involved in the paper the journal has a top rated
                Editorial Board Members and top-notched review team. The review
                process is unbelievably short...
              </p>

              <Link
                href="#"
                className="inline-block mt-3 text-blue-600 text-sm hover:underline"
              >
                Read More...
              </Link>
            </div>
          </div>

          {/* ================= Archives ================= */}
          <div className="bg-white border shadow-sm">
            <Image
              src="/images/archive.jpg"
              alt="Archives"
              width={400}
              height={220}
              className="w-full h-[160px] object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-3">Archives</h3>
              <div className="relative h-[200px] overflow-hidden">
                <ul className="animate-scrollY space-y-1 text-sm text-gray-700 space-y-1">
                  <li>Volume - 1, Issue1</li>
                  <li>Volume - 1, Issue2</li>
                  <li>Volume - 1, Issue3</li>
                  <li>Volume - 1, Issue4</li>
                  <li>Volume - 10, Issue1</li>
                  <li>Volume - 10, Issue2</li>
                  <li>Volume - 10, Issue3</li>
                  <li>Volume - 10, Issue4</li>
                  <li>Volume - 11, Issue1</li>
                  <li>Volume - 11, Issue2</li>
                  <li>Volume - 11, Issue3</li>
                  <li>Volume - 11, Issue4</li>
                  {/* Duplicate for seamless scroll  */}
                  <li>Volume - 1, Issue1</li>
                  <li>Volume - 1, Issue2</li>
                  <li>Volume - 1, Issue3</li>
                  <li>Volume - 1, Issue4</li>
                  <li>Volume - 10, Issue1</li>
                  <li>Volume - 10, Issue2</li>
                  <li>Volume - 10, Issue3</li>
                  <li>Volume - 10, Issue4</li>
                  <li>Volume - 11, Issue1</li>
                  <li>Volume - 11, Issue2</li>
                  <li>Volume - 11, Issue3</li>
                  <li>Volume - 11, Issue4</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ================= Articles in Press ================= */}
          <div className="bg-white border shadow-sm">
            <Image
              src="/images/q4.jpg"
              alt="Articles in Press"
              width={400}
              height={220}
              className="w-full h-[160px] object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-3">Articles in Press</h3>
              <div className="relative h-[200px]  overflow-hidden">
                <ul className="animate-scrollY space-y-1 text-sm text-gray-700 space-y-3">
                  <li>
                    Design and Analysis of Hybrid Natural Fiber Composites: A
                    Combined FEA and Experimental Approach
                  </li>
                  <li>
                    Comparative Evaluation of Machine Learning Algorithms for
                    IoT-Based Human Activity Recognition
                  </li>
                  <li>
                    Comparative Evaluation of Growth, Survival and Biochemical
                    Composition of...
                  </li>
                  {/* dublicate  */}
                  <li>
                    Design and Analysis of Hybrid Natural Fiber Composites: A
                    Combined FEA and Experimental Approach
                  </li>
                  <li>
                    Comparative Evaluation of Machine Learning Algorithms for
                    IoT-Based Human Activity Recognition
                  </li>
                  <li>
                    Comparative Evaluation of Growth, Survival and Biochemical
                    Composition of...
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Search, Menu, X, ChevronDown } from "lucide-react";

/* ---------- DATA (UNCHANGED) ---------- */

const submitArticleLinks = [
  { label: "Submission Guidelines", href: "#" },
  { label: "Submit Article", href: "#" },
  { label: "Copyright Form", href: "#" },
  { label: "Covering Letter", href: "#" },
];

const guidelinesLinks = [
  { label: "Aims & Scope", href: "#" },
  { label: "Guidelines", href: "#" },
  { label: "Publication Ethics", href: "#" },
  { label: "Peer Review Process", href: "#" },
  { label: "Plagiarism", href: "#" },
  { label: "Open Access Policy", href: "#" },
  { label: "Publishing Charges", href: "#" },
];

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Editorial Board", href: "#" },
  { label: "Current Issue", href: "#" },
  { label: "Special Issue", href: "#" },
  { label: "Archive", href: "#" },
  { label: "Submit Article", dropdown: submitArticleLinks },
  { label: "Guidelines", dropdown: guidelinesLinks },
  { label: "Contact Us", href: "#" },
];

/* ---------- COMPONENT ---------- */

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <nav className="bg-[#5360dc] text-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* MOBILE HEADER */}
        <div className="flex items-center justify-between py-3 lg:hidden">
          <span className="font-semibold text-lg">Menu</span>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex flex-wrap justify-around gap-6 font-sans text-base py-2">
          {navLinks.map((item, index) => (
            <li key={index} className="relative group">
              <Link href={item.href || "#"} className="hover:underline">
                {item.label}
              </Link>

              {/* Desktop Dropdown */}
              {item.dropdown && (
                <ul className="absolute left-0 top-full mt-2 bg-white text-black shadow-lg min-w-[220px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition z-20">
                  {item.dropdown.map((subItem, i) => (
                    <li key={i}>
                      <Link
                        href={subItem.href}
                        className="block px-4 py-2 hover:bg-blue-100"
                      >
                        {subItem.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

          {/* Search */}
          <li className="animate-bounce cursor-pointer">
            <Search size={20} />
          </li>

          {/* Visitors */}
          <li>No. of Visitors:</li>
        </ul>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden pb-4">
            <ul className="flex flex-col gap-2 text-base">
              {navLinks.map((item, index) => (
                <li key={index} className="border-b border-white/30">
                  {/* Parent */}
                  <button
                    className="w-full flex items-center justify-between py-2"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === index ? null : index)
                    }
                  >
                    <span>{item.label}</span>
                    {item.dropdown && <ChevronDown size={18} />}
                  </button>

                  {/* Mobile Dropdown */}
                  {item.dropdown && activeDropdown === index && (
                    <ul className="bg-white text-black rounded mb-2">
                      {item.dropdown.map((subItem, i) => (
                        <li key={i}>
                          <Link
                            href={subItem.href}
                            className="block px-4 py-2 hover:bg-blue-100"
                            onClick={() => setMenuOpen(false)}
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}

              {/* Search */}
              <li className="flex items-center gap-2 py-2">
                <Search size={18} />
                <span>Search</span>
              </li>

              {/* Visitors */}
              <li className="py-2">No. of Visitors:</li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

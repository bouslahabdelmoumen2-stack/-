"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "الرئيسية" },
    { href: "#about", label: "عنا" },
    { href: "#menu", label: "القائمة" },
    { href: "#gallery", label: "الصور" },
    { href: "#reviews", label: "آراء العملاء" },
    { href: "#reservation", label: "احجز طاولة" },
    { href: "#contact", label: "تواصل معنا" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "navbar-blur bg-black/80 shadow-lg shadow-black/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#C9A84C]">
            <Image src="/images/logo.png" alt="AfriQ Logo" fill className="object-cover" />
          </div>
          <div>
            <span
              className="text-2xl font-bold text-gold-gradient"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              AfriQ
            </span>
            <p className="text-xs text-gray-400 -mt-1">Restaurant</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6" dir="rtl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-[#C9A84C] transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA + Admin */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://wa.me/966591118292"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-sm py-2 px-5"
          >
            اطلب الآن 🛎️
          </a>
          <Link href="/admin" className="text-gray-400 hover:text-[#C9A84C] text-xs transition-colors">
            لوحة التحكم
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-6 h-0.5 bg-[#C9A84C] transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-[#C9A84C] transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-[#C9A84C] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden glass border-t border-[#C9A84C]/20 mt-1" dir="rtl">
          <div className="flex flex-col py-4 px-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-[#C9A84C] font-medium transition-colors py-1 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/966591118292"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-center mt-2"
            >
              اطلب الآن 🛎️
            </a>
            <Link href="/admin" className="text-center text-gray-400 hover:text-[#C9A84C] text-sm">
              لوحة التحكم
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

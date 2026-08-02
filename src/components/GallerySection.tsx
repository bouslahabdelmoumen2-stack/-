"use client";
import { useState } from "react";
import Image from "next/image";

const images = [
  { src: "/images/hero-bg.jpg", alt: "ديكور المطعم", caption: "أجواء المطعم" },
  { src: "/images/suya-skewers.jpg", alt: "سيريه مشوية", caption: "سيريه - المشوية الأفريقية" },
  { src: "/images/jollof-rice.jpg", alt: "جولوف رايس", caption: "جولوف رايس الأفريقي" },
  { src: "/images/egusi-soup.jpg", alt: "شوربة إيغوسي", caption: "شوربة الإيغوسي" },
  { src: "/images/kilishi.jpg", alt: "كيليشي", caption: "كيليشي اللحم الأفريقي" },
  { src: "/images/fried-plantain.jpg", alt: "دودو", caption: "دودو - الموز المقلي" },
  { src: "/images/restaurant-ambiance.jpg", alt: "صالة الطعام", caption: "صالة طعامنا المميزة" },
];

export default function GallerySection() {
  const [selected, setSelected] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <section id="gallery" className="py-24 bg-[#0D0D0D]" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-divider" />
          <span className="text-[#C9A84C] text-sm uppercase tracking-widest font-medium">معرض الصور</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            لحظات من{" "}
            <span className="text-gold-gradient">مطبخنا</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            شاهد ما يجعل تجربة AfriQ لا تُنسى — من المشويات المتقنة إلى الأجواء الدافئة
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl cursor-pointer group card-hover ${
                i === 0 ? "col-span-2 row-span-2 h-80" : "h-44"
              }`}
              onClick={() => setSelected(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-semibold text-sm glass px-3 py-1 rounded-full">
                  {img.caption}
                </p>
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 bg-[#C9A84C] rounded-full flex items-center justify-center">
                  <span className="text-black text-sm">⊕</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[60vh] rounded-2xl overflow-hidden">
              <Image src={selected.src} alt={selected.alt} fill className="object-contain" />
            </div>
            <p className="text-center text-[#C9A84C] mt-4 font-medium text-lg">{selected.caption}</p>
            <button
              onClick={() => setSelected(null)}
              className="absolute -top-4 -right-4 w-10 h-10 bg-[#C9A84C] rounded-full flex items-center justify-center text-black font-bold text-lg hover:bg-[#E8C96E] transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

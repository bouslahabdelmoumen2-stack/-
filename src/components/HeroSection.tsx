"use client";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* African pattern top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C9A84C] via-[#C05E2A] to-[#C9A84C]" />

      {/* Floating African pattern decorations */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full border border-[#C9A84C]/20 opacity-30 animate-pulse" />
      <div className="absolute bottom-32 right-16 w-48 h-48 rounded-full border border-[#C05E2A]/20 opacity-20 animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-5 w-16 h-16 rounded-full bg-[#C9A84C]/10 blur-xl" />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
        dir="rtl"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 border border-[#C9A84C]/30">
          <span className="text-[#C9A84C] text-sm">🌍</span>
          <span className="text-[#C9A84C] text-sm font-medium tracking-wider uppercase">
            أصالة أفريقيا في قلب الرياض
          </span>
          <span className="text-[#C9A84C] text-sm">🌍</span>
        </div>

        {/* Main Title */}
        <h1
          className="text-6xl md:text-8xl font-extrabold mb-4 text-gold-gradient"
          style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
        >
          AfriQ
        </h1>
        <h2
          className="text-4xl md:text-5xl font-bold text-white mb-2"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Restaurant
        </h2>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="h-px bg-gradient-to-r from-transparent to-[#C9A84C] w-24" />
          <div className="w-2 h-2 bg-[#C9A84C] rotate-45" />
          <div className="h-px bg-gradient-to-l from-transparent to-[#C9A84C] w-24" />
        </div>

        <p className="text-xl md:text-2xl text-gray-200 mb-3 font-light leading-relaxed">
          رحلة في أعماق نكهات أفريقيا الغربية الأصيلة
        </p>
        <p className="text-base text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          من سيريه المشوية على النار المكشوفة، إلى جولوف رايس الأسطوري، إلى كيليشي الأفريقي الأصيل —
          كل طبق حكاية من قلب أفريقيا وصلت إليك في الرياض
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#menu" className="btn-gold text-lg px-10 py-4">
            🍽️ اكتشف القائمة
          </a>
          <a href="#reservation" className="btn-outline-gold text-lg px-10 py-4">
            📅 احجز طاولة
          </a>
        </div>

        {/* Quick Info */}
        <div className="flex flex-wrap justify-center gap-6 mt-12">
          {[
            { icon: "⏰", text: "يومياً ٩ص - ١٢م" },
            { icon: "📍", text: "شارع خيبر، العارض، الرياض" },
            { icon: "📞", text: "+966 591 118 292" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 glass px-4 py-2 rounded-full">
              <span>{item.icon}</span>
              <span className="text-sm text-gray-300">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-[#C9A84C] tracking-widest uppercase">اسحب للأسفل</span>
        <div className="w-6 h-10 rounded-full border-2 border-[#C9A84C]/50 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#C9A84C] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}

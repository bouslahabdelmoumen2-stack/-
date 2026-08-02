"use client";
import Image from "next/image";

export default function AboutSection() {
  const stats = [
    { number: "+٢٠", label: "سنة خبرة" },
    { number: "+٥٠", label: "طبق أفريقي أصيل" },
    { number: "+١٠٠٠", label: "عميل سعيد" },
    { number: "١", label: "وجهة أفريقية في الرياض" },
  ];

  return (
    <section id="about" className="py-24 bg-[#0D0D0D] pattern-bg" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden h-[500px] shadow-2xl shadow-[#C9A84C]/10">
              <Image
                src="/images/restaurant-ambiance.jpg"
                alt="AfriQ Restaurant ambiance"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 glass p-5 rounded-xl border border-[#C9A84C]/30 shadow-xl max-w-[220px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#E8C96E] flex items-center justify-center text-2xl">
                  🏆
                </div>
                <div>
                  <p className="text-[#C9A84C] font-bold text-sm">الأفضل في الرياض</p>
                  <p className="text-gray-400 text-xs">المطعم الأفريقي الأول</p>
                </div>
              </div>
            </div>

            {/* Decorative corner */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[#C9A84C]/50 rounded-tr-2xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-[#C05E2A]/50 rounded-bl-2xl" />
          </div>

          {/* Content Side */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" style={{ margin: 0 }} />
              <span className="text-[#C9A84C] text-sm font-medium uppercase tracking-widest">قصتنا</span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              من قلب أفريقيا{" "}
              <span className="text-gold-gradient">إلى الرياض</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-4 text-base">
              أسس <strong className="text-[#C9A84C]">رضوان الفلاطة</strong> مطعم AfriQ في الرياض حاملًا معه إرث
              قبيلة الهاوسا وعشق الطعام الأفريقي الأصيل. منذ عام ١٩٩٧، وهو يُقدم تجربة طعام لا مثيل لها
              تجمع بين الأصالة الأفريقية والضيافة السعودية الكريمة.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6 text-base">
              كل طبق في مطعمنا يحمل قصة — من <strong className="text-white">سيريه</strong> المشوية بتوابل
              اليايي الأصيلة، إلى <strong className="text-white">كيليشي</strong> اللحم المجفف بالبهارات،
              إلى <strong className="text-white">جولوف رايس</strong> الأشهر في غرب أفريقيا. رحلة نكهات
              حقيقية في قلب الرياض.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#menu" className="btn-gold text-center">
                🍽️ اكتشف القائمة
              </a>
              <a
                href="https://wa.me/966591118292"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold text-center"
              >
                💬 تواصل معنا
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass p-4 rounded-xl text-center border border-[#C9A84C]/20 hover:border-[#C9A84C]/50 transition-colors"
                >
                  <p
                    className="text-3xl font-bold text-gold-gradient"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {stat.number}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

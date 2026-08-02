export default function FeaturesSection() {
  const features = [
    {
      emoji: "🌍",
      title: "أصالة أفريقية",
      desc: "كل طبق مُعد بتوابل وتقنيات طهي أفريقية أصيلة، مستوحاة من قبيلة الهاوسا العريقة",
    },
    {
      emoji: "🔥",
      title: "مشويات على النار",
      desc: "سيريه (سويا) مشوية على نار مكشوفة حقيقية، تمنحها ذلك الطعم الدخاني الفريد لا يُضاهى",
    },
    {
      emoji: "🥘",
      title: "وصفات سرية",
      desc: "خلطات توابل يايي وبهارات أفريقية سرية متوارثة عبر الأجيال، تجدها فقط في مطعم AfriQ",
    },
    {
      emoji: "🫂",
      title: "ضيافة أصيلة",
      desc: "في AfriQ، أنت ضيف عزيز. نستقبلك بدفء الضيافة الأفريقية والكرم السعودي معًا",
    },
    {
      emoji: "🌶️",
      title: "نكهات جريئة",
      desc: "تجربة لمستوى جديد من التوابل والبهارات — من الخفيف إلى الحار — كلٌ يناسب ذوقك",
    },
    {
      emoji: "🍃",
      title: "مكونات طازجة",
      desc: "نستخدم أجود المكونات الطازجة يوميًا. لا مواد حافظة، لا مكونات مجمدة — فقط الطازج",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#111] to-[#0D0D0D]" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="section-divider" />
          <span className="text-[#C9A84C] text-sm uppercase tracking-widest font-medium">ما يميزنا</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            لماذا{" "}
            <span className="text-gold-gradient">AfriQ</span>؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-[#C9A84C]/30 transition-all group card-hover"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#C9A84C]/20 to-[#C05E2A]/20 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                {feature.emoji}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("تم إرسال رسالتك بنجاح! سنرد عليك قريبًا 📩");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error("حدث خطأ، حاول مرة أخرى");
      }
    } catch {
      toast.error("فشل إرسال الرسالة");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#111] pattern-bg" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="section-divider" />
          <span className="text-[#C9A84C] text-sm uppercase tracking-widest font-medium">تواصل معنا</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            نحن هنا{" "}
            <span className="text-gold-gradient">لخدمتك</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              تواصل مباشرة
            </h3>

            {/* WhatsApp Big Button */}
            <a
              href="https://wa.me/966591118292"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-600 hover:bg-green-500 transition-colors p-5 rounded-2xl group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center shrink-0 wa-pulse">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-lg">واتساب</p>
                <p className="text-green-200 text-sm" dir="ltr">+966 591 118 292</p>
                <p className="text-green-100/70 text-xs">اضغط للتواصل المباشر</p>
              </div>
            </a>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                {
                  icon: "📍",
                  title: "العنوان",
                  value: "شارع خيبر، العارض، الرياض ١٣٣٣٢، المملكة العربية السعودية",
                  link: "https://maps.google.com/?q=VJ6M+PHM+Khayber+St+Al+Aarid+Riyadh",
                },
                {
                  icon: "📞",
                  title: "الهاتف",
                  value: "+966 591 118 292",
                  link: "tel:+966591118292",
                },
                {
                  icon: "⏰",
                  title: "ساعات العمل",
                  value: "الأحد - الخميس: ١٢:٠٠ م – ١٢:٠٠ م\nالجمعة - السبت: ١٢:٠٠ م – ١:٠٠ ص",
                },
              ].map((item, i) => (
                <div key={i} className="glass p-4 rounded-xl border border-white/5 flex gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-[#C9A84C] font-semibold text-sm mb-1">{item.title}</p>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 text-sm hover:text-[#C9A84C] transition-colors whitespace-pre-line"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-sm whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social / Quick actions */}
            <div className="flex gap-3 flex-wrap">
              <a
                href="https://maps.google.com/?q=VJ6M+PHM+Khayber+St+Al+Aarid+Riyadh"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold text-sm py-2 px-4"
              >
                🗺️ الاتجاهات
              </a>
              <a
                href="#reservation"
                className="btn-gold text-sm py-2 px-4"
              >
                📅 احجز الآن
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass p-8 rounded-2xl border border-[#C9A84C]/20">
            <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              📩 أرسل لنا رسالة
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">الاسم *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="اسمك الكريم"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">الهاتف</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+966 5XX XXX XXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="example@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">رسالتك *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  placeholder="اكتب رسالتك هنا..."
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-gold w-full flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <><div className="spinner" /> جاري الإرسال...</>
                ) : (
                  "إرسال الرسالة 📩"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

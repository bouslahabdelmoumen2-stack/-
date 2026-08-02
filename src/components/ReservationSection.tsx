"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const timeSlots = [
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "19:00", "19:30", "20:00", "20:30", "21:00",
    "21:30", "22:00", "22:30", "23:00",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        // Also send WhatsApp notification
        const msg = encodeURIComponent(
          `🍽️ حجز جديد في مطعم AfriQ\n` +
          `الاسم: ${form.name}\n` +
          `الهاتف: ${form.phone}\n` +
          `التاريخ: ${form.date}\n` +
          `الوقت: ${form.time}\n` +
          `عدد الأشخاص: ${form.guests}\n` +
          `ملاحظات: ${form.notes || "لا يوجد"}`
        );
        window.open(`https://wa.me/966591118292?text=${msg}`, "_blank");
        toast.success("تم إرسال الحجز بنجاح! 🎉");
      } else {
        toast.error("حدث خطأ في الحجز");
      }
    } catch {
      toast.error("فشل إرسال الحجز");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <section id="reservation" className="py-24 bg-[#0D0D0D]" dir="rtl">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="glass rounded-3xl p-12 border border-[#C9A84C]/30">
            <div className="text-7xl mb-6">🎉</div>
            <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              تم الحجز بنجاح!
            </h3>
            <p className="text-gray-300 mb-2">
              شكرًا <strong className="text-[#C9A84C]">{form.name}</strong>! سنتواصل معك عبر واتساب للتأكيد.
            </p>
            <p className="text-gray-400 text-sm mb-8">
              📅 {form.date} | ⏰ {form.time} | 👥 {form.guests} أشخاص
            </p>
            <button
              onClick={() => { setSuccess(false); setForm({ name: "", phone: "", email: "", date: "", time: "", guests: "2", notes: "" }); }}
              className="btn-gold"
            >
              حجز جديد
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="py-24 bg-[#0D0D0D] pattern-bg" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="section-divider" />
          <span className="text-[#C9A84C] text-sm uppercase tracking-widest font-medium">احجز طاولتك</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            احجز{" "}
            <span className="text-gold-gradient">تجربتك</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            احجز طاولتك الآن واستمتع بأصيل المأكولات الأفريقية في أجواء فريدة من نوعها
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info Panel */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: "📍", title: "عنواننا", desc: "شارع خيبر، العارض، الرياض ١٣٣٣٢" },
              { icon: "⏰", title: "ساعات العمل", desc: "الأحد - الخميس: ١٢م - ١٢م\nالجمعة - السبت: ١٢م - ١ص" },
              { icon: "📞", title: "تواصل معنا", desc: "+966 591 118 292" },
              { icon: "🗺️", title: "كود الموقع", desc: "VJ6M+PHM, الرياض" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 glass p-4 rounded-xl border border-white/5">
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <h4 className="text-[#C9A84C] font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{item.desc}</p>
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div className="rounded-xl overflow-hidden border border-white/10 h-48">
              <iframe
                src="https://maps.google.com/maps?q=VJ6M%2BPHM+Khayber+St+Al+Aarid+Riyadh&output=embed"
                className="w-full h-full"
                loading="lazy"
                title="موقع مطعم AfriQ"
              />
            </div>
          </div>

          {/* Reservation Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass p-8 rounded-2xl border border-[#C9A84C]/20 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">الاسم الكامل *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="أدخل اسمك"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">رقم الجوال *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                    placeholder="+966 5XX XXX XXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="example@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm"
                  dir="ltr"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">التاريخ *</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">الوقت *</label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                  >
                    <option value="">اختر الوقت</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">عدد الأشخاص *</label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm"
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "شخص" : "أشخاص"}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="أي طلبات خاصة أو تفضيلات غذائية..."
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-gold w-full py-4 text-base flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <><div className="spinner" /> جاري تأكيد الحجز...</>
                ) : (
                  "📅 تأكيد الحجز"
                )}
              </button>

              <p className="text-gray-500 text-xs text-center">
                سيتم إرسال تأكيد الحجز عبر واتساب على الرقم المُدخل
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

function StarRating({ rating, onRate }: { rating: number; onRate?: (r: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRate?.(star)}
          onMouseEnter={() => onRate && setHover(star)}
          onMouseLeave={() => onRate && setHover(0)}
          className={`text-2xl transition-colors ${onRate ? "cursor-pointer" : "cursor-default"} ${
            star <= (hover || rating) ? "star-filled" : "star-empty"
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch {
      toast.error("فشل تحميل التقييمات");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.comment) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("شكرًا! سيتم مراجعة تقييمك ونشره قريبًا 🌟");
        setForm({ name: "", rating: 5, comment: "" });
      } else {
        toast.error("حدث خطأ، حاول مرة أخرى");
      }
    } catch {
      toast.error("فشل إرسال التقييم");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-24 bg-[#111]" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-divider" />
          <span className="text-[#C9A84C] text-sm uppercase tracking-widest font-medium">آراء العملاء</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            ماذا يقول{" "}
            <span className="text-gold-gradient">زبائننا</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Reviews List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="spinner" style={{ width: 40, height: 40 }} />
              </div>
            ) : (
              <div className="grid gap-5">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="glass p-6 rounded-2xl border border-white/5 hover:border-[#C9A84C]/20 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#C05E2A] flex items-center justify-center text-black font-bold text-lg shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                          <h4 className="text-white font-bold">{review.name}</h4>
                          <span className="text-gray-500 text-xs">
                            {new Date(review.createdAt).toLocaleDateString("ar-SA")}
                          </span>
                        </div>
                        <StarRating rating={review.rating} />
                        <p className="text-gray-300 mt-3 leading-relaxed">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {reviews.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-4xl mb-4">💬</p>
                    <p>لا توجد تقييمات بعد. كن أول من يقيم!</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Add Review Form */}
          <div className="lg:col-span-1">
            <div className="glass p-6 rounded-2xl border border-[#C9A84C]/20 sticky top-24">
              <h3
                className="text-xl font-bold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                ⭐ أضف تقييمك
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">اسمك *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="أدخل اسمك"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm"
                  />
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">التقييم *</label>
                  <StarRating
                    rating={form.rating}
                    onRate={(r) => setForm({ ...form, rating: r })}
                  />
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-1.5 block">تعليقك *</label>
                  <textarea
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    required
                    placeholder="شاركنا تجربتك في مطعم AfriQ..."
                    rows={4}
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
                    "إرسال التقييم 🌟"
                  )}
                </button>
              </form>

              {/* Average rating display */}
              {reviews.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/10 text-center">
                  <p className="text-4xl font-bold text-[#C9A84C]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {(reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1)}
                  </p>
                  <StarRating
                    rating={Math.round(reviews.reduce((a, b) => a + b.rating, 0) / reviews.length)}
                  />
                  <p className="text-gray-400 text-sm mt-2">من {reviews.length} تقييم</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

interface Props {
  onUpdate: () => void;
}

export default function AdminReviews({ onUpdate }: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reviews?all=true");
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch {
      toast.error("فشل تحميل التقييمات");
    } finally {
      setLoading(false);
    }
  };

  const toggleApproval = async (review: Review) => {
    try {
      const res = await fetch(`/api/reviews/${review.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApproved: !review.isApproved }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(review.isApproved ? "تم إخفاء التقييم" : "تم نشر التقييم");
        fetchReviews();
        onUpdate();
      }
    } catch {
      toast.error("فشل التحديث");
    }
  };

  const deleteReview = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا التقييم؟")) return;
    try {
      const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success("تم حذف التقييم");
        fetchReviews();
        onUpdate();
      }
    } catch {
      toast.error("فشل الحذف");
    }
  };

  const filtered =
    filter === "all"
      ? reviews
      : filter === "approved"
      ? reviews.filter((r) => r.isApproved)
      : reviews.filter((r) => !r.isApproved);

  const renderStars = (rating: number) => "★".repeat(rating) + "☆".repeat(5 - rating);

  return (
    <div dir="rtl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
          إدارة التقييمات ⭐
        </h2>
        <div className="flex gap-2">
          {["all", "pending", "approved"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === f
                  ? "bg-[#C9A84C] text-black"
                  : "glass text-gray-400 border border-white/10"
              }`}
            >
              {f === "all" ? `الكل (${reviews.length})` : f === "pending" ? `معلق (${reviews.filter((r) => !r.isApproved).length})` : `منشور (${reviews.filter((r) => r.isApproved).length})`}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="spinner" style={{ width: 40, height: 40 }} />
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((review) => (
            <div
              key={review.id}
              className={`glass rounded-2xl p-5 border transition-colors ${
                review.isApproved ? "border-green-500/20" : "border-yellow-500/20"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#C9A84C] to-[#E8C96E] rounded-full flex items-center justify-center text-black font-bold shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <h4 className="text-white font-bold">{review.name}</h4>
                      <span className="text-[#C9A84C] text-sm tracking-wider">{renderStars(review.rating)}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          review.isApproved
                            ? "bg-green-900/30 text-green-400 border border-green-500/30"
                            : "bg-yellow-900/30 text-yellow-400 border border-yellow-500/30"
                        }`}
                      >
                        {review.isApproved ? "✅ منشور" : "⏳ معلق"}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs mb-2">
                      {new Date(review.createdAt).toLocaleDateString("ar-SA")}
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => toggleApproval(review)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      review.isApproved
                        ? "bg-yellow-900/30 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-900/50"
                        : "bg-green-900/30 text-green-400 border border-green-500/30 hover:bg-green-900/50"
                    }`}
                  >
                    {review.isApproved ? "إخفاء" : "نشر"}
                  </button>
                  <button
                    onClick={() => deleteReview(review.id)}
                    className="bg-red-900/30 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg text-xs hover:bg-red-900/50 transition-colors"
                  >
                    🗑️ حذف
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <p className="text-4xl mb-4">⭐</p>
              <p>لا توجد تقييمات</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

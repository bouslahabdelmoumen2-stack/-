"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

interface Reservation {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  date: string;
  time: string;
  guests: number;
  notes: string | null;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

interface Props {
  onUpdate: () => void;
}

export default function AdminReservations({ onUpdate }: Props) {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reservations");
      const data = await res.json();
      if (data.success) setReservations(data.data);
    } catch {
      toast.error("فشل تحميل الحجوزات");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/reservations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("تم تحديث حالة الحجز");
        fetchReservations();
        onUpdate();
      }
    } catch {
      toast.error("فشل التحديث");
    }
  };

  const deleteReservation = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا الحجز؟")) return;
    try {
      const res = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success("تم حذف الحجز");
        fetchReservations();
        onUpdate();
      }
    } catch {
      toast.error("فشل الحذف");
    }
  };

  const sendWhatsApp = (reservation: Reservation) => {
    const msg = encodeURIComponent(
      `مرحباً ${reservation.name}،\nنؤكد حجزكم في مطعم AfriQ 🌍\n📅 التاريخ: ${reservation.date}\n⏰ الوقت: ${reservation.time}\n👥 عدد الأشخاص: ${reservation.guests}\nنتطلع لاستقبالكم! 🍽️`
    );
    window.open(`https://wa.me/${reservation.phone.replace(/\D/g, "")}?text=${msg}`, "_blank");
  };

  const statusConfig = {
    pending: { label: "معلق", color: "text-yellow-400 bg-yellow-900/30 border-yellow-500/30" },
    confirmed: { label: "مؤكد", color: "text-green-400 bg-green-900/30 border-green-500/30" },
    cancelled: { label: "ملغي", color: "text-red-400 bg-red-900/30 border-red-500/30" },
  };

  const filtered =
    filter === "all" ? reservations : reservations.filter((r) => r.status === filter);

  return (
    <div dir="rtl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
          إدارة الحجوزات 📅
        </h2>
        <div className="flex gap-2 flex-wrap">
          {["all", "pending", "confirmed", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === s
                  ? "bg-[#C9A84C] text-black"
                  : "glass text-gray-400 border border-white/10"
              }`}
            >
              {s === "all" ? "الكل" : statusConfig[s as keyof typeof statusConfig]?.label}
              {s !== "all" && (
                <span className="mr-1 opacity-70">
                  ({reservations.filter((r) => r.status === s).length})
                </span>
              )}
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
          {filtered.map((r) => (
            <div key={r.id} className="glass rounded-2xl p-5 border border-white/5 hover:border-[#C9A84C]/20 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#C9A84C] to-[#E8C96E] rounded-full flex items-center justify-center text-black font-bold text-lg shrink-0">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{r.name}</h4>
                    <p className="text-gray-400 text-sm" dir="ltr">{r.phone}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400">
                      <span>📅 {r.date}</span>
                      <span>⏰ {r.time}</span>
                      <span>👥 {r.guests} أشخاص</span>
                    </div>
                    {r.notes && (
                      <p className="text-gray-500 text-xs mt-1">📝 {r.notes}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border text-center ${statusConfig[r.status].color}`}>
                    {statusConfig[r.status].label}
                  </span>
                  <div className="flex gap-2">
                    {r.status !== "confirmed" && (
                      <button
                        onClick={() => updateStatus(r.id, "confirmed")}
                        className="bg-green-900/30 text-green-400 border border-green-500/30 px-2 py-1 rounded-lg text-xs hover:bg-green-900/50"
                      >
                        ✅ تأكيد
                      </button>
                    )}
                    {r.status !== "cancelled" && (
                      <button
                        onClick={() => updateStatus(r.id, "cancelled")}
                        className="bg-red-900/30 text-red-400 border border-red-500/30 px-2 py-1 rounded-lg text-xs hover:bg-red-900/50"
                      >
                        ❌ إلغاء
                      </button>
                    )}
                    <button
                      onClick={() => sendWhatsApp(r)}
                      className="bg-green-600/30 text-green-400 border border-green-500/30 px-2 py-1 rounded-lg text-xs hover:bg-green-600/50"
                    >
                      💬
                    </button>
                    <button
                      onClick={() => deleteReservation(r.id)}
                      className="bg-red-900/20 text-red-500 border border-red-500/20 px-2 py-1 rounded-lg text-xs"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <p className="text-4xl mb-4">📅</p>
              <p>لا توجد حجوزات</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

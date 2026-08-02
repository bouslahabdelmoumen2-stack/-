"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

interface Message {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface Props {
  onUpdate: () => void;
}

export default function AdminMessages({ onUpdate }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      if (data.success) setMessages(data.data);
    } catch {
      toast.error("فشل تحميل الرسائل");
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id: number, isRead: boolean) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead }),
      });
      await res.json();
      fetchMessages();
      onUpdate();
    } catch {
      console.error("Failed to mark as read");
    }
  };

  const handleExpand = (id: number) => {
    const msg = messages.find((m) => m.id === id);
    if (msg && !msg.isRead) markRead(id, true);
    setExpanded(expanded === id ? null : id);
  };

  const deleteMessage = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذه الرسالة؟")) return;
    try {
      const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success("تم حذف الرسالة");
        fetchMessages();
        onUpdate();
      }
    } catch {
      toast.error("فشل الحذف");
    }
  };

  const filtered =
    filter === "all"
      ? messages
      : filter === "unread"
      ? messages.filter((m) => !m.isRead)
      : messages.filter((m) => m.isRead);

  return (
    <div dir="rtl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
          الرسائل الواردة 📩
        </h2>
        <div className="flex gap-2">
          {["all", "unread", "read"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === f
                  ? "bg-[#C9A84C] text-black"
                  : "glass text-gray-400 border border-white/10"
              }`}
            >
              {f === "all"
                ? `الكل (${messages.length})`
                : f === "unread"
                ? `غير مقروء (${messages.filter((m) => !m.isRead).length})`
                : `مقروء (${messages.filter((m) => m.isRead).length})`}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="spinner" style={{ width: 40, height: 40 }} />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={`glass rounded-2xl border transition-all ${
                !msg.isRead ? "border-[#C9A84C]/40 bg-[#C9A84C]/5" : "border-white/5"
              }`}
            >
              <div
                className="p-5 cursor-pointer"
                onClick={() => handleExpand(msg.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-black font-bold shrink-0 ${
                        !msg.isRead
                          ? "bg-gradient-to-br from-[#C9A84C] to-[#E8C96E]"
                          : "bg-gray-700 text-gray-400"
                      }`}
                    >
                      {msg.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-white font-bold text-sm">{msg.name}</h4>
                        {!msg.isRead && (
                          <span className="w-2 h-2 bg-[#C9A84C] rounded-full" />
                        )}
                      </div>
                      <div className="flex gap-3 text-xs text-gray-400 mt-0.5">
                        {msg.email && <span dir="ltr">{msg.email}</span>}
                        {msg.phone && <span dir="ltr">{msg.phone}</span>}
                      </div>
                      <p className="text-gray-400 text-sm mt-1 line-clamp-1">
                        {msg.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-gray-500 text-xs">
                      {new Date(msg.createdAt).toLocaleDateString("ar-SA")}
                    </span>
                    <span className="text-[#C9A84C] text-xs">
                      {expanded === msg.id ? "▲" : "▼"}
                    </span>
                  </div>
                </div>
              </div>

              {expanded === msg.id && (
                <div className="px-5 pb-5 border-t border-white/5 pt-4">
                  <p className="text-gray-300 leading-relaxed mb-4">{msg.message}</p>
                  <div className="flex gap-2 flex-wrap">
                    {msg.email && (
                      <a
                        href={`mailto:${msg.email}`}
                        className="bg-blue-900/30 text-blue-400 border border-blue-500/30 px-3 py-1.5 rounded-lg text-xs hover:bg-blue-900/50 transition-colors"
                      >
                        📧 رد بالإيميل
                      </a>
                    )}
                    {msg.phone && (
                      <a
                        href={`https://wa.me/${msg.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`مرحباً ${msg.name}، تلقينا رسالتك في مطعم AfriQ. شكرًا لتواصلك معنا!`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-900/30 text-green-400 border border-green-500/30 px-3 py-1.5 rounded-lg text-xs hover:bg-green-900/50 transition-colors"
                      >
                        💬 رد بواتساب
                      </a>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); markRead(msg.id, !msg.isRead); }}
                      className="bg-yellow-900/30 text-yellow-400 border border-yellow-500/30 px-3 py-1.5 rounded-lg text-xs hover:bg-yellow-900/50 transition-colors"
                    >
                      {msg.isRead ? "وضع علامة غير مقروء" : "وضع علامة مقروء"}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                      className="bg-red-900/30 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg text-xs hover:bg-red-900/50 transition-colors"
                    >
                      🗑️ حذف
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <p className="text-4xl mb-4">📩</p>
              <p>لا توجد رسائل</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

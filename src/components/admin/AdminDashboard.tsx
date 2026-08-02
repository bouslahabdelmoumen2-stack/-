"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import AdminMenuManager from "./AdminMenuManager";
import AdminReservations from "./AdminReservations";
import AdminReviews from "./AdminReviews";
import AdminMessages from "./AdminMessages";

interface Stats {
  menuItems: number;
  reservations: number;
  pendingReservations: number;
  reviews: number;
  pendingReviews: number;
  messages: number;
  unreadMessages: number;
}

interface Props {
  onLogout: () => void;
}

type Tab = "overview" | "menu" | "reservations" | "reviews" | "messages";

export default function AdminDashboard({ onLogout }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<Stats | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/stats");
      const data = await res.json();
      if (data.success) setStats(data.data);
    } catch {
      console.error("Failed to fetch stats");
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    toast.success("تم تسجيل الخروج بنجاح");
    onLogout();
  };

  const tabs: { key: Tab; label: string; emoji: string; badge?: number }[] = [
    { key: "overview", label: "الرئيسية", emoji: "📊" },
    { key: "menu", label: "القائمة", emoji: "🍽️" },
    { key: "reservations", label: "الحجوزات", emoji: "📅", badge: stats?.pendingReservations },
    { key: "reviews", label: "التقييمات", emoji: "⭐", badge: stats?.pendingReviews },
    { key: "messages", label: "الرسائل", emoji: "📩", badge: stats?.unreadMessages },
  ];

  const statCards = stats
    ? [
        { label: "عناصر القائمة", value: stats.menuItems, emoji: "🍽️", color: "#C9A84C" },
        { label: "إجمالي الحجوزات", value: stats.reservations, emoji: "📅", color: "#3B82F6" },
        { label: "حجوزات معلقة", value: stats.pendingReservations, emoji: "⏳", color: "#F59E0B" },
        { label: "إجمالي التقييمات", value: stats.reviews, emoji: "⭐", color: "#8B5CF6" },
        { label: "تقييمات معلقة", value: stats.pendingReviews, emoji: "🔔", color: "#EC4899" },
        { label: "رسائل غير مقروءة", value: stats.unreadMessages, emoji: "📩", color: "#10B981" },
      ]
    : [];

  return (
    <div className="min-h-screen bg-[#0D0D0D]" dir="rtl">
      {/* Top Bar */}
      <div className="bg-black border-b border-[#C9A84C]/20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-[#C9A84C] to-[#E8C96E] rounded-full flex items-center justify-center text-black font-bold">
              A
            </div>
            <div>
              <p className="text-white font-bold text-sm">لوحة تحكم AfriQ</p>
              <p className="text-gray-400 text-xs">مرحباً بك، المدير</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="text-gray-400 hover:text-[#C9A84C] text-sm transition-colors hidden sm:block"
            >
              🌐 عرض الموقع
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-500/30 px-4 py-2 rounded-xl text-sm transition-colors"
            >
              تسجيل الخروج 🚪
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-[#C9A84C] to-[#E8C96E] text-black shadow-lg shadow-[#C9A84C]/20"
                  : "glass text-gray-400 hover:text-white border border-white/5"
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
              {tab.badge && tab.badge > 0 ? (
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-bold">
                  {tab.badge > 9 ? "9+" : tab.badge}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "overview" && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              نظرة عامة على المطعم 📊
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {statCards.map((card, i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-5 border border-white/5 text-center hover:border-[#C9A84C]/20 transition-colors"
                >
                  <p className="text-3xl mb-2">{card.emoji}</p>
                  <p
                    className="text-3xl font-bold mb-1"
                    style={{ color: card.color, fontFamily: "'Playfair Display', serif" }}
                  >
                    {card.value}
                  </p>
                  <p className="text-gray-400 text-xs">{card.label}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="glass rounded-2xl p-6 border border-[#C9A84C]/10">
              <h3 className="text-white font-bold mb-4">الإجراءات السريعة</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { action: () => setActiveTab("menu"), label: "إضافة طبق جديد", emoji: "➕", color: "#C9A84C" },
                  { action: () => setActiveTab("reservations"), label: "عرض الحجوزات", emoji: "📅", color: "#3B82F6" },
                  { action: () => setActiveTab("reviews"), label: "مراجعة التقييمات", emoji: "⭐", color: "#F59E0B" },
                  { action: () => setActiveTab("messages"), label: "الرسائل الواردة", emoji: "📩", color: "#10B981" },
                ].map((action, i) => (
                  <button
                    key={i}
                    onClick={action.action}
                    className="glass p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all text-center group"
                  >
                    <p className="text-3xl mb-2 group-hover:scale-110 transition-transform">{action.emoji}</p>
                    <p className="text-sm font-medium" style={{ color: action.color }}>
                      {action.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "menu" && <AdminMenuManager onUpdate={fetchStats} />}
        {activeTab === "reservations" && <AdminReservations onUpdate={fetchStats} />}
        {activeTab === "reviews" && <AdminReviews onUpdate={fetchStats} />}
        {activeTab === "messages" && <AdminMessages onUpdate={fetchStats} />}
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

interface Props {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: Props) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (attempts >= 5) {
      toast.error("تم تجاوز الحد الأقصى لمحاولات تسجيل الدخول");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success("مرحباً بك في لوحة التحكم! 👑");
        onLogin();
      } else {
        setAttempts((a) => a + 1);
        toast.error(data.message || "كلمة المرور غير صحيحة");
        setPassword("");
      }
    } catch {
      toast.error("حدث خطأ في الاتصال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#0D0D0D] flex items-center justify-center p-4"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(192,94,42,0.06) 0%, transparent 50%)",
      }}
    >
      <div className="w-full max-w-md" dir="rtl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#C9A84C] mx-auto mb-4">
            <Image src="/images/logo.png" alt="AfriQ Logo" fill className="object-cover" />
          </div>
          <h1
            className="text-3xl font-bold text-gold-gradient"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            AfriQ Restaurant
          </h1>
          <p className="text-gray-400 text-sm mt-1">لوحة التحكم الإدارية</p>
        </div>

        {/* Login Card */}
        <div className="glass rounded-2xl p-8 border border-[#C9A84C]/20 shadow-2xl shadow-black/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C9A84C] to-[#E8C96E] rounded-full flex items-center justify-center text-black text-lg">
              🔐
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">تسجيل الدخول</h2>
              <p className="text-gray-400 text-xs">أدخل كلمة المرور للوصول إلى لوحة التحكم</p>
            </div>
          </div>

          {attempts >= 3 && (
            <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-3 mb-4 text-red-400 text-sm">
              ⚠️ تحذير: {5 - attempts} محاولات متبقية فقط
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="أدخل كلمة المرور"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 text-sm pr-12"
                  disabled={attempts >= 5}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C9A84C] transition-colors"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || attempts >= 5}
              className="btn-gold w-full py-3.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><div className="spinner" /> جاري التحقق...</>
              ) : (
                "🔑 دخول"
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/5 text-center">
            <a
              href="/"
              className="text-gray-500 hover:text-[#C9A84C] text-sm transition-colors"
            >
              ← العودة للموقع الرئيسي
            </a>
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          AfriQ Restaurant Admin Panel © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}

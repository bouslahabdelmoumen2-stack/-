"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

interface MenuItem {
  id: number;
  name: string;
  nameAr: string | null;
  description: string | null;
  descriptionAr: string | null;
  price: string;
  category: string;
  image: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  isSpicy: boolean;
  isVegetarian: boolean;
  sortOrder: number | null;
}

const emptyForm = {
  name: "",
  nameAr: "",
  description: "",
  descriptionAr: "",
  price: "",
  category: "grills",
  image: "",
  isAvailable: true,
  isFeatured: false,
  isSpicy: false,
  isVegetarian: false,
  sortOrder: 0,
};

const categories = [
  { key: "grills", label: "المشويات" },
  { key: "soups", label: "الشوربات" },
  { key: "rice", label: "الأرز" },
  { key: "appetizers", label: "المقبلات" },
  { key: "beverages", label: "المشروبات" },
  { key: "desserts", label: "الحلويات" },
  { key: "specials", label: "الخاص" },
];

interface Props {
  onUpdate: () => void;
}

export default function AdminMenuManager({ onUpdate }: Props) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/menu");
      const data = await res.json();
      if (data.success) setItems(data.data);
    } catch {
      toast.error("فشل تحميل عناصر القائمة");
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditItem(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({
      name: item.name,
      nameAr: item.nameAr || "",
      description: item.description || "",
      descriptionAr: item.descriptionAr || "",
      price: item.price,
      category: item.category,
      image: item.image || "",
      isAvailable: item.isAvailable,
      isFeatured: item.isFeatured,
      isSpicy: item.isSpicy,
      isVegetarian: item.isVegetarian,
      sortOrder: item.sortOrder || 0,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editItem ? `/api/menu/${editItem.id}` : "/api/menu";
      const method = editItem ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(editItem ? "تم تحديث الطبق" : "تم إضافة الطبق بنجاح");
        setShowForm(false);
        fetchItems();
        onUpdate();
      } else {
        toast.error("حدث خطأ");
      }
    } catch {
      toast.error("فشل حفظ البيانات");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا الطبق؟")) return;
    try {
      const res = await fetch(`/api/menu/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        toast.success("تم حذف الطبق");
        fetchItems();
        onUpdate();
      }
    } catch {
      toast.error("فشل الحذف");
    }
  };

  const toggleAvailable = async (item: MenuItem) => {
    try {
      const res = await fetch(`/api/menu/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: !item.isAvailable }),
      });
      const data = await res.json();
      if (data.success) {
        fetchItems();
        toast.success(item.isAvailable ? "تم إخفاء الطبق" : "تم إظهار الطبق");
      }
    } catch {
      toast.error("فشل التحديث");
    }
  };

  const filtered = items.filter(
    (i) =>
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (i.nameAr && i.nameAr.includes(searchTerm))
  );

  return (
    <div dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
          إدارة قائمة الطعام 🍽️
        </h2>
        <button onClick={openAdd} className="btn-gold text-sm py-2.5 px-5">
          ➕ إضافة طبق جديد
        </button>
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          type="text"
          placeholder="🔍 البحث في القائمة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-sm bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm"
        />
      </div>

      {/* Items Table */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="spinner" style={{ width: 40, height: 40 }} />
        </div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden border border-white/5">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-right text-gray-400 font-medium px-4 py-3">الطبق</th>
                  <th className="text-right text-gray-400 font-medium px-4 py-3 hidden md:table-cell">القسم</th>
                  <th className="text-right text-gray-400 font-medium px-4 py-3">السعر</th>
                  <th className="text-right text-gray-400 font-medium px-4 py-3 hidden sm:table-cell">الحالة</th>
                  <th className="text-right text-gray-400 font-medium px-4 py-3">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={item.image || "/images/jollof-rice.jpg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-white font-medium">{item.nameAr || item.name}</p>
                          <p className="text-gray-500 text-xs">{item.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="bg-[#C9A84C]/10 text-[#C9A84C] px-2 py-1 rounded-full text-xs border border-[#C9A84C]/20">
                        {categories.find((c) => c.key === item.category)?.label || item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[#C9A84C] font-bold">
                        {parseFloat(item.price).toFixed(0)} ر.س
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <button
                        onClick={() => toggleAvailable(item)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          item.isAvailable
                            ? "bg-green-900/30 text-green-400 border border-green-500/30"
                            : "bg-red-900/30 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {item.isAvailable ? "✅ متاح" : "❌ غير متاح"}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(item)}
                          className="bg-blue-900/30 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-lg text-xs hover:bg-blue-900/50 transition-colors"
                        >
                          تعديل
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-900/30 text-red-400 border border-red-500/30 px-3 py-1 rounded-lg text-xs hover:bg-red-900/50 transition-colors"
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">لا توجد نتائج</div>
          )}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="glass rounded-2xl p-6 border border-[#C9A84C]/20 w-full max-w-2xl my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold text-lg">
                {editItem ? "✏️ تعديل الطبق" : "➕ إضافة طبق جديد"}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">اسم الطبق (English) *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">اسم الطبق (عربي)</label>
                  <input
                    type="text"
                    value={form.nameAr}
                    onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">القسم *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.key} value={c.key}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">السعر (ريال) *</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-xs mb-1 block">الوصف (عربي)</label>
                <textarea
                  value={form.descriptionAr}
                  onChange={(e) => setForm({ ...form, descriptionAr: e.target.value })}
                  rows={2}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm resize-none"
                />
              </div>

              <div>
                <label className="text-gray-400 text-xs mb-1 block">الوصف (English)</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={2}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm resize-none"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="text-gray-400 text-xs mb-1 block">رابط الصورة</label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/images/..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm"
                  dir="ltr"
                />
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: "isAvailable", label: "متاح", emoji: "✅" },
                  { key: "isFeatured", label: "مميز", emoji: "⭐" },
                  { key: "isSpicy", label: "حار", emoji: "🌶️" },
                  { key: "isVegetarian", label: "نباتي", emoji: "🌿" },
                ].map((toggle) => (
                  <label key={toggle.key} className="flex items-center gap-2 cursor-pointer glass p-3 rounded-xl border border-white/5 hover:border-[#C9A84C]/20">
                    <input
                      type="checkbox"
                      checked={form[toggle.key as keyof typeof form] as boolean}
                      onChange={(e) => setForm({ ...form, [toggle.key]: e.target.checked })}
                      className="accent-[#C9A84C]"
                    />
                    <span className="text-sm text-gray-300">{toggle.emoji} {toggle.label}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting} className="btn-gold flex-1 flex items-center justify-center gap-2">
                  {submitting ? <><div className="spinner" /> جاري الحفظ...</> : "💾 حفظ"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-outline-gold flex-1"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

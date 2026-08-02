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
}

const categories = [
  { key: "all", label: "الكل", emoji: "🍽️" },
  { key: "specials", label: "الخاص", emoji: "⭐" },
  { key: "grills", label: "المشويات", emoji: "🔥" },
  { key: "rice", label: "الأرز", emoji: "🍚" },
  { key: "soups", label: "الشوربات", emoji: "🥘" },
  { key: "appetizers", label: "المقبلات", emoji: "🥗" },
  { key: "beverages", label: "المشروبات", emoji: "🥤" },
  { key: "desserts", label: "الحلويات", emoji: "🍮" },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    fetchMenu();
  }, [activeCategory]);

  const fetchMenu = async () => {
    setLoading(true);
    try {
      const url =
        activeCategory === "all"
          ? "/api/menu"
          : `/api/menu?category=${activeCategory}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) setItems(data.data);
    } catch {
      toast.error("فشل تحميل القائمة");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppOrder = (item: MenuItem) => {
    const msg = encodeURIComponent(
      `مرحباً، أريد طلب: ${item.nameAr || item.name} بسعر ${item.price} ريال من مطعم AfriQ 🌍`
    );
    window.open(`https://wa.me/966591118292?text=${msg}`, "_blank");
  };

  return (
    <section id="menu" className="py-24 bg-[#111] pattern-bg" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-divider" />
          <span className="text-[#C9A84C] text-sm uppercase tracking-widest font-medium">قائمة الطعام</span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            روائع المطبخ{" "}
            <span className="text-gold-gradient">الأفريقي</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            اكتشف مجموعتنا من الأطباق الأفريقية الأصيلة المُعدة بأجود المكونات وأعرق التوابل
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`category-pill ${activeCategory === cat.key ? "active" : ""}`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner" style={{ width: 40, height: 40 }} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="glass rounded-2xl overflow-hidden card-hover cursor-pointer group border border-white/5 hover:border-[#C9A84C]/30"
                onClick={() => setSelectedItem(item)}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={item.image || "/images/jollof-rice.jpg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1">
                    {item.isFeatured && (
                      <span className="bg-[#C9A84C] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                        ⭐ مميز
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="bg-[#C05E2A] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        🌶️ حار
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span className="bg-green-700 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        🌿 نباتي
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-3 left-3">
                    <span className="glass px-3 py-1 rounded-full text-[#C9A84C] font-bold text-sm border border-[#C9A84C]/30">
                      {parseFloat(item.price).toFixed(0)} ريال
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-white font-bold text-base mb-1 leading-tight">
                    {item.nameAr || item.name}
                  </h3>
                  <p className="text-gray-300 text-xs font-medium mb-2 opacity-60">{item.name}</p>
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
                    {item.descriptionAr || item.description}
                  </p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWhatsAppOrder(item);
                    }}
                    className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    اطلب عبر واتساب
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="glass rounded-2xl overflow-hidden max-w-lg w-full border border-[#C9A84C]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            dir="rtl"
          >
            <div className="relative h-64">
              <Image
                src={selectedItem.image || "/images/jollof-rice.jpg"}
                alt={selectedItem.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 left-4 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedItem.nameAr || selectedItem.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{selectedItem.name}</p>
                </div>
                <span className="text-2xl font-bold text-[#C9A84C]">
                  {parseFloat(selectedItem.price).toFixed(0)} ر.س
                </span>
              </div>

              <div className="flex gap-2 mb-4">
                {selectedItem.isFeatured && (
                  <span className="bg-[#C9A84C]/20 text-[#C9A84C] text-xs px-2 py-1 rounded-full border border-[#C9A84C]/30">
                    ⭐ مميز
                  </span>
                )}
                {selectedItem.isSpicy && (
                  <span className="bg-[#C05E2A]/20 text-[#C05E2A] text-xs px-2 py-1 rounded-full border border-[#C05E2A]/30">
                    🌶️ حار
                  </span>
                )}
                {selectedItem.isVegetarian && (
                  <span className="bg-green-900/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/30">
                    🌿 نباتي
                  </span>
                )}
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                {selectedItem.descriptionAr || selectedItem.description}
              </p>

              <button
                onClick={() => handleWhatsAppOrder(selectedItem)}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                اطلب الآن عبر واتساب
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

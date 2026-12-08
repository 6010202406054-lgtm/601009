import React, { useState } from 'react';
import { Plus, Minus, Check, Sparkles, Coffee, CakeSlice, UtensilsCrossed } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menu';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'drinks' | 'sweets' | 'snacks'>('all');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const getQty = (id: string) => quantities[id] || 1;

  const handleQtyChange = (id: string, delta: number) => {
    const current = getQty(id);
    const updated = Math.min(10, Math.max(1, current + delta));
    setQuantities((prev) => ({ ...prev, [id]: updated }));
  };

  const handleAdd = (item: MenuItem) => {
    const qty = getQty(item.id);
    onAddToCart(item, qty);

    // Show temporary feedback
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="menu-section" className="py-14 px-4 max-w-6xl mx-auto scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-amber-500/15 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-medium tracking-wider uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kushima Seaside Cafe Menu</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            夕暮れの海辺メニュー
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            串間特産の素材をふんだんに使った、夕焼け色のドリンク＆できたてスイーツ
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/80 rounded-xl border border-slate-800 self-start md:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            すべて
          </button>
          <button
            onClick={() => setSelectedCategory('drinks')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              selectedCategory === 'drinks'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Coffee className="w-3.5 h-3.5" />
            <span>限定ドリンク</span>
          </button>
          <button
            onClick={() => setSelectedCategory('sweets')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              selectedCategory === 'sweets'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CakeSlice className="w-3.5 h-3.5" />
            <span>映えスイーツ</span>
          </button>
          <button
            onClick={() => setSelectedCategory('snacks')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              selectedCategory === 'snacks'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>海辺の軽食</span>
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredItems.map((item) => {
          const qty = getQty(item.id);
          const isAdded = addedItemIds[item.id];

          return (
            <div
              key={item.id}
              className="group flex flex-col bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10 backdrop-blur-sm"
            >
              {/* Product Visual Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-800 to-indigo-950">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback if image fails
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 mb-2">
                      {item.category === 'drinks' && <Coffee className="w-6 h-6" />}
                      {item.category === 'sweets' && <CakeSlice className="w-6 h-6" />}
                      {item.category === 'snacks' && <UtensilsCrossed className="w-6 h-6" />}
                    </div>
                    <span className="text-xs font-bold text-amber-200">{item.name}</span>
                    <span className="text-[10px] text-slate-400 mt-1">串間海辺の手作り仕込み</span>
                  </div>
                )}

                {/* Subtle tag overlay */}
                {item.tag && (
                  <div className="absolute top-2.5 left-2.5 bg-slate-950/80 backdrop-blur-md text-amber-300 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                    {item.tag}
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-white text-base leading-snug group-hover:text-amber-300 transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3 pt-3 border-t border-slate-800/80">
                    <span className="text-xs text-slate-400">価格 (税込)</span>
                    <span className="text-lg font-bold font-mono tabular-nums text-amber-400">
                      ¥{item.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Quantity Stepper & Add Button */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-slate-700 rounded-lg bg-slate-800/70 p-0.5">
                      <button
                        onClick={() => handleQtyChange(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/60 rounded active:scale-95 transition-colors"
                        title="数量を減らす"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold font-mono text-white">
                        {qty}
                      </span>
                      <button
                        onClick={() => handleQtyChange(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/60 rounded active:scale-95 transition-colors"
                        title="数量を増やす (最大10)"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleAdd(item)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all active:scale-95 ${
                        isAdded
                          ? 'bg-emerald-500 text-slate-950 font-bold'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>追加完了!</span>
                        </>
                      ) : (
                        <span>追加する</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

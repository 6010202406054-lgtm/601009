import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem, OrderTicket } from '../types';
import { triggerLanternSparkles } from '../utils/confetti';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onOrderComplete: (ticket: OrderTicket) => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderComplete,
}) => {
  const [customerName, setCustomerName] = useState<string>('');
  const [diningType, setDiningType] = useState<'beach_takeout' | 'deck_seat'>('beach_takeout');
  const [notes, setNotes] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Estimated wait calculation (base 4 mins + 2 mins per 2 items)
  const estimatedWaitMinutes = Math.min(25, Math.max(5, Math.ceil(totalItemsCount * 2.5)));

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setErrorMessage('カートに商品が入っていません。メニューから選んでください。');
      return;
    }

    setErrorMessage('');

    // Generate random 3-digit order number like #L-038
    const randomNum = Math.floor(10 + Math.random() * 89);
    const ticketNumber = `L-0${randomNum}`;

    const newTicket: OrderTicket = {
      ticketNumber,
      createdAt: Date.now(),
      items: [...cart],
      totalPrice,
      customerName: customerName.trim() || '海辺のゲスト',
      diningType,
      notes: notes.trim(),
      status: 'cooking',
      estimatedWaitMinutes,
    };

    // Trigger celebration sparkles
    triggerLanternSparkles();

    // Clear cart and pass to parent
    onClearCart();
    onOrderComplete(newTicket);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#11162d] border border-amber-500/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#151b36]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">ご注文内容の確認</h2>
              <p className="text-[11px] text-slate-400">テイクアウト整理券をスマホで発行します</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
          {errorMessage && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-slate-600 stroke-[1.5]" />
              <p className="text-sm">カートに商品がありません。</p>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold border border-amber-500/30 transition-colors"
              >
                メニューを見る
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
                  <span>選択したメニュー ({totalItemsCount}点)</span>
                  <button
                    onClick={onClearCart}
                    className="text-red-400 hover:text-red-300 transition-colors text-[11px]"
                  >
                    すべて削除
                  </button>
                </div>

                {cart.map((cartItem) => (
                  <div
                    key={cartItem.item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-white truncate">
                        {cartItem.item.name}
                      </div>
                      <div className="text-xs text-amber-400 font-mono">
                        ¥{cartItem.item.price.toLocaleString()} × {cartItem.quantity} = ¥
                        {(cartItem.item.price * cartItem.quantity).toLocaleString()}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-slate-700 rounded-lg bg-slate-800/80 p-0.5">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-300 hover:text-white rounded"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold font-mono text-white">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-300 hover:text-white rounded"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(cartItem.item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-slate-800"
                        title="削除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order options */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    受取・飲食スタイル
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDiningType('beach_takeout')}
                      className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                        diningType === 'beach_takeout'
                          ? 'bg-amber-500/20 border-amber-500/50 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      🌊 浜辺テイクアウト
                      <span className="block text-[10px] text-slate-400 font-normal">
                        砂浜で海を見ながら食べる
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDiningType('deck_seat')}
                      className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                        diningType === 'deck_seat'
                          ? 'bg-amber-500/20 border-amber-500/50 text-amber-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      🏮 カフェデッキ席
                      <span className="block text-[10px] text-slate-400 font-normal">
                        ランタンの灯るウッドデッキ
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    お呼び出しニックネーム (任意)
                  </label>
                  <input
                    type="text"
                    placeholder="例: あおい、もも、タクト（空欄可）"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    maxLength={15}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    ご要望・アレルギー備考 (任意)
                  </label>
                  <input
                    type="text"
                    placeholder="例: 氷少なめ、ストロー2本希望など"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    maxLength={50}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              {/* Price summary */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>小計</span>
                  <span className="font-mono tabular-nums">¥{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>消費税 (10% 内税)</span>
                  <span className="font-mono tabular-nums">
                    ¥{Math.round((totalPrice * 10) / 110).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>目安待ち時間</span>
                  <span className="text-amber-400 font-medium">約 {estimatedWaitMinutes} 分</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white">お支払い合計</span>
                  <span className="text-xl font-bold font-mono tabular-nums text-amber-400">
                    ¥{totalPrice.toLocaleString()}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 text-right">
                  ※ お支払いは受取カウンター（現金・各種QRコード決済）
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-slate-800 bg-[#131933] flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              閉じる
            </button>
            <button
              onClick={handleCreateOrder}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>整理券を発行して注文を確定</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

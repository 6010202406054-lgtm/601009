import React from 'react';
import { X, CheckCircle, Clock, Bell, Flame, ChevronRight, RotateCcw } from 'lucide-react';
import { OrderTicket, OrderStatus } from '../types';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: OrderTicket | null;
  onUpdateStatus: (status: OrderStatus) => void;
  onClearTicket: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  isOpen,
  onClose,
  ticket,
  onUpdateStatus,
  onClearTicket,
}) => {
  if (!isOpen || !ticket) return null;

  const isReady = ticket.status === 'ready';
  const isCompleted = ticket.status === 'completed';

  const advanceDemoStatus = () => {
    if (ticket.status === 'waiting') {
      onUpdateStatus('cooking');
    } else if (ticket.status === 'cooking') {
      onUpdateStatus('ready');
    } else if (ticket.status === 'ready') {
      onUpdateStatus('completed');
    }
  };

  const getStatusText = () => {
    switch (ticket.status) {
      case 'waiting':
        return '受付完了 · 準備待ち';
      case 'cooking':
        return '調理中 · まもなくできあがり';
      case 'ready':
        return 'お呼び出し中！受取カウンターへお越しください';
      case 'completed':
        return '受取完了 · ありがとうございました';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#10152b] border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Glowing top rim */}
        <div
          className={`h-2 w-full transition-all duration-500 ${
            isReady
              ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 animate-pulse'
              : 'bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500'
          }`}
        />

        {/* Header */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold text-white tracking-wide">
              串間海辺のランタンカフェ · デジタル整理券
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ticket Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-center">
          {/* Ticket Number Highlight */}
          <div className="relative p-6 rounded-2xl bg-gradient-to-b from-[#182042] to-[#121731] border border-amber-500/25 shadow-inner">
            <div className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
              Your Order Number
            </div>
            <div className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-300 to-amber-100 py-1">
              #{ticket.ticketNumber}
            </div>

            <div className="text-xs text-slate-300 mt-2 font-medium">
              お名前: <span className="text-amber-300 font-bold">{ticket.customerName}</span> 様
            </div>

            <div className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 border border-slate-700 text-slate-300">
              {ticket.diningType === 'beach_takeout' ? '🌊 浜辺テイクアウト' : '🏮 ウッドデッキ席'}
            </div>
          </div>

          {/* Status Alert Banner */}
          <div
            className={`p-4 rounded-xl border flex items-center gap-3 text-left transition-all ${
              isReady
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 animate-pulse'
                : isCompleted
                ? 'bg-slate-800/80 border-slate-700 text-slate-300'
                : 'bg-amber-500/15 border-amber-500/30 text-amber-200'
            }`}
          >
            {isReady ? (
              <Bell className="w-6 h-6 text-emerald-400 animate-bounce shrink-0" />
            ) : isCompleted ? (
              <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
            ) : (
              <Clock className="w-6 h-6 text-amber-400 animate-spin shrink-0" />
            )}
            <div className="flex-1">
              <div className="text-xs font-bold uppercase tracking-wider">
                {ticket.status === 'ready' ? 'READY FOR PICKUP' : 'ORDER STATUS'}
              </div>
              <div className="text-sm font-bold">{getStatusText()}</div>
            </div>
          </div>

          {/* Stepper Progress */}
          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div
              className={`p-2 rounded-lg border ${
                ticket.status === 'waiting' || ticket.status === 'cooking' || isReady || isCompleted
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              1. 注文受付
            </div>
            <div
              className={`p-2 rounded-lg border ${
                ticket.status === 'cooking' || isReady || isCompleted
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              2. 丁寧に調理
            </div>
            <div
              className={`p-2 rounded-lg border ${
                isReady || isCompleted
                  ? 'bg-emerald-500/25 border-emerald-500/60 text-emerald-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              3. お受取
            </div>
          </div>

          {/* Receipt Breakdown */}
          <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 text-left text-xs space-y-2">
            <div className="text-slate-400 font-semibold border-b border-slate-800 pb-1.5 flex justify-between">
              <span>ご注文内容</span>
              <span className="font-mono tabular-nums">
                {new Date(ticket.createdAt).toLocaleTimeString('ja-JP', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>

            {ticket.items.map((cartItem) => (
              <div key={cartItem.item.id} className="flex justify-between text-slate-300">
                <span>
                  {cartItem.item.name} × {cartItem.quantity}
                </span>
                <span className="font-mono tabular-nums text-white">
                  ¥{(cartItem.item.price * cartItem.quantity).toLocaleString()}
                </span>
              </div>
            ))}

            {ticket.notes && (
              <div className="text-[11px] text-amber-300/80 pt-1">備考: {ticket.notes}</div>
            )}

            <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white text-sm">
              <span>合計金額</span>
              <span className="text-amber-400 font-mono">¥{ticket.totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* Barcode Mock Visual */}
          <div className="py-2 flex flex-col items-center justify-center opacity-85">
            <div className="h-8 flex items-center gap-[2px]">
              {Array.from({ length: 36 }).map((_, i) => (
                <div
                  key={i}
                  className="h-full bg-slate-300"
                  style={{
                    width: i % 3 === 0 ? '3px' : i % 2 === 0 ? '1.5px' : '2px',
                    opacity: i % 4 === 0 ? 0.7 : 1,
                  }}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 mt-1">
              * KUSHIMA-LANTERN-{ticket.ticketNumber} *
            </span>
          </div>

          {/* Demo Status Advance Control */}
          <div className="pt-2">
            {!isCompleted ? (
              <button
                onClick={advanceDemoStatus}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-amber-300 text-xs font-semibold border border-amber-500/20 transition-colors"
                title="受取ステータスのテスト切り替え"
              >
                <span>進捗シミュレーション（{ticket.status === 'cooking' ? '呼出済みにする' : '受取完了にする'}）</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => onUpdateStatus('cooking')}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>調理中ステータスに戻す (テスト用)</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0f1325] flex items-center justify-between gap-3">
          <button
            onClick={onClearTicket}
            className="text-xs text-red-400 hover:text-red-300 transition-colors"
          >
            整理券を破棄する
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};

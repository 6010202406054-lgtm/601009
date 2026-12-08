import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Ticket, Clock, SunMedium, Flame } from 'lucide-react';
import { ambientSound } from '../utils/audio';
import { OrderTicket } from '../types';

interface HeaderProps {
  activeTicket: OrderTicket | null;
  onOpenTicket: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTicket,
  onOpenTicket,
  cartCount,
  onOpenCart,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [countdownText, setCountdownText] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('ja-JP', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );

      // Sunset calculation for Kushima City: approx 17:48
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      // Opening hours: 17:00 to 21:00
      const currentSeconds = hours * 3600 + minutes * 60 + seconds;
      const openSeconds = 17 * 3600;
      const sunsetSeconds = 17 * 3600 + 48 * 60;
      const closeSeconds = 21 * 3600;

      if (currentSeconds >= openSeconds && currentSeconds <= closeSeconds) {
        setIsOpen(true);
        if (currentSeconds < sunsetSeconds) {
          const diff = sunsetSeconds - currentSeconds;
          const m = Math.floor(diff / 60);
          const s = diff % 60;
          setCountdownText(`日没マジックアワーまで あと${m}分${s}秒`);
        } else {
          const diff = closeSeconds - currentSeconds;
          const h = Math.floor(diff / 3600);
          const m = Math.floor((diff % 3600) / 60);
          setCountdownText(`本日点灯営業中（21:00まで あと${h}時間${m}分）`);
        }
      } else {
        // Outside 17-21, compute countdown to 17:00
        let diff = openSeconds - currentSeconds;
        if (diff < 0) {
          diff += 24 * 3600;
        }
        const h = Math.floor(diff / 3600);
        const m = Math.floor((diff % 3600) / 60);
        const s = diff % 60;
        setIsOpen(false);
        setCountdownText(`17:00点灯まで あと${h}時間${m}分${s}秒`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleAudio = () => {
    const playing = ambientSound.toggle();
    setIsAudioPlaying(playing);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0f20]/90 backdrop-blur-md border-b border-amber-500/15">
      {/* Slim Info Strip for Kushima sunset info */}
      <div className="bg-gradient-to-r from-amber-950/60 via-purple-950/50 to-amber-950/60 px-4 py-1 text-xs border-b border-amber-500/10 flex items-center justify-between text-amber-200/90">
        <div className="flex items-center gap-3 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="flex items-center gap-1">
            <SunMedium className="w-3.5 h-3.5 text-amber-400" />
            <span>宮崎県串間市 日没 17:48</span>
          </span>
          <span className="hidden sm:inline text-amber-400/40">·</span>
          <span className="hidden sm:flex items-center gap-1 font-mono tabular-nums text-amber-300">
            <Clock className="w-3 h-3 text-amber-400" />
            <span>現在時刻 {currentTime || '--:--:--'}</span>
          </span>
          <span className="text-amber-400/40">·</span>
          <span className="text-amber-100 font-medium truncate">{countdownText}</span>
        </div>

        <button
          onClick={handleToggleAudio}
          className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] transition-colors whitespace-nowrap ${
            isAudioPlaying
              ? 'bg-amber-500/25 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="海辺の波音と風鈴の環境音を切り替え"
        >
          {isAudioPlaying ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">波音 ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">波音 OFF</span>
            </>
          )}
        </button>
      </div>

      {/* Main Top Bar */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Flame className="w-4 h-4 text-amber-950 fill-amber-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap">
                串間海辺のランタンカフェ
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded font-medium ${
                  isOpen
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}
              >
                {isOpen ? '点灯営業中' : '17:00 OPEN'}
              </span>
            </div>
            <p className="text-[10px] text-amber-300/70 hidden sm:block tracking-wider uppercase font-sans">
              Kushima Seaside Lantern Cafe · Miyazaki Coast
            </p>
          </div>
        </a>

        {/* Navigation / Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-300 mr-2">
            <a href="#menu-section" className="hover:text-amber-300 transition-colors whitespace-nowrap">
              メニュー
            </a>
            <a href="#access-section" className="hover:text-amber-300 transition-colors whitespace-nowrap">
              アクセス・海辺情報
            </a>
            <a href="#wish-section" className="hover:text-amber-300 transition-colors whitespace-nowrap">
              ランタンに願いを
            </a>
          </nav>

          {/* Active Ticket Button if exists */}
          {activeTicket && (
            <button
              onClick={onOpenTicket}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold shadow-md hover:from-purple-500 hover:to-indigo-500 transition-all active:scale-95"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>整理券 #{activeTicket.ticketNumber}</span>
              {activeTicket.status === 'ready' && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              )}
            </button>
          )}

          {/* Cart Trigger Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs sm:text-sm font-bold shadow-lg shadow-amber-500/25 transition-all active:scale-95"
          >
            <span>注文・整理券</span>
            <span className="px-1.5 py-0.5 rounded-md bg-slate-950/20 text-[11px] font-mono tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

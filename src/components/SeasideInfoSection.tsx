import React, { useState } from 'react';
import {
  MapPin,
  Compass,
  Wind,
  Thermometer,
  Sunset,
  Send,
  Share2,
  Check,
  Camera,
  Heart,
  Navigation,
} from 'lucide-react';
import { LanternWish } from '../types';
import { triggerLanternSparkles } from '../utils/confetti';

const INITIAL_WISHES: LanternWish[] = [
  {
    id: 'w1',
    nickname: 'ユウナ (高2)',
    text: 'インターハイ予選で自己ベスト出せますように！',
    color: '#fbbf24',
    createdAt: Date.now() - 1000 * 60 * 25,
  },
  {
    id: 'w2',
    nickname: 'コウキ & レン',
    text: '放課後のこの景色最高！またみんなでテスト終わったら来ような',
    color: '#f43f5e',
    createdAt: Date.now() - 1000 * 60 * 50,
  },
  {
    id: 'w3',
    nickname: 'あおい',
    text: 'シーグラスソーダめっちゃ綺麗だった…！夕焼け空と撮れて大満足',
    color: '#38bdf8',
    createdAt: Date.now() - 1000 * 60 * 90,
  },
];

export const SeasideInfoSection: React.FC = () => {
  const [wishes, setWishes] = useState<LanternWish[]>(() => {
    try {
      const saved = localStorage.getItem('kushima_lantern_wishes');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_WISHES;
  });

  const [wishText, setWishText] = useState('');
  const [nickname, setNickname] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [wishSent, setWishSent] = useState(false);

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim()) return;

    const colors = ['#fbbf24', '#f43f5e', '#38bdf8', '#c084fc', '#34d399'];
    const newWish: LanternWish = {
      id: `w-${Date.now()}`,
      nickname: nickname.trim() || '串間の高校生',
      text: wishText.trim(),
      color: colors[Math.floor(Math.random() * colors.length)],
      createdAt: Date.now(),
    };

    const updated = [newWish, ...wishes.slice(0, 15)];
    setWishes(updated);
    try {
      localStorage.setItem('kushima_lantern_wishes', JSON.stringify(updated));
    } catch {
      // ignore
    }

    triggerLanternSparkles();
    setWishText('');
    setNickname('');
    setWishSent(true);
    setTimeout(() => setWishSent(false), 2500);
  };

  const handleShare = async () => {
    const shareData = {
      title: '串間海辺のランタンカフェ (Kushima Seaside Lantern Cafe)',
      text: '宮崎県串間市の海辺に夕方だけ現れる幻想的なランタンカフェ✨ 放課後や週末の海風を感じながら特産スイーツを楽しもう！ #串間海辺のランタンカフェ #串間市 #宮崎カフェ #夕焼けカフェ',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fall back to copy
      }
    }

    navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <section id="access-section" className="py-14 px-4 max-w-6xl mx-auto scroll-mt-20">
      {/* 2-Column Grid: Left Access & Sea Weather / Right Lantern Wishes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Access & Seaside Weather Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium tracking-wider uppercase mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Location & Coastal Weather</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              海辺のアクセス・本日のコンディション
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              宮崎県串間市の雄大な日南海岸・夕暮れの波打ち際特設デッキ
            </p>
          </div>

          {/* Today's Sea Condition Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 to-indigo-950/60 border border-amber-500/20 backdrop-blur-md">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-3">
              <Sunset className="w-4 h-4 text-amber-400" />
              <span>本日の海辺コンディション · 串間市高松海岸</span>
            </h3>

            <div className="grid grid-cols-3 gap-3 text-center mb-4">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <Thermometer className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                <div className="text-[10px] text-slate-400">海辺気温 / 水温</div>
                <div className="text-sm font-bold text-white font-mono">19°C / 21°C</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <Wind className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                <div className="text-[10px] text-slate-400">夕暮れの風</div>
                <div className="text-sm font-bold text-white">3.2m/s (穏やかな夕凪)</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <Camera className="w-4 h-4 text-pink-400 mx-auto mb-1" />
                <div className="text-[10px] text-slate-400">マジックアワー</div>
                <div className="text-sm font-bold text-amber-300 font-mono">17:45〜18:25</div>
              </div>
            </div>

            {/* Teen Tips Callout */}
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-amber-300">
                📸 写真映えワンポイントアドバイス
              </p>
              <p>
                日没直後（18:05頃）は、空の紫グラデーションと水面に浮かぶランタンの反射光が最もドラマチックに重なります。
                浜風で少し冷えるので、上着を1枚持参するのがおすすめです！
              </p>
            </div>
          </div>

          {/* Location details card */}
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">店舗所在地</h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  宮崎県串間市高松海岸特設ウッドデッキ（恋ヶ浦サーフビーチ近郊）
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  ※ 荒天・強風時は安全のため点灯を休止する場合があります。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                <Navigation className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">交通アクセス</h4>
                <ul className="text-xs text-slate-300 mt-0.5 space-y-1 list-disc list-inside">
                  <li>JR日南線「串間駅」または「福島高松駅」より車・タクシーで約10〜12分</li>
                  <li>海岸線サイクリングロード沿い（自転車駐輪ラック完備）</li>
                  <li>海浜公園無料駐車場（約40台）利用可</li>
                </ul>
              </div>
            </div>

            {/* Social Share Callout */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-400">友達にこの場所を教える</span>
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold border border-amber-500/20 transition-all active:scale-95"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>リンクをコピーしました!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>SNSでシェア</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Interactive Lantern Wish (海辺のランタン流し) */}
        <div
          id="wish-section"
          className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/90 via-[#131a38] to-[#1c1a32] border border-amber-500/25 backdrop-blur-md space-y-5"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-pink-400 font-medium tracking-wider uppercase mb-1">
              <Heart className="w-3.5 h-3.5" />
              <span>Make a Seaside Wish</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              海辺のランタンに願いを
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              串間の海へ、あなたの言葉を込めた灯りを浮かべてみませんか？
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSendWish} className="space-y-3">
            <div>
              <input
                type="text"
                placeholder="願いごと・今日のひと言（例: 大会で勝ちたい！/ 夕焼け綺麗）"
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                maxLength={45}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="ニックネーム (例: みなみ、高3)"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                maxLength={12}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" />
                <span>海に浮かべる</span>
              </button>
            </div>
          </form>

          {wishSent && (
            <div className="p-2.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs text-center animate-in fade-in">
              ✨ ランタンが海へ浮かびました！上のキャンバスにも灯りが瞬いています。
            </div>
          )}

          {/* Floating Wishes Stream */}
          <div className="space-y-2.5 pt-2">
            <div className="text-[11px] text-slate-400 font-semibold">
              最近浮かべられたランタンのメッセージ
            </div>

            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {wishes.map((w) => (
                <div
                  key={w.id}
                  className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3 hover:border-amber-500/30 transition-colors"
                >
                  <div
                    className="w-3 h-3 rounded-full mt-1 shrink-0 animate-pulse shadow-md"
                    style={{ backgroundColor: w.color, boxShadow: `0 0 10px ${w.color}` }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-200 leading-snug break-words">{w.text}</p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500">
                      <span className="font-medium text-amber-300/80">{w.nickname}</span>
                      <span>·</span>
                      <span>
                        {new Date(w.createdAt).toLocaleTimeString('ja-JP', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

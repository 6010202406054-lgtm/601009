import React from 'react';
import { Sparkles, MapPin, Sunset, ArrowDown, Waves } from 'lucide-react';
import { LanternCanvas } from './LanternCanvas';

interface HeroProps {
  onExploreMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu }) => {
  return (
    <section className="relative w-full min-h-[540px] md:min-h-[620px] flex items-center justify-center overflow-hidden border-b border-amber-500/15">
      {/* Background Image with Twilight Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_seaside_lantern_twilight_1792733008272.jpg"
          alt="串間海辺のランタンカフェ 夕暮れの海と温かいランタンの灯り"
          className="w-full h-full object-cover object-center filter brightness-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1022] via-[#0c1022]/60 to-purple-950/40" />
        <div className="absolute inset-0 bg-radial-[circle_at_bottom] from-amber-500/15 via-transparent to-transparent" />
      </div>

      {/* Floating Canvas on top of image for interactive touch lanterns & waves */}
      <div className="absolute inset-0 z-10">
        <LanternCanvas />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 py-16 text-center flex flex-col items-center">
        {/* Subtitle kicker with subtle typography */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs font-medium mb-4 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>夕暮れの海辺にだけ現れる幻想カフェ · 串間市高松海岸</span>
        </div>

        {/* Hero Catchphrase */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-tight drop-shadow-md">
          放課後、<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-300 to-amber-100">夕焼けが海に溶けるとき。</span>
        </h1>

        <p className="max-w-xl text-slate-200 text-sm sm:text-base leading-relaxed mb-8 drop-shadow">
          宮崎県串間市の波打ち際に、夕暮れ時だけ灯る小さなランタンカフェ。
          友達との帰り道や週末の黄昏時。
          潮風を感じながら、地元特産のスイーツや映えドリンクで特別なひとときを。
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <button
            onClick={onExploreMenu}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/30 transition-all hover:scale-105 active:scale-95"
          >
            <span>本日のメニューを見る</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <a
            href="#access-section"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/70 hover:bg-slate-800/80 text-amber-200 text-sm font-medium border border-amber-400/20 backdrop-blur-md transition-all hover:scale-105"
          >
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>海辺のアクセス・場所</span>
          </a>
        </div>

        {/* 3 Key feature highlights in single clean row */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-xl w-full text-center">
          <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/40 backdrop-blur-md">
            <Sunset className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">17:00〜21:00</div>
            <div className="text-[10px] text-slate-400">日没マジックアワー</div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/40 backdrop-blur-md">
            <Waves className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">串間特産メニュー</div>
            <div className="text-[10px] text-slate-400">紅はるか & 日向夏</div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/40 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-orange-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">スマホ整理券</div>
            <div className="text-[10px] text-slate-400">並ばず砂浜で受取</div>
          </div>
        </div>

        {/* Interactive canvas hint */}
        <div className="mt-6 text-[11px] text-amber-300/80 tracking-wide">
          ✨ 画面をタップすると、波間にあなたのランタンが灯ります
        </div>
      </div>
    </section>
  );
};

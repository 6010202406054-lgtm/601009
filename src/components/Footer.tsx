import React from 'react';
import { Flame } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#070a16] border-t border-slate-800 text-slate-400 text-xs py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-slate-950">
            <Flame className="w-4 h-4 fill-slate-950" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">串間海辺のランタンカフェ</div>
            <div className="text-[10px] text-slate-500">
              Kushima Seaside Lantern Cafe · 宮崎県串間市
            </div>
          </div>
        </div>

        {/* Manners & Notes */}
        <div className="text-center md:text-left text-[11px] text-slate-400 max-w-md leading-relaxed">
          <p>営業時間: 17:00 〜 21:00（荒天時休業）</p>
          <p className="text-slate-500 mt-0.5">
            ※ 串間のきれいな海を守るため、飲食後のカップやゴミは所定の回収BOXへお願いいたします。
          </p>
        </div>

        {/* Copyright */}
        <div className="text-[11px] text-slate-500 text-center md:text-right">
          © {new Date().getFullYear()} 串間海辺のランタンカフェ. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

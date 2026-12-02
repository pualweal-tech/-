import React from 'react';
import { Compass, Download, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="download" className="relative bg-[#091116] text-white overflow-hidden">
      {/* 1. Mountain & Ancient Town Dusk Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/hero-temple.jpg" 
          alt="Ancient Temple at Dusk" 
          className="w-full h-full object-cover object-bottom filter brightness-25 contrast-125 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091116] via-[#091116]/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 pt-24 pb-12 text-center">
        
        {/* Main Cultural Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight max-w-2xl mx-auto">
          加入万千文化行者，<br />
          开启你的华夏寻古之旅
        </h2>
        <p className="mt-4 text-sm text-white/75 max-w-lg mx-auto">
          无感离线记录，山河古建自动归档。屿间客户端现已全平台开放体验。
        </p>

        {/* Center CTA Button */}
        <div className="mt-8 flex justify-center">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF2A5F] hover:bg-[#E01E50] text-white shadow-glow-coral transition-all duration-200 hover:scale-105 active:scale-95 group font-bold text-sm"
          >
            <Compass className="w-4 h-4" />
            <span>免费安装「屿间」客户端</span>
          </a>
        </div>

        {/* 4 Grouped Link Columns in Authentic Chinese */}
        <div className="mt-20 pt-10 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-left text-xs">
          <div>
            <h4 className="font-mono font-bold tracking-wider text-[#34D399] uppercase mb-4 text-[11px]">
              产品功能
            </h4>
            <ul className="space-y-2.5 text-white/70 font-medium">
              <li><a href="#datong-route" className="hover:text-white transition-colors">离线古建轨迹</a></li>
              <li><a href="#datong-route" className="hover:text-white transition-colors">石窟造像时空便签</a></li>
              <li><a href="#cultural-track" className="hover:text-white transition-colors">四重影视纪实</a></li>
              <li><a href="#multi-devices" className="hover:text-white transition-colors">精装旅书印制</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-bold tracking-wider text-[#34D399] uppercase mb-4 text-[11px]">
              探索线路
            </h4>
            <ul className="space-y-2.5 text-white/70 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">晋北古建三日慢行</a></li>
              <li><a href="#" className="hover:text-white transition-colors">五台山唐宋寺观巡礼</a></li>
              <li><a href="#" className="hover:text-white transition-colors">晋东南宋金古木构</a></li>
              <li><a href="#" className="hover:text-white transition-colors">河西走廊丝路石窟</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-bold tracking-wider text-[#34D399] uppercase mb-4 text-[11px]">
              学术与设计
            </h4>
            <ul className="space-y-2.5 text-white/70 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">毕业设计手记</a></li>
              <li><a href="#" className="hover:text-white transition-colors">中国传统建筑测绘数字化</a></li>
              <li><a href="#" className="hover:text-white transition-colors">多源传感器轨迹融合算法</a></li>
              <li><a href="#" className="hover:text-white transition-colors">东方色彩体系与交互规范</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-bold tracking-wider text-[#34D399] uppercase mb-4 text-[11px]">
              帮助与支持
            </h4>
            <ul className="space-y-2.5 text-white/70 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">使用指引与常见问题</a></li>
              <li><a href="#" className="hover:text-white transition-colors">联系设计团队</a></li>
              <li><a href="#" className="hover:text-white transition-colors">学术指导委员会</a></li>
              <li><a href="#" className="hover:text-white transition-colors">隐私保护与开源协议</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 gap-4">
          <div>
            © 2026 屿间 Yujian · 毕业设计课题成果项目 · 晋ICP备20261122号
          </div>

          <div className="flex items-center gap-2 text-white/50">
            <ShieldCheck className="w-4 h-4 text-[#34D399]" />
            <span>纯净无广告 · 传统文化数字化传承</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

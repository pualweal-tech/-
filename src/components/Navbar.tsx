import React, { useState, useEffect } from 'react';
import { Compass, Menu, X, Download } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 flex justify-center pointer-events-none">
      <div 
        className={`w-full max-w-3xl rounded-full px-6 py-2.5 flex items-center justify-between pointer-events-auto transition-all duration-500 ${
          scrolled 
            ? 'bg-[#FCFAF6]/90 backdrop-blur-xl shadow-lg border border-black/5 text-[#0D1B2A]' 
            : 'bg-black/35 backdrop-blur-md border border-white/20 text-white'
        }`}
      >
        {/* Brand Logo & Chinese Name */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-[#FF2A5F] flex items-center justify-center p-1.5 text-white shadow-sm group-hover:scale-105 transition-transform">
            <Compass className="w-full h-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-wider leading-tight">屿间</span>
            <span className="text-[9px] font-bold tracking-widest uppercase opacity-60 -mt-0.5">YUJIAN · 毕业设计</span>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-bold tracking-wide">
          <a href="#datong-route" className="hover:text-[#FF2A5F] transition-colors">大同古建寻踪</a>
          <a href="#cultural-track" className="hover:text-[#FF2A5F] transition-colors">东方行迹札记</a>
          <a href="#multi-devices" className="hover:text-[#FF2A5F] transition-colors">光影画卷</a>
          <a href="#travel-book" className="hover:text-[#FF2A5F] transition-colors">精装旅书</a>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a 
            href="#download" 
            className="px-4 py-1.5 rounded-full bg-[#FF2A5F] hover:bg-[#E01E50] text-white text-xs font-bold shadow-sm hover:shadow-glow-coral transition-all active:scale-95 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>下载体验</span>
          </a>
        </div>
      </div>
    </header>
  );
};

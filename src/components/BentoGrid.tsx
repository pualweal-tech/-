import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Battery, ShieldCheck, Hand, Sparkles, Compass } from 'lucide-react';

export const BentoGrid: React.FC = () => {
  const [privacyPublic, setPrivacyPublic] = useState(true);

  return (
    <section className="py-24 bg-[#FCFAF6] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Section Headline */}
        <div className="text-center mb-14">
          <span className="text-xs font-mono font-bold tracking-widest text-[#FF2A5F] uppercase block mb-2">
            CORE CAPABILITIES · 核心硬核特性
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0D1B2A] tracking-tight">
            每一处巧思，皆为沉浸探索而生
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0D1B2A]/60">
            专为野外古建寻访与复杂环境打造的智能软硬件协同体系。
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Card 1: Full-width Dark Navy Banner */}
          <div className="md:col-span-12 rounded-[28px] bg-[#0A1926] p-8 md:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-card-elevated">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#34D399] mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>端侧全私密加密体系</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                完全自主的隐私控制
              </h3>
              <p className="mt-2 text-sm text-white/70">
                每一处探访的私密古刹坐标与行迹，完全由你决定向谁公开。
              </p>
            </div>

            {/* Privacy Toggle & Avatar Cluster */}
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/15">
              <button 
                onClick={() => setPrivacyPublic(!privacyPublic)}
                className="flex items-center gap-2 text-xs font-bold text-white hover:text-[#38BDF8] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                <span>{privacyPublic ? '所有人可见 (公开共享)' : '仅密友可见 (私密同航)'}</span>
              </button>

              {/* Avatar Cluster */}
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-7 w-7 rounded-full ring-2 ring-[#0A1926]" src="/assets/image1_181_349.png" alt="User 1" />
                <img className="inline-block h-7 w-7 rounded-full ring-2 ring-[#0A1926]" src="/assets/image7_181_349.png" alt="User 2" />
                <img className="inline-block h-7 w-7 rounded-full ring-2 ring-[#0A1926]" src="/assets/image8_181_349.png" alt="User 3" />
              </div>
            </div>
          </div>

          {/* Card 2: Academic & Cultural Recognition */}
          <div className="md:col-span-4 rounded-[28px] bg-white p-8 flex flex-col justify-between border border-black/5 shadow-soft-float">
            <span className="text-[11px] font-mono font-bold tracking-widest text-[#0D1B2A]/50 uppercase">
              ACADEMIC CITATIONS · 学术指导与合作
            </span>
            <div className="space-y-3.5 my-5">
              <div className="text-lg font-bold text-[#0D1B2A] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#FF2A5F]" />
                <span>中国文化遗产数字化研究所</span>
              </div>
              <div className="text-sm font-medium text-[#0D1B2A]/70">
                云冈石窟三维激光点云扫描档案协同
              </div>
              <div className="text-sm font-medium text-[#0D1B2A]/70">
                晋北古建筑测绘地理坐标数据库
              </div>
            </div>
            <span className="text-[10px] text-gray-400">高校毕业设计优秀立项推荐</span>
          </div>

          {/* Card 3: Works offline */}
          <div className="md:col-span-4 rounded-[28px] relative overflow-hidden p-8 flex flex-col justify-end text-white shadow-soft-float min-h-[300px]">
            <img 
              src="/assets/1c826d87ebf480447dbb8ecb8a47c7bb.jpg" 
              alt="悬空寺绝壁" 
              className="absolute inset-0 w-full h-full object-cover filter brightness-70 contrast-115" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white tracking-tight">
                离线断网自运行
              </h3>
              <p className="mt-2 text-xs text-white/80 leading-relaxed">
                深山峡谷与偏僻古寺无网络信号？<br />
                屿间本地高精缓存，连网后无缝平滑对齐。
              </p>
            </div>
          </div>

          {/* Card 4: Battery-efficient */}
          <div className="md:col-span-4 rounded-[28px] bg-[#16382B] p-8 text-white flex flex-col justify-between shadow-soft-float">
            <div>
              <h3 className="text-2xl font-black text-white tracking-tight leading-tight">
                低功耗运动学唤醒
              </h3>
              <p className="mt-2 text-xs text-white/75 leading-relaxed">
                全天静默记录电耗低于 3.5%，<br />
                无需携带沉重充电宝。
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="w-24 h-36 rounded-3xl border-4 border-white/20 p-2 flex flex-col justify-end relative shadow-inner">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-white/40 rounded-t-sm" />
                <div className="w-full h-28 rounded-2xl bg-gradient-to-t from-[#22C55E] to-[#4ADE80] flex items-center justify-center shadow-lg">
                  <span className="text-[10px] font-mono font-extrabold text-[#0D1B2A] transform -rotate-90 whitespace-nowrap">
                    续航超 96%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Geographic Heritage */}
          <div className="md:col-span-6 rounded-[28px] bg-[#0A1E38] p-8 text-white relative overflow-hidden shadow-soft-float min-h-[170px] flex flex-col justify-center">
            <img 
              src="/assets/datong-map.jpg" 
              alt="Map Outline" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 filter invert" 
            />
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white tracking-tight">
                为文化行者而生，<br />由寻古探险者雕琢
              </h3>
              <p className="mt-2 text-xs text-white/70">
                融合历史文献与现代高程传感器的数字行囊。
              </p>
            </div>
          </div>

          {/* Card 6: Pure Ad-Free Experience */}
          <div className="md:col-span-6 rounded-[28px] bg-[#FF2A5F] p-8 text-white relative overflow-hidden shadow-glow-coral min-h-[170px] flex items-center justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                永久纯粹，<br />零商业广告
              </h3>
              <p className="mt-2 text-xs text-white/90">
                不设开屏等待，还古迹探索以最清净的本真。
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
              <Hand className="w-7 h-7 transform rotate-12" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

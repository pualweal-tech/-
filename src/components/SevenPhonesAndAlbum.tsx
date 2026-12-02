import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Sparkles, Heart, Compass, ArrowDown, Layers, Image as ImageIcon } from 'lucide-react';

export const SevenPhonesAndAlbum: React.FC = () => {
  // Controls convergence: false = 7 floating phones; true = converged into open album with 4 popping photos
  const [converged, setConverged] = useState<boolean>(false);

  // 7 Unique Phones with Cultural & Scenic Images from 素材
  const SEVEN_PHONES = [
    { id: 1, title: '云冈石窟造像', subtitle: '第二十窟大佛', img: '/assets/33c949a8d9d45a62b67c26044f40447f.jpg', floatDelay: 0, xOffset: '-translate-x-3' },
    { id: 2, title: '华严寺大殿', subtitle: '辽代重檐歇山', img: '/assets/04c7fad501674580f9f550c41b74edd1.jpg', floatDelay: 0.8, xOffset: 'translate-y-4' },
    { id: 3, title: '悬空寺凌霄飞阁', subtitle: '金龙峡万仞峭壁', img: '/assets/1c826d87ebf480447dbb8ecb8a47c7bb.jpg', floatDelay: 1.4, xOffset: '-translate-y-3' },
    { id: 4, title: '大同古城晨雾', subtitle: '古刹与高台', img: '/assets/hero-temple.jpg', floatDelay: 0.4, xOffset: 'translate-y-2' },
    { id: 5, title: '恒山北岳松涛', subtitle: '苍峰绝顶', img: '/assets/7e7df3e93e9a4d40416f15fe6a98ae50.jpg', floatDelay: 1.8, xOffset: '-translate-x-2' },
    { id: 6, title: '佛光寺东大殿', subtitle: '唐代古建孤品', img: '/assets/d95a3da8d0e78ea2d10b2884700858a6.jpg', floatDelay: 0.6, xOffset: 'translate-y-5' },
    { id: 7, title: '善化寺三圣殿', subtitle: '金代雄浑遗构', img: '/assets/e6d309382a4713e0447bb2d05dc11673.jpg', floatDelay: 1.2, xOffset: '-translate-y-4' },
  ];

  // 4 Popping Traveler Portrait Photos from the Album
  const POP_PHOTOS = [
    {
      id: 1,
      title: "大同古刹下的凝望",
      author: "林晨 · 旅者肖像",
      date: "2026.10 · 华严寺回廊",
      img: "/assets/image0_181_349.jpeg",
      rotate: "-rotate-6",
      offset: "-translate-x-12 -translate-y-8"
    },
    {
      id: 2,
      title: "悬空绝壁前的微笑",
      author: "苏微 · 行走手账",
      date: "2026.10 · 浑源金龙峡",
      img: "/assets/image5_181_349.jpeg",
      rotate: "rotate-8",
      offset: "translate-x-14 -translate-y-6"
    },
    {
      id: 3,
      title: "晚霞古城墙车窗剪影",
      author: "周也 · 追光日志",
      date: "2026.10 · 善化古道",
      img: "/assets/image6_181_349.jpeg",
      rotate: "-rotate-3",
      offset: "-translate-x-8 translate-y-12"
    },
    {
      id: 4,
      title: "石窟风马与山野微风",
      author: "陈远 · 人文摄影",
      date: "2026.10 · 云冈武州山",
      img: "/assets/0adb3ed794717f2ecd8f0e73e4ca133b.jpg",
      rotate: "rotate-5",
      offset: "translate-x-10 translate-y-10"
    }
  ];

  return (
    <section id="multi-devices" className="py-28 md:py-36 bg-[#FCFAF6] relative overflow-hidden transition-all duration-700">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-bold tracking-widest text-[#FF2A5F] uppercase block mb-2">
            MOMENTS CONVERGENCE · 时空聚合
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0D1B2A] tracking-tight">
            从散落的屏幕，汇聚成永恒画册
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0D1B2A]/65">
            一路拍摄的古建与人物肖像，自由穿梭于七台终端之间，最终一键归拢为沉甸甸的纸本记忆。
          </p>

          {/* Interactive Toggle for the Convergence Animation */}
          <div className="mt-7 inline-flex items-center gap-3 p-1.5 rounded-full bg-black/5 border border-black/5">
            <button
              onClick={() => setConverged(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                !converged 
                  ? 'bg-[#FF2A5F] text-white shadow-glow-coral' 
                  : 'text-[#0D1B2A]/60 hover:text-[#0D1B2A]'
              }`}
            >
              ① 七机流动画卷 (Floating Mode)
            </button>

            <button
              onClick={() => setConverged(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                converged 
                  ? 'bg-[#0D1B2A] text-white shadow-md' 
                  : 'text-[#0D1B2A]/60 hover:text-[#0D1B2A]'
              }`}
            >
              ② 归拢装订画册 (Album Convergence)
            </button>
          </div>
        </div>

        {/* =========================================================================
            STAGE 3: SEVEN FLOATING PHONES (User's requirement:
            一个手机模型变为七个手机模型摆在页面上，做漂浮和轻微上下移动效果，展示素材库旅游图片)
            ========================================================================= */}
        {!converged && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative py-10"
          >
            {/* 7 Phones Array with Staggered Floating Levitation */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 md:gap-5 justify-center">
              {SEVEN_PHONES.map((phone, idx) => (
                <motion.div
                  key={phone.id}
                  animate={{ 
                    y: [0, -10, 0],
                  }}
                  transition={{ 
                    duration: 3.2 + (idx % 3) * 0.5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: phone.floatDelay 
                  }}
                  className={`flex flex-col items-center group cursor-pointer ${phone.xOffset}`}
                >
                  {/* Phone Bezel */}
                  <div className="w-[155px] sm:w-[165px] aspect-[9/18] rounded-[30px] bg-[#121417] p-1.5 shadow-xl border-[2.5px] border-[#2A2F37] group-hover:scale-105 group-hover:border-[#FF2A5F] transition-all duration-300">
                    <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-black flex flex-col justify-between p-2">
                      <img 
                        src={phone.img} 
                        alt={phone.title} 
                        className="absolute inset-0 w-full h-full object-cover filter brightness-95 group-hover:scale-110 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />

                      {/* Small in-phone header */}
                      <div className="relative z-10 flex justify-between text-white text-[8px] font-mono">
                        <span>09:41</span>
                        <span className="text-[#34D399] font-bold">● 屿间</span>
                      </div>

                      {/* Small in-phone footer */}
                      <div className="relative z-10 text-white">
                        <div className="text-[10px] font-black truncate">{phone.title}</div>
                        <div className="text-[8px] text-white/70 truncate">{phone.subtitle}</div>
                      </div>
                    </div>
                  </div>

                  <span className="mt-2 text-[10px] font-bold text-[#0D1B2A]/60 group-hover:text-[#FF2A5F] transition-colors">
                    0{idx + 1} · {phone.title.slice(0, 4)}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Hint to trigger convergence */}
            <div className="mt-12 text-center">
              <button 
                onClick={() => setConverged(true)}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#FF2A5F] hover:underline"
              >
                <span>下滑或点击将七台手机界面归入实体画册</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </button>
            </div>
          </motion.div>
        )}

        {/* =========================================================================
            STAGE 4: ALL 7 PHONES CONVERGED INTO TRAVEL BOOK / ALBUM +
            FOUR TRAVEL PHOTOS POPPING OUT FROM THE BOOK SPREAD!
            (User's requirement: 所有手机界面都归到下方画册。四张旅行照片分别从相册页面弹出，主要为人物旅行照片)
            ========================================================================= */}
        {converged && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", damping: 20 }}
            className="relative py-8"
          >
            {/* Hardcover Open Travel Book Container */}
            <div className="relative max-w-4xl mx-auto rounded-3xl bg-[#0B151F] p-4 sm:p-7 shadow-2xl border border-white/20">
              
              {/* Outer Hardcover Spine & Thickness */}
              <div className="relative bg-white rounded-2xl p-6 sm:p-10 shadow-inner min-h-[460px] flex flex-col md:flex-row items-center justify-between border border-black/10">
                
                {/* Left Page of Album */}
                <div className="flex-1 text-left md:pr-10 border-b md:border-b-0 md:border-r border-black/10 pb-6 md:pb-0">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF2A5F]/10 text-[#FF2A5F] text-[10px] font-bold uppercase tracking-wider mb-3">
                    <BookOpen className="w-3 h-3" />
                    <span>东方古建慢游纪念集 · 第一卷</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-[#0D1B2A] tracking-tight">
                    晋北大同 · 千年文脉归卷
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#0D1B2A]/75 leading-relaxed font-serif">
                    “自平城古都而起，经云冈飞天、恒山断壁，至浑源悬空古阁。一百三十八公里行迹，皆已编织入册。”
                  </p>

                  <div className="mt-6 flex items-center gap-6 text-[11px] font-mono font-bold text-[#0D1B2A]/60 pt-4 border-t border-black/5">
                    <div>
                      <div className="text-[9px] uppercase tracking-wider text-gray-400">收录古迹</div>
                      <div className="text-base text-[#FF2A5F] font-black">7 处殿宇</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-wider text-gray-400">空间原画</div>
                      <div className="text-base text-[#0D1B2A] font-black">64 张原图</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-wider text-gray-400">总海拔跨度</div>
                      <div className="text-base text-[#34D399] font-black">760 米</div>
                    </div>
                  </div>
                </div>

                {/* Right Page of Album */}
                <div className="flex-1 md:pl-10 text-left pt-6 md:pt-0">
                  <div className="text-xs font-mono font-bold text-gray-400 mb-2">PAGE 01 - 04 · 光影选粹</div>
                  <div className="grid grid-cols-2 gap-3 aspect-video rounded-xl overflow-hidden bg-black/5 p-2">
                    <img src="/assets/04c7fad501674580f9f550c41b74edd1.jpg" alt="thumb1" className="w-full h-full object-cover rounded-lg" />
                    <img src="/assets/33c949a8d9d45a62b67c26044f40447f.jpg" alt="thumb2" className="w-full h-full object-cover rounded-lg" />
                    <img src="/assets/1c826d87ebf480447dbb8ecb8a47c7bb.jpg" alt="thumb3" className="w-full h-full object-cover rounded-lg" />
                    <img src="/assets/hero-temple.jpg" alt="thumb4" className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div className="mt-3 text-right text-[10px] font-mono text-gray-400">
                    屿间精装布面烫金纪念本 · 毕业设计学术典藏
                  </div>
                </div>

              </div>

              {/* =========================================================================
                  FOUR TRAVEL PHOTOS POPPING OUT FROM THE ALBUM SPREAD!
                  (User's requirement: 四张旅行照片分别从相册页面弹出，主要为人物旅行照片等)
                  ========================================================================= */}
              <div className="absolute inset-0 pointer-events-none z-30">
                {POP_PHOTOS.map((photo, i) => (
                  <motion.div
                    key={photo.id}
                    initial={{ scale: 0.3, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 160, 
                      damping: 15, 
                      delay: 0.2 + i * 0.15 
                    }}
                    className={`absolute pointer-events-auto cursor-pointer ${photo.rotate} ${
                      i === 0 ? '-top-10 -left-4 sm:-left-12' :
                      i === 1 ? '-top-12 -right-4 sm:-right-12' :
                      i === 2 ? '-bottom-10 -left-2 sm:-left-8' :
                      '-bottom-12 -right-2 sm:-right-8'
                    }`}
                  >
                    <div className="w-44 sm:w-52 rounded-2xl bg-white p-2.5 shadow-2xl border-2 border-white hover:scale-110 hover:rotate-0 hover:z-50 transition-all duration-300">
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black/5 mb-2">
                        <img src={photo.img} alt={photo.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-[11px] font-bold text-[#0D1B2A] truncate leading-tight">
                        {photo.title}
                      </div>
                      <div className="flex items-center justify-between text-[9px] font-mono text-gray-500 mt-1">
                        <span>{photo.author}</span>
                        <span className="text-[#FF2A5F]">{photo.date}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>

            {/* Reset to 7 phones button */}
            <div className="mt-12 text-center">
              <button 
                onClick={() => setConverged(false)}
                className="px-6 py-2.5 rounded-full bg-white text-[#0D1B2A] border border-black/10 text-xs font-bold hover:bg-gray-50 transition-colors shadow-sm"
              >
                ← 返回七机浮动画卷展示
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Compass, Play, MapPin, ArrowDown, ChevronRight, Volume2, Calendar, Clock, Sparkles } from 'lucide-react';

export const UnifiedScrollytelling: React.FC = () => {
  // Current interactive story phase:
  // Phase 0: Hero initial rest (Phone center-bottom, half-visible, leaning forward 16deg, popup card below)
  // Phase 1: Phone moves to center-left, map morphs into floating photo sticky notes
  // Phase 2: Right side text rolls out step 1 ("一眼千年...")
  // Phase 3: Right side text rolls out step 2 ("穿行浑源..."), phone nudges slightly right
  // Phase 4: Right side text rolls out step 3 ("每一次步履停歇...")
  // Phase 5: Dark mode celadon grey-green (#152225), phone glides to center-right, Video 1 pops up
  // Phase 6: Video 2 pops up, progress 50%
  // Phase 7: Video 3 pops up, progress 75%
  // Phase 8: Video 4 pops up, progress 100%
  const [phase, setPhase] = useState<number>(0);

  // Wheel listener with throttle to give crisp, deliberate, elegant stepping
  const lastScrollTime = useRef<number>(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime.current < 500) return; // 500ms debounce for graceful feel

      if (e.deltaY > 30) {
        // scroll down
        setPhase((prev) => {
          if (prev < 8) {
            lastScrollTime.current = now;
            return prev + 1;
          }
          return prev;
        });
      } else if (e.deltaY < -30) {
        // scroll up
        setPhase((prev) => {
          if (prev > 0) {
            lastScrollTime.current = now;
            return prev - 1;
          }
          return prev;
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // 4 Cultural Video Chapters
  const VIDEO_CHAPTERS = [
    {
      id: 1,
      title: "华严晨钟 · 辽金木构的呼吸",
      subtitle: "大同古城 · 上华严寺大雄宝殿",
      desc: "单檐歇山之冠，重檐鸱吻凌空三米。清晨群鸽掠过辽代绿琉璃剪边，斜阳透过棂花格扇，殿内彩塑静默伫立千载。",
      image: "/assets/04c7fad501674580f9f550c41b74edd1.jpg",
      progress: "25%",
      time: "02:45",
      elevation: "1,040m"
    },
    {
      id: 2,
      title: "云冈微笑 · 佛光破晓的千佛造像",
      subtitle: "云冈区 · 昙曜五窟第二十窟",
      desc: "大佛面庞丰圆，目光悠远，凝聚北魏平城胡汉交融的雄浑气度。砂岩斧凿斑驳，指尖所触皆是一千五百年石刻温度。",
      image: "/assets/33c949a8d9d45a62b67c26044f40447f.jpg",
      progress: "50%",
      time: "03:12",
      elevation: "1,120m"
    },
    {
      id: 3,
      title: "飞阁凌空 · 恒山绝壁的悬空奇迹",
      subtitle: "浑源县 · 金龙峡翠屏峰峭壁",
      desc: "危楼高百尺，手可摘星辰。三十余根立木飞梁借暗岩稳托，殿宇嵌于万仞绝壁之上，风吹铜铃铎声回荡金龙峡谷。",
      image: "/assets/1c826d87ebf480447dbb8ecb8a47c7bb.jpg",
      progress: "75%",
      time: "04:05",
      elevation: "1,260m"
    },
    {
      id: 4,
      title: "古城长烟 · 暮色里坊的人间烟火",
      subtitle: "大同古城 · 善化寺与鼓楼青砖古巷",
      desc: "转经僧人的背影渐隐于古城弄堂，晚风拂过钟鼓楼飞檐，青砖黛瓦间升腾起北方重镇千百年来沉稳的温存烟火。",
      image: "/assets/5e9f31e69989056d7d2f5ef388f6fa9c.jpg",
      progress: "100%",
      time: "01:58",
      elevation: "1,045m"
    }
  ];

  // Current Video Index for Phase 5..8
  const currentVideoIdx = Math.max(0, Math.min(3, phase - 5));

  // Is Dark Mode Active?
  const isDarkMode = phase >= 5;

  return (
    <div 
      className={`relative w-full min-h-screen overflow-hidden transition-colors duration-1000 ${
        isDarkMode ? 'bg-[#152225] text-white' : 'bg-[#FCFAF6] text-[#0D1B2A]'
      }`}
    >
      {/* =========================================================================
          BACKGROUND LAYERS
          Phase 0: Temple Morning Mist Background
          Phase 1..4: Warm Canvas #FCFAF6
          Phase 5..8: Matte Mineral Celadon / Slate Grey-Green #152225
          ========================================================================= */}
      <div 
        className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none z-0 ${
          phase === 0 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img 
          src="/assets/hero-temple.jpg" 
          alt="大同古城晨雾古寺" 
          className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-[#0D161B]/95" />
      </div>

      {/* Dark Mode Celadon Glows */}
      {isDarkMode && (
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-[#1E3A3A]/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#0E1719]/60 rounded-full blur-3xl" />
        </div>
      )}

      {/* =========================================================================
          MAIN FIXED / PINNED STAGE (Full Viewport Choreography)
          ========================================================================= */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-between px-4 md:px-8 py-6 pt-24 max-w-7xl mx-auto">
        
        {/* ================= STAGE A: PHASE 0 HERO HEADLINE ================= */}
        {phase === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white max-w-4xl mx-auto mt-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-xs font-bold text-white/90 mb-4 shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#FF2A5F] animate-pulse" />
              <span>华夏文脉 · 数字活化</span>
              <span className="text-white/40">|</span>
              <span>东方古建筑漫游与足迹札记</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.15] drop-shadow-lg">
              寻迹华夏山河，<br />
              <span className="bg-gradient-to-r from-white via-[#FFE8D6] to-[#FF8FA3] bg-clip-text text-transparent">
                静默记录每一寸东方之美
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-white/80 max-w-xl mx-auto font-medium leading-relaxed drop-shadow">
              专为古建寻访与文化行者打造。无感离线记录你的每一次驻足，将梁林笔下的千年遗构，自动凝结为数字时空卷轴。
            </p>
          </motion.div>
        )}

        {/* ================= STAGE B: PHASE 1..4 WARM STAGE HEADLINE ================= */}
        {phase >= 1 && phase <= 4 && (
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-xs font-mono font-bold tracking-widest text-[#FF2A5F] uppercase block mb-1">
              HERITAGE ROUTE · 大同古建寻踪
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0D1B2A] tracking-tight">
              步履所至，皆成时空古建便签
            </h2>
          </motion.div>
        )}

        {/* ================= STAGE C: PHASE 5..8 DARK CELADON STAGE HEADLINE ================= */}
        {phase >= 5 && (
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-xs font-mono font-bold tracking-widest text-[#34D399] uppercase block mb-1">
              CINEMATIC ARCHIVES · 东方光影纪实
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              四重声色，重温梁林走过的晋北大地
            </h2>
          </motion.div>
        )}

        {/* =========================================================================
            THE SINGLE CONTINUOUS PHONE MODEL (PHYSICALLY TRANSFORMS ACROSS ALL PHASES)
            ========================================================================= */}
        <div className="relative flex-1 flex items-center justify-center my-4 min-h-[500px]">
          
          {/* THE CHOREOGRAPHED PHONE CONTAINER */}
          <motion.div 
            className="absolute z-20"
            animate={{
              // Phase 0: Center bottom, half visible, leaning forward 16deg
              // Phase 1..2: Center-left (x: -22vw, y: 0, rotateX: 0, rotateY: 6deg)
              // Phase 3..4: Center-left nudged slightly right (x: -16vw, y: 0, rotateX: 0, rotateY: 4deg)
              // Phase 5..8: Center-right (x: 22vw, y: 0, rotateX: 0, rotateY: -6deg)
              x: phase === 0 ? 0 :
                 phase === 1 || phase === 2 ? -240 :
                 phase === 3 || phase === 4 ? -180 :
                 220,
              y: phase === 0 ? 120 : 0,
              rotateX: phase === 0 ? 16 : 0,
              rotateY: phase === 0 ? 0 :
                       phase >= 1 && phase <= 4 ? 6 : -6,
              scale: phase === 0 ? 1 : 0.94,
            }}
            transition={{ 
              type: "spring", 
              stiffness: 90, 
              damping: 18, 
              mass: 0.9 
            }}
            style={{ transformPerspective: 1200 }}
          >
            {/* Phone Bezel */}
            <div className="relative w-[300px] sm:w-[330px] aspect-[9/18.5] rounded-[48px] bg-[#121417] p-3 shadow-phone-frame border-[3.5px] border-[#3A404D]">
              
              {/* Dynamic Island Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-30 flex items-center justify-between px-2.5">
                <div className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              </div>

              {/* Inside Phone Screen (Content morphs according to phase) */}
              <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-[#1E252D] flex flex-col justify-between">
                
                {/* ---------------- SCREEN CONTENT IN PHASE 0: SATELLITE MAP ---------------- */}
                {phase === 0 && (
                  <div className="absolute inset-0 flex flex-col justify-between">
                    <img 
                      src="/assets/datong-map.jpg" 
                      alt="大同至浑源卫星地图" 
                      className="absolute inset-0 w-full h-full object-cover filter brightness-95 contrast-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/60" />

                    {/* In-app Status */}
                    <div className="relative z-20 pt-3 px-5 flex justify-between items-center text-white text-[11px] font-bold">
                      <span className="font-mono">09:41</span>
                      <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                        <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                        <span>晋北古建慢巡中</span>
                      </div>
                    </div>

                    {/* Animated Route Line from Datong City -> Yungang -> Hunyuan */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 330 650">
                      <defs>
                        <linearGradient id="scrollyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFA07A" />
                          <stop offset="50%" stopColor="#FF2A5F" />
                          <stop offset="100%" stopColor="#FFD166" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M 115 140 Q 75 220, 70 240 T 160 370 T 265 590" 
                        fill="none" 
                        stroke="#FF2A5F" 
                        strokeWidth="7" 
                        strokeOpacity="0.3" 
                      />
                      <path 
                        d="M 115 140 Q 75 220, 70 240 T 160 370 T 265 590" 
                        fill="none" 
                        stroke="url(#scrollyGrad)" 
                        strokeWidth="4" 
                        strokeDasharray="6 4" 
                        className="animate-route-dash" 
                      />
                      <circle cx="115" cy="140" r="10" fill="#FF2A5F" stroke="white" strokeWidth="2.5" />
                      <text x="135" y="145" fill="white" fontSize="12" fontWeight="bold">大同古城</text>
                      <circle cx="70" cy="240" r="10" fill="#FF2A5F" stroke="white" strokeWidth="2.5" />
                      <text x="90" y="245" fill="white" fontSize="12" fontWeight="bold">云冈石窟</text>
                      <circle cx="265" cy="590" r="12" fill="#34D399" stroke="white" strokeWidth="3" />
                      <text x="195" y="585" fill="#34D399" fontSize="12" fontWeight="bold">浑源悬空寺</text>
                    </svg>

                    <div className="relative z-20 pb-4 px-4 text-center">
                      <span className="text-[10px] font-bold text-white bg-[#0D1B2A]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 shadow-lg">
                        全程 138 km · 3 大全国重点文保单位
                      </span>
                    </div>
                  </div>
                )}

                {/* ---------------- SCREEN CONTENT IN PHASE 1..4: MORPHED STICKY NOTES ---------------- */}
                {phase >= 1 && phase <= 4 && (
                  <div className="absolute inset-0 bg-[#FAF7F2] p-4 pt-10 flex flex-col justify-between">
                    <div className="h-40 w-full rounded-2xl overflow-hidden relative shadow-inner">
                      <img src="/assets/datong-map.jpg" alt="Map" className="w-full h-full object-cover filter contrast-105" />
                      <div className="absolute top-2 left-2 bg-black/75 px-2.5 py-1 rounded-full text-[9px] font-bold text-white flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#FF2A5F]" />
                        <span>大同古城 ➔ 浑源县</span>
                      </div>
                    </div>

                    <div className="space-y-2 my-2">
                      <div className="p-2.5 rounded-xl bg-white shadow-xs border border-black/5 flex items-center justify-between text-xs">
                        <span className="font-bold text-[#0D1B2A]">华严寺薄伽教藏殿</span>
                        <span className="text-[10px] font-mono text-[#FF2A5F]">已抵达 · 10:15</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white shadow-xs border border-black/5 flex items-center justify-between text-xs">
                        <span className="font-bold text-[#0D1B2A]">云冈石窟五华洞</span>
                        <span className="text-[10px] font-mono text-[#34D399]">记录中 · 14:30</span>
                      </div>
                    </div>

                    <div className="text-center py-1 text-[10px] font-mono text-[#0D1B2A]/50">
                      屿间 · 东方古建无感记录引擎
                    </div>
                  </div>
                )}

                {/* ---------------- SCREEN CONTENT IN PHASE 5..8: 4K VIDEO SCENE WITH PROGRESS ---------------- */}
                {phase >= 5 && (
                  <div className="absolute inset-0 bg-black flex flex-col justify-between p-4 pt-8">
                    <img 
                      src={VIDEO_CHAPTERS[currentVideoIdx].image} 
                      alt={VIDEO_CHAPTERS[currentVideoIdx].title} 
                      className="absolute inset-0 w-full h-full object-cover filter brightness-90 contrast-105 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />

                    {/* Top Tag inside Video */}
                    <div className="relative z-20 flex justify-between items-center text-white text-[10px] pt-1 font-mono">
                      <span className="flex items-center gap-1.5 font-bold">
                        <span className="w-2 h-2 rounded-full bg-[#FF2A5F] animate-ping" />
                        4K 空间立体原声
                      </span>
                      <span className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full">
                        {VIDEO_CHAPTERS[currentVideoIdx].time}
                      </span>
                    </div>

                    {/* Center Glowing Play Button */}
                    <div className="relative z-20 flex items-center justify-center my-auto">
                      <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md border border-white/50 text-white flex items-center justify-center shadow-2xl">
                        <Play className="w-6 h-6 fill-white ml-1" />
                      </div>
                    </div>

                    {/* Bottom Video HUD & DYNAMIC PROGRESS BAR (Moves with scroll!) */}
                    <div className="relative z-20 text-white pb-1">
                      <div className="text-xs font-bold truncate">{VIDEO_CHAPTERS[currentVideoIdx].title}</div>
                      <div className="text-[10px] text-white/70 truncate mt-0.5">{VIDEO_CHAPTERS[currentVideoIdx].subtitle}</div>

                      {/* Dynamic Progress Bar */}
                      <div className="mt-2.5 w-full bg-white/20 h-1.5 rounded-full overflow-hidden relative">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-[#FF2A5F] to-[#34D399]"
                          animate={{ width: VIDEO_CHAPTERS[currentVideoIdx].progress }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>

                      <div className="flex justify-between items-center text-[9px] font-mono text-white/60 mt-1">
                        <span>第 0{currentVideoIdx + 1} 卷纪实</span>
                        <span>进度 {VIDEO_CHAPTERS[currentVideoIdx].progress}</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* ================= 3D FLOATING PHOTO NOTES POPPING OUT OF PHONE (PHASE 1..4) ================= */}
            {phase >= 1 && phase <= 4 && (
              <>
                <motion.div 
                  initial={{ opacity: 0, rotate: -12, scale: 0.85, x: -30 }}
                  animate={{ opacity: 1, rotate: -8, scale: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 16 }}
                  className="absolute -top-6 -left-12 z-40 w-44 rounded-2xl bg-white p-2.5 shadow-2xl border border-black/10 select-none cursor-pointer"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-black/5 mb-1.5">
                    <img src="/assets/0adb3ed794717f2ecd8f0e73e4ca133b.jpg" alt="华严寺彩塑" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex items-center justify-between text-[9px] font-bold text-[#0D1B2A]">
                    <span>华严寺 · 合掌露齿菩萨</span>
                    <span className="text-[#FF2A5F]">辽代绝品</span>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, rotate: 14, scale: 0.85, x: 30 }}
                  animate={{ opacity: 1, rotate: 9, scale: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.1 }}
                  className="absolute bottom-12 -right-10 z-40 w-48 rounded-2xl bg-[#0D1B2A] text-white p-3 shadow-2xl border border-white/20 select-none cursor-pointer"
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white/10 mb-1.5">
                    <img src="/assets/1c826d87ebf480447dbb8ecb8a47c7bb.jpg" alt="悬空寺飞梁" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-[10px] font-bold text-white">浑源 · 悬空寺金龙峡栈道</div>
                  <div className="text-[9px] text-white/60 font-mono mt-0.5">海拔 1,260m · 步道 2.4km</div>
                </motion.div>
              </>
            )}
          </motion.div>

          {/* ================= POPUP ROUTE & SCHEDULE CARD (PHASE 0) ================= */}
          {phase === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute bottom-0 z-30 max-w-xl w-full px-4"
            >
              <div className="rounded-3xl bg-[#0D1B2A]/95 backdrop-blur-xl p-5 text-white shadow-2xl border border-white/20">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF2A5F]" />
                    <span className="text-sm font-bold tracking-wide">晋北大同三日深度古建行程规划</span>
                  </div>
                  <span className="text-xs text-[#34D399] font-semibold bg-[#34D399]/15 px-2.5 py-0.5 rounded-full">
                    大同 ➔ 云冈 ➔ 浑源
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[9px] text-[#FF2A5F] font-bold">DAY 1 · 古城</div>
                    <div className="font-bold text-white text-[11px] truncate">华严寺 & 善化寺</div>
                    <div className="text-[9px] text-white/50">辽金木构杰作</div>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[9px] text-[#FF2A5F] font-bold">DAY 2 · 石窟</div>
                    <div className="font-bold text-white text-[11px] truncate">云冈石窟造像群</div>
                    <div className="text-[9px] text-white/50">北魏皇家气象</div>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[9px] text-[#FF2A5F] font-bold">DAY 3 · 浑源</div>
                    <div className="font-bold text-white text-[11px] truncate">恒山 · 悬空寺</div>
                    <div className="text-[9px] text-white/50">金龙峡绝壁飞梁</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= RIGHT SIDE: CHINESE SCROLL TEXT ROLLING OUT IN 3 ROLLS (PHASE 1..4) ================= */}
          {phase >= 1 && phase <= 4 && (
            <div className="absolute right-0 lg:right-12 z-30 max-w-md w-full px-4">
              <div className="p-7 rounded-3xl bg-white border border-[#E8E2D8] shadow-soft-float relative overflow-hidden">
                <div className="text-[10px] font-mono font-bold tracking-widest text-[#FF2A5F] uppercase mb-2">
                  CHINESE SCROLL ROLL-OUT · 滚轴展卷
                </div>

                {/* Roll 1 */}
                <div className="py-2 border-b border-black/5">
                  <div className="text-xs font-mono font-bold text-[#FF2A5F]">01 / 刹那千年</div>
                  <div className="text-lg font-black text-[#0D1B2A] mt-0.5">
                    一眼千年，云冈石窟造像沉淀千载北魏风霜。
                  </div>
                  <div className="text-xs text-[#0D1B2A]/70 mt-1">
                    露天大佛默然微笑，凝固胡汉交融的雄浑气度。
                  </div>
                </div>

                {/* Roll 2 (Active at phase >= 3, when phone nudges right) */}
                {phase >= 3 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.5 }}
                    className="py-2 border-b border-black/5"
                  >
                    <div className="text-xs font-mono font-bold text-[#FF2A5F]">02 / 绝壁飞梁</div>
                    <div className="text-lg font-black text-[#0D1B2A] mt-0.5">
                      穿行浑源金龙峡，悬空寺飞阁依悬崖而建。
                    </div>
                    <div className="text-xs text-[#0D1B2A]/70 mt-1">
                      离线追踪步道于绝壁断崖间无感留痕，千载风雨不朽。
                    </div>
                  </motion.div>
                )}

                {/* Roll 3 (Active at phase >= 4) */}
                {phase >= 4 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.5 }}
                    className="py-2 pt-3"
                  >
                    <div className="text-xs font-mono font-bold text-[#FF2A5F]">03 / 时空札记</div>
                    <div className="text-lg font-black text-[#0D1B2A] mt-0.5">
                      每一次步履停歇，皆为你自动凝练为东方美学札记。
                    </div>
                    <div className="text-xs text-[#0D1B2A]/70 mt-1">
                      将散落的测绘照片，编织为沉甸甸的学术文脉纪念集。
                    </div>
                  </motion.div>
                )}

                {/* Scroll Indicator */}
                <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-[#0D1B2A]/50">
                  <span>继续滑动展开下一卷</span>
                  <span className="font-mono font-bold text-[#FF2A5F]">
                    {phase === 1 || phase === 2 ? '卷一 / 3' : phase === 3 ? '卷二 / 3' : '卷三 / 3'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ================= LEFT SIDE: 4 POPPED-UP VIDEO CHAPTER TEXT BLOCKS (PHASE 5..8) ================= */}
          {phase >= 5 && (
            <div className="absolute left-0 lg:left-12 z-30 max-w-md w-full px-4">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentVideoIdx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="p-7 rounded-3xl bg-[#1C2C30] border border-[#34D399]/30 shadow-2xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
                    <span className="text-[10px] font-mono font-bold text-[#34D399] uppercase tracking-wider">
                      CHAPTER 0{currentVideoIdx + 1} / 04
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white leading-tight">
                    {VIDEO_CHAPTERS[currentVideoIdx].title}
                  </h3>

                  <div className="text-xs text-[#34D399] font-semibold mt-1">
                    {VIDEO_CHAPTERS[currentVideoIdx].subtitle} · 海拔 {VIDEO_CHAPTERS[currentVideoIdx].elevation}
                  </div>

                  <p className="mt-4 text-sm text-white/80 leading-relaxed font-normal">
                    {VIDEO_CHAPTERS[currentVideoIdx].desc}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                    <span>向下滑动进入下一章节</span>
                    <span className="font-mono text-[#34D399] font-bold">
                      进度 {VIDEO_CHAPTERS[currentVideoIdx].progress}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

        </div>

        {/* =========================================================================
            BOTTOM CONTROLLER & SCROLL TIMELINE STEPPER
            Allows both Mouse Wheel Scrolling AND Direct Step Clicking!
            ========================================================================= */}
        <div className="relative z-30 flex flex-col sm:flex-row items-center justify-between pt-4 pb-2 border-t border-white/10 text-xs">
          
          {/* Status Label */}
          <div className="flex items-center gap-2 text-white/80 font-medium mb-3 sm:mb-0">
            <span className="w-2 h-2 rounded-full bg-[#FF2A5F] animate-ping" />
            <span>
              {phase === 0 ? '首屏：大同寻踪地图与规划' :
               phase <= 4 ? '阶段一：3D 便签漂浮与三段滚轴展卷' :
               '阶段二：全灰绿暗夜模式与四重视频纪实'}
            </span>
          </div>

          {/* Stepper Dots / Buttons */}
          <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
            {[0, 1, 3, 4, 5, 6, 7, 8].map((p, idx) => (
              <button
                key={p}
                onClick={() => setPhase(p)}
                className={`w-6 h-6 rounded-full text-[10px] font-mono font-bold flex items-center justify-center transition-all ${
                  phase === p 
                    ? 'bg-[#FF2A5F] text-white scale-110 shadow-glow-coral' 
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {/* Wheel Prompt */}
          <div className="text-[11px] text-white/60 font-mono hidden md:flex items-center gap-1">
            <ArrowDown className="w-3.5 h-3.5 text-[#FF2A5F] animate-bounce" />
            <span>滑动滚轮继续推进</span>
          </div>
        </div>

      </div>
    </div>
  );
};

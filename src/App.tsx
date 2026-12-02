import React from 'react';
import { Navbar } from './components/Navbar';
import { UnifiedScrollytelling } from './components/UnifiedScrollytelling';
import { SevenPhonesAndAlbum } from './components/SevenPhonesAndAlbum';
import { BentoGrid } from './components/BentoGrid';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FCFAF6] text-[#0D1B2A] flex flex-col font-sans selection:bg-[#FF2A5F] selection:text-white">
      {/* 1. 顶部极简毛玻璃胶囊导航 */}
      <Navbar />

      {/* 主体交互画卷：
          包含你所要求的全套连续滚动动效：
          1. 刚打开官网弹出效果，主文案与手机模型弹出。
          2. 首屏未滑动时手机模型在正中只显一半并向前倾（内嵌大同至浑源卫星地图与下方弹出线路规划）。
          3. 向下滑动时手机模型下移至中间偏左；再滚一下由路线变为 3D 漂浮出手机的图片便签；
             再滑动右边文字滚轴式分三次显示（每次一到两句），第二次文字滚动时手机再向右稍微滚动。
          4. 再次滚动整个页面进入全灰绿/灰蓝色暗夜模式（#152225），手机由中间偏左移动到中间靠右；
             滚动四次，弹出四段文案与四段 4K 纪实视频帧（带播放键与随滚动向前推进的动态进度条）。
      */}
      <UnifiedScrollytelling />

      {/* 5. 阶段三与阶段四：
          - 单手机裂变为七台手机模型散布并带有轻微上下浮动动效（展示素材库古建寺庙实景）
          - 再次向下滑动，所有手机界面归拢到下方精装实体画册，四张旅行人物与纪实照片分别从画册中 3D 弹出！
      */}
      <SevenPhonesAndAlbum />

      {/* 6. 核心硬核特性矩阵：全私密加密体系、离线断网自运行、低功耗、纯净零广告 */}
      <BentoGrid />

      {/* 7. 暮色古都学术页脚 */}
      <Footer />
    </div>
  );
};

export default App;

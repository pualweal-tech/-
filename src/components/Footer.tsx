import { GetApp, Sail, Wordmark } from './Brand';
import './Details.css';
import { refImage } from '../photos';

type FooterProps = { onExperience: () => void };

export function Footer({ onExperience }: FooterProps) {
  return (
    <footer className="footer-section">
      <section className="footer-cta" id="download" aria-labelledby="download-title">
        <div className="footer-forest" aria-hidden="true">
          <img src={refImage(23)} loading="lazy" decoding="async" alt="" />
        </div>
        <h2 id="download-title">即刻下载屿间，<br />加入探险者的行列吧！</h2>
        <GetApp onClick={onExperience} />
      </section>
      <div className="footer-base">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a href="#top" className="footer-brand" aria-label="屿间，返回首页">
              <Sail /><Wordmark />
            </a>
            <p>在路上，遇见生活。</p>
          </div>
          <nav className="footer-nav" aria-label="页脚导航">
            <h3>发现屿间</h3>
            <a href="#datong-route">规划一段旅程</a>
            <a href="#cultural-track">记录沿途故事</a>
            <a href="#travel-book">收藏旅行记忆</a>
            <a href="#details">了解贴心细节</a>
          </nav>
          <div className="footer-help">
            <h3>你可能想知道</h3>
            <details>
              <summary>这个页面可以体验什么？</summary>
              <p>向下滚动，体验路线规划、足迹记录与旅行画册。也可以从导航直接前往各个章节。</p>
            </details>
            <details>
              <summary>现在可以安装应用吗？</summary>
              <p>目前是毕业设计演示，客户端尚未上架。点击「获取 App」可先体验网页中的旅行功能展示。</p>
            </details>
            <details>
              <summary>这里的路线可以直接导航吗？</summary>
              <p>页面中的大同路线用于演示行程规划。实际出行前，请确认景点开放信息和交通安排。</p>
            </details>
          </div>
        </div>
        <div className="footer-bottom">© 2026 屿间 · 旅行社区毕业设计</div>
      </div>
    </footer>
  );
}

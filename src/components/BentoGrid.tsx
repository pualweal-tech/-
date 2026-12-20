import { useEffect, useRef, useState } from 'react';
import { Globe, LockKeyhole, Users, X } from 'lucide-react';
import { refImage as image } from '../photos';
import { ReviewCarousel } from './ReviewCarousel';
import './Details.css';

const privacyOptions = [
  { label: '公开', icon: Globe, text: '所有人都能看见这段旅程，认识与你有同样兴趣的旅行者。' },
  { label: '仅好友', icon: Users, text: '只有你的好友能看见这段旅程，让关心你的人知道你的近况。' },
  { label: '仅自己', icon: LockKeyhole, text: '这段旅程只对你可见。什么时候分享、分享给谁，都由你决定。' },
];

function PrivacyPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [choice, setChoice] = useState(2);

  return (
    <article className="details-card details-privacy">
      <div>
        <h3>完全的隐私控制</h3>
        <p>由你决定谁能看到你的旅程。设置为完全公开、仅限邀请的密友，或留作专属于你一人的私密日记。</p>
        <small>银行级端到端加密防护 · 绝不出售个人数据</small>
      </div>
      <button className="privacy-trigger" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <img src={image(22)} alt="" loading="lazy" decoding="async" />
        <span>预览旅程可见范围</span>
      </button>
      <dialog className="privacy-preview" ref={dialog} aria-labelledby="privacy-title"
        onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
        <div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="关闭预览"><X size={21} /></button>
          <h3 id="privacy-title">谁能看到这段旅程？</h3>
          <div role="group" aria-label="选择可见范围">
            {privacyOptions.map(({ label, icon: Icon }, index) => (
              <button key={label} type="button" aria-pressed={choice === index} onClick={() => setChoice(index)}>
                <Icon size={16} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <p role="status">{privacyOptions[choice].text}</p>
          <small>此处仅供预览，不会分享你的数据。</small>
        </div>
      </dialog>
    </article>
  );
}

function EnergyCard() {
  const card = useRef<HTMLElement>(null);
  const [charged, setCharged] = useState(false);

  useEffect(() => {
    if (!card.current || typeof IntersectionObserver === 'undefined') {
      setCharged(true);
      return;
    }
    // Keep the filled state on the way out. Reset only once the whole card has left.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) setCharged(false);
        else if (entry.intersectionRatio >= .3) setCharged(true);
      }
    }, { threshold: [0, .3] });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={card} className={'details-card details-energy' + (charged ? ' details-is-charging' : '')}>
      <div className="energy-main">
        <div>
          <span className="energy-label">
            <svg viewBox="639 6640 14 14" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M646.085 6645.83V6641.75L640.835 6648.17H644.918V6652.25L650.168 6645.83H646.085V6645.83" stroke="currentColor" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            智能节能专利技术
          </span>
          <h3>超低耗电，极致节能</h3>
          <p>全天候行程静默记录，基于运动感应算法智能唤醒，每天耗电通常低于 4%，让旅途电量毫无忧虑。</p>
        </div>
        <div className="details-battery" aria-hidden="true">
          <div className="battery-well"><div className="details-battery-fill" /></div>
          <svg viewBox="1135.33 6761 38 38" width="38" height="38" fill="none">
            <path d="M1141.66 6783.17C1141.36 6783.17 1141.07 6783.08 1140.82 6782.92C1140.56 6782.77 1140.36 6782.54 1140.23 6782.27C1140.1 6782 1140.05 6781.7 1140.09 6781.4C1140.12 6781.1 1140.24 6780.82 1140.43 6780.59L1156.1 6764.44C1156.22 6764.3 1156.38 6764.21 1156.56 6764.18C1156.73 6764.14 1156.92 6764.17 1157.07 6764.26C1157.23 6764.34 1157.36 6764.48 1157.43 6764.64C1157.5 6764.81 1157.51 6764.99 1157.46 6765.16L1154.42 6774.7C1154.34 6774.94 1154.3 6775.19 1154.34 6775.45C1154.37 6775.7 1154.46 6775.94 1154.61 6776.15C1154.75 6776.36 1154.95 6776.54 1155.18 6776.65C1155.4 6776.77 1155.66 6776.83 1155.91 6776.83H1167C1167.3 6776.83 1167.59 6776.92 1167.84 6777.08C1168.1 6777.23 1168.3 6777.46 1168.43 6777.73C1168.56 6778 1168.61 6778.3 1168.57 6778.6C1168.54 6778.9 1168.42 6779.18 1168.23 6779.41L1152.56 6795.56C1152.44 6795.7 1152.28 6795.79 1152.1 6795.82C1151.93 6795.86 1151.74 6795.83 1151.58 6795.74C1151.43 6795.66 1151.3 6795.52 1151.23 6795.36C1151.16 6795.19 1151.15 6795.01 1151.19 6794.84L1154.23 6785.3C1154.32 6785.06 1154.35 6784.81 1154.32 6784.55C1154.29 6784.3 1154.2 6784.06 1154.05 6783.85C1153.9 6783.64 1153.71 6783.46 1153.48 6783.35C1153.25 6783.23 1153 6783.17 1152.75 6783.17H1141.66Z" strokeWidth="2.85" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="energy-stats">
        <span className="energy-cell" aria-hidden="true" />
        <span>耗电 <b>&lt; 4% /</b> 天</span>
        <small>智能省电算法 V4.2</small>
      </div>
    </article>
  );
}

function WavingHand() {
  // Original SVG outlines share the design's coordinates. Keep the tilted tile fixed.
  return (
    <svg className="details-wave" viewBox="1129.86 7096 94 94" aria-hidden="true" fill="none">
      <path d="M1133.48 7128.92C1131.86 7117.43 1139.87 7106.81 1151.35 7105.2L1190.96 7099.63C1202.45 7098.02 1213.07 7106.02 1214.68 7117.5L1220.25 7157.11C1221.86 7168.6 1213.86 7179.22 1202.37 7180.83L1162.76 7186.4C1151.28 7188.01 1140.66 7180.01 1139.04 7168.53L1133.48 7128.92Z" fill="#fff" fillOpacity=".13" />
      <g className="wave-palm" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.125">
        <path d="M1188.95 7139.21L1187.5 7128.9C1187.35 7127.8 1186.76 7126.81 1185.88 7126.15C1185 7125.48 1183.89 7125.2 1182.79 7125.35C1181.7 7125.5 1180.71 7126.09 1180.05 7126.97C1179.38 7127.85 1179.09 7128.96 1179.25 7130.06" />
        <path d="M1180.41 7138.31L1178.67 7125.93C1178.51 7124.84 1177.93 7123.85 1177.05 7123.18C1176.17 7122.52 1175.06 7122.23 1173.96 7122.38C1172.87 7122.54 1171.88 7123.12 1171.21 7124C1170.55 7124.89 1170.26 7126 1170.42 7127.09L1171 7131.22" />
        <path d="M1172.3 7140.5L1171 7131.22C1170.84 7130.12 1170.26 7129.13 1169.38 7128.47C1168.49 7127.8 1167.38 7127.52 1166.29 7127.67C1165.2 7127.82 1164.21 7128.41 1163.54 7129.29C1162.88 7130.17 1162.59 7131.28 1162.74 7132.38L1165.06 7148.88" />
        <path d="M1188.08 7133.02C1187.93 7131.93 1188.21 7130.82 1188.88 7129.94C1189.54 7129.05 1190.53 7128.47 1191.63 7128.32C1192.72 7128.16 1193.83 7128.45 1194.71 7129.12C1195.6 7129.78 1196.18 7130.77 1196.33 7131.86L1198.07 7144.24C1198.69 7148.62 1197.54 7153.06 1194.88 7156.59C1192.22 7160.12 1188.26 7162.45 1183.89 7163.07L1179.76 7163.65C1173.98 7164.46 1170.23 7163.18 1166.72 7160.55L1158.25 7154.17C1157.43 7153.49 1156.91 7152.51 1156.79 7151.45C1156.67 7150.38 1156.96 7149.32 1157.6 7148.46C1158.25 7147.61 1159.2 7147.04 1160.25 7146.86C1161.31 7146.69 1162.39 7146.93 1163.27 7147.53L1167.42 7150.65" />
      </g>
      <path className="wave-mark" d="M1151.33 7140.5C1149.33 7148.1 1150.5 7151.33 1151.33 7152" stroke="white" strokeLinecap="round" />
    </svg>
  );
}

const reviews = [
  {
    title: '最完美的行者足迹记录器', name: 'Courtney Allan', description: '搭车旅行者 · 32 个国家',
    photo: 0, alt: '经幡下的雪山和湖泊', avatar: 27,
    quote: '在青藏高原长线徒步 28 天，全程无信号。屿间悄无声息地记录下了每一次垭口翻越，最后生成的实体画册质感震撼了全家。',
  },
  {
    title: '极简、省电，毫无打扰', name: 'Alex Hubin', description: '机车探险家 · 环球骑行中',
    photo: 28, alt: '骑车穿过绿色的山坡', avatar: 29,
    quote: '作为摩托骑行爱好者，最怕 App 耗电发热杀后台。屿间陪伴了我一整个川藏南线，每天电量几乎无感消耗，强烈推荐给所有摩友。',
  },
  {
    title: '给家人最好的报平安方式', name: 'Rachel Lin', description: '自由撰稿人 · 独行旅者',
    photo: 30, alt: '旅行者远望富士山', avatar: 31,
    quote: '一个人独自出国环游，开启私密实时位置共享，爸妈每天都能在屿间上看到我在哪，不再整日提心吊胆，太安心了。',
  },
];

function Reviews() {
  const section = useRef<HTMLElement>(null);
  const [eager, setEager] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEager(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setEager(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="reviews" aria-labelledby="reviews-title" className="details-reviews">
      <h2 id="reviews-title">受到很多探险家的挚爱</h2>
      <p>倾听来自山海之间的真实行者声音</p>
      <ReviewCarousel>
        {reviews.map(review => (
          <article key={review.name} className="review-note">
            <div className="review-photo">
              <img src={image(review.photo)} alt={review.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
            </div>
            <div className="review-stars" role="img" aria-label="五星好评">
              {[1, 2, 3, 4, 5].map(n => (
                <svg key={n} viewBox="158.835 7962.5 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M166.835 7975.5L162.132 7977.97L163.031 7972.74L159.226 7969.03L164.483 7968.26L166.835 7963.5L169.186 7968.26L174.443 7969.03L170.639 7972.74L171.537 7977.97L166.835 7975.5" />
                </svg>
              ))}
            </div>
            <h3>“{review.title}”</h3>
            <p>{review.quote}</p>
            <div className="review-byline">
              <img src={image(review.avatar)} width="40" height="40" alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
              <div><strong>{review.name}</strong><small>{review.description}</small></div>
            </div>
          </article>
        ))}
      </ReviewCarousel>
    </section>
  );
}

export function BentoGrid() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const visible = () => root.toggleAttribute('data-paused', document.hidden);
    visible();
    document.addEventListener('visibilitychange', visible);
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute('data-visible', isIntersecting);
        if (isIntersecting && !target.classList.contains('details-adfree')) observer.unobserve(target);
      }
    });
    root.querySelectorAll('.details-adfree, .review-note').forEach(el => observer.observe(el));
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visible);
    };
  }, []);

  return (
    <section id="details" className="details-section" aria-labelledby="details-title" ref={section}>
      <div className="details-container">
        <h2 id="details-title">最棒的部分在于……</h2>
        <div className="details-grid">
          <PrivacyPreview />
          <article className="details-card details-offline">
            <img className="details-cover" src={image(23)} alt="" loading="lazy" decoding="async" />
            <span className="offline-symbol" aria-hidden="true">
              <svg viewBox="146.835 6811.6 20 20" width="20" height="20" fill="none">
                <path d="M162.138 6816.3C163.545 6817.7 164.335 6819.61 164.335 6821.6C164.335 6823.59 163.545 6825.5 162.138 6826.9M159.781 6824.55C160.563 6823.77 161.002 6822.71 161.002 6821.6C161.002 6820.49 160.563 6819.43 159.781 6818.65M157.425 6821.01C157.75 6821.34 157.75 6821.86 157.425 6822.19" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
              </svg>
            </span>
            <h3>支持离线使用</h3>
            <p>即使深入荒野秘境、无网络蜂窝信号覆盖，屿间也能全程依托 GPS 传感器持续精准记录足迹，联网后自动同步。</p>
          </article>
          <EnergyCard />
          <article className="details-card details-traveler">
            <img className="details-cover" src={image(24)} alt="" loading="lazy" decoding="async" />
            <span>理念</span>
            <h3>由旅行者创造，<br />为旅行者打造</h3>
            <p>创始团队是一群足迹遍布 70 余国的背包客与户外向导。我们深知旅行时真正需要的是什么。</p>
            <div className="traveler-extra">
              <img src={image(25)} alt="" loading="lazy" />全球 180+ 国家可用
              <span>·</span>
              <img src={image(26)} alt="" loading="lazy" />专业航迹导出
            </div>
          </article>
          <article className="details-card details-adfree">
            <div>
              <span>好好旅行，就好</span>
              <h3>少一点打扰，<br />多一点沉浸。</h3>
              <p>不把广告放进风景，让页面回到路线、照片和故事本身。</p>
            </div>
            <WavingHand />
          </article>
        </div>
        <aside className="details-media" aria-labelledby="coverage-heading">
          <h3 id="coverage-heading">媒体报道与社区推介</h3>
          <ul><li>小红书</li><li>抖音</li><li>discord</li><li>reddit</li><li>WIRED</li></ul>
        </aside>
      </div>
      <Reviews />
    </section>
  );
}

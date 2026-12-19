import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GetApp, Wordmark } from './Brand';

const links = [
  ['datong-route', '旅行计划'], ['cultural-track', '旅行足迹'],
  ['multi-devices', '重温旅途'], ['travel-book', '旅行书'],
  ['details', '关于屿间'], ['reviews', '用户评价'], ['download', '获取 App'],
];

export function Navbar({ onExperience, onLogin }: { onExperience: () => void; onLogin: () => void }) {
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [compact, setCompact] = useState(() => window.scrollY > 48);
  useLayoutEffect(() => {
    let wasCompact = window.scrollY > 48;
    setCompact(wasCompact);
    const update = () => {
      const next = window.scrollY > 48;
      if (wasCompact !== next) {
        wasCompact = next;
        setCompact(next);
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        toggle.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', esc);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [menu]);
  const close = () => setMenu(false);
  return <header className={'site-header' + (compact ? ' compact' : '')} ref={header}>
    <div className="nav-wrap">
      <a href="#top" aria-label="屿间，返回首页" onClick={close}><Wordmark/></a>
      <button className="login" type="button" onClick={() => { close(); onLogin(); }} aria-haspopup="dialog">登录</button>
      <span className="nav-app" inert={!compact}>
        <GetApp onClick={() => { close(); onExperience(); }}/>
      </span>
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={menu}
        aria-label={menu ? '关闭导航' : '打开导航'} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>
        {menu ? <X/> : <Menu/>}
      </button>
    </div>
    <nav id="main-navigation" hidden={!menu} aria-label="主要导航">
      {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={close}>{label}</a>)}
    </nav>
  </header>;
}

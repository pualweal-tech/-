import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Bell,
  CircleUserRound,
  Earth,
  Info,
  Search,
  Settings as Gear,
  UserPlus,
  UsersRound,
  X,
} from 'lucide-react';
import { AppContext, Panel, Section, useApp } from './context';
import { brand, image, initial, Profile } from './data';
import { Portal, Step } from './Portal';
import { Me, Trips } from './Trips';
import { Explore, Collections, Destination, SearchPage } from './Explore';
import { Activity, Notices, People, Settings } from './Social';

const tabs = ['我的', '动态', '探索', '通知', '搜索'] as const;
const icons = [CircleUserRound, UsersRound, Earth, Bell, Search];
const prefix = 'yujian.demo.v1.';
function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(prefix + key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
}
function profile(key: string, name?: string) {
  return read<Profile>('profile.' + key, initial(name || key.split('@')[0].slice(0, 24) || 'Charles'));
}
const stops = [0.09, 0.54, 0.88];
function Sheet({
  tab,
  saved,
  select,
}: {
  tab: Section;
  saved: boolean;
  select: (saved: boolean) => void;
}) {
  const { open } = useApp();
  const scroll = useRef<HTMLDivElement>(null);
  const [snap, setSnap] = useState(1);
  const grip = useRef<{ y: number; offset: number; id: number } | null>(null);
  function move(index: number, smooth = true) {
    const node = scroll.current;
    if (!node) return;
    node.scrollTo({
      top: (stops[2] - stops[index]) * node.clientHeight,
      behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant',
    });
    setSnap(index);
  }
  useLayoutEffect(() => {
    move(1, false);
  }, [tab]);
  const mapNames = ['土耳其', '埃及', '中国', '尼泊尔', '日本', '马尔代夫'];
  return (
    <div
      className={'map-page ' + (tab === '探索' ? 'earth-view ' : '') + (snap === 0 ? 'expanded' : '')}
    >
      <img alt="" className="static-map" src={image(tab === '探索' ? 'intro6' : 'main0')} />
      <div className="map-head">{tab === '我的' ? <img src={brand} alt="屿间" /> : <h1>{tab}</h1>}</div>
      <div className="map-buttons">
        {tab === '我的' && (
          <button aria-label="设置" className="icon" onClick={() => open('settings')}>
            <Gear />
          </button>
        )}
        {tab === '动态' && (
          <button aria-label="添加朋友" className="icon" onClick={() => open('friends')}>
            <UserPlus />
          </button>
        )}
      </div>
      {tab === '探索' && !saved && (
        <div className="pins">
          {mapNames.map((n, i) => (
            <button
              key={n}
              onClick={() => open('place', n)}
              style={{ left: [20, 17, 65, 47, 84, 42][i] + '%', top: [27, 46, 36, 50, 43, 72][i] + '%' }}
            >
              {n}
            </button>
          ))}
        </div>
      )}
      <button className="info" aria-label="地图说明" onClick={() => open('info')}>
        <Info />
      </button>
      <div
        className="scroll-sheet"
        ref={scroll}
        onScroll={(e) => {
          const el = e.currentTarget,
            pos = el.scrollTop / el.clientHeight;
          setSnap(pos < 0.17 ? 2 : pos < 0.57 ? 1 : 0);
        }}
      >
        <div className="spacer">
          <i />
        </div>
        <div className="sheet">
          <div className="grip-zone">
            <button
              className="grip"
              aria-label={snap === 0 ? '收起面板' : '展开面板'}
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  move(e.key === 'ArrowUp' ? 0 : 2);
                }
              }}
              onPointerDown={(e) => {
                const el = scroll.current!;
                e.currentTarget.setPointerCapture(e.pointerId);
                el.style.scrollSnapType = 'none';
                grip.current = { y: e.clientY, offset: el.scrollTop, id: e.pointerId };
              }}
              onPointerMove={(e) => {
                const g = grip.current,
                  el = scroll.current!;
                if (g?.id === e.pointerId)
                  el.scrollTop = Math.max(
                    0,
                    Math.min((stops[2] - stops[0]) * el.clientHeight, g.offset + g.y - e.clientY),
                  );
              }}
              onPointerUp={(e) => {
                const g = grip.current;
                grip.current = null;
                scroll.current!.style.scrollSnapType = '';
                if (!g) return;
                const delta = e.clientY - g.y;
                if (Math.abs(delta) < 5) move(snap === 0 ? 1 : 0);
                else {
                  const previous = g.offset / scroll.current!.clientHeight;
                  const from = previous < 0.17 ? 2 : previous < 0.57 ? 1 : 0;
                  move(
                    Math.abs(delta) > scroll.current!.clientHeight * 0.47
                      ? delta > 0
                        ? 2
                        : 0
                      : Math.max(0, Math.min(2, from + Math.sign(delta))),
                  );
                }
              }}
              onPointerCancel={() => {
                grip.current = null;
                scroll.current!.style.scrollSnapType = '';
                move(snap);
              }}
              onClick={(e) => {
                if (e.detail === 0) move(snap === 0 ? 1 : 0);
              }}
            >
              <i />
            </button>
          </div>
          {tab === '我的' ? (
            <Me />
          ) : tab === '动态' ? (
            <Activity />
          ) : (
            <Explore
              saved={saved}
              select={(v) => {
                select(v);
                if (snap === 2) move(1);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
function Main({ tab }: { tab: Section }) {
  const { go } = useApp();
  const [saved, setSaved] = useState(false);
  const [query, setQuery] = useState('');
  return (
    <main className="main">
      {tab === '搜索' ? (
        <SearchPage query={query} setQuery={setQuery} />
      ) : tab === '通知' ? (
        <Notices />
      ) : (
        <Sheet key={tab} tab={tab} saved={saved} select={setSaved} />
      )}
      <nav>
        {tabs.map((name, i) => {
          const Icon = icons[i];
          return (
            <button key={name} aria-current={tab === name ? 'page' : undefined} onClick={() => go(name)}>
              <span>
                <Icon />
              </span>
              {name}
            </button>
          );
        })}
      </nav>
    </main>
  );
}
function Layer({ panel, active }: { panel: Panel; active: boolean }) {
  const { close } = useApp();
  const { kind, key, extra } = panel;
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (active && !ref.current?.contains(document.activeElement))
      ref.current?.focus({ preventScroll: true });
  }, [active]);
  let page;
  switch (kind) {
    case 'stats':
    case 'trip':
    case 'plan':
    case 'editTrip':
    case 'entry':
    case 'removeTrip':
      page = <Trips panel={panel} />;
      break;
    case 'photo':
      page = (
        <div className="lightbox">
          <button aria-label="关闭大图" className="icon" onClick={() => close()}>
            <X />
          </button>
          <img className={key?.slice(0, 8)} src={image(key!)} alt={extra} />
          <p>{extra}</p>
        </div>
      );
      break;
    case 'friends':
    case 'contacts':
    case 'person':
    case 'followers':
    case 'following':
      page = <People panel={panel} />;
      break;
    case 'newFolder':
    case 'folder':
    case 'rename':
    case 'save':
    case 'removeFolder':
      page = <Collections panel={panel} />;
      break;
    case 'place':
    case 'story':
    case 'results':
      page = <Destination panel={panel} />;
      break;
    default:
      page = <Settings panel={panel} />;
  }
  return (
    <div
      className="layer"
      ref={ref}
      tabIndex={-1}
      inert={!active}
      role="dialog"
      aria-modal={active}
      aria-label={kind === 'photo' ? extra : undefined}
    >
      {page}
    </div>
  );
}
const previous: Record<Step, Step> = {
  welcome: 'welcome',
  login: 'welcome',
  signup: 'welcome',
  name: 'signup',
  email: 'name',
};
function App() {
  const [account, setAccount] = useState(() => read('active', ''));
  const [user, setUser] = useState(() => profile(account));
  const [tab, setTab] = useState<Section>('我的');
  const [step, setStep] = useState<Step>('welcome');
  const [stack, setStack] = useState<Panel[]>([]);
  const [message, setMessage] = useState('');
  const timeout = useRef<number>(0);
  const returning = useRef(false);
  function toast(text: string) {
    clearTimeout(timeout.current);
    setMessage(text);
    timeout.current = window.setTimeout(() => setMessage(''), 2200);
  }
  function patch(part: Partial<Profile>) {
    const next = { ...user, ...part };
    try {
      localStorage.setItem(prefix + 'profile.' + account, JSON.stringify(next));
    } catch {
      toast('浏览器存储空间不足，请减少照片后再保存');
      return false;
    }
    setUser(next);
    return true;
  }
  function open(kind: Panel['kind'], key?: string, extra?: string) {
    if (kind === 'person' && stack.at(-1)?.kind === 'person' && stack.at(-1)?.key === key) return;
    setMessage('');
    setStack((s) => [...s, { kind, key, extra }]);
  }
  function close(n = 1) {
    setStack((s) => s.slice(0, -n));
  }
  function go(section: Section) {
    setMessage('');
    setTab(section);
    setStack([]);
  }
  function login(id: string, name?: string) {
    const key = id.trim().toLowerCase();
    const data = profile(key, name || id.split('@')[0].slice(0, 24));
    try {
      localStorage.setItem(prefix + 'profile.' + key, JSON.stringify(data));
      localStorage.setItem(prefix + 'active', JSON.stringify(key));
    } catch {
      toast('当前浏览器限制了保存功能');
    }
    setUser(data);
    setAccount(key);
    go('我的');
    setStep('welcome');
  }
  function logout() {
    try {
      localStorage.removeItem(prefix + 'active');
    } catch {}
    setMessage('');
    setAccount('');
    setStack([]);
    setStep('welcome');
  }
  function back() {
    if (stack.length) close();
    else if (!account) setStep(previous[step]);
    else if (tab !== '我的') go('我的');
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') back();
    };
    const canBack =
      stack.length > 0 || (!account && step !== 'welcome') || (!!account && tab !== '我的');
    // Keep one history entry for nested screens. Release it when an in-app
    // action returns to the root so Back goes straight to the website.
    if (canBack && !history.state?.yujian) history.pushState({ yujian: true }, '');
    if (!canBack && history.state?.yujian && !returning.current) {
      returning.current = true;
      history.back();
    }
    const onPop = () => {
      if (returning.current) {
        returning.current = false;
        return;
      }
      if (canBack) back();
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onPop);
    };
  });
  useEffect(() => {
    const size = () =>
      document.documentElement.style.setProperty(
        '--vh',
        (window.visualViewport?.height || window.innerHeight) + 'px',
      );
    size();
    window.visualViewport?.addEventListener('resize', size);
    return () => window.visualViewport?.removeEventListener('resize', size);
  }, []);
  return (
    <AppContext.Provider value={{ user, patch, open, close, go, toast, login, logout }}>
      <div className="device">
        <div className="surface" inert={stack.length > 0}>
          {account ? <Main tab={tab} /> : <Portal step={step} setStep={setStep} back={back} />}
        </div>
        {stack.map((p, i) => (
          <Layer key={i + ':' + p.kind} panel={p} active={i === stack.length - 1} />
        ))}
        {message && (
          <div role="status" className="toast">
            {message}
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}
createRoot(document.getElementById('root')!).render(<App />);

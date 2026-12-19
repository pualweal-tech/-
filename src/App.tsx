import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, Image, MapPin, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { UnifiedScrollytelling } from './components/UnifiedScrollytelling';
import { BentoGrid } from './components/BentoGrid';
import { Footer } from './components/Footer';
import { Wordmark } from './components/Brand';

const options = [
  { id: 'datong-route', icon: MapPin, name: '规划一段旅程', text: '大同古城、云冈石窟、浑源悬空寺' },
  { id: 'multi-devices', icon: Image, name: '重温旅途', text: '播放照片短片，看看沿途的风景' },
  { id: 'travel-book', icon: BookOpen, name: '翻开旅行书', text: '把散落的旅行记忆收进书页' },
];

export function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [login, setLogin] = useState(false);
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, []);
  useEffect(() => {
    const pause = () => document.documentElement.toggleAttribute('data-paused', document.hidden);
    pause();
    document.addEventListener('visibilitychange', pause);
    return () => document.removeEventListener('visibilitychange', pause);
  }, []);
  function openDialog(forLogin: boolean) {
    setLogin(forLogin);
    dialog.current?.showModal();
  }
  const experience = () => openDialog(false);
  const close = () => dialog.current?.close();
  return (
    <>
      <a className="skip-link" href="#details">跳到产品介绍</a>
      <div id="top" />
      <Navbar onLogin={() => openDialog(true)} onExperience={experience}/>
      <main>
        <UnifiedScrollytelling onExperience={experience}/>
        <BentoGrid/>
      </main>
      <Footer onExperience={experience}/>
      <dialog className="experience-dialog" ref={dialog} aria-labelledby="experience-heading"
        onClick={e => { if (e.target === dialog.current) close(); }}>
        <div>
          <button className="close" type="button" aria-label="关闭体验窗口" onClick={close}><X/></button>
          <Wordmark/>
          <h2 id="experience-heading">{login ? '以访客身份体验屿间' : '先在这里，开启旅程'}</h2>
          <p>{login ? '当前为毕业设计演示，暂未开放账号登录。' : '客户端尚未上架。你可以在网页中体验这些功能。'}</p>
          {options.map(({ id, name, text, icon: Icon }) => (
            <a key={id} onClick={close} href={'#' + id}><Icon/><span>{name}<small>{text}</small></span></a>
          ))}
        </div>
      </dialog>
    </>
  );
}

export default App;

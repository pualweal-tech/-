import { useEffect, useLayoutEffect } from 'react';
import { Navbar } from './components/Navbar';
import { UnifiedScrollytelling } from './components/UnifiedScrollytelling';
import { BentoGrid } from './components/BentoGrid';
import { Footer } from './components/Footer';

export function App() {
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
  return (
    <>
      <a className="skip-link" href="#details">跳到产品介绍</a>
      <div id="top" />
      <Navbar/>
      <main>
        <UnifiedScrollytelling/>
        <BentoGrid/>
      </main>
      <Footer/>
    </>
  );
}

export default App;

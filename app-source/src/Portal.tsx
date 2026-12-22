import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { brand, image } from './data';
import { useApp } from './context';

export type Step = 'welcome' | 'signup' | 'name' | 'email' | 'login';
const journey = [
  [321, 271, 38, 1],
  [371, 367, 37, 2],
  [258, 461, 38, 3],
  [103, 488, 39, 4],
  [210, 579, 40, 5],
];
const travelers = [
  [62, 324, 39, 7],
  [160, 408, 108, 8],
  [303, 456, 49, 9],
];
function Trail({ signup = false }) {
  const points = signup ? travelers : journey;
  return (
    <svg className="trail" aria-hidden="true" viewBox="0 0 390 860" preserveAspectRatio="none">
      <image
        href={'./media/' + (signup ? 'signup' : 'welcome') + 'Route.svg'}
        width="390"
        height="860"
      />
      {points.map(([x, y, size, id], i) => (
        <g key={id} className="dot" style={{ animationDelay: 0.12 * i + 's' }}>
          <clipPath id={'dot' + id}>
            <circle cx={x} cy={y} r={size / 2 - 1} />
          </clipPath>
          {!signup && i === 4 && <circle cx={x} cy={y} r="29" fill="#a1424e" opacity=".7" />}
          <circle cx={x} cy={y} r={size / 2} fill="white" />
          <image
            transform={id === 1 || id === 5 ? 'rotate(-90 ' + x + ' ' + y + ')' : undefined}
            href={image('intro' + id)}
            x={x - size / 2}
            y={y - size / 2}
            width={size}
            height={size}
            preserveAspectRatio="xMidYMid slice"
            clipPath={'url(#dot' + id + ')'}
          />
        </g>
      ))}
      <g
        transform={signup ? 'translate(345 465) rotate(68 14 14)' : 'translate(82 178) rotate(74 14 14)'}
      >
        <image href="./media/plane.svg" width="28" height="28" />
      </g>
    </svg>
  );
}
export function Portal({
  step,
  setStep,
  back,
}: {
  step: Step;
  setStep: (s: Step) => void;
  back: () => void;
}) {
  const { login, open } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [account, setAccount] = useState('');
  const [visible, setVisible] = useState(false);
  const welcome = step === 'welcome';
  const signup = step === 'signup';
  const valid = step === 'name' ? !!name.trim() : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  return (
    <section className={'portal ' + step}>
      <div className="welcome-art">
        <img className="atlas" alt="" src={image('intro0')} />
        <div className="shade" />
        {welcome && <Trail />}
      </div>
      {!welcome && (
        <div className="sky" key={step}>
          {signup ? (
            <>
              <img src={image('intro6')} alt="" className="earth" />
              <Trail signup />
            </>
          ) : (
            <img
              alt=""
              className="globe"
              src={'./media/' + (step === 'email' ? 'email' : 'name') + 'Globe.svg'}
            />
          )}
        </div>
      )}
      {!welcome && (
        <button className="back icon" aria-label="返回" onClick={back}>
          <ArrowLeft />
        </button>
      )}
      {welcome && (
        <>
          <img className="wordmark" src={brand} alt="屿间" />
          <h1>
            规划、记录，
            <br />
            重温每一段旅程
          </h1>
          <div className="portal-cta">
            <button className="pill" onClick={() => setStep('signup')}>
              开始使用
            </button>
            <button className="pill glass" onClick={() => setStep('login')}>
              登录
            </button>
          </div>
        </>
      )}
      {signup && (
        <>
          <h1>
            你好！<span>👋</span>
            <br />
            让我们开始吧
          </h1>
          <div className="portal-cta">
            <button className="pill glass" onClick={() => open('account', '谷歌')}>
              <img src="./media/google.svg" alt="" />
              使用谷歌账号注册
            </button>
            <button className="link" onClick={() => setStep('name')}>
              使用邮箱注册
            </button>
            <small>
              继续即表示你同意<button onClick={() => open('terms')}>《使用条款》</button>
              <br />
              并知悉<button onClick={() => open('privacy')}>《隐私政策》</button>。
            </small>
          </div>
        </>
      )}
      {(step === 'name' || step === 'email') && (
        <form
          key={step}
          className="identity"
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) step === 'name' ? setStep('email') : login(email.trim(), name.trim());
          }}
        >
          <h1>{step === 'name' ? '请输入你的姓名' : '你的邮箱地址是？'}</h1>
          {step === 'name' ? (
            <input
              autoFocus
              aria-label="姓名"
              placeholder="林小川"
              value={name}
              maxLength={24}
              onChange={(e) => setName(e.target.value)}
            />
          ) : (
            <input
              autoFocus
              aria-label="邮箱"
              type="email"
              placeholder="请输入邮箱"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}
          <button className="pill" disabled={!valid}>
            继续
          </button>
        </form>
      )}
      {step === 'login' && (
        <form
          className="login-panel"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            if (account.trim()) login(account.trim());
          }}
        >
          <h2>欢迎回来！　👋</h2>
          {['谷歌', '脸书'].map((v, i) => (
            <button type="button" className="pill outline" key={v} onClick={() => open('account', v)}>
              <img alt="" src={'./media/' + (i ? 'facebook' : 'google') + '.svg'} />
              使用{v}账号登录
            </button>
          ))}
          <p className="demo">演示登录 · 输入任意账号即可，密码选填</p>
          <div className="credentials">
            <input
              autoComplete="off"
              aria-label="账号"
              placeholder="邮箱或用户名"
              maxLength={80}
              value={account}
              onChange={(e) => setAccount(e.target.value)}
            />
            <div>
              <input
                aria-label="密码"
                type={visible ? 'text' : 'password'}
                placeholder="演示密码（选填）"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="icon"
                aria-label={visible ? '隐藏密码' : '显示密码'}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>
          <button className="pill" disabled={!account.trim()}>
            登录
          </button>
          <button type="button" className="link" onClick={() => open('reset')}>
            忘记密码？
          </button>
        </form>
      )}
    </section>
  );
}

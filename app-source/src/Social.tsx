import { useState } from 'react';
import {
  Bell,
  Check,
  ChevronRight,
  CircleUserRound,
  MapPin,
  Search,
  UserRoundPlus,
  X,
} from 'lucide-react';
import { Bar, Empty, Panel, Pill, useApp } from './context';
import { image, travelers } from './data';
import { Post } from './Explore';
import { PickImage } from './Trips';

export function Activity() {
  const { user, open } = useApp();
  return (
    <div className="activity">
      {user.following.length ? (
        user.following.map((i) => <Post key={i} index={i} />)
      ) : (
        <>
          <h3>你还没有关注任何旅人</h3>
          <div className="scenery banner">
            <img src={image('main4')} alt="" />
            <h3>在屿间找到更多朋友</h3>
            <p>看看还有谁在旅行</p>
            <Pill outline action={() => open('contacts')}>
              <CircleUserRound />
              关联通讯录
            </Pill>
            <Pill action={() => open('friends')}>
              <Search />
              搜索朋友
            </Pill>
          </div>
        </>
      )}
    </div>
  );
}
function Follow({ index }: { index: number }) {
  const { user, patch, toast } = useApp();
  const active = user.following.includes(index);
  return (
    <button
      className={'pill compact' + (active ? ' outline' : '')}
      onClick={() => {
        const following = active
          ? user.following.filter((v) => v !== index)
          : [...user.following, index];
        const inbox = active
          ? user.inbox
          : ['你关注了' + travelers[index].name + '，去动态看看新的旅程吧。', ...user.inbox];
        if (patch({ following, inbox }))
          toast(active ? '已取消关注' : '已关注 ' + travelers[index].name);
      }}
    >
      {active ? <Check /> : <UserRoundPlus />}
      {active ? '已关注' : '关注'}
    </button>
  );
}
export function People({ panel }: { panel: Panel }) {
  const { kind, key } = panel;
  const { user, open } = useApp();
  const [term, setTerm] = useState('');
  if (kind === 'person') {
    const index = Number(key),
      person = travelers[index];
    return (
      <>
        <Bar title="旅人主页" />
        <div className="pad">
          <div className="person">
            <img src={image(person.avatar)} alt="" />
            <h2>{person.name}</h2>
            <Follow index={index} />
          </div>
          <p>{person.bio}</p>
          <h3>旅行手记</h3>
          <Post index={index} />
        </div>
      </>
    );
  }
  const title =
    kind === 'contacts'
      ? '通讯录好友'
      : kind === 'following'
        ? '我的关注'
        : kind === 'followers'
          ? '我的粉丝'
          : '搜索朋友';
  const results = travelers
    .map((person, i) => ({ ...person, i }))
    .filter((t) =>
      kind === 'contacts'
        ? t.i < 2
        : kind === 'following'
          ? user.following.includes(t.i)
          : kind !== 'followers' && (t.name + t.story + t.country).includes(term.trim()),
    );
  return (
    <>
      <Bar title={title} />
      <div className="pad">
        {kind === 'contacts' && <p>以下为演示联系人，未读取手机通讯录。</p>}
        {kind === 'friends' && (
          <div className="searchbox">
            <Search />
            <input
              aria-label="搜索朋友"
              placeholder="搜索姓名、目的地或旅程"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </div>
        )}
        {results.map((t) => (
          <div key={t.i} className="ranking">
            <button className="row" onClick={() => open('person', String(t.i))}>
              <img className="round" src={image(t.avatar)} alt="" />
              <span>
                {t.name}
                <small>{t.story}</small>
              </span>
            </button>
            <Follow index={t.i} />
          </div>
        ))}
        {!results.length && (
          <Empty
            title={
              kind === 'followers'
                ? '还没有粉丝'
                : kind === 'following'
                  ? '还没有关注旅人'
                  : '没有找到这位旅人'
            }
          >
            {kind !== 'friends' && <Pill action={() => open('friends')}>寻找朋友</Pill>}
          </Empty>
        )}
      </div>
    </>
  );
}
export function Notices() {
  const { user, patch, open } = useApp();
  return (
    <div className="page">
      <h1>通知</h1>
      {(!user.tracking || (!user.notifications && !user.dismissed)) && (
        <div className="requests">
          {!user.tracking && (
            <article>
              <h3>启用旅行追踪</h3>
              <p>在行程中标记经过的地点，记录你的旅行轨迹。</p>
              <Pill action={() => open('location')}>
                <MapPin />
                允许定位
              </Pill>
            </article>
          )}
          {!user.notifications && !user.dismissed && (
            <article>
              <button
                className="dismiss icon"
                aria-label="关闭通知提示"
                onClick={() => patch({ dismissed: true })}
              >
                <X />
              </button>
              <h3>开启通知</h3>
              <p>了解朋友的旅行动态，接收自己的行程记录提醒。</p>
              <Pill action={() => open('notify')}>
                <Bell />
                允许通知
              </Pill>
            </article>
          )}
        </div>
      )}
      {user.inbox.length ? (
        <>
          <div className="split">
            <h3>近期消息</h3>
            <button onClick={() => patch({ inbox: [] })}>清空</button>
          </div>
          {user.inbox.map((note, i) => (
            <div className="row" key={i}>
              <Bell />
              {note}
            </div>
          ))}
        </>
      ) : (
        <div className="no-notices">
          <img src={image('flight')} alt="云层上的航班" />
          <h2>你还没有收到通知</h2>
        </div>
      )}
    </div>
  );
}
export function Settings({ panel }: { panel: Panel }) {
  const { kind, key } = panel;
  const { user, patch, open, login, logout, close, toast } = useApp();
  const [avatar, setAvatar] = useState(user.avatar);
  if (kind === 'account')
    return (
      <>
        <Bar title={'选择' + key + '演示账号'} exit />
        <div className="pad">
          <p>仅在此浏览器体验登录，选一个身份继续。</p>
          {['Charles', '林小川'].map((name, i) => (
            <button key={name} className="row" onClick={() => login('demo-' + i, name)}>
              <img className="round" src={image(i ? 'intro7' : 'main1')} alt="" />
              {name}
              <ChevronRight />
            </button>
          ))}
        </div>
      </>
    );
  if (kind === 'profile')
    return (
      <>
        <Bar title="编辑个人资料" />
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            const values = new FormData(e.currentTarget);
            const name = String(values.get('name')).trim();
            if (!name) return toast('请填写昵称');
            if (patch({ name, bio: String(values.get('bio')).trim(), avatar })) {
              close();
              toast('资料已更新');
            }
          }}
        >
          <img className="profilepic" src={image(avatar)} alt="头像" />
          <PickImage
            value={avatar}
            onPick={setAvatar}
            options={['main1', 'intro7', 'intro8', 'intro9']}
          />
          <label>
            昵称
            <input name="name" defaultValue={user.name} required maxLength={24} />
          </label>
          <label>
            个人简介
            <textarea rows={3} maxLength={100} name="bio" defaultValue={user.bio} />
          </label>
          <button className="pill">保存资料</button>
        </form>
      </>
    );
  if (kind === 'settings')
    return (
      <>
        <Bar title="设置" />
        <div className="pad">
          <button className="row" onClick={() => open('profile')}>
            <CircleUserRound />
            编辑个人资料
            <ChevronRight />
          </button>
          <button className="row" onClick={() => open('location')}>
            <MapPin />
            旅行追踪<small>{user.tracking ? '已开启' : '已关闭'}</small>
            <ChevronRight />
          </button>
          <button className="row" onClick={() => open('notify')}>
            <Bell />
            旅行通知<small>{user.notifications ? '已开启' : '已关闭'}</small>
            <ChevronRight />
          </button>
          <button className="row" onClick={() => open('privacy')}>
            隐私政策
            <ChevronRight />
          </button>
          <button className="row" onClick={() => open('terms')}>
            使用条款
            <ChevronRight />
          </button>
          <button className="danger" onClick={logout}>
            退出登录
          </button>
        </div>
      </>
    );
  if (kind === 'location' || kind === 'notify') {
    const tracking = kind === 'location',
      field = tracking ? 'tracking' : 'notifications';
    const title = tracking ? '旅行追踪' : '旅行通知';
    return (
      <>
        <Bar title={title} />
        <Empty
          title={title + '演示'}
          text={
            tracking
              ? '只模拟定位开关。你可以在行程中手动添加足迹，网页不会读取设备位置。'
              : '只展示页内消息，不申请系统推送权限。'
          }
        >
          <Pill
            action={() => {
              if (patch({ [field]: !user[field], ...(!tracking ? { dismissed: false } : {}) })) {
                close();
                toast(title + (user[field] ? '已关闭' : '已开启'));
              }
            }}
          >
            {user[field] ? '关闭' : '开启'}
            {title}
          </Pill>
        </Empty>
      </>
    );
  }
  const [title, body] =
    kind === 'reset'
      ? ['忘记密码？', '这是演示登录，直接输入任意账号即可进入。无需提供真实密码。']
      : kind === 'terms'
        ? [
            '使用条款',
            '屿间为毕业设计体验版。账号、好友、授权和行程可见范围均用于本机演示，内容只在当前浏览器中使用。',
          ]
        : kind === 'privacy'
          ? [
              '隐私政策',
              '资料、照片和行程保存在当前浏览器中。请使用演示账号。密码不保存、不上传。清除站点数据也会清除本地记录。',
            ]
          : ['地图说明', '当前为静态地图示意。可通过底部面板查看旅程，在探索中选择目的地。'];
  return (
    <>
      <Bar title={title} />
      <div className="pad">
        <p className="summary">{body}</p>
        <Pill action={() => close()}>知道了</Pill>
      </div>
    </>
  );
}

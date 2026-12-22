import { useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronRight,
  Ellipsis,
  FolderPlus,
  Heart,
  MessageCircle,
  Plus,
  Search as SearchIcon,
  X,
} from 'lucide-react';
import { useApp, Bar, Empty, Pill, Panel } from './context';
import { regions, places, travelers, themes, image, findItem, makeId } from './data';

function BookmarkButton({ name }: { name: string }) {
  const { user, open } = useApp();
  const saved = user.folders.some((f) => f.items.includes(name));
  return (
    <button
      className="bookmark"
      aria-label={'收藏' + name}
      aria-pressed={saved}
      onClick={() => open('save', name)}
    >
      <Bookmark fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
function Tile({ name, large = false }: { name: string; large?: boolean }) {
  const { open } = useApp();
  const { cover, story, destination } = findItem(name);
  return (
    <div className={'tile ' + (large ? 'large ' : '') + (story ? 'story-tile' : '')}>
      <button onClick={() => open(story ? 'story' : 'place', name)}>
        <div className="scenery">
          <img className={cover} loading="lazy" src={image(cover)} alt="" />
          {story ? (
            <span className="badge">{story.days} 天</span>
          ) : (
            <>
              {large && <span className="badge">热门</span>}
              <strong>{name}</strong>
              {large && <small>{destination?.stops.length} 个地点</small>}
            </>
          )}
        </div>
        {story ? (
          <>
            <b>{story.story}</b>
            <small>
              <img src={image(story.avatar)} alt="" />
              {story.name}
            </small>
          </>
        ) : (
          !large && <small>{destination?.stops.length} 个地点</small>
        )}
      </button>
      <BookmarkButton name={name} />
    </div>
  );
}
function Strip({ title, names, large = false }: { title: string; names: string[]; large?: boolean }) {
  const mouse = useRef<{ x: number; start: number; drag: boolean } | null>(null);
  return (
    <section>
      <h3>{title}</h3>
      <div
        className="strip"
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse')
            mouse.current = { x: e.clientX, start: e.currentTarget.scrollLeft, drag: false };
        }}
        onPointerMove={(e) => {
          const state = mouse.current;
          if (!state || !e.buttons) return;
          const dx = state.x - e.clientX;
          if (!state.drag && Math.abs(dx) > 5) {
            state.drag = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.style.scrollSnapType = 'none';
          }
          if (state.drag) e.currentTarget.scrollLeft = state.start + dx;
        }}
        onPointerUp={(e) => {
          e.currentTarget.style.scrollSnapType = '';
          mouse.current = null;
        }}
        onPointerCancel={(e) => {
          e.currentTarget.style.scrollSnapType = '';
          mouse.current = null;
        }}
      >
        {names.map((n) => (
          <Tile name={n} large={large} key={n} />
        ))}
      </div>
    </section>
  );
}
function Continents() {
  const { open } = useApp();
  return (
    <div className="regions">
      {regions.map((region, i) => (
        <button key={region} onClick={() => open('results', region)}>
          {region}
          <img src={image(['egypt', 'nepal', 'alps', 'newyork', 'ocean', 'andes'][i])} alt="" />
        </button>
      ))}
    </div>
  );
}
export function Explore({ saved, select }: { saved: boolean; select: (v: boolean) => void }) {
  const { open, user } = useApp();
  return (
    <div className="explore">
      <div className="switch">
        <button aria-pressed={!saved} onClick={() => select(false)}>
          发现
        </button>
        <button aria-pressed={saved} onClick={() => select(true)}>
          收藏
        </button>
      </div>
      {saved ? (
        <>
          {!user.folders.length ? (
            <Empty
              title="创建你的第一个收藏夹"
              text="把想去的目的地、喜欢的旅程和旅行灵感整理进收藏夹。"
            >
              <Pill action={() => open('newFolder')}>创建收藏夹</Pill>
            </Empty>
          ) : (
            <>
              <button className="row" onClick={() => open('newFolder')}>
                <FolderPlus />
                创建收藏夹
              </button>
              {user.folders.map((f) => (
                <button className="row" key={f.id} onClick={() => open('folder', f.id)}>
                  <img
                    className={f.items.length ? findItem(f.items[0]).cover : ''}
                    src={image(f.items.length ? findItem(f.items[0]).cover : 'tent')}
                    alt=""
                  />
                  {f.title}
                  <small>{f.items.length} 项</small>
                  <ChevronRight />
                </button>
              ))}
            </>
          )}
        </>
      ) : (
        <>
          <Strip title="为你推荐" large names={['日本', '瑞士', '中国', '新西兰']} />
          <Strip title="小众目的地" names={['马尔代夫', '列支敦士登', '尼泊尔', '智利']} />
          <Strip title="发现旅程" names={travelers.map((t) => t.story)} />
          <h3>按旅行主题浏览</h3>
          <div className="themes">
            {themes.map((t) => (
              <button key={t} onClick={() => open('results', t)}>
                {t}
              </button>
            ))}
          </div>
          <Strip title="热门目的地" names={['南非', '土耳其', '澳大利亚', '加拿大', '埃及', '美国']} />
          <h3>本月热门</h3>
          {places[5].stops.map((city, i) => (
            <div className="ranking" key={city}>
              <button className="row" onClick={() => open('place', '尼泊尔', city)}>
                <img src={image(['summit', 'nepal', 'grass', 'path'][i])} alt="" />
                <b>{i + 1}</b>
                <span>
                  {city}
                  <small>尼泊尔</small>
                </span>
              </button>
              <button className="icon" aria-label={city + '更多'} onClick={() => open('save', '尼泊尔')}>
                <Ellipsis />
              </button>
            </div>
          ))}
          <h3>按大洲浏览</h3>
          <Continents />
        </>
      )}
    </div>
  );
}
export function SearchPage({ query, setQuery }: { query: string; setQuery: (v: string) => void }) {
  const { user, patch, open } = useApp();
  const term = query.trim().toLowerCase();
  const matches = places.filter((p) => [p.name, p.region, p.tags, ...p.stops].join(' ').includes(term));
  const people = travelers.filter((t) => [t.name, t.story, t.country].join(' ').includes(term));
  function choose(kind: 'person' | 'place', key: string) {
    patch({ recent: [query.trim(), ...user.recent.filter((x) => x !== query.trim())].slice(0, 6) });
    open(kind, key);
  }
  return (
    <div className="page search">
      <h1>搜索</h1>
      <div className="searchbox">
        <SearchIcon />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={50}
          aria-label="搜索用户和目的地"
          placeholder="搜索用户和目的地"
        />
        {query && (
          <button className="icon" aria-label="清空" onClick={() => setQuery('')}>
            <X />
          </button>
        )}
      </div>
      {!term ? (
        <>
          {!!user.recent.length && (
            <>
              <div className="split">
                <h3>最近搜索</h3>
                <button onClick={() => patch({ recent: [] })}>清除</button>
              </div>
              <div className="themes">
                {user.recent.map((x) => (
                  <button key={x} onClick={() => setQuery(x)}>
                    {x}
                  </button>
                ))}
              </div>
            </>
          )}
          <h3>浏览目的地</h3>
          <Continents />
        </>
      ) : (
        <>
          {matches.length > 0 && <h3>目的地</h3>}
          {matches.map((p) => (
            <button key={p.name} className="row" onClick={() => choose('place', p.name)}>
              <img className={p.cover} src={image(p.cover)} alt="" />
              <span>
                {p.name}
                <small>{p.stops.join(' · ')}</small>
              </span>
              <ChevronRight />
            </button>
          ))}
          {people.length > 0 && <h3>旅人</h3>}
          {people.map((t) => (
            <button
              key={t.name}
              className="row"
              onClick={() => choose('person', String(travelers.indexOf(t)))}
            >
              <img className="round" src={image(t.avatar)} alt="" />
              {t.name}
              <ChevronRight />
            </button>
          ))}
          {!matches.length && !people.length && (
            <Empty title="没有找到匹配结果" text="试试搜索大同、日本或林小川。" />
          )}
        </>
      )}
    </div>
  );
}
export function Collections({ panel }: { panel: Panel }) {
  const { kind, key = '', extra } = panel;
  const { user, patch, close, open, toast } = useApp();
  const [title, setTitle] = useState('');
  const folder = user.folders.find((f) => f.id === key);
  if (kind === 'newFolder' || kind === 'rename')
    return (
      <>
        <Bar title={folder ? '重命名收藏夹' : '创建收藏夹'} />
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            const name = title.trim();
            if (!name) return;
            if (user.folders.some((f) => f.id !== key && f.title === name))
              return toast('已有同名收藏夹');
            const folders = folder
              ? user.folders.map((f) => (f.id === key ? { ...f, title: name } : f))
              : [...user.folders, { id: makeId(), title: name, items: extra ? [extra] : [] }];
            if (patch({ folders })) {
              close(extra ? 2 : 1);
              toast(extra ? '已收藏到「' + name + '」' : '收藏夹已保存');
            }
          }}
        >
          <label>
            收藏夹名称
            <input
              autoFocus
              placeholder={folder?.title || '例如，下一站'}
              value={title}
              maxLength={24}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <button className="pill" disabled={!title.trim()}>
            {folder ? '保存' : '创建'}
          </button>
        </form>
      </>
    );
  if (kind === 'save')
    return (
      <>
        <Bar title="保存到收藏夹" exit />
        <div className="pad">
          <h3>{key}</h3>
          {user.folders.map((f) => {
            const saved = f.items.includes(key);
            return (
              <button
                className="row"
                key={f.id}
                onClick={() => {
                  const items = saved ? f.items.filter((n) => n !== key) : [key, ...f.items];
                  if (patch({ folders: user.folders.map((v) => (v === f ? { ...v, items } : v)) })) {
                    close();
                    toast(saved ? '已移出收藏夹' : '已保存到「' + f.title + '」');
                  }
                }}
              >
                {saved ? <Check /> : <Plus />}
                {f.title}
                <small>{saved ? '移出' : '保存'}</small>
              </button>
            );
          })}
          <button className="row" onClick={() => open('newFolder', '', key)}>
            <FolderPlus />
            新建收藏夹
          </button>
        </div>
      </>
    );
  if (!folder) return null;
  if (kind === 'removeFolder')
    return (
      <>
        <Bar title="删除收藏夹" />
        <Empty title={'删除「' + folder.title + '」？'} text="这个收藏夹中的收藏记录将被移除。">
          <Pill
            action={() => {
              if (patch({ folders: user.folders.filter((f) => f !== folder) })) close(2);
            }}
          >
            确认删除
          </Pill>
        </Empty>
      </>
    );
  return (
    <>
      <Bar title={folder.title} />
      <div className="pad">
        <div className="inline">
          <button onClick={() => open('rename', key)}>重命名</button>
          <button onClick={() => open('removeFolder', key)}>删除收藏夹</button>
        </div>
        {folder.items.length ? (
          <div className="grid">
            {folder.items.map((name) => (
              <Tile key={name} name={name} />
            ))}
          </div>
        ) : (
          <Empty title="还没有收藏" text="在发现页点照片右上角的书签，就能保存到这里。" />
        )}
      </div>
    </>
  );
}
export function Post({ index }: { index: number }) {
  const { user, patch, open } = useApp();
  const t = travelers[index];
  const liked = user.liked.includes(index);
  const [message, setMessage] = useState('');
  return (
    <article className="post">
      <button className="row" onClick={() => open('person', String(index))}>
        <img className="round" src={image(t.avatar)} alt="" />
        <span>
          {t.name}
          <small>
            {t.country} · {t.days} 天
          </small>
        </span>
        <ChevronRight />
      </button>
      <button className="photo-open" onClick={() => open('photo', t.cover, t.story)}>
        <img src={image(t.cover)} alt={t.story} />
      </button>
      <h3>{t.story}</h3>
      <p>{t.note}</p>
      <div className="inline">
        <button
          aria-pressed={liked}
          onClick={() =>
            patch({ liked: liked ? user.liked.filter((i) => i !== index) : [...user.liked, index] })
          }
        >
          <Heart fill={liked ? 'currentColor' : 'none'} />
          {liked ? '已喜欢' : '喜欢'}
        </button>
        <button onClick={() => open('save', t.story)}>
          <Bookmark />
          收藏
        </button>
      </div>
      {user.comments[index]?.map((text, i) => (
        <p key={i} className="comment">
          <b>{user.name}</b>　{text}
        </p>
      ))}
      <form
        className="searchbox"
        onSubmit={(e) => {
          e.preventDefault();
          if (
            message.trim() &&
            patch({
              comments: { ...user.comments, [index]: [...(user.comments[index] || []), message.trim()] },
            })
          )
            setMessage('');
        }}
      >
        <MessageCircle />
        <input
          placeholder="写下评论"
          aria-label="写下评论"
          value={message}
          maxLength={180}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button disabled={!message.trim()}>发送</button>
      </form>
    </article>
  );
}
export function Destination({ panel }: { panel: Panel }) {
  const { kind, key = '', extra } = panel;
  const { open } = useApp();
  if (kind === 'results')
    return (
      <>
        <Bar title={key} />
        <div className="grid pad">
          {places
            .filter((p) => p.region === key || p.tags.includes(key))
            .map((p) => (
              <Tile key={p.name} name={p.name} />
            ))}
        </div>
      </>
    );
  const { destination: p, story } = findItem(key);
  return (
    <>
      <Bar title={extra || key} action={<BookmarkButton name={key} />} />
      <div className="pad">
        {story && <Post index={travelers.indexOf(story)} />}
        {p && (
          <>
            <div className="scenery feature">
              <img className={p.cover} src={image(p.cover)} alt="" />
              <h2>{extra || p.name}</h2>
              <p>
                {p.region} · {p.tags}
              </p>
            </div>
            <p className="summary">{p.summary}</p>
            <h3>推荐停留</h3>
            {p.stops.map((s, i) => (
              <button className="row" key={s} onClick={() => open('plan', s)}>
                <b>{i + 1}</b>
                {s}
                <small>规划行程</small>
                <Plus />
              </button>
            ))}
          </>
        )}
        <Pill action={() => open('plan', extra || story?.country || key)}>
          <Plus />
          规划行程
        </Pill>
      </div>
    </>
  );
}

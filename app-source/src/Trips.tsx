import { useState } from 'react';
import {
  Plus,
  LockKeyhole,
  ChartNoAxesCombined,
  UserPlus,
  ImagePlus,
  Ellipsis,
  ChevronRight,
  MapPin,
  CalendarDays,
  Route,
} from 'lucide-react';
import { useApp, Bar, Empty, Pill, Panel } from './context';
import { Trip, Entry, days, mileage, makeId, today, covers, image, places } from './data';

const monthNames = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
function TripCard({ trip }: { trip: Trip }) {
  const { open } = useApp();
  return (
    <button className="trip-card scenery" onClick={() => open('trip', trip.id)}>
      <img className={trip.cover.slice(0, 8)} src={image(trip.cover)} alt="" />
      <span className="badge">{trip.status}</span>
      <strong>{trip.title}</strong>
      <div className="trip-meta">
        <span>
          {monthNames[Number(trip.start.slice(5, 7)) - 1]}月<small>{trip.start.slice(0, 4)}年</small>
        </span>
        <span>
          {days(trip)}
          <small>天</small>
        </span>
        <span>
          {mileage(trip)}
          <small>公里</small>
        </span>
        {trip.privacy === '仅自己' && <LockKeyhole size={16} />}
      </div>
    </button>
  );
}
function regionsVisited(trips: Trip[]) {
  return new Set(
    trips
      .filter((t) => t.status !== '即将出发')
      .map(
        (t) =>
          places.find((p) => [p.name, ...p.stops].some((city) => t.destination.includes(city)))?.name ||
          t.destination,
      ),
  );
}
export function Me() {
  const { user, open } = useApp();
  return (
    <div className="me">
      <button className="person" onClick={() => open('profile')}>
        <img src={image(user.avatar)} alt="" />
        <div>
          <h2>{user.name}</h2>
          {user.bio && <p>{user.bio}</p>}
        </div>
      </button>
      <div className="counters">
        <button onClick={() => open('stats')}>
          {regionsVisited(user.trips).size}
          <small>国家或地区</small>
        </button>
        <button onClick={() => open('followers')}>
          0<small>粉丝</small>
        </button>
        <button onClick={() => open('following')}>
          {user.following.length}
          <small>关注</small>
        </button>
      </div>
      <div className="actions">
        <Pill action={() => open('plan')}>
          <Plus />
          添加行程
        </Pill>
        <Pill outline action={() => open('stats')}>
          <ChartNoAxesCombined />
          旅行统计
        </Pill>
        <button className="icon outline" aria-label="添加朋友" onClick={() => open('friends')}>
          <UserPlus />
        </button>
      </div>
      {user.trips
        .filter((t) => t.status === '旅行中')
        .map((t) => (
          <TripCard key={t.id} trip={t} />
        ))}
      <h3>即将出发</h3>
      {user.trips
        .filter((t) => t.status === '即将出发')
        .map((t) => (
          <TripCard key={t.id} trip={t} />
        ))}
      <div className="banner scenery">
        <img className="sideways" src={image('main3')} alt="" />
        <h3>准备好下一趟旅行了吗？</h3>
        <Pill outline action={() => open('plan', '', 'future')}>
          <Plus />
          规划行程
        </Pill>
      </div>
      {user.trips.some((t) => t.status === '已结束') && <h3>过去的旅程</h3>}
      {user.trips
        .filter((t) => t.status === '已结束')
        .map((t) => (
          <TripCard key={t.id} trip={t} />
        ))}
    </div>
  );
}

export function PickImage({
  value,
  onPick,
  options = covers,
}: {
  value: string;
  onPick: (v: string) => void;
  options?: string[];
}) {
  const { toast } = useApp();
  return (
    <div className="pictures">
      <label className="upload">
        <ImagePlus />
        选照片
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const img = new Image();
            const url = URL.createObjectURL(file);
            img.onload = () => {
              URL.revokeObjectURL(url);
              const canvas = document.createElement('canvas');
              const ratio = Math.min(1, 960 / Math.max(img.width, img.height));
              canvas.width = img.width * ratio;
              canvas.height = img.height * ratio;
              canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
              onPick(canvas.toDataURL('image/jpeg', 0.78));
            };
            img.onerror = () => {
              URL.revokeObjectURL(url);
              toast('无法打开这张图片，请更换照片');
            };
            img.src = url;
          }}
        />
      </label>
      {[...new Set([...(value.startsWith('data:') ? [value] : []), ...options])].map((key, i) => (
        <button
          type="button"
          key={key}
          aria-pressed={value === key}
          aria-label={'图片 ' + (i + 1)}
          onClick={() => onPick(key)}
        >
          <img className={'pic ' + key.slice(0, 8)} src={image(key)} alt="" />
        </button>
      ))}
    </div>
  );
}
function TripForm({ trip, seed, future }: { trip?: Trip; seed: string; future: boolean }) {
  const { user, patch, close, toast, go } = useApp();
  const [cover, setCover] = useState(
    trip?.cover || places.find((p) => p.name === seed)?.cover || 'main2',
  );
  const [status, setStatus] = useState<Trip['status']>(trip?.status || (future ? '即将出发' : '旅行中'));
  return (
    <>
      <Bar title={trip ? '编辑行程' : '添加行程'} />
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const get = (key: string) => String(form.get(key) || '').trim();
          if (!get('destination')) return toast('请填写目的地');
          if (get('end') && get('end') < get('start')) return toast('结束时间需要晚于或等于出发时间');
          const next: Trip = {
            id: trip?.id || makeId(),
            title: get('title') || get('destination'),
            destination: get('destination'),
            start: get('start'),
            end: get('end'),
            privacy: get('privacy'),
            status,
            cover,
            entries: trip?.entries || [],
          };
          const trips = trip
            ? user.trips.map((t) => (t.id === trip.id ? next : t))
            : [next, ...user.trips];
          if (patch({ trips, inbox: ['已保存行程「' + next.title + '」', ...user.inbox] })) {
            if (trip) close();
            else go('我的');
            toast('已保存到「我的」');
          }
        }}
      >
        <div className="cover-preview scenery">
          <img className={cover.slice(0, 8)} src={image(cover)} alt="行程封面" />
        </div>
        <PickImage value={cover} onPick={setCover} />
        <label>
          目的地
          <input
            name="destination"
            required
            maxLength={40}
            defaultValue={trip?.destination || seed}
            placeholder="准备去哪里？"
          />
        </label>
        <label>
          行程名称
          <input
            name="title"
            maxLength={40}
            defaultValue={trip?.title}
            placeholder="默认使用目的地名称"
          />
        </label>
        <label>
          旅行状态
          <select
            name="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as Trip['status'])}
          >
            <option>旅行中</option>
            <option>即将出发</option>
            <option>已结束</option>
          </select>
        </label>
        <div className="pair">
          <label>
            出发日期
            <input name="start" type="date" required defaultValue={trip?.start || today()} />
          </label>
          <label>
            结束日期
            <input type="date" name="end" required={status === '已结束'} defaultValue={trip?.end} />
          </label>
        </div>
        <label>
          谁可以看
          <select name="privacy" defaultValue={trip?.privacy}>
            <option>仅自己</option>
            <option>仅好友</option>
            <option>所有人</option>
          </select>
        </label>
        <button className="pill">保存行程</button>
      </form>
    </>
  );
}
function EntryForm({ trip, entry }: { trip: Trip; entry?: Entry }) {
  const { user, patch, close, toast } = useApp();
  const [photo, setPhoto] = useState(entry?.photo || trip.cover);
  return (
    <>
      <Bar title={entry ? '编辑足迹' : '记录足迹'} />
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const location = String(data.get('location')).trim();
          if (!location) return toast('请填写地点');
          const next: Entry = {
            id: entry?.id || makeId(),
            location,
            date: String(data.get('date')),
            text: String(data.get('text')).trim(),
            km: Number(data.get('km')),
            photo,
          };
          const entries = entry
            ? trip.entries.map((x) => (x.id === entry.id ? next : x))
            : [...trip.entries, next];
          const trips = user.trips.map((t) => (t.id === trip.id ? { ...t, entries } : t));
          if (patch({ trips })) {
            close();
            toast('足迹已保存');
          }
        }}
      >
        <div className="cover-preview scenery">
          <img className={photo.slice(0, 8)} src={image(photo)} alt="足迹图片" />
        </div>
        <PickImage value={photo} onPick={setPhoto} />
        <label>
          地点
          <input
            name="location"
            maxLength={35}
            defaultValue={entry?.location}
            placeholder="今天停留在哪里？"
            required
          />
        </label>
        <div className="pair">
          <label>
            日期
            <input name="date" type="date" defaultValue={entry?.date || today()} required />
          </label>
          <label>
            里程（公里）
            <input name="km" type="number" min="0" max="99999" step="1" defaultValue={entry?.km || 0} />
          </label>
        </div>
        <label>
          旅行手记
          <textarea
            name="text"
            rows={4}
            maxLength={600}
            placeholder="把此时此地记下来…"
            defaultValue={entry?.text}
          />
        </label>
        <button className="pill">保存足迹</button>
      </form>
    </>
  );
}
export function Trips({ panel }: { panel: Panel }) {
  const { kind, key: id = '', extra } = panel;
  const { user, patch, open, close, toast } = useApp();
  const trip = user.trips.find((t) => t.id === id);
  if (kind === 'stats') {
    const visited = user.trips.filter((t) => t.status !== '即将出发');
    return (
      <>
        <Bar title="旅行统计" />
        <div className="pad">
          <div className="scenery feature">
            <img src={image('grass')} alt="" />
            <h2>{regionsVisited(visited).size} 个国家或地区</h2>
            <p>{[...regionsVisited(visited)].join(' · ')}</p>
          </div>
          <div className="stats">
            {[
              ['行程', visited.length],
              ['天数', visited.reduce((sum, t) => sum + days(t), 0)],
              ['足迹', visited.reduce((sum, t) => sum + t.entries.length, 0)],
              ['公里', visited.reduce((sum, t) => sum + mileage(t), 0)],
            ].map(([name, n]) => (
              <div key={name}>
                <b>{n}</b>
                {name}
              </div>
            ))}
          </div>
          {visited.map((t) => (
            <button className="row" key={t.id} onClick={() => open('trip', t.id)}>
              <MapPin />
              {t.title}
              <small>{days(t)} 天</small>
              <ChevronRight />
            </button>
          ))}
        </div>
      </>
    );
  }
  if (kind === 'plan' || kind === 'editTrip')
    return (
      <TripForm
        trip={kind === 'editTrip' ? trip : undefined}
        seed={id}
        future={extra === 'future' || !!id}
      />
    );
  if (!trip) return null;
  const entry = trip.entries.find((e) => e.id === extra);
  if (kind === 'entry') return <EntryForm trip={trip} entry={entry} />;
  if (kind === 'removeTrip')
    return (
      <>
        <Bar title="确认删除" />
        <Empty
          title={'删除「' + (entry?.location || trip.title) + '」？'}
          text={entry ? '这条足迹将从行程里移除。' : '这趟行程和其中的足迹将一起移除。'}
        >
          <Pill
            action={() => {
              const trips = entry
                ? user.trips.map((t) =>
                    t.id === id ? { ...t, entries: t.entries.filter((e) => e.id !== extra) } : t,
                  )
                : user.trips.filter((t) => t.id !== id);
              if (patch({ trips })) {
                close(entry ? 1 : 2);
                toast('已删除');
              }
            }}
          >
            确认删除
          </Pill>
        </Empty>
      </>
    );
  return (
    <>
      <Bar
        title={trip.title}
        action={
          <button className="icon" aria-label="编辑行程" onClick={() => open('editTrip', id)}>
            <Ellipsis />
          </button>
        }
      />
      <div className="pad">
        <TripCardDetails trip={trip} />
        <Pill action={() => open('entry', id)}>
          <Plus />
          记录足迹
        </Pill>
        {trip.entries.length === 0 && <Empty title="从第一站开始" text="拍张照片，记下你到过的地方。" />}
        {[...trip.entries]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((e) => (
            <article className="entry" key={e.id}>
              <h3>{e.location}</h3>
              <p>
                {e.date} · {e.km} 公里
              </p>
              <button className="photo-open" onClick={() => open('photo', e.photo, e.location)}>
                <img src={image(e.photo)} className={e.photo.slice(0, 8)} alt={e.location} />
              </button>
              <p>{e.text}</p>
              <div className="inline">
                <button onClick={() => open('entry', id, e.id)}>编辑足迹</button>
                <button onClick={() => open('removeTrip', id, e.id)}>删除足迹</button>
              </div>
            </article>
          ))}
        <button className="danger" onClick={() => open('removeTrip', id)}>
          删除行程
        </button>
      </div>
    </>
  );
}
function TripCardDetails({ trip }: { trip: Trip }) {
  return (
    <>
      <div className="scenery feature">
        <img src={image(trip.cover)} className={trip.cover.slice(0, 8)} alt="" />
        <h2>{trip.destination}</h2>
        <p>
          {trip.status} · {trip.privacy}
        </p>
      </div>
      <p className="facts">
        <CalendarDays />
        {trip.start}
        {trip.end ? ' 至 ' + trip.end : ''}
      </p>
      <p className="facts">
        <Route />
        {days(trip)} 天 · {mileage(trip)} 公里 · {trip.entries.length} 条足迹
      </p>
    </>
  );
}

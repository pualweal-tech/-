export const image = (key: string) =>
  key.startsWith('data:') ? key : './media/' + key + (key === 'intro0' ? '.png' : '.jpg');
export const brand = './media/logo.svg';
export const regions = ['非洲', '亚洲', '欧洲', '北美洲', '大洋洲', '南美洲'];
export const themes = ['自然', '探险', '文化', '美食', '野生动物', '城市', '海滩'];
export type Place = {
  name: string;
  cover: string;
  region: string;
  tags: string;
  summary: string;
  stops: string[];
};
function place(
  name: string,
  cover: string,
  region: number,
  tags: string,
  summary: string,
  stops: string,
): Place {
  return { name, cover, region: regions[region], tags, summary, stops: stops.split('、') };
}
export const places = [
  place(
    '日本',
    'main5',
    1,
    '自然 城市 美食 文化',
    '清晨沿着河口湖慢慢走，等云散开，富士山露出完整的轮廓。',
    '河口湖、大石公园、忍野八海、京都',
  ),
  place(
    '瑞士',
    'main6',
    2,
    '自然 探险 野生动物',
    '从山谷坐火车到雪线，一路穿过牧场和湖泊。',
    '因特拉肯、格林德瓦、采尔马特',
  ),
  place(
    '土耳其',
    'turkey',
    1,
    '文化 城市 美食',
    '在日出前登上山坡，看一只只热气球浮出峡谷。',
    '格雷梅、乌奇希萨、伊斯坦布尔',
  ),
  place(
    '马尔代夫',
    'island',
    1,
    '海滩 自然 野生动物',
    '沿着浅滩寻找海龟，在椰林下等一场日落。',
    '马累、马富施岛、阿里环礁',
  ),
  place('列支敦士登', 'alps', 2, '自然 文化', '沿山间小径散步，从高处眺望莱茵河谷。', '瓦杜兹、马尔本'),
  place(
    '尼泊尔',
    'nepal',
    1,
    '探险 文化 自然',
    '从山脚的旧城到喜马拉雅山麓，给徒步和休息各留一些时间。',
    '卢卡拉、加德满都、班迪普尔、博卡拉',
  ),
  place(
    '南非',
    'cape',
    0,
    '城市 海滩 野生动物',
    '顺着海岸公路前行，在山海之间寻找傍晚的灯火。',
    '开普敦、桌山、好望角',
  ),
  place(
    '埃及',
    'egypt',
    0,
    '文化 探险',
    '从古老的石砌建筑出发，沿尼罗河寻找古城。',
    '吉萨、开罗、卢克索',
  ),
  place(
    '美国',
    'newyork',
    3,
    '城市 文化 美食',
    '在纽约街头散步，穿过公园和旧街区，看看城市的日常。',
    '纽约、中央公园、布鲁克林',
  ),
  place(
    '澳大利亚',
    'ocean',
    4,
    '自然 海滩 野生动物',
    '从海滨栈道到辽阔的珊瑚礁，把一天留给海风。',
    '悉尼、凯恩斯、大堡礁',
  ),
  place(
    '智利',
    'andes',
    5,
    '自然 文化 探险',
    '去太平洋上的复活节岛，等夕阳落到石像身后。',
    '圣地亚哥、复活节岛、阿胡汤加里基',
  ),
  place(
    '中国',
    'datong',
    1,
    '文化 美食 城市 自然',
    '穿过大同古城与南京的梧桐大道，在熟悉的地方重新发现生活。',
    '大同、云冈石窟、浑源、南京',
  ),
  place(
    '新西兰',
    'tent',
    4,
    '探险 自然',
    '在湖边搭一顶帐篷，看晨光越过南阿尔卑斯山。',
    '皇后镇、瓦纳卡、库克山',
  ),
  place(
    '加拿大',
    'walk',
    3,
    '自然 野生动物',
    '在落基山脉的森林里，留意湖边的脚印。',
    '班夫、露易丝湖、贾斯珀',
  ),
  place(
    '秘鲁',
    'grass',
    5,
    '探险 文化',
    '从山城的巷子走到高原深处，沿途留心古老的石墙。',
    '库斯科、圣谷、马丘比丘',
  ),
];
export const travelers = [
  {
    name: '林小川',
    avatar: 'intro7',
    bio: '骑车去看更远的风景。',
    story: '欧洲骑行之旅',
    days: 101,
    cover: 'main7',
    country: '瑞士',
    note: '今天逆风骑了四十公里。傍晚扎营，朋友生起了火，抬头已经能看到星星。',
  },
  {
    name: '阿遥',
    avatar: 'intro9',
    bio: '带着相机，往阳光里走。',
    story: '撒哈拉探险',
    days: 63,
    cover: 'intro3',
    country: '埃及',
    note: '沙丘在落日里变成了一层层金色的波浪。风停的时候，四周安静得只听得到脚步。',
  },
  {
    name: '梨子',
    avatar: 'intro8',
    bio: '收藏雪山和山路。',
    story: '喜马拉雅山脚下',
    days: 12,
    cover: 'summit',
    country: '尼泊尔',
    note: '清晨从小屋出发。绕过最后一道山脊，雪峰突然出现在眼前。',
  },
  {
    name: '顾远',
    avatar: 'road',
    bio: '旅途中，喜欢慢半拍。',
    story: '古城慢游手记',
    days: 4,
    cover: 'town',
    country: '中国',
    note: '早起走进大同的街巷，门口的老店刚刚掀开蒸笼。',
  },
];
export const covers = [
  'main2',
  'main7',
  'datong',
  'road',
  'grass',
  'alps',
  'island',
  'town',
  'main5',
  'main6',
  'tent',
  'desert',
];
export type Entry = {
  id: string;
  location: string;
  date: string;
  text: string;
  photo: string;
  km: number;
};
export type Trip = {
  id: string;
  title: string;
  destination: string;
  start: string;
  end: string;
  cover: string;
  status: '旅行中' | '即将出发' | '已结束';
  privacy: string;
  entries: Entry[];
};
export type Folder = { id: string; title: string; items: string[] };
export type Profile = {
  name: string;
  avatar: string;
  bio: string;
  trips: Trip[];
  following: number[];
  folders: Folder[];
  liked: number[];
  comments: Record<number, string[]>;
  tracking: boolean;
  notifications: boolean;
  dismissed: boolean;
  inbox: string[];
  recent: string[];
};
export const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
export function today() {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
export function days(trip: Trip) {
  return Math.max(
    1,
    Math.round((Date.parse(trip.end || today()) - Date.parse(trip.start)) / 86400000) + 1,
  );
}
export const mileage = (t: Trip) => t.entries.reduce((sum, e) => sum + e.km, 0);
export function initial(name: string): Profile {
  return {
    name,
    avatar: 'main1',
    bio: '',
    following: [],
    folders: [],
    liked: [],
    comments: {},
    tracking: false,
    notifications: false,
    dismissed: false,
    inbox: [],
    recent: [],
    trips: [
      {
        id: 'nanjing',
        title: '南京',
        destination: '南京',
        start: '2026-11-01',
        end: '2026-11-02',
        cover: 'main2',
        status: '旅行中',
        privacy: '仅自己',
        entries: [
          {
            id: 'fall',
            location: '梧桐大道',
            date: '2026-11-01',
            text: '梧桐叶刚刚变黄。沿着光走了一段路，发现南京的秋天比想象中更温柔。',
            photo: 'main2',
            km: 0,
          },
        ],
      },
    ],
  };
}
export function findItem(key: string) {
  const story = travelers.find((t) => t.story === key);
  const destination = places.find((p) => p.name === key);
  return { cover: story?.cover || destination?.cover || 'main7', story, destination };
}

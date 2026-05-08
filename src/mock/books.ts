export interface Book {
  id: number;
  title: string;
  author: string;
  tag: string;
  status: "连载" | "完结";
  chapters: number;
  words: string;
  rating: number;
  hot?: string;
  desc?: string;
}

export const BOOKS: Book[] = [
  {
    id: 1,
    title: "万古神帝",
    author: "飞天鱼",
    tag: "玄幻",
    status: "连载",
    chapters: 2841,
    words: "680万",
    rating: 9.4,
    hot: "热度 99+",
    desc: "八百年前,太子张若尘被未婚妻圣女姬瑶花所杀,一代天骄就此陨落。八百年后,他以最卑微的身份重新出世……",
  },
  {
    id: 2,
    title: "诡秘之主",
    author: "爱潜水的乌贼",
    tag: "奇幻",
    status: "完结",
    chapters: 1394,
    words: "460万",
    rating: 9.7,
    hot: "神作",
    desc: "蒸汽与机械的浪潮中,谁能触及非凡?历史和黑暗的迷雾里,又是谁在呢喃低语?",
  },
  {
    id: 3,
    title: "深空彼岸",
    author: "辰东",
    tag: "科幻",
    status: "连载",
    chapters: 988,
    words: "310万",
    rating: 9.2,
    hot: "热度爆表",
  },
  {
    id: 4,
    title: "剑来",
    author: "烽火戏诸侯",
    tag: "仙侠",
    status: "连载",
    chapters: 1602,
    words: "920万",
    rating: 9.3,
    hot: "经典",
  },
  {
    id: 5,
    title: "重生之都市修仙",
    author: "十里剑神",
    tag: "都市",
    status: "完结",
    chapters: 2211,
    words: "580万",
    rating: 8.6,
    hot: "高订",
  },
  {
    id: 6,
    title: "大奉打更人",
    author: "卖报小郎君",
    tag: "悬疑",
    status: "完结",
    chapters: 1188,
    words: "540万",
    rating: 9.1,
    hot: "年度",
  },
  {
    id: 7,
    title: "夜的命名术",
    author: "会说话的肘子",
    tag: "都市",
    status: "连载",
    chapters: 1056,
    words: "360万",
    rating: 8.8,
  },
  {
    id: 8,
    title: "星门",
    author: "老鹰吃小鸡",
    tag: "科幻",
    status: "连载",
    chapters: 1820,
    words: "480万",
    rating: 8.9,
  },
  {
    id: 9,
    title: "宿命之环",
    author: "爱潜水的乌贼",
    tag: "奇幻",
    status: "连载",
    chapters: 640,
    words: "220万",
    rating: 9.0,
  },
  {
    id: 10,
    title: "光阴之外",
    author: "辰东",
    tag: "玄幻",
    status: "连载",
    chapters: 300,
    words: "110万",
    rating: 8.7,
  },
];

export const COVER_COLORS: ReadonlyArray<readonly [string, string]> = [
  ["#2a3a4a", "#526b82"],
  ["#4a2a2a", "#7a4a4a"],
  ["#1f2d3a", "#3a5a76"],
  ["#3a2a1a", "#6a5030"],
  ["#2a2a3a", "#4a4a6a"],
  ["#3a1a2a", "#6a3a4a"],
  ["#1a2a2a", "#3a5a5a"],
  ["#2a1f3a", "#4a3a6a"],
  ["#3a2a3a", "#6a4a6a"],
  ["#2a2a2a", "#4a4a4a"],
];

export function getBook(id: number | string): Book | undefined {
  const n = Number(id);
  return BOOKS.find((b) => b.id === n);
}

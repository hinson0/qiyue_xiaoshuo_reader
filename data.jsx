// 玄幻/网文风假数据
const BOOKS = [
  {
    id: 'b1',
    title: '九霄剑神录',
    author: '青衫客',
    cover: { hue: 215, dark: true, label: '九霄' },
    category: '玄幻',
    status: '连载中',
    words: '342万字',
    score: 9.2,
    intro: '少年林尘自废墟之中觉醒上古剑灵,踏上一条逆天改命的修真之路。九重天阙,万古剑意,一剑斩破苍穹,只为护那一袭红衣。',
    chapters: 1248,
    progress: 0.34,
    lastChapter: '第 423 章 剑出九霄',
    updated: '2 分钟前',
    tags: ['热血', '修真', '一剑破天'],
  },
  {
    id: 'b2',
    title: '万古神帝',
    author: '北冥有鱼',
    cover: { hue: 25, dark: false, label: '万古' },
    category: '玄幻',
    status: '连载中',
    words: '518万字',
    score: 9.5,
    intro: '万年之前,他是无敌神帝。万年之后,他于一具凡人之身重生,看遍亲族凋零、红颜白骨,他誓要再登神位。',
    chapters: 2104,
    progress: 0.62,
    lastChapter: '第 1305 章 神帝归来',
    updated: '12 分钟前',
    tags: ['重生', '热血', '王者归来'],
  },
  {
    id: 'b3',
    title: '诡秘之主',
    author: '爱潜水的乌贼',
    cover: { hue: 285, dark: true, label: '诡秘' },
    category: '奇幻',
    status: '已完结',
    words: '432万字',
    score: 9.8,
    intro: '蒸汽与机械的浪潮中,谁能触及非凡?历史和黑暗的迷雾里,又是谁在低语?克莱恩穿越成为愚者……',
    chapters: 1394,
    progress: 0.18,
    lastChapter: '第 248 章 占卜术',
    updated: '完本',
    tags: ['克苏鲁', '蒸汽朋克', '神级网文'],
  },
  {
    id: 'b4',
    title: '吞噬星空',
    author: '我吃西红柿',
    cover: { hue: 195, dark: true, label: '吞噬' },
    category: '科幻',
    status: '已完结',
    words: '386万字',
    score: 9.0,
    intro: '黑暗中沉眠的巨兽睁开眼,星空因之颤抖。罗峰自地球出发,征伐宇宙诸界。',
    chapters: 1614,
    progress: 0.08,
    lastChapter: '第 132 章 觉醒',
    updated: '完本',
    tags: ['星际', '进化', '热血'],
  },
  {
    id: 'b5',
    title: '雪中悍刀行',
    author: '烽火戏诸侯',
    cover: { hue: 0, dark: false, label: '雪中' },
    category: '武侠',
    status: '已完结',
    words: '450万字',
    score: 9.6,
    intro: '北椋世子徐凤年提刀走江湖,庙堂之高,江湖之远,皆有他的传奇。',
    chapters: 1100,
    progress: 0,
    lastChapter: null,
    updated: '完本',
    tags: ['武侠', '权谋', '文笔斐然'],
  },
  {
    id: 'b6',
    title: '剑来',
    author: '烽火戏诸侯',
    cover: { hue: 145, dark: false, label: '剑来' },
    category: '仙侠',
    status: '连载中',
    words: '1280万字',
    score: 9.3,
    intro: '我陈平安,平平安安。',
    chapters: 2640,
    progress: 0,
    lastChapter: null,
    updated: '昨天',
    tags: ['仙侠', '少年', '慢热'],
  },
  {
    id: 'b7',
    title: '凡人修仙传',
    author: '忘语',
    cover: { hue: 100, dark: true, label: '凡人' },
    category: '仙侠',
    status: '连载中',
    words: '660万字',
    score: 9.4,
    intro: '一个普通山村少年,偶得机缘步入修仙之路。这是一个凡人,凭着自己的努力,一步步走向修仙者的故事。',
    chapters: 2300,
    progress: 0,
    lastChapter: null,
    updated: '3 小时前',
    tags: ['凡人流', '稳健', '正统修仙'],
  },
  {
    id: 'b8',
    title: '夜的命名术',
    author: '会说话的肘子',
    cover: { hue: 250, dark: true, label: '夜术' },
    category: '都市',
    status: '连载中',
    words: '210万字',
    score: 8.9,
    intro: '群星陨落的命运里,有人逆流而上。',
    chapters: 980,
    progress: 0,
    lastChapter: null,
    updated: '昨天',
    tags: ['末世', '异能', '群像'],
  },
];

// 章节阅读内容样本
const SAMPLE_CHAPTER = {
  bookTitle: '九霄剑神录',
  title: '第 423 章 剑出九霄',
  paragraphs: [
    '林尘睁开眼,九霄之上风雷激荡,万丈剑光自他眉心冲天而起,撕裂了那压顶的乌云。',
    '"原来如此……"他轻声呢喃,指尖翻转,一柄无形的青锋已凝于掌中。十年蛰伏，今朝出鞘,只为这一剑。',
    '远处山巅之上,白衣女子负手而立,长发被罡风掀起,目光却始终未曾从他身上移开。她唇瓣微动,似在低语,又似在守候一个早已许下的承诺。',
    '"若有一日你能踏上九霄,记得回来寻我。"',
    '林尘抬手,掌中青锋化作流光,直指九重天阙。剑意所及,苍穹为之一颤,云层如潮水般退散,露出那高悬于天外的血色天宫。',
    '一剑既出，便是万古不归。',
    '他足尖一点,身形拔地而起,剑光如龙,贯穿了那座沉睡了千年的禁地。剑鸣声响彻三千里,惊醒了沉睡的远古,也唤醒了那些隐藏在岁月深处的眼眸。',
    '"这一剑,我等了一千年。"',
    '白衣女子终于露出一抹笑意,身形随之化作一道虹光,紧追而上。剑光与虹光交织在一起,如同两条命运的丝线,缠绕、纠结,最终汇成一股贯穿天地的力量。',
    '九霄之上,万古之下,唯此一剑。',
  ],
  pageInfo: '第 12 页 / 共 28 页',
  chapterIndex: 423,
  totalChapters: 1248,
};

// 推荐书单
const BOOK_LISTS = [
  { id: 'l1', title: '神级网文 · 殿堂级佳作', count: 12, books: ['b3', 'b2', 'b6'] },
  { id: 'l2', title: '熬夜也要看完的爽文', count: 28, books: ['b1', 'b2', 'b4'] },
  { id: 'l3', title: '考据党推荐:文笔斐然', count: 16, books: ['b5', 'b6', 'b3'] },
];

// 搜索历史和热搜
const SEARCH_HISTORY = ['九霄剑神', '万古', '凡人修仙', '烽火戏诸侯'];
const HOT_SEARCH = [
  { rank: 1, q: '诡秘之主', tag: 'HOT' },
  { rank: 2, q: '剑来', tag: '新' },
  { rank: 3, q: '烽火戏诸侯', tag: '' },
  { rank: 4, q: '万古神帝', tag: 'HOT' },
  { rank: 5, q: '吞噬星空 完本', tag: '' },
  { rank: 6, q: '凡人修仙传', tag: '' },
  { rank: 7, q: '夜的命名术', tag: '新' },
  { rank: 8, q: '九霄剑神录', tag: '' },
];

const CATEGORIES = ['玄幻', '修真', '都市', '武侠', '科幻', '历史', '游戏', '言情'];

// 生成章节标题
function genChapterList(book) {
  const samples = [
    '初入江湖', '剑出九霄', '风云再起', '故人归', '血染长安', '天机变',
    '凡人之心', '万古之尘', '神帝降临', '红衣未老', '剑指苍穹', '与子同袍',
    '北境烽烟', '青锋问世', '九重天阙', '雪夜归人', '杀机四伏', '春风十里',
  ];
  const total = Math.min(60, book.chapters);
  const arr = [];
  for (let i = 1; i <= total; i++) {
    arr.push({
      idx: i,
      title: `第 ${i} 章 ${samples[i % samples.length]}`,
      free: i <= 30,
    });
  }
  return arr;
}

Object.assign(window, {
  BOOKS, SAMPLE_CHAPTER, BOOK_LISTS, SEARCH_HISTORY, HOT_SEARCH, CATEGORIES, genChapterList,
});

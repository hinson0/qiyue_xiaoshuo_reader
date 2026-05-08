# 小说阅读器 · 高保真原型 → Vue 3 移植参考

一个完整的中文小说阅读 App 高保真**视觉原型**。当前实现使用 React + Babel Standalone(零构建,纯静态 HTML 直接打开运行),用作 **Vue 3 项目的设计参考与视觉规范源**。

---

## 怎么用这个原型

打开 `reader.html` 看效果,作为你 Vue 3 项目的 UI 设计基线:

```bash
open reader.html              # macOS
start reader.html             # Windows

# 或起本地服务
python3 -m http.server 8000
# 访问 http://localhost:8000/reader.html
```

**不要**直接迁移 React 代码到 Vue。原型的价值在于:
1. **视觉规范** — 颜色、间距、字号、圆角、字体
2. **页面布局** — 每个屏幕长什么样、各状态如何切换
3. **交互反馈** — 按钮态、加载态、空状态
4. **mock 数据结构** — 直接当成接口设计的输入

---

## 推荐的 Vue 3 落地路径

### 1. 技术栈建议

```
Vue 3 + <script setup> + TypeScript
Vite (构建)
Pinia (状态: 阅读历史 / 用户 / 主题)
Vue Router (路由)
UnoCSS 或原子化 CSS / 或 SCSS Module
```

不建议用 Element Plus / Ant Design Vue 等通用组件库 —— **原型的视觉风格是定制化的**(网文 App 风格),通用组件库会破坏调性。建议自己封装少量原子组件即可。

### 2. 文件 → 组件的对应关系

| 原型文件 | Vue 3 项目对应 |
|---|---|
| `primitives.jsx` 中的 `THEMES` | `src/styles/theme.ts` (导出三套主题 token) |
| `primitives.jsx` 中的 `Icon` | `src/components/Icon.vue` (用 unplugin-icons 或 SVG sprite) |
| `primitives.jsx` 中的 `BookCover` | `src/components/BookCover.vue` |
| `primitives.jsx` 中的按钮 | `src/components/PrimaryBtn.vue` / `GhostBtn.vue` |
| `screens.jsx` 中的 `HomeScreen` | `src/views/Home.vue` |
| `screens.jsx` 中的 `SearchScreen` | `src/views/Search.vue` |
| `screens.jsx` 中的 `DetailScreen` | `src/views/BookDetail.vue` |
| `screens.jsx` 中的 `ReaderScreen` | `src/views/Reader.vue` |
| `screens.jsx` 中的 `ReaderTOC` | `src/components/reader/ReaderTOC.vue` |
| `screens.jsx` 中的 `UserPanel` | `src/views/User.vue` |
| `auth-screens.jsx` | `src/views/Login.vue` / `Register.vue` |
| `data.jsx` | `src/mock/books.ts` 或直接接 API |

### 3. 路由建议

```ts
const routes = [
  { path: '/',           component: Home },
  { path: '/search',     component: Search },
  { path: '/book/:id',   component: BookDetail },
  { path: '/reader/:id', component: Reader, meta: { hideTabBar: true } },
  { path: '/user',       component: User },
  { path: '/login',      component: Login },
  { path: '/register',   component: Register },
]
```

### 4. 状态管理(Pinia)

至少需要这几个 store:

- `useThemeStore` — 主题色 (tomato / qq / wechat)、阅读模式 (paper / dark / eye)、字号、行距
- `useUserStore` — 登录态、用户信息、token
- `useReadingStore` — **历史记录**(每本书最后阅读位置,这是核心)、书架
- `useReaderStore` — 当前章节、当前页、阅读偏好

---

## 已实现的页面(参考用)

每个页面在原型中以**三端外框 (iOS + Android + Web)** + **单 iOS 全状态画板** 两种形式展示。

- ① **首页** — 搜索栏、最近阅读卡片、热门推荐、分类入口、底部 tab
- ② **搜索** — 空态(历史 + 热搜)、输入态(联想)
- ③ **书籍详情** — 封面、简介、目录入口、相关推荐、加书架/下载/开始阅读;**已加入 + 已下载**双态
- ④ **阅读器** — 三种背景模式、设置面板、章节目录侧滑
- ⑤ **登录 / 注册** — 手机号 + 验证码、微信 / QQ
- ⑥ **用户中心** — 头像、我的书架(九宫格)、阅读时长、设置

---

## 设计 Token(直接抄进 Vue 项目)

### 主题色

打开 `primitives.jsx` 找到 `THEMES`,把三套配色直接搬到你的 `theme.ts`:

- `tomato` — 番茄阅读橙红 (默认)
- `qq` — QQ阅读蓝
- `wechat` — 微信读书绿

### 字体

```css
/* 正文 / 书名 / 章节名 */
font-family: "Songti SC", "Source Han Serif", "STSong", serif;

/* UI / 按钮 / 标签 */
font-family: "PingFang SC", -apple-system, system-ui, sans-serif;
```

### 关键尺寸

- iPhone 设计宽度: 360px (iOS frame 内)
- 阅读页正文字号: 17px / line-height 1.95 / letter-spacing 0.5
- 主按钮高度: 44px
- 卡片圆角: 6px / 按钮圆角: 22px(胶囊)

---

## 已知限制

这是**视觉原型**,不要期望它有以下功能:
- 真实数据持久化、API、路由
- 翻页动画、阅读进度同步
- 响应式适配(为移动端 360 宽度设计)

这些都需要你在 Vue 项目里自己实现。原型只负责"长什么样"。

---

## License

仅供学习与原型设计参考。各页面布局取材自番茄小说、QQ阅读、微信读书等主流 App 的常见模式,不含任何专有资源。

# Claude 协作说明

本项目是一个**中文小说阅读 App 的高保真静态原型**,作为 **Vue 3 实际项目的设计参考**。请严格区分两件事:

- **原型** (本仓库) — React + Babel Standalone,纯静态,只为视觉展示
- **真实项目** (用户在 Vue 3 中开发) — 不在本仓库,但本原型是它的视觉规范来源

---

## 项目本质 (关于原型本身)

- **零构建**: JSX 通过 `<script type="text/babel">` 由浏览器内的 Babel Standalone 编译,**不要引入 webpack / vite / npm**。
- **纯静态**: 没有后端、没有路由、没有真实持久化。所有数据都是 mock 的。
- **单页**: `reader.html` 是唯一入口,所有页面以 `design-canvas` 画板形式同屏展示。

---

## 改原型时的硬性规则

### 文件职责

| 文件 | 装什么 | 不要装什么 |
|---|---|---|
| `primitives.jsx` | `Icon` / `BookCover` / `PrimaryBtn` / `GhostBtn` / `THEMES` token | 业务屏幕、mock 数据 |
| `data.jsx` | `BOOKS` / `CHAPTERS` 等 mock 数据 | 任何 React 组件 |
| `screens.jsx` | 业务屏幕 (Home / Search / Detail / Reader / TOC / UserPanel) | 登录注册 |
| `auth-screens.jsx` | `LoginScreen` / `RegisterScreen` | 其他业务页面 |
| `reader.html` | 画板编排、tweaks 面板挂载、整体装配 | 复杂业务逻辑 |

### 跨文件作用域

每个 `<script type="text/babel">` 是独立闭包。**组件必须在文件末尾通过 `Object.assign(window, { ... })` 挂全局**:

```jsx
Object.assign(window, { HomeScreen, SearchScreen, DetailScreen });
```

### 不要用 `const styles = { ... }`

多文件共用 `window`,`styles` 一定撞车。**要么用具名变量** (`detailStyles`),**要么内联 `style={{...}}`**。本项目全部内联。

### 主题永远从 `THEMES[theme]` 取

`const t = THEMES[theme]`,不要硬编码颜色值。

### 中文文案 + 宋体

- 正文 / 书名 / 章节名: `font-family: '"Songti SC", "Source Han Serif", serif'`
- UI / 按钮 / 标签: `font-family: '"PingFang SC", system-ui'`
- **不要混用**

### 封面用 `<BookCover>`

宽度 < 130 自动显示书名首字,>= 130 显示完整书名。**不要重写显示逻辑**。

---

## 用户的设计偏好(必须遵守)

- **轻量优先**: 反对功能堆砌。**书签功能已被明确删除**——历史记录已经够用,不要重新引入。
- **首字大封面**: 中小封面一律用首字。
- **三端展示**: 每个核心页面 iOS / Android / 网页三端 + 单 iOS 状态画板。
- **状态对比画板**: 同功能多状态拆独立画板对照。
- **不要 emoji**(除非品牌指定)。
- **不要 data slop**: 不要堆砌图标 + 文字 + 数字。
- **真 App 调性的文案**: "九霄剑神录"、"林尘"、"第 423 章 剑出九霄",而不是 "Book Title" / "Chapter 1"。

---

## 协助 Vue 3 落地时的角色

如果用户从原型切换到讨论 Vue 3 实现:

- **不要让用户照抄 React 代码**。原型是视觉参考,不是代码资产。
- **优先建议**: Vue 3 + `<script setup>` + TypeScript + Vite + Pinia + Vue Router。
- **不要推荐通用组件库** (Element Plus / Ant Design Vue / Vant) ——原型是定制风格,通用库会破坏调性。建议自己封装薄薄一层原子组件。
- **设计 token 直接搬**: `THEMES` 三套颜色搬到 `theme.ts`,字体规则搬到全局 CSS。
- **路由结构提示**: `/`, `/search`, `/book/:id`, `/reader/:id`, `/user`, `/login`, `/register`。阅读页需要 `meta.hideTabBar`。
- **Pinia store 建议**: `useThemeStore` / `useUserStore` / `useReadingStore`(历史记录是核心)/ `useReaderStore`。
- **一图胜千言**: 用户问"X 页面怎么实现",优先让他看 `reader.html` 对应画板,不要凭空造方案。

---

## 不要做的事

- ❌ 不要把原型仓库"现代化"成 Vite/Webpack 工程。它是参考,保持轻量。
- ❌ 不要在原型里加 Tailwind / styled-components。
- ❌ 不要在 `data.jsx` 写组件,也不要在 `screens.jsx` 写 mock 数据。
- ❌ 不要创建多余文件"组织代码"。当前粒度合理。
- ❌ **不要重新引入书签功能**,即使看起来很合理。
- ❌ 不要把 React Hook 模式硬塞给 Vue 用户(`useState` ≠ `ref`,生命周期不同,组合方式不同)。

---

## 提问优先

需求模糊时**先问清楚**:

- 入口在哪? (详情页 / 阅读页 / 用户中心)
- 要哪些状态? (空 / 输入中 / 已发表)
- 走主流哪个 App 的范式? (起点 / 番茄 / 微信读书)
- 是改原型还是要 Vue 3 实现指导?

问得多 = 选得准。

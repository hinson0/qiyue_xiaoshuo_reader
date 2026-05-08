# xiaoshuo · 男频小说 App

## 项目概览
Vue 3 + TypeScript + Vite 的男频小说 H5 App,10 个核心屏:
登录、注册、书城、分类/排行、详情、阅读、阅读设置浮层、目录、书架、搜索。

## 设计稿位置
所有视觉设计在 `design/` 目录,用 React/JSX 写成的交互式稿(不参与构建,仅作参考)。
在本地双击 `design/Mojuan.html` 可以直接在浏览器看到完整设计。

**开发任何页面前,必须先读:**
1. `design/screens/tokens.jsx` — 颜色、字号、字族、间距的 single source of truth
2. `design/screens/primitives.jsx` — BookCover 等基础件的画法
3. 对应页面的 JSX 文件,例如做书城就读 `design/screens/bookstore.jsx`

设计方向是「方向 A · 克制」:白底、极细分隔线、墨金 #a37a3b 作为唯一强调色、
思源宋体标题 + 苹方正文、底 Tab 导航。设计稿按 375×812 画的。

## 技术栈
- Vue 3 `<script setup>` + TypeScript
- Vite / Vue Router 4 / Pinia
- 样式用 CSS 变量,token 从 `design/screens/tokens.jsx` 迁成 `src/styles/tokens.css`
- 移动端 H5 优先

## 建议目录结构
```
src/
├─ main.ts
├─ App.vue
├─ router/index.ts        # 路由 + 登录守卫
├─ stores/                # user / shelf / reader / progress
├─ api/                   # axios 实例 + 各模块接口
├─ styles/
│  ├─ tokens.css          # 从 design/screens/tokens.jsx 迁来
│  └─ base.css
├─ components/            # BookCover / BookCard / TabBar / NavBar ...
├─ views/
│  ├─ auth/               # Login.vue / Register.vue
│  ├─ store/              # Bookstore.vue / Category.vue / Search.vue
│  ├─ book/               # Detail.vue / Toc.vue
│  ├─ reader/             # Reader.vue / ReaderPanel.vue / usePager.ts
│  └─ me/                 # Bookshelf.vue
└─ layouts/
   └─ TabLayout.vue       # 带底 Tab 的外壳
```

## 代码约定
- 组件名 PascalCase,文件名与组件同名
- 页面放 `src/views/`,可复用组件放 `src/components/`
- API 统一走 `src/api/`,Pinia store 放 `src/stores/`
- 阅读页状态复杂,翻页逻辑抽到 `src/views/reader/usePager.ts`

## 开发原则
- 像素级对齐设计稿 token(颜色/间距/字号)
- 不随便引入 UI 库组件替代设计稿视觉,除非明确说可以
- 拿不准的视觉细节,打开 `design/Mojuan.html` 对照

## 阅读页关键实现点
1. 分页:用隐藏 div 测量容器尺寸,按每页高度切分章节纯文本
2. 翻页动画:三层 div(上/中/下)+ transform + touch 手势
3. 三种翻页模式(覆盖/仿真/滚动)抽成 `usePager(mode)` composable
4. 点击分区:屏幕三等分 → 左翻/中浮层/右翻
5. 进度持久化:翻页写 Pinia + debounce 上报

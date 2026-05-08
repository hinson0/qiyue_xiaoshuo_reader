# 墨卷 H5 · 分阶段实施计划

## Context

xiaoshuo 是 Vue 3 + TypeScript + Vite 的男频小说 H5 App。设计稿（React/JSX）已在 `design/screens/` 完成，方向为「A · 克制」（白底、墨金 #a37a3b、思源宋体标题 + 苹方正文）。

仓库已经有约 60% 骨架：tokens.css、TabLayout、BookCover、4 个 Pinia store、Reader.vue + usePager.ts 都已存在，但有几处偏差与缺漏需要先校准，再按 7 步推进。本计划把用户的 7 步分解为可独立验收的小关卡，每关跑通后等用户确认再进下一关。

**关键决策（已与用户确认）：**
- 底部 Tab **4 个**：书城 / 分类 / 书架 / 我的（对齐 `design/screens/primitives.jsx` 的 `TabBarA`）。
- 后端策略 **纯 mock**：`src/api/` 只搭 axios 实例 + 拦截器骨架；所有页面用 `src/mock/` 注入静态数据；登录走伪登录（直接写 token）。
- 目录名修正：`src/layout/` → `src/layouts/`（对齐 router 与 CLAUDE.md）。

---

## 阶段 0 · 修地基（不在用户 7 步内，但必须先做）

不做这步，后续 router 启动会 404，token 也对不齐。

- **改目录名**：`mv src/layout src/layouts`（router 已经引 `@/layouts/TabLayout.vue`，目录 rename 后即对齐）。
- **删 Vite 残留**：`src/style.css`、`src/components/HelloWorld.vue`、`src/assets/{vue,vite}.svg` —— `main.ts` 不再 import 它们。
- **校准 tokens.css 对齐 design/screens/tokens.jsx 方向 A**（关键差异）：
  | token | 当前 | 应为 |
  |---|---|---|
  | `--mj-surface` | `#fafaf8` | `#ffffff`（设计稿 surface 与 bg 同） |
  | `--mj-surface-2` | `#f5f3ee` | `#f6f5f2` |
  | `--mj-text-2` | `rgba(26,22,18,0.62)` | `rgba(26,22,18,0.58)` |
  | `--mj-text-3` | `rgba(26,22,18,0.42)` | `rgba(26,22,18,0.36)` |
  | `--mj-line` | `rgba(0,0,0,0.08)` | `rgba(30,24,18,0.08)`（墨色非纯黑） |
  | `--mj-line-strong` | 缺 | `rgba(30,24,18,0.14)` 新增 |
  | `--mj-accent-soft` | `#c9a875`（纯色） | `rgba(163,122,59,0.10)` |
  | `--mj-tag-bg` / `--mj-tag-text` | 缺 | `#f1ede5` / `#6a4e1f` 新增 |
- **base.css 补齐**：标题元素引用 `var(--font-serif)`；保留现有 reset。

**验收**：`npm run dev` 启动不报错；浏览器访问 `/` 跳到 `/store` 看到（暂时空的）TabLayout；DevTools 看 `:root` CSS 变量与 design tokens 一一对齐。

---

## 阶段 1 · TabLayout + 4 个 Tab 空页 + 路由跑通

对应用户第 2 步。

**修改 / 新建**：
- `src/router/index.ts`：补 `me` 子路由（指向 `@/views/me/Me.vue`）；保持现有 store/category/shelf；登录守卫保持。
- `src/layouts/TabLayout.vue`：
  - 把 `tabs` 数组从 3 项扩到 4 项（增 `me`）。
  - 把 emoji icon 替换为 inline SVG，对照 `design/screens/primitives.jsx:101-127` 的 `TabIcon`（4 个图标：book / grid / shelf / me）。
  - active 态颜色用 `var(--mj-accent)`，未激活用 `var(--mj-text-3)`，字号 10px。
- 新建 5 个空 `.vue` 文件（仅 `<template>{{ 页名 }}</template>` 占位即可）：
  - `src/views/store/Bookstore.vue`
  - `src/views/store/Category.vue`
  - `src/views/store/Search.vue`
  - `src/views/me/Bookshelf.vue`（router 已经引）
  - `src/views/me/Me.vue`（新增 Tab）
  - `src/views/auth/Login.vue` / `Register.vue`（router 引但不存在）
  - `src/views/book/Detail.vue` / `Toc.vue`

> Reader.vue 已存在，不动。

**验收**：4 个 Tab 都能点切换、active 态有墨金高亮；refresh 任意 Tab URL 不掉；无控制台错误。

---

## 阶段 2 · BookCover 复核

对应用户第 3 步。

`src/components/BookCover.vue` 已实现，但需对照 `design/screens/primitives.jsx:4-49` 的 `BookCover` 函数复核以下点：
- `linear-gradient(155deg, c1, c2)` 主背景。
- `repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 8px)` 斜纹。
- 左侧脊高光：宽 `max(2, w*0.04)`、`linear-gradient(90deg, rgba(0,0,0,0.28), 0)`。
- 大首字字号 `min(w,h) * 0.46`，宋体，`text-shadow: 0 1px 2px rgba(0,0,0,0.25)`。
- 底部 mini 标题 4px padding，宋体，省略号溢出。
- 调色板用 design 里的 10 色 `COVER_COLORS`，按 `(book.id - 1) % 10` 索引。

**新增**：把 `COVER_COLORS` 与几本 sample BOOKS 数据迁到 `src/mock/books.ts`（来自 `design/screens/tokens.jsx:43-71`），后续阶段共用。

**验收**：BookCover 在书城页 / 详情页 / 书架页三处不同尺寸（72×96 / 100×140 / 96×128）下都正确渲染；首字、脊高光、斜纹、mini 标题都和设计稿一致。

---

## 阶段 3 · 静态版书城首页

对应用户第 4 步。对照 `design/screens/bookstore.jsx`。

`src/views/store/Bookstore.vue` 实现以下区块（顺序自上而下）：
1. **顶部 TopBar**：左 logo「墨卷」（宋体）+ 右搜索图标（点击 `router.push('/search')`）。
2. **次级分类 tab**：横向滚动 chip 行（玄幻 / 仙侠 / 都市 / 科幻 / 悬疑…），仅切 active 视觉。
3. **Hero Banner**：1 张大卡（用 BOOKS[0]），墨色渐变 + 书名 + 一句话简介 + 「立即阅读」按钮。
4. **快速入口 4 按钮**：限免 / 排行 / 新书 / 完本（圆角小卡）。
5. **热力榜**（SectionHeader + 3 项）：序号 1/2/3 用 `--mj-rank-*` 颜色。
6. **编辑精选**（SectionHeader + 横滚 BookCover 卡片）。
7. **猜你在追**（SectionHeader + 2 项竖列表）。

> 全部用 `src/mock/books.ts` 静态数据，不调 axios。
> 复用阶段 2 的 BookCover 组件 + 阶段 0 的 SectionHeader（如未抽出，本阶段顺手抽 `src/components/SectionHeader.vue`，对照 `primitives.jsx:153-181` 的 A 方向）。

**验收**：滚动顺畅；点 BookCover 跳 `/book/:id`（详情页此刻是空壳，能跳即可）；点搜索图标跳 `/search`；区块视觉与 design/screens/bookstore.jsx 一致。

---

## 阶段 4 · 登录 / 注册 + user store + axios 拦截器

对应用户第 5 步。对照 `design/screens/auth.jsx` 的 A 方向。

**新建 src/api/**：
- `src/api/index.ts`：`axios.create({ baseURL: import.meta.env.VITE_API_BASE ?? '/api', timeout: 10000 })`。
  - 请求拦截：从 `useUserStore().token` 注入 `Authorization`。
  - 响应拦截：401 → 清 token + `router.push('/login')`；其他错误 toast（先 `console.error` 占位）。
- `src/api/auth.ts`：导出 `login(phone, code)` / `register(phone, code, nickname)`。**mock 实现**：返回 `Promise.resolve({ token: 'mock-' + Date.now(), profile: {...} })`，不打真请求。

**补 user store** (`src/stores/user.ts`)：
- 加 `setProfile(p)` action。
- 加 `login()` async：调 `auth.login` → `setToken` + `setProfile` → 跳 `redirect ?? '/store'`。

**Login.vue / Register.vue**：
- 顶部 logo + 副标题。
- 手机号 + 验证码字段（input + 「获取验证码」按钮，60s 倒计时仅前端）。
- 主 CTA 墨金按钮。
- 切换链接（登录↔注册）。
- 提交走 `userStore.login(...)`。

**验收**：未登录访问 `/shelf` 被守卫弹回 `/login`；输入任意手机号 + 验证码（前端不校验真实性）能登录成功并 redirect 回原页；DevTools 看 store.token 写入 localStorage（如未持久化，本阶段顺手用 `@vueuse/core` 的 `useStorage` 包一下）；axios 请求 header 携带 token。

---

## 阶段 5 · 详情 → 目录 → 阅读器

对应用户第 6 步，最复杂的一步。Reader 已经做过大半，本阶段重点是接入数据流 + 补 ReaderPanel。

### 5a. 详情 `src/views/book/Detail.vue`（对照 `design/screens/detail.jsx`）
区块：返回箭头顶栏 → 大封面 + 元数据（书名/作者/标签/字数/连载状态/评分） → 「加入书架」+「立即阅读」双按钮 → 简介（折叠展开） → 最新章节卡（点跳目录） → 书评 2 条。
按钮逻辑：
- 加入书架 → `useShelfStore().add(book)`，已加架则文案变「在书架」。
- 立即阅读 → 跳 `/book/:id/read/:chapterId`，用 `useProgressStore().get(id)?.chapterId ?? firstChapter`。

### 5b. 目录 `src/views/book/Toc.vue`（对照 `design/screens/toc.jsx`）
- 顶栏：返回 + 章节计数。
- 分卷分组列表：每章一行，已读章节文字置灰，当前在读章节加墨金圆点 marker。
- 点章节 → 跳 reader。

### 5c. 阅读器接入
Reader.vue 已实现核心翻页（usePager 二分查找 + 三等分点击 + 浮层开关位），仅需：
- 把硬编码的占位文本换成 `src/mock/chapters.ts` 里的 mock 章节文本（每书 3-5 章，每章 3000-8000 字）。
- 上下章切换接 mock 章节列表。
- 翻页 / 切章时调 `useProgressStore().setPage(...)` 持久化。

> 翻页模式：当前 usePager 是「按页切片 + transform 过渡」的覆盖式翻页。设计稿只展示线性翻页，**本阶段不引入仿真/滚动模式**（用户第 7 步会单独建浮层，到时如果设计真要 3 种再说）。

**验收**：从书城点书 → 详情 →「立即阅读」直达阅读器；阅读中点屏幕中间出浮层（下一阶段才填功能）、左/右翻页流畅；刷新页面进度保留；从目录跳任意章正确定位。

---

## 阶段 6 · 书架 / 搜索 / 阅读设置浮层

对应用户第 7 步。

### 6a. 书架 `src/views/me/Bookshelf.vue`（对照 `design/screens/bookshelf.jsx`）
- 顶部 TopBar：「书架」+ 右管理按钮（编辑模式切换）。
- 续读大卡：取 `progressStore` 最近一次更新的书。
- Tab 切换：最近 / 收藏 / 下载 / 历史（前两 Tab 走 `shelfStore.sorted`，下载/历史先空态）。
- 3 列网格：BookCover + 书名 + 进度百分比。
- 编辑模式：长按或点管理后显示删除/置顶按钮（调 `shelf.remove` / `togglePin`）。

### 6b. 搜索 `src/views/store/Search.vue`（对照 `design/screens/search.jsx`）
- 顶部搜索框（autofocus）+ 取消按钮。
- 输入态：从 mock BOOKS 做 `title`/`author` 模糊匹配，前 8 条建议。
- 空态：热搜 Tag（10 个 mock 书名）+ 搜索历史（用 `useStorage` 存 localStorage，限 20 条）。
- 点结果跳详情。

### 6c. 阅读设置浮层 `src/views/reader/ReaderPanel.vue`（对照 `design/screens/reader.jsx:57-124`）
- 浮层从底部弹出，半透蒙层。
- 进度滑块（上一章 ← Slider → 下一章）。
- 5 色背景主题：白 / 米 / 青 / 灰 / 夜（写到 `readerStore.theme`，Reader.vue 根据 theme 切 CSS 变量）。
- 字号 A- / 当前值 / A+（写到 `readerStore.fontSize`）。
- 底部 4 按钮：目录（跳 toc）、亮度（先占位）、夜间（toggle dark theme）、设置（展开更多）。

**验收**：
- 书架：加架/删/置顶都生效；续读大卡正确指向最后阅读的书。
- 搜索：输入有联想；历史持久化；点击结果正确跳转。
- 阅读浮层：调字号、换主题立即生效；滑块拖动可换章；夜间模式切深色。

---

## 关键文件路径汇总

**已存在需修改：**
- `src/router/index.ts` — 加 `me` 路由
- `src/styles/tokens.css` — 校准 7 处色值
- `src/styles/base.css` — 补 serif 字体规则
- `src/layouts/TabLayout.vue`（rename 后）— 4 Tab + SVG icon
- `src/components/BookCover.vue` — 复核
- `src/stores/user.ts` — 加 `setProfile` + `login`
- `src/views/reader/Reader.vue` — 接入 mock 章节 + ReaderPanel

**需新建：**
- `src/mock/books.ts`、`src/mock/chapters.ts`
- `src/api/index.ts`、`src/api/auth.ts`、`src/api/book.ts`（按需）
- `src/components/SectionHeader.vue`、（可能）`src/components/Tag.vue`
- `src/views/auth/Login.vue`、`src/views/auth/Register.vue`
- `src/views/store/Bookstore.vue`、`src/views/store/Category.vue`、`src/views/store/Search.vue`
- `src/views/book/Detail.vue`、`src/views/book/Toc.vue`
- `src/views/me/Me.vue`
- `src/views/reader/ReaderPanel.vue`

**需删除：**
- `src/style.css`、`src/components/HelloWorld.vue`、`src/assets/vue.svg`、`src/assets/vite.svg`
- 原 `src/layout/` 目录（rename 到 `layouts/` 后空了）

---

## 复用清单（避免重复造轮子）

- `useShelfStore.add/remove/togglePin/touch` — 已实现含 localStorage，详情/书架直接用。
- `useProgressStore.update/setPage/get` — 已实现含 debounce 500ms，阅读器/书架/详情直接用。
- `useReaderStore.fontSize/lineHeight/theme/pager` — 已实现含 watch 持久化，ReaderPanel 直接 v-model。
- `usePager(refs, options)` — 已实现完整二分查找分页，Reader.vue 已经在用，不重写。
- `BookCover.vue` — 已实现，复用所有需要书封的位置。

---

## 端到端验证

每阶段验收完后，最终全链路跑：
1. `npm run dev` 启动，无报错。
2. 未登录访问 `/store` 能浏览书城；点书跳详情；详情点「立即阅读」被守卫弹回 `/login`。
3. 登录后回到阅读器，翻页流畅，调字号/换主题生效。
4. 加书架 → 切书架 Tab 看到新书 → 点续读卡回到上次进度。
5. 搜索框输入「神帝」→ 看到《万古神帝》→ 点击跳详情。
6. 刷新整个页面，token / 进度 / 书架数据全部保留。
7. 4 个 Tab 视觉与 `design/Mojuan.html` 对照基本一致（颜色、字体、间距用 DevTools 抽样核对）。

---

## 节奏

按用户要求「每步做完等我确认」：
- 阶段 0 + 1 一起做（地基修复 + Tab 跑通），停下等确认。
- 阶段 2 单独做（BookCover 复核 + mock 数据迁入），停下等确认。
- 阶段 3 单独做（书城首页），停下等确认。
- 阶段 4 单独做（登录/注册/拦截器），停下等确认。
- 阶段 5 拆 5a/5b/5c 三次提交确认（详情、目录、阅读器接入分开走），最复杂。
- 阶段 6 拆 6a/6b/6c 三次确认（书架、搜索、设置浮层）。

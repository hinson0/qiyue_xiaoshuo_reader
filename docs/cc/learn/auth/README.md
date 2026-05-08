# 学习区 · auth

> 这里是 Vue 3 学习专用的隔离目录,**不进入 `src/`,不被 Vite 构建**。
> 另一个 Claude Code 会话正在 `src/` 里写正式代码,本目录的存在是为了不撞车。

## 目录内容

- `Login.vue` —— 登录页教学骨架,带 5 个 TODO 占位等你填
- `README.md` —— 你正在看的这份说明

## 使用方式

### 1. 跟着 TODO 写

打开 `Login.vue`,从 `TODO 1` 顺着写到 `TODO 5`。Claude 会在对话里逐步引导,
每个 TODO 都遵循「先问 → 你写 → Claude 点评」的节奏,不一口气把答案给你。

### 2. 视觉对照

写的过程中如果想看「最终长啥样」,打开:

- `design/screens/auth.jsx` 里的 `LoginA` 函数(代码)
- `design/Mojuan.html` 在浏览器打开(交互效果,需要本地 HTTP server)

### 3. 怎么验证写对了?

教学阶段最简单的验证是 **TypeScript 不报错 + 视觉对得上设计稿**。
等你写完所有 TODO,Claude 会在对话里帮你逐行 review。

## 等成熟了怎么挪到 src/?

写完且自我感觉良好之后,流程大致是:

1. 等另一个 CC 在 `src/views/auth/` 留出位置(或确认没冲突)
2. 把 `Login.vue` 复制到 `src/views/auth/Login.vue`
3. 取消文件顶部 `useRouter` 和 `useUserStore` 两行注释
4. 把 TODO 3 里的两条 `console.log` 换成真的 `userStore.setToken(...)` 和 `router.push('/bookstore')`
5. 在 `src/router/index.ts` 加一条 `{ path: '/login', component: () => import('@/views/auth/Login.vue') }`
6. 删掉 `docs/cc/learn/auth/` 这个学习目录(任务完成,知识进了脑子和正式代码)

## 设计 token 锚点

样式里用到的 CSS 变量来自 `src/styles/tokens.css`,关键几个:

| 变量 | 用途 | 值 |
|---|---|---|
| `--mj-bg` | 页面背景 | `#fff`(浅) |
| `--mj-text` | 主文字 | `#1a1612` |
| `--mj-text-2` | 次级文字 | 黑 58% 透明 |
| `--mj-line` | 极细分隔线 | 黑 8% 透明 |
| `--mj-accent` | 墨金强调色 | `#a37a3b` |
| `--font-serif` | 标题(思源宋体) | — |
| `--font-sans` | 正文(苹方) | — |

`Login.vue` 里同时给了 fallback 颜色,所以即便目前不在 `src/` 下、没 import `tokens.css`,
独立看也能渲染出大致的样子。

# 计划:Vue 3 知识落盘 + Login.vue 教学

## Context

用户没系统学过 Vue 3,想通过本项目快速上手。本会话已经在对话里讲了一轮"`.vue` vs `.ts`、SFC 三块结构、ref/computed、composable、Pinia"等核心概念。现在要做两件事:

1. **把这一轮知识固化成可复查的笔记**(落盘)
2. **用 `Login.vue` 当例子带用户实操**——按"老师模式"引导用户自己写,不替他完成

### 关键约束

- **另一个 Claude Code 会话正在 `src/` 里跑代码**,本会话不能写入 `src/` 任何文件,否则两边会撞车 / 触发对方 Vite HMR。
- 项目不是 git repo,不能开 worktree/branch。**用目录隔离代替分支**:教学样例放 `docs/cc/learn/auth/`,完全游离于 `src/` 之外。
- 用户全局 CLAUDE.md 规定:知识点落盘路径为 `~/coco/docs/knowledges/<主题>/<内容简要>.md`。
- 用户全局 memory 含 "Teaching Mode":指导操作而非直接写代码。Login.vue 提供**带 TODO 占位的脚手架**,关键逻辑让用户自己填,我在对话里引导。

## 文件清单

### 1. 落盘:Vue 3 速通笔记

**新建** `~/coco/docs/knowledges/vue3/quickstart.md`

内容覆盖本轮对话讲过的:
- `.vue` SFC 三块结构(template / script setup / style scoped)
- `ref` / `reactive` / `computed` 三件套与 `.value` 规则
- 模板语法速查表(`{{ }}` / `:` / `@` / `v-if` / `v-for` / `v-model`)
- `.vue` vs `.ts` 决策表(对应本项目实际文件)
- Composable 概念 + 为什么 store 是 `.ts`
- 调用链心智模型(消费者 vs 供应者)
- 5 个上手动作 + 心智清单

格式:Markdown 标题分章,关键处带本项目文件路径作为锚点(便于以后回查时直接点开看真实代码)。

### 2. 教学样例:Login.vue 脚手架

**新建** `docs/cc/learn/auth/Login.vue`

不是成品,是**带 TODO 注释的练习骨架**。结构:

```
<script setup lang="ts">
  // 已写:imports、defineProps 占位、router/store 接入示意
  // TODO 1:用 ref 定义 phone / password / loading
  // TODO 2:写 computed canSubmit(两个字段都有内容)
  // TODO 3:写 onSubmit 函数,调用 store action 后跳转
</script>

<template>
  <!-- 已写:外层布局 + 设计稿 token 引用 -->
  <!-- TODO 4:把 input 用 v-model 绑定到 ref -->
  <!-- TODO 5:按钮 :disabled="!canSubmit" + @click -->
</template>

<style scoped>
  /* 已写:对照 design/screens/auth.jsx 的视觉 */
</style>
```

每个 TODO 上方写**一句中文提示 + 关键 API 名**,但不写答案。

### 3. 教学样例配套说明

**新建** `docs/cc/learn/auth/README.md`

简短说明:
- 这个目录是隔离学习区,不入 `src/` 不被构建
- 等另一个 CC 完成 `src/views/auth/` 工作后,如何把这里成熟的代码移过去接路由
- 视觉对照锚点:`design/screens/auth.jsx`

## 教学执行流程(交互式,不写进文件)

落盘和脚手架到位后,我在对话里按这个节奏带:

1. **读骨架**:让用户先打开 `docs/cc/learn/auth/Login.vue` 自己读 30 秒,说说哪里不懂
2. **填 TODO 1**(`ref` 定义状态):提问引导 → 用户写 → 我点评
3. **填 TODO 2**(`computed`):同上,重点感受"派生值自动重算"
4. **填 TODO 3 & 4 & 5**(事件 + v-model):串起完整交互闭环
5. **可选延伸**:讲 `defineEmits` / props 类型 / 表单校验,看用户体力

每步都遵循"问 → 等 → 评",不一口气把答案倒给用户。

## 关键参考文件(只读)

实施时需要参照,但不修改:

- `/Users/a114514/xiaoshuo/CLAUDE.md` — 项目约定
- `/Users/a114514/xiaoshuo/design/screens/auth.jsx` — 登录页设计稿
- `/Users/a114514/xiaoshuo/design/screens/tokens.jsx` — 颜色/字号 token
- `/Users/a114514/xiaoshuo/src/views/reader/Reader.vue` — 项目内现有的 `.vue` 真实样本
- `/Users/a114514/xiaoshuo/src/stores/user.ts` — Login.vue 将调用的 store(若已有结构)
- `/Users/a114514/.claude/projects/-Users-a114514-xiaoshuo/memory/feedback_teaching_mode.md` — 老师模式规则

## 验证(怎么确认这次任务做对了)

1. `cat ~/coco/docs/knowledges/vue3/quickstart.md` 能读到完整笔记,章节齐全
2. `ls docs/cc/learn/auth/` 看到 `Login.vue` 和 `README.md`
3. `Login.vue` 里 `TODO 1~5` 五个占位完整,每个都有中文提示但无答案
4. **不**在 `src/` 下产生任何新文件或修改(避免和另一个 CC 撞车)
5. 用户在对话里能跟着 TODO 一步步自己写出可运行的登录页逻辑

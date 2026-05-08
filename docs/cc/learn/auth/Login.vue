<!--
  墨卷 · 登录页(教学骨架)

  对照设计稿:design/screens/auth.jsx 的 LoginA(方向 A · 克制)
  视觉 token:src/styles/tokens.css

  这个文件不进 src/,不会被 Vite 构建。它是给你"填空"练手用的:
  跟着 TODO 1 → 5 一步步把它写完整,Claude 会在对话里逐步引导。

  写完后,等另一个 CC 在 src/views/auth/ 准备就绪,
  我们再把这里成熟的代码挪过去接路由。
-->

<script setup lang="ts">
import { ref, computed } from 'vue'
// 等以后挪进 src/ 时这两个 import 就启用,现在留着也无所谓:
// import { useRouter } from 'vue-router'
// import { useUserStore } from '@/stores/user'

// const router = useRouter()
// const userStore = useUserStore()

// ─────────────────────────────────────────────
// TODO 1:用 ref 定义三个响应式变量
//   - phone:    string,初值 ''
//   - code:     string,初值 ''(对应设计稿里的"验证码"那 4 位)
//   - loading:  boolean,初值 false(请求中,用来禁用按钮)
//
// 提示:用 ref<string>(''),ref<boolean>(false)
//      泛型可以省,Vue 会从初值推断,但写出来更清楚
// ─────────────────────────────────────────────

// ⬇️ 在这里写 TODO 1 的代码


// ─────────────────────────────────────────────
// TODO 2:写一个 computed 叫 canSubmit
//   - 当 phone 长度 >= 11 且 code 长度 === 4 时返回 true
//   - 否则返回 false
//
// 提示:computed(() => phone.value.length >= 11 && ...)
//      记住 .value!这是 <script> 里
// ─────────────────────────────────────────────

// ⬇️ 在这里写 TODO 2 的代码


// ─────────────────────────────────────────────
// TODO 3:写 onSubmit 函数
//   1. 如果 !canSubmit.value 直接 return(双保险)
//   2. loading.value = true
//   3. 模拟一个登录请求:await new Promise(r => setTimeout(r, 800))
//   4. 假装拿到 token,调 userStore.setToken('fake-token-123')
//      (现在 userStore 注释掉了,先 console.log('login ok') 即可)
//   5. router.push('/bookstore') 跳到书城
//      (现在 router 注释掉了,先 console.log('go bookstore') 即可)
//   6. finally 里 loading.value = false
//
// 提示:async function onSubmit() { ... }
//      try / finally 模式
// ─────────────────────────────────────────────

// ⬇️ 在这里写 TODO 3 的代码

</script>

<template>
  <div class="login">
    <!-- logo 区:已写好,你只用看 -->
    <div class="brand">
      <div class="brand-mark">墨</div>
      <div class="brand-name">墨 卷</div>
    </div>

    <h1 class="title">欢迎回来</h1>
    <p class="subtitle">登录后继续你的阅读旅程</p>

    <!-- 手机号字段 -->
    <div class="field">
      <div class="label">手机号</div>
      <div class="input-line">
        <span class="prefix">+86</span>
        <!--
          TODO 4:把下面这个 input 用 v-model 双向绑定到上面的 phone ref

          提示:v-model="phone" 即可
                placeholder 已写好,maxlength="11" 已写好
        -->
        <input
          class="input"
          type="tel"
          inputmode="numeric"
          maxlength="11"
          placeholder="138 8888 0000"
          v-model="TODO_REPLACE_ME"
        />
      </div>
    </div>

    <!-- 验证码字段 -->
    <div class="field">
      <div class="field-head">
        <div class="label">验证码</div>
        <div class="hint accent">获取验证码</div>
      </div>
      <div class="input-line">
        <!-- 这个也要 v-model 绑到 code -->
        <input
          class="input code"
          type="tel"
          inputmode="numeric"
          maxlength="4"
          placeholder="4 位验证码"
          v-model="TODO_REPLACE_ME"
        />
      </div>
    </div>

    <!--
      TODO 5:登录按钮
        - :disabled 绑定到 !canSubmit 或 loading(任一 true 就禁用)
        - @click 调 onSubmit
        - 文本:loading 时显示"登录中…",否则"登 录"
          (用三元表达式:{{ loading ? '登录中…' : '登 录' }})

      下面那行是占位,把里面替换成正确的写法
    -->
    <button
      class="cta"
      disabled="REPLACE_WITH_BINDING"
      @click="TODO_REPLACE_ME"
    >
      登 录
    </button>

    <div class="alt-row">
      <span>密码登录</span>
      <span>遇到问题?</span>
    </div>

    <div class="spacer" />

    <div class="social-label">其他方式登录</div>
    <div class="social-row">
      <div class="social-btn">微</div>
      <div class="social-btn">Q</div>
      <div class="social-btn">A</div>
    </div>
    <div class="agreement">登录即表示同意《用户协议》和《隐私政策》</div>
  </div>
</template>

<style scoped>
/*
  视觉对照:design/screens/auth.jsx LoginA
  颜色全部走 src/styles/tokens.css 的 CSS 变量(挪到 src/ 后就能用)
  教学阶段为了能直接预览,这里同时写了 fallback 颜色
*/

.login {
  min-height: 100vh;
  background: var(--mj-bg, #fff);
  color: var(--mj-text, #1a1612);
  font-family: var(--font-sans, -apple-system, "PingFang SC", sans-serif);
  padding: 80px 28px 28px;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 60px;
}
.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 4px;
  background: var(--mj-accent, #a37a3b);
  color: #fff;
  font-family: var(--font-serif, "Songti SC", serif);
  font-size: 22px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.brand-name {
  font-family: var(--font-serif, "Songti SC", serif);
  font-size: 16px;
  letter-spacing: 4px;
}

.title {
  font-family: var(--font-serif, "Songti SC", serif);
  font-size: 30px;
  font-weight: 600;
  letter-spacing: 1px;
  line-height: 1.3;
  margin: 0;
}
.subtitle {
  font-size: 14px;
  color: var(--mj-text-2, rgba(26, 22, 18, 0.58));
  margin: 8px 0 0;
}

.field {
  margin-top: 28px;
}
.field:first-of-type {
  margin-top: 44px;
}
.field-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.label {
  font-size: 12px;
  color: var(--mj-text-2, rgba(26, 22, 18, 0.58));
  margin-bottom: 8px;
}
.hint {
  font-size: 12px;
}
.hint.accent {
  color: var(--mj-accent, #a37a3b);
}

.input-line {
  border-bottom: 1px solid var(--mj-line, rgba(30, 24, 18, 0.08));
  padding-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.prefix {
  font-size: 16px;
}
.input {
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  font-size: 16px;
  color: inherit;
  font-family: inherit;
  font-variant-numeric: tabular-nums;
  padding: 0;
}
.input.code {
  letter-spacing: 8px;
}

.cta {
  margin-top: 48px;
  height: 48px;
  background: var(--mj-accent, #a37a3b);
  color: #fff;
  border: 0;
  border-radius: 4px;
  font-size: 15px;
  letter-spacing: 3px;
  font-family: inherit;
  cursor: pointer;
}
.cta:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.alt-row {
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--mj-text-2, rgba(26, 22, 18, 0.58));
}

.spacer {
  flex: 1;
}

.social-label {
  text-align: center;
  font-size: 11px;
  color: var(--mj-text-2, rgba(26, 22, 18, 0.58));
  letter-spacing: 1px;
  margin-bottom: 18px;
}
.social-row {
  display: flex;
  justify-content: center;
  gap: 28px;
  margin-bottom: 28px;
}
.social-btn {
  width: 42px;
  height: 42px;
  border-radius: 21px;
  border: 1px solid var(--mj-line, rgba(30, 24, 18, 0.08));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: var(--mj-text-2, rgba(26, 22, 18, 0.58));
}
.agreement {
  text-align: center;
  font-size: 11px;
  color: var(--mj-text-3, rgba(26, 22, 18, 0.36));
  letter-spacing: 0.5px;
  line-height: 1.6;
}
</style>

<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

type TabName = "store" | "category" | "shelf" | "me";
const tabs: { name: TabName; label: string }[] = [
  { name: "store", label: "书城" },
  { name: "category", label: "分类" },
  { name: "shelf", label: "书架" },
  { name: "me", label: "我的" },
];
const active = computed(() => route.name as TabName | undefined);
</script>

<template>
  <div class="tab-layout">
    <main class="content">
      <RouterView v-slot="{ Component }">
        <KeepAlive>
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </main>
    <nav class="tabbar">
      <button
        v-for="t in tabs"
        :key="t.name"
        :class="{ active: active === t.name }"
        @click="router.push({ name: t.name })"
      >
        <svg
          v-if="t.name === 'store'"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          :stroke-width="active === t.name ? 1.8 : 1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 4h7v16H4z M13 4h7v16h-7z M4 8h7 M13 8h7" />
        </svg>
        <svg
          v-else-if="t.name === 'category'"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          :stroke-width="active === t.name ? 1.8 : 1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="4" y="4" width="7" height="7" />
          <rect x="13" y="4" width="7" height="7" />
          <rect x="4" y="13" width="7" height="7" />
          <rect x="13" y="13" width="7" height="7" />
        </svg>
        <svg
          v-else-if="t.name === 'shelf'"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          :stroke-width="active === t.name ? 1.8 : 1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 4v16 M9 4v16 M13 4v16 M17 4v14l2 2" />
          <path d="M5 10h12 M5 16h12" />
        </svg>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          :stroke-width="active === t.name ? 1.8 : 1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5" />
        </svg>
        <span class="lb">{{ t.label }}</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.tab-layout {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--mj-bg);
}
.content {
  flex: 1;
  overflow: auto;
}
.tabbar {
  display: flex;
  height: 56px;
  border-top: 1px solid var(--mj-line);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding-bottom: env(safe-area-inset-bottom);
}
.tabbar button {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  justify-content: center;
  color: var(--mj-text-2);
  font-family: var(--font-sans);
}
.tabbar button.active {
  color: var(--mj-accent);
}
.tabbar button.active .lb {
  font-weight: 500;
}
.tabbar svg {
  width: 22px;
  height: 22px;
}
.lb {
  font-size: 10px;
}
</style>

<script setup lang="ts">
defineEmits<{ (e: "close"): void }>();
</script>

<template>
  <div class="panel" @click.stop="$emit('close')">阅读设置（占位）</div>
</template>

<style scoped>
.panel {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: var(--s-6);
  background: rgba(0, 0, 0, 0.3);
  color: #fff;
  font-family: var(--font-sans);
}
</style>

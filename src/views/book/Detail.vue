<script setup lang="ts">
import { useRoute } from "vue-router";
const route = useRoute();
</script>

<template>
  <div class="placeholder">详情 #{{ route.params.id }}</div>
</template>

<style scoped>
.placeholder {
  padding: var(--s-6);
  font-family: var(--font-serif);
  font-size: var(--fs-xl);
  color: var(--mj-text);
}
</style>

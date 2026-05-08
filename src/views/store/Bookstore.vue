<script setup lang="ts">
import BookCover from "@/components/BookCover.vue";
import { BOOKS } from "@/mock/books";
</script>

<template>
  <div class="preview">
    <h2>BookCover 预览（阶段 2 临时）</h2>

    <section>
      <h3>72 × 96（书城横滚常规尺寸）</h3>
      <div class="row">
        <BookCover v-for="b in BOOKS" :key="b.id" :book="b" />
      </div>
    </section>

    <section>
      <h3>100 × 140（详情页主封面）</h3>
      <div class="row">
        <BookCover
          v-for="b in BOOKS.slice(0, 5)"
          :key="b.id"
          :book="b"
          :width="100"
          :height="140"
        />
      </div>
    </section>

    <section>
      <h3>96 × 128（书架网格）</h3>
      <div class="grid">
        <BookCover
          v-for="b in BOOKS"
          :key="b.id"
          :book="b"
          :width="96"
          :height="128"
        />
      </div>
    </section>

    <section>
      <h3>百分比宽度（自适应容器）</h3>
      <div class="adaptive">
        <BookCover
          v-for="b in BOOKS.slice(0, 4)"
          :key="b.id"
          :book="b"
          width="100%"
          :height="140"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.preview {
  padding: var(--s-4);
  font-family: var(--font-sans);
}
h2 {
  font-size: var(--fs-xl);
  color: var(--mj-text);
  margin-bottom: var(--s-4);
}
section {
  margin-bottom: var(--s-6);
}
h3 {
  font-size: var(--fs-sm);
  color: var(--mj-text-2);
  margin-bottom: var(--s-3);
  font-weight: 400;
}
.row {
  display: flex;
  gap: var(--s-3);
  overflow-x: auto;
  padding-bottom: var(--s-2);
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--s-3);
}
.adaptive {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--s-3);
}
</style>

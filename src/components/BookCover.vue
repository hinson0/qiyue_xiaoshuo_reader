<script setup lang="ts">
import { COVER_COLORS } from "@/mock/books";
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    book: { id: number; title: string };
    width?: number | string;
    height?: number;
  }>(),
  { width: 72, height: 96 },
);

const wNum = computed(() =>
  typeof props.width === "number" ? props.width : props.height * 0.75,
);
const colors = computed(
  () => COVER_COLORS[(props.book.id - 1) % COVER_COLORS.length],
);
const glyph = computed(() => props.book.title?.[0] ?? "");
const glyphFontSize = computed(
  () => Math.min(wNum.value, props.height) * 0.46,
);
const titleFontSize = computed(() => Math.max(7, wNum.value * 0.09));
const spineWidth = computed(() => Math.max(2, wNum.value * 0.04));
const sizeStyle = computed(() => ({
  width: typeof props.width === "number" ? props.width + "px" : props.width,
  height: props.height + "px",
  background: `linear-gradient(155deg, ${colors.value[0]} 0%, ${colors.value[1]} 100%)`,
}));
</script>

<template>
  <div class="cover" :style="sizeStyle">
    <div class="stripes" />
    <div class="spine" :style="{ width: spineWidth + 'px' }" />
    <div class="glyph" :style="{ fontSize: glyphFontSize + 'px' }">
      {{ glyph }}
    </div>
    <div class="title" :style="{ fontSize: titleFontSize + 'px' }">
      {{ book.title }}
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  border-radius: var(--r-1);
  overflow: hidden;
  flex-shrink: 0;
  font-family: var(--font-serif);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.08),
    0 4px 12px rgba(0, 0, 0, 0.08);
}
.stripes {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.04) 0 2px,
    transparent 2px 8px
  );
}
.spine {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0));
}
.glyph {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
}
.title {
  position: absolute;
  bottom: 4px;
  left: 4px;
  right: 4px;
  color: rgba(255, 255, 255, 0.78);
  letter-spacing: 0.3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

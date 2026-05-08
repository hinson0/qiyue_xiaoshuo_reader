<script setup lang="ts">
import { useReaderStore } from "@/stores/reader";
import { computed, ref } from "vue";
import ReaderPanel from "./ReaderPanel.vue";
import { usePager } from "./usePager";

const reader = useReaderStore();
const text = ref("……整章文本……");
const containerRef = ref<HTMLElement | null>(null);
const showPanel = ref(false);

const { current, next, prev, pageIndex, pages } = usePager({
  text,
  containerRef,
  fontSize: computed(() => reader.fontSize),
  lineHeight: computed(() => reader.lineHeight),
});

function onTap(e: MouseEvent) {
  const x = e.clientX / window.innerWidth;
  if (x < 0.33) prev();
  else if (x > 0.66) next();
  else showPanel.value = !showPanel.value;
}
</script>

<template>
  <div class="reader" :data-theme="reader.theme" @click="onTap">
    <div
      ref="containerRef"
      class="page"
      :style="{
        fontSize: reader.fontSize + 'px',
        lineHeight: reader.lineHeight,
      }"
    >
      {{ current }}
    </div>
    <div class="footer">{{ pageIndex + 1 }} / {{ pages.length }}</div>
    <ReaderPanel v-if="showPanel" @close="showPanel = false" />
  </div>
</template>

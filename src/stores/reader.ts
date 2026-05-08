import { defineStore } from "pinia";
import { ref, watch } from "vue";

type Theme = "white" | "cream" | "green" | "gray" | "night";
type Pager = "cover" | "sim" | "scroll";

export const useReaderStore = defineStore("reader", () => {
  const fontSize = ref(18);
  const lineHeight = ref(1.8);
  const theme = ref<Theme>("white");
  const pager = ref<Pager>("cover");

  // 启动时恢复
  const saved = localStorage.getItem("reader-settings");
  if (saved)
    Object.assign({ fontSize, lineHeight, theme, pager }, JSON.parse(saved));

  // 自动持久化
  watch(
    [fontSize, lineHeight, theme, pager],
    () => {
      localStorage.setItem(
        "reader-settings",
        JSON.stringify({
          fontSize: fontSize.value,
          lineHeight: lineHeight.value,
          theme: theme.value,
          pager: pager.value,
        }),
      );
    },
    { deep: true },
  );

  return { fontSize, lineHeight, theme, pager };
});

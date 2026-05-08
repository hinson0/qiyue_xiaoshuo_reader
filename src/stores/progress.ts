import { defineStore } from "pinia";
import { ref } from "vue";

export interface BookProgress {
  bookId: number;
  chapterId: string;
  chapterIndex: number; // 第几章,用于「上一章/下一章」
  pageIndex: number; // 章内第几页
  percent: number; // 0~1,用于详情页显示「已读 32%」
  updatedAt: number;
}

export const useProgressStore = defineStore("progress", () => {
  // { [bookId]: BookProgress }
  const map = ref<Record<number, BookProgress>>(
    JSON.parse(localStorage.getItem("progress") || "{}"),
  );

  let saveTimer: number | null = null;
  function persist() {
    if (saveTimer) clearTimeout(saveTimer);
    // debounce:阅读时翻页很频繁,500ms 攒一下再写
    saveTimer = window.setTimeout(() => {
      localStorage.setItem("progress", JSON.stringify(map.value));
      // TODO: 同时上报服务端
      // api.uploadProgress(Object.values(map.value))
    }, 500);
  }

  function get(bookId: number): BookProgress | undefined {
    return map.value[bookId];
  }

  function update(p: BookProgress) {
    map.value[p.bookId] = { ...p, updatedAt: Date.now() };
    persist();
  }

  /** 阅读页快捷调用:只更新页码 */
  function setPage(bookId: number, pageIndex: number, percent: number) {
    const cur = map.value[bookId];
    if (!cur) return;
    cur.pageIndex = pageIndex;
    cur.percent = percent;
    cur.updatedAt = Date.now();
    persist();
  }

  function clear(bookId: number) {
    delete map.value[bookId];
    persist();
  }

  return { map, get, update, setPage, clear };
});

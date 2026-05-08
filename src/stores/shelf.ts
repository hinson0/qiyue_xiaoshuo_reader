import { defineStore } from "pinia";
import { computed, ref } from "vue";

export interface ShelfBook {
  id: number;
  title: string;
  author: string;
  cover?: string;
  lastChapterId?: string; // 最后读到的章节
  lastReadAt?: number; // 时间戳,用于排序
  totalChapters?: number;
  newChapterCount?: number; // 有几章未读
  pinned?: boolean; // 置顶
}

export const useShelfStore = defineStore("shelf", () => {
  // 启动时从 localStorage 恢复
  const books = ref<ShelfBook[]>(
    JSON.parse(localStorage.getItem("shelf") || "[]"),
  );

  function persist() {
    localStorage.setItem("shelf", JSON.stringify(books.value));
  }

  function add(book: ShelfBook) {
    if (books.value.some((b) => b.id === book.id)) return;
    books.value.unshift({ ...book, lastReadAt: Date.now() });
    persist();
  }

  function remove(id: number) {
    books.value = books.value.filter((b) => b.id !== id);
    persist();
  }

  function has(id: number) {
    return books.value.some((b) => b.id === id);
  }

  function togglePin(id: number) {
    const b = books.value.find((b) => b.id === id);
    if (b) {
      b.pinned = !b.pinned;
      persist();
    }
  }

  /** 阅读器翻到新章节时调用 */
  function touch(id: number, lastChapterId: string) {
    const b = books.value.find((b) => b.id === id);
    if (b) {
      b.lastChapterId = lastChapterId;
      b.lastReadAt = Date.now();
      b.newChapterCount = 0;
      persist();
    }
  }

  /** 排序后的展示列表:置顶在前,按 lastReadAt 倒序 */
  const sorted = computed(() =>
    [...books.value].sort((a, b) => {
      if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
      return (b.lastReadAt ?? 0) - (a.lastReadAt ?? 0);
    }),
  );

  return { books, sorted, add, remove, has, togglePin, touch };
});

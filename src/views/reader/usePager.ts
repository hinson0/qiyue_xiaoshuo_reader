import { ref, computed, onMounted, watch, type Ref } from "vue";

export function usePager(opts: {
  text: Ref<string>;
  containerRef: Ref<HTMLElement | null>;
  fontSize: Ref<number>;
  lineHeight: Ref<number>;
}) {
  const pages = ref<string[]>([]);
  const pageIndex = ref(0);

  function paginate() {
    const el = opts.containerRef.value;
    if (!el) return;
    const probe = document.createElement("div");
    Object.assign(probe.style, {
      position: "absolute",
      visibility: "hidden",
      width: el.clientWidth + "px",
      fontSize: opts.fontSize.value + "px",
      lineHeight: String(opts.lineHeight.value),
      fontFamily: "var(--font-serif)",
    } as CSSStyleDeclaration);
    document.body.appendChild(probe);

    const maxH = el.clientHeight;
    const text = opts.text.value;
    const result: string[] = [];
    let start = 0;
    while (start < text.length) {
      let lo = start + 1,
        hi = text.length,
        fit = start + 1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        probe.textContent = text.slice(start, mid);
        if (probe.offsetHeight <= maxH) {
          fit = mid;
          lo = mid + 1;
        } else hi = mid - 1;
      }
      result.push(text.slice(start, fit));
      start = fit;
    }
    probe.remove();
    pages.value = result;
  }

  onMounted(paginate);
  watch([opts.text, opts.fontSize, opts.lineHeight], paginate);

  function next() {
    if (pageIndex.value < pages.value.length - 1) pageIndex.value++;
  }
  function prev() {
    if (pageIndex.value > 0) pageIndex.value--;
  }

  const current = computed(() => pages.value[pageIndex.value] ?? "");

  return { pages, pageIndex, current, next, prev, paginate };
}

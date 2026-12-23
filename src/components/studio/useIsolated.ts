import { useEffect, type RefObject } from "react";

/** While a full-screen surface is open, keeps Tab and screen readers out of the page behind it. */
export function useIsolated(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const hidden: Element[] = [];
    for (let el: Element | null = ref.current; el && el !== document.body; el = el.parentElement) {
      for (const sib of el.parentElement?.children ?? []) {
        if (sib === el || sib.hasAttribute("inert")) continue;
        sib.setAttribute("inert", "");
        hidden.push(sib);
      }
    }
    return () => hidden.forEach((el) => el.removeAttribute("inert"));
  }, [ref, active]);
}

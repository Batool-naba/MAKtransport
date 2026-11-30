let locks = 0;

/** Ref-counted page scroll lock. Returns an unlock function. Lenis pauses via the data attribute. */
export function lockScroll(): () => void {
  const root = document.documentElement;
  if (locks++ === 0) {
    root.style.overflow = "hidden";
    root.setAttribute("data-scroll-locked", "");
  }
  let done = false;
  return () => {
    if (done) return;
    done = true;
    if (--locks === 0) {
      root.style.overflow = "";
      root.removeAttribute("data-scroll-locked");
    }
  };
}

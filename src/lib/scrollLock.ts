/**
 * Reference-counted body scroll lock, so overlapping dialogs
 * (e.g. the menu closing while the project form opens) don't fight.
 */
let locks = 0;
let previous = "";

export function lockScroll() {
  if (locks === 0) {
    previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  locks += 1;
  return () => {
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.style.overflow = previous;
  };
}

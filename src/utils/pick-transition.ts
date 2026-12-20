import { flushSync } from "react-dom";

const PICK = "pick";

export function withPickTransition(update: () => void) {
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !CSS.supports(`selector(:active-view-transition-type(${PICK}))`)
  ) {
    update();
    return;
  }

  document.startViewTransition({
    update: () => flushSync(update),
    types: [PICK],
  });
}

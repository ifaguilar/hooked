import type { AnyRouter, ParsedLocation } from "@tanstack/react-router";

const PREVIEW_TIMEOUT_MS = 300;
const PRIMARY_BUTTON = 0;
const SINGLE_CLICK = 1;

type LocationChange = {
  fromLocation?: ParsedLocation;
  toLocation: ParsedLocation;
};

type Click = { label: string; href: string };
type Opening = { fromKey: string; label: string };

type DocumentWithTransition = {
  activeViewTransition?: { skipTransition: () => void } | null;
};

const openings = new Map<string, Opening>();

let click: Click | undefined;
let findNextPicture: (() => Element | undefined) | undefined;

export function locationKey({ state, href }: ParsedLocation): string {
  const { __TSR_key: key } = state;

  return key ?? href;
}

function unmarkPictures() {
  for (const element of document.querySelectorAll("[data-growing]")) {
    element.removeAttribute("data-growing");
  }
}

function isOnScreen(element: Element): boolean {
  const box = element.getBoundingClientRect();

  return (
    box.width > 0 &&
    box.bottom > 0 &&
    box.top < window.innerHeight &&
    box.right > 0 &&
    box.left < window.innerWidth
  );
}

function findCardPicture(label: string): Element | undefined {
  const name = CSS.escape(label);
  const picture = document.querySelector(
    `[data-grow="${name}"] [data-grow-picture], [data-grow-picture="${name}"]`,
  );

  return picture && isOnScreen(picture) ? picture : undefined;
}

function findMainPicture(): Element | undefined {
  return [...document.querySelectorAll("[data-grow-target]")].find(isOnScreen);
}

export function transitionTypes({
  fromLocation,
  toLocation,
}: LocationChange): string[] | false {
  const opened = click;

  click = undefined;
  findNextPicture = undefined;
  unmarkPictures();

  if (
    !fromLocation ||
    (fromLocation.pathname === toLocation.pathname &&
      fromLocation.searchStr === toLocation.searchStr) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return false;
  }

  const fromKey = locationKey(fromLocation);
  const toKey = locationKey(toLocation);

  if (opened?.href === toLocation.href) {
    openings.set(toKey, { fromKey, label: opened.label });
  }

  const opening = openings.get(toKey);
  const closing = openings.get(fromKey);
  let picture: Element | undefined;

  if (opening?.fromKey === fromKey) {
    picture = findCardPicture(opening.label);
    findNextPicture = findMainPicture;
  } else if (
    closing?.fromKey === toKey &&
    !closing.label.startsWith("search:")
  ) {
    picture = findMainPicture();
    findNextPicture = () => findCardPicture(closing.label);
  }

  if (!picture) {
    findNextPicture = undefined;

    return ["fade"];
  }

  picture.setAttribute("data-growing", "");

  return ["grow"];
}

function rememberClickedPicture() {
  document.addEventListener(
    "click",
    ({ target }) => {
      const link =
        target instanceof Element ? target.closest("a[data-grow]") : null;

      click = link
        ? {
            label: link.getAttribute("data-grow") ?? "",
            href: link.getAttribute("href") ?? "",
          }
        : undefined;
    },
    { capture: true },
  );
}

function passClicksThroughTransitions() {
  let skipped = false;

  document.addEventListener(
    "mousedown",
    ({ target, button, detail }) => {
      const { activeViewTransition } = document as DocumentWithTransition;

      skipped =
        Boolean(activeViewTransition) &&
        target === document.documentElement &&
        button === PRIMARY_BUTTON &&
        detail === SINGLE_CLICK;

      if (skipped) {
        activeViewTransition?.skipTransition();
      }
    },
    { capture: true },
  );

  document.addEventListener("click", ({ target, clientX, clientY }) => {
    if (!skipped || target !== document.documentElement) {
      return;
    }

    skipped = false;

    requestAnimationFrame(() => {
      document
        .elementFromPoint(clientX, clientY)
        ?.closest<HTMLElement>("a, button, summary")
        ?.click();
    });
  });
}

export function setupGrowingPicture(router: AnyRouter) {
  if (typeof document === "undefined") {
    return;
  }

  rememberClickedPicture();
  passClicksThroughTransitions();

  router.subscribe("onRendered", () => {
    unmarkPictures();
    findNextPicture?.()?.setAttribute("data-growing", "");
    findNextPicture = undefined;
  });
}

export async function loadPreview(src: string | undefined) {
  if (typeof document === "undefined" || !src) {
    return;
  }

  const image = new Image();

  image.fetchPriority = "high";
  image.src = src;

  await Promise.race([
    image.decode().catch(() => undefined),
    new Promise((resolve) => {
      setTimeout(resolve, PREVIEW_TIMEOUT_MS);
    }),
  ]);
}

import { useSyncExternalStore } from "react";

const query = "(hover: hover) and (min-width: 901px)";

// True on screens with a mouse, where things can be dragged around without
// getting in the way of scrolling.
export function useHover() {
  return useSyncExternalStore(
    (update) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

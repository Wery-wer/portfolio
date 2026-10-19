import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Media queries shared by every scroll animation. Wrap effects in
// gsap.matchMedia().add(MOTION_OK, ...) so reduced-motion users get static content.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 768px)";
export const LARGE = "(min-width: 1024px)";

// Images change page height after load, so recompute trigger positions once.
if (typeof window !== "undefined") {
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

export { gsap, ScrollTrigger };

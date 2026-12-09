"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

let ready = false;

export function setupGsap() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Same curves as the CSS tokens (--ease-cloth / --ease-snap / --ease-ui).
  CustomEase.create("cloth", "0.16,1,0.3,1");
  CustomEase.create("snap", "0.76,0,0.24,1");
  CustomEase.create("ui", "0.22,1,0.36,1");
  if (process.env.NODE_ENV !== "production") Object.assign(window, { ScrollTrigger, gsap });
}

setupGsap();

export { gsap, ScrollTrigger };

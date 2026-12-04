"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registered once; every motion component imports from here so plugins are never double-registered.
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Desktop-width, motion-allowed query used by every scroll-linked effect. Phones and reduced-motion users get static layers. */
export const MOTION_DESKTOP = "(min-width: 769px) and (prefers-reduced-motion: no-preference)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

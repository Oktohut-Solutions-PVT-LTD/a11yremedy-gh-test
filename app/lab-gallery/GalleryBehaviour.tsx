"use client";

import { useEffect } from "react";

// Listeners only: they do nothing, but they mark which parts respond to a
// swipe, a drag, a pointer going down, or the device moving.
export default function GalleryBehaviour() {
  useEffect(() => {
    const noop = () => {};
    const on: [string, string][] = [
      ["carousel", "touchstart"],
      ["carousel", "touchmove"],
      ["swipe-only", "touchstart"],
      ["swipe-only", "touchmove"],
      ["slider", "pointerdown"],
      ["slider", "pointermove"],
      ["early", "mousedown"],
    ];
    for (const [id, type] of on) document.getElementById(id)?.addEventListener(type, noop);
    window.addEventListener("devicemotion", noop);
    return () => {
      for (const [id, type] of on) document.getElementById(id)?.removeEventListener(type, noop);
      window.removeEventListener("devicemotion", noop);
    };
  }, []);
  return null;
}

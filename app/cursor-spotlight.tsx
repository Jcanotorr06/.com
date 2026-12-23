"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const spotlight = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = spotlight.current;
    if (!element) return;

    const enabled = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    function move(event: PointerEvent) {
      if (!element || !enabled.matches || event.pointerType === "touch") return;
      element.style.setProperty("--cursor-x", `${event.clientX}px`);
      element.style.setProperty("--cursor-y", `${event.clientY}px`);
      element.dataset.visible = "true";
    }

    function hide() {
      element?.removeAttribute("data-visible");
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    enabled.addEventListener("change", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div ref={spotlight} className="cursor-spotlight" aria-hidden="true" />
  );
}

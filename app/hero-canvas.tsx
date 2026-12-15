"use client";

import { useEffect, useRef } from "react";

export default function HeroCanvas() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = frame.current!;
    const hero = element.parentElement!;
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      element.dataset.size =
        "Hero " + Math.round(width) + " × " + Math.round(height);
    });
    size.observe(element);
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      element.style.setProperty(
        "--x",
        Math.min(
          bounds.width - 50,
          Math.max(0, event.clientX - bounds.left + 12),
        ) + "px",
      );
      element.style.setProperty(
        "--y",
        Math.min(
          bounds.height - 28,
          Math.max(0, event.clientY - bounds.top + 14),
        ) + "px",
      );
      element.classList.add("tracking");
    }
    function leave() {
      element.classList.remove("tracking");
    }
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      size.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div className="canvas-frame" ref={frame} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <div className="designer">
        <svg viewBox="0 0 32 36" width="32" height="36">
          <path
            d="M2 2L29 21L17 22L11 33Z"
            fill="white"
            stroke="black"
            strokeWidth="2"
          />
        </svg>
        Sarah
      </div>
      <div className="visitor">You</div>
    </div>
  );
}

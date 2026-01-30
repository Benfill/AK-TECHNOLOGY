"use client";

import { useEffect, useRef } from "react";

export default function HeroFX() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let rect = el.getBoundingClientRect();

    const onMove = (e: PointerEvent) => {
      rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetX = (px - 0.5) * 2;
      targetY = (py - 0.5) * 2;
    };

    const onResize = () => {
      rect = el.getBoundingClientRect();
    };

    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,rgba(28,118,186,0.18),transparent_60%),radial-gradient(50%_50%_at_70%_30%,rgba(14,79,119,0.12),transparent_60%),radial-gradient(60%_60%_at_50%_80%,rgba(28,118,186,0.10),transparent_60%)]" />

      <div
        className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl"
        style={{
          transform:
            "translate(calc(var(--mx, 0) * 20px), calc(var(--my, 0) * 10px))"
        }}
      />
      <div
        className="absolute -right-28 top-10 h-96 w-96 rounded-full bg-brand-700/15 blur-3xl"
        style={{
          transform:
            "translate(calc(var(--mx, 0) * -18px), calc(var(--my, 0) * 12px))"
        }}
      />
      <div
        className="absolute left-1/3 top-2/3 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl"
        style={{
          transform:
            "translate(calc(var(--mx, 0) * 10px), calc(var(--my, 0) * -16px))"
        }}
      />

      <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(55%_65%_at_50%_30%,#000_60%,transparent_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] dark:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(226,232,240,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.08)_1px,transparent_1px)] bg-[size:48px_48px] dark:block" />
      </div>
    </div>
  );
}

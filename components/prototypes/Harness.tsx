"use client";

import "./picker.css";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dict } from "@/content/pt";
import { Painel } from "./Painel";
import { Editorial } from "./Editorial";
import { Vitrine } from "./Vitrine";

const variants = [
  { name: "Painel", C: Painel },
  { name: "Editorial", C: Editorial },
  { name: "Vitrine", C: Vitrine },
];

/** Seletor de variantes (spec da skill prototype): 1–3 ou ←/→ trocam, R reinicia. */
export function Harness({ d }: { d: Dict }) {
  const [current, setCurrent] = useState(0);
  const [mountKey, setMountKey] = useState(0);
  const pickerRef = useRef<HTMLElement>(null);
  const hlRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const setActive = useCallback((i: number) => {
    if (i < 0 || i >= variants.length) return;
    setCurrent(i);
    setMountKey((k) => k + 1);
    const url = new URL(location.href);
    url.searchParams.set("v", String(i + 1));
    history.replaceState(null, "", url);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // variante inicial pela URL (?v=2)
  useEffect(() => {
    const v = parseInt(new URLSearchParams(location.search).get("v") ?? "", 10);
    if (v >= 1 && v <= variants.length) setCurrent(v - 1);
    requestAnimationFrame(() => requestAnimationFrame(() => pickerRef.current?.setAttribute("data-ready", "")));
  }, []);

  useLayoutEffect(() => {
    const move = () => {
      const el = itemRefs.current[current];
      const hl = hlRef.current;
      if (!el || !hl) return;
      hl.style.width = el.offsetWidth + "px";
      hl.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= variants.length) setActive(num - 1);
      else if (e.key === "ArrowRight") setActive((current + 1) % variants.length);
      else if (e.key === "ArrowLeft") setActive((current - 1 + variants.length) % variants.length);
      else if (e.key === "r" || e.key === "R") setMountKey((k) => k + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current, setActive]);

  const V = variants[current].C;
  return (
    <>
      <V key={mountKey} d={d} />
      <nav className="proto-picker" aria-label="Prototype variants" ref={pickerRef}>
        <span className="proto-picker-highlight" aria-hidden="true" ref={hlRef} />
        {variants.map((v, i) => (
          <button
            key={v.name}
            ref={(el) => { itemRefs.current[i] = el; }}
            className="proto-picker-item"
            data-active={i === current ? "" : undefined}
            aria-current={i === current ? "true" : undefined}
            onClick={() => setActive(i)}
          >
            {v.name}
          </button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true" />
        <button className="proto-picker-item proto-picker-replay" aria-label="Replay animation (R)" onClick={() => setMountKey((k) => k + 1)}>
          ↻
        </button>
      </nav>
    </>
  );
}

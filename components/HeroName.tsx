"use client";

import { useEffect, useRef } from "react";

/** metade do tamanho da luz (.hero-light-glow tem 900px): centraliza no cursor */
const GLOW_HALF = 450;

/**
 * Nome do hero, estático. O único efeito é a luz de fundo que acompanha o cursor.
 * O transform vai direto no elemento da luz: uma variável CSS na seção forçaria
 * recálculo de estilo em todos os filhos a cada movimento do mouse.
 * Desligado para quem usa redução de movimento ou toque.
 */
export function HeroName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const area = (el.closest("section") ?? el) as HTMLElement;
    const glow = area.querySelector<HTMLElement>(".hero-light-glow");
    if (!glow) return;
    let frame = 0;
    let x = 0, y = 0;
    const apply = () => {
      frame = 0;
      glow.style.transform = `translate(${x - GLOW_HALF}px, ${y - GLOW_HALF}px)`;
    };
    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    area.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <h1 ref={ref} className="name">
      {lines.map((line) => (
        <span key={line} className="name-line">{line}</span>
      ))}
    </h1>
  );
}

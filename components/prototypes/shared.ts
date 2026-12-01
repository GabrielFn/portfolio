import type { Project } from "@/content/site";

/** A CDN da Play Store recebe o tamanho no sufixo da URL. */
export const shotSrc = (src: string, w = 480) => (src.startsWith("https://play-lh.") ? `${src}=w${w}-rw` : src);
export const iconSrc = (src: string) => `${src}=w128-rw`;

/** Número de instalações, se o projeto tiver. */
export const installs = (p: Project) => p.stats?.find((s) => /instala/i.test(s.label))?.value;
export const rating = (p: Project) => p.stats?.find((s) => /nota/i.test(s.label))?.value;

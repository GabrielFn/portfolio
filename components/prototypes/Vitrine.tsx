"use client";

import "./vitrine.css";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/pt";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/CopyEmail";
import { OceanShowcase } from "@/components/OceanShowcase";
import { iconSrc, shotSrc } from "./shared";

const BASE = "#9b8cff";

/**
 * Direção "Vitrine": layout e cor. Identidade fixa à esquerda, conteúdo rolando
 * à direita; a cor de destaque do site inteiro assume a do projeto em foco.
 */
export function Vitrine({ d }: { d: Dict }) {
  const { about, education, experience, highlights, intro, nav, ocean, projects, stack, ui } = d;
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>("");
  const [accent, setAccent] = useState(BASE);

  // seção ativa (nav) e projeto em foco (cor), pela faixa central da tela
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.dataset.sec) setActive("#" + el.dataset.sec);
          setAccent(el.dataset.color ?? BASE);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    root.querySelectorAll("[data-watch]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="vt" ref={rootRef} style={{ "--vt-a": accent } as React.CSSProperties}>
      <aside className="vt-side">
        <div className="vt-glow" aria-hidden="true" />
        <div className="vt-side-top">
          <p className="vt-status"><i aria-hidden="true" />{d.availability}</p>
          <a className="vt-lang" href={d.altPath} hrefLang={d.altLang}>{d.altLabel}</a>
        </div>
        <div className="vt-id">
          <img src="/gabriel-400.webp" alt={site.name} width={400} height={400} className="vt-photo" />
          <h1 className="vt-name">Gabriel<br />Fernandes</h1>
          <p className="vt-role">{d.role}</p>
        </div>
        <nav className="vt-nav" aria-label={ui.navLabel}>
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? "true" : undefined}>{n.label}</a>
          ))}
        </nav>
        <div className="vt-side-foot">
          <a className="vt-btn" href="#contato">{ui.contact}</a>
          <a className="vt-btn vt-btn-ghost" href={site.cv} download>{ui.downloadCv}</a>
        </div>
      </aside>

      <main className="vt-main" id="topo">
        <section className="vt-intro" data-watch data-sec="topo">
          <p className="vt-lede">{intro}</p>
          <ul className="vt-hl" aria-label={ui.highlights}>
            {highlights.map((h) => <li key={h.label}><b>{h.value}</b><span>{h.label}</span></li>)}
          </ul>
        </section>

        <section id="experiencia" className="vt-sec" aria-labelledby="vt-exp" data-watch data-sec="experiencia">
          <h2 id="vt-exp" className="vt-h">{ui.experience}</h2>
          <p className="vt-note">{ui.experienceNote}</p>
          {experience.map((e) => (
            <article key={e.company} className="vt-card vt-job">
              <header>
                <h3>{e.company}</h3>
                <p>{e.role} · <span>{e.period}</span></p>
              </header>
              <ul>{e.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <p className="vt-tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</p>
            </article>
          ))}
          <article className="vt-card vt-ocean">
            <h3>{ocean.name}</h3>
            <p>{ocean.text}</p>
            <p className="vt-row">
              <a className="vt-btn vt-btn-ghost" href={ocean.npm} target="_blank" rel="noopener">{ui.npm} ↗</a>
              <a className="vt-btn vt-btn-ghost" href={ocean.storybook} target="_blank" rel="noopener">{ui.storybook} ↗</a>
            </p>
            <OceanShowcase tabs={ui.oceanTabs} label={ui.oceanTabsLabel} />
          </article>
        </section>

        <section id="projetos" className="vt-sec" aria-labelledby="vt-proj">
          <h2 id="vt-proj" className="vt-h" data-watch data-sec="projetos">{ui.projects}</h2>
          <p className="vt-note">{ui.projectsNote}</p>
          {projects.map((p) => (
            <article
              key={p.slug}
              className="vt-proj"
              data-watch
              data-sec="projetos"
              data-color={p.color}
              style={{ "--c": p.color, "--k": p.ink } as React.CSSProperties}
            >
              <header className="vt-proj-h">
                {p.icon && <img src={iconSrc(p.icon)} alt="" width={56} height={56} className="vt-icon" />}
                <div>
                  <p className="vt-kind">{p.kind}{p.wip ? ` · ${ui.wip}` : ""}</p>
                  <h3>{p.name}</h3>
                </div>
              </header>
              <p className="vt-sum">{p.summary}</p>
              {p.stats && (
                <dl className="vt-stats">
                  {p.stats.map((s) => <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
                </dl>
              )}
              {p.stack && <p className="vt-stack">{p.stack}</p>}
              {p.process && (
                <details className="vt-process">
                  <summary>{p.process.title}</summary>
                  <ol>{p.process.items.map((it) => <li key={it}>{it}</li>)}</ol>
                </details>
              )}
              {p.links && (
                <p className="vt-row">
                  {p.links.map((l) => <a key={l.href} className="vt-pbtn" href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}
                </p>
              )}
              {p.shots?.length ? (
                <div className="vt-shots">
                  {p.shots.slice(0, 3).map((s, i) => (
                    <img key={s} src={shotSrc(s)} alt={`${p.name} (${i + 1})`} width={240} height={427} loading="lazy" decoding="async" />
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </section>

        <section id="stack" className="vt-sec" aria-labelledby="vt-stack" data-watch data-sec="stack">
          <h2 id="vt-stack" className="vt-h">{ui.stack}</h2>
          <div className="vt-stackgrid">
            {stack.map((s) => (
              <div key={s.area} className="vt-card">
                <h3>{s.area}</h3>
                <p className="vt-chips">{s.items.split(", ").map((t) => <span key={t}>{t}</span>)}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="sobre" className="vt-sec" aria-labelledby="vt-sobre" data-watch data-sec="sobre">
          <h2 id="vt-sobre" className="vt-h">{ui.about}</h2>
          <div className="vt-about">{about.map((p) => <p key={p}>{p}</p>)}</div>
          <ul className="vt-edu" aria-label={ui.education}>
            {education.map((e) => <li key={e.title} className="vt-card"><b>{e.title}</b><span>{e.place} · {e.year}</span></li>)}
          </ul>
        </section>

        <section id="contato" className="vt-sec vt-contact" aria-labelledby="vt-ct" data-watch data-sec="contato">
          <h2 id="vt-ct" className="vt-h">{ui.contactLead}</h2>
          <a className="vt-mail" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="vt-row">
            <CopyEmail email={site.email} copy={ui.copy} copied={ui.copied} />
            <a className="vt-btn vt-btn-ghost" href={site.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            <a className="vt-btn vt-btn-ghost" href={site.github} target="_blank" rel="noopener">GitHub ↗</a>
          </p>
          <footer className="vt-foot"><span>© {new Date().getFullYear()} {site.name}</span><span>{ui.footer}</span></footer>
        </section>
      </main>
    </div>
  );
}

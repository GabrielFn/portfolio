"use client";

import "./editorial.css";
import type { Dict } from "@/content/pt";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/CopyEmail";
import { OceanShowcase } from "@/components/OceanShowcase";
import { shotSrc } from "./shared";

const n2 = (i: number) => String(i).padStart(2, "0");

/**
 * Direção "Editorial": tipografia e leitura. Tema claro, grade suíça,
 * nome gigante condensado e projetos abertos como cases de revista.
 */
export function Editorial({ d }: { d: Dict }) {
  const { about, education, experience, highlights, intro, nav, ocean, projects, stack, ui } = d;
  const [lead, ...rest] = about[1].split(": ");

  return (
    <div className="ed">
      <header className="ed-bar">
        <a href="#topo" className="ed-mark">G—F</a>
        <nav aria-label={ui.navLabel} className="ed-nav">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href}><span>{n2(i + 1)}</span>{n.label}</a>
          ))}
        </nav>
        <a className="ed-lang" href={d.altPath} hrefLang={d.altLang}>{d.altLabel}</a>
      </header>

      <main id="topo">
        <section className="ed-hero">
          <p className="ed-kicker"><span>Portfólio · {new Date().getFullYear()}</span><span>{d.availability}</span></p>
          <h1 className="ed-name" aria-label={site.name}>
            <span className="ed-line"><span>Gabriel</span></span>
            <span className="ed-line"><span>Fernandes</span></span>
          </h1>
          <div className="ed-hero-grid">
            <p className="ed-role">{d.role}</p>
            <p className="ed-intro">{intro}</p>
            <figure className="ed-photo">
              <img src="/gabriel-400.webp" alt={site.name} width={400} height={400} />
              <figcaption>Gabriel Fernandes da Silva</figcaption>
            </figure>
            <div className="ed-cta">
              <a href="#contato" className="ed-link">{ui.contact} →</a>
              <a href={site.cv} download className="ed-link">{ui.downloadCv} ↓</a>
            </div>
          </div>
          <ul className="ed-figures" aria-label={ui.highlights}>
            {highlights.map((h) => (
              <li key={h.label}><b>{h.value}</b><span>{h.label}</span></li>
            ))}
          </ul>
        </section>

        <section id="experiencia" className="ed-sec" aria-labelledby="ed-exp">
          <div className="ed-sec-h">
            <span className="ed-idx">01</span>
            <h2 id="ed-exp">{ui.experience}</h2>
            <p>{ui.experienceNote}</p>
          </div>
          {experience.map((e) => (
            <article key={e.company} className="ed-job">
              <div className="ed-job-meta">
                <h3>{e.company}</h3>
                <p>{e.role}</p>
                <p className="ed-small">{e.period}</p>
                <p className="ed-small">{e.tags.join(" / ")}</p>
              </div>
              <ol className="ed-points">
                {e.items.map((it) => <li key={it}>{it}</li>)}
              </ol>
            </article>
          ))}
          <article className="ed-job ed-ocean">
            <div className="ed-job-meta">
              <h3>{ocean.name}</h3>
              <p>{ocean.text}</p>
              <p className="ed-cta">
                <a className="ed-link" href={ocean.npm} target="_blank" rel="noopener">{ui.npm} ↗</a>
                <a className="ed-link" href={ocean.storybook} target="_blank" rel="noopener">{ui.storybook} ↗</a>
              </p>
            </div>
            <OceanShowcase tabs={ui.oceanTabs} label={ui.oceanTabsLabel} />
          </article>
        </section>

        <section id="projetos" className="ed-sec" aria-labelledby="ed-proj">
          <div className="ed-sec-h">
            <span className="ed-idx">02</span>
            <h2 id="ed-proj">{ui.projects}</h2>
            <p>{ui.projectsNote}</p>
          </div>
          {projects.map((p, i) => (
            <article key={p.slug} className="ed-case" style={{ "--c": p.color } as React.CSSProperties}>
              <header className="ed-case-h">
                <span className="ed-small">P/{n2(i + 1)}</span>
                <h3>{p.name}</h3>
                <span className="ed-small">{p.kind}{p.wip ? ` · ${ui.wip}` : ""}</span>
              </header>
              <div className="ed-case-b">
                <div className="ed-case-t">
                  <p className="ed-lede">{p.summary}</p>
                  {p.stats && (
                    <dl className="ed-stats">
                      {p.stats.map((s) => <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
                    </dl>
                  )}
                  {p.stack && <p className="ed-small">{p.stack}</p>}
                  {p.process && (
                    <div className="ed-process">
                      <h4>{p.process.title}</h4>
                      <ol>{p.process.items.map((it) => <li key={it}>{it}</li>)}</ol>
                    </div>
                  )}
                  {p.links && (
                    <p className="ed-cta">
                      {p.links.map((l) => <a key={l.href} className="ed-link" href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}
                    </p>
                  )}
                </div>
                {p.shots?.length ? (
                  <div className="ed-shots" data-count={Math.min(p.shots.length, 3)}>
                    {p.shots.slice(0, 3).map((s, j) => (
                      <img key={s} src={shotSrc(s)} alt={`${p.name} (${j + 1})`} width={240} height={427} loading="lazy" decoding="async" />
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </section>

        <section id="stack" className="ed-sec" aria-labelledby="ed-stack">
          <div className="ed-sec-h"><span className="ed-idx">03</span><h2 id="ed-stack">{ui.stack}</h2></div>
          <dl className="ed-stack">
            {stack.map((s) => <div key={s.area}><dt>{s.area}</dt><dd>{s.items}</dd></div>)}
          </dl>
        </section>

        <section id="sobre" className="ed-sec" aria-labelledby="ed-sobre">
          <div className="ed-sec-h"><span className="ed-idx">04</span><h2 id="ed-sobre">{ui.about}</h2></div>
          <div className="ed-about">
            <blockquote className="ed-quote">
              <p>{lead}{rest.length ? ":" : ""}</p>
            </blockquote>
            <div className="ed-about-t">
              <p>{about[0]}</p>
              {rest.length > 0 && <p>{rest.join(": ")}</p>}
              <ul className="ed-edu" aria-label={ui.education}>
                {education.map((e) => <li key={e.title}><span>{e.title}</span><span className="ed-small">{e.place}, {e.year}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contato" className="ed-contact" aria-labelledby="ed-ct">
          <span className="ed-idx">05</span>
          <h2 id="ed-ct">{ui.contactLead}</h2>
          <a className="ed-mail" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="ed-ct-row">
            <CopyEmail email={site.email} copy={ui.copy} copied={ui.copied} />
            <a className="ed-link" href={site.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            <a className="ed-link" href={site.github} target="_blank" rel="noopener">GitHub ↗</a>
            <a className="ed-link" href={site.cv} download>{ui.downloadCv} ↓</a>
          </div>
          <footer className="ed-foot"><span>© {new Date().getFullYear()} {site.name}</span><span>{ui.footer}</span></footer>
        </section>
      </main>
    </div>
  );
}

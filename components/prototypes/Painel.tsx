"use client";

import "./painel.css";
import { useEffect, useState } from "react";
import type { Dict } from "@/content/pt";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/CopyEmail";
import { OceanShowcase } from "@/components/OceanShowcase";
import { iconSrc, installs, rating, shotSrc } from "./shared";

/** Relógio de Brasília para a barra de status. */
function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span className="pn-mono">BRT {t || "--:--"}</span>;
}

/**
 * Direção "Painel": densidade e dados. O site lido como um painel financeiro —
 * a área em que o Gabriel trabalhou por 12 anos.
 */
export function Painel({ d }: { d: Dict }) {
  const { about, education, experience, highlights, intro, nav, ocean, projects, stack, ui } = d;
  const [open, setOpen] = useState<string | null>(projects[0]?.slug ?? null);

  const ticker = [
    ...highlights.map((h) => ({ v: h.value, l: h.label.split(",")[0] })),
    ...projects.filter((p) => installs(p)).map((p) => ({ v: installs(p)!, l: `instalações · ${p.name}` })),
    { v: "7.808", l: "partidas simuladas nos testes diferenciais do Sacou" },
    { v: "62", l: "ADRs no repositório do Sacou" },
  ];

  return (
    <div className="pn">
      <header className="pn-bar">
        <a href="#topo" className="pn-brand pn-mono">GF<span>/</span>PORTFÓLIO</a>
        <nav className="pn-nav" aria-label={ui.navLabel}>
          {nav.map((n, i) => (
            <a key={n.href} href={n.href}><kbd>{i + 1}</kbd>{n.label}</a>
          ))}
        </nav>
        <div className="pn-bar-r">
          <span className="pn-live"><i aria-hidden="true" />{d.availability}</span>
          <Clock />
          <a className="pn-lang pn-mono" href={d.altPath} hrefLang={d.altLang}>{d.altLabel}</a>
        </div>
      </header>

      <div className="pn-ticker" aria-hidden="true">
        <div className="pn-ticker-track">
          {[0, 1].map((k) => (
            <div key={k} className="pn-ticker-set">
              {ticker.map((t) => (
                <span key={t.l}><b className="pn-mono">{t.v}</b>{t.l}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main id="topo" className="pn-main">
        <section className="pn-hero">
          <div className="pn-card pn-id">
            <div className="pn-card-h"><span>Identidade</span><span className="pn-mono">ID 0001</span></div>
            <div className="pn-id-top">
              <img src="/gabriel-240.webp" alt={site.name} width={96} height={96} className="pn-photo" />
              <div>
                <h1 className="pn-name">{site.name}</h1>
                <p className="pn-role">{d.role}</p>
              </div>
            </div>
            <p className="pn-intro">{intro}</p>
            <div className="pn-actions">
              <a className="pn-btn pn-btn-solid" href="#contato">{ui.contact} <span aria-hidden="true">→</span></a>
              <a className="pn-btn" href={site.cv} download>{ui.downloadCv} <span className="pn-mono">PDF</span></a>
            </div>
          </div>
          <ul className="pn-kpis" aria-label={ui.highlights}>
            {highlights.map((h, i) => (
              <li key={h.label} className="pn-card pn-kpi">
                <span className="pn-card-h"><span>{["Experiência", "Deploy", "Instalações", "Downloads/ano"][i]}</span><span className="pn-up pn-mono">▲</span></span>
                <b className="pn-kpi-v pn-mono">{h.value}</b>
                <span className="pn-kpi-l">{h.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experiencia" className="pn-sec" aria-labelledby="pn-exp">
          <h2 id="pn-exp" className="pn-sec-t"><span className="pn-mono">01</span>{ui.experience}<small>{ui.experienceNote}</small></h2>
          <div className="pn-statement">
            {experience.map((e) => (
              <article key={e.company} className="pn-card pn-stmt">
                <header className="pn-stmt-h">
                  <h3>{e.company}</h3>
                  <span>{e.role}</span>
                  <span className="pn-mono pn-dim">{e.period}</span>
                </header>
                <ol className="pn-rows">
                  {e.items.map((it, i) => (
                    <li key={it}><span className="pn-mono pn-dim">{String(i + 1).padStart(2, "0")}</span><span>{it}</span></li>
                  ))}
                </ol>
                <ul className="pn-tags" aria-label={ui.technologies}>{e.tags.map((t) => <li key={t} className="pn-mono">{t}</li>)}</ul>
              </article>
            ))}
            <article className="pn-card pn-ocean">
              <div className="pn-ocean-t">
                <div className="pn-card-h"><span>Open source</span><span className="pn-mono">npm</span></div>
                <h3>{ocean.name}</h3>
                <p>{ocean.text}</p>
                <div className="pn-links">
                  <a href={ocean.npm} target="_blank" rel="noopener">{ui.npm} ↗</a>
                  <a href={ocean.storybook} target="_blank" rel="noopener">{ui.storybook} ↗</a>
                </div>
              </div>
              <OceanShowcase tabs={ui.oceanTabs} label={ui.oceanTabsLabel} />
            </article>
          </div>
        </section>

        <section id="projetos" className="pn-sec" aria-labelledby="pn-proj">
          <h2 id="pn-proj" className="pn-sec-t"><span className="pn-mono">02</span>{ui.projects}<small>{ui.projectsNote}</small></h2>
          <div className="pn-card pn-table" role="list">
            <div className="pn-tr pn-th" aria-hidden="true">
              <span>Projeto</span><span>Tipo</span><span>Status</span><span className="pn-num">Instalações</span><span className="pn-num">Nota</span><span />
            </div>
            {projects.map((p) => {
              const isOpen = open === p.slug;
              return (
                <div key={p.slug} role="listitem" className="pn-prow" data-open={isOpen} style={{ "--c": p.color } as React.CSSProperties}>
                  <button type="button" className="pn-tr" aria-expanded={isOpen} aria-controls={`pn-p-${p.slug}`} onClick={() => setOpen(isOpen ? null : p.slug)}>
                    <span className="pn-pname">
                      {p.icon ? <img src={iconSrc(p.icon)} alt="" width={28} height={28} /> : <i aria-hidden="true" />}
                      {p.name}
                    </span>
                    <span className="pn-dim">{p.kind}</span>
                    <span><em className={p.wip ? "pn-st pn-st-dev" : "pn-st"}>{p.wip ? "Em desenvolvimento" : "No ar"}</em></span>
                    <span className="pn-num pn-mono">{installs(p) ?? "—"}</span>
                    <span className="pn-num pn-mono">{rating(p) ?? "—"}</span>
                    <span className="pn-chev" aria-hidden="true">›</span>
                  </button>
                  <div id={`pn-p-${p.slug}`} className="pn-detail" inert={!isOpen}>
                    <div className="pn-detail-clip">
                      <div className="pn-detail-in">
                        <div className="pn-detail-t">
                          <p>{p.summary}</p>
                          {p.stats && (
                            <dl className="pn-stats">
                              {p.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd className="pn-mono">{s.value}</dd></div>)}
                            </dl>
                          )}
                          {p.stack && <p className="pn-mono pn-dim pn-stack">{p.stack}</p>}
                          {p.process && (
                            <div className="pn-log">
                              <h4 className="pn-mono">$ {p.process.title}</h4>
                              <ol>{p.process.items.map((it) => <li key={it}>{it}</li>)}</ol>
                            </div>
                          )}
                          {p.links && (
                            <div className="pn-links">
                              {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}
                            </div>
                          )}
                        </div>
                        {p.shots?.length ? (
                          <div className="pn-shots">
                            {p.shots.slice(0, 3).map((s, i) => (
                              <img key={s} src={shotSrc(s)} alt={`${p.name} (${i + 1})`} width={240} height={427} loading="lazy" decoding="async" />
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="stack" className="pn-sec" aria-labelledby="pn-stack">
          <h2 id="pn-stack" className="pn-sec-t"><span className="pn-mono">03</span>{ui.stack}</h2>
          <dl className="pn-kv">
            {stack.map((s) => (
              <div key={s.area} className="pn-card"><dt className="pn-mono">{s.area}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
        </section>

        <section id="sobre" className="pn-sec" aria-labelledby="pn-sobre">
          <h2 id="pn-sobre" className="pn-sec-t"><span className="pn-mono">04</span>{ui.about}</h2>
          <div className="pn-about">
            <div className="pn-card pn-about-t">{about.map((p) => <p key={p}>{p}</p>)}</div>
            <ul className="pn-card pn-edu" aria-label={ui.education}>
              {education.map((e) => (
                <li key={e.title}><span>{e.title}</span><span className="pn-dim">{e.place}</span><span className="pn-mono pn-dim">{e.year}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contato" className="pn-sec pn-contact" aria-labelledby="pn-ct">
          <h2 id="pn-ct" className="pn-sec-t"><span className="pn-mono">05</span>{ui.contactLead}</h2>
          <div className="pn-card pn-ct-card">
            <a className="pn-mail" href={`mailto:${site.email}`}>{site.email}</a>
            <div className="pn-ct-actions">
              <CopyEmail email={site.email} copy={ui.copy} copied={ui.copied} />
              <a className="pn-btn" href={site.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a className="pn-btn" href={site.github} target="_blank" rel="noopener">GitHub ↗</a>
              <a className="pn-btn" href={site.cv} download>{ui.downloadCv}</a>
            </div>
          </div>
          <footer className="pn-foot pn-mono"><span>© {new Date().getFullYear()} {site.name}</span><span>{ui.footer}</span></footer>
        </section>
      </main>
    </div>
  );
}

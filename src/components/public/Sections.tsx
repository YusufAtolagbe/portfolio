import type { D, Item } from "@/lib/types";
import { whatsappLink, telLink } from "@/lib/utils";
import Gallery from "./Gallery";
import { IconArrow, IconAward, IconChat, IconChip, IconCode, IconFile, IconLink, IconMail, IconPhone } from "./Icons";

export function Heading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="reveal mb-10 max-w-2xl sm:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}

/** Clean placeholder used when a project has no image yet. Looks like a code card. */
export function Placeholder({ name, tag }: { name: string; tag?: string }) {
  return (
    <div className="grid-bg relative grid aspect-[16/10] w-full place-items-center overflow-hidden bg-card">
      <div className="rounded-xl border border-line bg-bg/90 px-5 py-4 font-mono text-xs text-muted shadow-sm">
        <p><span className="text-accent">$</span> {name.toLowerCase().replace(/[^a-z0-9]+/g, "_")}</p>
        <p className="mt-1 opacity-70">{tag || "embedded project"}</p>
      </div>
      <IconChip className="absolute right-4 top-4 h-5 w-5 text-muted/60" />
    </div>
  );
}

/* ---------- Hero ---------- */
export function Hero({ s, cvHref }: { s: D; cvHref?: string }) {
  const p = s.portrait;
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="wrap relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28">
        <div className="reveal order-2 lg:order-1">
          <p className="eyebrow">{s.title}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{s.name}</h1>
          {s.tagline && <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">{s.tagline}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            {cvHref && <a href={cvHref} target="_blank" rel="noopener" className="btn btn-primary"><IconFile />See my CV</a>}
            <a href="#projects" className="btn btn-ghost">View projects<IconArrow /></a>
            <a href="#contact" className="btn btn-ghost">Contact me</a>
          </div>
        </div>
        <div className="reveal order-1 mx-auto w-full max-w-[19rem] sm:max-w-sm lg:order-2 lg:max-w-none">
          {p?.url ? (
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] border border-line" />
              <img src={p.url} alt={p.alt || `Portrait of ${s.name}`} className="relative aspect-[4/5] w-full rounded-[1.6rem] object-cover" />
            </div>
          ) : (
            <div className="grid-bg grid aspect-[4/5] w-full place-items-center rounded-[1.6rem] border border-line bg-card font-mono text-5xl text-muted">
              {String(s.name || "").split(" ").map((w: string) => w[0]).join("").slice(0, 2)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About({ s }: { s: D }) {
  const hl: string[] = (s.highlights || []).filter(Boolean);
  if (!s.about_text && !hl.length) return null;
  return (
    <section id="about" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="01 / About" title="Who am I" />
        {s.about_text && <p className="reveal max-w-3xl text-lg leading-relaxed sm:text-xl">{s.about_text}</p>}
        {hl.length > 0 && (
          <ul className="reveal mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hl.map((h, i) => (
              <li key={i} className="card flex gap-3 p-4 text-sm">
                <span className="mt-0.5 font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */
export function Skills({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section id="skills" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="02 / Skills" title="What I work with" />
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((g) => (
            <div key={g.id} className="reveal card p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{g.data.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {(g.data.skills || []).map((t: string, i: number) => <li key={i} className="chip">{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */
export function Projects({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section id="projects" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="03 / Projects" title="Things I have built" intro="Hardware, firmware and PCBs. Open a project to see how it works." />
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((p) => {
            const d = p.data;
            const cover = (d.images || [])[0];
            return (
              <a key={p.id} href={`/projects/${d.slug}`} className="reveal group card flex flex-col overflow-hidden transition-colors hover:border-accent/60">
                <div className="relative overflow-hidden">
                  {cover?.url ? (
                    <img src={cover.url} alt={cover.alt || d.name} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <Placeholder name={d.name} tag={(d.tools || [])[0]} />
                  )}
                  {d.label && <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-bg/90 px-3 py-1 text-xs font-medium backdrop-blur"><IconAward className="h-3.5 w-3.5 text-accent" />{d.label}</span>}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold tracking-tight">{d.name}</h3>
                  <p className="mt-1.5 text-sm text-muted">{d.short_description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {(d.tools || []).slice(0, 4).map((t: string, i: number) => <li key={i} className="chip-mono">{t}</li>)}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">View project <IconArrow className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */
export function Experience({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section id="experience" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="04 / Experience" title="Where I have worked and led" />
        <ol className="relative ml-2 border-l border-line">
          {items.map((e) => {
            const d = e.data;
            return (
              <li key={e.id} className="reveal relative pb-10 pl-7 last:pb-0 sm:pl-9">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg" />
                <p className="font-mono text-xs text-muted">{d.dates}</p>
                <div className="mt-1 flex items-start gap-3">
                  {d.logo?.url && <img src={d.logo.url} alt={d.logo.alt || `${d.organization} logo`} loading="lazy" className="h-10 w-10 rounded-lg border border-line object-contain" />}
                  <div>
                    <h3 className="text-lg font-semibold">{d.role}</h3>
                    <p className="text-sm text-muted">{d.organization}</p>
                  </div>
                </div>
                {(d.bullets || []).length > 0 && (
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                    {d.bullets.map((b: string, i: number) => (
                      <li key={i} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" /><span>{b}</span></li>
                    ))}
                  </ul>
                )}
                {(d.photos || []).length > 0 && <div className="mt-4 max-w-xl"><Gallery images={d.photos} /></div>}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Leadership and initiatives ---------- */
export function Initiatives({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section id="leadership" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="05 / Leadership" title="Leadership and initiatives" />
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((it) => {
            const d = it.data;
            const f = !!d.featured;
            return (
              <article key={it.id} className={`reveal card p-5 sm:p-6 ${f ? "md:col-span-2 border-accent/40" : ""}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {f && <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">Featured</span>}
                  {d.date && <span className="font-mono text-xs text-muted">{d.date}</span>}
                  {d.role && <span className="font-mono text-xs text-muted">{d.date ? "· " : ""}{d.role}</span>}
                </div>
                <h3 className={`mt-2 font-semibold tracking-tight ${f ? "text-2xl sm:text-3xl" : "text-xl"}`}>{d.title}</h3>
                {d.description && <p className={`mt-3 text-muted ${f ? "max-w-3xl text-base leading-relaxed" : "text-sm leading-relaxed"}`}>{d.description}</p>}
                {(d.tags || []).length > 0 && <ul className="mt-4 flex flex-wrap gap-1.5">{d.tags.map((t: string, i: number) => <li key={i} className="chip">{t}</li>)}</ul>}
                {(d.photos || []).length > 0 && <div className="mt-5"><Gallery images={d.photos} variant={f ? "hero" : "grid"} /></div>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Certifications and achievements ---------- */
export function Certifications({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section id="certifications" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="06 / Achievements" title="Certifications and achievements" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => {
            const d = c.data;
            return (
              <article key={c.id} className="reveal card flex flex-col overflow-hidden">
                {d.image?.url && (
                  <a href={d.image.url} target="_blank" rel="noopener" aria-label={`Open certificate: ${d.title}`}>
                    <img src={d.image.url} alt={d.image.alt || `Certificate: ${d.title}`} loading="lazy" decoding="async" className="aspect-[4/3] w-full border-b border-line object-cover" />
                  </a>
                )}
                <div className="flex gap-3 p-4">
                  {!d.image?.url && <IconAward className="mt-0.5 h-5 w-5 shrink-0 text-accent" />}
                  <div>
                    <h3 className="text-sm font-semibold leading-snug">{d.title}</h3>
                    {(d.issuer || d.year) && <p className="mt-1 text-xs text-muted">{[d.issuer, d.year].filter(Boolean).join(" · ")}</p>}
                    {d.description && <p className="mt-2 text-xs text-muted">{d.description}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Education ---------- */
export function Education({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section id="education" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="07 / Education" title="Education" />
        <div className="grid gap-4">
          {items.map((e) => {
            const d = e.data;
            return (
              <article key={e.id} className="reveal card p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-xs text-muted">{d.dates}</p>
                  {d.status && <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">{d.status}</span>}
                </div>
                <h3 className="mt-2 text-xl font-semibold">{d.degree}</h3>
                <p className="text-sm text-muted">{d.school}</p>
                {(d.courses || []).length > 0 && <ul className="mt-4 flex flex-wrap gap-1.5">{d.courses.map((c: string, i: number) => <li key={i} className="chip">{c}</li>)}</ul>}
                {(d.images || []).length > 0 && <div className="mt-5 max-w-xl"><Gallery images={d.images} /></div>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact and footer ---------- */
export function contactLinks(s: D, cvHref?: string) {
  const out: { label: string; href: string; icon: JSX.Element; external?: boolean }[] = [];
  if (s.email) out.push({ label: "Email me", href: `mailto:${s.email}`, icon: <IconMail /> });
  const wa = whatsappLink(s.whatsapp);
  if (wa) out.push({ label: "Chat on WhatsApp", href: wa, icon: <IconChat />, external: true });
  const tel = telLink(s.phone);
  if (tel) out.push({ label: "Call me", href: tel, icon: <IconPhone /> });
  if (s.linkedin) out.push({ label: "LinkedIn", href: s.linkedin, icon: <IconLink />, external: true });
  if (s.github) out.push({ label: "GitHub", href: s.github, icon: <IconCode />, external: true });
  if (cvHref) out.push({ label: "See my CV", href: cvHref, icon: <IconFile />, external: true });
  return out;
}

export function Contact({ s, cvHref }: { s: D; cvHref?: string }) {
  const links = contactLinks(s, cvHref);
  if (!links.length) return null;
  return (
    <section id="contact" className="section border-t border-line">
      <div className="wrap">
        <Heading eyebrow="08 / Contact" title="Let's talk" intro="Hiring, collaborating or just curious about a project? Reach me whichever way is easiest." />
        <div className="reveal flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a key={l.label} href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`}>{l.icon}{l.label}</a>
          ))}
        </div>
        {s.email && <p className="reveal mt-6 font-mono text-sm text-muted">{s.email}{s.phone ? `  ·  ${s.phone}` : ""}</p>}
      </div>
    </section>
  );
}

export function Footer({ s, cvHref }: { s: D; cvHref?: string }) {
  const links = contactLinks(s, cvHref);
  return (
    <footer className="border-t border-line py-10">
      <div className="wrap flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">© {new Date().getFullYear()} {s.name}. {s.title}.</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.label}><a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} className="text-muted hover:text-fg">{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

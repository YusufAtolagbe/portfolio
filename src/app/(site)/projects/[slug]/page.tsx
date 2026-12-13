import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteData } from "@/lib/data";
import Gallery from "@/components/public/Gallery";
import VideoEmbed from "@/components/public/VideoEmbed";
import { Placeholder } from "@/components/public/Sections";
import { IconAward, IconBack, IconCode } from "@/components/public/Icons";

export const revalidate = 3600;

async function find(slug: string) {
  const { items } = await getSiteData();
  const list = items.projects || [];
  const i = list.findIndex((p) => p.data.slug === slug);
  return { project: i >= 0 ? list[i] : null, list, index: i };
}

export async function generateStaticParams() {
  try {
    const { items } = await getSiteData();
    return (items.projects || []).map((p) => ({ slug: p.data.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { project } = await find(params.slug);
  if (!project) return { title: "Project not found" };
  const d = project.data;
  const img = (d.images || [])[0]?.url;
  return {
    title: d.name,
    description: d.short_description,
    openGraph: { title: d.name, description: d.short_description, images: [img || "/og.jpg"] },
  };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const { project, list, index } = await find(params.slug);
  if (!project) notFound();
  const d = project.data;
  const images = (d.images || []).filter((i: any) => i?.url);
  const next = list.length > 1 ? list[(index + 1) % list.length] : null;

  return (
    <article className="wrap py-10 sm:py-16">
      <a href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><IconBack />All projects</a>

      <header className="mt-8 max-w-3xl">
        {d.label && <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-xs font-medium"><IconAward className="h-3.5 w-3.5 text-accent" />{d.label}</p>}
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{d.name}</h1>
        <p className="mt-4 text-lg text-muted">{d.short_description}</p>
        {d.github && (
          <div className="mt-6">
            <a href={d.github} target="_blank" rel="noopener" className="btn btn-primary"><IconCode />View on GitHub</a>
          </div>
        )}
      </header>

      <div className="mt-10">
        {images.length > 0 ? <Gallery images={images} variant="hero" /> : <div className="overflow-hidden rounded-2xl border border-line"><Placeholder name={d.name} tag={(d.tools || [])[0]} /></div>}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {d.how_it_works && (
          <section>
            <h2 className="eyebrow">How it works</h2>
            <p className="mt-3 text-lg leading-relaxed">{d.how_it_works}</p>
          </section>
        )}
        {(d.tools || []).length > 0 && (
          <section>
            <h2 className="eyebrow">Tools used</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{d.tools.map((t: string, i: number) => <li key={i} className="chip-mono">{t}</li>)}</ul>
          </section>
        )}
      </div>

      {d.video && (
        <section className="mt-12 max-w-4xl">
          <h2 className="eyebrow">Demo video</h2>
          <div className="mt-3"><VideoEmbed url={d.video} title={d.name} /></div>
        </section>
      )}

      {next && (
        <a href={`/projects/${next.data.slug}`} className="card mt-16 flex items-center justify-between p-5 transition-colors hover:border-accent/60">
          <span><span className="eyebrow block">Next project</span><span className="text-lg font-semibold">{next.data.name}</span></span>
          <IconBack className="rotate-180" />
        </a>
      )}
    </article>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProjectBySlug, PROFILE, PROJECTS, SITE_URL } from '@/data/profile';
import { buildProjectJsonLd } from '@/lib/seo';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { ProjectMediaGallery } from '@/components/ProjectMediaGallery';
import { BlueprintLoupe, MagneticWrap } from '@/components/TactilePrimitives';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const url = `${SITE_URL}/projects/${project.slug}`;
  const rawDesc = `${project.tagline} Built by ${PROFILE.name}.`;
  const description = rawDesc.length <= 158 ? rawDesc : `${project.tagline.slice(0, 155).trimEnd()}...`;

  return {
    title: project.title,
    description,
    keywords: project.seoKeywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${project.title} — ${PROFILE.name}`,
      description,
      authors: [PROFILE.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — ${PROFILE.name}`,
      description,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const jsonLd = buildProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="py-12 sm:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-xs text-muted">
          <Link href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" />
            Portfolio
          </Link>
          <span>/</span>
          <Link href="/#work" className="hover:text-ink">
            Work
          </Link>
          <span>/</span>
          <span className="text-ink">SPEC {project.index}</span>
        </nav>

        {/* Header */}
        <header className="border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
            <span className="text-accent">SPEC {project.index}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{project.category}</span>
            <span className="text-muted">·</span>
            <span className="border border-line px-2 py-0.5 text-[10px] text-ink">
              {project.status} ({project.year})
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.links.live && (
              <MagneticWrap>
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-ink bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper transition-opacity hover:opacity-85"
                >
                  Open Live Deployment
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticWrap>
            )}
            {project.links.github && (
              <MagneticWrap>
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink"
                >
                  Inspect Source on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MagneticWrap>
            )}
          </div>
        </header>

        {/* Metrics Grid */}
        <section aria-label="Key specifications" className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-paper p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {m.label}
              </div>
              <div className="mt-1 font-mono text-sm font-medium text-ink">{m.value}</div>
            </div>
          ))}
        </section>

        {/* Live Interface Screenshots (for deployed apps) */}
        {project.screenshots && project.screenshots.length > 0 && (
          <ProjectMediaGallery
            screenshots={project.screenshots}
            liveUrl={project.links.live}
          />
        )}

        {/* Interactive Architecture Diagram */}
        <section aria-labelledby="arch-heading" className="mt-10">
          <h2 id="arch-heading" className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Interactive Architecture Blueprint
          </h2>
          <BlueprintLoupe>
            <ArchitectureDiagram nodes={project.archNodes} title={project.title} />
          </BlueprintLoupe>
        </section>

        {/* Problem & System Design */}
        <section className="mt-10 grid grid-cols-1 gap-8 border-t border-line pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              01 / Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
              {project.problem}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              02 / Architectural Approach
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
              {project.architectureSummary}
            </p>
          </div>
        </section>

        {/* Engineering Decisions */}
        <section className="mt-10 border-t border-line pt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            03 / Engineering Decisions &amp; Verification
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 border border-line bg-surface/40 p-4 text-sm leading-relaxed text-ink"
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tech Stack */}
        <section className="mt-10 border-t border-line pt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Technologies Used
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-line bg-paper px-3 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group border border-line p-4 transition-colors hover:border-ink"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              <ArrowLeft className="h-3 w-3" />
              Previous Spec ({prevProject.index})
            </div>
            <div className="mt-1 font-serif text-lg text-ink group-hover:text-accent">
              {prevProject.title}
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group border border-line p-4 text-left transition-colors hover:border-ink sm:text-right"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              Next Spec ({nextProject.index})
              <ArrowRight className="h-3 w-3" />
            </div>
            <div className="mt-1 font-serif text-lg text-ink group-hover:text-accent">
              {nextProject.title}
            </div>
          </Link>
        </nav>
      </article>
    </>
  );
}

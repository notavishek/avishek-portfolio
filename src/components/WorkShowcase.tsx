'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, ChevronUp, Cpu, Layers } from 'lucide-react';
import { PROJECTS, ProjectItem } from '@/data/profile';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import {
  BlueprintLoupe,
  MagneticWrap,
  OdometerCounter,
  ScrambleText,
} from '@/components/TactilePrimitives';

const FILTERS = [
  { id: 'all', label: 'All (06)' },
  { id: 'systems', label: 'Systems' },
  { id: 'web', label: 'Full-Stack' },
  { id: 'ai', label: 'AI & Research' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

function matchesFilter(project: ProjectItem, filter: FilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'systems') {
    return ['free-otp-service', 'claude-continuity-bridge'].includes(project.slug);
  }
  if (filter === 'web') {
    return ['typeshooter', 'cv-forge', 'mrsl-web-portal'].includes(project.slug);
  }
  if (filter === 'ai') {
    return ['bangla-hate-speech-thesis', 'cv-forge'].includes(project.slug);
  }
  return true;
}

export function WorkShowcase() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [activeOdoIdx, setActiveOdoIdx] = useState<number>(0);

  const visibleProjects = PROJECTS.filter((p) => matchesFilter(p, filter));
  const rowRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Deterministic rAF scroll tracker anchored right below the sticky hood
  // Guarantees smooth 01 -> 02 -> 03 -> 04 -> 05 -> 06 transitions in both directions
  useEffect(() => {
    let raf = 0;

    const updateFromScroll = () => {
      raf = 0;
      const anchorY = 180;
      let chosenIdx: number | null = null;

      for (const project of visibleProjects) {
        const el = rowRefs.current.get(project.slug);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const globalIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
        if (globalIdx < 0) continue;

        if (chosenIdx === null) {
          chosenIdx = globalIdx;
        }
        if (rect.top <= anchorY) {
          chosenIdx = globalIdx;
        }
      }

      // Ensure the final visible project (e.g. SPEC 06) activates cleanly near the bottom
      const lastProject = visibleProjects[visibleProjects.length - 1];
      if (lastProject) {
        const lastEl = rowRefs.current.get(lastProject.slug);
        if (lastEl) {
          const lastRect = lastEl.getBoundingClientRect();
          if (lastRect.top <= window.innerHeight * 0.48 && lastRect.bottom > anchorY) {
            const lastIdx = PROJECTS.findIndex((p) => p.slug === lastProject.slug);
            if (lastIdx >= 0) chosenIdx = lastIdx;
          }
        }
      }

      if (chosenIdx !== null) {
        setActiveOdoIdx(chosenIdx);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [filter, expandedSlug]);

  const activeProject = PROJECTS[activeOdoIdx] ?? PROJECTS[0];

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line py-14 sm:py-20">
      {/* Intro Title (scrolls naturally) */}
      <div className="mb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          01 / SELECTED ENGINEERING WORK
        </p>
        <h2
          id="work-heading"
          className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
        >
          Production systems, tools, and research.
        </h2>
      </div>

      {/* Sticky Work Hood: stays pinned beneath the h-14 masthead until #work ends */}
      <div className="sticky top-14 z-30 border-y border-line bg-paper/95 px-4 py-3 backdrop-blur-sm sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <OdometerCounter activeIndex={activeOdoIdx} total={PROJECTS.length} />
            <span className="hidden h-3.5 w-px bg-line sm:inline-block" aria-hidden="true" />
            <span className="hidden truncate font-serif text-sm text-ink sm:inline-block">
              {activeProject.title}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter projects by domain">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <MagneticWrap key={f.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-ink bg-ink text-paper'
                        : 'border-line bg-paper text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {f.label}
                  </button>
                </MagneticWrap>
              );
            })}
          </div>
        </div>
      </div>

      {/* Spotlight Project Index */}
      <div className="spotlight-index divide-y divide-line border-b border-line">
        {visibleProjects.map((project) => {
          const isExpanded = expandedSlug === project.slug;
          const globalIdx = PROJECTS.findIndex((p) => p.slug === project.slug);

          return (
            <article
              key={project.slug}
              ref={(node) => {
                if (node) rowRefs.current.set(project.slug, node);
                else rowRefs.current.delete(project.slug);
              }}
              data-global-idx={globalIdx}
              data-expanded={isExpanded ? 'true' : 'false'}
              className={`spotlight-row border-l-2 px-4 py-7 sm:px-6 sm:py-9 ${
                isExpanded
                  ? 'border-l-accent bg-surface/25'
                  : 'border-l-transparent hover:border-l-accent hover:bg-surface/25'
              }`}
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Left Index & Metadata */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium text-accent">
                      <ScrambleText text={`SPEC ${project.index}`} />
                    </span>
                    <span className="h-px flex-1 bg-line lg:hidden" />
                    <span className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {project.category}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted/80">{project.year}</p>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-9">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-[26px]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 pt-1">
                      {project.links.live && (
                        <MagneticWrap>
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border border-ink bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paper transition-opacity hover:opacity-85"
                          >
                            Live
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </MagneticWrap>
                      )}
                      {project.links.github && (
                        <MagneticWrap>
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink"
                          >
                            Source
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </MagneticWrap>
                      )}
                    </div>
                  </div>

                  {/* Metrics Bar */}
                  <div className="mt-5 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="bg-paper px-3 py-2.5">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {m.label}
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-medium text-ink">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack + Controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <MagneticWrap>
                        <button
                          type="button"
                          onClick={() => {
                            setExpandedSlug(isExpanded ? null : project.slug);
                            if (globalIdx >= 0) setActiveOdoIdx(globalIdx);
                          }}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent transition-opacity hover:opacity-80"
                        >
                          <Cpu className="h-3.5 w-3.5" />
                          {isExpanded ? 'Hide Architecture' : 'Inspect Architecture'}
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </MagneticWrap>

                      <MagneticWrap>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                        >
                          <Layers className="h-3 w-3" />
                          Full Case Study
                        </Link>
                      </MagneticWrap>
                    </div>
                  </div>

                  {/* H · Folio Curtain Accordion + Cobalt Datum Line + C · Blueprint Loupe */}
                  <div className="folio-curtain" data-open={isExpanded ? 'true' : 'false'}>
                    <div className="overflow-hidden">
                      <div className="mt-5 flex gap-3.5 pt-1">
                        <div className="folio-datum shrink-0" aria-hidden="true" />
                        <div className="min-w-0 flex-1 space-y-4">
                          <BlueprintLoupe>
                            <ArchitectureDiagram nodes={project.archNodes} title={project.title} />
                          </BlueprintLoupe>

                          <div className="grid grid-cols-1 gap-4 border border-line bg-paper p-4 sm:grid-cols-2">
                            <div>
                              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                                Engineering Context
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-ink/90 sm:text-sm">
                                {project.problem}
                              </p>
                            </div>
                            <div>
                              <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                                Key Guarantees
                              </div>
                              <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-ink/90 sm:text-sm">
                                {project.highlights.slice(0, 2).map((h, i) => (
                                  <li key={i} className="flex gap-2">
                                    <span className="font-mono text-accent">—</span>
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

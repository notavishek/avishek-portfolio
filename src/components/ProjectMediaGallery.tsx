'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { ProjectScreenshot } from '@/data/profile';
import { BlueprintLoupe, MagneticWrap } from '@/components/TactilePrimitives';

interface ProjectMediaGalleryProps {
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
}

export function ProjectMediaGallery({ screenshots, liveUrl }: ProjectMediaGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!screenshots.length) return null;

  const current = screenshots[activeIdx] ?? screenshots[0];
  const displayHost = liveUrl ? liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

  return (
    <section aria-labelledby="preview-heading" className="mt-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="preview-heading"
          className="font-mono text-xs uppercase tracking-[0.16em] text-muted"
        >
          Live Interface Preview
        </h2>

        {screenshots.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select project screenshot">
            {screenshots.map((shot, i) => {
              const active = i === activeIdx;
              return (
                <MagneticWrap key={shot.src}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIdx(i)}
                    className={`border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-ink bg-ink text-paper'
                        : 'border-line bg-paper text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    0{i + 1} · {shot.label}
                  </button>
                </MagneticWrap>
              );
            })}
          </div>
        )}
      </div>

      <BlueprintLoupe className="border border-line bg-surface/50">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <span>
            FIG 0{activeIdx + 1} · {current.label}
          </span>
          <div className="flex items-center gap-3">
            {displayHost && <span className="hidden lowercase sm:inline">{displayHost}</span>}
            <a
              href={current.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              Full Size
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="bg-paper p-3 sm:p-4">
          {current.presentation === 'panel' ? (
            <div className="flex items-center justify-center border border-line bg-surface/60 px-4 py-6 sm:py-8">
              <div className="w-full max-w-[417px] overflow-hidden border border-line shadow-lg">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width={current.width ?? 417}
                  height={current.height ?? 565}
                  priority={activeIdx === 0}
                  quality={95}
                  className="block h-auto w-full"
                />
              </div>
            </div>
          ) : (
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-surface">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                priority={activeIdx === 0}
                quality={90}
                sizes="(max-width: 768px) 100vw, 1080px"
                className="object-cover object-top"
              />
            </div>
          )}
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
            {current.caption}
          </p>
        </div>
      </BlueprintLoupe>
    </section>
  );
}

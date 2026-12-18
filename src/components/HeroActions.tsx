'use client';

import Link from 'next/link';
import { ArrowUpRight, Command, FileDown } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { useBriefAssistant } from '@/components/SiteShell';
import { MagneticWrap } from '@/components/TactilePrimitives';

export function HeroActions() {
  const { openBrief } = useBriefAssistant();

  return (
    <div className="mt-8 flex flex-wrap items-center gap-2.5">
      <MagneticWrap>
        <button
          type="button"
          onClick={() => openBrief({ mode: 'ask' })}
          className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-paper transition-opacity hover:opacity-85"
        >
          <Command className="h-3.5 w-3.5" />
          Ask Engineering Brief
        </button>
      </MagneticWrap>

      <MagneticWrap>
        <button
          type="button"
          onClick={() => openBrief({ mode: 'match' })}
          className="inline-flex items-center gap-1.5 border border-accent px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-paper"
        >
          Match Role
        </button>
      </MagneticWrap>

      <MagneticWrap>
        <a
          href={PROFILE.cvPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-line bg-surface/60 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink"
        >
          <FileDown className="h-3.5 w-3.5" />
          CV (PDF)
        </a>
      </MagneticWrap>

      <MagneticWrap>
        <Link
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink"
        >
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </MagneticWrap>

      <MagneticWrap>
        <Link
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </MagneticWrap>
    </div>
  );
}

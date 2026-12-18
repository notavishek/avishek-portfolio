'use client';

import { ArrowRight, Command } from 'lucide-react';
import { useBriefAssistant } from '@/components/SiteShell';
import { MagneticWrap } from '@/components/TactilePrimitives';

const QUICK_PROMPTS = [
  { label: 'API security & testing', prompt: 'How does Avishek engineer API security and automated testing?', mode: 'ask' as const },
  { label: 'Bangla NLP thesis', prompt: 'Summarize Avishek’s tri-lingual Bangla hate speech thesis.', mode: 'ask' as const },
  { label: 'Check Full-Stack SWE fit', prompt: 'Full-Stack Software Engineer with React, Next.js, TypeScript, Node.js, Redis, PostgreSQL, and production testing.', mode: 'match' as const },
];

export function InlineBriefCta() {
  const { openBrief } = useBriefAssistant();

  return (
    <section
      aria-labelledby="brief-section-heading"
      className="border-t border-line py-14 sm:py-20"
    >
      <div className="border border-ink bg-surface/50 p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              04 / INTERACTIVE ENGINEERING BRIEF
            </p>
            <h2
              id="brief-section-heading"
              className="mt-2 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl"
            >
              Evaluating me for a team? Ask about my work or check role alignment.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted">
              A citation-backed AI search over my shipped projects, system architectures,
              and research — strictly factual, accessible anywhere via{' '}
              <kbd className="border border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] text-ink">
                ⌘K
              </kbd>
              .
            </p>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {QUICK_PROMPTS.map((item) => (
              <MagneticWrap key={item.label} className="w-full">
                <button
                  type="button"
                  onClick={() => openBrief({ prompt: item.prompt, mode: item.mode })}
                  className="group flex w-full items-center justify-between border border-line bg-paper px-4 py-3 text-left transition-colors hover:border-ink"
                >
                  <span className="font-mono text-xs text-ink">{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                </button>
              </MagneticWrap>
            ))}

            <MagneticWrap className="mt-1 w-full">
              <button
                type="button"
                onClick={() => openBrief({ mode: 'match' })}
                className="inline-flex w-full items-center justify-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-opacity hover:opacity-85"
              >
                <Command className="h-3.5 w-3.5" />
                Open Role-Fit Matcher
              </button>
            </MagneticWrap>
          </div>
        </div>
      </div>
    </section>
  );
}

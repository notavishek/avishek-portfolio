'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Command } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { LiveClock } from '@/components/LiveClock';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BriefAssistant } from '@/components/BriefAssistant';
import { MagneticWrap, ScrambleText } from '@/components/TactilePrimitives';
import { BrandMark } from '@/components/BrandMark';

interface BriefContextValue {
  openBrief: (opts?: { prompt?: string; mode?: 'ask' | 'match' }) => void;
}

const BriefContext = createContext<BriefContextValue>({
  openBrief: () => {},
});

export function useBriefAssistant() {
  return useContext(BriefContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [briefOpen, setBriefOpen] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState('');
  const [initialMode, setInitialMode] = useState<'ask' | 'match'>('ask');

  const openBrief = (opts?: { prompt?: string; mode?: 'ask' | 'match' }) => {
    setInitialPrompt(opts?.prompt ?? '');
    setInitialMode(opts?.mode ?? 'ask');
    setBriefOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setBriefOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <BriefContext.Provider value={{ openBrief }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-ink focus:bg-paper focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs"
      >
        Skip to main content
      </a>

      {/* Sticky Editorial Masthead */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
            >
              <BrandMark className="h-6 w-6 shrink-0" />
              <ScrambleText text="AVISHEK DAS" />
            </Link>
            <span className="hidden h-3.5 w-px bg-line sm:inline-block" aria-hidden="true" />
            <div className="hidden sm:block">
              <LiveClock />
            </div>
          </div>

          <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/#work"
              className="hidden font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink md:inline-block"
            >
              Work
            </Link>
            <Link
              href="/#experience"
              className="hidden font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink md:inline-block"
            >
              Experience
            </Link>
            <Link
              href="/cv"
              className="font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-ink"
            >
              CV
            </Link>

            <MagneticWrap>
              <button
                type="button"
                onClick={() => openBrief({ mode: 'ask' })}
                className="inline-flex h-8 items-center gap-2 border border-line bg-surface/60 px-2.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                aria-label="Open AI Engineering Brief command palette"
              >
                <Command className="h-3 w-3 text-accent" />
                <span className="hidden sm:inline">Ask Brief</span>
                <kbd className="border border-line bg-paper px-1 py-0.5 text-[10px] text-muted">
                  ⌘K
                </kbd>
              </button>
            </MagneticWrap>

            <MagneticWrap>
              <ThemeToggle />
            </MagneticWrap>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8">
        {children}
      </main>

      {/* Editorial Colophon Footer */}
      <footer className="mt-16 border-t border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <p className="font-serif text-xl text-ink">{PROFILE.name}</p>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted">
                {PROFILE.headline} · {PROFILE.location}. Engineered for clarity, speed, and clean search indexing at{' '}
                <span className="font-mono text-ink">avishek.ami.bd</span>.
              </p>
              <p className="mt-3 font-mono text-[11px] text-accent">
                &ldquo;{PROFILE.motto}&rdquo;
              </p>
            </div>

            <div className="sm:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Directory
              </p>
              <ul className="mt-3 space-y-2 font-mono text-xs text-ink">
                <li>
                  <Link href="/#work" className="hover:text-accent">
                    Selected Work
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="hover:text-accent">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/cv" className="hover:text-accent">
                    CV / Resume
                  </Link>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Channels
              </p>
              <ul className="mt-3 space-y-2 font-mono text-xs text-ink">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    Email <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    LinkedIn <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.qbitkernels}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    QbitKernels <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 font-mono text-[11px] text-muted">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>BUILT WITH NEXT.JS · DEPLOYED ON VERCEL</span>
          </div>
        </div>
      </footer>

      <BriefAssistant
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        initialPrompt={initialPrompt}
        initialMode={initialMode}
      />
    </BriefContext.Provider>
  );
}

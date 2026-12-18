'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Command, FileText, Loader2, X } from 'lucide-react';

interface Citation {
  label: string;
  href: string;
  external?: boolean;
}

interface AskResult {
  answer: string;
  bullets?: string[];
  citations: Citation[];
  engine: 'llm' | 'grounded-local';
  provider?: string;
}

const SUGGESTED_QUESTIONS = [
  'How does Avishek engineer API security and testing?',
  'Explain his Bangla hate speech NLP thesis.',
  'What did he build in Claude Continuity Bridge?',
  'What is his role and public delivery at QbitKernels?',
];

const ROLE_PRESETS = [
  {
    label: 'Full-Stack SWE (React / Node)',
    jd: 'Looking for a Full-Stack Software Engineer experienced in React, Next.js, TypeScript, Node.js, REST APIs, Redis/PostgreSQL, automated testing, and shipping production web apps.',
  },
  {
    label: 'Backend & Security Engineer',
    jd: 'Seeking a Backend Engineer strong in Node.js, Express, serverless microservices, cryptographic authentication, rate limiting, security headers, Redis caching, and clean automated testing.',
  },
  {
    label: 'Applied AI / NLP Engineer',
    jd: 'Hiring an Applied AI / ML Engineer with PyTorch, Hugging Face Transformers, multilingual dataset curation, LLM API integration, and end-to-end product engineering skills.',
  },
];

interface BriefAssistantProps {
  open: boolean;
  onClose: () => void;
  initialPrompt?: string;
  initialMode?: 'ask' | 'match';
}

export function BriefAssistant({
  open,
  onClose,
  initialPrompt = '',
  initialMode = 'ask',
}: BriefAssistantProps) {
  const [mode, setMode] = useState<'ask' | 'match'>(initialMode);
  const [input, setInput] = useState(initialPrompt);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const handleClose = useCallback(() => {
    setInput('');
    setResult(null);
    setError(null);
    setLoading(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setInput(initialPrompt || '');
      setResult(null);
      setError(null);
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setInput('');
      setResult(null);
      setError(null);
      setLoading(false);
    }
  }, [open, initialPrompt, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

  const submitQuery = async (queryText?: string, targetMode?: 'ask' | 'match') => {
    const q = (queryText ?? input).trim();
    const activeMode = targetMode ?? mode;
    if (!q || loading) return;

    setInput(q);
    setMode(activeMode);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, mode: activeMode }),
      });
      if (!res.ok) {
        throw new Error('Could not process brief request.');
      }
      const data: AskResult = await res.json();
      setResult(data);
    } catch {
      setError('Unable to reach the engineering brief right now. Try again or inspect the CV directly.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-12 backdrop-blur-[2px] sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
    >
      <div className="w-full max-w-2xl border border-ink bg-paper shadow-2xl">
        {/* Top Bar with explicit Close button */}
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Command className="h-3.5 w-3.5 text-accent" />
            <h2 id="brief-modal-title" className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink">
              Engineering Brief
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Engineering Brief dialog"
            className="inline-flex items-center gap-1.5 border border-line bg-surface/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-surface"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="flex border-b border-line bg-surface/50 px-5 pt-2">
          <button
            type="button"
            onClick={() => {
              setMode('ask');
              setResult(null);
              setError(null);
            }}
            className={`border-b-2 px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              mode === 'ask'
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            Ask About Me
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('match');
              setResult(null);
              setError(null);
            }}
            className={`border-b-2 px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              mode === 'match'
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            Recruiter Role-Fit Matcher
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto p-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuery();
            }}
          >
            <label htmlFor="brief-input" className="block font-mono text-[11px] uppercase tracking-wider text-muted">
              {mode === 'ask'
                ? 'Ask about Avishek’s projects, tech stack, thesis, or availability'
                : 'Paste a job description or required stack to evaluate concrete alignment'}
            </label>
            <div className="mt-2 flex flex-col gap-2">
              <textarea
                ref={inputRef}
                id="brief-input"
                name="briefQuery"
                rows={mode === 'match' ? 3 : 2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    submitQuery();
                  }
                }}
                placeholder={
                  mode === 'ask'
                    ? 'e.g. How did Avishek architect Free OTP Service security?'
                    : 'Paste a role summary or tech requirements (e.g. Node.js, React, Redis, PyTorch)...'
                }
                className="w-full resize-none border border-line bg-surface/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-muted">
                  Grounded in public GitHub, CV, and verified portfolio records.
                </span>
                <div className="flex items-center gap-2">
                  {(input.trim() || result) && (
                    <button
                      type="button"
                      onClick={() => {
                        setInput('');
                        setResult(null);
                        setError(null);
                        inputRef.current?.focus();
                      }}
                      className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="inline-flex items-center gap-1.5 border border-ink bg-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paper transition-opacity hover:opacity-85 disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Analyzing
                      </>
                    ) : (
                      <>
                        {mode === 'ask' ? 'Search' : 'Evaluate Fit'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Presets */}
          {!result && !loading && (
            <div className="mt-5 border-t border-line pt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {mode === 'ask' ? 'Suggested Questions' : 'Sample Role Profiles'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {mode === 'ask'
                  ? SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => submitQuery(q, 'ask')}
                        className="border border-line bg-surface/40 px-3 py-1.5 text-left text-xs text-ink transition-colors hover:border-ink hover:bg-surface"
                      >
                        {q}
                      </button>
                    ))
                  : ROLE_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => submitQuery(preset.jd, 'match')}
                        className="border border-line bg-surface/40 px-3 py-1.5 text-left font-mono text-[11px] text-ink transition-colors hover:border-ink hover:bg-surface"
                      >
                        {preset.label}
                      </button>
                    ))}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 border border-red-400/50 bg-red-500/5 p-3 text-xs text-ink">
              {error}
            </div>
          )}

          {/* Output */}
          {result && (
            <div className="mt-5 border border-line bg-surface/40 p-4">
              <div className="mb-2.5 flex items-center justify-between border-b border-line pb-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {mode === 'match' ? 'Technical Alignment Brief' : 'Verified Profile Response'}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {result.engine === 'llm' ? `LLM · ${result.provider}` : 'Profile Index · Instant'}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-ink">{result.answer}</p>

              {result.bullets && result.bullets.length > 0 && (
                <ul className="mt-3 space-y-1.5 border-t border-line/70 pt-3 text-xs leading-relaxed text-ink/90 sm:text-sm">
                  {result.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="font-mono text-accent">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {result.citations.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line/70 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    Sources:
                  </span>
                  {result.citations.map((c) =>
                    c.external ? (
                      <a
                        key={c.href}
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                      >
                        {c.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={handleClose}
                        className="inline-flex items-center gap-1 border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-accent transition-colors hover:border-accent"
                      >
                        <FileText className="h-3 w-3" />
                        {c.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

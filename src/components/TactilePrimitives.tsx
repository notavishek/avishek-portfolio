'use client';

import { useCallback, useRef, useState } from 'react';

/* ============================================================================
   C · Blueprint Grid Loupe + Corner Registration Brackets
============================================================================ */
export function BlueprintLoupe({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = gridRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty('--lx', `${e.clientX - r.left}px`);
    el.style.setProperty('--ly', `${e.clientY - r.top}px`);
  };

  const onLeave = () => {
    const el = gridRef.current;
    if (!el) return;
    el.style.setProperty('--lx', '-260px');
    el.style.setProperty('--ly', '-260px');
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`loupe-host relative ${className}`}
    >
      <div
        ref={gridRef}
        aria-hidden="true"
        className="loupe-grid pointer-events-none absolute inset-0"
      />
      <span aria-hidden="true" className="reg-bracket -left-px -top-px border-l-[1.5px] border-t-[1.5px]" />
      <span aria-hidden="true" className="reg-bracket -right-px -top-px border-r-[1.5px] border-t-[1.5px]" />
      <span aria-hidden="true" className="reg-bracket -bottom-px -left-px border-b-[1.5px] border-l-[1.5px]" />
      <span aria-hidden="true" className="reg-bracket -bottom-px -right-px border-b-[1.5px] border-r-[1.5px]" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ============================================================================
   D · Split-Flap Mechanical Text Settle
============================================================================ */
const GLYPHS = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function ScrambleText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const trigger = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (timerRef.current) window.clearInterval(timerRef.current);
    let step = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ' || ch === '·' || ch === '/' || ch === '-') return ch;
            return i < step ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      step += 1.4;
      if (step > text.length) {
        setDisplay(text);
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, 20);
  }, [text]);

  return (
    <span onMouseEnter={trigger} className={className}>
      {display}
    </span>
  );
}

/* ============================================================================
   D · Subtle Magnetic Control Wrapper
============================================================================ */
export function MagneticWrap({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.22;
    const dy = (e.clientY - r.top - r.height / 2) * 0.26;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`magnetic-wrap ${className}`}>
      {children}
    </div>
  );
}

/* ============================================================================
   J · Tactile Editorial Copy Stamp Row
============================================================================ */
export function CopyStampRow({
  label,
  value,
  copyValue,
}: {
  label: string;
  value: string;
  copyValue?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue ?? value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Click to copy ${label.toLowerCase()}`}
      className="group flex w-full items-baseline justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-paper/70"
    >
      <span className="text-[10px] uppercase tracking-wider text-muted">{label}</span>
      <span
        className={`text-right transition-colors ${
          copied ? 'font-medium text-emerald-700 dark:text-emerald-400' : 'text-accent group-hover:underline'
        }`}
      >
        {copied ? 'COPIED ✓' : value}
      </span>
    </button>
  );
}

/* ============================================================================
   P · Vertical Mechanical Odometer Index Counter
============================================================================ */
export function OdometerCounter({
  activeIndex,
  total,
}: {
  activeIndex: number;
  total: number;
}) {
  const safeIdx = Math.max(0, Math.min(total - 1, activeIndex));
  const digits = Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));

  return (
    <div
      className="inline-flex items-baseline gap-1.5 font-mono text-xs text-muted select-none"
      aria-label={`Viewing specification ${safeIdx + 1} of ${total}`}
    >
      <span className="text-[10px] uppercase tracking-wider">SPEC</span>
      <div className="h-[26px] overflow-hidden">
        <div
          className="odometer-drum font-serif text-[22px] leading-[26px] text-accent"
          style={{ transform: `translateY(${-safeIdx * 26}px)` }}
        >
          {digits.map((d) => (
            <div key={d} className="h-[26px] leading-[26px]">
              {d}
            </div>
          ))}
        </div>
      </div>
      <span className="text-[11px] text-muted/80">/ {String(total).padStart(2, '0')}</span>
    </div>
  );
}

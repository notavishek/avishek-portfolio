import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">404 · NOT FOUND</p>
      <h1 className="mt-3 font-serif text-4xl text-ink">Page not in this monograph.</h1>
      <p className="mt-3 text-sm text-muted">
        The requested route does not exist on avishek.ami.bd.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Return to Portfolio
      </Link>
    </section>
  );
}

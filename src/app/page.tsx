import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, SKILLS } from '@/data/profile';
import { buildHomeJsonLd } from '@/lib/seo';
import { HeroActions } from '@/components/HeroActions';
import { WorkShowcase } from '@/components/WorkShowcase';
import { InlineBriefCta } from '@/components/InlineBriefCta';
import { BlueprintLoupe, CopyStampRow } from '@/components/TactilePrimitives';

export default function HomePage() {
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO MASTHEAD */}
      <section className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Monograph Statement */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
              <span>FOLIO 2026 · SOFTWARE ENGINEER · CHATTOGRAM, BD</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[58px]">
              Engineering systems with{' '}
              <em className="italic text-accent">precision</em>, restraint, and zero bloat.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
              I’m <strong className="font-medium text-ink">{PROFILE.name}</strong> (
              <span className="font-mono text-sm text-ink">@{PROFILE.handle}</span>), Co-Founder
              &amp; Software Engineer at{' '}
              <a
                href={PROFILE.links.qbitkernels}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
              >
                QbitKernels
              </a>
              . I build full-stack web platforms, security-hardened microservices, browser extension
              internals, and multilingual NLP models designed to hold up in production.
            </p>

            <HeroActions />
          </div>

          {/* Right Archival Spec Ledger with C (Blueprint Loupe) + J (Tactile Copy Stamp) */}
          <aside
            aria-label="Engineer profile specification"
            className="lg:col-span-4"
          >
            <BlueprintLoupe className="border border-line bg-surface/50">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  PROFILE · SPEC 00
                </span>
                <span className="font-mono text-[10px] text-accent">VERIFIED</span>
              </div>
              <div className="border-b border-line bg-paper p-3">
                <div className="relative aspect-[5/4] w-full overflow-hidden border border-line bg-surface">
                  <Image
                    src={PROFILE.photoPath}
                    alt={`${PROFILE.name} — ${PROFILE.headline}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-[50%_18%] contrast-[1.03]"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
                  <span>FIG 00 · PORTRAIT</span>
                  <span>CHATTOGRAM, BD</span>
                </div>
              </div>
              <dl className="divide-y divide-line font-mono text-xs">
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-wider text-muted">Status</dt>
                  <dd className="text-right text-ink">Open · Remote / NA</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-wider text-muted">Role</dt>
                  <dd className="text-right text-ink">Co-Founder, QbitKernels</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-wider text-muted">Degree</dt>
                  <dd className="text-right text-ink">B.Sc. CSE · IIUC (2025)</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-wider text-muted">Credential</dt>
                  <dd className="text-right text-ink">EDGE ML · IICT CUET</dd>
                </div>
                <div>
                  <CopyStampRow label="Email" value={PROFILE.email} />
                </div>
                <div>
                  <CopyStampRow label="Phone" value={PROFILE.phone} />
                </div>
                <div className="bg-paper/60 px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-wider text-muted">Ethos</dt>
                  <dd className="mt-1 text-ink">&ldquo;{PROFILE.motto}&rdquo;</dd>
                </div>
              </dl>
            </BlueprintLoupe>
          </aside>
        </div>
      </section>

      {/* 01 / SELECTED ENGINEERING WORK */}
      <WorkShowcase />

      {/* 02 / EXPERIENCE & EDUCATION */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-t border-line py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              02 / EXPERIENCE
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink"
            >
              Leadership &amp; studio delivery.
            </h2>

            <div className="mt-8 space-y-6">
              {EXPERIENCE.map((exp) => (
                <BlueprintLoupe key={exp.organization} className="border border-line bg-surface/40 p-6">
                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-medium text-ink">{exp.role}</h3>
                      <time className="font-mono text-[11px] text-accent">{exp.period}</time>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                      <a
                        href={exp.orgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                      >
                        {exp.organization}
                      </a>
                      <span>·</span>
                      <span>{exp.location}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink/90">{exp.summary}</p>

                    <ul className="mt-4 space-y-2.5 border-t border-line pt-4 text-xs leading-relaxed text-muted sm:text-sm">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span className="font-mono text-accent">—</span>
                          <span className="text-ink/90">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                      <a
                        href={exp.featuredLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-accent hover:underline"
                      >
                        Public Launch: {exp.featuredLink.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <Link
                        href="/projects/mrsl-web-portal"
                        className="font-mono text-[11px] uppercase tracking-wider text-muted hover:text-ink"
                      >
                        Case Study →
                      </Link>
                    </div>
                  </article>
                </BlueprintLoupe>
              ))}
            </div>
          </div>

          {/* Education & Certification Column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              02B / EDUCATION &amp; CREDENTIALS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink">
              Academic foundation &amp; ML training.
            </h2>

            <div className="mt-8 space-y-6">
              <BlueprintLoupe className="border border-line bg-paper p-6">
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-ink">{EDUCATION.degree}</h3>
                    <time className="font-mono text-[11px] text-accent">{EDUCATION.period}</time>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {EDUCATION.institution} · {EDUCATION.location}
                  </p>

                  <div className="mt-4 border-t border-line pt-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Undergraduate Thesis
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink">{EDUCATION.thesisTitle}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {EDUCATION.thesisSummary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <Link
                        href="/projects/bangla-hate-speech-thesis"
                        className="font-mono text-[11px] uppercase tracking-wider text-accent hover:underline"
                      >
                        Read Thesis Breakdown →
                      </Link>
                      <a
                        href={EDUCATION.thesisRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-ink"
                      >
                        Repository <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              </BlueprintLoupe>

              {CERTIFICATIONS.map((cert) => (
                <BlueprintLoupe key={cert.credentialId} className="border border-line bg-surface/40 p-6">
                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-accent" />
                        <h3 className="font-serif text-lg font-medium text-ink">{cert.title}</h3>
                      </div>
                      <time className="font-mono text-[11px] text-muted">{cert.issued}</time>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {cert.issuer} — Conducted by <strong className="text-ink">{cert.conductedBy}</strong> ({cert.duration}).
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[11px]">
                      <span className="text-muted">ID: {cert.credentialId}</span>
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        Verify PDF Credential
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </article>
                </BlueprintLoupe>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / TECHNICAL CAPABILITY LEDGER */}
      <section aria-labelledby="skills-heading" className="border-t border-line py-14 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          03 / TECHNICAL INVENTORY
        </p>
        <h2
          id="skills-heading"
          className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
        >
          Tools I ship with in production.
        </h2>

        <div className="mt-8 divide-y divide-line border-y border-line">
          {SKILLS.map((row) => (
            <div
              key={row.group}
              className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="font-mono text-xs font-medium uppercase tracking-wider text-accent sm:col-span-3">
                {row.group}
              </div>
              <div className="flex flex-wrap gap-x-2 gap-y-1.5 sm:col-span-9">
                {row.items.map((item) => (
                  <span
                    key={item}
                    className="border border-line bg-paper px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 / INTERACTIVE AI BRIEF CTA */}
      <InlineBriefCta />
    </>
  );
}

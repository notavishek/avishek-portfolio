import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, FileDown } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SITE_URL, SKILLS } from '@/data/profile';
import { buildCvJsonLd } from '@/lib/seo';
import { MagneticWrap } from '@/components/TactilePrimitives';

export const metadata: Metadata = {
  title: 'CV / Resume',
  description:
    'Software Engineer CV and downloadable PDF resume for Avishek Das — Co-Founder at QbitKernels, B.Sc. CSE (IIUC), full-stack, systems & applied AI.',
  alternates: { canonical: `${SITE_URL}/cv` },
  openGraph: {
    type: 'profile',
    url: `${SITE_URL}/cv`,
    title: `CV / Resume — ${PROFILE.name}`,
    description:
      'Software Engineer CV and downloadable PDF resume for Avishek Das — Full-Stack, Backend Systems, and Applied AI.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `CV / Resume — ${PROFILE.name}`,
    description:
      'Software Engineer CV and downloadable PDF resume for Avishek Das — Full-Stack, Backend Systems, and Applied AI.',
  },
};

export default function CvPage() {
  const jsonLd = buildCvJsonLd();
  const cvSlugs = ['free-otp-service', 'claude-continuity-bridge', 'cv-forge', 'typeshooter'];
  const featuredCvProjects = cvSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink">
            Curriculum Vitae
          </h1>
          <p className="mt-1 font-mono text-xs text-muted">
            Single-page LaTeX resume · Web mirror &amp; PDF download
          </p>
        </div>

        <MagneticWrap>
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-opacity hover:opacity-85"
          >
            <FileDown className="h-4 w-4" />
            Download PDF
          </a>
        </MagneticWrap>
      </div>

      {/* Clean Monograph Sheet */}
      <div className="border border-line bg-paper p-6 sm:p-10">
        {/* Header */}
        <header className="border-b border-line pb-6 text-center">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
            {PROFILE.name.toUpperCase()}
          </h2>
          <p className="mt-2 font-mono text-xs text-muted">
            {PROFILE.location} |{' '}
            <a href={`mailto:${PROFILE.email}`} className="text-accent hover:underline">
              {PROFILE.email}
            </a>
          </p>
          <p className="mt-1 font-mono text-xs text-muted">
            <a href={PROFILE.siteUrl} className="text-accent hover:underline">
              avishek.ami.bd
            </a>{' '}
            |{' '}
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              github.com/{PROFILE.handle}
            </a>{' '}
            |{' '}
            <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              linkedin.com/in/avishek-das-234247277
            </a>{' '}
            |{' '}
            <a href={PROFILE.links.qbitkernels} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              qbitkernels.com
            </a>
          </p>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h3 className="border-b border-line pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Summary
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink/90">{PROFILE.about}</p>
        </section>

        {/* Education */}
        <section className="mt-7">
          <h3 className="border-b border-line pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Education
          </h3>
          <div className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold text-ink">{EDUCATION.institution}</span>
              <span className="font-mono text-xs text-muted">{EDUCATION.period}</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs italic text-muted">
              <span>{EDUCATION.degree}</span>
              <span>{EDUCATION.location}</span>
            </div>
            <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-ink/90">
              <li>
                <strong>Undergraduate Thesis — {EDUCATION.thesisTitle}:</strong> {EDUCATION.thesisSummary}
              </li>
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section className="mt-7">
          <h3 className="border-b border-line pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Experience
          </h3>
          {EXPERIENCE.map((exp) => (
            <div key={exp.organization} className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-ink">{exp.role}</span>
                <span className="font-mono text-xs text-muted">{exp.period}</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs italic text-muted">
                <span>
                  {exp.organization} (
                  <a
                    href={exp.orgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="not-italic font-mono text-accent hover:underline"
                  >
                    {exp.orgUrl.replace('https://', '')}
                  </a>
                  )
                </span>
                <span>{exp.location}</span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/90">
                {exp.highlights.map((h, i) => (
                  <li key={i}>
                    {h.includes('mrsl.iiuc.ac.bd') ? (
                      <>
                        {h.split('mrsl.iiuc.ac.bd')[0]}
                        <a
                          href={exp.featuredLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-accent hover:underline"
                        >
                          mrsl.iiuc.ac.bd
                        </a>
                        {h.split('mrsl.iiuc.ac.bd')[1]}
                      </>
                    ) : (
                      h
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-2.5 flex flex-wrap items-center gap-4 pl-5 font-mono text-xs text-accent">
                <a
                  href={exp.featuredLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:underline"
                >
                  {exp.featuredLink.label} (Live) <ArrowUpRight className="h-3 w-3" />
                </a>
                <Link
                  href="/projects/mrsl-web-portal"
                  className="text-muted hover:text-ink hover:underline"
                >
                  Case Study →
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section className="mt-7">
          <h3 className="border-b border-line pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Selected Projects
          </h3>
          <div className="mt-3 space-y-5">
            {featuredCvProjects.map((p) => (
              <div key={p.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <Link href={`/projects/${p.slug}`} className="font-semibold text-ink hover:text-accent">
                      {p.title}
                    </Link>
                    <span className="ml-2 font-mono text-xs text-muted">
                      | {p.stack.slice(0, 5).join(', ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs text-accent">
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:underline">
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {p.links.github && (
                      <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:underline">
                        GitHub <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/90">
                  {p.highlights.slice(0, 2).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-7">
          <h3 className="border-b border-line pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Technical Skills
          </h3>
          <div className="mt-3 space-y-1.5 text-sm">
            {SKILLS.map((s) => (
              <p key={s.group} className="leading-relaxed text-ink/90">
                <strong className="font-semibold text-ink">{s.group}:</strong> {s.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-7">
          <h3 className="border-b border-line pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Certifications
          </h3>
          {CERTIFICATIONS.map((c) => (
            <div key={c.credentialId} className="mt-3 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-ink">
                  {c.title} — <span className="font-normal italic text-muted">{c.issuer} ({c.conductedBy})</span>
                </span>
                <span className="font-mono text-xs text-muted">{c.issued}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                <span>{c.duration} | Credential ID: {c.credentialId}</span>
                <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  Verify Credential ↗
                </a>
              </div>
            </div>
          ))}
        </section>
      </div>
    </article>
    </>
  );
}

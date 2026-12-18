import { NextResponse } from 'next/server';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILLS } from '@/data/profile';

interface Citation {
  label: string;
  href: string;
  external?: boolean;
}

interface AskResponse {
  answer: string;
  bullets: string[];
  citations: Citation[];
  engine: 'llm' | 'grounded-local';
  provider?: string;
}

function buildDossierContext(): string {
  const projectBlock = PROJECTS.map(
    (p) =>
      `- ${p.title} (slug: /projects/${p.slug}, ${p.year}, ${p.category}): ${p.summary} Stack: ${p.stack.join(', ')}. Highlights: ${p.highlights.join(' ')}`
  ).join('\n');

  const skillsBlock = SKILLS.map((s) => `${s.group}: ${s.items.join(', ')}`).join('\n');

  return `
PERSON: ${PROFILE.name} (@${PROFILE.handle})
ROLE: ${PROFILE.headline}
LOCATION: ${PROFILE.location}
EMAIL: ${PROFILE.email} | PHONE: ${PROFILE.phone}
AVAILABILITY: ${PROFILE.availability}
ABOUT: ${PROFILE.about}

EXPERIENCE:
- ${EXPERIENCE[0].role} at ${EXPERIENCE[0].organization} (${EXPERIENCE[0].period}, ${EXPERIENCE[0].location}): ${EXPERIENCE[0].summary}
  Highlights: ${EXPERIENCE[0].highlights.join(' ')}
  STRICT RULE: Only mention MRSL Web Portal (https://mrsl.iiuc.ac.bd) as a QbitKernels client project. Never invent or disclose any other QbitKernels clients.

EDUCATION:
- ${EDUCATION.degree}, ${EDUCATION.institution} (${EDUCATION.period}). Do NOT mention or speculate on CGPA.
- Thesis: ${EDUCATION.thesisTitle} (Supervisor: ${EDUCATION.thesisSupervisor}) — ${EDUCATION.thesisSummary}

CERTIFICATION:
- ${CERTIFICATIONS[0].title} — ${CERTIFICATIONS[0].issuer}, conducted by ${CERTIFICATIONS[0].conductedBy} (${CERTIFICATIONS[0].issued}, ${CERTIFICATIONS[0].duration}, ID: ${CERTIFICATIONS[0].credentialId}).

SKILLS:
${skillsBlock}

PROJECTS:
${projectBlock}
`.trim();
}

function selectCitations(query: string, mode: 'ask' | 'match'): Citation[] {
  const q = query.toLowerCase();
  const cites: Citation[] = [];

  for (const p of PROJECTS) {
    const haystack = `${p.title} ${p.tagline} ${p.category} ${p.stack.join(' ')} ${p.highlights.join(' ')}`.toLowerCase();
    const tokens = q.split(/[^a-z0-9+#.]+/).filter((t) => t.length >= 3);
    const hits = tokens.filter((t) => haystack.includes(t)).length;
    if (hits >= 1) {
      cites.push({ label: p.title, href: `/projects/${p.slug}` });
    }
  }

  if (mode === 'match' || q.includes('cv') || q.includes('resume') || q.includes('hire') || cites.length === 0) {
    cites.push({ label: 'CV / Resume', href: '/cv' });
  }

  // Deduplicate and cap at 4
  const seen = new Set<string>();
  return cites.filter((c) => {
    if (seen.has(c.href)) return false;
    seen.add(c.href);
    return true;
  }).slice(0, 4);
}

function deterministicGroundedAnswer(query: string, mode: 'ask' | 'match'): AskResponse {
  const q = query.toLowerCase();
  const citations = selectCitations(query, mode);

  if (mode === 'match') {
    const matchedProjects = PROJECTS.map((p) => {
      const hay = `${p.title} ${p.category} ${p.stack.join(' ')} ${p.summary} ${p.highlights.join(' ')}`.toLowerCase();
      const terms = q.split(/[^a-z0-9+#.]+/).filter((t) => t.length >= 2);
      const score = terms.reduce((acc, term) => (hay.includes(term) ? acc + 1 : acc), 0);
      return { project: p, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const topBullets = matchedProjects.map(
      ({ project }) =>
        `${project.title} (${project.stack.slice(0, 4).join(', ')}): ${project.tagline}`
    );

    topBullets.push(
      `Production studio experience as Co-Founder & Software Engineer at QbitKernels (${EXPERIENCE[0].period}), including delivering the live MRSL Web Portal (mrsl.iiuc.ac.bd), plus a B.Sc. in CSE from IIUC and 80-hour EDGE/CUET ML certification.`
    );

    return {
      answer:
        'Avishek aligns strongly across full-stack web engineering, secure backend architecture, browser/systems internals, and applied AI/NLP. Below are the most directly relevant shipped proofs matching your criteria:',
      bullets: topBullets,
      citations: [
        ...matchedProjects.map(({ project }) => ({ label: project.title, href: `/projects/${project.slug}` })),
        { label: 'CV / Resume', href: '/cv' },
      ].slice(0, 4),
      engine: 'grounded-local',
    };
  }

  if (/\b(claude|bridge|extension|sse|chrome|handoff)\b/.test(q)) {
    const bridge = PROJECTS.find((p) => p.slug === 'claude-continuity-bridge')!;
    return {
      answer: bridge.summary,
      bullets: bridge.highlights,
      citations: [
        { label: bridge.title, href: `/projects/${bridge.slug}` },
        { label: 'GitHub Repository', href: bridge.links.github!, external: true },
      ],
      engine: 'grounded-local',
    };
  }

  if (/\b(typeshooter|game|canvas|supabase|realtime|multiplayer)\b/.test(q)) {
    const ts = PROJECTS.find((p) => p.slug === 'typeshooter')!;
    return {
      answer: ts.summary,
      bullets: ts.highlights,
      citations: [
        { label: ts.title, href: `/projects/${ts.slug}` },
        { label: 'Play Live', href: ts.links.live!, external: true },
      ],
      engine: 'grounded-local',
    };
  }

  if (/\b(cv forge|cv-forge|latex|vue)\b/.test(q)) {
    const cvf = PROJECTS.find((p) => p.slug === 'cv-forge')!;
    return {
      answer: cvf.summary,
      bullets: cvf.highlights,
      citations: [
        { label: cvf.title, href: `/projects/${cvf.slug}` },
        { label: 'CV Forge Live', href: cvf.links.live!, external: true },
      ],
      engine: 'grounded-local',
    };
  }

  if (/\b(qbit|qbitkernels|mrsl|experience|studio|company)\b/.test(q)) {
    const mrsl = PROJECTS.find((p) => p.slug === 'mrsl-web-portal')!;
    return {
      answer: `${PROFILE.name} is ${EXPERIENCE[0].role} at ${EXPERIENCE[0].organization} (${EXPERIENCE[0].period}, ${EXPERIENCE[0].location}). ${EXPERIENCE[0].summary}`,
      bullets: [...EXPERIENCE[0].highlights],
      citations: [
        { label: mrsl.title, href: `/projects/${mrsl.slug}` },
        { label: 'MRSL Live Portal', href: mrsl.links.live!, external: true },
        { label: 'QbitKernels', href: PROFILE.links.qbitkernels, external: true },
      ],
      engine: 'grounded-local',
    };
  }

  if (/\b(security|otp|hmac|test|testing|auth|redis|lockout)\b/.test(q)) {
    const otp = PROJECTS.find((p) => p.slug === 'free-otp-service')!;
    const bridge = PROJECTS.find((p) => p.slug === 'claude-continuity-bridge')!;
    return {
      answer:
        'Avishek treats security and automated verification as core architecture rather than afterthoughts — demonstrated most clearly in Free OTP Service and Claude Continuity Bridge.',
      bullets: [
        ...otp.highlights.slice(0, 3),
        bridge.highlights[3],
      ],
      citations: [
        { label: otp.title, href: `/projects/${otp.slug}` },
        { label: bridge.title, href: `/projects/${bridge.slug}` },
        { label: 'Free OTP Live', href: otp.links.live!, external: true },
      ],
      engine: 'grounded-local',
    };
  }

  if (/\b(thesis|nlp|ai|ml|hate|roberta|pytorch|bangla|banglish|edge|cuet)\b/.test(q)) {
    const thesis = PROJECTS.find((p) => p.slug === 'bangla-hate-speech-thesis')!;
    return {
      answer:
        'Avishek combines practical software engineering with applied NLP research — culminating in a 90,710-sample tri-lingual Transformer thesis and an 80-hour EDGE/CUET Machine Learning with Python credential.',
      bullets: [
        ...thesis.highlights.slice(0, 3),
        `Certification: ${CERTIFICATIONS[0].title} (${CERTIFICATIONS[0].duration}, conducted by ${CERTIFICATIONS[0].conductedBy}, ID: ${CERTIFICATIONS[0].credentialId}).`,
      ],
      citations: [
        { label: thesis.title, href: `/projects/${thesis.slug}` },
        { label: 'CV Forge (LLM Assist)', href: '/projects/cv-forge' },
        { label: 'Verify EDGE Certificate', href: CERTIFICATIONS[0].verifyUrl, external: true },
      ],
      engine: 'grounded-local',
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('available') || q.includes('location') || q.includes('email')) {
    return {
      answer: `Avishek Das is based in ${PROFILE.location} and is ${PROFILE.availability.toLowerCase()}. You can reach him directly via email or inspect his PDF CV.`,
      bullets: [
        `Email: ${PROFILE.email} · Phone: ${PROFILE.phone}`,
        `GitHub: github.com/${PROFILE.handle} · LinkedIn: linkedin.com/in/avishek-das-234247277`,
        `Education: ${EDUCATION.degree}, ${EDUCATION.institution} (${EDUCATION.period})`,
      ],
      citations: [
        { label: 'CV / Resume', href: '/cv' },
      ],
      engine: 'grounded-local',
    };
  }

  return {
    answer: PROFILE.about,
    bullets: [
      `Experience: ${EXPERIENCE[0].role} at ${EXPERIENCE[0].organization} (${EXPERIENCE[0].period}) — delivered MRSL Web Portal (mrsl.iiuc.ac.bd).`,
      'Flagship builds: Free OTP Service (Express 5 + Redis + 25 tests), Claude Continuity Bridge (Zero-dep Node + Chrome MV3 SSE), TypeShooter (React 19 + 60fps Canvas + Supabase Realtime), and CV Forge (Vue 3 + Python + LaTeX).',
      `Research & Education: ${EDUCATION.degree} (${EDUCATION.shortName}, ${EDUCATION.period}) with a 90,710-sample XLM-RoBERTa hate speech thesis + EDGE/CUET ML Certification.`,
    ],
    citations,
    engine: 'grounded-local',
  };
}

async function queryOpenAICompatible(
  endpoint: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<{ answer: string; bullets: string[] } | null> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 450,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  const raw = data?.choices?.[0]?.message?.content;
  if (!raw) return null;

  const parsed = JSON.parse(raw);
  if (typeof parsed.answer !== 'string') return null;
  return {
    answer: parsed.answer,
    bullets: Array.isArray(parsed.bullets) ? parsed.bullets.slice(0, 4).map(String) : [],
  };
}

async function queryGemini(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string
): Promise<{ answer: string; bullets: string[] } | null> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 450,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) return null;

  const parsed = JSON.parse(raw);
  if (typeof parsed.answer !== 'string') return null;
  return {
    answer: parsed.answer,
    bullets: Array.isArray(parsed.bullets) ? parsed.bullets.slice(0, 4).map(String) : [],
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const query = typeof body?.query === 'string' ? body.query.trim().slice(0, 1200) : '';
    const mode: 'ask' | 'match' = body?.mode === 'match' ? 'match' : 'ask';

    if (!query) {
      return NextResponse.json({ error: 'Query is required.' }, { status: 400 });
    }

    const systemPrompt = `You are the concise, factual Engineering Brief assistant on Avishek Das's portfolio (avishek.ami.bd).
Rules:
1. Answer ONLY using the verified dossier below. Never invent experience, metrics, CGPA, or clients.
2. For QbitKernels, mention ONLY his role, high-level engineering/architecture/UI work, and MRSL Web Portal (mrsl.iiuc.ac.bd).
3. Tone: crisp, understated, senior-engineering clarity — zero hype, zero emojis, zero filler.
4. Return strict JSON with keys: "answer" (2-3 crisp sentences) and "bullets" (array of 2-4 concise technical proof points).

VERIFIED DOSSIER:
${buildDossierContext()}`;

    const userPrompt =
      mode === 'match'
        ? `Evaluate Avishek Das's concrete engineering fit for this role / requirement list:\n${query}`
        : query;

    const citations = selectCitations(query, mode);

    const groqKey = process.env.GROQ_API_KEY?.trim();
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    try {
      if (groqKey) {
        const out = await queryOpenAICompatible(
          'https://api.groq.com/openai/v1/chat/completions',
          groqKey,
          'llama-3.3-70b-versatile',
          systemPrompt,
          userPrompt
        );
        if (out) {
          return NextResponse.json({ ...out, citations, engine: 'llm', provider: 'Groq Llama 3.3' });
        }
      } else if (geminiKey) {
        const out = await queryGemini(geminiKey, systemPrompt, userPrompt);
        if (out) {
          return NextResponse.json({ ...out, citations, engine: 'llm', provider: 'Gemini' });
        }
      } else if (openaiKey) {
        const out = await queryOpenAICompatible(
          'https://api.openai.com/v1/chat/completions',
          openaiKey,
          'gpt-4o-mini',
          systemPrompt,
          userPrompt
        );
        if (out) {
          return NextResponse.json({ ...out, citations, engine: 'llm', provider: 'OpenAI' });
        }
      }
    } catch {
      // Fall through cleanly to deterministic grounded dossier engine
    }

    return NextResponse.json(deterministicGroundedAnswer(query, mode));
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}

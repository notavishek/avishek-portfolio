import { ImageResponse } from 'next/og';
import { getProjectBySlug } from '@/data/profile';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ProjectOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? 'Engineering Case Study';
  const tagline = project?.tagline ?? 'Software Engineering Monograph by Avishek Das';
  const index = project?.index ?? '00';
  const category = project?.category ?? 'Engineering';
  const stack = (project?.stack ?? []).slice(0, 5).join(' · ');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#121211',
          color: '#F6F5F0',
          padding: '64px 72px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #2A2A27',
            paddingBottom: '20px',
            fontFamily: 'monospace',
            fontSize: 20,
            color: '#A19E95',
          }}
        >
          <span>SPEC {index} · {category.toUpperCase()}</span>
          <span>AVISHEK.AMI.BD</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 66, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: '#C7C4BA',
              fontFamily: 'sans-serif',
              lineHeight: 1.4,
              maxWidth: '940px',
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #2A2A27',
            paddingTop: '20px',
            fontFamily: 'monospace',
            fontSize: 18,
            color: '#93B4E8',
          }}
        >
          <span>{stack}</span>
          <span style={{ color: '#A19E95' }}>AVISHEK DAS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

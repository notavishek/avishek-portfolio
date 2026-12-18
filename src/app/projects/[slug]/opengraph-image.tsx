import { ImageResponse } from 'next/og';
import { getProjectBySlug } from '@/data/profile';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ProjectOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? 'Engineering Case Study';
  const tagline = project?.tagline ?? 'Engineering Case Study by Avishek Das';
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <svg
              width="30"
              height="30"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="62"
                height="62"
                rx="14"
                fill="#0C0D0C"
                stroke="#353634"
                strokeWidth="2"
              />
              <path
                d="M29 16H35C45.8 16 52 22.8 52 32C52 41.2 45.8 48 35 48H29V46H34.6C42.6 46 46.4 40.4 46.4 32C46.4 23.6 42.6 18 34.6 18H29V16Z"
                fill="#F3EFE6"
              />
              <rect x="29" y="16" width="2.4" height="32" fill="#F3EFE6" />
              <rect x="26" y="16" width="6.5" height="1.7" fill="#F3EFE6" />
              <rect x="26" y="46.3" width="6.5" height="1.7" fill="#F3EFE6" />
              <path
                d="M24.8 15.5H29.4L40.4 48H34.4L24.8 15.5Z"
                fill="#0C0D0C"
                stroke="#0C0D0C"
                strokeWidth="3.2"
              />
              <path d="M12.5 48L24.8 15.5H26.8L15.4 48H12.5Z" fill="#F3EFE6" />
              <path d="M24.8 15.5H29.2L40.2 48H34.4L24.8 15.5Z" fill="#F3EFE6" />
              <rect x="17.2" y="36.8" width="14.5" height="1.8" fill="#F3EFE6" />
              <rect x="10.2" y="46.3" width="7.8" height="1.7" fill="#F3EFE6" />
              <rect x="32.2" y="46.3" width="10.2" height="1.7" fill="#F3EFE6" />
            </svg>
            <span>AVISHEK.AMI.BD</span>
          </div>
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

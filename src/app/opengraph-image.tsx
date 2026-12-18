import { ImageResponse } from 'next/og';
import { PROFILE } from '@/data/profile';

export const alt = 'Avishek Das — Software Engineer | Full-Stack, Systems & Applied AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F6F5F0',
          color: '#121211',
          padding: '64px 72px',
          border: '1px solid #D8D5CC',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #D8D5CC',
            paddingBottom: '22px',
            fontFamily: 'monospace',
            fontSize: 20,
            color: '#5C5A54',
            letterSpacing: '0.06em',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <svg
              width="34"
              height="34"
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
                stroke="#252624"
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
          <span>PORTFOLIO · SOFTWARE ENGINEERING</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: 80, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.02 }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: 32, color: '#2F2E2B', fontFamily: 'sans-serif', fontWeight: 400 }}>
            Software Engineer — Full-Stack, Systems &amp; Applied AI
          </div>
          <div
            style={{
              fontSize: 22,
              color: '#5C5A54',
              fontFamily: 'sans-serif',
              maxWidth: '900px',
              lineHeight: 1.45,
            }}
          >
            Co-Founder at QbitKernels · Serverless APIs, Chrome MV3 Systems, Real-Time Web &amp; Multilingual Transformers
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #D8D5CC',
            paddingTop: '22px',
            fontFamily: 'monospace',
            fontSize: 16,
            color: '#5C5A54',
          }}
        >
          <span>CHATTOGRAM, BD · SOFTWARE ENGINEER</span>
          <span style={{ color: '#1A365D', fontWeight: 700 }}>&ldquo;{PROFILE.motto}&rdquo;</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

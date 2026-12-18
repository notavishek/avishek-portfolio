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
          <span>AVISHEK.AMI.BD</span>
          <span>MONOGRAPH · SOFTWARE ENGINEERING</span>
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

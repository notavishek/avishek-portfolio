import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PROFILE, SITE_URL } from '@/data/profile';
import { SiteShell } from '@/components/SiteShell';

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#0F100F' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — Software Engineer (Full-Stack & AI)`,
    template: `%s — ${PROFILE.name}`,
  },
  description:
    'Avishek Das — Software Engineer & Co-Founder at QbitKernels (Bangladesh). Full-stack web platforms, secure Node.js APIs, Chrome MV3 systems, and applied NLP.',
  applicationName: `${PROFILE.name} — Portfolio`,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  keywords: [
    'Avishek Das',
    'notavishek',
    'Avishek Das Software Engineer',
    'Avishek Das Bangladesh',
    'Avishek Das IIUC',
    'Avishek Das QbitKernels',
    'Full-Stack Software Engineer',
    'Node.js Developer',
    'React Next.js Engineer',
    'Applied AI NLP Engineer',
    'dOTPost',
    'Email OTP Microservice',
    'Claude Continuity Bridge',
    'CV Forge',
    'TypeShooter',
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'profile',
    firstName: PROFILE.firstName,
    lastName: PROFILE.lastName,
    username: PROFILE.handle,
    url: SITE_URL,
    siteName: `${PROFILE.name} — Software Engineer`,
    title: `${PROFILE.name} — Software Engineer (Full-Stack & AI)`,
    description:
      'Software Engineer & Co-Founder at QbitKernels building full-stack web platforms, secure serverless APIs, Chrome MV3 tools, and multilingual NLP models.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} — Software Engineer`,
    description: PROFILE.about,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  category: 'technology',
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('avishek-theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased min-h-screen bg-paper text-ink selection:bg-accent selection:text-paper">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

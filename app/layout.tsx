import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { VersionBanner } from '@/components/VersionBanner';

const ibmSans = IBM_Plex_Sans({ weight: ['400', '500', '600', '700'], subsets: ['latin'], variable: '--font-sans' });
const ibmMono = IBM_Plex_Mono({ weight: ['400', '500', '600'], subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'MyArchitect — Architecture Encyclopedia',
  description: 'Interactive architecture encyclopedia: modular blackbox, ingress, egress, contracts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`blueprint-bg ${ibmSans.variable} ${ibmMono.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <VersionBanner />
        <Header />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Utah Teapot Museum',
  description: 'An interactive 3D museum celebrating the iconic Utah Teapot',
  manifest: '/site.webmanifest'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

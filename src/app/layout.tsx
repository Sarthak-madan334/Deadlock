import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DEADLOCK — Failure Intelligence System',
  description: 'Multi-agent threat analysis for business ideas, startups, and strategies.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

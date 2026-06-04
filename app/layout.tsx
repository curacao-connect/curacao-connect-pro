import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Curaçao Connect Pro — AI Tourism Concierge Platform',
  description:
    'Curaçao Connect Pro connects travelers, local businesses, and travel agents through an AI tourism concierge, WhatsApp, and the web.',
  metadataBase: new URL('https://curacao-connect-pro.vercel.app'),
  openGraph: {
    title: 'Curaçao Connect Pro',
    description: 'AI Tourism Concierge Platform for Curaçao.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

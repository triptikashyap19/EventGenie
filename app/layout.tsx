import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EventGenie — AI Event Concierge for India',
  description:
    'Plan unforgettable events at India\'s finest palaces, mahals, heritage hotels & luxury resorts. AI-powered venue proposals with ₹ cost estimates — in seconds.',
  keywords: [
    'India event planner',
    'mahal venue booking',
    'palace event hosting',
    'corporate offsite India',
    'heritage hotel events',
    'AI event concierge',
    'Rajasthan wedding venue',
    'Kerala retreat planner',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

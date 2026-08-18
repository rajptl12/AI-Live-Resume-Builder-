import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ResuMatch AI | Next-Gen AI Resume & Job Matcher',
  description: 'AI-powered resume analyzer, job description matching engine, ATS formatting checker, bullet optimizer, cover letter generator, and interview prep coach.',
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

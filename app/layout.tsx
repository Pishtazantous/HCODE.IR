import './globals.css';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { ThemeProvider } from './components/ThemeProvider';
import { LanguageProvider } from './components/LanguageProvider';
import ThemeToggle from './components/ThemeToggle';
import LanguageToggle from './components/LanguageToggle';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hossein Hajiabadi | Full-Stack Developer & CEO @  Bpey',
  description: 'Professional portfolio of Hossein Hajiabadi — Full-Stack Engineer, CEO & Founder of  Bpey. Fintech, AI Trading, Banking Infrastructure.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-inter antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
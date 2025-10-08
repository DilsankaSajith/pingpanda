import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { EB_Garamond } from 'next/font/google';
import { Providers } from '../components/providers';

import './globals.css';
import { cn } from '@/lib/utils';
import { ClerkProvider } from '@clerk/nextjs';

export const metadata: Metadata = {
  title: 'JStack App',
  description: 'Created using JStack',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const eb_garamong = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-heading',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={cn(inter.variable, eb_garamong.variable)}>
        <body className="min-h-[calc(100vh-1px)] bg-brand-50 text-brand-950 antialiased flex flex-col">
          <main className="relative flex flex-1 flex-col">
            <Providers>{children}</Providers>
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}

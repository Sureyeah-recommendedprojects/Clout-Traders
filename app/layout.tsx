import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';
import CockpitLayout from '@/components/CockpitLayout';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Clout-Traders | Reputation Derivatives',
  description: 'Long the Glory, Short the Fall.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Clout-Traders',
  },
};
export const viewport = {
  themeColor: '#570479',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

import { headers } from 'next/headers'
import ContextProvider, { modal } from '@/app/context'

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookies = (await headers()).get('cookie')

  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-[var(--color-ozy-black)] text-white antialiased overflow-x-hidden selection:bg-[#D4AF37] selection:text-black`}>
        <ContextProvider cookies={cookies}>
          <CockpitLayout>
            {children}
          </CockpitLayout>
        </ContextProvider>
        <Toaster position="top-center" theme="dark" invert />
      </body>
    </html>
  );
}

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Providers from './providers';
import { Toaster } from 'sonner';
import { ThemeProvider } from 'next-themes';
import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TATTVA AI — Your AI Learning Companion',
  description: "India's Next-Generation AI Learning Ecosystem for CBSE students",
  icons: { icon: '/favicon.ico' },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Providers session={session}>
            {children}
            <Toaster position="top-right" richColors expand={true} />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

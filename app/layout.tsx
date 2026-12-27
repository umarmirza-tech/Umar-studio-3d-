import type { Metadata, Viewport } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#050507',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'UMAR STUDIO — Premium Web Design Agency | UMAR.DEV',
  description:
    'Mohammad Umar (UMAR STUDIO) designs fast, mobile-first business websites, e-commerce stores, and high-converting landing pages across India. Based in Saharanpur, UP.',
  keywords: [
    'web designer Saharanpur',
    'freelance web designer India',
    'business website design India',
    'e-commerce website developer',
    'landing page designer',
    'UMAR STUDIO',
    'UMAR.DEV',
    'Mohammad Umar',
  ],
  openGraph: {
    title: 'UMAR STUDIO — I Build Websites That Bring You Customers, Not Just Likes.',
    description:
      'Premium futuristic web design studio by Mohammad Umar. Business websites, e-commerce stores, and landing pages delivered in 4–5 days across India.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'UMAR STUDIO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UMAR STUDIO — Premium Web Design Agency | UMAR.DEV',
    description:
      'Freelance web designer in Saharanpur helping businesses across India build a powerful online presence.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#050507] text-white font-sans antialiased selection:bg-[#8B5CF6]/40 selection:text-white overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}

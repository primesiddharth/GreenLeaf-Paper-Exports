import './globals.css';
import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GreenLeaf Paper Exports | Premium Paper Products Exporter from India',
  description:
    'GreenLeaf Paper Exports is a leading B2B exporter of premium paper products from Jaipur, India — Kraft, Packaging, Duplex Board, Tissue, Writing & Printing, and Recycled paper shipped to 40+ countries worldwide.',
  keywords: [
    'paper exports India',
    'kraft paper exporter',
    'duplex board export',
    'tissue paper supplier',
    'recycled paper export',
    'paper packaging Jaipur',
  ],
  openGraph: {
    title: 'GreenLeaf Paper Exports | Premium Paper Products Exporter',
    description:
      'Leading B2B exporter of premium paper products from Jaipur, India. Sustainable, certified, shipped to 40+ countries.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

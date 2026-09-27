import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RuralConnect | గ్రామ సేవ - Rural Operating System',
  description: 'Simple, peaceful, and connected village platform for Farmers, Tractor Owners, Workers, and Rural Communities',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#F7F9F5] text-stone-800 min-h-screen antialiased selection:bg-emerald-200 selection:text-emerald-900`}>
        {children}
      </body>
    </html>
  );
}

import '@/app/ui/global.css';
/* Imports the global.css, works as intended */
import { inter } from '@/app/ui/fonts';
/* Imports the inter variable from fonts.ts*/
import { Metadata } from 'next';

//Metadata for the page, including title, description, and base URL
export const metadata: Metadata = {
  title: { template: '%s | Acme Dashboard', default: 'Acme Dashboard' },
  description: 'The Official Next.js Course Dashboard, built with App Router.',
  metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}

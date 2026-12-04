import '@/app/ui/global.css';
/* Imports the global.css, works as intended */
import { inter } from '@/app/ui/fonts';
/* Imports the inter variable from fonts.ts*/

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

// @ts-ignore: CSS imports are handled by Next.js
import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';

export default function RootLayout({
      children,
}: {
      children: React.ReactNode;
}) {
      return (
            <html lang="en">
                  <body className={`${inter.className} antialiased`}>
                        {children}
                  </body>
            </html>
      );
}

//• ${inter.className} applies the unique, auto-generated CSS class from Next.js that sets font-family to Inter across the whole app.
//• antialiased is a Tailwind CSS utility class that smooths out font edges on modern screens.

import type { Metadata } from "next";
import "./globals.css";
import { inter } from "./fonts/inter";

export const metadata: Metadata = {
  title: "Maxius.io",
  description: "Landing page by Next.js 13 + Tailwind + Framer Motion",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

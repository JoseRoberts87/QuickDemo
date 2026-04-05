import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuickDemo - Next.js on Vercel",
  description: "A sample Next.js application deployed to Vercel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

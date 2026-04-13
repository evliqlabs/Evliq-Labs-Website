import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evliq Labs",
  description: "We build scalable, high-performance software platforms engineered for growth.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Echo Mind - AI Mentor",
  description: "An adaptive AI mentor that teaches, tests, and connects learning to the real world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

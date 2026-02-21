import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlas AI — Your Personal AI Chief of Staff",
  description:
    "Atlas is an intelligent AI agent that handles your operational load — calendar, tasks, communications, and proactive monitoring — so you can focus on what only you can do.",
  keywords: "AI assistant, personal assistant, chief of staff, AI agent, productivity",
  openGraph: {
    title: "Atlas AI — Your Personal AI Chief of Staff",
    description: "Delegate everything. Focus on what matters.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}

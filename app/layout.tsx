import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas AI — Your Personal AI Chief of Staff",
  description:
    "Atlas is an intelligent AI agent that handles your operational load — calendar, tasks, communications, and proactive monitoring — so you can focus on what only you can do.",
  keywords: "AI assistant, personal assistant, chief of staff, AI agent, productivity, task management",
  openGraph: {
    title: "Atlas AI — Your Personal AI Chief of Staff",
    description: "Delegate everything. Focus on what matters.",
    type: "website",
    url: "https://atlasai.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}

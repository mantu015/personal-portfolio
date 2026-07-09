import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MangalaKiran Prusty | Full-Stack Software Engineer & AI Developer",
  description: "Cinematic, award-winning personal portfolio of MangalaKiran Prusty. B.Tech Computer Science undergraduate & full-stack software engineer building premium web, mobile, and AI solutions.",
  keywords: ["MangalaKiran Prusty", "Software Engineer", "Full Stack Developer", "AI Developer", "Portfolio", "C.V. Raman Global University", "Java Developer", "React Developer", "Bhubaneswar"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

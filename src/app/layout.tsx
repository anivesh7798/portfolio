import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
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
  title: "Anivesh Kumar Yadav | Senior Software Developer | Full-Stack Engineer",
  description:
    "Senior Software Developer with 7+ years of experience in Laravel, PHP, Vue.js, React.js, and SaaS architecture. Building high-performance, scalable web applications.",
  keywords: [
    "Senior Software Developer",
    "Full Stack Engineer",
    "Laravel",
    "PHP",
    "Vue.js",
    "React.js",
    "SaaS",
    "Portfolio",
    "Anivesh Kumar Yadav",
  ],
  authors: [{ name: "Anivesh Kumar Yadav" }],
  openGraph: {
    title: "Anivesh Kumar Yadav | Senior Software Developer",
    description:
      "7+ years of experience architecting scalable web applications and RESTful/GraphQL APIs with Laravel, Vue.js, and React.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

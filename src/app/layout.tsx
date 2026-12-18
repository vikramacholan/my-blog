import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { SpeedInsights } from "@vercel/speed-insights/next";
import BlogSidebar from "@/components/BlogSidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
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
  metadataBase: new URL(profile.url),
  title: { default: "Viklab", template: "%s | Viklab" },
  description: profile.description,
};

export const revalidate = 300;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col bg-gray-50">
        <ThemeProvider attribute="class" defaultTheme="mocha" themes={['light', 'mocha']}>
          <a href="#main-content" className="sr-only z-10 rounded bg-white p-3 text-indigo-600 focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
            Skip to main content
          </a>
          <nav aria-label="Quick navigation" className="flex flex-wrap justify-between gap-x-4 border-b border-gray-200 bg-white px-5 text-sm font-semibold text-indigo-600 lg:hidden">
            <Link href="/" className="inline-flex min-h-11 items-center hover:underline">Profile</Link>
            <a href="#writing" className="inline-flex min-h-11 items-center hover:underline">Articles &amp; case studies</a>
          </nav>
          <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
            <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col lg:overflow-y-auto">{children}</main>
            <BlogSidebar />
          </div>
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}

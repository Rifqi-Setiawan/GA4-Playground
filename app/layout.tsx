import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import "./globals.css";
import { GA_MEASUREMENT_ID } from "@/utils/gtag";
import { EventLogProvider } from "./_components/EventLogContext";
import EventConsole from "./_components/EventConsole";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aperture Data Academy | Data Science & AI Careers",
  description: "Accelerate your career in AI, Data Engineering, and Analytics. Master BigQuery, ETL, and Machine Learning pipelines.",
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
      <head>
        {/* GA4 gtag.js Scripts */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-300">
        <EventLogProvider>
          {/* Header Navigation */}
          <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

              {/* Logo / Brand */}
              <Link href="/" className="flex items-center gap-3 group">
                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-zinc-950 font-black tracking-tighter group-hover:scale-105 transition-transform duration-350 shadow-lg shadow-emerald-500/10">
                  ▲
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold tracking-tight text-zinc-100 text-base leading-tight group-hover:text-emerald-400 transition-colors duration-250">
                    Aperture
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 leading-none">
                    Data Academy
                  </span>
                </div>
              </Link>

              {/* Functional Navigation Links */}
              <nav className="hidden lg:flex items-center gap-8">
                <Link href="/about" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">
                  About
                </Link>
                <Link href="/courses" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">
                  Data Engineering
                </Link>
                <Link href="/courses/bq_101" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">
                  BigQuery
                </Link>
                <Link href="/courses" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200">
                  AI Modeling
                </Link>
                <Link
                  href="/enroll"
                  className="text-xs px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all font-bold tracking-wide uppercase"
                >
                  Enroll Now
                </Link>
              </nav>

              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs text-zinc-500 font-mono font-medium hidden sm:inline">
                  GA4 Telemetry Active
                </span>
              </div>
            </div>
          </header>

          {/* Main App Content */}
          <main className="flex-1 flex flex-col">
            {children}
          </main>

          {/* Footer */}
          <footer className="w-full border-t border-zinc-900 bg-zinc-950 py-8 px-4 text-center">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
              <p>&copy; {new Date().getFullYear()} Aperture Data Academy. All rights reserved.</p>
              <div className="flex gap-6">
                <Link href="/about" className="hover:text-zinc-300">About Us</Link>
                <Link href="/courses" className="hover:text-zinc-300">Privacy Policy</Link>
                <Link href="/enroll" className="hover:text-zinc-300">Terms of Service</Link>
              </div>
            </div>
          </footer>

          {/* Mobile Bottom Navbar (Aesthetic helper pointing to new routes) */}
          <div className="lg:hidden sticky bottom-0 z-30 w-full border-t border-zinc-900 bg-zinc-950 px-4 py-2 flex items-center justify-around">
            <Link href="/" className="flex flex-col items-center p-1.5 text-zinc-400 hover:text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-[10px] mt-0.5">Home</span>
            </Link>
            <Link href="/courses" className="flex flex-col items-center p-1.5 text-zinc-400 hover:text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              <span className="text-[10px] mt-0.5">Courses</span>
            </Link>
            <Link href="/enroll" className="flex flex-col items-center p-1.5 text-zinc-400 hover:text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              <span className="text-[10px] mt-0.5">Enroll</span>
            </Link>
          </div>

          {/* Telemetry Event Overlay Panel */}
          <EventConsole />
        </EventLogProvider>
      </body>
    </html>
  );
}

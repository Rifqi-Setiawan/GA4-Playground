'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { pageview } from '@/utils/gtag';

export default function About() {
  useEffect(() => {
    // Record pageview analytics on mount
    pageview('/about');
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-6 py-16 sm:py-24 bg-zinc-950">
      <div className="max-w-4xl w-full space-y-12 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="space-y-4">
          <span className="text-xs font-semibold text-emerald-400 font-mono tracking-widest uppercase block">
            Aperture Academy
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Forging the Next Generation of Data Leaders
          </h1>
          <p className="text-zinc-400 leading-relaxed text-sm sm:text-base max-w-3xl">
            Aperture Data Academy was founded on a simple principle: corporate workflows require data leaders who understand practical implementation, not just theoretical abstractions. Our curriculum is tailored for high-growth roles in Data Engineering, Analytics Architecture, and Machine Learning Modeling.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-900 pt-10">
          <div className="space-y-3">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-sm">
              01
            </div>
            <h3 className="text-base font-bold text-zinc-100">Production-First Curriculum</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We skip basic syntax drills. Our coursework centers around configuring real-world BigQuery data lakes, deploying serverless ETL pipelines, and optimizing cloud data structures.
            </p>
          </div>

          <div className="space-y-3">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-sm">
              02
            </div>
            <h3 className="text-base font-bold text-zinc-100">Expert Instruction</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Learn directly from seasoned Data Architects and AI Engineers who have scaled analytics infrastructure at fortune-500 companies. Get 1-on-1 advisory feedback on cohort projects.
            </p>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <Link href="/" className="text-zinc-400 hover:text-emerald-400 transition-colors flex items-center gap-1.5 font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Homepage
          </Link>
          
          <Link
            href="/courses"
            className="text-xs px-4 py-2.5 rounded-lg bg-emerald-500 text-zinc-950 font-bold hover:bg-emerald-400 hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            Explore Q3 Programs
          </Link>
        </div>

      </div>
    </div>
  );
}

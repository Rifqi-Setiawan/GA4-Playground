'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/utils/gtag';

export default function Home() {
  const router = useRouter();
  const [downloading, setDownloading] = useState(false);

  const handleExploreCourses = () => {
    // 1. Track professional custom GA4 event
    trackEvent('explore_courses_click', {
      placement: 'hero',
      timestamp: new Date().toISOString(),
    });

    // 2. Route user to courses list catalog
    router.push('/courses');
  };

  const handleDownloadBrochure = () => {
    // 1. Track professional custom GA4 event
    trackEvent('academy_brochure_download', {
      document_type: 'brochure_pdf',
      document_name: 'Aperture_Data_Academy_Brochure_2026.pdf',
    });

    // 2. Provide quick feedback and simulate download
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Your download of the Academy Brochure PDF has started!');
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-6 py-16 sm:py-24 relative overflow-hidden bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.08),rgba(255,255,255,0))]">
      {/* Background radial grids */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-10 animate-pulse duration-[7000ms]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-3xl -z-10 animate-pulse duration-[9000ms]"></div>

      <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
        
        {/* Course Academy Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
          Enrollment Open for Q3 Cohorts
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-7xl font-black tracking-tight text-white leading-tight">
          Master BigQuery & <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
            Data Science
          </span>{" "}
          in 10 Weeks
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-base sm:text-xl text-zinc-400 leading-relaxed font-medium">
          Join the #1 Data Science Academy. Learn to architect corporate data schemas, deploy pipelines in Google Cloud, and run advanced machine learning queries.
        </p>

        {/* Interactive CTA Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 max-w-md mx-auto">
          <button
            onClick={handleExploreCourses}
            className="w-full sm:w-auto flex-1 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-extrabold text-sm tracking-wide hover:from-emerald-400 hover:to-teal-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-xl shadow-emerald-500/10 cursor-pointer"
          >
            Explore Courses
          </button>
          
          <button
            onClick={handleDownloadBrochure}
            disabled={downloading}
            className="w-full sm:w-auto flex-1 px-8 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-850 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-bold text-sm tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {downloading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-zinc-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Downloading...
              </>
            ) : (
              'Download Academy Brochure'
            )}
          </button>
        </div>

        {/* Data Illustration Graphic (Aesthetic, related to BigQuery and schemas) */}
        <div className="pt-16 max-w-4xl mx-auto relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10"></div>
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md overflow-hidden relative">
            {/* Design elements representing database tables */}
            <div className="flex items-center gap-4 pb-4 border-b border-zinc-800">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-zinc-700"></span>
                <span className="w-3 h-3 rounded-full bg-zinc-700"></span>
                <span className="w-3 h-3 rounded-full bg-zinc-700"></span>
              </div>
              <span className="text-xs font-mono text-zinc-500">aperture-data-query-sandbox.sql</span>
            </div>
            
            <div className="pt-6 font-mono text-left text-xs text-zinc-400 space-y-2 overflow-x-auto leading-relaxed whitespace-nowrap scrollbar-none">
              <p className="text-teal-400 font-semibold"><span className="text-emerald-400">SELECT</span> user_id, program_interest, registration_date,</p>
              <p className="pl-6"><span className="text-emerald-400">COUNT</span>(course_clicks) <span className="text-emerald-400">AS</span> engagement_score</p>
              <p className="text-teal-400 font-semibold"><span className="text-emerald-400">FROM</span> `aperture-academy.analytics.student_journey`</p>
              <p className="text-teal-400 font-semibold"><span className="text-emerald-400">WHERE</span> cohort = <span className="text-emerald-300">'Q3_2026'</span></p>
              <p className="text-teal-400 font-semibold"><span className="text-emerald-400">GROUP BY</span> 1, 2, 3</p>
              <p className="text-teal-400 font-semibold"><span className="text-emerald-400">HAVING</span> engagement_score &gt; <span className="text-amber-400">5</span></p>
              <p className="text-teal-400 font-semibold"><span className="text-emerald-400">ORDER BY</span> engagement_score <span className="text-emerald-400">DESC</span>;</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

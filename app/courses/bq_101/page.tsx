'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent, pageview } from '@/utils/gtag';

export default function CourseDetail() {
  const router = useRouter();
  const [downloading, setDownloading] = useState(false);
  const [scheduling, setScheduling] = useState(false);

  useEffect(() => {
    pageview('/courses/bq_101');
  }, []);

  const handleDownloadSyllabus = () => {
    // 1. Track custom GA4 event
    trackEvent('download_syllabus', {
      course_id: 'bq_101',
      course_name: 'Google BigQuery Masterclass',
      file_name: 'BigQuery_Masterclass_Syllabus.pdf',
    });

    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Syllabus PDF download has started!');
    }, 800);
  };

  const handleScheduleCall = () => {
    // 1. Track custom GA4 event
    trackEvent('schedule_advisory_call', {
      course_id: 'bq_101',
      advisory_type: '1-on-1 consultation',
    });

    setScheduling(true);
    setTimeout(() => {
      setScheduling(false);
      alert('Redirecting to Advisory scheduling calendar!');
    }, 800);
  };

  const handleEnrollNow = () => {
    // 1. Track standard GA4 begin_checkout event
    trackEvent('begin_checkout', {
      value: 49.00,
      currency: 'USD',
      items: [
        {
          item_id: 'bq_101',
          item_name: 'Google BigQuery Masterclass',
          item_category: 'Data Science & AI',
          price: 49.00,
          quantity: 1,
        },
      ],
    });

    // 2. Redirect to enrollment contact page /enroll
    router.push('/enroll');
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto w-full space-y-12 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>

        {/* Header Block */}
        <div className="space-y-4">
          <span className="text-xs font-semibold text-emerald-400 font-mono tracking-widest uppercase block">
            Program Curriculum
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Google BigQuery Masterclass
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-3xl">
            Modern corporate analytics platforms rely on Google BigQuery to run massive SQL operations. This program provides hands-on mastery over BigQuery architecture, starting with the configuration of nested arrays and repeated fields, extending into partitioned query optimizations, and finishing with custom serverless ETL pipeline architectures.
          </p>
        </div>

        {/* Curriculum Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-zinc-900">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase text-zinc-500 font-mono">Module 1</h4>
            <h3 className="text-sm font-bold text-zinc-200">Nested & Repeated Structures</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Understand record representation. Learn to query arrays, perform cross-joins, and optimize flat table operations inside GCP.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase text-zinc-500 font-mono">Module 2</h4>
            <h3 className="text-sm font-bold text-zinc-200">Partitioning & Clustering</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Cut query costs by 90%. Implement date-partitioned storage schemas and cluster search indexes.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase text-zinc-500 font-mono">Module 3</h4>
            <h3 className="text-sm font-bold text-zinc-200">ETL Pipelines & UDFs</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Deploy serverless scheduled queries, code custom JavaScript User-Defined Functions (UDFs), and load streams.
            </p>
          </div>
        </div>

        {/* Advisory and Syllabus Custom CTA row */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row gap-4 justify-between">
          <button
            onClick={handleDownloadSyllabus}
            disabled={downloading}
            className="flex-1 py-3.5 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-zinc-200 border border-zinc-800 hover:border-zinc-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {downloading ? 'Downloading Syllabus...' : 'Download Course Syllabus PDF'}
          </button>

          <button
            onClick={handleScheduleCall}
            disabled={scheduling}
            className="flex-1 py-3.5 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-zinc-200 border border-zinc-800 hover:border-zinc-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {scheduling ? 'Scheduling...' : 'Schedule a 1-on-1 Advisory Call'}
          </button>
        </div>

        {/* Core Enrollment block */}
        <div className="bg-zinc-950 border border-zinc-850 p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold tracking-wider">Tuition Plan</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">$49.00</span>
              <span className="text-zinc-500 text-xs font-medium">USD one-time</span>
            </div>
            <p className="text-xs text-zinc-400">Includes all live cohort sessions, Q&A Slack channel, and certification.</p>
          </div>

          <button
            onClick={handleEnrollNow}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-500 text-zinc-950 font-black text-sm tracking-wide hover:bg-emerald-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-lg shadow-emerald-500/10"
          >
            Enroll in BQ101 Now!
          </button>
        </div>

      </div>
    </div>
  );
}

'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent, pageview } from '@/utils/gtag';

interface Course {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  duration: string;
  format: string;
  price: number;
}

const COURSES_LIST: Course[] = [
  {
    id: 'bq_101',
    name: 'Google BigQuery Masterclass',
    subtitle: 'Data Pipelines & Analysis',
    description: 'Learn to design analytics data warehouses, write advanced SQL, optimize table partitions, and connect BI visualization models.',
    duration: '10 Weeks',
    format: 'Cohort / Live sessions',
    price: 49.00,
  },
  {
    id: 'ga4_301',
    name: 'Advanced GA4 Implementation',
    subtitle: 'Star Schemas & ETL',
    description: 'Master raw event exports, pipeline automation inside GCP, custom sessionization definitions, and data lake star-schema modeling.',
    duration: '6 Weeks',
    format: 'Self-paced / Mentor support',
    price: 39.00,
  },
];

export default function Courses() {
  const router = useRouter();

  useEffect(() => {
    pageview('/courses');
  }, []);

  const handleViewDetails = (course: Course) => {
    // 1. Dispatch standard GA4 E-commerce view_item_list event
    trackEvent('view_item_list', {
      item_list_id: 'data_courses',
      item_list_name: 'Aperture Academy Programs',
      items: [
        {
          item_id: course.id,
          item_name: course.name,
          item_category: 'Data Science & AI',
          price: course.price,
          quantity: 1,
        },
      ],
    });

    // 2. Redirect to BQ101 detail page (or appropriate path)
    // For this simulation, we redirect both to our main available course detail route /courses/bq_101
    router.push(`/courses/bq_101`);
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-zinc-950">
      <div className="max-w-5xl mx-auto w-full space-y-12">
        
        {/* Header section */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-400 font-mono tracking-widest uppercase block">
            Academic Programs
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Professional Curriculums
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Gain job-ready skills with cohort-led data pipelines and modern analytics courses. Select a course to view syllabus schedules and syllabus details.
          </p>
        </div>

        {/* Courses Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {COURSES_LIST.map((course) => (
            <div
              key={course.id}
              className="bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden"
            >
              {/* Subtle hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold font-mono text-zinc-500 tracking-wider uppercase">
                    {course.format}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/50 font-medium">
                    {course.duration}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {course.name}
                  </h2>
                  <p className="text-xs text-zinc-500 font-semibold uppercase tracking-wider font-mono">
                    {course.subtitle}
                  </p>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="pt-8 border-t border-zinc-900 mt-6 flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Course Fee</span>
                  <span className="text-base font-bold text-white">${course.price.toFixed(2)}</span>
                </div>
                
                <button
                  onClick={() => handleViewDetails(course)}
                  className="py-2.5 px-5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 hover:border-zinc-700 text-xs font-bold transition-all duration-200 cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

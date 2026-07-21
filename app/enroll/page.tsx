'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent, pageview } from '@/utils/gtag';

export default function Enroll() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: 'bigquery_masterclass',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    pageview('/enroll');
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);

    // Simulate database write delay
    setTimeout(() => {
      // 1. Trigger custom GA4 form submission event
      trackEvent('form_submission', {
        form_type: 'enrollment',
        program: formData.program,
        timestamp: new Date().toISOString(),
      });

      // 2. Client side redirect to checkout summary
      router.push('/checkout');
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-6 py-16 sm:py-24 bg-zinc-950">
      <div className="max-w-md w-full space-y-8 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-8 sm:p-10 relative overflow-hidden">
        
        {/* Glow decoration */}
        <div className="absolute -top-10 -left-10 w-52 h-52 bg-teal-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="space-y-2 text-center">
          <span className="text-xs font-semibold text-emerald-400 font-mono tracking-widest uppercase block">
            Enrollment Gateway
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Register for Cohort
          </h1>
          <p className="text-zinc-400 text-xs leading-relaxed max-w-xs mx-auto">
            Provide your details below to set up your student catalog workspace and prepare checkout credentials.
          </p>
        </div>

        {/* Enrollment Capture Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Name */}
          <div className="space-y-2">
            <label htmlFor="name" className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
              Full Name
            </label>
            <input
              required
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Alex Johnson"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-medium"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
              Professional Email
            </label>
            <input
              required
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@company.com"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-medium"
            />
          </div>

          {/* Program select dropdown */}
          <div className="space-y-2">
            <label htmlFor="program" className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
              Academy Program of Interest
            </label>
            <div className="relative">
              <select
                id="program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all appearance-none cursor-pointer font-medium"
              >
                <option value="bigquery_masterclass">Google BigQuery Masterclass (BQ101)</option>
                <option value="advanced_ga4">Advanced GA4 Implementation (GA4301)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-black text-sm tracking-wide shadow-lg shadow-emerald-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-zinc-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Application...
                </>
              ) : (
                'Review & Continue'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

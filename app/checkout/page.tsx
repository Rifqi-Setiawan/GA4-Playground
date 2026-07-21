'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { trackEvent, pageview } from '@/utils/gtag';

export default function Checkout() {
  const [transactionId, setTransactionId] = useState('');
  const [paymentInfo, setPaymentInfo] = useState({
    cardName: '',
    cardNumber: '•••• •••• •••• ••••',
    expiry: 'MM/YY',
    cvc: '•••',
  });
  const [processing, setProcessing] = useState(false);
  const [purchaseExecuted, setPurchaseExecuted] = useState(false);

  useEffect(() => {
    // Record pageview
    pageview('/checkout');

    // Pre-generate static transaction ID for validation tracking
    setTransactionId(`AP-T${Math.floor(100000 + Math.random() * 900000)}`);
  }, []);

  const handleCompleteEnrollment = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate merchant gateway verification
    setTimeout(() => {
      // 1. Dispatch standard GA4 purchase conversion event
      trackEvent('purchase', {
        transaction_id: transactionId,
        value: 49.00,
        tax: 0.00,
        shipping: 0.00,
        currency: 'USD',
        coupon: 'APERTURE_START',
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

      setProcessing(false);
      setPurchaseExecuted(true);
    }, 1200);
  };

  if (purchaseExecuted) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-16 sm:py-24 bg-zinc-950">
        <div className="max-w-md w-full space-y-8 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
          
          {/* Success glow background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>

          {/* Success icon */}
          <div className="mx-auto h-16 w-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center animate-bounce duration-1000">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold font-mono tracking-widest text-emerald-400 uppercase">
              Enrollment Success
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Welcome to the Cohort!
            </h1>
            <p className="text-zinc-400 text-xs leading-relaxed max-w-xs mx-auto">
              Your registration is complete. A standard GA4 `purchase` conversion event was transmitted successfully.
            </p>
          </div>

          {/* Receipt details */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 text-left font-mono space-y-3">
            <div className="flex justify-between items-center text-xs pb-2 border-b border-zinc-900">
              <span className="text-zinc-500">Transaction ID</span>
              <span className="text-zinc-300 font-bold">{transactionId}</span>
            </div>
            
            <div className="flex justify-between items-center text-xs">
              <span className="text-zinc-500">Program</span>
              <span className="text-zinc-300 truncate max-w-[180px]">BigQuery Masterclass</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-zinc-500">Currency</span>
              <span className="text-zinc-300">USD</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-zinc-500">Discount Code</span>
              <span className="text-emerald-400 font-bold">APERTURE_START</span>
            </div>

            <div className="flex justify-between items-center text-sm pt-2 border-t border-zinc-900">
              <span className="text-zinc-400 font-bold">Total Charged</span>
              <span className="text-white font-extrabold">$49.00 USD</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-emerald-400 font-mono bg-emerald-950/20 py-1.5 px-3 rounded-lg border border-emerald-950">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
            `purchase` Conversion Completed
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="w-full py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-100 font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Return to Academy Home
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-6 py-16 sm:py-24 bg-zinc-950">
      <div className="max-w-xl w-full grid grid-cols-1 md:grid-cols-5 gap-6">
        
        {/* Left column: Summary (2 cols) */}
        <div className="md:col-span-2 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-400 uppercase">Summary</span>
              <h2 className="text-xl font-bold text-white">Enrollment Review</h2>
            </div>
            
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-4 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Program</span>
                <span className="text-zinc-300 font-semibold text-right">BigQuery Masterclass</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Access</span>
                <span className="text-zinc-300 font-semibold">Lifetime</span>
              </div>
              <div className="border-t border-zinc-800/80 pt-2 flex justify-between font-bold">
                <span className="text-zinc-400">Total Price</span>
                <span className="text-white">$49.00 USD</span>
              </div>
            </div>
          </div>
          
          <div className="text-[10px] text-zinc-500 font-mono leading-relaxed">
            Completing enrollment triggers the GA4 `purchase` e-commerce conversion, transferring transactional schema metrics to your analytics dashboards.
          </div>
        </div>

        {/* Right column: Card details form (3 cols) */}
        <div className="md:col-span-3 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
          <h3 className="text-sm font-bold text-zinc-200 uppercase tracking-wider font-mono">Payment Information</h3>

          <form onSubmit={handleCompleteEnrollment} className="space-y-4">
            {/* Cardholder Name */}
            <div className="space-y-1.5">
              <label htmlFor="cardName" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
                Cardholder Name
              </label>
              <input
                required
                type="text"
                id="cardName"
                value={paymentInfo.cardName}
                onChange={(e) => setPaymentInfo((prev) => ({ ...prev, cardName: e.target.value }))}
                placeholder="Jane Doe"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-medium"
              />
            </div>

            {/* Card Number */}
            <div className="space-y-1.5">
              <label htmlFor="cardNumber" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
                Card Number
              </label>
              <input
                required
                type="text"
                id="cardNumber"
                placeholder="4111 2222 3333 4444"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-mono font-medium"
              />
            </div>

            {/* Expiry / CVC details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="expiry" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
                  Expiry Date
                </label>
                <input
                  required
                  type="text"
                  id="expiry"
                  placeholder="MM/YY"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-mono font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cvc" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
                  Security Code
                </label>
                <input
                  required
                  type="text"
                  id="cvc"
                  placeholder="CVC"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 transition-all font-mono font-medium"
                />
              </div>
            </div>

            {/* Complete Enrollment Button (Trigger purchase) */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={processing}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs tracking-wider uppercase shadow-lg shadow-emerald-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {processing ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-zinc-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Authorizing Enrollment...
                  </>
                ) : (
                  'Complete Enrollment'
                )}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

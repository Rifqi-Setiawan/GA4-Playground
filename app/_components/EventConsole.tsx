'use client';

import React, { useState } from 'react';
import { useEventLog } from './EventLogContext';

export default function EventConsole() {
  const { events, clearEvents } = useEventLog();
  const [isOpen, setIsOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const getEventBadgeColor = (name: string) => {
    switch (name) {
      case 'purchase':
      case 'generate_lead':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'page_view':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'feature_interaction':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/30';
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
    }
  };

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-zinc-950 text-zinc-50 border border-zinc-800 shadow-2xl hover:bg-zinc-900 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-sm font-semibold tracking-tight">Telemetry HUD ({events.length})</span>
        </button>
      )}

      {/* Console Panel */}
      {isOpen && (
        <div className="w-[450px] max-w-[calc(100vw-2rem)] h-[550px] bg-zinc-950/95 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col backdrop-blur-md animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
              <h3 className="text-sm font-bold text-zinc-200 tracking-wide uppercase">Academy Telemetry HUD</h3>
              {events.length > 0 && (
                <span className="text-xs px-2 py-0.5 bg-zinc-800 rounded text-zinc-400 font-mono">
                  {events.length} logs
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {events.length > 0 && (
                <button
                  onClick={clearEvents}
                  className="text-xs text-zinc-400 hover:text-zinc-200 transition-colors font-medium px-2 py-1 rounded hover:bg-zinc-800 cursor-pointer"
                >
                  Clear Logs
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 p-1.5 rounded transition-all cursor-pointer"
                aria-label="Close console"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Console Body / Event Logs */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {events.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 text-zinc-700 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                <p className="text-sm font-medium">No tracking events detected yet.</p>
                <p className="text-xs text-zinc-600 mt-1 max-w-[280px]">
                  Interact with elements on the page (clicks, navigations, form submissions) to trigger events.
                </p>
              </div>
            ) : (
              events.map((event, index) => {
                const isExpanded = expandedIndex === index;
                const date = new Date(event.timestamp);
                const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

                return (
                  <div
                    key={index}
                    className={`border rounded-xl transition-all duration-250 ${
                      isExpanded
                        ? 'border-zinc-700 bg-zinc-900/50'
                        : 'border-zinc-900 bg-zinc-900/30 hover:border-zinc-800 hover:bg-zinc-900/40'
                    }`}
                  >
                    {/* Event summary row */}
                    <div
                      onClick={() => toggleExpand(index)}
                      className="px-3.5 py-3 flex items-center justify-between cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <span className="text-[10px] font-mono text-zinc-500 whitespace-nowrap">
                          {timeString}
                        </span>
                        <span className={`text-xs font-mono px-2 py-0.5 rounded border font-semibold truncate ${getEventBadgeColor(event.name)}`}>
                          {event.name}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {event.isMock ? (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-zinc-800 text-zinc-400 font-mono scale-90" title="GA is blocked or Measurement ID placeholder used. Intercepted locally.">
                            Local Intercept
                          </span>
                        ) : (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 font-mono scale-90" title="Successfully routed to global window.gtag">
                            GA4 Transmitted
                          </span>
                        )}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-250 ${
                            isExpanded ? 'transform rotate-180 text-zinc-300' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Event details JSON */}
                    {isExpanded && (
                      <div className="px-3.5 pb-3 border-t border-zinc-900 pt-2 animate-in fade-in duration-200">
                        <div className="bg-zinc-950 p-3 rounded-lg overflow-x-auto text-[11.5px] font-mono leading-relaxed text-zinc-300 max-h-48 border border-zinc-900 custom-scrollbar">
                          <pre className="whitespace-pre">{JSON.stringify(event.params, null, 2)}</pre>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 bg-zinc-900/60 border-t border-zinc-900 text-[10px] text-zinc-500 flex justify-between items-center font-mono">
            <span>Env ID: {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? 'Custom' : 'Fallback Mock'}</span>
            <span>Aperture Data Academy Telemetry</span>
          </div>
        </div>
      )}
    </div>
  );
}

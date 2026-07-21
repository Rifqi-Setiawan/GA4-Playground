'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { GAEvent } from '@/utils/gtag';

interface EventLogContextProps {
  events: GAEvent[];
  clearEvents: () => void;
  addEvent: (event: GAEvent) => void;
}

const EventLogContext = createContext<EventLogContextProps | undefined>(undefined);

export function EventLogProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<GAEvent[]>([]);

  // We load initial logs from sessionStorage to persist events across navigation page transitions
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('ga4_playground_events');
      if (saved) {
        setEvents(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load events from session storage:', e);
    }
  }, []);

  const addEvent = (event: GAEvent) => {
    setEvents((prev) => {
      const updated = [event, ...prev].slice(0, 50); // Keep last 50 events
      try {
        sessionStorage.setItem('ga4_playground_events', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save event to session storage:', e);
      }
      return updated;
    });
  };

  const clearEvents = () => {
    setEvents([]);
    try {
      sessionStorage.removeItem('ga4_playground_events');
    } catch (e) {
      console.error('Failed to clear session storage:', e);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Register callback for gtag events triggered anywhere in the application
    window.__ga4_playground_event_callback__ = (event: GAEvent) => {
      addEvent(event);
    };

    return () => {
      if (typeof window !== 'undefined') {
        window.__ga4_playground_event_callback__ = undefined;
      }
    };
  }, []);

  return (
    <EventLogContext.Provider value={{ events, clearEvents, addEvent }}>
      {children}
    </EventLogContext.Provider>
  );
}

export function useEventLog() {
  const context = useContext(EventLogContext);
  if (context === undefined) {
    throw new Error('useEventLog must be used within an EventLogProvider');
  }
  return context;
}

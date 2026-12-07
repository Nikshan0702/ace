'use client';

import { useEffect } from 'react';
import { trackMetaEvent } from '@/lib/meta-pixel';

export const LEAD_FLAG = 'ace-quote-submitted';

// Fires the Meta Lead event once, and only after a real form submission (not a direct visit or refresh).
export default function LeadTracker() {
  useEffect(() => {
    let submitted = false;
    try {
      submitted = sessionStorage.getItem(LEAD_FLAG) === '1';
      sessionStorage.removeItem(LEAD_FLAG);
    } catch {}
    if (!submitted) return;
    // The pixel script loads after hydration, so wait briefly for fbq if needed.
    let tries = 0;
    const timer = setInterval(() => {
      if (typeof window.fbq === 'function' || tries++ > 20) {
        clearInterval(timer);
        trackMetaEvent('Lead', { content_name: 'Quote request' });
      }
    }, 150);
    return () => clearInterval(timer);
  }, []);
  return null;
}

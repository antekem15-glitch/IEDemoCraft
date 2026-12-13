'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY } from '@/data/siteData';
import { pushCroEvent } from '@/lib/consentManager';

/**
 * CRO Lever 1 & 2: Sticky mobile click-to-call (tel:) + survey CTA.
 * Minimum 56px touch targets (Archetype C) with 16px (gap-4) separation.
 */
export default function MobileStickyBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#1E293B] bg-white px-4 py-2.5 lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-4">
        <a
          href={COMPANY.phoneEmergencyHref}
          onClick={() =>
            pushCroEvent('funnel_step_complete', {
              step_name: 'mobile_sticky_emergency_call',
            })
          }
          className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-3 text-center text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
        >
          Call 24/7
        </a>
        <Link
          href="/contact#survey-form"
          className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-3 text-center text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
        >
          Book Survey
        </Link>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY } from '@/data/siteData';
import { openCookiePreferences } from '@/lib/consentManager';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#1E293B] bg-[#1E293B] pb-24 text-slate-100 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Company Identity & Irish Statutory Details */}
          <div className="md:col-span-5">
            <p className="text-lg font-extrabold text-white">{COMPANY.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-200">
              {COMPANY.tagline}. All company registration details, metrics, and case studies on this demonstration website are fictional [DEMO] entries.
            </p>
            <dl className="mt-5 space-y-1.5 text-xs text-slate-200 tabular-nums">
              <div>
                <dt className="inline font-bold text-white">Registered Office: </dt>
                <dd className="inline">{COMPANY.registeredOffice}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Companies Registration Office: </dt>
                <dd className="inline">{COMPANY.croNumber}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Irish VAT: </dt>
                <dd className="inline">{COMPANY.vatNumber}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-white">Office Hours: </dt>
                <dd className="inline">{COMPANY.hours}</dd>
              </div>
            </dl>
          </div>

          {/* Column 2: Engineering & Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-extrabold tracking-wide text-white uppercase">
              Engineering &amp; Grants
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/systems" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  Heat Pump &amp; Solar Systems
                </Link>
              </li>
              <li>
                <Link href="/projects" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  Leinster Case Studies
                </Link>
              </li>
              <li>
                <Link href="/team" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  In-House Engineering Team
                </Link>
              </li>
              <li>
                <Link href="/grants" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  SEAI Grant Guide (Ireland)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-semibold text-slate-100 underline-offset-4 hover:underline">
                  Book Survey / 24/7 Breakdown
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Help & Irish Legal Compliance */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-extrabold tracking-wide text-white uppercase">
              Direct Support &amp; Irish Legal
            </h2>
            <div className="mt-4 space-y-2.5 text-sm tabular-nums">
              <p>
                <span className="font-bold text-white">24/7 Emergency Breakdown: </span>
                <a
                  href={COMPANY.phoneEmergencyHref}
                  className="font-bold text-[#FDBA74] underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.phoneEmergency}
                </a>
              </p>
              <p>
                <span className="font-bold text-white">Surveys Desk: </span>
                <a
                  href={COMPANY.phoneGeneralHref}
                  className="font-semibold text-slate-100 underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.phoneGeneral}
                </a>
              </p>
              <p>
                <span className="font-bold text-white">Email: </span>
                <a
                  href={`mailto:${COMPANY.emailGeneral}`}
                  className="font-semibold text-slate-100 underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.emailGeneral}
                </a>
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-700 pt-4 text-xs font-semibold">
              <li>
                <Link href="/legal-notice" className="text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]">
                  Accessibility (WCAG 2.2 AA)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="bg-transparent p-0 text-xs font-semibold text-slate-100 underline underline-offset-4 hover:text-[#FDBA74]"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-5 text-xs text-slate-300">
          <p>
            © 2026 {COMPANY.name}. Republic of Ireland (Companies Act 2014 · EU GDPR · Irish Data Protection Act 2018 · S.I. No. 336/2011 · S.I. No. 636/2023). Built strictly as a demonstration prototype.
          </p>
        </div>
      </div>
    </footer>
  );
}

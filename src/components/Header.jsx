'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COMPANY } from '@/data/siteData';

const NAV_ITEMS = [
  { href: '/systems', label: 'Systems' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/grants', label: 'SEAI Grants' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1E293B] bg-white">
      {/* Top Demo & 24/7 Emergency Utility Strip */}
      <div className="bg-[#1E293B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="font-medium text-slate-100">
            <span className="mr-2 inline-block bg-[#047857] px-1.5 py-0.5 font-bold text-white">
              DEMO
            </span>
            Irish Renewable Energy &amp; Heat Pump Demo (Republic of Ireland) · All figures &amp; details are fictional [DEMO]
          </p>
          <a
            href={COMPANY.phoneEmergencyHref}
            className="inline-flex shrink-0 items-center gap-1.5 font-bold text-white underline decoration-[#FDBA74] underline-offset-4 hover:text-[#FDBA74] whitespace-nowrap tabular-nums"
          >
            <span>24/7 Breakdown Line:</span>
            <span>{COMPANY.phoneEmergency}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-[#1E293B] no-underline whitespace-nowrap"
          aria-label="Liffey Thermal and Renewables Demo Home"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#047857] bg-[#1E293B] text-sm font-black tracking-tight text-white"
          >
            LT
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-[#1E293B]">
              Liffey Thermal <span className="text-[#047857]">[DEMO]</span>
            </span>
            <span className="text-xs font-semibold text-[#334155]">
              Heat Pumps &amp; Solar PV · Leinster
            </span>
          </span>
        </Link>

        {/* Desktop Nav (Miller's Law: 5 links + 1 CTA = 6 items) */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap px-2.5 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? 'border-b-2 border-[#C2410C] text-[#1E293B]'
                    : 'text-[#1E293B] hover:text-[#047857]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact#survey-form"
            className="inline-flex min-h-[56px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Book HLI Survey
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dialog"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#1E293B] bg-white px-3 text-sm font-bold text-[#1E293B] hover:bg-slate-100"
          >
            Menu
          </button>
        </div>
      </div>

      {/* Accessible Mobile Menu Dialog (uses div role="dialog", never aside) */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileOpen(false);
            }
          }}
        >
          <div
            id="mobile-nav-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="flex h-full w-full max-w-sm flex-col justify-between border-l-2 border-[#1E293B] bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-slate-200 pb-4">
                <span className="text-base font-extrabold text-[#1E293B]">
                  Liffey Thermal [DEMO]
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center border-2 border-[#1E293B] bg-white px-3 text-sm font-bold text-[#1E293B] hover:bg-slate-100"
                >
                  Close
                </button>
              </div>

              <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-3">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[52px] items-center border-2 border-slate-200 px-4 text-base font-bold text-[#1E293B] hover:border-[#1E293B]"
                >
                  Home &amp; Eircode Check
                </Link>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={`flex min-h-[52px] items-center border-2 px-4 text-base font-bold ${
                      pathname === item.href
                        ? 'border-[#1E293B] bg-slate-100 text-[#1E293B]'
                        : 'border-slate-200 text-[#1E293B] hover:border-[#1E293B]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4 border-t-2 border-slate-200 pt-5">
              <a
                href={COMPANY.phoneEmergencyHref}
                className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-4 text-center text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
              >
                24/7 Breakdown: {COMPANY.phoneEmergency}
              </a>
              <Link
                href="/contact#survey-form"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-4 text-center text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
              >
                Book HLI Technical Survey
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

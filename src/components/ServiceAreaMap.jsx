'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SERVICE_COUNTIES } from '@/data/siteData';

/**
 * Local SVG Leinster coverage map: zero external map requests, instant load,
 * full keyboard & click support (WCAG 2.2 AA).
 */
export default function ServiceAreaMap() {
  const [selectedId, setSelectedId] = useState('dublin');
  const activeCounty =
    SERVICE_COUNTIES.find((c) => c.id === selectedId) || SERVICE_COUNTIES[0];

  const mapPolygons = [
    {
      id: 'louth',
      label: 'Louth',
      points: '215,24 272,24 265,78 212,72',
      cx: 242,
      cy: 52,
    },
    {
      id: 'meath',
      label: 'Meath',
      points: '115,62 212,72 222,145 128,150',
      cx: 168,
      cy: 112,
    },
    {
      id: 'dublin',
      label: 'Dublin',
      points: '222,120 278,122 276,204 218,202',
      cx: 249,
      cy: 162,
    },
    {
      id: 'kildare',
      label: 'Kildare',
      points: '112,152 218,148 214,254 118,258',
      cx: 164,
      cy: 205,
    },
    {
      id: 'wicklow',
      label: 'Wicklow',
      points: '216,204 282,206 274,312 198,305',
      cx: 242,
      cy: 258,
    },
  ];

  return (
    <section
      aria-labelledby="service-area-heading"
      className="border-2 border-[#1E293B] bg-white p-6 lg:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b-2 border-slate-200 pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
            Unmistakably Local · Dublin 12 Depot Dispatch
          </p>
          <h2 id="service-area-heading" className="mt-1 text-2xl font-extrabold text-[#1E293B]">
            Leinster Heat Pump &amp; Breakdown Service Area
          </h2>
        </div>
        <p className="text-sm font-medium text-[#334155]">
          Select a county below to inspect local dispatch times and covered towns [DEMO].
        </p>
      </div>

      {/* Accessible County Selector Buttons */}
      <div
        role="tablist"
        aria-label="Covered Leinster counties"
        className="mt-5 flex flex-wrap gap-3"
      >
        {SERVICE_COUNTIES.map((county) => {
          const isSelected = county.id === selectedId;
          return (
            <button
              key={county.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="county-detail-panel"
              onClick={() => setSelectedId(county.id)}
              className={`min-h-[48px] border-2 px-4 text-sm font-extrabold transition-colors ${
                isSelected
                  ? 'border-[#1E293B] bg-[#1E293B] text-white'
                  : 'border-slate-300 bg-white text-[#1E293B] hover:border-[#1E293B]'
              }`}
            >
              {county.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Local Schematic SVG Map */}
        <div className="lg:col-span-5">
          <div className="border-2 border-slate-300 bg-slate-50 p-4">
            <svg
              viewBox="0 0 360 340"
              width="360"
              height="340"
              role="img"
              aria-label="Schematic service coverage map of Dublin, Wicklow, Kildare, Meath, and Louth"
              className="mx-auto h-auto w-full max-w-sm"
            >
              <rect x="0" y="0" width="360" height="340" fill="#F8FAFC" />
              {/* Irish Sea label */}
              <text
                x="302"
                y="175"
                fill="#475569"
                fontSize="11"
                fontWeight="700"
                transform="rotate(90 302 175)"
              >
                IRISH SEA
              </text>

              {mapPolygons.map((region) => {
                const isSelected = region.id === selectedId;
                return (
                  <g
                    key={region.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select County ${region.label}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(region.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(region.id);
                      }
                    }}
                    className="cursor-pointer select-none focus-visible:outline-[3px] focus-visible:outline-[#C2410C]"
                  >
                    <polygon
                      points={region.points}
                      fill={isSelected ? '#047857' : '#E2E8F0'}
                      stroke="#1E293B"
                      strokeWidth="2.5"
                    />
                    <text
                      x={region.cx}
                      y={region.cy}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#1E293B'}
                      fontSize="13"
                      fontWeight="800"
                      pointerEvents="none"
                    >
                      {region.label}
                    </text>
                  </g>
                );
              })}

              {/* Dublin 12 Main Depot Marker */}
              <circle cx="242" cy="178" r="6" fill="#C2410C" stroke="#FFFFFF" strokeWidth="2" pointerEvents="none" />
              <text x="195" y="194" fill="#FFFFFF" fontSize="9" fontWeight="800" pointerEvents="none" className="select-none">
                D12 DEPOT
              </text>
            </svg>
          </div>
        </div>

        {/* Active County Details Panel */}
        <div
          id="county-detail-panel"
          role="tabpanel"
          className="border-2 border-[#1E293B] bg-slate-50 p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 pb-4">
            <h3 className="text-xl font-extrabold text-[#1E293B]">
              {activeCounty.name}
            </h3>
            <span className="bg-[#047857] px-3 py-1 text-xs font-extrabold text-white tabular-nums">
              {activeCounty.completedDemo}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 tabular-nums">
            <div className="border-2 border-slate-200 bg-white p-3.5">
              <dt className="text-xs font-bold text-[#334155] uppercase">
                Survey Lead Time
              </dt>
              <dd className="mt-1 text-base font-extrabold text-[#1E293B]">
                {activeCounty.surveyLeadTime}
              </dd>
            </div>
            <div className="border-2 border-slate-200 bg-white p-3.5">
              <dt className="text-xs font-bold text-[#334155] uppercase">
                24/7 Breakdown Target
              </dt>
              <dd className="mt-1 text-base font-extrabold text-[#C2410C]">
                {activeCounty.emergencyResponse}
              </dd>
            </div>
            <div className="border-2 border-slate-200 bg-white p-3.5 sm:col-span-2">
              <dt className="text-xs font-bold text-[#334155] uppercase">
                Key Towns &amp; Suburbs Covered
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#1E293B]">
                {activeCounty.sampleTowns}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/contact#survey-form"
              className="inline-flex min-h-[52px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
            >
              Book Survey in {activeCounty.name}
            </Link>
            <span className="text-xs font-semibold text-[#334155]">
              Dispatch base: {activeCounty.hubDistance}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

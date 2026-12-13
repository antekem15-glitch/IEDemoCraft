'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { PROJECTS } from '@/data/siteData';
import PhotoSlot from '@/components/PhotoSlot';

const COUNTY_FILTERS = [
  { id: 'all', label: 'All Leinster' },
  { id: 'dublin', label: 'County Dublin' },
  { id: 'wicklow', label: 'County Wicklow' },
  { id: 'kildare', label: 'County Kildare' },
  { id: 'meath', label: 'County Meath' },
];

const SYSTEM_FILTERS = [
  { id: 'all', label: 'All Systems' },
  { id: 'Air-to-Water Heat Pump', label: 'Air-to-Water Only' },
  { id: 'Heat Pump + Solar PV', label: 'Heat Pump + Solar PV' },
];

export default function ProjectsFilterClient() {
  const [countyFilter, setCountyFilter] = useState('all');
  const [systemFilter, setSystemFilter] = useState('all');

  const filtered = useMemo(() => {
    return PROJECTS.filter((project) => {
      const countyOk = countyFilter === 'all' || project.countyId === countyFilter;
      const systemOk = systemFilter === 'all' || project.systemType === systemFilter;
      return countyOk && systemOk;
    });
  }, [countyFilter, systemFilter]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="border-2 border-[#1E293B] bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-[#334155] uppercase">
              Filter by County
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {COUNTY_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={countyFilter === item.id}
                  onClick={() => setCountyFilter(item.id)}
                  className={`min-h-[44px] border-2 px-3.5 text-xs font-extrabold transition-colors ${
                    countyFilter === item.id
                      ? 'border-[#1E293B] bg-[#1E293B] text-white'
                      : 'border-slate-300 bg-white text-[#1E293B] hover:border-[#1E293B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold tracking-wide text-[#334155] uppercase">
              Filter by System Scope
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SYSTEM_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={systemFilter === item.id}
                  onClick={() => setSystemFilter(item.id)}
                  className={`min-h-[44px] border-2 px-3.5 text-xs font-extrabold transition-colors ${
                    systemFilter === item.id
                      ? 'border-[#047857] bg-[#047857] text-white'
                      : 'border-slate-300 bg-white text-[#1E293B] hover:border-[#1E293B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="mt-8 border-2 border-[#1E293B] bg-white p-8 text-center">
          <h2 className="text-lg font-extrabold text-[#1E293B]">
            No sample projects match that exact county and system filter.
          </h2>
          <p className="mt-2 text-sm text-[#334155]">
            Reset the filters to browse all Leinster retrofit case studies [DEMO].
          </p>
          <button
            type="button"
            onClick={() => {
              setCountyFilter('all');
              setSystemFilter('all');
            }}
            className="mt-4 min-h-[48px] border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white hover:bg-slate-900"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="border-2 border-[#1E293B] bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1E293B] bg-slate-50 px-6 py-4">
                <div>
                  <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
                    {project.location} · {project.systemType}
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#1E293B]">
                    {project.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="border-2 border-[#1E293B] bg-white px-3 py-1 text-xs font-extrabold text-[#1E293B]">
                    BER {project.berBefore} to {project.berAfter} [DEMO]
                  </span>
                </div>
              </div>

              <div className="p-6">
                {/* Side-by-Side Before & After PhotoSlots */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <PhotoSlot
                    tag="BEFORE"
                    aspect="4:3"
                    label={project.beforeSlot.code}
                    alt={project.beforeSlot.alt}
                    caption={`Pre-works condition: ${project.location} [DEMO]`}
                  />
                  <PhotoSlot
                    tag="AFTER"
                    aspect="4:3"
                    label={project.afterSlot.code}
                    alt={project.afterSlot.alt}
                    caption={`Commissioned handover: ${project.location} [DEMO]`}
                  />
                </div>

                {/* Spec Table */}
                <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 tabular-nums">
                  <div className="border-2 border-slate-200 bg-slate-50 p-3">
                    <dt className="text-xs font-bold text-[#334155] uppercase">Installed System</dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">{project.unitInstalled}</dd>
                  </div>
                  <div className="border-2 border-slate-200 bg-slate-50 p-3">
                    <dt className="text-xs font-bold text-[#334155] uppercase">Measured HLI</dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">{project.hliScore}</dd>
                  </div>
                  <div className="border-2 border-slate-200 bg-slate-50 p-3">
                    <dt className="text-xs font-bold text-[#334155] uppercase">Install Duration</dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">{project.installDuration}</dd>
                  </div>
                  <div className="border-2 border-slate-200 bg-slate-50 p-3">
                    <dt className="text-xs font-bold text-[#334155] uppercase">SEAI Grant Scope</dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#047857]">{project.grantApplied}</dd>
                  </div>
                </dl>

                <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                  <strong className="text-[#1E293B]">Engineering Notes:</strong> {project.engineeringNote}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                  <span className="text-xs font-semibold text-[#334155]">
                    {project.propertySummary}
                  </span>
                  <Link
                    href={`/contact?service=${
                      project.systemType.includes('Solar') ? 'heat-pump-solar' : 'air-to-water'
                    }#survey-form`}
                    className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-4 text-xs font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
                  >
                    Request Similar Retrofit Survey
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

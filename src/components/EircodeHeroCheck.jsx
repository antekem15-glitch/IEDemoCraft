'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { resolveCountyFromEircode } from '@/data/siteData';
import { pushCroEvent } from '@/lib/consentManager';

export default function EircodeHeroCheck() {
  const router = useRouter();
  const [eircode, setEircode] = useState('');
  const [fuel, setFuel] = useState('oil');
  const [buildEra, setBuildEra] = useState('pre2021');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCheck = (event) => {
    event.preventDefault();
    const cleaned = eircode.trim().toUpperCase();
    const eircodePattern = /^[A-Z0-9]{3}\s?[A-Z0-9]{4}$/;

    if (!cleaned || !eircodePattern.test(cleaned)) {
      setError('Enter a valid 7-character Irish Eircode (for example D12 X555 or A98 P2K1).');
      setResult(null);
      pushCroEvent('form_validation_error', {
        form_id: 'hero_eircode_check',
        field: 'eircode',
      });
      return;
    }

    setError('');
    const county = resolveCountyFromEircode(cleaned);
    const grantEligible = buildEra === 'pre2021';

    setResult({
      eircode: cleaned.replace(/^([A-Z0-9]{3})\s?([A-Z0-9]{4})$/, '$1 $2'),
      county,
      fuel,
      grantEligible,
    });

    pushCroEvent('funnel_step_complete', {
      step_name: 'hero_eircode_check_completed',
      county: county ? county.id : 'outside_leinster',
      current_fuel: fuel,
    });
  };

  const handleProceedToSurvey = () => {
    if (!result) {
      return;
    }
    const params = new URLSearchParams({
      eircode: result.eircode,
      fuel: result.fuel,
      service: 'air-to-water',
    });
    router.push(`/contact?${params.toString()}#survey-form`);
  };

  return (
    <div className="border-2 border-[#1E293B] bg-white p-6">
      <div className="border-b-2 border-slate-200 pb-4">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Instant Eircode &amp; Grant Check [DEMO]
        </p>
        <h2 className="mt-1 text-xl font-extrabold text-[#1E293B]">
          Check Leinster Survey Slot &amp; SEAI Eligibility
        </h2>
      </div>

      <form onSubmit={handleCheck} noValidate className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="hero-eircode"
            className="block text-sm font-bold text-[#1E293B]"
          >
            Property Eircode
          </label>
          <input
            id="hero-eircode"
            name="eircode"
            type="text"
            inputMode="text"
            autoComplete="postal-code"
            placeholder="e.g. A98 P2K1 or D14 F890"
            value={eircode}
            onChange={(e) => setEircode(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'hero-eircode-error' : 'hero-eircode-hint'}
            className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base font-semibold text-[#1E293B] uppercase placeholder:normal-case placeholder:font-normal placeholder:text-slate-500"
          />
          {error ? (
            <p id="hero-eircode-error" role="alert" className="mt-1.5 text-xs font-bold text-[#9A3412]">
              {error}
            </p>
          ) : (
            <p id="hero-eircode-hint" className="mt-1.5 text-xs text-[#334155]">
              Covers Dublin, Wicklow, Kildare, Meath, and Louth.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="hero-fuel"
              className="block text-sm font-bold text-[#1E293B]"
            >
              Current Heating Fuel
            </label>
            <select
              id="hero-fuel"
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              <option value="oil">Kerosene / Oil Boiler</option>
              <option value="gas">Natural Gas Boiler</option>
              <option value="lpg">Bulk LPG</option>
              <option value="electric">Direct Electric / Storage</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="hero-era"
              className="block text-sm font-bold text-[#1E293B]"
            >
              Home Built &amp; Occupied
            </label>
            <select
              id="hero-era"
              value={buildEra}
              onChange={(e) => setBuildEra(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              <option value="pre2021">Before 2021 (SEAI Grant Era)</option>
              <option value="2021plus">2021 or Newer</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
        >
          Check Eircode &amp; Grant Pathway
        </button>

        <p className="text-xs font-medium text-[#334155]">
          No personal details required for this instant check · Callback within 2 working hours if you request a survey [DEMO SLA].
        </p>
      </form>

      {result ? (
        <div
          aria-live="polite"
          className="mt-5 border-2 border-[#047857] bg-slate-50 p-4"
        >
          <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
            Result for {result.eircode} [DEMO]
          </p>

          {result.county ? (
            <>
              <p className="mt-1 text-base font-extrabold text-[#1E293B]">
                In-House Crew Covers {result.county.name}
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#1E293B] sm:grid-cols-2 tabular-nums">
                <div className="border border-slate-300 bg-white p-2.5">
                  <dt className="font-bold text-[#334155]">Survey Availability</dt>
                  <dd className="mt-0.5 font-extrabold">{result.county.surveyLeadTime}</dd>
                </div>
                <div className="border border-slate-300 bg-white p-2.5">
                  <dt className="font-bold text-[#334155]">SEAI Heat Pump Grant</dt>
                  <dd className="mt-0.5 font-extrabold text-[#047857]">
                    {result.grantEligible
                      ? 'Up to EUR 6,500 (Subject to HLI <= 2.0)'
                      : 'Built 2021+: Standard Grant Not Applicable'}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={handleProceedToSurvey}
                className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-4 text-sm font-extrabold text-white hover:bg-slate-900"
              >
                Continue to HLI Survey Booking with {result.eircode}
              </button>
            </>
          ) : (
            <div className="mt-1 text-sm text-[#1E293B]">
              <p className="font-bold">
                Eircode {result.eircode} sits outside our core Dublin, Wicklow, Kildare, Meath, and Louth dispatch zone.
              </p>
              <p className="mt-1 text-xs text-[#334155]">
                For full whole-home retrofits (Heat Pump + Solar PV), submit an enquiry and our engineering desk will confirm whether we can schedule a regional crew.
              </p>
              <button
                type="button"
                onClick={handleProceedToSurvey}
                className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-4 text-sm font-extrabold text-white hover:bg-slate-900"
              >
                Request Regional Survey Check for {result.eircode}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

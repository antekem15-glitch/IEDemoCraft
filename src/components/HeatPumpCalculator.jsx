'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { pushCroEvent } from '@/lib/consentManager';

const PROPERTY_TYPES = [
  { id: 'semi-d', label: 'Semi-Detached', factor: 1.0 },
  { id: 'detached', label: 'Detached House', factor: 1.15 },
  { id: 'bungalow', label: 'Bungalow', factor: 1.1 },
  { id: 'terraced', label: 'Terraced / Townhouse', factor: 0.9 },
];

const INSULATION_LEVELS = [
  { id: 'good', label: 'Attic + Wall Insulation Upgraded', wPerM2: 48, hliNote: 'Strong candidate for HLI <= 2.0' },
  { id: 'partial', label: 'Standard 1990s / 2000s Insulation', wPerM2: 60, hliNote: 'Likely meets HLI after minor attic/draught top-up' },
  { id: 'older', label: 'Pre-1985 Uninsulated Walls', wPerM2: 75, hliNote: 'Fabric upgrade usually required before SEAI grant' },
];

const FUEL_COSTS_DEMO = {
  oil: { label: 'Kerosene Oil', baselineMultiplier: 1.38 },
  gas: { label: 'Natural Gas', baselineMultiplier: 1.18 },
  lpg: { label: 'Bulk LPG', baselineMultiplier: 1.55 },
  electric: { label: 'Direct Electric', baselineMultiplier: 1.9 },
};

export default function HeatPumpCalculator() {
  const router = useRouter();
  const [propertyType, setPropertyType] = useState('semi-d');
  const [floorArea, setFloorArea] = useState(140);
  const [insulation, setInsulation] = useState('partial');
  const [currentFuel, setCurrentFuel] = useState('oil');
  const [includeSolar, setIncludeSolar] = useState(true);

  const estimate = useMemo(() => {
    const prop = PROPERTY_TYPES.find((p) => p.id === propertyType) || PROPERTY_TYPES[0];
    const ins = INSULATION_LEVELS.find((i) => i.id === insulation) || INSULATION_LEVELS[1];
    const fuel = FUEL_COSTS_DEMO[currentFuel] || FUEL_COSTS_DEMO.oil;

    const rawKw = (floorArea * ins.wPerM2 * prop.factor) / 1000;
    const recommendedKw = Math.max(6, Math.min(16, Math.ceil(rawKw)));
    const heatPumpGrant = 6500;
    const solarGrant = includeSolar ? 1800 : 0;
    const totalGrant = heatPumpGrant + solarGrant;

    // Illustrative [DEMO] running-cost band only, clearly flagged as [DEMO]
    const baseAnnualHpCost = Math.round(floorArea * (includeSolar ? 6.4 : 8.2));
    const oldAnnualFuelCost = Math.round(baseAnnualHpCost * fuel.baselineMultiplier);
    const indicativeAnnualDiff = Math.max(250, oldAnnualFuelCost - baseAnnualHpCost);

    return {
      recommendedKw,
      heatPumpGrant,
      solarGrant,
      totalGrant,
      indicativeAnnualDiff,
      hliNote: ins.hliNote,
      fuelLabel: fuel.label,
    };
  }, [propertyType, floorArea, insulation, currentFuel, includeSolar]);

  const adjustArea = (delta) => {
    setFloorArea((prev) => Math.max(70, Math.min(320, prev + delta)));
  };

  const handleLockEstimate = () => {
    pushCroEvent('funnel_step_complete', {
      step_name: 'heat_pump_calculator_submitted',
      recommended_kw: estimate.recommendedKw,
      include_solar: includeSolar,
    });
    const params = new URLSearchParams({
      service: includeSolar ? 'heat-pump-solar' : 'air-to-water',
      property: propertyType,
      fuel: currentFuel,
      kw: String(estimate.recommendedKw),
    });
    router.push(`/contact?${params.toString()}#survey-form`);
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="border-2 border-[#1E293B] bg-white"
    >
      <div className="border-b-2 border-[#1E293B] bg-[#1E293B] px-6 py-5 text-white">
        <p className="text-xs font-extrabold tracking-wide text-[#FDBA74] uppercase">
          Illustrative Pre-Qualification Tool [DEMO]
        </p>
        <h2 id="calculator-heading" className="mt-1 text-2xl font-extrabold">
          Heat Pump Sizing &amp; SEAI Grant Estimator
        </h2>
        <p className="mt-1 text-sm text-slate-200">
          Get an indicative kW output and grant band in 20 seconds before booking a room-by-room HLI Technical Assessment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 p-6 lg:col-span-7 lg:border-r-2 lg:border-[#1E293B]">
          {/* Property Type */}
          <fieldset>
            <legend className="text-sm font-extrabold text-[#1E293B]">
              1. Property Type
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {PROPERTY_TYPES.map((item) => {
                const active = propertyType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPropertyType(item.id)}
                    className={`min-h-[48px] border-2 px-3 py-2 text-left text-sm font-bold transition-colors ${
                      active
                        ? 'border-[#1E293B] bg-[#1E293B] text-white'
                        : 'border-slate-300 bg-white text-[#1E293B] hover:border-[#1E293B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Floor Area with Click Alternatives (WCAG 2.2 SC 2.5.7 Dragging Movements) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="calc-floor-area" className="text-sm font-extrabold text-[#1E293B]">
                2. Heated Floor Area (m2)
              </label>
              <span className="border-2 border-[#1E293B] bg-slate-50 px-3 py-1 text-base font-extrabold text-[#1E293B] tabular-nums">
                {floorArea} m2
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => adjustArea(-10)}
                aria-label="Decrease floor area by 10 square metres"
                className="min-h-[48px] min-w-[48px] shrink-0 border-2 border-[#1E293B] bg-white text-base font-extrabold text-[#1E293B] hover:bg-slate-100"
              >
                -10
              </button>
              <input
                id="calc-floor-area"
                type="range"
                min={70}
                max={320}
                step={5}
                value={floorArea}
                onChange={(e) => setFloorArea(Number(e.target.value))}
                className="h-3 w-full accent-[#047857]"
              />
              <button
                type="button"
                onClick={() => adjustArea(10)}
                aria-label="Increase floor area by 10 square metres"
                className="min-h-[48px] min-w-[48px] shrink-0 border-2 border-[#1E293B] bg-white text-base font-extrabold text-[#1E293B] hover:bg-slate-100"
              >
                +10
              </button>
            </div>
          </div>

          {/* Current Fuel & Insulation */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-fuel" className="block text-sm font-extrabold text-[#1E293B]">
                3. Current Heating System
              </label>
              <select
                id="calc-fuel"
                value={currentFuel}
                onChange={(e) => setCurrentFuel(e.target.value)}
                className="mt-2 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
              >
                <option value="oil">Kerosene Oil Boiler</option>
                <option value="gas">Natural Gas Boiler</option>
                <option value="lpg">Bulk LPG</option>
                <option value="electric">Direct Electric Heating</option>
              </select>
            </div>

            <div>
              <label htmlFor="calc-insulation" className="block text-sm font-extrabold text-[#1E293B]">
                4. Insulation Status
              </label>
              <select
                id="calc-insulation"
                value={insulation}
                onChange={(e) => setInsulation(e.target.value)}
                className="mt-2 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
              >
                {INSULATION_LEVELS.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Solar PV Pairing Toggle */}
          <label
            htmlFor="calc-solar"
            className="flex items-start gap-3 border-2 border-slate-300 bg-slate-50 p-4 hover:border-[#1E293B]"
          >
            <input
              id="calc-solar"
              type="checkbox"
              checked={includeSolar}
              onChange={(e) => setIncludeSolar(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
            />
            <span className="text-sm text-[#1E293B]">
              <strong className="block font-extrabold">
                Include Solar PV + Hybrid Battery Pairing (+EUR 1,800 SEAI PV Grant)
              </strong>
              <span className="text-xs text-[#334155]">
                Offsets daytime heat pump hot-water cycles and qualifies for 0% domestic Solar PV VAT in Ireland.
              </span>
            </span>
          </label>
        </div>

        {/* Output Summary Column */}
        <div className="flex flex-col justify-between bg-slate-50 p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
              Indicative Engineering Output [DEMO]
            </p>

            <dl className="mt-4 space-y-3 tabular-nums">
              <div className="border-2 border-[#1E293B] bg-white p-4">
                <dt className="text-xs font-bold text-[#334155] uppercase">
                  Estimated Heat Pump Capacity [DEMO]
                </dt>
                <dd className="mt-1 text-3xl font-black text-[#1E293B]">
                  {estimate.recommendedKw} kW
                </dd>
              </div>

              <div className="border-2 border-[#047857] bg-white p-4">
                <dt className="text-xs font-bold text-[#334155] uppercase">
                  Potential SEAI Grant Support (Pre-2021 Home)
                </dt>
                <dd className="mt-1 text-3xl font-black text-[#047857]">
                  Up to EUR {estimate.totalGrant.toLocaleString('en-IE')}
                </dd>
                <dd className="mt-1 text-xs text-[#334155]">
                  EUR {estimate.heatPumpGrant.toLocaleString('en-IE')} Heat Pump
                  {includeSolar
                    ? ` + EUR ${estimate.solarGrant.toLocaleString('en-IE')} Solar PV`
                    : ''}{' '}
                  subject to SEAI Technical Assessment.
                </dd>
              </div>

              <div className="border-2 border-slate-300 bg-white p-4">
                <dt className="text-xs font-bold text-[#334155] uppercase">
                  Illustrative Annual Fuel Delta vs. {estimate.fuelLabel} [DEMO]
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-[#1E293B]">
                  ~EUR {estimate.indicativeAnnualDiff.toLocaleString('en-IE')} / yr [DEMO]
                </dd>
                <dd className="mt-1 text-xs text-[#334155]">
                  {estimate.hliNote}. Final figures require an on-site heat loss calculation and tariff review.
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleLockEstimate}
              className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
            >
              Send These Specs for Fixed HLI Quote
            </button>
            <p className="mt-2 text-xs text-[#334155]">
              Pre-fills your system size ({estimate.recommendedKw} kW) directly into our Technical Survey booking form.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

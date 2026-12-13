import Link from 'next/link';
import HeatPumpCalculator from '@/components/HeatPumpCalculator';

export const metadata = {
  title: 'SEAI Heat Pump & Solar PV Grants (Ireland)',
  description:
    'Plain-English guide to the Irish SEAI Heat Pump System Grant (up to EUR 6,500), Technical Assessment (HLI <= 2.0), and Solar PV Grant (up to EUR 1,800) [DEMO].',
};

const GRANT_STAGES = [
  {
    step: '01',
    title: 'SEAI Technical Assessment & HLI Verification',
    body: 'An independent SEAI-registered Technical Advisor measures your home fabric and calculates the Heat Loss Indicator (HLI). For individual grants, homes built before 2021 normally target HLI <= 2.0 W/K m2 (or up to 2.3 with approved secondary works).',
  },
  {
    step: '02',
    title: 'Online SEAI Grant Approval Before Works Start',
    body: 'Never begin physical installation before formal SEAI grant approval is issued. Our grants desk prepares your MPRN details and system specification so approval clears cleanly.',
  },
  {
    step: '03',
    title: 'In-House Installation & Low-Temp Commissioning',
    body: 'Our plumbing, F-Gas, and Safe Electric crews install the heat pump, insulated cylinder, any upgraded radiators, and weather-compensated controls over 4 to 5 working days.',
  },
  {
    step: '04',
    title: 'Post-Works BER & Grant Payout',
    body: 'Once commissioned, the post-works BER certificate and installer declaration are uploaded to SEAI so your EUR 6,500 Heat Pump Grant (plus EUR 1,800 Solar PV Grant if paired) is paid directly.',
  },
];

export default function GrantsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Republic of Ireland · SEAI Home Energy Grants Overview
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          How Irish SEAI Heat Pump &amp; Solar PV Grants Work
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Grant paperwork should never stall a heating upgrade. Here are the exact eligibility rules and steps for homeowners across Leinster. Final grant amounts and scheme rules are governed by SEAI at the date of application.
        </p>
      </div>

      {/* Summary Grant Figures */}
      <dl className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 tabular-nums">
        <div className="border-2 border-[#1E293B] bg-white p-6">
          <dt className="text-xs font-extrabold text-[#334155] uppercase">
            Air-to-Water Heat Pump Grant (House)
          </dt>
          <dd className="mt-2 text-3xl font-black text-[#047857]">EUR 6,500</dd>
          <dd className="mt-1 text-xs text-[#334155]">
            Houses built &amp; occupied before 2021 (EUR 4,500 for apartments; subject to SEAI HLI criteria).
          </dd>
        </div>

        <div className="border-2 border-[#1E293B] bg-white p-6">
          <dt className="text-xs font-extrabold text-[#334155] uppercase">
            SEAI Technical Assessment Grant
          </dt>
          <dd className="mt-2 text-3xl font-black text-[#1E293B]">EUR 200</dd>
          <dd className="mt-1 text-xs text-[#334155]">
            Contribution toward the independent Technical Advisor report required prior to heat pump installation.
          </dd>
        </div>

        <div className="border-2 border-[#1E293B] bg-white p-6">
          <dt className="text-xs font-extrabold text-[#334155] uppercase">
            SEAI Solar PV Grant (+ 0% VAT)
          </dt>
          <dd className="mt-2 text-3xl font-black text-[#047857]">Up to EUR 1,800</dd>
          <dd className="mt-1 text-xs text-[#334155]">
            Combinable with your heat pump retrofit on qualifying domestic homes built before 2021.
          </dd>
        </div>
      </dl>

      {/* 4-Stage Process Grid (2x2 for visual rhythm, not generic 3-step circles) */}
      <section aria-labelledby="grant-steps-heading" className="mt-12">
        <h2 id="grant-steps-heading" className="text-2xl font-extrabold text-[#1E293B]">
          Four Steps From Initial Check to Grant Payout
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {GRANT_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="border-2 border-[#1E293B] bg-white p-6"
            >
              <span className="inline-block bg-[#1E293B] px-2.5 py-1 text-xs font-black text-white tabular-nums">
                STAGE {stage.step}
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#1E293B]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {stage.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded Estimator */}
      <div className="mt-12">
        <HeatPumpCalculator />
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/contact#survey-form"
          className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-8 text-base font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
        >
          Book Your Pre-Grant Technical Assessment
        </Link>
      </div>
    </div>
  );
}

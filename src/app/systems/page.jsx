import Link from 'next/link';
import { SYSTEMS, COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Heat Pump, Solar PV & Hydronic Systems',
  description:
    'Detailed Irish residential specifications and indicative VAT-inclusive [DEMO] pricing for air-to-water heat pumps, Solar PV hybrid batteries, low-temp radiators, and 24/7 breakdown cover.',
};

export default function SystemsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Irish Mechanical &amp; Renewable Systems · VAT-Transparent [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          Air-to-Water Heat Pumps, Solar PV &amp; Hydronic Engineering
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Every package below includes an indicative [DEMO] starting price with Irish VAT status clearly stated (13.5% reduced VAT on residential heating retrofits, 0% VAT on qualifying domestic Solar PV supply and install) alongside a realistic reference specification.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {SYSTEMS.map((sys) => (
          <section
            key={sys.id}
            id={sys.id}
            className="border-2 border-[#1E293B] bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1E293B] bg-slate-50 px-6 py-5">
              <div>
                <span className="inline-block bg-[#1E293B] px-2.5 py-1 text-xs font-extrabold text-white uppercase">
                  {sys.badge}
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#1E293B]">
                  {sys.title}
                </h2>
              </div>
              <p className="border-2 border-[#047857] bg-white px-4 py-2 text-sm font-extrabold text-[#047857] tabular-nums">
                {sys.priceFromDemo}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#334155]">{sys.summary}</p>
                <h3 className="mt-5 text-sm font-extrabold tracking-wide text-[#1E293B] uppercase">
                  Included Engineering Deliverables
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#1E293B]">
                  {sys.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="font-black text-[#047857]">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-l-4 border-[#047857] bg-slate-50 p-3.5 text-xs text-[#334155]">
                  <strong className="text-[#1E293B]">Pricing Scope Example:</strong>{' '}
                  {sys.priceScopeDemo}
                </p>
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <dl className="grid grid-cols-2 gap-3 tabular-nums">
                  {sys.specs.map((spec) => (
                    <div key={spec.label} className="border-2 border-slate-200 bg-slate-50 p-3.5">
                      <dt className="text-xs font-bold text-[#334155] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm font-extrabold text-[#1E293B]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${
                      sys.id === 'servicing-breakdown' ? 'emergency-breakdown' : sys.id
                    }#survey-form`}
                    className="inline-flex min-h-[56px] flex-1 items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
                  >
                    Request Quote for This System
                  </Link>
                  {sys.id === 'servicing-breakdown' ? (
                    <a
                      href={COMPANY.phoneEmergencyHref}
                      className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
                    >
                      Call {COMPANY.phoneEmergency}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

import Link from 'next/link';
import { COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Legal Notice & Company Information (Ireland)',
  description:
    'Statutory Irish company information under the Companies Act 2014, E-Commerce Regulations 2003, and Consumer Rights Act 2022 [DEMO].',
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-6 sm:p-10">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Republic of Ireland · Companies Act 2014 &amp; E-Commerce Regulations 2003
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          Legal Notice &amp; Company Information
        </h1>

        <div className="mt-6 border-2 border-[#C2410C] bg-orange-50 p-4 text-sm font-bold text-[#9A3412]">
          DEMO DISCLOSURE: {COMPANY.name} is a fictional demonstration entity. Replace all [DEMO] registration, VAT, address, and contact entries with verified Companies Registration Office (CRO) details before live publication.
        </div>

        <dl className="mt-8 divide-y-2 divide-slate-200 border-y-2 border-slate-200 text-sm tabular-nums">
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Registered Company Name</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.name}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Legal Form &amp; Place of Registration</dt>
            <dd className="text-[#334155] sm:col-span-2">
              Private Company Limited by Shares (LTD), registered in Ireland [DEMO]
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">CRO Number</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.croNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Irish VAT Number</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.vatNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Registered Office Address</dt>
            <dd className="text-[#334155] sm:col-span-2">{COMPANY.registeredOffice}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-extrabold text-[#1E293B]">Telephone &amp; Email</dt>
            <dd className="space-y-1 text-[#334155] sm:col-span-2">
              <p>
                General Desk:{' '}
                <a href={COMPANY.phoneGeneralHref} className="font-bold text-[#047857] underline">
                  {COMPANY.phoneGeneral}
                </a>
              </p>
              <p>
                24/7 Emergency:{' '}
                <a href={COMPANY.phoneEmergencyHref} className="font-bold text-[#C2410C] underline">
                  {COMPANY.phoneEmergency}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${COMPANY.emailGeneral}`} className="font-bold text-[#047857] underline">
                  {COMPANY.emailGeneral}
                </a>
              </p>
            </dd>
          </div>
        </dl>

        <section className="mt-8 space-y-4 text-sm leading-relaxed text-[#334155]">
          <h2 className="text-xl font-extrabold text-[#1E293B]">
            Consumer Rights &amp; Distance Contracts (Ireland)
          </h2>
          <p>
            Domestic residential heating and renewable energy contracts in the Republic of Ireland are governed by the <strong>Consumer Rights Act 2022</strong> and the <strong>European Union (Consumer Information, Cancellation and Other Rights) Regulations 2013 (S.I. No. 484/2013)</strong>.
          </p>
          <p>
            Where an off-premises or distance contract is concluded with a consumer, a statutory <strong>14-day cooling-off / cancellation period</strong> applies unless the consumer expressly requests urgent emergency repair or immediate commencement of works and acknowledges the statutory waiver rules.
          </p>

          <h2 className="pt-4 text-xl font-extrabold text-[#1E293B]">
            Pricing &amp; Review Transparency
          </h2>
          <p>
            All indicative domestic prices displayed on this demo site state Irish VAT treatment explicitly (13.5% reduced VAT rate for residential heating retrofits and servicing; 0% VAT for qualifying domestic Solar PV supply and installation). Sample homeowner reviews are clearly labelled [DEMO]; on live production sites, review authenticity verification methods are disclosed in compliance with the EU Omnibus Directive as transposed in Ireland.
          </p>

          <h2 className="pt-4 text-xl font-extrabold text-[#1E293B]">
            Related Compliance Pages
          </h2>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/privacy" className="font-bold text-[#047857] underline underline-offset-4">
              Privacy Policy (EU GDPR &amp; Irish DPA 2018)
            </Link>
            <Link href="/accessibility" className="font-bold text-[#047857] underline underline-offset-4">
              Accessibility Statement (WCAG 2.2 AA)
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

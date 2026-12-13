import Link from 'next/link';
import { COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Page Not Found (404)',
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-8">
        <p className="text-xs font-extrabold tracking-wide text-[#C2410C] uppercase tabular-nums">
          Error 404 · Route Not Found
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          That heating or grant page could not be found.
        </h1>
        <p className="mt-3 text-base text-[#334155]">
          The link may have moved or been mistyped. Use the shortcuts below to run an Eircode grant check, meet our Leinster engineers, or call our 24/7 breakdown desk directly.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Return to Home &amp; Eircode Check
          </Link>
          <a
            href={COMPANY.phoneEmergencyHref}
            className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white tabular-nums hover:bg-slate-900"
          >
            24/7 Breakdown: {COMPANY.phoneEmergency}
          </a>
          <Link
            href="/team"
            className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-white px-5 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
          >
            Meet the Engineering Team
          </Link>
        </div>
      </div>
    </section>
  );
}

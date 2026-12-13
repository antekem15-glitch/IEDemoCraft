import { Suspense } from 'react';
import { COMPANY } from '@/data/siteData';
import ContactFormWithParams from '@/components/ContactFormWithParams';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import TwoClickMapEmbed from '@/components/TwoClickMapEmbed';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'Book Technical Survey & 24/7 Heating Breakdown [DEMO]',
  description:
    'Request an Irish SEAI HLI Technical Assessment, fixed heat pump quote, or immediate 24/7 heating breakdown dispatch across Dublin, Wicklow, Kildare, Meath, and Louth [DEMO].',
};

export default function ContactPage() {

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Leinster Engineering Desk &amp; 24/7 Breakdown Dispatch [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          Book a Heat Pump Survey or Call Our Emergency Heating Line
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Whether you are planning an oil-to-heat-pump retrofit or dealing with a sudden no-heat fault, you reach our Dublin 12 engineering team directly.
        </p>
      </div>

      {/* Prominent 24/7 Emergency Breakdown Banner */}
      <section
        id="emergency"
        aria-labelledby="emergency-heading"
        className="mt-8 border-2 border-[#1E293B] bg-[#1E293B] p-6 text-white"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-[#FDBA74] uppercase">
              Urgent Heating Breakdown · Priority Mobile Callout
            </p>
            <h2 id="emergency-heading" className="mt-1 text-xl font-extrabold">
              No Heating or Hot Water Right Now? Call Directly for Immediate Triage.
            </h2>
            <p className="mt-1 text-sm text-slate-200">
              Direct phone callouts achieve fastest resolution on lockouts, pressure loss, and valve faults across Dublin, Wicklow, and Kildare.
            </p>
          </div>
          <a
            href={COMPANY.phoneEmergencyHref}
            className="inline-flex min-h-[56px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#C2410C] bg-[#C2410C] px-6 text-base font-extrabold text-white tabular-nums hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Call 24/7: {COMPANY.phoneEmergency}
          </a>
        </div>
      </section>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Main Lead Form */}
        <div className="lg:col-span-7">
          <Suspense fallback={<LeadCaptureForm />}>
            <ContactFormWithParams />
          </Suspense>
        </div>

        {/* Direct Contact & 2-Click Privacy Map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border-2 border-[#1E293B] bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              Dublin 12 Engineering Depot [DEMO]
            </h2>
            <dl className="mt-4 space-y-3 text-sm text-[#334155] tabular-nums">
              <div>
                <dt className="font-extrabold text-[#1E293B]">Address</dt>
                <dd>{COMPANY.registeredOffice}</dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">Surveys &amp; Grants Desk</dt>
                <dd>
                  <a
                    href={COMPANY.phoneGeneralHref}
                    className="font-bold text-[#047857] underline underline-offset-4"
                  >
                    {COMPANY.phoneGeneral}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">24/7 Emergency Breakdown</dt>
                <dd>
                  <a
                    href={COMPANY.phoneEmergencyHref}
                    className="font-bold text-[#C2410C] underline underline-offset-4"
                  >
                    {COMPANY.phoneEmergency}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY.emailGeneral}`}
                    className="font-bold text-[#047857] underline underline-offset-4"
                  >
                    {COMPANY.emailGeneral}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-extrabold text-[#1E293B]">Operating Hours</dt>
                <dd>{COMPANY.hours}</dd>
              </div>
            </dl>
          </div>

          <TwoClickMapEmbed />

          <PhotoSlot
            tag="WAREHOUSE"
            aspect="16:10"
            label="[WAREHOUSE PHOTO: Unit 14 Naas Road Business Park customer handover & demonstration rig, Dublin 12]"
            alt="Dublin 12 depot and demonstration heat pump rig photo placeholder"
          />
        </div>
      </div>
    </div>
  );
}

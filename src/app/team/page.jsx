import Link from 'next/link';
import { ACCREDITATIONS, COMPANY, TEAM_MEMBERS } from '@/data/siteData';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'In-House Engineering Team & Accreditations [DEMO]',
  description:
    'Meet our fictional [DEMO] directly employed Leinster heat pump engineers, SEAI Technical Advisors, F-Gas technicians, and Safe Electricians. Zero stock portraits.',
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Directly Employed Leinster Crew · Zero Stock Portraits [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          The Engineers Behind Every Heat Pump &amp; Solar Installation
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Homeowners should know exactly who walks into their utility room. All six profiles below are fictional [DEMO] entries rendered with uniform 3:4 PhotoSlot containers, ready to receive verified staff portraits once written GDPR consent is on file.
        </p>
      </div>

      {/* Spatial Proximity Trade & Regulatory Badges */}
      <section aria-labelledby="accreditations-heading" className="mt-8">
        <h2 id="accreditations-heading" className="text-lg font-extrabold text-[#1E293B]">
          Irish Trade Accreditations &amp; Liability Cover [DEMO]
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACCREDITATIONS.map((item) => (
            <div
              key={item.code}
              className="border-2 border-[#047857] bg-white p-4"
            >
              <p className="text-xs font-black tracking-wide text-[#047857] uppercase tabular-nums">
                {item.code}
              </p>
              <h3 className="mt-1 text-sm font-extrabold text-[#1E293B]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[#334155]">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs font-semibold text-[#334155] tabular-nums">
          Operational Cover: {COMPANY.insuranceDemo} · Registered Depot: {COMPANY.registeredOffice}
        </p>
      </section>

      {/* 3-Column Uniform 3:4 Team Grid */}
      <section aria-labelledby="engineers-grid-heading" className="mt-12">
        <h2 id="engineers-grid-heading" className="text-2xl font-extrabold text-[#1E293B]">
          Engineering, SEAI Advisory &amp; 24/7 Service Personnel [DEMO]
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col border-2 border-[#1E293B] bg-white p-5"
            >
              <PhotoSlot
                tag="TEAM"
                aspect="3:4"
                label={member.slotLabel}
                alt={member.altText}
              />
              <h3 className="mt-4 text-lg font-extrabold text-[#1E293B]">
                {member.name}
              </h3>
              <p className="text-sm font-bold text-[#047857]">{member.role}</p>
              <p className="mt-1 text-xs font-semibold text-[#334155]">
                {member.qualification}
              </p>
              <p className="mt-1 text-xs font-bold text-[#1E293B] tabular-nums">
                {member.experience}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Fleet & Warehouse PhotoSlots */}
      <section className="mt-12 border-t-2 border-[#1E293B] pt-10">
        <h2 className="text-2xl font-extrabold text-[#1E293B]">
          Dublin 12 Depot &amp; Service Fleet [DEMO]
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <PhotoSlot
            tag="FLEET"
            aspect="16:10"
            label="[FLEET PHOTO: 5 Leinster heat pump installation and breakdown vans parked at Dublin 12 depot]"
            alt="Service van fleet photo placeholder at Dublin 12 depot"
          />
          <PhotoSlot
            tag="WAREHOUSE"
            aspect="16:10"
            label="[WAREHOUSE PHOTO: Pre-plumbed cylinders, circulation pumps, and F-Gas spares racking]"
            alt="Warehouse stock photo placeholder showing heat pump cylinders and spares"
          />
        </div>
      </section>

      {/* CTA Strip */}
      <section className="mt-12 border-2 border-[#1E293B] bg-[#1E293B] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold">
              Speak Directly With an Engineer, Not a Sales Script
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              Book an on-site HLI Technical Assessment across Dublin, Wicklow, Kildare, Meath, or Louth.
            </p>
          </div>
          <Link
            href="/contact#survey-form"
            className="inline-flex min-h-[56px] shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#C2410C] bg-[#C2410C] px-6 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
          >
            Book HLI Technical Survey
          </Link>
        </div>
      </section>
    </div>
  );
}

import Link from 'next/link';
import {
  ACCREDITATIONS,
  COMPANY,
  PROJECTS,
  REVIEWS_DEMO,
  SYSTEMS,
  TEAM_MEMBERS,
} from '@/data/siteData';
import EircodeHeroCheck from '@/components/EircodeHeroCheck';
import HeatPumpCalculator from '@/components/HeatPumpCalculator';
import ServiceAreaMap from '@/components/ServiceAreaMap';
import PhotoSlot from '@/components/PhotoSlot';
import FaqAccordion from '@/components/FaqAccordion';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 2);
  const featuredTeam = TEAM_MEMBERS.slice(0, 3);
  const flagshipSystem = SYSTEMS[0];
  const companionSystems = SYSTEMS.slice(1);

  return (
    <div>
      {/* HERO SECTION: Archetype C Above-the-Fold Focus (H1 + Emergency CTA + Eircode Check) */}
      <section className="border-b-2 border-[#1E293B] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Primary Reading Axis */}
            <div className="lg:col-span-7">
              <p className="inline-block border-2 border-[#047857] bg-white px-3 py-1 text-xs font-extrabold tracking-wide text-[#047857] uppercase">
                Dublin · Wicklow · Kildare · Meath · Louth
              </p>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-[#1E293B] sm:text-5xl sm:leading-[1.1]">
                Air-to-Water Heat Pumps &amp; Home Renewables Engineered for Irish Winters.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
                Stop paying volatile kerosene and gas bills on an undersized heating retrofit. Our directly employed Leinster plumbers, F-Gas engineers, and Safe Electricians calculate room-by-room heat loss, manage your EUR 6,500 SEAI grant paperwork, and support your system 24/7.
              </p>

              {/* Primary + Emergency CTAs (Fitts's Law: min-h-[56px], gap-4 >= 16px) */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#survey-form"
                  className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-6 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]"
                >
                  Book HLI Technical Survey
                </a>
                <a
                  href={COMPANY.phoneEmergencyHref}
                  className="inline-flex min-h-[56px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-6 text-base font-extrabold text-white tabular-nums transition-colors hover:bg-slate-900"
                >
                  24/7 No-Heat Callout: {COMPANY.phoneEmergency}
                </a>
              </div>
              {/* Pre-Suasion Micro-Copy < 12px below CTAs */}
              <p className="mt-2.5 text-xs font-semibold text-[#334155]">
                No obligation quote · Direct engineer callback within 2 working hours [DEMO SLA] · Zero subcontracted crews.
              </p>

              {/* Verifiable-Style Operational & [DEMO] Rating Metrics */}
              <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 tabular-nums">
                <div className="border-2 border-[#1E293B] bg-white p-4">
                  <dt className="text-xs font-bold text-[#334155] uppercase">
                    Google Rating [DEMO]
                  </dt>
                  <dd className="mt-1 text-xl font-black text-[#1E293B]">
                    {COMPANY.googleRatingDemo}
                  </dd>
                  <dd className="text-xs font-semibold text-[#047857]">
                    {COMPANY.reviewCountDemo}
                  </dd>
                </div>

                <div className="border-2 border-[#1E293B] bg-white p-4">
                  <dt className="text-xs font-bold text-[#334155] uppercase">
                    Completed Installs [DEMO]
                  </dt>
                  <dd className="mt-1 text-xl font-black text-[#1E293B]">
                    680+ Homes
                  </dd>
                  <dd className="text-xs font-semibold text-[#334155]">
                    Across Leinster [DEMO]
                  </dd>
                </div>

                <div className="border-2 border-[#1E293B] bg-white p-4">
                  <dt className="text-xs font-bold text-[#334155] uppercase">
                    SEAI Individual Grant
                  </dt>
                  <dd className="mt-1 text-xl font-black text-[#047857]">
                    Up to EUR 6,500
                  </dd>
                  <dd className="text-xs font-semibold text-[#334155]">
                    + EUR 1,800 Solar PV
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Column: Interactive Eircode & SEAI Eligibility Check */}
            <div className="lg:col-span-5">
              <EircodeHeroCheck />
            </div>
          </div>
        </div>
      </section>

      {/* CORE SYSTEMS: Varied Asymmetric Layout (Flagship Engineering Spec + 3 Companion Scopes) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
              Full-Scope Mechanical &amp; Electrical Engineering
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
              Heating &amp; Renewable Systems Built as One Matched Plant
            </h2>
          </div>
          <Link
            href="/systems"
            className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-white px-4 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
          >
            Compare All System Specs
          </Link>
        </div>

        {/* Flagship Wide Feature Panel */}
        <article className="mt-8 grid grid-cols-1 border-2 border-[#1E293B] bg-white lg:grid-cols-12">
          <div className="p-6 lg:col-span-7 lg:border-r-2 lg:border-[#1E293B] lg:p-8">
            <span className="inline-block bg-[#047857] px-2.5 py-1 text-xs font-extrabold text-white uppercase">
              {flagshipSystem.badge}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-[#1E293B]">
              {flagshipSystem.title}
            </h3>
            <p className="mt-1 text-sm font-extrabold text-[#047857] tabular-nums">
              {flagshipSystem.priceFromDemo}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#334155]">
              {flagshipSystem.summary}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#1E293B]">
              {flagshipSystem.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="font-black text-[#047857]">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-[#334155]">
              {flagshipSystem.priceScopeDemo}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-slate-50 p-6 lg:col-span-5 lg:p-8">
            <dl className="grid grid-cols-2 gap-3 tabular-nums">
              {flagshipSystem.specs.map((spec) => (
                <div key={spec.label} className="border-2 border-slate-300 bg-white p-3.5">
                  <dt className="text-xs font-bold text-[#334155] uppercase">{spec.label}</dt>
                  <dd className="mt-1 text-base font-extrabold text-[#1E293B]">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Link
                href="/contact?service=air-to-water#survey-form"
                className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-5 text-sm font-extrabold text-white hover:border-[#9A3412] hover:bg-[#9A3412]"
              >
                Book Air-to-Water HLI Survey
              </Link>
            </div>
          </div>
        </article>

        {/* Companion 3-Column Grid (Miller's Law max 3 cols) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {companionSystems.map((sys) => (
            <article
              key={sys.id}
              className="flex flex-col justify-between border-2 border-[#1E293B] bg-white p-6"
            >
              <div>
                <span className="inline-block border border-[#1E293B] bg-slate-100 px-2.5 py-0.5 text-xs font-extrabold text-[#1E293B] uppercase">
                  {sys.badge}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-[#1E293B]">
                  {sys.title}
                </h3>
                <p className="mt-1 text-xs font-extrabold text-[#047857] tabular-nums">
                  {sys.priceFromDemo}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {sys.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs text-[#334155]">{sys.priceScopeDemo}</p>
                <Link
                  href={`/systems#${sys.id}`}
                  className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center border-2 border-[#1E293B] bg-white px-4 text-xs font-extrabold text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                >
                  Inspect {sys.badge} Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INTERACTIVE HEAT PUMP SIZING & SEAI GRANT CALCULATOR */}
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <HeatPumpCalculator />
      </div>

      {/* BEFORE & AFTER LEINSTER CASE STUDIES (CRO Lever 4: Trust Architecture) */}
      <section className="border-y-2 border-[#1E293B] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
                Documented Handovers · Anti-Stock-Photo Policy
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
                Before &amp; After Heat Pump Retrofits Across Leinster [DEMO]
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] px-4 text-sm font-extrabold text-white hover:bg-slate-900"
            >
              Browse All Filterable Projects
            </Link>
          </div>

          <div className="mt-8 space-y-8">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="border-2 border-[#1E293B] bg-[#F8FAFC] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-extrabold text-[#047857] uppercase">
                      {project.location} · {project.systemType}
                    </p>
                    <h3 className="mt-0.5 text-xl font-extrabold text-[#1E293B]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="border-2 border-[#1E293B] bg-white px-3 py-1 text-xs font-extrabold text-[#1E293B] tabular-nums">
                    BER {project.berBefore} to {project.berAfter} · HLI {project.hliScore}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <PhotoSlot
                    tag="BEFORE"
                    aspect="4:3"
                    label={project.beforeSlot.code}
                    alt={project.beforeSlot.alt}
                  />
                  <PhotoSlot
                    tag="AFTER"
                    aspect="4:3"
                    label={project.afterSlot.code}
                    alt={project.afterSlot.alt}
                  />
                </div>

                <p className="mt-4 text-sm text-[#334155]">
                  <strong className="text-[#1E293B]">Scope:</strong> {project.unitInstalled}.{' '}
                  {project.engineeringNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA MAP (CRO Lever 7: Local Trust Signals) */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ServiceAreaMap />
      </div>

      {/* IN-HOUSE MASTER TEAM & ACCREDITATION BADGES IN SPATIAL PROXIMITY */}
      <section className="border-y-2 border-[#1E293B] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
                Directly Employed Plumbers, F-Gas &amp; Safe Electric Engineers
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
                Meet the Leinster Engineers Who Commission Your System [DEMO]
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex min-h-[48px] items-center justify-center border-2 border-[#1E293B] bg-white px-4 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
            >
              View Full 6-Person Team &amp; Fleet
            </Link>
          </div>

          {/* Spatial Proximity Trade & Regulatory Badges */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ACCREDITATIONS.map((badge) => (
              <div
                key={badge.code}
                className="border-2 border-[#047857] bg-slate-50 p-4"
              >
                <p className="text-xs font-black tracking-wide text-[#047857] uppercase tabular-nums">
                  {badge.code}
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#1E293B]">
                  {badge.title}
                </p>
                <p className="mt-1 text-xs text-[#334155]">{badge.detail}</p>
              </div>
            ))}
          </div>

          {/* 3-Column Uniform 3:4 Portrait Grid (Zero Stock Photos) */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredTeam.map((member) => (
              <article
                key={member.id}
                className="border-2 border-[#1E293B] bg-[#F8FAFC] p-5"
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
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OMNIBUS-COMPLIANT [DEMO] REVIEWS (Initials Avatars Only, Clear Verification Disclosure) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
              Sample Homeowner Feedback · Omnibus Disclosure
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#1E293B] sm:text-3xl">
              Homeowner Reviews Across Dublin, Wicklow &amp; Kildare [DEMO]
            </h2>
          </div>
          <p className="max-w-md text-xs font-medium text-[#334155]">
            Omnibus Verification Notice: In production, published reviews are verified against completed SEAI invoice/handover records. Below are clearly marked fictional [DEMO] sample entries using initials avatars only.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS_DEMO.map((review) => (
            <blockquote
              key={review.id}
              className="m-0 flex flex-col justify-between border-2 border-[#1E293B] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[#1E293B] bg-[#1E293B] text-sm font-extrabold text-white"
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#1E293B]">
                        {review.author}
                      </p>
                      <p className="text-xs font-semibold text-[#334155]">
                        {review.location}
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#047857] px-2 py-0.5 text-xs font-extrabold text-white tabular-nums">
                    {review.rating}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-4 border-t border-slate-200 pt-3 text-xs font-bold text-[#1E293B]">
                Scope: {review.project}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ + DIRECT SURVEY LEAD FORM */}
      <section className="border-t-2 border-[#1E293B] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
                Irish Heat Pump Engineering FAQ
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#1E293B]">
                Practical Answers Before You Book a Survey
              </h2>
              <p className="mt-2 text-sm text-[#334155]">
                Straight answers on SEAI HLI thresholds, existing radiators, -7 C winter performance, and planning noise limits.
              </p>
              <div className="mt-6">
                <FaqAccordion />
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadCaptureForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

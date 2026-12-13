import { COMPANY } from '@/data/siteData';
import CookieSettingsTrigger from '@/components/CookieSettingsTrigger';

export const metadata = {
  title: 'Privacy Policy (EU GDPR & Irish DPA 2018)',
  description:
    'Data protection notice under EU GDPR, the Irish Data Protection Act 2018, and Irish ePrivacy Regulations (S.I. No. 336/2011) [DEMO].',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-6 sm:p-10">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          EU GDPR · Irish Data Protection Act 2018 · S.I. No. 336/2011
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          Privacy Policy &amp; Cookie Notice
        </h1>
        <p className="mt-2 text-xs font-bold text-[#334155]">
          Last reviewed: December 2026 · Demo Compliance Template for Republic of Ireland
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#334155]">
          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              1. Data Controller
            </h2>
            <p className="mt-2">
              The data controller for personal data processed via this website is <strong>{COMPANY.name}</strong>, {COMPANY.registeredOffice}. Privacy queries and rights requests can be sent to{' '}
              <a href={`mailto:${COMPANY.emailPrivacy}`} className="font-bold text-[#047857] underline">
                {COMPANY.emailPrivacy}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              2. Purposes &amp; Lawful Bases (Art. 6 EU GDPR)
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Survey Bookings, Quotes &amp; Breakdown Dispatch:</strong> Processed under Art. 6(1)(b) (steps prior to entering into a contract) and Art. 6(1)(a) (explicit consent where requested) to review your Eircode, schedule a Technical Assessment, and dispatch engineers.
              </li>
              <li>
                <strong>Optional Email Updates &amp; Maintenance Reminders:</strong> Sent strictly upon separate, unchecked prior opt-in under Art. 6(1)(a) EU GDPR and Irish ePrivacy Regulations (S.I. No. 336/2011). Every email carries a one-click unsubscribe link (Art. 21(2) GDPR).
              </li>
              <li>
                <strong>Website Security &amp; Abuse Prevention:</strong> Server logs, same-origin checks, and rate limiting are processed under Art. 6(1)(f) (legitimate interest in protecting network and form security).
              </li>
              <li>
                <strong>Analytics &amp; Marketing Cookies:</strong> Blocked by default under Google Consent Mode v2 and S.I. No. 336/2011; activated only after explicit opt-in.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              3. Processors, Data Processing Agreements (Art. 28) &amp; International Transfers
            </h2>
            <p className="mt-2">
              In a live production deployment, lead submissions are written to an EU-hosted durable database/queue (such as Supabase Postgres with Row Level Security or Upstash Redis) and transactional mail provider bound by signed Data Processing Agreements under Art. 28 GDPR. Where any sub-processor transfers data outside the EEA, transfers rely strictly on an EU Adequacy Decision (including the EU-US Data Privacy Framework) or European Commission Standard Contractual Clauses (SCCs).
            </p>
            <p className="mt-2">
              Embedded maps on the Contact page are protected by a 2-click privacy shield and do not transmit your IP address to Google LLC unless you actively click &ldquo;Load Interactive Google Map&rdquo;.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              4. Retention Periods &amp; Erasure Workflow (Art. 17)
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>Unconverted survey enquiries: deleted or anonymised after 12 months.</li>
              <li>Installed customer records &amp; SEAI grant / warranty files: retained for 7 years to satisfy Irish Revenue statutory accounting and manufacturer warranty obligations.</li>
              <li>
                <strong>Erasure Workflow:</strong> Send an erasure request to{' '}
                <a href={`mailto:${COMPANY.emailPrivacy}`} className="font-bold text-[#047857] underline">
                  {COMPANY.emailPrivacy}
                </a>{' '}
                citing your reference ID or email address. Verified requests are fulfilled within 30 days under Art. 17 GDPR unless statutory retention applies.
              </li>
            </ul>
          </section>

          <section className="border-2 border-[#1E293B] bg-slate-50 p-5">
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              5. Staff Portraits, Site Photography &amp; Quarterly Governance
            </h2>
            <p className="mt-2">
              Identifiable employee portraits and customer installation photographs constitute personal data under Art. 6 EU GDPR. Before any real staff or client portrait replaces a PhotoSlot placeholder on this website, documented written consent is collected from each identifiable individual.
            </p>
            <p className="mt-2">
              <strong>Quarterly Team-Page Audit Obligation:</strong> The site operator commits to reviewing the <code>/team</code> directory every calendar quarter against the current active payroll/staff register. When a team member departs or withdraws portrait consent, their image file, personal biography, and alt-text attributes are removed atomically in a single action.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              6. Your Rights &amp; Irish Supervisory Authority (DPC)
            </h2>
            <p className="mt-2">
              Under EU GDPR and the Irish Data Protection Act 2018, you have the right to access, rectify, erase, restrict, or port your personal data, object to processing, and withdraw consent at any time without affecting prior lawful processing (Art. 7(3)).
            </p>
            <p className="mt-2">
              You also have the right to lodge a complaint with Ireland&apos;s supervisory authority: <strong>Data Protection Commission (DPC)</strong>, 21 Fitzwilliam Square South, Dublin 2, D02 RD28, Ireland (www.dataprotection.ie).
            </p>
          </section>

          <section className="border-t-2 border-slate-200 pt-6">
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              7. Manage or Withdraw Cookie Consent
            </h2>
            <p className="mt-2 mb-4">
              You can review or withdraw your optional analytics and marketing cookie choices at any time:
            </p>
            <CookieSettingsTrigger />
          </section>
        </div>
      </div>
    </div>
  );
}

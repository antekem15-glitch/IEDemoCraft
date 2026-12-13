import { COMPANY } from '@/data/siteData';

export const metadata = {
  title: 'Accessibility Statement (WCAG 2.2 Level AA)',
  description:
    'Accessibility conformance statement aligned with WCAG 2.2 Level AA, EN 301 549 v3.2.1, and the Irish European Accessibility Act Regulations (S.I. No. 636/2023).',
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-2 border-[#1E293B] bg-white p-6 sm:p-10">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          WCAG 2.2 Level AA · EN 301 549 v3.2.1 · Ireland S.I. No. 636/2023
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B]">
          Accessibility Statement
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#334155]">
          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              1. Conformance Status
            </h2>
            <p className="mt-2">
              {COMPANY.name} is designed to conform to the <strong>Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</strong> and European standard <strong>EN 301 549 v3.2.1</strong>, supporting obligations under the European Union (Accessibility Requirements of Products and Services) Regulations 2023 (Ireland <strong>S.I. No. 636/2023</strong>).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              2. Implemented WCAG 2.2 AA Measures
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Colour Contrast (&gt;= 4.5:1):</strong> All body text, form controls, navigation links, and CTA buttons meet or exceed 4.5:1 contrast ratio.
              </li>
              <li>
                <strong>Focus Not Obscured (SC 2.4.11):</strong> High-contrast keyboard focus outlines and <code>scroll-margin-top</code> offsets prevent the sticky header from hiding focused links or fields.
              </li>
              <li>
                <strong>Dragging Movement Alternatives (SC 2.5.7):</strong> The interactive Heat Pump Estimator range input provides explicit click/keyboard <code>-10</code> and <code>+10</code> buttons alongside slider control.
              </li>
              <li>
                <strong>Touch Target Size &amp; Separation:</strong> Primary buttons use 56px minimum height with at least 16px separation between neighbouring actions.
              </li>
              <li>
                <strong>Consistent Help (SC 3.2.6) &amp; Keyboard Modals:</strong> Direct telephone, email, and support links appear in consistent locations across every page; mobile navigation and cookie dialogs use <code>role=&quot;dialog&quot;</code> and close via the Escape key.
              </li>
              <li>
                <strong>Reduced Motion &amp; Screen Reader Hygiene:</strong> Animations respect <code>prefers-reduced-motion: reduce</code>, decorative SVGs carry <code>aria-hidden=&quot;true&quot;</code>, and team PhotoSlots avoid duplicate name announcements.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              3. Feedback &amp; Contact
            </h2>
            <p className="mt-2">
              If you encounter an accessibility barrier on any page or need survey documentation in an alternative format, contact us directly:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 tabular-nums">
              <li>
                Email:{' '}
                <a href={`mailto:${COMPANY.emailAccessibility}`} className="font-bold text-[#047857] underline">
                  {COMPANY.emailAccessibility}
                </a>
              </li>
              <li>
                Telephone:{' '}
                <a href={COMPANY.phoneGeneralHref} className="font-bold text-[#047857] underline">
                  {COMPANY.phoneGeneral}
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-[#1E293B]">
              4. Enforcement &amp; Market Surveillance (Republic of Ireland)
            </h2>
            <p className="mt-2">
              If you are not satisfied with our response to an accessibility notice, you may contact the relevant Irish market surveillance authority designated under S.I. No. 636/2023, including the <strong>Competition and Consumer Protection Commission (CCPC)</strong> for general consumer e-commerce services, or consult guidance published by the <strong>National Disability Authority (NDA)</strong> Centre for Excellence in Universal Design.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

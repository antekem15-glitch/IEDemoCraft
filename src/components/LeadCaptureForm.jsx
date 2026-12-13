'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pushCroEvent } from '@/lib/consentManager';
import ThankYouView from '@/components/ThankYouView';

const SERVICE_OPTIONS = [
  { value: 'air-to-water', label: 'Air-to-Water Heat Pump Retrofit', offerId: 'offer_heat_pump_retrofit' },
  { value: 'heat-pump-solar', label: 'Heat Pump + Solar PV & Battery Package', offerId: 'offer_solar_hybrid' },
  { value: 'solar-hybrid', label: 'Solar PV & Hybrid Battery Storage Only', offerId: 'offer_solar_hybrid' },
  { value: 'emitters-ufh', label: 'Underfloor Heating / Low-Temp Radiators', offerId: 'offer_emitters_upgrade' },
  { value: 'emergency-breakdown', label: '24/7 Urgent Heating Breakdown / Servicing', offerId: 'offer_emergency_service' },
];

export default function LeadCaptureForm({
  initialEircode = '',
  initialFuel = 'oil',
  initialService = 'air-to-water',
  initialProperty = 'semi-d',
  initialKw = '',
}) {
  const idempotencyKeyRef = useRef(
    `lt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  );

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eircode: initialEircode,
    serviceType: initialService,
    currentFuel: initialFuel,
    propertyType: initialProperty,
    estimatedKw: initialKw,
    projectNotes: '',
    gdprConsent: false,
    marketingOptIn: false,
    website_url: '', // Honeypot field
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      eircode: initialEircode || prev.eircode,
      currentFuel: initialFuel || prev.currentFuel,
      serviceType: initialService || prev.serviceType,
      propertyType: initialProperty || prev.propertyType,
      estimatedKw: initialKw || prev.estimatedKw,
    }));
  }, [initialEircode, initialFuel, initialService, initialProperty, initialKw]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateClient = () => {
    const nextErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid Irish mobile or landline number.';
    }
    if (!/^[A-Z0-9]{3}\s?[A-Z0-9]{4}$/i.test(formData.eircode.trim())) {
      nextErrors.eircode = 'Please enter a 7-character Eircode (for example D12 X555).';
    }
    if (!formData.gdprConsent) {
      nextErrors.gdprConsent =
        'You must confirm our Privacy Policy notice so we can process your survey enquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setSubmitError('Please review the highlighted required fields below before submitting.');
      const fieldIdMap = {
        fullName: 'lead-name',
        eircode: 'lead-eircode',
        phone: 'lead-phone',
        email: 'lead-email',
        gdprConsent: 'lead-gdpr',
      };
      const firstKey = Object.keys(clientErrors)[0];
      const firstEl = firstKey ? document.getElementById(fieldIdMap[firstKey]) : null;
      if (firstEl) {
        firstEl.focus();
      }
      pushCroEvent('form_validation_error', {
        form_id: 'lead_capture_main',
        invalid_fields: Object.keys(clientErrors).join(','),
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKeyRef.current,
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            'Unable to submit your enquiry right now. Please call our Leinster desk directly on +353 1 555 0194.'
        );
        pushCroEvent('form_validation_error', {
          form_id: 'lead_capture_main',
          status: response.status,
        });
        return;
      }

      const selectedService =
        SERVICE_OPTIONS.find((s) => s.value === formData.serviceType) ||
        SERVICE_OPTIONS[0];

      pushCroEvent('generate_lead', {
        offer_id: selectedService.offerId,
        routing_queue: payload.routingQueue,
        county: payload.county || 'unspecified',
      });

      setSubmissionResult(payload);
    } catch {
      setSubmitError(
        'Network error while submitting your request. Please retry or call +353 1 555 0194.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    idempotencyKeyRef.current = `lt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setSubmissionResult(null);
    setErrors({});
    setSubmitError('');
    setFormData((prev) => ({
      ...prev,
      projectNotes: '',
      gdprConsent: false,
      marketingOptIn: false,
      website_url: '',
    }));
  };

  if (submissionResult) {
    return <ThankYouView submission={submissionResult} onReset={handleReset} />;
  }

  return (
    <div id="survey-form" className="border-2 border-[#1E293B] bg-white p-6 sm:p-8">
      <div className="border-b-2 border-slate-200 pb-4">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Direct Engineering Desk · Zero Call Centres
        </p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#1E293B]">
          Book Your HLI Technical Survey or Request a Fixed Quote
        </h2>
        <p className="mt-1.5 text-sm text-[#334155]">
          Only essential project fields are required. Your request routes straight to our Leinster heating engineers.
        </p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-4 border-2 border-[#9A3412] bg-orange-50 p-4 text-sm font-bold text-[#9A3412]"
        >
          {submitError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Honeypot anti-spam trap (hidden from real users & screen readers) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website_url">Leave this field blank</label>
          <input
            id="website_url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website_url}
            onChange={(e) => updateField('website_url', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-name" className="block text-sm font-extrabold text-[#1E293B]">
              Full Name <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="lead-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'err-name' : undefined}
              placeholder="e.g. Siobhan Byrne"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base text-[#1E293B]"
            />
            {errors.fullName ? (
              <p id="err-name" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="lead-eircode" className="block text-sm font-extrabold text-[#1E293B]">
              Eircode <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="lead-eircode"
              name="eircode"
              type="text"
              required
              autoComplete="postal-code"
              value={formData.eircode}
              onChange={(e) => updateField('eircode', e.target.value)}
              aria-invalid={Boolean(errors.eircode)}
              aria-describedby={errors.eircode ? 'err-eircode' : undefined}
              placeholder="e.g. A98 P2K1"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base font-semibold text-[#1E293B] uppercase placeholder:normal-case placeholder:font-normal"
            />
            {errors.eircode ? (
              <p id="err-eircode" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.eircode}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-phone" className="block text-sm font-extrabold text-[#1E293B]">
              Irish Phone Number <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="lead-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
              placeholder="e.g. 087 555 0142"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base text-[#1E293B] tabular-nums"
            />
            {errors.phone ? (
              <p id="err-phone" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="lead-email" className="block text-sm font-extrabold text-[#1E293B]">
              Email Address <span className="text-[#C2410C]">*</span>
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              placeholder="e.g. homeowner@example-demo.ie"
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3.5 text-base text-[#1E293B]"
            />
            {errors.email ? (
              <p id="err-email" role="alert" className="mt-1 text-xs font-bold text-[#9A3412]">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-service" className="block text-sm font-extrabold text-[#1E293B]">
              Primary Requirement <span className="text-[#C2410C]">*</span>
            </label>
            <select
              id="lead-service"
              name="serviceType"
              value={formData.serviceType}
              onChange={(e) => updateField('serviceType', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="lead-fuel" className="block text-sm font-extrabold text-[#1E293B]">
              Current Heating System
            </label>
            <select
              id="lead-fuel"
              name="currentFuel"
              value={formData.currentFuel}
              onChange={(e) => updateField('currentFuel', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full border-2 border-[#1E293B] bg-white px-3 text-sm font-semibold text-[#1E293B]"
            >
              <option value="oil">Kerosene / Oil Boiler</option>
              <option value="gas">Natural Gas Boiler</option>
              <option value="lpg">Bulk LPG</option>
              <option value="electric">Direct Electric / Storage</option>
              <option value="existing-hp">Existing Heat Pump (Service / Fault)</option>
            </select>
          </div>
        </div>

        {formData.estimatedKw ? (
          <div className="border-2 border-[#047857] bg-slate-50 px-4 py-3 text-xs font-bold text-[#1E293B] tabular-nums">
            Attached Calculator Estimate [DEMO]: {formData.estimatedKw} kW heat pump ({formData.propertyType})
          </div>
        ) : null}

        <div>
          <label htmlFor="lead-notes" className="block text-sm font-extrabold text-[#1E293B]">
            Project Notes or Fault Code (Optional)
          </label>
          <textarea
            id="lead-notes"
            name="projectNotes"
            rows={3}
            value={formData.projectNotes}
            onChange={(e) => updateField('projectNotes', e.target.value)}
            placeholder="Share approximate house age, BER rating if known, or any urgent breakdown fault code."
            className="mt-1.5 w-full border-2 border-[#1E293B] bg-white p-3.5 text-sm text-[#1E293B]"
          />
        </div>

        {/* Mandatory Unchecked GDPR Processing Consent (EU GDPR Art. 6, 7(3) & Irish DPA 2018) */}
        <div className="space-y-3 border-t-2 border-slate-200 pt-4">
          <label htmlFor="lead-gdpr" className="flex items-start gap-3">
            <input
              id="lead-gdpr"
              name="gdprConsent"
              type="checkbox"
              checked={formData.gdprConsent}
              onChange={(e) => updateField('gdprConsent', e.target.checked)}
              aria-invalid={Boolean(errors.gdprConsent)}
              aria-describedby={errors.gdprConsent ? 'err-gdpr' : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
            />
            <span className="text-xs leading-relaxed text-[#1E293B]">
              <strong>Required:</strong> I acknowledge that Liffey Thermal &amp; Renewables Ltd [DEMO] will process my details to respond to this survey or breakdown enquiry in line with the{' '}
              <Link
                href="/privacy"
                className="font-bold text-[#047857] underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              . I may withdraw consent or request erasure at any time (Art. 7(3) &amp; Art. 17 EU GDPR).
            </span>
          </label>
          {errors.gdprConsent ? (
            <p id="err-gdpr" role="alert" className="text-xs font-bold text-[#9A3412]">
              {errors.gdprConsent}
            </p>
          ) : null}

          {/* Separate Unchecked Direct Marketing Opt-in (Irish S.I. No. 336/2011) */}
          <label htmlFor="lead-marketing" className="flex items-start gap-3">
            <input
              id="lead-marketing"
              name="marketingOptIn"
              type="checkbox"
              checked={formData.marketingOptIn}
              onChange={(e) => updateField('marketingOptIn', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              <strong>Optional:</strong> Send me Irish SEAI grant policy updates and seasonal heat pump maintenance reminders by email. Unsubscribe with one click in any email (Irish ePrivacy S.I. No. 336/2011).
            </span>
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[56px] w-full items-center justify-center border-2 border-[#C2410C] bg-[#C2410C] px-6 text-base font-extrabold text-white transition-colors hover:border-[#9A3412] hover:bg-[#9A3412] disabled:border-slate-400 disabled:bg-slate-400"
          >
            {submitting ? 'Submitting to Leinster Desk...' : 'Request Technical Survey & Fixed Quote'}
          </button>
          <p className="mt-2 text-xs font-medium text-[#334155]">
            No obligation · Engineer callback within 2 working hours [DEMO SLA] · Zero third-party lead reselling.
          </p>
        </div>
      </form>
    </div>
  );
}

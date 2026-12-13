'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getStoredConsent,
  initConsentModeDefault,
  saveConsentPreferences,
  subscribeToOpenPreferences,
} from '@/lib/consentManager';

/**
 * Interaction-gated Cookie Consent UI for Ireland (S.I. No. 336/2011 & EU GDPR).
 * - Immediately sets Consent Mode v2 defaults to 'denied'.
 * - Renders Layer 1 ONLY after first user interaction so LCP is never delayed.
 * - Equal prominence for "Reject All" and "Accept All" on Layer 1.
 */
export default function CookieConsent() {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    initConsentModeDefault();

    const stored = getStoredConsent();
    if (stored) {
      setAnalyticsEnabled(stored.analytics);
      setMarketingEnabled(stored.marketing);
    }

    const unsubscribe = subscribeToOpenPreferences(() => {
      const latest = getStoredConsent();
      setAnalyticsEnabled(Boolean(latest?.analytics));
      setMarketingEnabled(Boolean(latest?.marketing));
      setPrefsOpen(true);
      setBannerVisible(false);
    });

    if (stored) {
      return unsubscribe;
    }

    const triggerInteraction = () => {
      setHasInteracted(true);
      if (!getStoredConsent()) {
        setBannerVisible(true);
      }
      cleanupListeners();
    };

    const events = ['pointerdown', 'mousemove', 'keydown', 'scroll', 'touchstart'];
    const cleanupListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerInteraction));
    };

    events.forEach((evt) =>
      window.addEventListener(evt, triggerInteraction, { passive: true, once: true })
    );

    return () => {
      cleanupListeners();
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!prefsOpen) {
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPrefsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prefsOpen]);

  const handleRejectAll = () => {
    saveConsentPreferences({ analytics: false, marketing: false });
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleAcceptAll = () => {
    saveConsentPreferences({ analytics: true, marketing: true });
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleSaveCustom = () => {
    saveConsentPreferences({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  if (!prefsOpen && (!hasInteracted || !bannerVisible)) {
    return null;
  }

  return (
    <>
      {/* Layer 1 Banner: Equally prominent Reject All and Accept All */}
      {bannerVisible && !prefsOpen ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-heading"
          className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-4xl border-2 border-[#1E293B] bg-white p-5 shadow-lg lg:bottom-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="cookie-banner-heading"
                className="text-base font-extrabold text-[#1E293B]"
              >
                Cookie &amp; Privacy Choices (Ireland ePrivacy &amp; EU GDPR)
              </h2>
              <p className="mt-1.5 text-sm text-[#334155]">
                Essential cookies keep forms and security functioning. Optional analytics and marketing scripts remain blocked until you opt in. You can change or withdraw consent anytime via Cookie Settings in the footer.{' '}
                <Link
                  href="/privacy"
                  className="font-bold text-[#047857] underline underline-offset-4 hover:text-[#1E293B]"
                >
                  Read Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRejectAll}
                className="min-h-[48px] border-2 border-[#1E293B] bg-[#1E293B] px-5 text-sm font-extrabold text-white hover:bg-slate-900"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[48px] border-2 border-[#047857] bg-[#047857] px-5 text-sm font-extrabold text-white hover:bg-[#065F46]"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrefsOpen(true);
                  setBannerVisible(false);
                }}
                className="min-h-[48px] border-2 border-[#1E293B] bg-white px-4 text-sm font-bold text-[#1E293B] hover:bg-slate-100"
              >
                Preferences
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Layer 2 Granular Preferences Modal */}
      {prefsOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setPrefsOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-prefs-heading"
            className="w-full max-w-xl border-2 border-[#1E293B] bg-white p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b-2 border-slate-200 pb-4">
              <div>
                <h2
                  id="cookie-prefs-heading"
                  className="text-lg font-extrabold text-[#1E293B]"
                >
                  Manage Cookie Preferences
                </h2>
                <p className="mt-1 text-xs text-[#334155]">
                  Irish ePrivacy Regulations (S.I. No. 336/2011) &amp; Google Consent Mode v2
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                aria-label="Close cookie preferences"
                className="min-h-[44px] border-2 border-[#1E293B] bg-white px-3 text-sm font-bold text-[#1E293B] hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="border-2 border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-extrabold text-[#1E293B]">
                    Strictly Necessary
                  </span>
                  <span className="bg-[#1E293B] px-2 py-0.5 text-xs font-bold text-white">
                    Always Active
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#334155]">
                  Required for core navigation, CSRF/origin security, form submission, and remembering your consent status.
                </p>
              </div>

              <label
                htmlFor="consent-analytics"
                className="flex items-start justify-between gap-4 border-2 border-slate-300 p-4 hover:border-[#1E293B]"
              >
                <div>
                  <span className="block text-sm font-extrabold text-[#1E293B]">
                    Analytics &amp; Funnel Measurement
                  </span>
                  <span className="mt-1 block text-xs text-[#334155]">
                    Allows consent-gated event tracking (Eircode check completion and form error diagnostics) to improve usability. Off by default.
                  </span>
                </div>
                <input
                  id="consent-analytics"
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
                />
              </label>

              <label
                htmlFor="consent-marketing"
                className="flex items-start justify-between gap-4 border-2 border-slate-300 p-4 hover:border-[#1E293B]"
              >
                <div>
                  <span className="block text-sm font-extrabold text-[#1E293B]">
                    Marketing &amp; Ad Measurement
                  </span>
                  <span className="mt-1 block text-xs text-[#334155]">
                    Controls ad storage and campaign attribution parameters under Google Consent Mode v2. Off by default.
                  </span>
                </div>
                <input
                  id="consent-marketing"
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#047857]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button
                type="button"
                onClick={handleRejectAll}
                className="min-h-[48px] border-2 border-[#1E293B] bg-[#1E293B] px-4 text-sm font-extrabold text-white hover:bg-slate-900"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="min-h-[48px] border-2 border-[#1E293B] bg-white px-4 text-sm font-extrabold text-[#1E293B] hover:bg-slate-100"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[48px] border-2 border-[#047857] bg-[#047857] px-4 text-sm font-extrabold text-white hover:bg-[#065F46]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

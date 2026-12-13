'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import LeadCaptureForm from '@/components/LeadCaptureForm';

export default function ContactFormWithParams() {
  const searchParams = useSearchParams();

  return (
    <LeadCaptureForm
      initialEircode={searchParams.get('eircode') || ''}
      initialFuel={searchParams.get('fuel') || 'oil'}
      initialService={searchParams.get('service') || 'air-to-water'}
      initialProperty={searchParams.get('property') || 'semi-d'}
      initialKw={searchParams.get('kw') || ''}
    />
  );
}

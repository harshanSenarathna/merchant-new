'use client';

import React from 'react';
import CreatePaymentLinkTabsNav from '@/components/payment-link/create-payment-link-tabs-nav/CreatePaymentLinkTabsNav';
import '../../subscription-link/create-subscription-link/CreateSubscriptionLink.scss';
import './CreatePaymentLink.scss';

export default function CreatePaymentLinkLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="create-subscription-layout">
      <h2 className="page-title">Create Payment Link</h2>

      {/* Tabs */}
      <div className="left-section">
        <CreatePaymentLinkTabsNav />
      </div>

      {children}
    </div>
  );
}

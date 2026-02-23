'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import './CreatePaymentLinkTabsNav.scss';

const tabs = [
  { label: 'Payment Link', href: '/dashboard/payments/payment-links/create-payment-link' },
  { label: 'Quick Link', href: '/dashboard/payments/payment-links/create-payment-link/quick-link' },
  { label: 'Partial Payment Link', href: '/dashboard/payments/payment-links/create-payment-link/partial-payment-link' },
  { label: 'Pre Auth Link', href: '/dashboard/payments/payment-links/create-payment-link/pre-auth-link' },
];

const CreatePaymentLinkTabsNav = () => {
  const pathname = usePathname();

  return (
    <div className="create-tabs-wrapper">
      <div className="create-tabs">
        {tabs.map((tab, index) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={index}
              href={tab.href}
              className={`tab-item ${isActive ? 'active' : ''}`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CreatePaymentLinkTabsNav;

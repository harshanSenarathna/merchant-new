'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import './CreateTabsNav.scss';

const tabs = [
  { label: 'General', href: '/dashboard/payments/subscription-link/create-subscription-link' },
  { label: 'Advanced', href: '/dashboard/payments/subscription-link/create-subscription-link/advanced' },
  { label: 'Configuration', href: '/dashboard/payments/subscription-link/create-subscription-link/configuration' },
];

const CreateTabsNav = () => {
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

export default CreateTabsNav;

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import './ProfileTabsNav.scss';

const tabs = [
  { label: 'General details', href: '/dashboard/account-settings/profile-settings' },
  { label: 'Bank details', href: '/dashboard/account-settings/profile-settings/bank-details' },
  { label: 'Business details', href: '/dashboard/account-settings/profile-settings/business-details' },
  { label: 'Contact person details', href: '/dashboard/account-settings/profile-settings/contact-person-details' },
];

const ProfileTabsNav = () => {
  const pathname = usePathname();

  return (
    <div className="profile-tabs-wrapper">
      <h1 className="profile-title">Profile details</h1>
      <div className="profile-tabs">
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

export default ProfileTabsNav;

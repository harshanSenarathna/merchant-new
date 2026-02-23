import React from 'react';
import ProfileTabsNav from '../../../../components/profile-tabs-nav/ProfileTabsNav';

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <ProfileTabsNav />
      <div>
        {children}
      </div>
    </div>
  );
}

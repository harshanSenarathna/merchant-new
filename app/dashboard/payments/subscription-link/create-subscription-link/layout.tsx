'use client';

import React from 'react';
import CreateTabsNav from '@/components/subscription-link/create-tabs-nav/CreateTabsNav';
import SubscriptionRight from '@/components/subscription-link/subscription-right/SubscriptionRight';
import './CreateSubscriptionLink.scss';
import { IoChevronBackSharp } from "react-icons/io5";
import { useRouter } from 'next/navigation';

export default function CreateSubscriptionLayout({ children }: { children: React.ReactNode }) {

    const router = useRouter();
  
    const handleBackClick = () => {
      router.push('/dashboard/payments/subscription-link');
    };

  return (
    <div className="create-subscription-layout">
      <div className='create-subscription-header'>
        <IoChevronBackSharp className="back-icon" onClick={handleBackClick} />
        <h2 className="page-title">Create Subscription Link</h2>
      </div>


      <div className="layout-body">
        {/* Left Side */}
        <div className="left-section">
          <CreateTabsNav />
          <div className="tab-content">{children}</div>
        </div>

        {/* Right Side */}
        <div className="right-section">
          <SubscriptionRight />
        </div>
      </div>
    </div>
  );
}

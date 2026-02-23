'use client';

import React, { useState } from 'react';
import './CustomerModal.scss';
import OverviewTab from './tabs/overview-tab/OverviewTab';
import UserDetailsTab from './tabs/user-details-tab/UserDetailsTab';
import BillingHistoryTab from './tabs/billing-history-tab/BillingHistoryTab';
import AddonsTab from './tabs/addons-tab/AddonsTab';
import SubscriptionDetailsTab from './tabs/subscription-details-tab/SubscriptionDetailsTab';

type CustomerData = {
  plan_name: string;
  customer: string;
  status: string;
  currency_amount: string;
  email: string;
  last4digits: string;
  billing_cycle: string;
  subscription_id?: string;
  // ...add anything else needed by the tab components
};

type CustomerModalProps = {
  isOpen: boolean;
  data?: CustomerData;
  onClose: () => void;
};

const TABS = [
  { label: 'Overview', key: 'overview' },
  { label: 'User Details', key: 'userDetails' },
  { label: 'Billing History', key: 'billingHistory' },
  { label: 'Add-ons', key: 'addOns' },
  { label: 'Subscription Details', key: 'subscriptionDetails' },
];

export default function CustomerModal({
  isOpen,
  data,
  onClose,
}: CustomerModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  return (
    <div className="subscription-modal-backdrop">
      <div className="subscription-modal-card">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title">
            {data?.plan_name} Plan - {data?.customer}
          </div>
          <div>
            {data?.status && (
              <span className={`status-badge ${data?.status?.toLowerCase().replace(/\s/g, '-')}`}>
                {data.status}
              </span>
            )}
          </div>

        </div>

        {/* Tab Navigation */}
        <div className="modal-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`modal-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="modal-tab-content">
          {activeTab === 'overview' && data && <OverviewTab data={data} />}
          {activeTab === 'userDetails' && data && <UserDetailsTab data={data} />}
          {activeTab === 'billingHistory' && <BillingHistoryTab />}
          {activeTab === 'addOns' && <AddonsTab  />}
          {activeTab === 'subscriptionDetails' && data && <SubscriptionDetailsTab data={data} />}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="modal-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

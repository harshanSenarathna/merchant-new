'use client';

import React, { useState } from 'react';
import '../../subscription-link/customer-modal/CustomerModal.scss';
import OverviewTab from './overview-tab/OverviewTab';

type PaymentLink = {
  link_reference: string;    
  customer_name: string;     
  customer_email: string;    
  customer_phone_no: string; 
  amount: string;            
  payment_link: string;      
  status: string;        
  created_at: string;        
  expire_on: string;        
}


type PaymentLinkModalProps = {
  isOpen: boolean;
  data?: PaymentLink;
  onClose: () => void;
};

const TABS = [
  { label: 'Overview', key: 'overview' },
];

export default function PaymentLinkViewModal({
  isOpen,
  data,
  onClose,
}: PaymentLinkModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  return (
    <div className="subscription-modal-backdrop">
      <div className="subscription-modal-card">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title">
            {data?.customer_name} - {data?.link_reference}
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

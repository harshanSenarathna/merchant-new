import React from 'react';
import './OverviewTab.scss';
import Image from 'next/image';
import VisaLogo from '@/public/assets/visa.png';

type OverviewTabData = {
  currency_amount: string;
  customer: string;
  email: string;
  plan_name: string;
  last4digits: string;
  billing_cycle: string;
  next_billing?: string;
  payment_type?: string;
  status: string;
};

interface OverviewTabProps {
  data: OverviewTabData;
}

export default function OverviewTab({ data }: OverviewTabProps) {
  const { currency_amount, customer, email, last4digits, billing_cycle, next_billing} = data;
  return (
    <div className="overview-tab">
      <div className="overview-row">
        <div className={`overview-block block-accent ${data.status?.toLowerCase().replace(/[\s/]/g, '-')}`}>
          <div className="tag">{billing_cycle}</div>
          <div className="amount">{currency_amount}</div>
          <div className="user-box">
            <span className="avatar">{customer[0]}</span>
            <div className="user-name-role">
              <div className="user-name">{customer}</div>
              <div className="email">{email}</div>
            </div>
          </div>
        </div>
        <div className="overview-block block-card">
          <div className="tag">Next billing date</div>
          <div className="date">{next_billing || 'March 25'}</div>
          <div className="card-flex">
            <div>
              <span className="card-masked">****{last4digits}</span>
              <div className='expires'>Expires 05/27</div>
            </div>
            <Image src={VisaLogo} alt="Visa" width={40} height={24} />
          </div>
        </div>
      </div>
      <div className='overview-billing'>
        <div className="overview-billing-breakdown">
          <div>
            <div className="overview-billing-item">
              <span>Enterprise Plan</span>
              <span>{data.currency_amount}</span>
            </div>
            <div className="overview-billing-item">
              <span>Add-ones</span>
              <span>LKR 0.00</span>
            </div>
            <div className="overview-billing-item">
              <span>Tax (0%)</span>
              <span>LKR 0.00</span>
            </div>
          </div>
        </div>
        {/* Next payment row */}
        <div className="overview-next-payment-row">
          <span className="next-payment-label">Next payment</span>
          <span className="next-payment-amount">{data.currency_amount}</span>
        </div>
      </div>

    </div>
  );
}

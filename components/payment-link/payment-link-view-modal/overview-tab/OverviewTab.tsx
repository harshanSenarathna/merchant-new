import React from 'react';
import './OverviewTab.scss';
import FormField from '@/components/discounts/popup/form-field/FormField';

type OverviewTabData = {
  link_reference: string;    
  customer_name: string;     
  customer_email: string;    
  customer_phone_no: string; 
  amount: string;            
  payment_link: string;      
  status: string;        
  created_at: string;        
  expire_on: string; 
};

interface OverviewTabProps {
  data: OverviewTabData;
}

export default function OverviewTab({ data }: OverviewTabProps) {
  const { customer_name, customer_email, customer_phone_no, amount, payment_link,created_at, expire_on} = data;
  return (
    <div className="overview-tab">
      <div className="overview-row">
        <div className="overview-block block-accent">
          <div className="tag">Amount</div>
          <div className="amount">{amount}</div>
        </div>
        <div className="overview-block block-accent">
          <div className="tag">User Details</div>
          <div className="date">{customer_name}</div>
          <div className="details">{customer_email} . {customer_phone_no}</div>
        </div>
      </div>

      <div className="overview-row">
        <div className="overview-block block-card payment-info">
          <div className="left">
            <div className="tag">Payment Link</div>
            <FormField
              label=""
              value={payment_link}
              onChange={() => {}}
              suffix="copy"
            />
          </div>
          <div className="right">
            <div className='detail-row'>
              <div className="tag">Created Date</div>
              <div className="text">{created_at}</div>
            </div>
            <div className='detail-row'>
              <div className="tag">Expire Date</div>
              <div className="text">{expire_on}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

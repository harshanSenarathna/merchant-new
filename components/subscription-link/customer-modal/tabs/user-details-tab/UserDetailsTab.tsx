import React from 'react';
import './UserDetailsTab.scss';

type UserDetailsData = {
  customer: string;
  email: string;
  phone?: string;
  studentId?: string;
  batch?:string;
  paymentNote?:string;
};

interface UserDetailsTabProps {
  data: UserDetailsData;
}

export default function UserDetailsTab({ data }: UserDetailsTabProps) {
  return (
    <div className="userdetails-tab">
      <div className="userdetails-row">
        <div className="userdetails-block">
          <div className="user-name">{data.customer}</div>
          <div className="user-email">{data.email}</div>
        </div>
        <div className="userdetails-block">
          <div className="user-name">{data.phone || '+94 710 123 456'}</div>
          <div className="user-email">Sri Lanka</div>
          </div>
      </div>
      <div className="userdetails-info">
        <div className="info-row">
          <div className="info-block">
            <div className="info-label">Student ID</div>
            <div className="info-value">{data.studentId || 'EM526'}</div>
          </div>
          <div className="info-block">
            <div className="info-label">Batch</div>
            <div className="info-value">{data.batch || 'Batch 24'}</div>
          </div>
        </div>
        <div className="info-row">
          <div className="info-block">
            <div className="info-label">Payment Note</div>
            <div className="info-value">
              {data.paymentNote ||
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}
            </div>
          </div>
          <div className="info-block"></div>
        </div>
      </div>
    </div>
  );
}

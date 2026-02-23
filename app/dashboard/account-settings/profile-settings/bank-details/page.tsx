'use client';

import React, { useState } from 'react';
import { RiBankLine } from "react-icons/ri";
import { IoMdAddCircle } from "react-icons/io";
import '../GeneralDetails.scss';
import './BankDetails.scss';
import DashboardInputWithLabel from '@/components/dashboard-input-with-label/DashboardInputWithLabel';

const BankDetails = () => {
  const [bank, setBank] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountType, setAccountType] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [branchName, setBranchName] = useState('');
  return (
    <div className="service-provider-details">
      <section className="section">
        <h2 className="section-title">
          <RiBankLine className="icon" /> Bank Details
        </h2>
        <div className="business-grid">
          <div className="left-column">
            <DashboardInputWithLabel label="Bank" placeholder="Not Available" value={bank} onChange={(e) => setBank(e.target.value)} />
            <DashboardInputWithLabel label="Account holder name" placeholder="Not Available" value={accountHolderName} onChange={(e) => setAccountHolderName(e.target.value)} />
            <div className="input-with-label">
              <label className="input-label">Account Type</label>
              <select className="dashboard-select" value={accountType} onChange={(e) => setAccountType(e.target.value)}>
                <option value="" disabled>Not Available</option>
                <option value="savings">Savings</option>
                <option value="current">Current</option>
                <option value="fixed">Fixed Deposit</option>
              </select>
            </div>
          </div>
          <div className="right-column">
          <DashboardInputWithLabel label="Bank Account" value={bankAccount} onChange={(e) => setBankAccount(e.target.value)} />
          <DashboardInputWithLabel label="Branch Name" placeholder="Not Available" value={branchName} onChange={(e) => setBranchName(e.target.value)} />
           </div>
        </div>   
      </section> 
      <div className="bank-account">
        <p className='bank-account-text'>
          <IoMdAddCircle className='add-icon' />Add another bank account
        </p>
      </div>     
    </div>
  );
};

export default BankDetails;
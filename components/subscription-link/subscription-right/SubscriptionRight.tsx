'use client';

import React, { useState } from 'react';
import FormField from '@/components/discounts/popup/form-field/FormField';
import { Option } from '@/types/page.types';
import './SubscriptionRight.scss';
import TemplateImage from '../../../public/assets/template.png';
import Image from 'next/image';

const batchOptions: Option[] = [
  { label: 'Select your batch', value: '', disabled: true },
  { label: '2021', value: '2021' },
  { label: '2022', value: '2022' },
  { label: '2023', value: '2023' },
];

const SubscriptionRight = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studentId, setStudentId] = useState('');
  const [batch, setBatch] = useState('');
  const [paymentNote, setPaymentNote] = useState('');

  return (
    <div>
    <div className="subscription-right">
      <div className="top-section">
        <div className="brand">
          <Image src={TemplateImage} alt="Template" className="template-image" />

          <div className="brand-right">
            <div className="text">
              <h3>Company/ Brand Name</h3>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            </div>

            <div className="amount-box">
              <span className="currency">LKR</span>
              <span className="main-amount">3,000</span>
              <span className="cents">.00</span>
            </div>
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="note-box">
          <strong>⚠ Note</strong>
          <p>
            Please ensure your university fee payment is completed before the due date to avoid any penalties.
            <br />
            Double-check the payment details before proceeding.
          </p>
        </div>

        <div className="form-grid">
          <div className='grid-row'>
            <FormField label="First Name" value={firstName} onChange={setFirstName} placeholder="Enter first name" description='System default' required className='italic-des'/>
            <FormField label="Last Name" value={lastName} onChange={setLastName} placeholder="Enter last name" description='System default' required className='italic-des'/>
          </div>
          <div className='grid-row'>
            <FormField label="Email" value={email} onChange={setEmail} placeholder="Enter email" description='System default' required className='italic-des'/>
            <FormField label="Phone No." value={phone} onChange={setPhone} placeholder="Enter phone no" description='System default' required className='italic-des'/>
          </div>
          <FormField label="Student ID" value={studentId} onChange={setStudentId} placeholder="Enter student ID" required />
          <FormField label="Batch" value={batch} onChange={setBatch} type ="select" options={batchOptions} required />
          <FormField label="Payment Note" value={paymentNote} onChange={setPaymentNote} type="textarea" placeholder="Enter payment note" description='System default' className='text-area italic-des'/>
        </div>

        <div className="actions">
          <button className="btn cancel">Cancel</button>
          <button className="btn pay">Pay</button>
        </div>
      </div>
    </div>

        <div className="actions2">
          <button className="btn cancel">Save as Template</button>
          <button className="btn cancel">Cancel</button>
          <button className="btn create">Create Link</button>
        </div>

    </div>
  );
};

export default SubscriptionRight;

'use client';

import React, { useState } from 'react';
import './IPGApp.scss';
import FormField from '@/components/discounts/popup/form-field/FormField';
import IPGAppCard from '@/components/ipg-app/ipg-app-card/IPGAppCard';

const IPGApps = () => {
  const [devName, setDevName] = useState('');
  const [devEmail, setDevEmail] = useState('');
  const [devPhone, setDevPhone] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const appCards = [
    {
      title: 'Hero Alliance Co.',
      description: 'Uniting Strength for a Better Tomorrow.',
      status: 'live',
      appId: '541d5fds',
      services: ['Visa', 'Mastercard', 'Amex', 'Lanka QR', 'FriMi', 'HelaPay', 'QPlus'],
    },
    {
      title: 'FutureTech Ltd.',
      description: 'Innovating the Digital Future.',
      status: 'on-developement',
      appId: 'ad23fds4',
      services: ['Visa', 'Mastercard', 'Lanka QR'],
    },
    {
      title: 'Nova FinTech',
      description: 'Empowering Fintech Solutions.',
      status: 'live',
      appId: 'x90fd12',
      services: ['Amex', 'QPlus', 'FriMi'],
    },
    {
      title: 'GreenPay Systems',
      description: 'Eco-friendly Payment Platform.',
      status: 'on-developement',
      appId: 'gf34hf8',
      services: ['Visa', 'HelaPay'],
    },
    {
      title: 'Skyline Digital',
      description: 'Your Payments in the Cloud.',
      status: 'live',
      appId: 'ts9821',
      services: ['Mastercard', 'QPlus', 'FriMi'],
    },
  ];

  return (
    <div className="ipgapp-page">
      <div className="ipgapp-header-row">
        <h2>IPG Apps</h2>
        <button className="create-ipgapp-btn">Create New App</button>
      </div>

      <div className="row-flex-fields">
        <div className="field-group">
              <FormField label="Developer Name" value={devName} onChange={setDevName} placeholder="Enter developer name" required />
              <FormField label="Developer Email" value={devEmail} onChange={setDevEmail} placeholder="Enter developer email" required />
              <FormField label="Developer Phone" value={devPhone} onChange={setDevPhone} placeholder="Enter developer phone" required />
        </div>
        <div className="button-wrapper">
          <button className="create-ipgapp-btn">Update</button>
        </div>
      </div>

      <div className="card-grid">
        {appCards.map((app, index) => (
          <IPGAppCard
            key={index}
            {...app}
            menuOpen={openIndex === index}
            onToggleMenu={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
};

export default IPGApps;

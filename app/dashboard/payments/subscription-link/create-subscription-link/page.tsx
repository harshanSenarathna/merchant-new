'use client';

import React, { useState } from 'react';
import FormField from '../../../../../components/discounts/popup/form-field/FormField';
import CheckboxField from '../../../../../components/subscription-link/checkbox-field/CheckboxField';
import ToggleButtonGroup from '../../../../../components/subscription-link/toggle-button-group/ToggleButtonGroup';
import { Option } from '@/types/page.types';
import './CreateSubscriptionLink.scss';
import ApplyTemplateModal from '../../../../../components/subscription-link/apply-template/ApplyTemplateModal';

type TemplateType = {
  planType: string;
  name: string;
  description: string;
  currency: string;
  amount: string;
  interval: string;
}

const planTypeOptions: Option[] = [
  { label: 'Membership Programs', value: 'membership' },
  { label: 'Installment Plan', value: 'installment' },
  { label: 'Event Plan', value: 'event' },
];

const durationUnits: Option[] = [
  { label: 'Days', value: 'days' },
  { label: 'Weeks', value: 'weeks' },
  { label: 'Months', value: 'months' },
];

const currencyOptions: Option[] = [
  { label: 'LKR', value: 'LKR' },
  { label: 'USD', value: 'USD' },
];

const intervalOptions: Option[] = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Weekly', value: 'weekly' },
];

export default function GeneralForm() {
  const [planType, setPlanType] = useState('');
  const [planName, setPlanName] = useState('');
  const [description, setDescription] = useState('');
  const [hasTrial, setHasTrial] = useState(false);
  const [trialDuration, setTrialDuration] = useState('');
  const [trialUnit, setTrialUnit] = useState('days');
  const [currency, setCurrency] = useState('LKR');
  const [amount, setAmount] = useState('');
  const [surcharge, setSurcharge] = useState('');
  const [hasSetupFee, setHasSetupFee] = useState(false);
  const [setupFee, setSetupFee] = useState('');
  const [firstBillingDay, setFirstBillingDay] = useState('signup');
  const [interval, setInterval] = useState('monthly');
  const [billingStart, setBillingStart] = useState('signup');
  const [billingEnd, setBillingEnd] = useState('until-cancel');
  const [billingStartDate, setBillingStartDate] = useState('');
  const [billingEndDate, setBillingEndDate] = useState('');

  const [showTemplateModal, setShowTemplateModal] = useState(false);

  const handleApplyTemplate = (template: TemplateType) => {
  setPlanType(template.planType);
  setPlanName(template.name);
  setDescription(template.description);
  setCurrency(template.currency);
  setAmount(template.amount);
  setInterval(template.interval);
  // You can expand with more fields as needed
  setShowTemplateModal(false);
};


  return (
<div className="general-form">
  <div className='form-header'>
    <h2 className="section-title">Basic Info</h2>
    <button className='apply-template-button' onClick={() => setShowTemplateModal(true)}>Apply Template</button>
  </div>

  <div className="row-2col">
    <FormField label="Plan Type" type="select" value={planType} onChange={setPlanType} options={planTypeOptions} placeholder="Select plan type" required />
    <FormField label="Plan Name" value={planName} onChange={setPlanName} placeholder="Enter plan name" required />
  </div>

  <div className="row-1col">
    <FormField label="Description" type="textarea" value={description} onChange={setDescription} placeholder="Enter description" className='text-area' />
  </div>

  <CheckboxField label="This plan has a trial period" checked={hasTrial} onChange={setHasTrial} />
  {hasTrial && (
    <div className="row-2col ">
      <FormField label="Trial duration" type="number" value={trialDuration} onChange={setTrialDuration} placeholder="Enter trial duration" required/>
      <FormField label="" type="select" value={trialUnit} onChange={setTrialUnit} options={durationUnits} className='trial-dropdown'/>
    </div>
  )}

  <h2 className="section-title">Pricing</h2>

  <div className="row-3col">
    <FormField label="Currency" type="select" value={currency} onChange={setCurrency} options={currencyOptions} placeholder="Select currency" required />
    <FormField label="Amount" type="number" value={amount} onChange={setAmount} placeholder="Enter amount" description='Enter the amount to be charged each billing cycle.' required />
    <FormField label="Surcharge" type="number" value={surcharge} onChange={setSurcharge} placeholder="0" suffix="%" description='Optional additional percentage added to the base amount.'/>
  </div>

  <CheckboxField label="This plan has a set-up fee" checked={hasSetupFee} onChange={setHasSetupFee} />
  {hasSetupFee && (
    <FormField label="Set-up Fee" type="number" value={setupFee} onChange={setSetupFee} placeholder="Enter setup fee" suffix={currency} description='Enter a one-time setup fee to be charged at the start.' required/>
  )}

  <div className="row-2col align-start">
    <ToggleButtonGroup
      sublabel='Choose when you customers will be billed the set-up fee'
      value={firstBillingDay}
      onChange={setFirstBillingDay}
      options={[
        { label: 'First billing day', sublabel: 'Charge with first payment', value: 'pick' },
        { label: 'On Sign-up', sublabel: 'Charge when subscription started', value: 'signup' },
      ]}
    />
  </div>

  <h2 className="section-title">Billing Schedule</h2>

  <FormField label="Interval Between Payments" type="select" value={interval} onChange={setInterval} options={intervalOptions} description='Select how often the customer should be billed (e.g., monthly, yearly)' required/>

  <div className='schedule'>
    <div className="row-2col align-start">
      {/* Billing Day column */}
      <div className="col">
        <ToggleButtonGroup
          label="Billing Day"
          sublabel="Choose when you customers will be billed"
          value={billingStart}
          onChange={setBillingStart}
          options={[
            { label: 'On Sign-up', sublabel: 'Billed on day of activation', value: 'signup' },
            { label: 'Pick a Day', sublabel: 'Billed on specific day', value: 'pick' },
          ]}
          required
        />
        <div className="formfield-wrapper">
          {billingStart === 'pick' && (
            <FormField
              type="date"
              label=""
              value={billingStartDate}
              onChange={setBillingStartDate}
              className="date-picker"
            />
          )}
        </div>
      </div>

      {/* End of Term column */}
      <div className="col">
        <ToggleButtonGroup
          label="End of Term"
          sublabel="Choose when your customers billing ends"
          value={billingEnd}
          onChange={setBillingEnd}
          options={[
            { label: 'Until cancel', sublabel: 'The plan continuous until cancelled', value: 'until-cancel' },
            { label: 'Expire', sublabel: 'Plan ends on selected day', value: 'expire' },
          ]}
          required
        />
        <div className="formfield-wrapper">
          {billingEnd === 'expire' && (
            <FormField
              type="date"
              label=""
              value={billingEndDate}
              onChange={setBillingEndDate}
              className="date-picker"
            />
          )}
        </div>
      </div>
    </div>
  </div>

{showTemplateModal && (
  <ApplyTemplateModal
    onClose={() => setShowTemplateModal(false)}
    onApply={handleApplyTemplate}
  />
)}

</div>

  );
}

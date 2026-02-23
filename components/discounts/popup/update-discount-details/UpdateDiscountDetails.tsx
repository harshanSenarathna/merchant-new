import React from 'react';
import FormField from '../form-field/FormField';
import './UpdateDiscountDetails.scss';

interface UpdateDiscountFormProps {
  form: {
    paymentOption: string;
    cardType: string;
    appName: string;
    discount: string;
    startDate: string;
    endDate: string;
    bankName: string;
  };
  onChange: (field: string, value: string) => void;
  apps: { app_name: string; id: string }[];
  banks: { display_name: string; id: string }[];
}

const paymentOptions = [
  { label: 'Visa', value: 'VISA' },
  { label: 'Mastercard', value: 'MASTERCARD' },
];

const cardTypes = [
  { label: 'Debit Card', value: 'DEBIT' },
  { label: 'Credit Card', value: 'CREDIT' },
];

export default function UpdateDiscountForm({ form, onChange, apps, banks }: UpdateDiscountFormProps) {
  return (
    <div className="form-body">
      <div className='form-body-left'>
        <FormField
          label="Payment Method"
          type="select"
          value={form.paymentOption}
          onChange={(val) => onChange('paymentOption', val)}
          options={paymentOptions}
        />

        <FormField
          label="App Name"
          type="select"
          value={form.appName}
          onChange={(val) => onChange('appName', val)}
          options={apps.map(app => ({ label: app.app_name, value: app.id }))}
        />

        <FormField
          label="Start Date"
          type="date"
          value={form.startDate}
          onChange={(val) => onChange('startDate', val)}
        />

        <FormField
          label="Bank Name"
          type="select"
          value={form.bankName}
          onChange={(val) => onChange('bankName', val)}
          options={banks.map(bank => ({ label: bank.display_name, value: bank.id }))}
        />
      </div>

      <div className='form-body-right'>
        <FormField
          label="Card Type"
          type="select"
          value={form.cardType}
          onChange={(val) => onChange('cardType', val)}
          options={cardTypes}
        />

        <FormField
          label="Discount"
          type="number"
          value={form.discount}
          onChange={(val) => onChange('discount', val)}
          placeholder="Enter discount"
        />

        <FormField
          label="End Date"
          type="date"
          value={form.endDate}
          onChange={(val) => onChange('endDate', val)}
        />
      </div>

    </div>
  );
}

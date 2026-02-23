import React, {useState, useEffect} from 'react';
import FormField from '../form-field/FormField';
import EditModal from '../modal/Modal';;
import './CreateDiscountModal.scss';
import { fetchApps, fetchBanks } from '@/services/discount.service';
import {App, Bank, Option} from '@/types/page.types';

interface CreateDiscountModalProps {
  form: {
    discountName: string;
    bankName: string;
    paymentOption: string;
    cardType: string;
    appName: string;
    discount: string;
    startDate: string;
    endDate: string;
    minBill: string;
    maxBill: string;
    maxDiscount: string;
  };
  onChange: (field: string, value: string) => void;
  onClose: () => void;
  onNext: () => void;
}



const paymentOptions = [
  { label: 'Select Payment Option', value: '', disabled: true},
  { label: 'Visa', value: 'VISA' },
  { label: 'Mastercard', value: 'MASTERCARD' },
];

const cardTypes = [
  { label: 'Select Card Types', value: '', disabled: true},
  { label: 'Debit Card', value: 'DEBIT' },
  { label: 'Credit Card', value: 'CREDIT' },
];

export default function CreateDiscountModal({
  form,
  onChange,
  onClose,
  onNext
}: CreateDiscountModalProps) {
const [appOptions, setAppOptions] = useState<Option[]>([
  { label: "Select App Name", value: "", disabled: true },
]);

const [bankOptions, setBankOptions] = useState<Option[]>([
  { label: "Select Bank Name", value: "", disabled: true },
]);

useEffect(() => {
  const token = localStorage.getItem("access_token");
  if (!token) return;

  fetchApps(token).then((data: App[]) => {

    const mappedOptions: Option[] = data
      .filter(app => app.app_name.trim().toLowerCase() !== "select app name")
      .map(app => ({
        label: app.app_name.trim(),
        value: app.id,
      }));

    setAppOptions([
      { label: "Select App Name", value: "", disabled: true },
      ...mappedOptions,
    ]);
  });

  fetchBanks(token).then((res: { data: Bank[] }) => {

    const mappedOptions: Option[] = res.data
      .filter(bank => bank.name.trim().toLowerCase() !== "select bank name")
      .map(bank => ({
        label: bank.display_name.trim(),
        value: bank.id,
      }));

    setBankOptions([
      { label: "Select Bank Name", value: "", disabled: true },
      ...mappedOptions,
    ]);
  });
}, []);


  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = () => {
  const newErrors: Record<string, string> = {};

  if (!form.discountName.trim()) newErrors.discountName = "Discount Name is required.";
  if (!form.bankName) newErrors.bankName = "Bank Name is required.";
  if (!form.paymentOption) newErrors.paymentOption = "Payment Method is required.";
  if (!form.cardType) newErrors.cardType = "Card Type is required.";
  if (!form.appName) newErrors.appName = "App Name is required.";
  if (!form.discount.trim()) newErrors.discount = "Discount is required.";
  if (!form.startDate) newErrors.startDate = "Start Date is required.";
  if (!form.endDate) newErrors.endDate = "End Date is required.";
  if (!form.minBill.trim()) newErrors.minBill = "Minimum Bill Value is required.";
  if (!form.maxBill.trim()) newErrors.maxBill = "Maximum Bill Value is required.";
  if (!form.maxDiscount.trim()) newErrors.maxDiscount = "Maximum Discount Applicable is required.";

  setErrors(newErrors);

  // Return true if no errors
  return Object.keys(newErrors).length === 0;
};

const handleNext = () => {
  if (validate()) {
    onNext();
  }
};

  return (
<EditModal title="Create discount" onClose={onClose} onSave={handleNext} saveLabel="Next" className="create-discount-modal">
  <div className="create-form-body">
    {/* Row 1: Discount Name & Bank Name */}
    <div className="form-row">
      <div>
        <FormField
          label="Discount Name"
          value={form.discountName}
          onChange={(val) => onChange('discountName', val)}
          placeholder="Enter discount name"
        />
        {errors.discountName && <div className="error-text">{errors.discountName}</div>}
      </div>

      <div>
        <FormField
          label="Bank Name"
          type="select"
          value={form.bankName}
          onChange={(val) => onChange('bankName', val)}
          options={bankOptions}
        />
        {errors.bankName && <div className="error-text">{errors.bankName}</div>}
      </div>
    </div>
    


    {/* Row 2: Payment Method, Card Type, App Name */}
    <div className="form-row">
      <div>
        <FormField
          label="Payment Method"
          type="select"
          value={form.paymentOption}
          onChange={(val) => onChange('paymentOption', val)}
          options={paymentOptions}
        />
        {errors.paymentOption && <div className="error-text">{errors.paymentOption}</div>}
      </div>
      <div>
        <FormField
          label="Card Type"
          type="select"
          value={form.cardType}
          onChange={(val) => onChange('cardType', val)}
          options={cardTypes}
        />
        {errors.cardType && <div className="error-text">{errors.cardType}</div>}
      </div>
      <div>
      <FormField
        label="App Name"
        type="select"
        value={form.appName}
        onChange={(val) => onChange('appName', val)}
        options={appOptions}
      />
        {errors.appName && <div className="error-text">{errors.appName}</div>}
      </div>

    </div>

    {/* Row 3: Discount, Start Date, End Date */}
    <div className="form-row">
      <div>
        <FormField
          label="Discount"
          type='number'
          value={form.discount}
          onChange={(val) => onChange('discount', val)}
          placeholder="Enter discount rate"
          suffix="%"
        />
        {errors.discount && <div className="error-text">{errors.discount}</div>}
      </div>
      <div>
        <FormField
          label="Start Date"
          type="date"
          value={form.startDate}
          onChange={(val) => onChange('startDate', val)}
          placeholder='Select start date'
        />
        {errors.startDate && <div className="error-text">{errors.startDate}</div>}
      </div>
      <div>
        <FormField
          label="End Date"
          type="date"
          value={form.endDate}
          onChange={(val) => onChange('endDate', val)}
          placeholder='Select end date'
        />
        {errors.endDate && <div className="error-text">{errors.endDate}</div>}
      </div>
    </div>

    {/* Row 4: Min Bill, Max Bill, Max Discount */}
    <div className="form-row">
      <div>
        <FormField
          label="Minimum Bill Value"
          value={form.minBill}
          onChange={(val) => onChange('minBill', val)}
          placeholder="Enter minimum bill value"
        />
        {errors.minBill && <div className="error-text">{errors.minBill}</div>}
      </div>
      <div>
        <FormField
          label="Maximum Bill Value"
          value={form.maxBill}
          onChange={(val) => onChange('maxBill', val)}
          placeholder="Enter maximum bill value"
        />
        {errors.maxBill && <div className="error-text">{errors.maxBill}</div>}
      </div>
      <div>
        <FormField
          label="Maximum Discount Applicable"
          value={form.maxDiscount}
          onChange={(val) => onChange('maxDiscount', val)}
          placeholder="Enter maximum discount"
        />
        {errors.maxDiscount && <div className="error-text">{errors.maxDiscount}</div>}
      </div>
    </div>
  </div>
</EditModal>

  );
}

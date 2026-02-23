'use client';

import React, { useRef, useEffect } from "react";
import DropdownFilter from "@/components/transaction-history/dropdown/Dropdown";
import DateRangePopup from "@/components/transaction-history/date-range-popup/DateRangePopup";
import { IoSearchSharp } from "react-icons/io5";
import ColumnVisibilityToggle from "@/components/transaction-history/column-visibility/ColumnVisibility";
import "./TransactionFilters.scss";

type DateRange = { start: string; end: string };

type TransactionFiltersProps = {
  paymentMethod: string;
  setPaymentMethod: (val: string) => void;
  paymentSource: string;
  setPaymentSource: (val: string) => void;
  transactionStatus: string;
  setTransactionStatus: (val: string) => void;
  settlementStatus: string;
  setSettlementStatus: (val: string) => void;
  transactionDate: string;
  setTransactionDate: (val: string) => void;
  showCalendar: boolean;
  setShowCalendar: (val: boolean) => void;
  customDateRange: DateRange | null;
  setCustomDateRange: (range: DateRange) => void;
  columns: { label: string; key: string; visible: boolean }[];
  setColumns: React.Dispatch<React.SetStateAction<{ label: string; key: string; visible: boolean }[]>>;
};

const paymentOptions = [
  {label: 'Payment Method', value: ''},
  { label: 'Visa & Master', value: 'visa_master' },
  { label: 'Amex', value: 'amex' },
  { label: 'Sampath', value: 'sampath' },
  { label: 'Frimi', value: 'frimi' },
  { label: 'Lanka QR', value: 'lankaqr' },
  { label: 'Helapay', value: 'helapay' },
  { label: 'Q Plus', value: 'q_plus' },
];

const paymentSources = [
  { label: 'Payment Source', value: '' },
  { label: 'Plugin', value: 'plugin' },
  { label: 'Payment Link', value: 'payment_link' },
  { label: 'QR Code', value: 'qr_code' },
];

const transactionStatusOptions = [
  { label: 'Transaction Status', value: '' },
  { label: 'Success', value: 'success' },
  { label: 'Failed', value: 'failed' },
  { label: 'Pending', value: 'pending' },
];

const settlementStatusOptions = [
  { label: 'Settlement Status', value: '' },
  { label: 'Success', value: 'success' },
  { label: 'Failed', value: 'failed' },
  { label: 'Pending', value: 'pending' },
];

const transactionDateOptions = [
  { label: 'Transaction Date', value: '' },
  { label: 'Last 7 Days', value: 'last_7_days' },
  { label: 'Last month', value: 'last_month' },
  { label: 'Last 6 months', value: 'last_6_months' },
  { label: 'Last Year', value: 'last_year' },
  { label: 'Custom range', value: 'custom_range' },
];

const TransactionFilters: React.FC<TransactionFiltersProps> = ({
  paymentMethod,
  setPaymentMethod,
  paymentSource,
  setPaymentSource,
  transactionStatus,
  setTransactionStatus,
  settlementStatus,
  setSettlementStatus,
  transactionDate,
  setTransactionDate,
  showCalendar,
  setShowCalendar,
  setCustomDateRange,
  columns,
  setColumns,
}) => {
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowCalendar]);

  return (
    <div className="filters">
      <div className="filter-left">
        <div className="search-container">
          <IoSearchSharp className="search-icon" />
          <input
            type="text"
            placeholder="Search by transaction ID, email, phone no."
            className="search-input"
          />
        </div>
        <DropdownFilter
          placeholder="Payment method"
          value={paymentMethod}
          onChange={setPaymentMethod}
          options={paymentOptions}
        />
        <DropdownFilter
          placeholder="Payment source"
          value={paymentSource}
          onChange={setPaymentSource}
          options={paymentSources}
        />
        <DropdownFilter
          placeholder="Transaction Status"
          value={transactionStatus}
          onChange={setTransactionStatus}
          options={transactionStatusOptions}
        />
        <DropdownFilter
          placeholder="Settlement Status"
          value={settlementStatus}
          onChange={setSettlementStatus}
          options={settlementStatusOptions}
        />
        <div className="date-dropdown-wrapper" ref={calendarRef}>
          <DropdownFilter
            placeholder="Transaction Date"
            value={transactionDate}
            onChange={(value) => {
              setTransactionDate(value);
              setShowCalendar(value === 'custom_range');
            }}
            options={transactionDateOptions}
          />
          {showCalendar && (
            <div className="calendar-popup">
              <DateRangePopup
                onApply={(range) => {
                  setCustomDateRange(range);
                  setShowCalendar(false);
                }}
              />
            </div>
          )}
        </div>
      </div>
      <div className="filter-right">
        <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
      </div>
    </div>
  );
};

export default TransactionFilters;

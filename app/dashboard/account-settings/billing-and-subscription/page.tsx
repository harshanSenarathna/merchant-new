'use client';

import React, { useState } from 'react';
import './BillingAndSubscription.scss';
import { CiExport } from 'react-icons/ci';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import SummaryBox from '@/components/billing-and-subscription/summary-box/SummaryBox';

// Import your new components:
import AddOns from '@/components/billing-and-subscription/add-ons/AddOns';
import PaymentMethods from '@/components/billing-and-subscription/payment-methods/PaymentMethods';
import PauseSubscriptionModal from '@/components/billing-and-subscription/pause-subscription/PauseSubscriptionModal';

const appOptions = [
  { label: 'App 1', value: 'app1' },
  { label: 'App 2', value: 'app2' },
];

const currencyOptions = [
  { label: 'LKR', value: 'lkr' },
  { label: 'USD', value: 'usd' },
];

const summaryBoxConfigs = [
  {
    title: "Current Plan",
    subtitle: "Premium Plan",
    value: "LKR 5,990",
    footer: "Next payment due May 15, 2025",
    actionLabel: "Upgrade Plan",
    onAction: () => alert('Upgrade Plan clicked'),
  },
  {
    title: "Add-ons & Charges",
    subtitle: "Current Charge",
    value: "LKR 3,500",
    footer: "Next payment due May 30, 2025",
    actionLabel: "See Details",
    onAction: () => alert('See Details clicked'),
  },
  {
    title: "Spending Limit",
    value: "LKR 500,000",
    actionLabel: "Increase Limit",
    onAction: () => alert('Increase Limit clicked'),
    progress: { value: 210000, max: 500000},
  },
];

type DataRow = {
  description: string;
  date: string;
  amount: string;
  status: string;
  payment_method: string;
};

const initialDataRows: DataRow[] = [
  {
    description: "Premium Plan",
    date: "2025-05-07",
    amount: "LKR 5,990",
    status: "Paid",
    payment_method: "Visa ****1234",
  },
  {
    description: "Add-ons",
    date: "2025-05-07",
    amount: "LKR 3,500",
    status: "Payment retry",
    payment_method: "Visa ****8888",
  },
  // ... more rows as needed
];

const BillingAndSubscription = () => {
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = sessionStorage.getItem('billingandsubscriptionpage');
    return savedPage ? parseInt(savedPage, 10) : 1;
  });
  const [currency, setCurrency] = useState(currencyOptions[0].value);
  const [app, setApp] = useState(appOptions[0].value);
  const [columns, setColumns] = useState([
    { label: 'Description', key: 'description', visible: true },
    { label: 'Date', key: 'date', visible: true },
    { label: 'Amount', key: 'amount', visible: true },
    { label: 'Status', key: 'status', visible: true },
    { label: 'Payment Method', key: 'payment_method', visible: true },
    { label: 'Action', key: 'action', visible: true },
  ]);
  const [dataRows] = useState(initialDataRows);
  const totalCount = dataRows.length;

  const paginatedRows = dataRows.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const [isPauseModalOpen, setIsPauseModalOpen] = useState(false);

  return (
    <div className="billing-subscription-page">
      <div className="billing-header-row">
        <h2>Billing and Subscription</h2>
        <div className='header-actions'>
          <button className="pause-subscription-btn" onClick={() => setIsPauseModalOpen(true)}>
            Pause Subscription
          </button>
          <DropdownFilter value={app} onChange={setApp} options={appOptions} />
        </div>
      </div>

      <div className="summarybox-row">
        {summaryBoxConfigs.map((item) => (
          <SummaryBox
            key={item.title}
            title={item.title}
            subtitle={item.subtitle}
            value={item.value}
            footer={item.footer}
            actionLabel={item.actionLabel}
            onAction={item.onAction}
            progress={item.progress}
            className={item.actionLabel === 'See Details' ? 'see-details' : ''}
          />
        ))}
      </div>

      {/* <-- Replace InfoBox section with these two components --> */}
      <div className="addons-payment-row">
        <div className='addons-payment-row-left'>
          <AddOns />
        </div>
        <div className='addons-payment-row-right'>
          <PaymentMethods />
        </div>
      </div>

      <div className="billing-history-section">
        <div className="billing-history-header">
          <div className="billing-history-title">Billing History</div>
          <div className="billing-history-controls">
            <DropdownFilter value={currency} onChange={setCurrency} options={currencyOptions} />
            <button className="export-button">
              <CiExport /> Export
            </button>
            <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
          </div>
        </div>

        <Table
          headers={columns.filter(col => col.visible)}
          data={paginatedRows}
          renderCell={(key, row) => {
            if (key === 'action') {
              return (
                <a
                  href="#"
                  className="download-receipt-link"
                  onClick={e => {
                    e.preventDefault();
                    alert(`Downloading receipt for ${row.description} (${row.date})`);
                  }}
                >
                  Download Receipt
                </a>
              );
            }
            return row[key as keyof DataRow];
          }}
          showActions={false}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={Math.max(1, Math.ceil(totalCount / itemsPerPage))}
          onPageChange={page => {
            setCurrentPage(page);
            sessionStorage.setItem('billingandsubscriptionpage', page.toString());
          }}
        />
      </div>

      <PauseSubscriptionModal
        isOpen={isPauseModalOpen}
        onClose={() => setIsPauseModalOpen(false)}
        onSave={(date) => {
          console.log('Paused until:', date);
          setIsPauseModalOpen(false);
        }}
      />


    </div>
  );
};

export default BillingAndSubscription;

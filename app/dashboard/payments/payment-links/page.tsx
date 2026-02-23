'use client';

import React, { useState } from 'react';
import './PaymentLink.scss';
import { IoSearchSharp } from 'react-icons/io5';
import StatCard from '@/components/transaction-history/stat-card/StatCard';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import { CiExport } from 'react-icons/ci';
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import { useRouter } from 'next/navigation';
import StatusBadge from '@/components/transaction-history/status-badge/StatusBadge';
import PaymentLinkViewModal from '@/components/payment-link/payment-link-view-modal/PaymentLinkViewModal';

interface PaymentLink {
  link_reference: string;    
  customer_name: string;     
  customer_email: string;    
  customer_phone_no: string; 
  amount: string;            
  payment_link: string;      
  status: 'success' | 'pending payment' | 'link expired' | 'failed' | 'pre auth success' | 'capture success' | 'pre auth failed' | 'capure failed';        
  created_at: string;        
  expire_on: string;        
}


const PayementLink = () => {
  const [searchText, setSearchText] = useState('');
  const [app, setApp] = useState<string>('all');
  const appOptions = [
    { label: 'App 1', value: 'app1' },
    { label: 'App 2', value: 'app2' },
  ];

const filters = [
  { label: 'All Links', type: undefined, count: 123 },
  { label: 'Payment Links', type: 'PAYMENT', count: 45 },
  { label: 'Quick Links', type: 'QUICK', count: 12 },
  { label: 'Partial Payment Links', type: 'PARTIAL_PAYMENT', count: 7 },
  { label: 'Pre Auth Links', type: 'PRE_AUTH', count: 2 },
];

  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const [currency, setCurrency] = useState<string>('all');
  const currencyOptions = [
    { label: 'All', value: 'all' },
    { label: 'LKR', value: 'lkr' },
    { label: 'USD', value: 'usd' },
  ];

  const [paymentLinkData] = useState<PaymentLink []>([
  {
    link_reference: '1234567899',
    customer_name: 'Tony Stark',
    customer_email: 'tony@stark.com',
    customer_phone_no: '071 123 4567',
    amount: 'LKR 3,000',
    payment_link: 'https://link.onepay.lk/gkfdfgd',
    status: 'success',
    created_at: '12 Jan 2024',
    expire_on: '12 Jan 2024',
  },
  {
    link_reference: '1234567899',
    customer_name: 'Tony Stark',
    customer_email: 'tony@stark.com',
    customer_phone_no: '071 123 4567',
    amount: 'LKR 3,000',
    payment_link: 'https://link.onepay.lk/gkfdfgd',
    status: 'pending payment',
    created_at: '12 Jan 2024',
    expire_on: '12 Jan 2024',
  },
  {
    link_reference: '1234567899',
    customer_name: 'Tony Stark',
    customer_email: 'tony@stark.com',
    customer_phone_no: '071 123 4567',
    amount: 'LKR 3,000',
    payment_link: 'https://link.onepay.lk/gkfdfgd',
    status: 'link expired',
    created_at: '12 Jan 2024',
    expire_on: '12 Jan 2024',
  },
  {
    link_reference: '1234567899',
    customer_name: 'Tony Stark',
    customer_email: 'tony@stark.com',
    customer_phone_no: '071 123 4567',
    amount: 'LKR 3,000',
    payment_link: 'https://link.onepay.lk/gkfdfgd',
    status: 'failed',
    created_at: '12 Jan 2024',
    expire_on: '12 Jan 2024',
  },
  {
    link_reference: '1234567899',
    customer_name: 'Tony Stark',
    customer_email: 'tony@stark.com',
    customer_phone_no: '071 123 4567',
    amount: 'LKR 3,000',
    payment_link: 'https://link.onepay.lk/gkfdfgd',
    status: 'pre auth success',
    created_at: '12 Jan 2024',
    expire_on: '12 Jan 2024',
  },
]);

  const [totalCount] = useState(paymentLinkData.length);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const paginatedData = paymentLinkData;

  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = sessionStorage.getItem('paymentlinkPage');
    return savedPage ? parseInt(savedPage, 10) : 1;
  });

  const onPageChange = (page: number) => {
    setCurrentPage(page);
    sessionStorage.setItem('paymentlinkPage', page.toString());
  };

  const [columns, setColumns] = useState([
    { label: 'Link Reference', key: 'link_reference', visible: true },
    { label: 'Customer Name', key: 'customer_name', visible: true },
    { label: 'Customer Email', key: 'customer_email', visible: true },
    { label: 'Customer Phone No.', key: 'customer_phone_no', visible: true },
    { label: 'Amount', key: 'amount', visible: true },
    { label: 'Payment Link', key: 'payment_link', visible: true },
    { label: 'Status', key: 'status_badge', visible: true },
    { label: 'Created Date', key: 'created_at', visible: true },
    { label: 'Expire On', key: 'expire_on', visible: true },

  ]);

  const router = useRouter();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState<PaymentLink>();

  const handlePaymentLinkView = (item: PaymentLink) => {
    setModalData(item);
    setModalOpen(true);
  };

  const handlePaymentLinkEdit = (item: PaymentLink) => {
    console.log('Edit paymentlink', item);
  };

  const handlePaymentLinkDelete = (item: PaymentLink) => {
    console.log('Delete paymentlink', item);
  };

  const discountActions = [
    { label: 'View', action: handlePaymentLinkView },
    { label: 'Edit', action: handlePaymentLinkEdit },
    { label: 'Delete', action: handlePaymentLinkDelete },
  ];

  const formattedData = paginatedData.map(item => ({
      ...item,
      status_badge: <StatusBadge label={item.status} />,
      }));


  return (
    <>
    <div className="paymentlink-page">
      <div className="paymentlink-header-row">
        <h2>Payment Links - One Time</h2>
        <button className="create-paymentlink-btn" onClick={() => router.push('/dashboard/payments/payment-links/create-payment-link')}>
          Create Payment Link
        </button>
      </div>

      <div className="filters-container-row1">
        <div className="search-container">
          <IoSearchSharp className="search-icon" />
          <input
            type="text"
            placeholder="Search discount by date, bank"
            className="search-input"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <DropdownFilter value={app} onChange={setApp} options={appOptions} />
      </div>

      <div className="stats-grid">
        <StatCard title="250" subtitle="All Payment Links" className="statcard--big-special"/>
        <StatCard title="180" subtitle="Active Links" className="statcard--big-special"/>
        <StatCard title="20" subtitle="Paid Links" className="statcard--big-special"/>
        <StatCard title="50" subtitle="Expired" className="statcard--big-special"/>
        <StatCard title="50" subtitle="Refunded Links" className="statcard--big-special"/>
        <StatCard title="50" subtitle="Disputed Links" className="statcard--big-special"/>
      </div>

      <div className="filters-container-row2">
      <div className="filters-container-row3">
        {filters.map(filter => (
          <button
            key={filter.label}
            className={`filter-button ${activeFilter.label === filter.label ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter(filter);
              setCurrentPage(1);
              sessionStorage.setItem('paymentLinkPage', '1');
            }}
          >
            <span className="filter-label">{filter.label}</span>
            <span className="filter-count-badge">{filter.count}</span>
          </button>
        ))}
      </div>
        <div className="filters-container-row3">
          <DropdownFilter value={currency} onChange={setCurrency} options={currencyOptions} />
          <button className="export-button">
            <CiExport /> Export
          </button>
          <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
        </div>
      </div>

      <Table
        headers={columns.filter(col => col.visible)}
        data={formattedData}
        onView={handlePaymentLinkView}
        actions={discountActions}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      {modalOpen && <PaymentLinkViewModal isOpen={modalOpen} data={modalData} onClose={() => {
  setModalOpen(false);
  setModalData(undefined);
}} />}      
    </div>
    </>
  );
};

export default PayementLink;

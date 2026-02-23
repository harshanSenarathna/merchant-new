'use client';

import '../SubscriptionLink.scss';
import './SubscriptionPlan.scss';
import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import React, { useState } from 'react';
import { CiExport } from 'react-icons/ci';
import { IoChevronBackSharp, IoSearchSharp } from 'react-icons/io5';
import StatCard from '@/components/subscription-link/card/Card';
import WalletCheck from '../../../../../public/assets/walletcheck.png';
import WalletWithdraw from '../../../../../public/assets/walletwithdraw.png';
import WalletRemove from '../../../../../public/assets/walletremove.png';
import WalletAdd from '../../../../../public/assets/walletadd.png';
import WalletCross from '../../../../../public/assets/walletcross.png';
import { BsStars } from "react-icons/bs";
import { PiUsers } from "react-icons/pi";
import { FiUserCheck } from "react-icons/fi";
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import StatusBadge from '@/components/transaction-history/status-badge/StatusBadge';
import CustomerModal from '@/components/subscription-link/customer-modal/CustomerModal';

interface SubscriptionPlan {
  customer: string;
  email: string;
  currency_amount: string;
  plan_name: string;
  billing_cycle: string;
  processing: string;
  status: 'upcoming renewal' | 'overdue' | 'due' | 'failed' | 'refunded' | 'chargeback/ disputed' | 'partially paid' | 'payment retry scheduled' | 'completed';
  payment_type: string;
  last4digits: string;
}

const SubscriptionLinkPlan = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const [app, setApp] = useState<string>('all');
  const [currency, setCurrency] = useState<string>('all');

  const appOptions = [
    { label: 'App 1', value: 'app1' },
    { label: 'App 2', value: 'app2' },
  ];

  const currencyOptions = [
    { label: 'All', value: 'all' },
    { label: 'LKR', value: 'lkr' },
    { label: 'USD', value: 'usd' },
  ];

  const [columns, setColumns] = useState([
    { label: "Customer", key: "customer", visible: true },
    { label: "Email", key: "email", visible: true },
    { label: "Currency & Amount", key: "currency_amount", visible: true },
    { label: "Plan Type/ Plan Name", key: "plan_name", visible: true },
    { label: "Billing Cycle", key: "billing_cycle", visible: true },
    { label: "Processing", key: "processing", visible: true },
    { label: "Status", key: "status_badge", visible: true },
    { label: "Payment Method", key: "payment_method", visible: true },
  ]);

  const [subscriptionLink] = useState<SubscriptionPlan[]>([
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'upcoming renewal', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'overdue', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Due', status: 'due', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '5 Days ago Cancelled', status: 'failed', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'refunded', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'chargeback/ disputed', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'partially paid', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'payment retry scheduled', payment_type: 'Visa', last4digits: '1234' },
    { customer: 'Shehani M.', email: 'shehani@email.com', currency_amount: 'LKR 5,000', plan_name: 'Enterprise', billing_cycle: 'Monthly', processing: '12 Days Remaining', status: 'completed', payment_type: 'Visa', last4digits: '1234' },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(subscriptionLink.length / itemsPerPage);
  const paginatedData = subscriptionLink.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const formattedData = paginatedData.map(item => ({
    ...item,
    payment_method: `${item.payment_type} - ****${item.last4digits}`,
    status_badge: <StatusBadge label={item.status} />,
    }));

  const onPageChange = (page: number) => setCurrentPage(page);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState<SubscriptionPlan>();

  function handleSubscriptionLinkView(row: SubscriptionPlan) {
    setModalData(row);
    setModalOpen(true);
  }

  const subscriptionLinkActions = [
    { label: 'View', action: handleSubscriptionLinkView },
  ];

  const params = useParams();
  const idParam = params?.id;
  const planName = decodeURIComponent(Array.isArray(idParam) ? idParam[0] : (idParam || ''));

  const handleBackClick = () => {
    router.push('/dashboard/payments/subscription-link');
  };

  return (
    <div className="subscription-link-page">
      <div className="subscription-link-header-row override-justify">
        <IoChevronBackSharp className="back-icon" onClick={handleBackClick} />
        <h2>Subscription Link {planName && `- ${planName}`}</h2>
      </div>

      <div className="filters-container1">
        <div className="search-container">
          <IoSearchSharp className="search-icon" />
          <input
            type="text"
            placeholder="Search by plan"
            className="search-input"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="container1-right">
          <DropdownFilter value={app} onChange={setApp} options={appOptions} />
          <DropdownFilter value={app} onChange={setApp} options={appOptions} />
        </div>
      </div>

      <div className="cards-row cards-row1">
        <StatCard title="Monthly Recurring Revenue (MRR)" value="92,000 LKR" changePercent="5%" changeLabel="than yesterday" icon={<Image src={WalletCheck} alt="Wallet Check" width={15} height={15} />} variant="successcard" />
        <StatCard title="Upcoming Renewals" value="40" changePercent="5%" changeLabel="of total subscriptions" icon={<Image src={WalletWithdraw} alt="Wallet Withdraw" width={15} height={15} />} variant="upcomingcard" />
        <StatCard title="Churn Rate" value="20" changePercent="5%" changeLabel="of total subscriptions" icon={<Image src={WalletRemove} alt="Wallet Remove" width={15} height={15} />} variant="churncard" />
        <StatCard title="Outstanding Payments" value="8" changePercent="5%" changeLabel="of total subscriptions" icon={<Image src={WalletAdd} alt="Wallet Add" width={15} height={15} />} variant="outstandingcard" />
        <StatCard title="Failed Payments" value="5" changePercent="5%" changeLabel="of total subscriptions" icon={<Image src={WalletCross} alt="Wallet Cross" width={15} height={15} />} variant="failedcard" />
      </div>

      <div className="cards-row cards-row2">
        <StatCard title="All Subscribers" value="250" changePercent="5%" changeLabel="than yesterday" icon={<PiUsers />} variant="successcard" />
        <StatCard title="Active Subscribers" value="230" changePercent="5%" changeLabel="of total subscribers" icon={<FiUserCheck />} variant="successcard" />
        <StatCard title="New Signups" value="230" changePercent="5%" changeLabel="than yesterday" icon={<BsStars />} variant="successcard" />
      </div>

      <div className="filters-container3">
        <div className="container3-left">
        </div>
        <div className="container3-right">
          <DropdownFilter value={currency} onChange={setCurrency} options={currencyOptions} />
          <button className="export-button"><CiExport /> Export</button>
          <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
        </div>
      </div>

<Table
  headers={columns.filter(col => col.visible)}
  data={formattedData as unknown as { [key: string]: unknown }[]}
  onView={handleSubscriptionLinkView as unknown as (row: { [key: string]: unknown }) => void}
  actions={subscriptionLinkActions as unknown as { label: string; action: (row: { [key: string]: unknown }) => void }[]}
/>


      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      {modalOpen && <CustomerModal isOpen={modalOpen} data={modalData} onClose={() => {
  setModalOpen(false);
  setModalData(undefined);
}} />}
    </div>
  );
};

export default SubscriptionLinkPlan;

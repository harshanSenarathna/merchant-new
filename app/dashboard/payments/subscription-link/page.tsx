'use client';

import './SubscriptionLink.scss';
import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import React, { ReactNode, useState } from 'react';
import { CiExport } from 'react-icons/ci';
import { IoSearchSharp } from 'react-icons/io5';
import StatCard from '@/components/subscription-link/card/Card';
import WalletCheck from '../../../../public/assets/walletcheck.png';
import WalletWithdraw from '../../../../public/assets/walletwithdraw.png';
import WalletRemove from '../../../../public/assets/walletremove.png';
import WalletAdd from '../../../../public/assets/walletadd.png';
import WalletCross from '../../../../public/assets/walletcross.png';
import { BsStars } from "react-icons/bs";
import { PiUsers } from "react-icons/pi";
import { FiUserCheck } from "react-icons/fi";
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import StatusBadge from '@/components/transaction-history/status-badge/StatusBadge';
import GenerateCodeModal from '@/components/subscription-link/generate-code-modal/GenerateCodeModal';

// Type definition (optional but recommended)
interface SubscriptionPlan {
  plan_name: string;
  plan_type: string;
  currency_amount: string;
  billing_cycle: string;
  subscribes_count: number;
  end_of_term: string;
  status: 'active' | 'inactive' | 'trialing' | 'paused' | 'cancelled' | 'expired' | 'pending activation';
  status_badge?: ReactNode;
}

const SubscriptionLink = () => {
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
    { label: "Plan Name", key: "plan_name", visible: true },
    { label: "Plan Type", key: "plan_type", visible: true },
    { label: "Currency & Amount", key: "currency_amount", visible: true },
    { label: "Billing Cycle", key: "billing_cycle", visible: true },
    { label: "Subscribes Count", key: "subscribes_count", visible: true },
    { label: "End of Term", key: "end_of_term", visible: true },
    { label: "Status", key: "status_badge", visible: true },
  ]);

  const itemsPerPage = 10;

  const [subscriptionLink] = useState<SubscriptionPlan[]>([
    {
      plan_name: 'Starter Plan',
      plan_type: 'Basic',
      currency_amount: 'LKR 1,000',
      billing_cycle: 'Monthly',
      subscribes_count: 50,
      end_of_term: '2025-12-31',
      status: 'active',
    },
    {
      plan_name: 'Pro Plan',
      plan_type: 'Premium',
      currency_amount: 'USD 25',
      billing_cycle: 'Monthly',
      subscribes_count: 120,
      end_of_term: '2025-11-15',
      status: 'inactive',
    },
    {
      plan_name: 'Trial Plan',
      plan_type: 'Trial',
      currency_amount: 'Free',
      billing_cycle: 'Trial',
      subscribes_count: 300,
      end_of_term: '2025-08-01',
      status: 'trialing',
    },
    {
      plan_name: 'Enterprise Plan',
      plan_type: 'Enterprise',
      currency_amount: 'USD 100',
      billing_cycle: 'Yearly',
      subscribes_count: 15,
      end_of_term: '2026-01-01',
      status: 'paused',
    },
    {
      plan_name: 'Growth Plan',
      plan_type: 'Standard',
      currency_amount: 'LKR 2,500',
      billing_cycle: 'Quarterly',
      subscribes_count: 30,
      end_of_term: '2025-10-01',
      status: 'cancelled',
    },
    {
      plan_name: 'Legacy Plan',
      plan_type: 'Archived',
      currency_amount: 'USD 40',
      billing_cycle: 'Monthly',
      subscribes_count: 8,
      end_of_term: '2024-12-31',
      status: 'expired',
    },
    {
      plan_name: 'Custom Plan A',
      plan_type: 'Custom',
      currency_amount: 'LKR 5,000',
      billing_cycle: 'Bi-Annually',
      subscribes_count: 10,
      end_of_term: '2026-02-28',
      status: 'pending activation',
    },
    {
      plan_name: 'Student Plan',
      plan_type: 'Discounted',
      currency_amount: 'LKR 500',
      billing_cycle: 'Monthly',
      subscribes_count: 200,
      end_of_term: '2025-10-10',
      status: 'active',
    },
    {
      plan_name: 'Test Plan',
      plan_type: 'Trial',
      currency_amount: 'Free',
      billing_cycle: 'Trial',
      subscribes_count: 5,
      end_of_term: '2025-09-01',
      status: 'trialing',
    },
    {
      plan_name: 'Business Plan',
      plan_type: 'Premium',
      currency_amount: 'USD 50',
      billing_cycle: 'Monthly',
      subscribes_count: 95,
      end_of_term: '2025-08-15',
      status: 'paused',
    },
  ]);

  const [totalCount] = useState(subscriptionLink.length);
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const paginatedData = subscriptionLink;

  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = sessionStorage.getItem('subscriptionLinkPage');
    return savedPage ? parseInt(savedPage, 10) : 1;
  });

  const onPageChange = (page: number) => {
    setCurrentPage(page);
    sessionStorage.setItem('subscriptionLinkPage', page.toString());
  };

  function handleSubscriptionLinkView(row: SubscriptionPlan): void {
    router.push(`/dashboard/payments/subscription-link/${row.plan_name}`);
  }

  const [showGenerateCodeModal, setShowGenerateCodeModal] = useState(false);

  function handleSubscriptionLinkGenerateCode(): void{
    setShowGenerateCodeModal(true);
  }

  const subscriptionLinkActions = [
    { label: 'View', action: handleSubscriptionLinkView },
    { label: 'Copy Link', action: handleSubscriptionLinkView },
    { label: 'Dev Config', action: handleSubscriptionLinkGenerateCode },
    { label: 'Pause', action: handleSubscriptionLinkView },
    { label: 'Inactive', action: handleSubscriptionLinkView },
    { label: 'Delete', action: handleSubscriptionLinkView },
  ];

    const formattedData = paginatedData.map(item => ({
      ...item,
      status_badge: <StatusBadge label={item.status} />,
      }));

  return (
    <div className="subscription-link-page">
      <div className="subscription-link-header-row">
        <h2>Subscription Link</h2>
        <button className="create-subscription-link-btn" onClick={() => router.push('/dashboard/payments/subscription-link/create-subscription-link')}>
          Create Subscription Link
        </button>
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
        <StatCard
          title="Monthly Recurring Revenue (MRR)"
          value="92,000 LKR"
          changePercent="5%"
          changeLabel="than yesterday"
          icon={<Image src={WalletCheck} alt="Wallet Check" width={15} height={15} className="stat-icon" />}
          variant="successcard"
        />
        <StatCard
          title="Upcoming Renewals"
          value="40"
          changePercent="5%"
          changeLabel="of total subscriptions"
          icon={<Image src={WalletWithdraw} alt="Wallet Withdraw" width={15} height={15} className="stat-icon" />}
          variant="upcomingcard"
        />
        <StatCard
          title="Churn Rate"
          value="20"
          changePercent="5%"
          changeLabel="of total subscriptions"
          icon={<Image src={WalletRemove} alt="Wallet Remove" width={15} height={15} className="stat-icon" />}
          variant="churncard"
        />
        <StatCard
          title="Outstanding Payments"
          value="8"
          changePercent="5%"
          changeLabel="of total subscriptions"
          icon={<Image src={WalletAdd} alt="Wallet Add" width={15} height={15} className="stat-icon" />}
          variant="outstandingcard"
        />
        <StatCard
          title="Failed Payments"
          value="5"
          changePercent="5%"
          changeLabel="of total subscriptions"
          icon={<Image src={WalletCross} alt="Wallet Cross" width={15} height={15} className="stat-icon" />}
          variant="failedcard"
        />
      </div>

      <div className="cards-row cards-row2">
        <StatCard title="All Subscribers" value="250" changePercent="5%" changeLabel="than yesterday" icon={<PiUsers />} variant="successcard" />
        <StatCard title="Active Subscribers" value="230" changePercent="5%" changeLabel="of total subscribers" icon={<FiUserCheck />} variant="successcard" />
        <StatCard title="New Signups" value="230" changePercent="5%" changeLabel="than yesterday" icon={<BsStars />} variant="successcard" />
      </div>

      <div className="filters-container3">
        <div className="container3-left">
          <button className="export-button">Manage Templates</button>
          <button className="export-button" onClick={() => router.push('/dashboard/payments/subscription-link/token-management')}>Manage Tokenization</button>
        </div>
        <div className="container3-right">
          <DropdownFilter value={currency} onChange={setCurrency} options={currencyOptions} />
          <button className="export-button"><CiExport /> Export</button>
          <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
        </div>
      </div>

      <Table
        headers={columns.filter(col => col.visible)}
        data={formattedData}
        onView={handleSubscriptionLinkView}
        actions={subscriptionLinkActions}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

{showGenerateCodeModal && (
  <GenerateCodeModal
    isOpen={showGenerateCodeModal}
    onClose={() => setShowGenerateCodeModal(false)}
  />
)}
    </div>
  );
};

export default SubscriptionLink;

// TokenManagement.tsx
'use client';

import '../SubscriptionLink.scss';
import '../[id]/SubscriptionPlan.scss';

import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import React, { JSX, useState} from 'react';
import { CiExport } from 'react-icons/ci';
import { IoChevronBackSharp, IoSearchSharp } from 'react-icons/io5';
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import MasterCard from '../../../../../public/assets/mastercard.png';
import Visa from '../../../../../public/assets/visa.png';

type TokenRow = {
  first_name: string;
  last_name: string;
  email_address: string;
  contact_number: string;
  authorization: string;
  cardType: string;
  last4Digits: string;
  card?: JSX.Element;
};

const TokenManagement = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const [app, setApp] = useState<string>('all');

  const appOptions = [
    { label: 'App 1', value: 'app1' },
    { label: 'App 2', value: 'app2' },
  ];

  const [columns, setColumns] = useState([
    { label: 'First Name', key: 'first_name', visible: true },
    { label: 'Last Name', key: 'last_name', visible: true },
    { label: 'Email Address', key: 'email_address', visible: true },
    { label: 'Contact Number', key: 'contact_number', visible: true },
    { label: 'Authorization', key: 'authorization', visible: true },
    { label: 'Card', key: 'card', visible: true },
  ]);

  const itemsPerPage = 10;
  const [tokenData] = useState([
    {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
    {
      first_name: 'Steve',
      last_name: 'Rogers',
      email_address: 'steve@avengers.com',
      contact_number: '072 8888 999',
      authorization: 'USD 12',
      cardType: 'visa',
      last4Digits: '4321',
    },
    {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
        {
      first_name: 'Tony',
      last_name: 'Stark',
      email_address: 'tony@stark.com',
      contact_number: '071 1234 567',
      authorization: 'LKR 10',
      cardType: 'mastercard',
      last4Digits: '0001',
    },
  ]);

  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = sessionStorage.getItem('tokenPage');
    return savedPage ? parseInt(savedPage, 10) : 1;
  });

  const totalCount = tokenData.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const paginatedData = tokenData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formattedData = paginatedData.map((row) => {
    let cardLogo = null;
    if (row.cardType === 'mastercard') cardLogo = MasterCard;
    else if (row.cardType === 'visa') cardLogo = Visa;
    else cardLogo = `/assets/cards/${row.cardType}.png`;

    return {
      ...row,
      card: (
        <div className="flex items-center gap-2">
          <Image
            src={cardLogo}
            alt={row.cardType}
            width={24}
            height={16}
          />
          <span className="capitalize">{row.cardType}</span>
          <span>**** {row.last4Digits}</span>
        </div>
      ),
    };
  });

  const onPageChange = (page: number) => {
    setCurrentPage(page);
    sessionStorage.setItem('tokenPage', page.toString());
  };

function handleTokenView(row: TokenRow): void {
  router.push(`/dashboard/payments/subscription-link/token-management/${row.email_address}`);
}


  const tokenActions = [
    { label: 'View', action: handleTokenView },
    { label: 'Delete', action: handleTokenView },
  ];

  const handleBackClick = () => {
    router.push('/dashboard/payments/subscription-link');
  };

  return (
    <div className="subscription-link-page">
      <div className="subscription-link-header-row override-justify">
        <IoChevronBackSharp className="back-icon" onClick={handleBackClick} />
        <h2>Token Management</h2>
      </div>

      <div className="filters-container1">
        <div className="search-container">
          <IoSearchSharp className="search-icon" />
          <input
            type="text"
            placeholder="Search by name"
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
          <button className="export-button">
            <CiExport /> Export
          </button>
          <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
        </div>
      </div>

      <Table
        headers={columns.filter((col) => col.visible)}
        data={formattedData}
        onView={handleTokenView}
        actions={tokenActions}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default TokenManagement;
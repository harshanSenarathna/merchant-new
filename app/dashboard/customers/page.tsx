'use client';

import React, { useEffect, useState } from 'react';
import './Customers.scss';
import { IoSearchSharp } from 'react-icons/io5';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import { CiExport } from 'react-icons/ci';
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import { fetchCustomers } from '@/services/customer.service';
import { useRouter } from 'next/navigation';
import {CustomerItem} from '@/types/page.types';

const Customers = () => {
  const [searchText, setSearchText] = useState('');
  const [app, setApp] = React.useState<string>('all');
  const [currency, setCurrency] = React.useState<string>('all');
  const appOptions = [
    { label: 'All', value: 'all' },
    { label: 'App 1', value: 'app1' },
    { label: 'App 2', value: 'app2' },
  ];

  const currencyOptions = [
    { label: 'All', value: 'all' },
    { label: 'LKR', value: 'lkr' },
    { label: 'USD', value: 'usd' },
  ];

const filters = [
  { label: 'All', type: undefined },
  { label: 'Top Customers', type: 'TOP' },
  { label: 'First Time Customers', type: 'FIRST' },
  { label: 'Repeat Customers', type: 'REPEAT' },
  { label: 'Recent Customers', type: 'RECENT' },
  { label: 'High Refund', type: 'H-REFUND' },
  { label: 'High Dispute', type: 'H-DISPUTE' },
];

 const [activeFilter, setActiveFilter] = useState(filters[0]);

  const [columns, setColumns] = useState([
    { label: "Name", key: "customer_name", visible: true },
    { label: "Email", key: "email", visible: true },
    { label: "Contact Number", key: "phone", visible: true },
    { label: "Payment Type", key: "payment_type", visible: true },
    { label: "Created Date", key: "created_at", visible: true },
    { label: "Total Spending", key: "total_request_amount", visible: true },
    { label: "Last Payment", key: "last_payment_date", visible: true },
    { label: "First Payment", key: "first_payment_date", visible: true },
    { label: "Description", key: "description", visible: true },
    { label: "Payment Count", key: "transaction_count", visible: true },
  ]);

    const itemsPerPage = 10;
    const [customerData, setCustomerData] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const totalPages = Math.ceil(totalCount / itemsPerPage);
    const paginatedData = customerData;

    const [currentPage, setCurrentPage] = useState(() => {
      const savedPage = sessionStorage.getItem('customerPage');
      return savedPage ? parseInt(savedPage, 10) : 1;
    });

    const onPageChange = (page: number) => {
      setCurrentPage(page);
      sessionStorage.setItem('customerPage', page.toString());
    };

    const formatDate = (dateString: string | null | undefined) => {
      if (!dateString) return '';
      return new Date(dateString).toISOString().split('T')[0];
    };

useEffect(() => {
  const fetchCustomer = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      console.error("Access token not found");
      return;
    }

    const filterTypeMap: Record<string, string> = {
      'Top Customers': 'TOP',
      'First Time Customers': 'FIRST',
      'Repeat Customers': 'REPEAT',
      'Recent Customers': 'RECENT',
      'High Refund': 'H_REFUND',
      'High Dispute': 'H_DISPUTE',
    };

    const type = filterTypeMap[activeFilter.label];

    try {
      const response = await fetchCustomers(currentPage, itemsPerPage, token, {
        page: currentPage,
        pageSize: itemsPerPage,
        token,
        type,
        search_text: searchText,
        currency: currency !== 'all' ? currency : undefined,

      });

      const formattedData = (response.data || []).map((item: CustomerItem) => ({
        ...item,
        created_at: formatDate(item.created_at),
        last_payment_date: formatDate(item.last_payment_date),
        first_payment_date: formatDate(item.first_payment_date),
      }));

      setCustomerData(formattedData);
      setTotalCount(response.count || 0);
    } catch (error) {
      console.error("Error fetching customer data:", error);
    }
  };

  fetchCustomer();
}, [currentPage, activeFilter, searchText, currency]);


    useEffect(() => {
      setCurrentPage(1);
    }, [activeFilter]);

  const router = useRouter();

  const handleCustomerView = (row: CustomerItem) => {
    const id = row.customer_id;
    if (!id) {
      console.warn('No id found for row', row);
      return;
    }
    router.push(`/dashboard/customers/${id}`);
  };

    
  return (
    <div className= "customers-page">
      <h2 className="page-title">Customers</h2>

      <div className="filters-container1">
        <div className="search-container">
          <IoSearchSharp className="search-icon" />
          <input
            type="text"
            placeholder="Search by customer name"
            className="search-input"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <DropdownFilter
          value={app}
          onChange={setApp}
          options={appOptions}
        />
      </div>

      <div className="filters-container2">
        {filters.map((filter) => (
          <button
            key={filter.label}
            className={`filter-button ${activeFilter.label === filter.label ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter(filter);
              setCurrentPage(1);
              sessionStorage.setItem('customerPage', '1');
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="filters-container3">
        <DropdownFilter
          value={currency}
          onChange={setCurrency}
          options={currencyOptions}
        />
        <button className="export-button"><CiExport /> Export</button>
        <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
      </div>


      <Table
        headers={columns.filter(col => col.visible)}
        data={paginatedData}
        onView={handleCustomerView}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default Customers;

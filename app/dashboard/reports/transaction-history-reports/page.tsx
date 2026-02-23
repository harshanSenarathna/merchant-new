'use client';

import React, { useState, useRef, useEffect } from "react";
import './TransactionHistory.scss';
import Table from "../../../../components/transaction-history/transaction-table/TransactionTable";
import StatCard from "@/components/transaction-history/stat-card/StatCard";
import DropdownFilter from "@/components/transaction-history/dropdown/Dropdown";
import { CiExport } from "react-icons/ci";
import TransactionFilters from "@/components/transaction-history/transaction-filters/TransactionFilters";
import Pagination from "@/components/transaction-history/pagination/Pagination";
import { IoClose } from "react-icons/io5";
import { IoFilter } from "react-icons/io5";
import { exportTransactionHistory, fetchTransactionHistory } from "@/services/transactionHistory.service";
import { fetchTransactionCounts } from "@/services/transactionOverallCount.service";
import { useEnv } from '@/context/EnvContext';
import { useRouter } from 'next/navigation';
import { TransactionData } from "@/types/page.types";


const TransactionHistoryClient = () => {
  const [columns, setColumns] = useState([
    { label: "Transaction ID", key: "onepay_transaction_id", visible: true },
    { label: "Email", key: "customer_email", visible: true },
    { label: "Payment Source", key: "request_from", visible: true },
    { label: "Payment Method", key: "paymentMethod", visible: true },
    { label: "Created Date/ Time", key: "request_datetime", visible: true },
    { label: "Amount", key: "request_amount", visible: true },
    { label: "Transaction Status", key: "transaction_status", visible: true },
    { label: "Settlement Status", key: "settlementstatus", visible: true },
  ]);

  const currencyOptions = [
    { label: 'All', value: 'all' },
    { label: 'LKR', value: 'lkr' },
    { label: 'USD', value: 'usd' },
  ];

  type DateRange = { start: string; end: string };

  const { isLive } = useEnv();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currency, setCurrency] = useState('all');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentSource, setPaymentSource] = useState('');
  const [transactionStatus, setTransactionStatus] = useState('');
  const [settlementStatus, setSettlementStatus] = useState('');
  const [transactionDate, setTransactionDate] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [customDateRange, setCustomDateRange] = useState<DateRange | null>(null);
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
  }, []);

const [currentPage, setCurrentPage] = useState(() => {
  const savedPage = sessionStorage.getItem('transactionHistoryPage');
  return savedPage ? parseInt(savedPage, 10) : 1;
});

const onPageChange = (page: number) => {
  setCurrentPage(page);
  sessionStorage.setItem('transactionHistoryPage', page.toString());
};
  const itemsPerPage = 10;
  const [transactionData, setTransactionData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchTransactions = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        console.error("Access token not found");
        return;
      }

      try {
        const response = await fetchTransactionHistory(currentPage, itemsPerPage, isLive, token, {
          page: currentPage,
          pageSize: itemsPerPage,
          isLive,
          token,
        });

      const formattedData = (response.data || []).map((item: TransactionData) => ({
        ...item,
        request_datetime: formatDateTime(item.request_datetime),
        request_amount: item.currency
          ? `${item.currency} ${item.request_amount}`
          : item.request_amount,
      }));

      setTransactionData(formattedData);
      setTotalCount(response.total || 0);
      } catch (error) {
        console.error("Error fetching transaction data:", error);
      }
    };

    fetchTransactions();
  }, [isLive, currentPage]);

  const [stats, setStats] = useState({
    success: 0,
    pending: 0,
    failed: 0,
    abended: 0,
    suspicious: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        console.error("Access token not found");
        return;
      }

      try {
        const data = await fetchTransactionCounts(token, isLive);
        setStats({
          success: data.success_tran_count || 0,
          pending: data.pending_tran_count || 0,
          failed: data.failed_tran_count || 0,
          abended: 0, // Not returned by API
          suspicious: data.suspicious_tran_count || 0,
        });
      } catch (error) {
        console.error("Error fetching transaction stats:", error);
      }
    };

    fetchStats();
  }, [isLive]);

const handleExport = async () => {
  const token = localStorage.getItem("access_token");
  if (!token) {
    console.error("Access token not found");
    return;
  }
  try {
    await exportTransactionHistory({
      token,
      isLive,
      isExport: true,
    });
  } catch (error) {
    console.error("Export failed:", error);
  }
};


  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const paginatedData = transactionData;

  const formatDateTime = (dateTimeString: string): string => {
  if (!dateTimeString) return '';

  const date = new Date(dateTimeString);
  if (isNaN(date.getTime())) return dateTimeString; // fallback if invalid

  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');

  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  if (hours === 0) hours = 12;

  const formattedTime = `${hours.toString().padStart(2, '0')}.${minutes} ${ampm}`;

  return `${year}-${month}-${day} ${formattedTime}`;
};


  const router = useRouter();

  const handleView = (row: { onepay_transaction_id: string }) => {
    const id = row.onepay_transaction_id;
    if (!id) return;
    router.push(`/dashboard/reports/transaction-history-reports/${id}`);
  };




  return (
    <div className="history-container">
      <h2 className="page-title">Transaction History</h2>

      <div className="stats-grid">
        <StatCard title={stats.success.toString()} subtitle="Succeeded" />
        <StatCard title={stats.pending.toString()} subtitle="Pending" />
        <StatCard title={stats.failed.toString()} subtitle="Failed" />
        <StatCard title={stats.abended.toString()} subtitle="Abended" /> {/* Optional */}
        <StatCard title={stats.suspicious.toString()} subtitle="Suspicious" />
        <div className="filter-controls">
          <DropdownFilter
            className="no-full-width"
            value={currency}
            onChange={setCurrency}
            options={currencyOptions}
          />
          <button className="export-button" onClick={handleExport}><CiExport /> Export</button>
        </div>
      </div>

      <div className="filter-button-wrapper-mobile">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="filter-button"
        >
          <IoFilter size={24} />
          <span>Filters</span>
        </button>
      </div>

      <div className="filters-wrapper-desktop">
        <TransactionFilters
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          paymentSource={paymentSource}
          setPaymentSource={setPaymentSource}
          transactionStatus={transactionStatus}
          setTransactionStatus={setTransactionStatus}
          settlementStatus={settlementStatus}
          setSettlementStatus={setSettlementStatus}
          transactionDate={transactionDate}
          setTransactionDate={setTransactionDate}
          showCalendar={showCalendar}
          setShowCalendar={setShowCalendar}
          customDateRange={customDateRange}
          setCustomDateRange={setCustomDateRange}
          columns={columns}
          setColumns={setColumns}
        />
      </div>

      {showMobileFilters && (
        <div className="mobile-filter-backdrop">
          <div className="mobile-filter-modal">
            <div className="modal-header">
              <h3>Filters</h3>
              <button
                className="modal-close-button"
                onClick={() => setShowMobileFilters(false)}
              >
                <IoClose size={24} />
              </button>
            </div>
            <TransactionFilters
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              paymentSource={paymentSource}
              setPaymentSource={setPaymentSource}
              transactionStatus={transactionStatus}
              setTransactionStatus={setTransactionStatus}
              settlementStatus={settlementStatus}
              setSettlementStatus={setSettlementStatus}
              transactionDate={transactionDate}
              setTransactionDate={setTransactionDate}
              showCalendar={showCalendar}
              setShowCalendar={setShowCalendar}
              customDateRange={customDateRange}
              setCustomDateRange={setCustomDateRange}
              columns={columns}
              setColumns={setColumns}
            />
          </div>
        </div>
      )}


      <Table headers={columns.filter(col => col.visible)} data={paginatedData} onView={handleView}/>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

    </div>
  );
};

export default TransactionHistoryClient;

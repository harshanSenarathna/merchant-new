'use client';

import React, { useState } from 'react';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import './DevelopersLog.scss';
import '../../../../components/transaction-history/transaction-filters/TransactionFilters.scss';
import { IoSearchSharp } from 'react-icons/io5';
import mockLogs from '../../../../data/LogMockData';
import LogList from '../../../../components/developers-log/log-list/LogList';
import LogDetail from '../../../../components/developers-log/log-details/LogDetail';
import { LogRowProps } from '@/types/page.types';

const DeveloperLogs = () => {
  const [app, setApp] = useState<string>('all');
  const [status, setStatus] = useState('');
  const [transactionDate, setTransactionDate] = useState<string>('last_7_days');
  const [endPoint, setEndPoint] = useState<string>('all');
  const [selectedLog, setSelectedLog] = useState<LogRowProps | null>(null);


  const appOptions = [
    { label: 'All', value: 'all' },
    { label: 'App 1', value: 'app1' },
    { label: 'App 2', value: 'app2' },
  ];

  const statusOptions = [
    { label: 'All', value: 'all' },
    { label: '200 OK', value: '200' },
    { label: '400 ERR', value: '400' },
    { label: '401 ERR', value: '401' },
    { label: '403 ERR', value: '404' },
    { label: 'PENDING', value: 'pending' },
  ]

  const transactionDateOptions = [
    { label: 'Last 7 Days', value: 'last_7_days' },
    { label: 'Last month', value: 'last_month' },
    { label: 'Last 6 months', value: 'last_6_months' },
    { label: 'Last Year', value: 'last_year' },
    { label: 'Life Time', value: 'life_time'}
  ];

  const endPointOptions = [
    { label: 'All', value: 'all' },
  ]

  return (
    <div className="developerslog-page">
      <div className="developerslog-header-row">
        <h2 className="page-title">Developers Log</h2>
        <div className='row1-actions'>
          <button className="export-btn">
            Export as CSV
          </button>
          <button className="export-btn">
            Export as Excel
          </button>
          <DropdownFilter value={app} onChange={setApp} options={appOptions} />
        </div>
      </div>
      <div className="filters-row">
        <div className="filter-left">
          <div className="search-container">
            <IoSearchSharp className="search-icon" />
            <input
              type="text"
              placeholder="Search by transaction ID"
              className="search-input"
            />
          </div>
          <DropdownFilter
            placeholder="Status"
            value={status}
            onChange={setStatus}
            options={statusOptions}
          />
          <DropdownFilter
            placeholder="Transaction Date"
            value={transactionDate}
            onChange={setTransactionDate}
            options={transactionDateOptions}
          />
          <DropdownFilter
            placeholder="Payment source"
            value={endPoint}
            onChange={setEndPoint}
            options={endPointOptions}
          />
        </div>
        <div className="filter-right">
            <button className="export-btn">
              Clear all filters
            </button>
        </div>
      </div>

      <div className="logs-container">
        <div className="log-list-panel">
          <LogList logs={mockLogs} onRowClick={setSelectedLog} />
        </div>
        <div className="log-detail-panel">
          {selectedLog ? <LogDetail log={selectedLog} /> : <p className="no-selection">Select a log to view details</p>}
        </div>
      </div>
    </div>
  );
};

export default DeveloperLogs;
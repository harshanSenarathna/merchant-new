import React from 'react';
import './BillingHistoryTab.scss';
import { FiAlertTriangle } from 'react-icons/fi';
import StatusBadge from '@/components/transaction-history/status-badge/StatusBadge';

export default function BillingHistoryTab() {
  const billingRows = [
    {
      amount: 'LKR 3,000',
      status: 'Declined',
      date: 'Feb 25, 2025',
      paid: 'Pending',
      error: 'Payment Declined',
      errorNote:
        "A customer's payment attempt was declined. Please review the transaction details and follow up if needed. You may prompt the customer to retry the payment.",
    },
    {
      amount: 'LKR 3,000',
      status: 'Success',
      date: 'Jan 25, 2025',
      paid: 'Jan 25, 2025',
    },
    {
      amount: 'LKR 3,000',
      status: 'Success',
      date: 'Dec 25, 2024',
      paid: 'Dec 25, 2024',
    },
    {
      amount: 'LKR 3,000',
      status: 'Success',
      date: 'Nov 25, 2024',
      paid: 'Nov 25, 2024',
    },
    {
      amount: 'LKR 3,000',
      status: 'Success',
      date: 'Oct 25, 2024',
      paid: 'Oct 25, 2024',
    }
  ];

  return (
    <div className="billinghistory-tab">
      <table>
        <thead>
          <tr>
            <th>Amount</th>
            <th>Status</th>
            <th>Billing date</th>
            <th>Paid date</th>
          </tr>
        </thead>
        <tbody>
          {billingRows.map((row, i) => {
            if (row.status === 'Declined') {
              return (
                <React.Fragment key={i}>
                  <tr>
                    <td>{row.amount}</td>
                    <td>
                      <StatusBadge label={row.status} />
                    </td>
                    <td>{row.date}</td>
                    <td>{row.paid}</td>
                  </tr>
                  <tr className="error-row">
                    <td colSpan={4}>
                      <div className="error-box">
                        <div className="error-box-title">
                          <span className="error-icon"><FiAlertTriangle /> </span>
                          <span>{row.error}</span>
                        </div>
                        <div className="error-note">{row.errorNote}</div>
                        <div className="error-actions">
                          <button>Retry</button>
                          <button>Auto Retry</button>
                          <button>Mark as paid</button>
                        </div>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              );
            }
            return (
              <tr key={i}>
                <td>{row.amount}</td>
                <td>
                  <StatusBadge label={row.status} />
                </td>
                <td>{row.date}</td>
                <td>{row.paid}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

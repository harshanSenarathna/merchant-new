import './PaymentDetails.scss';
import type { PaymentDetailsProps, CustomerTransaction } from '@/types/page.types';
import { useState } from 'react';

type OneTimePaymentTransaction = {
  transaction_id: string;
  request_amount: number;
  currency: string;
  created_at: string;
  status: string;
  card_type: string;
  card_last_digits: string;
};

type RecurringPaymentTransaction = {
  transaction_id: string;
  request_amount: number;
  currency: string;
  created_at: string;
  next_invoice_date: string;
  status: string;
  description: string;
};

export default function PaymentDetails({ customerData }: PaymentDetailsProps) {
  const [activeTab, setActiveTab] = useState<'oneTime' | 'recurring'>('oneTime');

  if (!customerData || !customerData.transactions || customerData.transactions.length === 0) {
    return (
      <div className="payment-details">
        <h4 className="payment-details-title">Payment Details</h4>
        <p>No active payments</p>
      </div>
    );
  }

  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
  }

  const oneTimePayments = customerData.transactions.filter((t: CustomerTransaction) => t.type === 'one-time');
  const recurringPayments = customerData.transactions.filter((t: CustomerTransaction) => t.type === 'recurring');

  return (
    <div className="payment-details">
      <h4 className="payment-details-title">Payment Details</h4>

      <div className="payment-tabs">
        <button
          className={`tab-button ${activeTab === 'oneTime' ? 'active' : ''}`}
          onClick={() => setActiveTab('oneTime')}
        >
          One Time Payments
        </button>
        <button
          className={`tab-button ${activeTab === 'recurring' ? 'active' : ''}`}
          onClick={() => setActiveTab('recurring')}
        >
          Recurring Payments
        </button>
      </div>

      <div className="payment-section">
        {activeTab === 'oneTime' ? (
          <table className="payment-table">
            <thead>
              <tr>
                <th>Paid Amount</th>
                <th>Transaction ID</th>
                <th>Date / Time</th>
                <th>Payment Method</th>
              </tr>
            </thead>
            <tbody>
                {oneTimePayments.map((transaction: OneTimePaymentTransaction, index: number) => (
                <tr key={index}>
                  <td>
                  {transaction.currency} {transaction.request_amount}
                  <span className={`status-tag ${transaction.status.toLowerCase()}`}>
                    {transaction.status}
                  </span>
                  </td>
                  <td>{transaction.transaction_id}</td>
                  <td>{formatDate(transaction.created_at)}</td>
                  <td>{transaction.card_type} •••• {transaction.card_last_digits}</td>
                </tr>
                ))}
            </tbody>
          </table>
        ) : (
          <table className="payment-table">
            <thead>
              <tr>
                <th>Amount</th>
                <th>Transaction ID</th>
                <th>Description</th>
                <th>Date / Time</th>
                <th>Next Invoice</th>
              </tr>
            </thead>
            <tbody>
                {recurringPayments.map((transaction: RecurringPaymentTransaction, index: number) => (
                <tr key={index}>
                  <td>
                  {transaction.currency} {transaction.request_amount}
                  <span className={`status-tag ${transaction.status.toLowerCase()}`}>
                    {transaction.status}
                  </span>
                  </td>
                  <td>{transaction.transaction_id}</td>
                  <td>{transaction.description}</td>
                  <td>{formatDate(transaction.created_at)}</td>
                  <td>{formatDate(transaction.next_invoice_date)}</td>
                </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

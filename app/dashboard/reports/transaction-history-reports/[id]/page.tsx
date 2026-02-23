'use client';

import { useEffect, useState} from 'react';
import { useParams } from 'next/navigation';

import TransactionHeader from '../../../../../components/transaction-history/transaction-header/TransactionHeader';
import Timeline from '../../../../../components/transaction-history/timeline/TimeLine';
import PaymentBreakdown from '../../../../../components/transaction-history/payment-breakdown/PayementBreakdown';
import TransactionDetails from '../../../../../components/transaction-history/transaction-details/TransactionDetails';
import AppDetails from '../../../../../components/transaction-history/app-details/AppDetails';
import SettlementStatus from '../../../../../components/transaction-history/settlement-status/SettlementStatus';

import './Transaction.scss';
import { fetchTransactionDetails } from '@/services/transactionHistory.service';
import { TransactionData } from '@/types/page.types';

export default function TransactionPage() {
  const params = useParams();
  const transactionId = params?.id as string;
  const [transactionData, setTransactionData] = useState<TransactionData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          console.error("Token not found");
          return;
        }

        const res = await fetchTransactionDetails(transactionId, token);
        setTransactionData(res);
      } catch (err) {
        console.error("Error fetching transaction details:", err);
      }
    };

    if (transactionId) {
      fetchData();
    }
  }, [transactionId]);

  return (
    <div className="transaction-page">
      <TransactionHeader transactionId={transactionId} transactionData={transactionData}  />
      <div className="details-section">
          <div className="details-section-left">
            <Timeline transactionId={transactionId}/>
            <PaymentBreakdown transactionData={transactionData}/>
          </div>
          <div className="details-section-right">
            <TransactionDetails transactionId={transactionId} transactionData={transactionData}/>
            <AppDetails transactionData={transactionData}/>
            <SettlementStatus transactionData={transactionData}/>
          </div>

        </div>
    </div>
  );
}

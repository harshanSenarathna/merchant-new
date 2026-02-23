import './TransactionDetails.scss';
import StatusBadge from '../status-badge/StatusBadge';
import { LuCopy } from 'react-icons/lu';
import { SiVisa, SiMastercard, SiAmericanexpress } from "react-icons/si";
import { FaCreditCard } from "react-icons/fa";
import { TransactionDetailsProps } from '@/types/page.types';
import { fetchTransactionTimeline } from '@/services/transactionHistory.service';
import { useState, useEffect } from 'react';

export default function TransactionDetails({ transactionData, transactionId }: TransactionDetailsProps) {

  const formatDateTime = (datetime: string) => {
  const date = new Date(datetime.replace(' ', 'T'));
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  };

  interface TimelineData {
  card_type?: string;
  card_number_last_4_digit?: string;

}

const [timelineData, setTimelineData] = useState<TimelineData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          console.error("Token not found");
          return;
        }

        const data = await fetchTransactionTimeline(transactionId, token);


        if (!data) {
          console.error("No data received");
          return;
        }

        if (data?.transaction_attempts?.length > 0) {
          setTimelineData(data.transaction_attempts[0]); 
        }

      } catch (error) {
        console.error("Error fetching transaction timeline:", error);
      }
    };

    if (transactionId) {
      fetchData();
    }
  }, [transactionId]);

const getCardIcon = (type: string) => {
  switch (type?.toLowerCase()) {
    case "visa":
      return <SiVisa size={24} color="#1a1f71" />;
    case "mastercard":
      return <SiMastercard size={24} color="#eb001b" />;
    case "amex":
    case "american express":
      return <SiAmericanexpress size={24} color="#2e77bc" />;
    default:
      return <FaCreditCard size={24} color="#666" />;
  }
};

  return (
    <div className="transaction-details">
      <h4 className='transaction-details-title'>Transaction Details</h4>
      <div className="details-grid">
        <div className="grid-rows">
          <span className="label">Transaction ID</span>
          <span className="value">
            {transactionData?.onepay_transaction_id}
            <LuCopy className="copy" />
          </span>
        </div>
        <div className="grid-rows">
          <span className="label">Order ID</span>
          <span className="value">
            {transactionData?.request_transaction_id}
            <LuCopy className="copy" />
          </span>
        </div>
        <div className="grid-rows"><span className="label">Date and Time</span><span className="value">{transactionData?.request_datetime && formatDateTime(transactionData.request_datetime)}</span></div>
        <div className="grid-rows">
          <span className="label">Payment Method</span>
          <span className="value">
            {getCardIcon(timelineData?.card_type ?? "")}
            •••• •••• •••• {timelineData?.card_number_last_4_digit}
          </span>
        </div>
        <div className="grid-rows">
          <span className="label">Status</span>
          <span className="value">
            <StatusBadge label={transactionData?.transaction_status || 'N/A'}  /> {/* Transaction Status is not in the API response */}
          </span>
        </div>
        <div className="grid-rows"><span className="label">Statement Descriptor</span><span className="value">{transactionData?.statement_descriptor || 'N/A'}</span></div>
        <div className="grid-rows"><span className="label">Last Updated</span><span className="value">{transactionData?.paid_on && formatDateTime(transactionData.paid_on) || 'N/A'}</span></div>
      </div>
    </div>
  );
}

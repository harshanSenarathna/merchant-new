import './TransactionHeader.scss';
import StatusBadge from '../status-badge/StatusBadge';
import { TransactionHeaderProps } from '../../../types/page.types';
import { LuCopy } from "react-icons/lu";
import { IoChevronBackSharp } from "react-icons/io5";
import { useRouter } from 'next/navigation';


export default function TransactionHeader({ transactionId, transactionData }: TransactionHeaderProps) {
  const router = useRouter();

  const handleBackClick = () => {
    router.push('/dashboard/reports/transaction-history-reports');
  };

  const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('default', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};


  return (
    <div className="header">
      <div className="row1">
        <div>
            <h2 className="transaction-id-container">
                <IoChevronBackSharp className='back-icon' onClick={handleBackClick} />
                <span className="transaction-id">{transactionId}</span>
                <LuCopy className="copy-icon" />
            </h2>
            <p className="transaction-info">
              {transactionData?.currency}<span className="amount"> {transactionData?.request_amount}</span> • Paid at {transactionData?.paid_on ? formatDate(transactionData.paid_on) : 'N/A'}
            </p>
        </div>
        <div className="actions">
            <button>Add Note</button>
            <button>Download Invoice</button>
            <button>Export as PDF</button>
            <button>Export as Excel</button>
        </div>
      </div>

      <div className="row2">
        <div className='transaction-amount-container'>
          <h1 className='transaction-amount'>
            <span className='amount-value'>{transactionData?.request_amount}</span> {transactionData?.currency}
          </h1>
          <StatusBadge label={transactionData?.payment_status || 'N/A'} />
        </div>
        <div className="actions">
            <button>Refund</button>
        </div>
      </div>
    </div>
  );
}

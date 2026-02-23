import '../transaction-details/TransactionDetails.scss';
import StatusBadge from '../status-badge/StatusBadge';
import { LuCopy } from 'react-icons/lu';
import { SettlementStatusProps } from '@/types/page.types';

export default function SettlementStatus({ transactionData }: SettlementStatusProps) {
  return (
        <div className="transaction-details">
          <h4 className='transaction-details-title'>Settlement Status</h4>
          <div className="details-grid">
            <div className="grid-rows">
              <span className="label">Payout</span>
              <span className="value">
                <StatusBadge label={transactionData?.payout_status || 'N/A'} /> {/* Payout Status is not in the API response */}
              </span>
            </div>
            <div className="grid-rows"><span className="label">Payout Date</span><span className="value">{transactionData?.payout_date || "N/A"}</span></div> {/* Payout Date is not in the API response */}
            <div className="grid-rows">
              <span className="label">Bank Reference</span>
              <span className="value">
                {transactionData?.bank_reference || "N/A"}
                <LuCopy className="copy" />
              </span>
            </div>
            <div className="grid-rows"><span className="label">Bank Name</span><span className="value">{transactionData?.settlement_bank_name || "N/A"}</span></div>
            <div className="grid-rows">
              <span className="label">Account Number</span>
              <span className="value">
                {transactionData?.settlement_account_number || "N/A"}
                <LuCopy className="copy" />
              </span>
            </div>
          </div>
        </div>
  );
}

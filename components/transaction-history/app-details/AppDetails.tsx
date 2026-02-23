import { LuCopy } from 'react-icons/lu';
import '../transaction-details/TransactionDetails.scss';
import './AppDetails.scss';
import { AppDetailsProps } from '@/types/page.types';

export default function AppDetails({ transactionData }: AppDetailsProps) {
  return (
    <div className="transaction-details">
      <h4 className='transaction-details-title'>App Details</h4>
      <div className="details-grid">
        <div className="grid-rows"><span className="label">App Name</span><span className="value">{transactionData?.app_name || 'N/A'}</span></div>
        <div className="grid-rows">
          <span className="label">App ID</span>
          <span className="value">
            {transactionData?.app_id || 'N/A'}
            <LuCopy className="copy" />
          </span>
        </div>
        <div className="grid-rows"><span className="label">Source URL</span><span className="value"><a href="https://bloom.shop/klis...">      
        {transactionData?.source_url?.length > 25
        ? `${transactionData.source_url.slice(0, 25)}...`
        : transactionData?.source_url || 'N/A'}</a></span></div>
      </div>
    </div>
  );
}

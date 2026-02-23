import './Details.scss';
import { DetailsProps } from '@/types/page.types';

export default function Details({ customerData }: DetailsProps) {
  if (!customerData) return null; // or <div>Loading details...</div>;

  return (
    <div className="details">
      <h4 className="details-title">Details</h4>

      <div className="detail-item">
        <div className="label">Customer Name</div>
        <div className="value">{customerData.customer_name}</div>
      </div>
      <div className="detail-item">
        <div className="label">Customer Email</div>
        <div className="value">{customerData.email}</div>
      </div>
      <div className="detail-item">
        <div className="label">Customer Number</div>
        <div className="value">{customerData.phone}</div>
      </div>
      <div className="detail-item">
        <div className="label">Billing Details</div>
        <div className="value">{customerData.address || 'N/A'}</div>
      </div>
    </div>
  );
}

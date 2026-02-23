import './SubscriptionPayment.scss';
import type { SubscriptionPaymentProps, CustomerSubscription } from '@/types/page.types';

export default function SubscriptionPayment({ customerData }: SubscriptionPaymentProps) {
  if (!customerData || !customerData.subscriptions || customerData.subscriptions.length === 0) {
    return (
      <div className="subscription-details">
        <h4 className="subscription-details-title">Subscription Payment</h4>
        <p>No active subscriptions</p>
      </div>
    );
  }

  function formatInterval(interval: string): string {
  switch (interval.toUpperCase()) {
    case 'DAY':
      return 'Daily';
    case 'WEEK':
      return 'Weekly';
    case 'MONTH':
      return 'Monthly';
    case 'YEAR':
      return 'Yearly';
    default:
      return interval.charAt(0).toUpperCase() + interval.slice(1).toLowerCase(); // fallback
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');

  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

  return (
    <div className="subscription-details">
      <h4 className="subscription-details-title">Subscription Payment</h4>

      <div className="subscription-section">
        <table className="subscription-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Frequency</th>
              <th>Next Invoice</th>
            </tr>
          </thead>
          <tbody>
            {customerData.subscriptions.map((subscription: CustomerSubscription, index: number) => (
              <tr key={index}>
              <td>
                {subscription.name}
                {/* {subscription.cancelled && (
                  <span className="cancelled-tag">Cancelled</span>
                )} */}
              </td>
                <td>Billing {formatInterval(subscription.interval)}</td>
                <td>{subscription.next_action_at ? formatDate(subscription.next_action_at) : 'No future invoices'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}




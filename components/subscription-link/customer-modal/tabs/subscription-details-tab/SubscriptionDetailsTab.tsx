import React from 'react';
import './SubscriptionDetailsTab.scss';
import { FiCopy } from 'react-icons/fi';

type SubscriptionDetailsTabProps = {
  data: {
    subscription_id?: string;
    // add other properties if needed
  };
};

export default function SubscriptionDetailsTab({ data }: SubscriptionDetailsTabProps) {
  // You may receive ID as data.subscription_id or similar.
  const subscriptionId = data?.subscription_id || "UGADU515A9AD55";

  const handleCopy = () => {
    navigator.clipboard.writeText(subscriptionId);
  };

  return (
    <div className="subscription-details-tab">
      <div className="row">
        <span className="left">Subscription ID</span>
        <span className="right">
          {subscriptionId}
          <FiCopy className="copy-icon" title="Copy" onClick={handleCopy} />
        </span>
      </div>
    </div>
  );
}

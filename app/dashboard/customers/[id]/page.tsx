'use client';

import { useEffect, useState} from 'react';
import { useParams } from 'next/navigation';
import './Customer.scss';
import CustomerHeader from '@/components/customers/customer-header/page';
import { fetchCustomerDetails } from '@/services/customer.service';
import { CustomerData } from '@/types/page.types';
import SubscriptionPayment from '@/components/customers/subscription-payment/SubscriptionPayment';
import TokenizationCard from '@/components/customers/tokenization-card/TokenizationCard';
import PaymentDetails from '@/components/customers/payment-details/PaymentDetails';
import Details from '@/components/customers/details/Details';
import Insights from '@/components/customers/insights/Insights';

export default function CustomerPage() {
  const params = useParams();
  const customerId = params?.id as string;
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          console.error("Token not found");
          return;
        }

        const res = await fetchCustomerDetails(customerId, token);
        console.log("Customer details fetched:", res);
        setCustomerData(res);
      } catch (err) {
        console.error("Error fetching customer details:", err);
      }
    };

    if (customerId) {
      fetchData();
    }
  }, [customerId]);


  return (
    <div className="customer-page">
      <CustomerHeader customerId={customerId} customerData={customerData} />
      <div className="details-section">
        <div className="left-column">
         <SubscriptionPayment customerData={customerData} />
         <PaymentDetails customerData={customerData} />
         <TokenizationCard customerData={customerData} />
        </div>
        <div className="right-column">
          <Insights customerData={customerData} />
          <Details customerData={customerData} />
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import './Discount.scss';
import DiscountHeader from '@/components/discounts/discount-header/DiscountHeader';
import DiscountDetails from '@/components/discounts/discount-details/DiscountDetails';
import BinNumbers from '@/components/discounts/bin-numbers/BinNumbers';
import { DiscountItem } from '@/types/page.types';
import { fetchDiscountDetails } from '@/services/discount.service';

export default function DiscountPage() {
  const params = useParams();
  const discountId = params?.id as string;
  const [discountData, setDiscountData] = useState<DiscountItem | null>(null);

useEffect(() => {
  const fetchData = async () => {
    const token = localStorage.getItem('access_token');
    if (!token || !discountId) return;

    try {
      const response = await fetchDiscountDetails(discountId, token);
      setDiscountData(response.data);
    } catch (error) {
      console.error('Error fetching discount details:', error);
    }
  };

  fetchData();
}, [discountId]);

useEffect(() => {
}, [discountData]);

  if (!discountData) {
    return <p className="no-data">No discount data found for ID: {discountId}</p>;
  }

  return (
    <div className="discount-page">
      <DiscountHeader discountId={discountId} discountData={discountData} />
      <div className="details-section">
        <div className="left-column">
          <DiscountDetails discountData={discountData} />
        </div>
        <div className="right-column">
          <BinNumbers discountData={discountData} />
        </div>
      </div>
    </div>
  );
}

import './DiscountHeader.scss';
import { DiscountHeaderProps } from '../../../types/page.types';
import { IoChevronBackSharp } from "react-icons/io5";
import { useRouter } from 'next/navigation';


export default function DiscountHeader({ discountData }: DiscountHeaderProps) {
  const router = useRouter();

  const handleBackClick = () => {
    router.push('/dashboard/discounts');
  };


  return (
    <div className="header">
      <div className="row1">
        <div>
            <h2 className="discount-container">
                <IoChevronBackSharp className="back-icon" onClick={handleBackClick} />
                <span className="discount-info">{discountData.discount_percentage}% {discountData.bank_name} Discount - {discountData.payment_method} / {discountData.card_type}</span>
            </h2>
        </div>
      </div>

    </div>
  );
}

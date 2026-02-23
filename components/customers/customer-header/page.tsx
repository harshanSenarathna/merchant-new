import './CustomerHeader.scss';
import { CustomerHeaderProps } from '../../../types/page.types';
import { IoChevronBackSharp } from "react-icons/io5";
import { useRouter } from 'next/navigation';
import { LuCopy } from "react-icons/lu";


export default function CustomerHeader({ customerData }: CustomerHeaderProps) {
  const router = useRouter();

  const handleBackClick = () => {
    router.push('/dashboard/customers');
  };


  return (
    <div className="header">
      <div className="row1">
        <div>
            <h2 className="customer-name-container">
                <IoChevronBackSharp className='back-icon' onClick={handleBackClick} />
                <span className="customer-name"> {customerData?.customer_name}</span>
            </h2>
            <p className="customer-info">
              {customerData?.email}
              <LuCopy className="copy-icon" />
            </p>
        </div>
      </div>

    </div>
  );
}

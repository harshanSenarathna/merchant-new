import { CiCircleCheck } from "react-icons/ci";
import { FaArrowsRotate } from "react-icons/fa6";
import { TbCreditCard } from "react-icons/tb";
import { RxCrossCircled } from "react-icons/rx";
import { BsExclamationCircle } from "react-icons/bs";
import { IoReturnUpBackOutline } from "react-icons/io5";
import "./TimeLineItem.scss";



type TimelineItemProps = {
  type: string;
  text: string;
  timestamp: string;
  subdescription?: string;
};

export default function TimelineItem({ type, text, timestamp, subdescription }: TimelineItemProps) {
  const getIcon = () => {
    switch (type) {
      case "payment_success":
        return <CiCircleCheck className="icon green" />;
      case "exited_cardinterface":
        return <BsExclamationCircle className="icon gray"/>;
      case "session_expired":
      case "payment_failed":
        return <RxCrossCircled className="icon red" />;
      case "refund_initiated":
      case "refund_processing":
        return <IoReturnUpBackOutline className="icon gray" />;
      case "refund_rejected":
        return <IoReturnUpBackOutline className="icon red" />;
      case "refund_success":
        return <IoReturnUpBackOutline className="icon orange" />
      case "gateway_loaded":
        return <FaArrowsRotate className="icon gray" />;
      case "payment_started":
        return <TbCreditCard className="icon gray" />;
    }
  };

  return (
    <li className='timeline-item'>
      <div className="icon-wrapper">{getIcon()}</div>
      <div className="content">
        <div className="text">{text}</div>
        {subdescription && <div className="subtext">{subdescription}</div>}
        <div className="timestamp">{timestamp}</div>
      </div>
    </li>
  );
}

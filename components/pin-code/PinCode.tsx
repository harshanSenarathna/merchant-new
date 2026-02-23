import React from "react";
import Image from "next/image";
import GirlThumbsUp from "../../public/assets/thumbnail.png";
import MoneyTransfer from "../../public/assets/mobile-money-transfer.png";
import "../left-panel/LeftPanel.scss";
import "./PinCode.scss"

const RightPanel = () => {
  return (
    <div className="left-panel">
      <div className="trusted-by">
        <h2 className="trusted-title">Payment link.. </h2>
        <Image src={GirlThumbsUp} alt="Girl Thumbs Up" width={72} height={72} className="trusted-image"/>
      </div>
      <div className="info-section">
        <p className="business-count"> Converting users with user-friendly payments.</p>
        <p className="business-description">In just a few clicks, you can accept payments from your customers. Get paid instantly by sharing the payment link via email, SMS, messenger, chatbot, or any other medium you choose.</p>
      </div>
      <div className="money-transfer">
        <Image src={MoneyTransfer} alt="Graph" />      
      </div>
    </div>
  );
};

export default RightPanel;
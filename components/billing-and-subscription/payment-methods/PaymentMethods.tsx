'use client';

import React, { useState } from "react";
import "./PaymentMethods.scss";
import { CiCircleCheck } from "react-icons/ci";
import visaLogo from '../../../public/assets/visa.png';
import masterLogo from '../../../public/assets/mastercard.png';
import Image from "next/image";

const paymentMethodsInitial = [
  {
    id: "1",
    type: "VISA",
    last4: "1234",
    exp: "08/25",
    isDefault: true,
    autoRetry: false,
  },
  {
    id: "2",
    type: "MASTERCARD",
    last4: "8988",
    exp: "05/26",
    isDefault: false,
    autoRetry: true,
  },
];

const PaymentMethods = () => {
  const [methods, setMethods] = useState(paymentMethodsInitial);

  const setDefault = (id: string) => {
    setMethods((prev) =>
      prev.map((method) => ({ ...method, isDefault: method.id === id }))
    );
  };

  const removeMethod = (id: string): void => {
    setMethods((prev) => prev.filter((method) => method.id !== id));
  };

  const getCardLogo = (type: string) => {
    switch (type.toUpperCase()) {
      case 'VISA':
        return visaLogo;
      case 'MASTERCARD':
        return masterLogo;
      default:
        return null;
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-header">
        <span>Payment Methods</span>
        <a className="add-method" href="#">Add Payment Method</a>
      </div>
      <div className="payment-list">
        {methods.map((method) => (
          <div className="payment-method" key={method.id}>
            {/* Column 1: Card Details */}
            <div className="column card-column">
              <div className="card-info">
                <Image
                  src={getCardLogo(method.type) || ''}
                  alt={method.type}
                  width={32}
                  height={20}
                />
                <span className="card-last4">**** {method.last4}</span>
              </div>
              {method.isDefault ? (
                <button className="default-btn" disabled>Default</button>
              ) : (
                <button className="mark-default" onClick={() => setDefault(method.id)}>
                  Mark as default
                </button>
              )}
            </div>

            {/* Column 2: Expiry */}
            <div className="column exp-column">
              Exp. {method.exp}
            </div>

            {/* Column 3: Auto Retry */}
            <div className="column retry-column">
              {method.autoRetry ? (
                <span className="auto-retry">
                  <span className="auto-icon"><CiCircleCheck /></span>
                  Auto-Retry On
                </span>
              ) : (
                <span className="empty-column" />
              )}
            </div>

            {/* Column 4: Remove */}
            <div className="column remove-column">
              <button className="remove-btn" onClick={() => removeMethod(method.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethods;
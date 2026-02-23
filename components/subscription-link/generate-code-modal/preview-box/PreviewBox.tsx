'use client';

import React from 'react';
import Image from 'next/image';
import './PreviewBox.scss';

import MasterCard from '../../../../public/assets/mastercard.png';
import Visa from '../../../../public/assets/visa.png';
import Amex from '../../../../public/assets/amex.png';

interface PreviewBoxProps {
  activeTab: number;
  buttonText: string;
  buttonColor: string;
  bgColor: string;
  font: string;
  border: string;
  showPaymentMethods: boolean;
}

export default function PreviewBox({
  activeTab,
  buttonText,
  buttonColor,
  bgColor,
  font,
  border,
  showPaymentMethods
}: PreviewBoxProps) {
  return (
    <div className="preview-box">
      <label className="field-label">Preview</label>

      {activeTab === 0 ? (
        <button
          style={{
            background: buttonColor,
            fontFamily: font,
            border: border === 'Default' ? '1px solid #016FD0' : '',
          }}
        >
          {buttonText}
        </button>
      ) : (
        <div
          className="preview-content"
          style={{
            background: bgColor,
            fontFamily: font,
            border: border === 'Default' ? '1px solid #ddd' : 'none',
          }}
        >
          <div className="membership-title">Gym Membership</div>
          <div className="membership-price">
            LKR 150 <span className="membership-period">/month</span>
          </div>
          <button
            style={{
              background: buttonColor,
              fontFamily: font,
              border: border === 'Default' ? '1px solid #016FD0' : 'none',
            }}
          >
            {buttonText}
          </button>

          {showPaymentMethods && (
            <div className="payment-methods">
              <div className="payment-methods-title">Supported payment methods</div>
              <div className="payment-icons-row">
                <Image src={Visa} alt="Visa" width={40} height={25} />
                <Image src={MasterCard} alt="MasterCard" width={40} height={25} />
                <div className="amex-bg">
                  <Image src={Amex} alt="Amex" width={40} height={25} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

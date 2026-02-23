'use client';

import React from 'react';
import './TemplateItem.scss';
import TemplateImage from '../../../public/assets/template.png';
import Image from 'next/image';

type Template = {
  name: string;
  description: string;
  planType: string;
  currency: string;
  amount: string;
  interval: string;
};

type Props = {
  template: Template;
  onApply: () => void;
};

const TemplateItem: React.FC<Props> = ({ template, onApply }) => {
  return (
    <div className="template-item">
        <div className="template-info">
          <Image src={TemplateImage} alt="Template" className="template-image" />
          <div>
            <div className="plan-name">Plan Name</div>
            <div className="template-details">
              <p>{template.planType}</p>
              <p>Currency: {template.currency}</p>
              <p>Interval: {template.interval}</p>
              <p>Brand Name: ABC</p>
            </div>
          </div>
        </div>
        <button className="apply-btn" onClick={onApply}>Apply</button>
    </div>
  );
};

export default TemplateItem;

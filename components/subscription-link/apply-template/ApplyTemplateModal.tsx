'use client';

import React from 'react';
import './ApplyTemplateModal.scss';
import TemplateItem from './TemplateItem';

type Template = {
  id: number;
  name: string;
  description: string;
  planType: string;
  currency: string;
  amount: string;
  interval: string;
};

type Props = {
  onClose: () => void;
  onApply: (template: Template) => void;
};

const ApplyTemplateModal: React.FC<Props> = ({ onClose, onApply }) => {
  const templates: Template[] = [
    {
      id: 1,
      name: 'Premium Membership',
      description: 'Access all premium features',
      planType: 'membership',
      currency: 'LKR',
      amount: '3000',
      interval: 'monthly',
    },
    {
      id: 2,
      name: 'Event Host Plan',
      description: 'For managing large events',
      planType: 'event',
      currency: 'USD',
      amount: '100',
      interval: 'monthly',
    },
  ];

  return (
    <div className="apply-template-modal">
      <div className="modal-content">
        <h3>Apply Template</h3>
        <div className="template-list">
          {templates.map((template) => (
            <TemplateItem
              key={template.id}
              template={template}
              onApply={() => onApply(template)}
            />
          ))}
        </div>
        <div className='modal-actions'>
          <button className="close-button" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ApplyTemplateModal;

'use client';

import React from 'react';
import Image from 'next/image';
import './Card.scss';
import ChartUp from '../../../public/assets/chartup.png';
import ChartUpFailed from '../../../public/assets/chartupfailed.png';

interface CardProps {
  title: string;
  value: string;
  changePercent?: string;
  changeLabel?: string;
  icon?: React.ReactNode;
  variant?: 'successcard' | 'upcomingcard' | 'churncard' | 'outstandingcard' | 'failedcard';
}

export default function Card({
  title,
  value,
  changePercent,
  changeLabel,
  icon,
  variant = 'successcard',
}: CardProps) {
  return (
    <div className={`stat-cards ${variant}`}>
      <div className="stat-cards__header">
        <p className="stat-cards__title">{title}</p>
        {icon && <div className="stat-cards__icon">{icon}</div>}
      </div>
      <div className="stat-cards__content">
        <p className="stat-cards__value">{value}</p>
        {changePercent && (
          <p className="stat-cards__change">
            <span className="stat-cards__change-pill">
              <Image
                src={variant === 'failedcard' ? ChartUpFailed : ChartUp}
                alt="Chart up"
                width={10}
                height={10}
                className="stat-cards__chart-icon-image"
              />
              <span>{changePercent}</span>
            </span>
            <span className="stat-cards__change-label">{changeLabel}</span>
          </p>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import './StatCard.scss';
import { StatCardProps } from '../../../types/page.types';


const StatCard: React.FC<StatCardProps> = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`stat-card ${className}`}>
      <div className="stat-card-header">
        <h2 className="stat-card-title">{title}</h2>
        <p className="stat-card-subtitle">{subtitle}</p>
      </div>
    </div>
  );
};

export default StatCard;

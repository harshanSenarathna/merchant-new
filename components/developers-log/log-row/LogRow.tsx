import React from 'react';
import Status from '../status/Status';
import './LogRow.scss';
import { LogRowProps } from '@/types/page.types';


const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const isAM = hours < 12;

  const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds} ${isAM ? 'a.m.' : 'p.m.'}`;
};

const LogRow: React.FC<LogRowProps> = ({ status, method, endpoint, timestamp, onClick }) => {
  return (
    <div className="log-row" onClick={onClick}>
      <div className='log-row-left'>
        <div className="log-status"><Status status={status} /></div>
        <div className="log-method">{method}</div>
        <div className="log-endpoint">{endpoint}</div>
      </div>
      <div className='log-row-right'>
        <div className="log-time">{formatTime(timestamp)}</div>        
      </div>

    </div>
  );
};

export default LogRow;

import React from 'react';
import './Status.scss';

interface StatusProps {
  status: number | string;
}

const Status: React.FC<StatusProps> = ({ status }) => {
  let displayText = '';
  let className = '';

  if (status === 200) {
    displayText = '200 OK';
    className = 'status ok';
  } else if (status === 400) {
    displayText = '400 ERR';
    className = 'status error';
  } else if (status === 401) {
    displayText = '401 ERR';
    className = 'status error';
  } else if (status === 403) {
    displayText = '403 ERR';
    className = 'status error';
  } else if (status === 'pending' || status === 'PENDING') {
    displayText = 'PENDING';
    className = 'status pending';
  } else {
    displayText = String(status);
    className = 'status unknown';
  }

  return <span className={className}>{displayText}</span>;
};

export default Status;
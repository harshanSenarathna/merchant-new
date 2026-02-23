import React from 'react';
import './LogDetail.scss';
import Status from '../status/Status';
import { LogDetailProps } from '@/types/page.types';

const formatDateTime = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'medium',
  });
};

const LogDetail: React.FC<LogDetailProps> = ({ log }) => {
  if (!log) return null;

  return (
    <div className="log-detail">
      <h3>{log.endpoint}</h3>
      <div className="detail-row">
        <span className='label'>Status</span>
        <Status status={log.status} />
      </div>
      {log.transactionId && (
        <div className="detail-row">
          <span className='label'>Tran ID / Payment link</span>
          <span className='value'>{log.transactionId}</span>
        </div>
      )}
      <div className="detail-row">
        <span className='label'>Date and Time</span>
        <span className='value'>{formatDateTime(log.timestamp)}</span>
      </div>
      {log.ipAddress && (
        <div className="detail-row">
          <span className='label'>IP Address</span>
          <span className='value'>{log.ipAddress}</span>
        </div>
      )}
      {log.source && (
        <div className="detail-row">
          <span className='label'>Source</span>
          <span className='value'>{log.source}</span>
        </div>
      )}
      {log.origin && (
        <div className="detail-row">
          <span className='label'>Origin</span>
          <span className='value'>{log.origin}</span>
        </div>
      )}
      <h3>Response Body</h3>
{log.responseBody && (
  <div className="response-body">
    {[
      { type: 'brace', content: '{' },
      ...Object.entries(log.responseBody).map(([key, value]: [string, string | number], index, array) => {
        const isLast = index === array.length - 1;

        let valueClass = 'json-value';
        if (key === 'status') {
          valueClass += value === 'succeeded' ? ' green' : ' red';
        } else if (key === 'receipt_url') {
          valueClass += ' purple';
        } else if (key === 'amount') {
          valueClass += ' red';
        }

        return {
          type: 'pair',
          lineNumber: index + 2, // +2 because { is line 1
          key,
          value,
          valueClass,
          hasComma: !isLast,
        };
      }),
      { type: 'brace', content: '}', lineNumber: Object.keys(log.responseBody).length + 2 }
    ].map((line, i) => {
      if (line.type === 'brace' && 'content' in line) {
        return (
          <div className="json-line" key={`brace-${i}`}>
            <span className="line-number">{line.lineNumber || 1}</span>
            <span className="json-brace">{line.content}</span>
          </div>
        );
      }

      if ('key' in line && 'value' in line && 'valueClass' in line) {
        return (
          <div className="json-line" key={i}>
            <span className="line-number">{line.lineNumber}</span>
            &nbsp;&nbsp;
            <span className="json-key">&quot;{line.key}&quot;</span>
            <span className="colon">: </span>
            <span className={line.valueClass}>
              {typeof line.value === 'string' ? <>&quot;{line.value}&quot;</> : line.value}
            </span>
            {line.hasComma && <span className="comma">,</span>}
          </div>
        );
      }
      return null;
    })}
  </div>
)}

    </div>
  );
};

export default LogDetail;

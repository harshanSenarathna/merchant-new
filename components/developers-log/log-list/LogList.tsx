import React from 'react';
import LogRow from '../log-row/LogRow';
import './LogList.scss';

interface LogItem {
  id: string;
  method: string;
  endpoint: string;
  status: number | string;
  timestamp: string;
  onClick?: () => void;
}

interface LogListProps {
  logs: LogItem[];
  onRowClick?: (log: LogItem) => void;
}

const formatDateTitle = (isoString: string) => {
  const date = new Date(isoString);
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };

  return date.toLocaleDateString('en-US', options).toUpperCase();
};

const groupByDate = (logs: LogItem[]) => {
  const grouped: { [date: string]: LogItem[] } = {};

  logs.forEach((log) => {
    const dateKey = formatDateTitle(log.timestamp);
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(log);
  });

  return grouped;
};

const LogList: React.FC<LogListProps> = ({ logs, onRowClick }) => {
  const groupedLogs = groupByDate(logs);

  return (
    <div className="log-list">
      {Object.entries(groupedLogs).map(([date, entries]) => (
        <div key={date} className="log-date-group">
          <div className="log-date-title">{date}</div>
          {entries.map((entry) => (
            <LogRow
              key={entry.id}
              status={entry.status}
              method={entry.method}
              endpoint={entry.endpoint}
              timestamp={entry.timestamp}
                onClick={() => onRowClick?.(entry)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default LogList;

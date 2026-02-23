import React from 'react';
import './SummaryBox.scss';

interface SummaryBoxProps {
  title: string;
  subtitle?: string;
  value: string;
  footer?: string;
  actionLabel?: string;
  onAction?: () => void;
  progress?: {
    max: number;
    value: number;
    label?: string;
  };
  className: string;
}

export default function SummaryBox({
  title,
  subtitle,
  value,
  footer,
  actionLabel,
  onAction,
  progress,
  className,
}: SummaryBoxProps) {
  return (
    <div className={`summarybox-panel ${className}`}>
      <div className="summarybox-title-row">
        <div className="summarybox-title">{title}</div>
        {actionLabel && onAction && (
          <button className="summarybox-action" onClick={onAction}>
            {actionLabel}
          </button>
        )}
      </div>

      <div className="summarybox-secondrow">
        <div className="summarybox-left">
          {subtitle && (
            <div className="summarybox-subtitle">{subtitle}</div>
          )}
          {footer && (
            <div className="summarybox-footer">{footer}</div>
          )}
          {/* If no subtitle, show progress bar label in this spot */}
          {!subtitle && progress && (
            <div className="summarybox-progress-wrap">
              <div className="summarybox-progress-bar-bg">
                <div
                  className="summarybox-progress-bar"
                  style={{
                    width: `${Math.min((progress.value / progress.max) * 100, 100)}%`,
                  }}
                />
              </div>
                <div className="summarybox-progress-label">
                  {progress.label
                    ? progress.label
                    : <>Spent <span className='summarybox-progress-value'>{progress.value.toLocaleString()} </span>out of {progress.max.toLocaleString()}</>
                  }
                </div>
            </div>
              )}
          </div>
        <div className="summarybox-value">{value}</div>
      </div>

      {/* If there is a progress bar, show the bar under the value row */}

    </div>
  );
}

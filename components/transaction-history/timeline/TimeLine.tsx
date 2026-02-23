'use client';
import { useEffect, useState } from 'react';
import './TimeLine.scss';
import TimelineItem from './timeline-item/TimeLineItem';
import { fetchTransactionTimeline } from '@/services/transactionHistory.service';
import {
  TransactionAttempt,
  RefundRequest,
  TimelineEvent,
  TimelineProps
} from '../../../types/page.types';

export default function Timeline({ transactionId }: TimelineProps) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          console.error("Token not found");
          return;
        }

        const data = await fetchTransactionTimeline(transactionId, token);
        if (!data) {
          console.error("No data received");
          return;
        }

        const {
          transaction_attempts,
          is_gateway_page_loaded,
          is_payment_started,
          refund_requests,
        } = data;

        const timelineItems: TimelineEvent[] = [];

        const lastSuccessfulAttempt = transaction_attempts.find((attempt: TransactionAttempt) => attempt.status);

        refund_requests.forEach((refund: RefundRequest) => {

          const cardInfo = lastSuccessfulAttempt
            ? `${lastSuccessfulAttempt.card_type} •••• ${lastSuccessfulAttempt.card_number_last_4_digit}`
            : 'your card';

          // 4. Refund Rejected
          if (refund.status === 'rejected') {
            timelineItems.push({
              type: 'refund_rejected',
              text: `Refund for $${refund.refund_amount} was rejected`,
              subdescription: `Refund request was rejected due to ${refund.reject_reason || 'unknown reason'}`,
              timestamp: formatDateTime(refund.update_on),
            });
          }

          // 3. Refund Success
          if (refund.status === 'approved' && refund.is_refund) {
            timelineItems.push({
              type: 'refund_success',
              text: `$${refund.refund_amount} refunded to ${cardInfo}`,
              subdescription: refund.is_partially
                ? `Partial refund of $${refund.refund_amount} was successfully credited to ${cardInfo}`
                : `A full refund of $${refund.refund_amount} was successfully credited to ${cardInfo}`,
              timestamp: formatDateTime(refund.update_on),
            });
          }
        
          // 2. Refund Processing (always between initiated and success if is_refund = true)
          if (refund.status === 'approved' && refund.is_refund) {
            timelineItems.push({
              type: 'refund_processing',
              text: refund.is_partially
                ? `Partial refund of $${refund.refund_amount} is being processed`
                : `Full refund of $${refund.refund_amount} is being processed`,
              subdescription: `Refund process started for $${refund.refund_amount}`,
              timestamp: formatDateTime(refund.crate_on), // Same as crate_on or set intermediate time if available
            });
          }

          // 1. Refund Initiated
          if (refund.crate_on) {
            timelineItems.push({
              type: 'refund_initiated',
              text: `Refund for $${refund.refund_amount} requested`,
              subdescription: refund.is_partially
                ? `Partial refund request for $${refund.refund_amount} was submitted`
                : `A full refund request for $${refund.refund_amount} was submitted`,
              timestamp: formatDateTime(refund.crate_on),
            });
          }
          
        });

        transaction_attempts.forEach((attempt: TransactionAttempt) => {
          if (attempt.status === false) {
            timelineItems.push({
              type: 'payment_failed',
              text: `Failed Payment with ${attempt.card_type} •••• ${attempt.card_number_last_4_digit}`,
              subdescription: 'Tell the customer to try a different payment method. Retries may succeed.',
              timestamp: formatDateTime(attempt.paid_on),
            });
          } else {
            timelineItems.push({
              type: 'payment_success',
              text: `Payment using ${attempt.card_type} •••• ${attempt.card_number_last_4_digit} Succeeded`,
              timestamp: formatDateTime(attempt.paid_on),
            });
          }
        });

        if (is_payment_started) {
          timelineItems.push({
            type: 'gateway_loaded',
            text: 'Navigated to Card Interface',
            timestamp: formatDateTime(transaction_attempts[0]?.paid_on || new Date().toISOString()),
          });
        }

        if (is_gateway_page_loaded) {
          timelineItems.push({
            type: 'payment_started',
            text: 'Payment Started',
            timestamp: formatDateTime(transaction_attempts[0]?.paid_on || new Date().toISOString()),
          });
        }

        setEvents(timelineItems);
      } catch (error) {
        console.error('Error fetching transaction timeline:', error);
      }
    };

    if (transactionId) {
      fetchData();
    }
  }, [transactionId]);

const formatDateTime = (datetime: string | null | undefined) => {
  if (!datetime || typeof datetime !== 'string') return 'N/A';

  try {
    const date = new Date(datetime.replace(' ', 'T'));
    return date.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return 'Invalid date';
  }
};

  return (
    <div className="timeline">
      <h3 className="timeline-title">Timeline</h3>
      <ul className="timeline-list">
        {events.map((item, index) => (
          <TimelineItem
            key={index}
            type={item.type}
            text={item.text}
            timestamp={item.timestamp}
            subdescription={item.subdescription}
          />
        ))}
      </ul>
    </div>
  );
}

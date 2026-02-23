import './PaymentBreakdown.scss';
import { PaymentBreakdownProps } from '@/types/page.types';

export default function PaymentBreakdown({ transactionData }: PaymentBreakdownProps) {
  const hardcodedRate = 290.25;
  const usdAmount = parseFloat(transactionData?.gross_amount || '0');
  const lkrAmount = usdAmount * hardcodedRate;
  const netAmount = parseFloat(transactionData?.net_amount || '0');
  const commissionAmount = parseFloat(transactionData?.commission_amount || '0');

  return (
    <div className="payment-breakdown">
      <div className="payment-breakdown-header">
        <h3 className="payment-breakdown-title">Payment Breakdown</h3>
        {transactionData?.currency === 'USD' && transactionData?.is_lkr_settlement && (
          <p className="payment-note">
            Payment was received in USD, but the funds will be transferred to you in LKR.
          </p>
        )}
      </div>

      {transactionData?.currency === 'USD' ? (
        <div className="breakdown-row">
          <div className="label">
            Payment Amount (US$ 1.00 USD = LKR 290.25)
          </div>
          <div className="arrow">US$ {usdAmount.toFixed(2)} →</div>
          <div className="value">LKR {lkrAmount.toFixed(2)}</div>
        </div>
      ) : transactionData?.currency === 'LKR' ? (
        <div className="breakdown-row">
          <div className="label">Payment Amount</div>
          <div className="value full">LKR {usdAmount.toFixed(2)}</div>
        </div>
      ) : null}

      <div className="breakdown-row">
        <div className="label">
          OnePay Processing Fees (Standard charges {transactionData?.standard_package_rate}%
          {transactionData?.cross_border_package_rate
            ? ` + ${transactionData.cross_border_package_rate}% Cross border charges`
            : ''}
          )
        </div>
        <div className="value full">– {commissionAmount.toFixed(2)}</div>
      </div>

      {transactionData?.is_refund && (
        <div className="breakdown-row">
          <div className="label">Refunded Amount</div>
          <div className="value full">– {transactionData?.refund_amount}</div>
        </div>
      )}

      <div className="breakdown-row net">
        <div className="label">Net Amount</div>
        <div className="value full">
          {transactionData?.currency === 'USD' ? (
            `LKR ${(netAmount * hardcodedRate).toFixed(2)}`
          ) : transactionData?.currency === 'LKR' ? (
            `LKR ${netAmount.toFixed(2)}`
          ) : (
            `US$ ${netAmount.toFixed(2)}`
          )}
        </div>
      </div>

    </div>
  );
}

import './Insights.scss';
import { InsightsProps }from '@/types/page.types';

export default function Insights({ }: InsightsProps) {

  return (
<div className="insights">
  <h4 className="insights-title">Insights</h4>

  <div>
    <div className="label">Total Spent Amount</div>
    <div className="value">US$ 432.72 + LKR 125,550.00</div>
  </div>
  <div>
    <div className="label">Spent</div>
    <div className="value">US$ 1.86 + LKR 550.00</div>
  </div>
  <div>
    <div className="label">Customer Since</div>
    <div className="value">Oct 23, 2024</div>
  </div>
</div>
  );
}
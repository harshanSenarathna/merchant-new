import React from 'react';
import './AddOnsTab.scss';

export default function AddOnsTab() {
  // Example: adapt as needed to real add-ons data structure
  const addOns = [
    {
      name: "Meal Plan",
      desc: "A personalized meal plan designed to match your health goals, preferences, and lifestyle for optimal nutrition and results.",
      amount: "LKR 1,500.00"
    },
    {
      name: "Personal Coaching",
      desc: "One-on-one guidance and support from a dedicated coach to keep you motivated, accountable, and on track with your fitness journey.",
      amount: "LKR 1,500.00"
    }
  ];
  // Sum for total
  const total = addOns.reduce(
    (sum, addOn) => sum + Number(addOn.amount.replace(/[^\d.]/g, "")), 0
  );

  return (
    <div className="addons-tab">
      {addOns.map((addOn, idx) => (
        <div className="addon-row" key={idx}>
          <div>
            <div className="addon-title">{addOn.name}</div>
            <div className="addon-desc">{addOn.desc}</div>
          </div>
          <div className="addon-amount">{addOn.amount}</div>
        </div>
      ))}
      <div className='addons-last-row'>
        <div className="addons-total-row">
          <span className="addons-total-label">Add-ones total</span>
          <span className="addons-total-amount">
            LKR {total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

    </div>
  );
}

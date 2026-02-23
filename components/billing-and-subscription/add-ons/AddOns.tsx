import React, { useState } from "react";
import "./AddOns.scss";
import ManageAddOnsModal from "../manage-addons/ManageAddOnsModal";

const initialAddOns = [
  { name: "Premium domain", price: "LKR 1,500", enabled: true },
  { name: "Instant Refunds", price: "LKR 500", enabled: true },
  { name: "Advance Reporting", price: "LKR 500", enabled: true },
];

const AddOns = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addOns, setAddOns] = useState(initialAddOns);

  return (
    <div className="addons-container">
      <div className="addons-header">
        <span>Add - ons</span>
        <a href="#" className="manage-link" onClick={() => setIsModalOpen(true)}>
          Manage Add - ons
        </a>
      </div>
      <ul className="addons-list">
        {addOns.map((item, idx) => (
          <li className="addons-item" key={idx}>
            <span className="addons-label">{item.name}</span>
            <span className="addons-price">{item.price}</span>
            <label className="addons-switch">
              <input type="checkbox" checked={item.enabled} readOnly />
              <span className="slider"></span>
            </label>
          </li>
        ))}
      </ul>

      <ManageAddOnsModal
        isOpen={isModalOpen}
        initialAddOns={addOns}
        onClose={() => setIsModalOpen(false)}
        onSave={(updated) => setAddOns(updated)}
      />
    </div>
  );
};

export default AddOns;

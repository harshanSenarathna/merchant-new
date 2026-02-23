'use client';

import React, { useState } from 'react';
import './ManageAddOnsModal.scss';

interface AddOn {
  name: string;
  price: string;
  enabled: boolean;
}

interface ManageAddOnsModalProps {
  isOpen: boolean;
  initialAddOns: AddOn[];
  onClose: () => void;
  onSave: (updatedAddOns: AddOn[]) => void;
}

const ManageAddOnsModal: React.FC<ManageAddOnsModalProps> = ({
  isOpen,
  initialAddOns,
  onClose,
  onSave,
}) => {
  const [addons, setAddons] = useState(initialAddOns);

  if (!isOpen) return null;

  const toggleAddOn = (index: number) => {
    const updated = [...addons];
    updated[index].enabled = !updated[index].enabled;
    setAddons(updated);
  };

  const handleSave = () => {
    onSave(addons);
    onClose();
  };

  return (
    <div className="addons-modal-backdrop">
      <div className="addons-modal">
        <h3>Manage add-ons</h3>
        <ul className="addons-list">
          {addons.map((addon, idx) => (
            <li key={idx} className="addons-row">
              <span className='addon-name'>{addon.name}</span>
              <span className='addon-price'>{addon.price}</span>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={addon.enabled}
                  onChange={() => toggleAddOn(idx)}
                />
                <span className="slider round"></span>
              </label>
            </li>
          ))}
        </ul>
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="save-btn" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default ManageAddOnsModal;

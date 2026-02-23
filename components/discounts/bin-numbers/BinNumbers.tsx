'use client';

import { useState } from 'react';
import { BinNumbers } from '@/types/page.types';
import { FiEdit } from 'react-icons/fi';
import Modal from '../popup/modal/Modal';
import UpdateBinNumbers from '../popup/update-bin-numbers/UpdateBinNumbers';
import { updateBinNumbers } from '@/services/discount.service';
import Toast from '@/components/toast/Toast';
import './BinNumbers.scss';

export default function Details({ discountData }: BinNumbers) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bins, setBins] = useState<string[]>([]);
  const [currentBins, setCurrentBins] = useState<string[]>(discountData?.bins || []);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const openModal = () => {
    setBins(currentBins);
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    const cleanedBins = bins.map(b => b.trim()).filter(b => b !== '');
    const payload = { bins: cleanedBins };

    try {
      const token = localStorage.getItem('access_token');
      if (!token) throw new Error('No token');

      await updateBinNumbers(discountData.id, token, payload);

      setCurrentBins(cleanedBins); // update UI
      setIsModalOpen(false);
      setTimeout(() => {
        setToast({ type: 'success', message: 'BIN numbers updated successfully' });
      }, 0);
      setTimeout(() => setToast(null), 3000);
    } catch (err) {
      console.error("BIN update error:", err);
      setToast({ type: 'error', message: 'Failed to update BIN numbers' });
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <>
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <div className="details">
        <h4 className="details-title">
          Bin Numbers <FiEdit className="edit-icon" onClick={openModal} />
        </h4>

        <div className="detail-item">
          {currentBins.length ? (
            currentBins.map((bin: string, idx: number) => (
              <div className="value" key={idx}>{bin}</div>
            ))
          ) : (
            <div className="value">No BIN numbers available</div>
          )}
        </div>

        {isModalOpen && (
          <Modal
            title={`Update Bin Numbers`}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
            saveLabel=" Save"
          >
            <p className="bank_name">{discountData?.bank_name}</p>
            <label className="bin_label">Bin Numbers</label>
            <UpdateBinNumbers binNumbers={bins} onChange={setBins} />
          </Modal>
        )}
      </div>
    </>
  );
}

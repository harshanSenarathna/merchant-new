'use client';

import './DiscountDetails.scss';
import { DiscountDetailsProps } from '@/types/page.types';
import { FiEdit } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import EditModal from '../popup/modal/Modal';
import UpdateDiscountForm from '../popup/update-discount-details/UpdateDiscountDetails';
import StatusBadge from '@/components/transaction-history/status-badge/StatusBadge';
import { fetchApps, fetchBanks, updateDiscountDetails } from '@/services/discount.service';
import type { App, Bank } from '@/types/page.types';
import Toast from '@/components/toast/Toast';

export default function Details({ discountData }: DiscountDetailsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [apps, setApps] = useState<App[]>([]);
  const [banks, setBanks] = useState<Bank[]>([]);

  const [currentDiscountData, setCurrentDiscountData] = useState(discountData);

  const [form, setForm] = useState({
    paymentOption: discountData?.payment_method || '',
    cardType: discountData?.card_type || '',
    appName: discountData?.app_id || '',
    bankName: discountData?.bank_db_id || '',
    startDate: discountData?.start_date || '',
    endDate: discountData?.end_date || '',
    discount: discountData?.discount_percentage?.toString() || '',
  });

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) return;

    fetchApps(token).then((data) => setApps(data || []));
    fetchBanks(token).then((res) => setBanks(res?.data || []));
  }, []);

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

const handleSave = async () => {
  const token = localStorage.getItem('access_token');
  if (!token) return;

  const app_id = form.appName;
  const bank_id = form.bankName;

  const appObj = apps.find(app => app.id === app_id);
  const bankObj = banks.find(bank => bank.id === bank_id);

  const payload = {
    discount_name: currentDiscountData.discount_name,
    bank_id,
    app_id,
    payment_method: form.paymentOption.toUpperCase(),
    card_type: form.cardType.toUpperCase(),
    discount_percentage: Number(form.discount),
    start_date: new Date(form.startDate).toISOString(),
    end_date: new Date(form.endDate).toISOString(),
    max_bill_value: currentDiscountData.max_bill_value,
    min_bill_value: currentDiscountData.min_bill_value,
    max_discount_applicable: currentDiscountData.max_discount_applicable,
  };

  try {
    await updateDiscountDetails(currentDiscountData.id, token, payload);

    setCurrentDiscountData({
      ...currentDiscountData,
      bank_id,
      bank_name: bankObj?.display_name || '',
      app_id,
      app_name: appObj?.app_name || '',
      payment_method: form.paymentOption,
      card_type: form.cardType,
      discount_percentage: Number(form.discount),
      start_date: form.startDate,
      end_date: form.endDate,
    });

    setIsModalOpen(false);

    setTimeout(() => {
      setToast({ type: 'success', message: 'Discount details updated successfully' });
    }, 0);
    setTimeout(() => setToast(null), 3000);
  } catch (error) {
    console.error(error);
    setToast({ type: 'error', message: 'Failed to update discount details' });
    setTimeout(() => setToast(null), 3000);
  }
};


  function formatPaymentMethod(value: string): string {
    switch (value.toUpperCase()) {
      case 'VISA': return 'Visa';
      case 'MASTERCARD': return 'Mastercard';
      default: return value;
    }
  }

  const formatDisplayDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  function formatDateForInput(date: string) {
    if (!date) return '';
    return date.split('T')[0];
  }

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
          Discount Details <FiEdit className="edit-icon" onClick={() => setIsModalOpen(true)} />
        </h4>

        <div className="detail-item">
          <div className="label">Payment Option</div>
          <div className="value">{formatPaymentMethod(currentDiscountData.payment_method)}</div>
        </div>
        <div className="detail-item">
          <div className="label">Bank</div>
          <div className="value">
            {banks.find(b => b.id === currentDiscountData.bank_db_id)?.display_name || 'N/A'}
          </div>
        </div>
        <div className="detail-item">
          <div className="label">Status</div>
          <div className="value"><StatusBadge label={currentDiscountData.status || 'N/A'} /></div>
        </div>
        <div className="detail-item">
          <div className="label">Start Date</div>
          <div className="value">{formatDisplayDate(currentDiscountData.start_date)}</div>
        </div>
        <div className="detail-item">
          <div className="label">End Date</div>
          <div className="value">{formatDisplayDate(currentDiscountData.end_date)}</div>
        </div>
        <div className="detail-item">
          <div className="label">Created Date</div>
          <div className="value">{formatDisplayDate(currentDiscountData.created_at)}</div>
        </div>
        <div className="detail-item">
          <div className="label">Discount Percentage</div>
          <div className="value">{currentDiscountData.discount_percentage}%</div>
        </div>

        {isModalOpen && (
          <EditModal
            title="Update Discount"
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
            saveLabel="Update"
          >
            <UpdateDiscountForm
              form={{
                ...form,
                startDate: formatDateForInput(form.startDate),
                endDate: formatDateForInput(form.endDate),
              }}
              onChange={handleChange}
              apps={apps.map(app => ({ id: String(app.id), app_name: app.app_name }))}
              banks={banks.map(bank => ({ id: String(bank.id), display_name: bank.display_name }))}
            />
          </EditModal>
        )}
      </div>
    </>
  );
}

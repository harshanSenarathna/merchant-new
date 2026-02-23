'use client';

import React, { useCallback, useEffect, useState } from 'react';
import './Discounts.scss';
import { IoSearchSharp } from 'react-icons/io5';
import DropdownFilter from '@/components/transaction-history/dropdown/Dropdown';
import ColumnVisibilityToggle from '@/components/transaction-history/column-visibility/ColumnVisibility';
import { CiExport } from 'react-icons/ci';
import Table from '@/components/transaction-history/transaction-table/TransactionTable';
import Pagination from '@/components/transaction-history/pagination/Pagination';
import { useRouter } from 'next/navigation';
import { DiscountItem } from '@/types/page.types';
import EditModal from '@/components/discounts/popup/modal/Modal';
import CreateDiscountModal from '@/components/discounts/popup/create-discount/CreateDiscount';
import AddBinNumbersModal from '@/components/discounts/popup/add-bin-numbers/AddBinNumbers';
import { createDiscount, fetchApps, fetchDisounts } from '@/services/discount.service';
import Toast from '@/components/toast/Toast';
import { App } from '@/types/page.types';

const Discounts = () => {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [searchText, setSearchText] = useState('');
  const [app, setApp] = useState<string>('all');
  const [appOptions, setAppOptions] = useState([{ label: 'All', value: 'all' }]);
  const filters = [
    { label: 'All', type: undefined },
    { label: 'Live Discounts', type: 'LIVE' },
    { label: 'Expired Discounts', type: 'EXPIRED' },
  ];
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const [currency, setCurrency] = useState<string>('all');
  const currencyOptions = [
    { label: 'All', value: 'all' },
    { label: 'LKR', value: 'lkr' },
    { label: 'USD', value: 'usd' },
  ];

  const [discountData, setDiscountData] = useState<DiscountItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 10;

  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = sessionStorage.getItem('discountPage');
    return savedPage ? parseInt(savedPage, 10) : 1;
  });

  useEffect(() => {
    const savedPage = sessionStorage.getItem('discountPage');
    if (savedPage) {
      setCurrentPage(parseInt(savedPage, 10));
    }
  }, []);

  useEffect(() => {
    const fetchAppOptions = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        console.error("Access token not found");
        return;
      }

      try {
        const apps = await fetchApps(token);
        const mapped = apps
          .filter((app: App) => app.is_approved && app.is_active)
          .map((app: App) => ({
            label: app.app_name,
            value: app.app_id,
          }))
        setAppOptions([{ label: "All", value: "all" }, ...mapped]);
      } catch (error) {
        console.error("Fetch apps error:", error);
      }
    };

    fetchAppOptions();
  }, []);

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return '';
    return new Date(dateString).toISOString().split('T')[0];
  };

  const toggleStatus = (id: string) => {
    setDiscountData(prev =>
      prev.map(item =>
        item.discount_id === id
          ? {
              ...item,
              status: item.status === 'active' ? 'inactive' : 'active',
            }
          : item
      )
    );
  };

  const renderToggleButton = (id: string, status: string) => {
    const isActive = status === 'live';

    return (
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={isActive}
          onChange={() => toggleStatus(id)}
        />
        <span className="slider" />
        <span className="toggle-label">{isActive ? 'Active' : 'Inactive'}</span>
      </label>
    );
  };

  const fetchData = useCallback(async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      console.warn("Access token missing");
      return;
    }

    try {
      const is_live = activeFilter.label === "Live Discounts";
      const is_expired = activeFilter.label === "Expired Discounts";

      const response = await fetchDisounts(currentPage, itemsPerPage, token, {
        page: currentPage,
        pageSize: itemsPerPage,
        token,
        is_live,
        is_expired,
        search_text: searchText,
      });

      const discounts = response.data;
      const totalCount = response.count;

      if (!Array.isArray(discounts)) {
        console.error("Expected an array for discounts but got:", discounts);
        return;
      }

      const formattedData: DiscountItem[] = discounts.map((item) => {
        const typedItem = item as DiscountItem;

        return {
          ...typedItem,
          start_date: formatDate(typedItem.start_date),
          end_date: formatDate(typedItem.end_date),
          created_at: formatDate(typedItem.created_at),
          updated_at: formatDate(typedItem.updated_at),
          bins: typedItem.bins ?? [],
          status: typedItem.status ?? "inactive",
        };
      });

      setDiscountData(formattedData);
      setTotalCount(totalCount || 0);
    } catch (error) {
      console.error("Failed to fetch discounts:", error);
    }
  }, [currentPage, activeFilter, searchText]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);


  const [columns, setColumns] = useState([
    { label: 'Payment Option', key: 'payment_method', visible: true },
    { label: 'Bank', key: 'bank_name', visible: true },
    { label: 'Start Date', key: 'start_date', visible: true },
    { label: 'End Date', key: 'end_date', visible: true },
    { label: 'Created Date', key: 'created_at', visible: true },
    { label: 'Discount', key: 'discount_percentage', visible: true },
    { label: 'Status', key: 'status', visible: true },
  ]);

  const router = useRouter();

  const handleDiscountView = (row: DiscountItem) => {
    const id = row.id;
    if (!id) return;
    router.push(`/dashboard/discounts/${id}`);
  };

  const handleDiscountDelete = (row: DiscountItem) => {
    if (confirm('Are you sure you want to delete this discount?')) {
      setDiscountData(prev => prev.filter(item => item.discount_id !== row.discount_id));
      setTotalCount(prev => prev - 1);
    }
  };

  const discountActions = [
    { label: 'View', action: handleDiscountView },
    { label: 'Delete', action: handleDiscountDelete },
  ];

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isBinModalOpen, setIsBinModalOpen] = useState(false);
  const [binNumbers, setBinNumbers] = useState<string[]>([]);
  const [newForm, setNewForm] = useState({
    discountName: '',
    paymentOption: '',
    cardType: '',
    appName: '',
    bankName: '',
    startDate: '',
    endDate: '',
    discount: '',
    minBill: '',
    maxBill: '',
    maxDiscount: '',
  });

  const handleCreateChange = (field: string, value: string) => {
    setNewForm({ ...newForm, [field]: value });
  };

  const handleCreateSave = () => {
    setIsBinModalOpen(true);
  };

const handleBinSave = async () => {
  const token = localStorage.getItem("access_token");
  if (!token) {
    alert("You must be logged in.");
    // Close modals & clear form on failure
    setIsBinModalOpen(false);
    setIsCreateModalOpen(false);
    clearFormAndBins();
    return;
  }

  const newDiscountPayload = {
    discount_name: newForm.discountName,
    payment_method: newForm.paymentOption,
    card_type: newForm.cardType,
    app_id: newForm.appName,
    bank_id: newForm.bankName,
    start_date: newForm.startDate,
    end_date: newForm.endDate,
    discount_percentage: newForm.discount,
    min_bill_value: newForm.minBill,
    max_bill_value: newForm.maxBill,
    max_discount_applicable: newForm.maxDiscount,
    bins: binNumbers,
  };

  try {
    const response = await createDiscount(token, newDiscountPayload);
    console.log("Create Discount response:", response);

    if (response && response.status === 200) {
      setCurrentPage(1);
      clearFormAndBins();
      setIsBinModalOpen(false);
      setIsCreateModalOpen(false);
      fetchData(); 

      setTimeout(() => {
        setToast({ type: 'success', message: 'Discount created successfully' });
      }, 0);
    } else {
      setIsBinModalOpen(false);
      setIsCreateModalOpen(false);
      clearFormAndBins();

      setToast({ type: 'error', message: 'Failed to create discount' });
      setTimeout(() => setToast(null), 3000);
    }
  } catch (error) {
    setIsBinModalOpen(false);
    setIsCreateModalOpen(false);
    clearFormAndBins();

    setToast({ type: 'error', message: 'Failed to create discount' });
    setTimeout(() => setToast(null), 3000);
    console.error(error);
  }
};

// Helper function to clear form & bins
const clearFormAndBins = () => {
  setNewForm({
    discountName: '',
    paymentOption: '',
    cardType: '',
    appName: '',
    bankName: '',
    startDate: '',
    endDate: '',
    discount: '',
    minBill: '',
    maxBill: '',
    maxDiscount: '',
  });
  setBinNumbers([]);
};


const handleCreateCancel = () => {
  clearFormAndBins();
  setIsCreateModalOpen(false);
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
    <div className="discounts-page">
      <div className="discounts-header-row">
        <h2>Discounts</h2>
        <button className="create-discount-btn" onClick={() => setIsCreateModalOpen(true)}>
          Create Discount
        </button>
      </div>

      <div className="filters-container-row1">
        <div className="search-container">
          <IoSearchSharp className="search-icon" />
          <input
            type="text"
            placeholder="Search discount by date, bank"
            className="search-input"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <DropdownFilter value={app} onChange={setApp} options={appOptions} />
      </div>

      <div className="filters-container-row2">
        {filters.map(filter => (
          <button
            key={filter.label}
            className={`filter-button ${activeFilter.label === filter.label ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter(filter);
              setCurrentPage(1);
              sessionStorage.setItem('discountPage', '1');
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="filters-container-row3">
        <DropdownFilter value={currency} onChange={setCurrency} options={currencyOptions} />
        <button className="export-button">
          <CiExport /> Export
        </button>
        <ColumnVisibilityToggle columns={columns} onChange={setColumns} />
      </div>

      <Table
        headers={columns.filter(col => col.visible)}
        data={discountData}
        onView={handleDiscountView}
        actions={discountActions}
        renderCell={(key: string, row: DiscountItem): React.ReactNode => {
          if (key === 'status') {
            return renderToggleButton(row.discount_id ?? '', row.status ?? 'inactive');
          }
          if (key === 'discount_percentage') {
            return `${row.discount_percentage}%`;
          }
          if (key === 'payment_method') {
            return `${row.payment_method || '-'} / ${row.card_type || '-'}`;
          }
          return ((row as unknown) as Record<string, string | number | undefined>)[key];
        }}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(totalCount / itemsPerPage)}
        onPageChange={page => {
          setCurrentPage(page);
          sessionStorage.setItem('discountPage', page.toString());
        }}
      />

      {isCreateModalOpen && !isBinModalOpen && (
        <EditModal
          title="Create New Discount"
          onClose={handleCreateCancel}
          onSave={handleCreateSave}
          saveLabel="Next"
        >
          <CreateDiscountModal
            form={newForm}
            onChange={handleCreateChange}
            onClose={handleCreateCancel}
            onNext={handleCreateSave}
          />
        </EditModal>
      )}

      {isBinModalOpen && (
        <AddBinNumbersModal
          onClose={() => {
            clearFormAndBins();
            setIsBinModalOpen(false);
            setIsCreateModalOpen(false);
          }}
          binNumbers={binNumbers}
          onChange={setBinNumbers}
          onSave={handleBinSave}
        />
      )}
    </div>
    </>

  );
};

export default Discounts;

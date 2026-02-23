import { transactionHistoryApiCall } from "@/utils/api/transactionHistoryApi";
import fileDownload from "js-file-download";

export const exportTransactionHistory = async (payload: {
  token: string;
  isLive: boolean;
  isExport: boolean;
}) => {
  try {
    const { token, isExport, isLive } = payload;

    const url = "/api/reports/view/";

    const data = {
      is_live: isLive ? 1 : 0,
      is_export: isExport ? "true" : "false",
      transaction_status: "SUCCESS",
      ipg_transaction_currency: "ALL",
      payment_type: "ALL",
    };

    const response = await transactionHistoryApiCall(
      url,
      "POST",
      data,
      `Bearer ${token}`,
      false,
      false
    );

    const contentDisposition = response.headers['content-disposition'];
    const filenameMatch = contentDisposition?.match(/filename="?(.+)"?/);
    const filename = filenameMatch?.[1] || 'transaction_history.xlsx';

    fileDownload(response.data, filename);
  } catch (error) {
    console.error("Transaction history export error:", error);
    throw error;
  }
};

export const fetchTransactionHistory = async (currentPage: number, itemsPerPage: number, isLive: boolean, token: string, payload: {
  page: number;
  pageSize: number;
  isLive: boolean;
  token: string;
}) => {
  try {
    const { page, pageSize, isLive, token } = payload;

    const url = `/api/reports/view/?page=${page}&page_size=${pageSize}`;

    const data = {
      is_live: isLive ? 1 : 0,
      is_export: false,
      transaction_status: "SUCCESS",
      ipg_transaction_currency: "ALL",
      payment_type: "ALL",
    };

    const response = await transactionHistoryApiCall(
      url,
      "POST",
      data,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error("Transaction history fetch error:", error);
    throw error;
  }
};


export const fetchTransactionDetails = async (
  transactionId: string,
  token: string
) => {
  try {
    const url = `/api/reports/${transactionId}/details/`;

    const response = await transactionHistoryApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response.data;
  } catch (error) {
    console.error("Transaction details fetch error:", error);
    throw error;
  }
};


export const fetchTransactionTimeline = async (
  transactionId: string,
  token: string
) => {
  try {
    const url = `/api/reports/${transactionId}/timeline/`;

    const response = await transactionHistoryApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response.data;
  } catch (error) {
    console.error("Transaction timeline fetch error:", error);
    throw error;
  }
};
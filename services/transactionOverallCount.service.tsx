import { transactionOverallCountApiCall } from "@/utils/api/transactionOverallCountApi";

export const fetchTransactionCounts = async (
  token: string,
  isLive: boolean
) => {
  try {
    const url = "/api/ipg/transaction-count/";

    const data = {
      is_live: isLive ? 1 : 0,
    };

    const response = await transactionOverallCountApiCall(
      url,
      "GET",
      data,
      `Bearer ${token}`,
      false,
      true
    );

    return response;
  } catch (error) {
    console.error("Error fetching transaction counts:", error);
    throw error;
  }
};

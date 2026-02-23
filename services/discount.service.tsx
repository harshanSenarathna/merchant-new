import {discountApiCall} from "@/utils/api/discountApi";

export const fetchApps = async (token: string) => {
  try {
    const url = `/v3/discount/merchant/apps/`;

    const response = await discountApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response.data;
  } catch (error) {
    console.error("Apps fetch error:", error);
    throw error;
  }
};

export const fetchDisounts = async (currentPage: number, itemsPerPage: number, token: string, payload: {
  page: number;
  pageSize: number;
  token: string;
  is_live?:boolean;
  is_expired?:boolean;
  search_text?:string;
}) => {
  try {
    const { page, pageSize, token, is_live, is_expired, search_text} = payload;

    let url = `/v3/discount/merchant/discount/?page=${page}&page_size=${pageSize}`;

    if (is_live) {
      url += `&is_live=${is_live}`;
    }

    if (is_expired) {
      url += `&is_expired=${is_expired}`;
    }

    if (search_text) {
      url += `&search_text=${search_text}`;
    }

    const response = await discountApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );
    return response;
  } catch (error) {
    console.error("Discounts fetch error:", error);
    throw error;
  }
};

export const fetchDiscountDetails = async (discountId: string, token: string) => {
  try {
    const url = `/v3/discount/merchant/discount/${discountId}/`;

    const response = await discountApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error(`Failed to fetch details for discount ${discountId}:`, error);
    throw error;
  }
};

export const fetchBanks = async (token: string) => {
  try {
    const url = `/v3/discount/merchant/banks/`;

    const response = await discountApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error(`Failed to fetch banks:`, error);
    throw error;
  }
};

export const updateDiscountDetails = async (discountId: string, token: string, data: any) => {
  try {
    const url = `/v3/discount/merchant/discount/${discountId}/`;

    const response = await discountApiCall(
      url,
      "PUT",
      data,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error(`Failed to update details for discount ${discountId}:`, error);
    throw error;
  }
};

export const updateBinNumbers = async (discountId: string, token: string, data: any) => {
  try {
    const url = `/v3/discount/merchant/discount/${discountId}/`;

    const response = await discountApiCall(
      url,
      "PUT",
      data,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error(`Failed to update bin numbers for discount ${discountId}:`, error);
    throw error;
  }
};

export const createDiscount = async (token: string, data: any) => {
  try {
    const url = `/v3/discount/merchant/discount/`;

    const response = await discountApiCall(
      url,
      "POST",
      data,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error(`Failed to create a discount :`, error);
    throw error;
  }
};
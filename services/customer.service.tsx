import { customerApiCall } from "@/utils/api/customerApi";

export const fetchCustomers = async (
  currentPage: number,
  itemsPerPage: number,
  token: string,
  payload: {
    page: number;
    pageSize: number;
    token: string;
    type?: string;
    search_text?:string,
    currency?:string,

    
  }
) => {
  try {
    const { page, pageSize, token, type, search_text, currency} = payload;

    let url = `/v3/customer/?page=${page}&limit=${pageSize}`;
    if (type) {
      url += `&type=${type}`;
    }

    if (search_text) {
      url += `&search_text=${search_text}`;
    }

    if (currency) {
      url += `&currency=${currency}`;
    }

    const response = await customerApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response;
  } catch (error) {
    console.error("Customer fetch error:", error);
    throw error;
  }
};


export const fetchCustomerDetails = async (customerId: string, token: string) => {
  try {
    const url = `/v3/customer/${customerId}/`;

    const response = await customerApiCall(
      url,
      "GET",
      null,
      `Bearer ${token}`,
      false,
      false
    );

    return response.data;
  } catch (error) {
    console.error("Customer details fetch error:", error);
    throw error;
  }
};


import { createApiInstance } from "./apiInstance";
import { apiCall } from "./apiCall";
import { Method } from "axios";

const transactionApi = createApiInstance(
  "https://onepay-merchant-uat.onepayapi.lk/"
);

export const transactionOverallCountApiCall = (
  url: string,
  method: Method = 'GET',
  data: any = null,
  header: string | null = null,
  encrypt: boolean = false,
  decrypt: boolean = false
): Promise<any> => {
  return apiCall(transactionApi, url, method, data, header, encrypt, decrypt);
};

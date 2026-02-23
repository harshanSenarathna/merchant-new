import { createApiInstance } from "./apiInstance";
import { apiCall } from "./apiCall";
import { Method } from "axios";

const discountApi = createApiInstance(
  "https://onepay-merchant-v3-uat-djasg3haakbzh2ag.centralindia-01.azurewebsites.net"
);

export const discountApiCall = (
  url: string,
  method: Method = 'GET',
  data: any = null,
  header: string | null = null,
  encrypt: boolean = false,
  decrypt: boolean = false
): Promise<any> => {
  return apiCall(discountApi, url, method, data, header, encrypt, decrypt);
};

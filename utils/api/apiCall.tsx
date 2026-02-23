import { AxiosInstance, Method, AxiosRequestConfig, AxiosResponse } from "axios";
import { EncriptionService } from "../encryption.util";

export const apiCall = async (
  instance: AxiosInstance,
  url: string,
  method: Method = 'GET',
  data: any = null,
  header: string | null = null,
  encrypt: boolean = false,
  decrypt: boolean = true
): Promise<any> => {
  const { responseDecrypt, requestEncrypt } = EncriptionService();

  const isExport = data?.is_export === "true";

  if (data && encrypt) {
    data = requestEncrypt(data);
  }

  const headers: AxiosRequestConfig['headers'] = {
    'Content-Type': 'application/json',
    ...(header && { Authorization: header }),
  };

  try {
    const config: AxiosRequestConfig = {
      url,
      method,
      data,
      headers,
      responseType: isExport ? 'blob' : 'json',
    };

    const response: AxiosResponse<any> = await instance.request(config);

    return isExport ? response : (decrypt ? responseDecrypt(response.data) : response.data);
  } catch (error) {
    console.error("API call error: ", error);
    throw error;
  }
};

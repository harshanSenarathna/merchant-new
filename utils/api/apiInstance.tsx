import axios, { AxiosInstance } from "axios";

export const createApiInstance = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL: baseURL || process.env.DEFAULT_BASE_URL || "",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Attach access token before each request
  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers = config.headers || {};
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  });

  // Handle 401 Unauthorized globally
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/auth/login"; // redirect to login
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

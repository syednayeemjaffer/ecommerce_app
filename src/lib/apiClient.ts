import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../features/auth/store";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_BASE_URL || "http://localhost:3000",
  timeout: 15000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

let refreshInFlight: Promise<string> | null = null;

export const refreshAccessTokenOnce = (): Promise<string> => {
  if (!refreshInFlight) {
    refreshInFlight = apiClient
      .post<{ accessToken: string }>("/api/auth/refresh")
      .then(({ data }) => {
        useAuthStore.getState().setAccessToken(data.accessToken);
        return data.accessToken;
      })
      .catch((error: unknown) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          useAuthStore.getState().clearAuth();
        }
        throw error;
      })
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
};

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

apiClient.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;
  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const request = error.config as RetryConfig | undefined;
    if (!request) return Promise.reject(error);

    const url = request.url ?? "";
    const skipRefresh = [
      "/api/auth/request-registration-otp",
      "/api/auth/register",
      "/api/auth/login",
      "/api/auth/refresh",
      "/api/auth/logout",
    ].some((path) => url.includes(path));

    if (skipRefresh || request._retry) {
      if (url.includes("/api/auth/refresh")) useAuthStore.getState().clearAuth();
      return Promise.reject(error);
    }

    request._retry = true;
    try {
      const accessToken = await refreshAccessTokenOnce();
      request.headers.set("Authorization", `Bearer ${accessToken}`);
      return apiClient(request);
    } catch {
      return Promise.reject(error);
    }
  },
);

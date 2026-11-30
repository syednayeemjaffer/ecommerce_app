import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/features/auth/store";
import { env } from "@/lib/env";

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  withCredentials: true, // sends the refresh-token cookie
  headers: { "Content-Type": "application/json" },
});

const REFRESH_URL = "/api/auth/refresh";

// A 401 from these endpoints is a real error, not an expired token.
const NO_REFRESH_URLS = [
  "/api/auth/request-registration-otp",
  "/api/auth/register",
  "/api/auth/login",
  REFRESH_URL,
  "/api/auth/logout",
];

// If several requests need a new token at once, they all share one refresh call.
let refreshInFlight: Promise<string> | null = null;

export const refreshAccessToken = (): Promise<string> => {
  refreshInFlight ??= http
    .post<{ accessToken: string }>(REFRESH_URL)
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

  return refreshInFlight;
};

// Attach the access token to every request.
http.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);
  return config;
});

// On 401: refresh the token once, then retry the original request.
type RetryableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

http.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401) throw error;

    const request = error.config as RetryableConfig | undefined;
    const url = request?.url ?? "";
    const canRetry = request && !request._retried && !NO_REFRESH_URLS.some((p) => url.includes(p));
    if (!canRetry) throw error;

    request._retried = true;
    const accessToken = await refreshAccessToken();
    request.headers.set("Authorization", `Bearer ${accessToken}`);
    return http(request);
  },
);

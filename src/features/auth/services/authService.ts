import axios from "axios";
import { apiClient } from "../../../lib/apiClient";
import type { AuthUser, RegisterInput } from "../types";

type ApiResult = { success: boolean; message?: string };
type LoginResult = ApiResult & { accessToken: string; user: AuthUser };
type CurrentUserResult = ApiResult & { user: AuthUser };

export const authService = {
  requestRegistrationOtp: async (email: string) => {
    const { data } = await apiClient.post<ApiResult>(
      "/api/auth/request-registration-otp",
      { email },
    );
    return data;
  },
  register: async (input: RegisterInput) => {
    const { data } = await apiClient.post<ApiResult>("/api/auth/register", input);
    return data;
  },
  login: async (email: string, password: string) => {
    const { data } = await apiClient.post<LoginResult>("/api/auth/login", {
      email,
      password,
    });
    return data;
  },
  getCurrentUser: async (accessToken: string) => {
    const { data } = await apiClient.get<CurrentUserResult>("/api/auth/me", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return data;
  },
  logout: async () => {
    const { data } = await apiClient.post<ApiResult>("/api/auth/logout");
    return data;
  },
};

export const getAuthErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || error.message;
  }
  return error instanceof Error ? error.message : "Something went wrong";
};

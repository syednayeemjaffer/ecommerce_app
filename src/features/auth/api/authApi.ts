import { http } from "@/lib/http";
import type { ApiResult, CurrentUserResult, LoginResult, RegisterInput } from "@/features/auth/types";

export const authApi = {
  requestRegistrationOtp: async (email: string) =>
    (await http.post<ApiResult>("/api/auth/request-registration-otp", { email })).data,

  register: async (input: RegisterInput) =>
    (await http.post<ApiResult>("/api/auth/register", input)).data,

  login: async (email: string, password: string) =>
    (await http.post<LoginResult>("/api/auth/login", { email, password })).data,

  // The access token is added by the request interceptor in lib/http.ts.
  getCurrentUser: async () =>
    (await http.get<CurrentUserResult>("/api/auth/me")).data,

  logout: async () =>
    (await http.post<ApiResult>("/api/auth/logout")).data,
};

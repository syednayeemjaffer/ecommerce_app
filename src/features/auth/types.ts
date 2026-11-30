export type AuthUser = {
  id: string;
  name: string;
  address: string;
  email: string;
  role: string;
};

export type RegisterInput = {
  name: string;
  address?: string;
  email: string;
  password: string;
  otp: string;
};

export type ApiResult = { success: boolean; message?: string };
export type LoginResult = ApiResult & { accessToken: string; user: AuthUser };
export type CurrentUserResult = ApiResult & { user: AuthUser };

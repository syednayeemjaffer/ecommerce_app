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

export type AuthStatus = {
  kind: "success" | "error";
  message: string;
};

import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  address: z.string().max(250, "Address must be 250 characters or fewer"),
  email: z.email("Enter a valid email address"),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .refine((value) => new TextEncoder().encode(value).length <= 72, "Password must be no more than 72 bytes"),
  otp: z.string().regex(/^\d{6}$/, "Enter the six-digit code"),
});
export type RegisterValues = z.infer<typeof registerSchema>;

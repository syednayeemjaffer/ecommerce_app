import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
};

const variants = {
  primary: "bg-gray-900 text-white hover:bg-gray-800 px-4 py-2.5",
  secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 px-3 py-2 text-sm",
};

export const Button = ({
  variant = "primary",
  fullWidth,
  loading,
  loadingText,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) => (
  <button
    disabled={disabled || loading}
    className={`rounded-lg font-medium disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    {...props}
  >
    {loading && loadingText ? loadingText : children}
  </button>
);

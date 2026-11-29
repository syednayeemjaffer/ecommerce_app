import type { AuthStatus } from "../types";

type StatusMessageProps = { status: AuthStatus | null };

export const StatusMessage = ({ status }: StatusMessageProps) => {
  if (!status) return null;

  return (
    <p
      role="status"
      className={status.kind === "success" ? "text-sm text-green-700" : "text-sm text-red-600"}
    >
      {status.message}
    </p>
  );
};

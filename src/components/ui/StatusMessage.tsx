export type Status = { kind: "success" | "error"; message: string };

export const StatusMessage = ({ status }: { status: Status | null }) => {
  if (!status) return null;

  const color = status.kind === "success" ? "text-green-700" : "text-red-600";
  return (
    <p role="status" className={`text-sm ${color}`}>
      {status.message}
    </p>
  );
};

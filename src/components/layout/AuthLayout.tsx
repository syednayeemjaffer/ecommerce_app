import type { ReactNode } from "react";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  footer: ReactNode;
  children: ReactNode;
};

export const AuthLayout = ({ title, subtitle, footer, children }: AuthLayoutProps) => (
  <main className="min-h-screen bg-gray-100 px-4 py-10">
    <div className="mx-auto max-w-md">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-gray-600">{subtitle}</p>
      </header>
      {children}
      <p className="mt-5 text-center text-sm text-gray-600">{footer}</p>
    </div>
  </main>
);
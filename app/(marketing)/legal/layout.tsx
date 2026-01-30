import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal"
};

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-4xl px-6 py-12">{children}</div>;
}


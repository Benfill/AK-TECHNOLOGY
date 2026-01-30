"use client";

import { useFormStatus } from "react-dom";
import Spinner from "@/components/ui/Spinner";

export default function SubmitButton({
  children,
  pendingText,
  className
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={[
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70",
        className ?? ""
      ].join(" ")}
    >
      {pending ? <Spinner className="text-white" /> : null}
      {pending ? (pendingText ?? children) : children}
    </button>
  );
}


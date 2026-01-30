"use client";

import { useState } from "react";

export default function ConfirmActionForm({
  action,
  children,
  confirmText = "Are you sure?"
}: {
  action: (formData: FormData) => void | Promise<void>;
  children: React.ReactNode | ((args: { busy: boolean }) => React.ReactNode);
  confirmText?: string;
}) {
  const [busy, setBusy] = useState(false);

  return (
    <form
      action={async (formData) => {
        if (busy) return;
        if (!window.confirm(confirmText)) return;
        setBusy(true);
        try {
          await action(formData);
        } finally {
          setBusy(false);
        }
      }}
    >
      {typeof children === "function" ? children({ busy }) : children}
    </form>
  );
}

"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function StoreDialog({ title, onDismiss, children }: {
  title: string;
  onDismiss: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-initial-focus]")?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="store-dialog"
      aria-label={title}
      onCancel={(event) => { event.preventDefault(); onDismiss(); }}
    >
      {children}
    </dialog>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type CardModalProps = {
  open: boolean;
  mode: "add" | "edit";
  initialTitle?: string;
  initialDescription?: string;
  onClose: () => void;
  onSubmit: (title: string, description: string) => void;
};

export const CardModal = ({
  open,
  mode,
  initialTitle = "",
  initialDescription = "",
  onClose,
  onSubmit,
}: CardModalProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTitle(initialTitle);
      setDescription(initialDescription);
      requestAnimationFrame(() => titleRef.current?.focus());
    }
  }, [open, initialTitle, initialDescription]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit(trimmed, description.trim());
  };

  const heading = mode === "add" ? "Create card" : "Update card";
  const submitLabel = mode === "add" ? "Create" : "Update";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={heading}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      <div
        className="absolute inset-0 bg-[rgba(15,23,41,0.45)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md rounded-3xl border border-[var(--stroke)] bg-[var(--surface-strong)] p-6 shadow-[var(--shadow-lift)]"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[var(--navy-dark)]">
            {heading}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-2 py-1 text-xs font-semibold text-[var(--gray-text)] transition hover:text-[var(--navy-dark)]"
            aria-label="Close"
          >
            Close
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gray-text)]">
              Title
            </span>
            <input
              ref={titleRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Card title"
              className="mt-2 w-full rounded-xl border border-[var(--stroke)] bg-white px-3 py-2 text-sm font-medium text-[var(--navy-dark)] outline-none transition focus:border-[var(--accent-orange)]"
              required
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gray-text)]">
              Description
            </span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this work?"
              rows={4}
              className="mt-2 w-full resize-none rounded-xl border border-[var(--stroke)] bg-white px-3 py-2 text-sm text-[var(--navy-dark)] outline-none transition focus:border-[var(--accent-orange)]"
            />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--stroke)] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--gray-text)] transition hover:text-[var(--navy-dark)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-[var(--accent-orange)] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:brightness-110"
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
};

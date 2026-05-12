"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import type { Card } from "@/lib/kanban";

type KanbanCardProps = {
  card: Card;
  tint: string;
  onEdit: (cardId: string) => void;
  onDelete: (cardId: string) => void;
};

export const KanbanCard = ({ card, tint, onEdit, onDelete }: KanbanCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={clsx(
        "relative overflow-hidden rounded-xl bg-white shadow-[var(--shadow-card)] transition-shadow duration-150",
        !isDragging && "hover:shadow-[var(--shadow-lift)]",
        isDragging && "opacity-60"
      )}
      data-testid={`card-${card.id}`}
    >
      <span
        className="absolute inset-y-2 left-0 w-[3px] rounded-r"
        style={{ background: tint }}
        aria-hidden="true"
      />
      <div
        className="cursor-grab pb-2 pl-4 pr-3 pt-3 active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <h4 className="text-sm font-semibold leading-snug text-[var(--navy-dark)]">
          {card.title}
        </h4>
        <p className="mt-1.5 text-[13px] leading-5 text-[var(--gray-text)]">
          {card.description}
        </p>
      </div>
      <div className="flex items-center justify-end gap-1 border-t border-[var(--stroke)] px-2 py-1.5">
        <button
          type="button"
          onClick={() => onEdit(card.id)}
          className="rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--gray-text)] transition hover:text-[var(--navy-dark)]"
          aria-label={`Edit ${card.title}`}
        >
          Edit
        </button>
        <span className="text-[var(--stroke)]" aria-hidden="true">
          |
        </span>
        <button
          type="button"
          onClick={() => onDelete(card.id)}
          className="rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--gray-text)] transition hover:text-[var(--accent-orange)]"
          aria-label={`Delete ${card.title}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

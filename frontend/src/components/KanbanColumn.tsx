"use client";

import clsx from "clsx";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Card, Column } from "@/lib/kanban";
import { KanbanCard } from "@/components/KanbanCard";

type KanbanColumnProps = {
  column: Column;
  cards: Card[];
  onRename: (columnId: string, title: string) => void;
  onAddRequest: (columnId: string) => void;
  onEditCard: (cardId: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export const KanbanColumn = ({
  column,
  cards,
  onRename,
  onAddRequest,
  onEditCard,
  onDeleteCard,
}: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <section
      ref={setNodeRef}
      className={clsx(
        "flex min-h-[520px] flex-col overflow-hidden rounded-2xl border border-[var(--stroke)] bg-[var(--surface-strong)] transition",
        isOver && "ring-2 ring-[var(--accent-orange)] ring-offset-2 ring-offset-[var(--bg-lavender)]"
      )}
      data-testid={`column-${column.id}`}
    >
      <header
        className="border-b-2 px-4 pb-3 pt-4"
        style={{ borderColor: column.tint }}
      >
        <div className="flex items-center justify-between gap-2">
          <input
            value={column.title}
            onChange={(e) => onRename(column.id, e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-base font-semibold text-[var(--navy-dark)] outline-none"
            aria-label="Column title"
          />
          <button
            type="button"
            onClick={() => onAddRequest(column.id)}
            className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-[var(--accent-orange)] transition hover:bg-[var(--surface)]"
            aria-label={`Add card to ${column.title}`}
          >
            + New
          </button>
        </div>
        <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--gray-text)]">
          {cards.length} {cards.length === 1 ? "card" : "cards"}
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-2.5 p-3">
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              tint={column.tint}
              onEdit={onEditCard}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>
        {cards.length === 0 && (
          <p className="mt-2 text-center text-xs text-[var(--gray-text)]">
            Nothing parked here.
          </p>
        )}
      </div>
    </section>
  );
};

"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { KanbanColumn } from "@/components/KanbanColumn";
import { KanbanCardPreview } from "@/components/KanbanCardPreview";
import { CardModal } from "@/components/CardModal";
import {
  createId,
  initialData,
  moveCard,
  type BoardData,
} from "@/lib/kanban";

type ModalState =
  | { kind: "closed" }
  | { kind: "add"; columnId: string }
  | { kind: "edit"; cardId: string };

export const KanbanBoard = () => {
  const [board, setBoard] = useState<BoardData>(() => initialData);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({ kind: "closed" });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const cardsById = useMemo(() => board.cards, [board.cards]);
  const totalCards = Object.keys(board.cards).length;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveCardId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCardId(null);
    if (!over || active.id === over.id) return;
    setBoard((prev) => ({
      ...prev,
      columns: moveCard(prev.columns, active.id as string, over.id as string),
    }));
  };

  const handleRenameColumn = (columnId: string, title: string) => {
    setBoard((prev) => ({
      ...prev,
      columns: prev.columns.map((c) =>
        c.id === columnId ? { ...c, title } : c
      ),
    }));
  };

  const handleAddCard = (
    columnId: string,
    title: string,
    description: string
  ) => {
    const id = createId("card");
    setBoard((prev) => ({
      ...prev,
      cards: {
        ...prev.cards,
        [id]: { id, title, description },
      },
      columns: prev.columns.map((c) =>
        c.id === columnId ? { ...c, cardIds: [...c.cardIds, id] } : c
      ),
    }));
  };

  const handleEditCard = (
    cardId: string,
    title: string,
    description: string
  ) => {
    setBoard((prev) => ({
      ...prev,
      cards: {
        ...prev.cards,
        [cardId]: { ...prev.cards[cardId], title, description },
      },
    }));
  };

  const handleDeleteCard = (cardId: string) => {
    setBoard((prev) => {
      const nextCards = { ...prev.cards };
      delete nextCards[cardId];
      return {
        ...prev,
        cards: nextCards,
        columns: prev.columns.map((c) => ({
          ...c,
          cardIds: c.cardIds.filter((id) => id !== cardId),
        })),
      };
    });
  };

  const activeCard = activeCardId ? cardsById[activeCardId] : null;
  const activeColumn = activeCardId
    ? board.columns.find((c) => c.cardIds.includes(activeCardId)) ?? null
    : null;
  const editingCard =
    modal.kind === "edit" ? board.cards[modal.cardId] ?? null : null;

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-30 border-b border-[var(--stroke)] bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--accent-orange)] text-[11px] font-bold text-white"
              aria-hidden="true"
            >
              FB
            </span>
            <span className="text-base font-semibold tracking-tight text-[var(--navy-dark)]">
              FlowBoard
            </span>
            <span className="hidden text-xs text-[var(--gray-text)] sm:inline">
              · Roadmap
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--gray-text)]">
            <span>
              <span className="font-semibold text-[var(--navy-dark)]">
                {totalCards}
              </span>{" "}
              cards
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-semibold text-[var(--navy-dark)]">
                {board.columns.length}
              </span>{" "}
              lanes
            </span>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[1500px] px-6 py-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <section className="grid gap-5 lg:grid-cols-5">
            {board.columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                cards={column.cardIds.map((id) => board.cards[id])}
                onRename={handleRenameColumn}
                onAddRequest={(columnId) =>
                  setModal({ kind: "add", columnId })
                }
                onEditCard={(cardId) =>
                  setModal({ kind: "edit", cardId })
                }
                onDeleteCard={handleDeleteCard}
              />
            ))}
          </section>
          <DragOverlay>
            {activeCard ? (
              <div className="w-[260px]">
                <KanbanCardPreview
                  card={activeCard}
                  tint={activeColumn?.tint ?? "var(--accent-orange)"}
                />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      <CardModal
        open={modal.kind === "add"}
        mode="add"
        onClose={() => setModal({ kind: "closed" })}
        onSubmit={(title, description) => {
          if (modal.kind !== "add") return;
          handleAddCard(modal.columnId, title, description);
          setModal({ kind: "closed" });
        }}
      />

      <CardModal
        open={modal.kind === "edit" && !!editingCard}
        mode="edit"
        initialTitle={editingCard?.title ?? ""}
        initialDescription={editingCard?.description ?? ""}
        onClose={() => setModal({ kind: "closed" })}
        onSubmit={(title, description) => {
          if (modal.kind !== "edit") return;
          handleEditCard(modal.cardId, title, description);
          setModal({ kind: "closed" });
        }}
      />
    </div>
  );
};

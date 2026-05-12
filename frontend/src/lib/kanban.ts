export type Card = {
  id: string;
  title: string;
  description: string;
};

export type Column = {
  id: string;
  title: string;
  tint: string;
  cardIds: string[];
};

export type BoardData = {
  columns: Column[];
  cards: Record<string, Card>;
};

export const initialData: BoardData = {
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      tint: "var(--gray-text)",
      cardIds: ["card-1", "card-2", "card-3"],
    },
    {
      id: "col-discovery",
      title: "Discovery",
      tint: "var(--accent-yellow)",
      cardIds: ["card-4"],
    },
    {
      id: "col-progress",
      title: "In Progress",
      tint: "var(--accent-orange)",
      cardIds: ["card-5", "card-6"],
    },
    {
      id: "col-review",
      title: "Review",
      tint: "var(--navy-dark)",
      cardIds: ["card-7", "card-8"],
    },
    {
      id: "col-done",
      title: "Done",
      tint: "var(--gray-text)",
      cardIds: ["card-9", "card-10"],
    },
  ],
  cards: {
    "card-1": {
      id: "card-1",
      title: "Define Q3 north star",
      description:
        "Draft a one-line goal the whole team can rally around for the quarter.",
    },
    "card-2": {
      id: "card-2",
      title: "Audit support tickets",
      description:
        "Tag last 90 days of tickets and surface the top three pain themes.",
    },
    "card-3": {
      id: "card-3",
      title: "Plan onboarding refresh",
      description:
        "List the steps new users hit friction on and propose three quick wins.",
    },
    "card-4": {
      id: "card-4",
      title: "Interview five power users",
      description:
        "Talk to long-tenured users about what they wish FlowBoard did next.",
    },
    "card-5": {
      id: "card-5",
      title: "Ship column rename UX",
      description:
        "Inline editable column titles with save-on-blur and keyboard support.",
    },
    "card-6": {
      id: "card-6",
      title: "Polish drag-and-drop",
      description:
        "Tighten the drop animation and make the drag overlay feel weightier.",
    },
    "card-7": {
      id: "card-7",
      title: "Review weekly metrics email",
      description:
        "Pair on copy, layout, and which metrics deserve to be hero-sized.",
    },
    "card-8": {
      id: "card-8",
      title: "Vet the new card modal",
      description:
        "Confirm focus trap, Esc-to-close, and that long descriptions wrap nicely.",
    },
    "card-9": {
      id: "card-9",
      title: "Pick the color palette",
      description:
        "Locked in: orange, yellow, navy, lavender, gray. Documented in AGENTS.md.",
    },
    "card-10": {
      id: "card-10",
      title: "Name the product",
      description:
        "FlowBoard wins. Short, says what it does, no trademark conflict found.",
    },
  },
};

const isColumnId = (columns: Column[], id: string) =>
  columns.some((column) => column.id === id);

const findColumnId = (columns: Column[], id: string) => {
  if (isColumnId(columns, id)) {
    return id;
  }
  return columns.find((column) => column.cardIds.includes(id))?.id;
};

export const moveCard = (
  columns: Column[],
  activeId: string,
  overId: string
): Column[] => {
  const activeColumnId = findColumnId(columns, activeId);
  const overColumnId = findColumnId(columns, overId);

  if (!activeColumnId || !overColumnId) {
    return columns;
  }

  const activeColumn = columns.find((c) => c.id === activeColumnId);
  const overColumn = columns.find((c) => c.id === overColumnId);

  if (!activeColumn || !overColumn) {
    return columns;
  }

  const droppedOnColumn = isColumnId(columns, overId);

  if (activeColumnId === overColumnId) {
    if (droppedOnColumn) {
      const nextIds = activeColumn.cardIds.filter((id) => id !== activeId);
      nextIds.push(activeId);
      return columns.map((c) =>
        c.id === activeColumnId ? { ...c, cardIds: nextIds } : c
      );
    }

    const fromIndex = activeColumn.cardIds.indexOf(activeId);
    const toIndex = activeColumn.cardIds.indexOf(overId);
    if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
      return columns;
    }
    const nextIds = [...activeColumn.cardIds];
    nextIds.splice(fromIndex, 1);
    nextIds.splice(toIndex, 0, activeId);
    return columns.map((c) =>
      c.id === activeColumnId ? { ...c, cardIds: nextIds } : c
    );
  }

  const fromIndex = activeColumn.cardIds.indexOf(activeId);
  if (fromIndex === -1) {
    return columns;
  }

  const nextActiveIds = [...activeColumn.cardIds];
  nextActiveIds.splice(fromIndex, 1);

  const nextOverIds = [...overColumn.cardIds];
  if (droppedOnColumn) {
    nextOverIds.push(activeId);
  } else {
    const overIndex = overColumn.cardIds.indexOf(overId);
    const insertAt = overIndex === -1 ? nextOverIds.length : overIndex;
    nextOverIds.splice(insertAt, 0, activeId);
  }

  return columns.map((c) => {
    if (c.id === activeColumnId) return { ...c, cardIds: nextActiveIds };
    if (c.id === overColumnId) return { ...c, cardIds: nextOverIds };
    return c;
  });
};

export const createId = (prefix: string) => {
  const random = Math.random().toString(36).slice(2, 8);
  const time = Date.now().toString(36);
  return `${prefix}-${random}${time}`;
};

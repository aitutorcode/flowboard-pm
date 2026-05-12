import { describe, expect, it } from "vitest";
import { initialData, moveCard, type Column } from "./kanban";

const cloneColumns = (): Column[] =>
  initialData.columns.map((c) => ({ ...c, cardIds: [...c.cardIds] }));

describe("moveCard", () => {
  it("reorders a card within the same column", () => {
    const cols = cloneColumns();
    const backlog = cols.find((c) => c.id === "col-backlog")!;
    const [first, second] = backlog.cardIds;

    const next = moveCard(cols, second, first);
    const nextBacklog = next.find((c) => c.id === "col-backlog")!;

    expect(nextBacklog.cardIds[0]).toBe(second);
    expect(nextBacklog.cardIds[1]).toBe(first);
    expect(nextBacklog.cardIds).toHaveLength(backlog.cardIds.length);
  });

  it("moves a card to another column when dropped on a card there", () => {
    const cols = cloneColumns();
    const review = cols.find((c) => c.id === "col-review")!;
    const target = review.cardIds[0];

    const next = moveCard(cols, "card-1", target);

    const backlog = next.find((c) => c.id === "col-backlog")!;
    const nextReview = next.find((c) => c.id === "col-review")!;

    expect(backlog.cardIds).not.toContain("card-1");
    expect(nextReview.cardIds).toContain("card-1");
    expect(nextReview.cardIds.indexOf("card-1")).toBe(
      review.cardIds.indexOf(target)
    );
  });

  it("appends the card when dropped on an empty/other column directly", () => {
    const cols = cloneColumns();
    const next = moveCard(cols, "card-1", "col-done");
    const done = next.find((c) => c.id === "col-done")!;
    expect(done.cardIds[done.cardIds.length - 1]).toBe("card-1");
  });

  it("is a no-op when the card and target are the same", () => {
    const cols = cloneColumns();
    const next = moveCard(cols, "card-1", "card-1");
    expect(next).toEqual(cols);
  });
});

import type { Card } from "@/lib/kanban";

type KanbanCardPreviewProps = {
  card: Card;
  tint: string;
};

export const KanbanCardPreview = ({ card, tint }: KanbanCardPreviewProps) => (
  <article className="relative overflow-hidden rounded-xl bg-white shadow-[var(--shadow-lift)]">
    <span
      className="absolute inset-y-2 left-0 w-[3px] rounded-r"
      style={{ background: tint }}
      aria-hidden="true"
    />
    <div className="pb-3 pl-4 pr-3 pt-3">
      <h4 className="text-sm font-semibold leading-snug text-[var(--navy-dark)]">
        {card.title}
      </h4>
      <p className="mt-1.5 text-[13px] leading-5 text-[var(--gray-text)]">
        {card.description}
      </p>
    </div>
  </article>
);

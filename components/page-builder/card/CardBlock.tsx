import type { BuilderCard } from "@/lib/builder-types";
import { cn } from "@/lib/cn";

type BlockMode = "builder" | "preview";

type CardBlockProps = {
  item: BuilderCard;
  mode: BlockMode;
  selected?: boolean;
  onSelect?: () => void;
};

export function CardBlock({
  item,
  mode,
  selected,
  onSelect,
}: CardBlockProps) {
  const interactive = mode === "builder" && onSelect;
  return (
    <article
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect?.();
              }
            }
          : undefined
      }
      className={cn(
        "overflow-hidden rounded-lg border bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950",
        mode === "builder" &&
          "cursor-pointer transition ring-offset-2 ring-offset-zinc-100 dark:ring-offset-zinc-950",
        selected && "ring-2 ring-zinc-900 dark:ring-zinc-100",
      )}
    >
      <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.props.imageSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="space-y-2 p-4">
        <h3 className="font-medium text-zinc-900 dark:text-zinc-50">
          {item.props.title}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {item.props.description}
        </p>
      </div>
    </article>
  );
}

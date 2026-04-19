import type { BuilderHero } from "@/lib/builder-types";
import { cn } from "@/lib/cn";

type BlockMode = "builder" | "preview";

type HeroBlockProps = {
  item: BuilderHero;
  mode: BlockMode;
  selected?: boolean;
  onSelect?: () => void;
};

export function HeroBlock({
  item,
  mode,
  selected,
  onSelect,
}: HeroBlockProps) {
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
        "overflow-hidden rounded-xl border bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950",
        mode === "builder" &&
          "cursor-pointer transition ring-offset-2 ring-offset-zinc-100 dark:ring-offset-zinc-950",
        selected && "ring-2 ring-zinc-900 dark:ring-zinc-100",
      )}
    >
      <div className="grid gap-0 md:grid-cols-2">
        <div className="flex flex-col justify-center gap-3 p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {item.props.title}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {item.props.description}
          </p>
        </div>
        <div className="relative min-h-[200px] bg-zinc-100 dark:bg-zinc-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.props.imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </article>
  );
}

import type { BuilderButton } from "@/lib/builder-types";
import { cn } from "@/lib/cn";

type BlockMode = "builder" | "preview";

type ButtonBlockProps = {
  item: BuilderButton;
  mode: BlockMode;
  selected?: boolean;
  onSelect?: () => void;
};

export function ButtonBlock({
  item,
  mode,
  selected,
  onSelect,
}: ButtonBlockProps) {
  const interactive = mode === "builder" && onSelect;
  return (
    <div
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
        "inline-flex w-full justify-center sm:w-auto",
        mode === "builder" && "cursor-pointer rounded-md p-0.5 ring-offset-2",
        selected && "ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100",
      )}
    >
      <span className="inline-flex h-10 w-full items-center justify-center rounded-md bg-zinc-900 px-5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
        {item.props.label}
      </span>
    </div>
  );
}

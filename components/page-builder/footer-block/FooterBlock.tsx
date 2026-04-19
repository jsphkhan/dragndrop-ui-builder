import { FooterContent } from "@/components/footer/FooterContent";
import { cn } from "@/lib/cn";

type BlockMode = "builder" | "preview";

type FooterBlockProps = {
  mode: BlockMode;
  selected?: boolean;
  onSelect?: () => void;
};

export function FooterBlock({
  mode,
  selected,
  onSelect,
}: FooterBlockProps) {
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
        "w-full overflow-hidden rounded-xl border-2 bg-white dark:bg-zinc-950",
        mode === "builder" &&
          "cursor-pointer transition ring-offset-2 ring-offset-zinc-100 dark:border-zinc-700 dark:ring-offset-zinc-950",
        selected
          ? "border-zinc-900 dark:border-zinc-100"
          : "border-transparent dark:border-transparent",
        selected &&
          mode === "builder" &&
          "ring-2 ring-zinc-900 dark:ring-zinc-100",
      )}
    >
      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800">
        <FooterContent />
      </footer>
    </div>
  );
}

import {
  ButtonBlock,
  CardBlock,
  FooterBlock,
  HeroBlock,
} from "@/components/page-builder/RenderedBlocks";
import type {
  BuilderFooter,
  BuilderHero,
  ColumnItem,
  SelectedRef,
} from "@/lib/builder-types";

type DragOverState =
  | null
  | { kind: "hero" }
  | { kind: "column"; index: number }
  | { kind: "footer" };

type BuilderCanvasProps = {
  columnCount: 2 | 3;
  heroes: BuilderHero[];
  columns: ColumnItem[][];
  footers: BuilderFooter[];
  selected: SelectedRef | null;
  dragOver: DragOverState;
  gridClass: string;
  onSelectHero: (id: string) => void;
  onSelectColumnItem: (id: string) => void;
  onSelectFooter: (id: string) => void;
  onDragOverHero: (e: React.DragEvent) => void;
  onDragOverFooter: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDropHero: (e: React.DragEvent) => void;
  onDropFooter: (e: React.DragEvent) => void;
  onDragOverColumn: (colIndex: number) => (e: React.DragEvent) => void;
  onDropColumn: (colIndex: number) => (e: React.DragEvent) => void;
  startCanvasColumnDrag: (
    item: ColumnItem,
    fromColumn: number,
  ) => (e: React.DragEvent) => void;
};

export function BuilderCanvas({
  columnCount,
  heroes,
  columns,
  footers,
  selected,
  dragOver,
  gridClass,
  onSelectHero,
  onSelectColumnItem,
  onSelectFooter,
  onDragOverHero,
  onDragOverFooter,
  onDragLeave,
  onDropHero,
  onDropFooter,
  onDragOverColumn,
  onDropColumn,
  startCanvasColumnDrag,
}: BuilderCanvasProps) {
  return (
    <section className="min-w-0 flex-1 space-y-4">
      <div
        onDragOver={(e) => {
          onDragOverHero(e);
        }}
        onDragLeave={onDragLeave}
        onDrop={onDropHero}
        className={`rounded-xl border-2 border-dashed p-4 transition-colors ${
          dragOver?.kind === "hero"
            ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900/40"
            : "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950"
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Full width — Hero
          </span>
          {heroes.length === 0 && (
            <span className="text-xs text-zinc-400">Drop hero blocks here</span>
          )}
        </div>
        <div className="space-y-4">
          {heroes.map((h) => (
            <HeroBlock
              key={h.id}
              item={h}
              mode="builder"
              selected={selected?.scope === "hero" && selected.id === h.id}
              onSelect={() => onSelectHero(h.id)}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Content columns
        </p>
        <div className={gridClass}>
          {columns.map((items, colIndex) => (
            <div
              key={colIndex}
              onDragOver={onDragOverColumn(colIndex)}
              onDragLeave={onDragLeave}
              onDrop={onDropColumn(colIndex)}
              className={`min-h-[220px] rounded-xl border-2 border-dashed p-3 transition-colors ${
                dragOver?.kind === "column" && dragOver.index === colIndex
                  ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900/40"
                  : "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950"
              }`}
            >
              <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                {columnCount === 2
                  ? colIndex === 0
                    ? "Left"
                    : "Right"
                  : colIndex === 0
                    ? "Left"
                    : colIndex === 1
                      ? "Center · buttons"
                      : "Right"}
              </p>
              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={startCanvasColumnDrag(item, colIndex)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    {item.type === "card" ? (
                      <CardBlock
                        item={item}
                        mode="builder"
                        selected={
                          selected?.scope === "column" && selected.id === item.id
                        }
                        onSelect={() => onSelectColumnItem(item.id)}
                      />
                    ) : (
                      <ButtonBlock
                        item={item}
                        mode="builder"
                        selected={
                          selected?.scope === "column" && selected.id === item.id
                        }
                        onSelect={() => onSelectColumnItem(item.id)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        onDragOver={onDragOverFooter}
        onDragLeave={onDragLeave}
        onDrop={onDropFooter}
        className={`rounded-xl border-2 border-dashed p-4 transition-colors ${
          dragOver?.kind === "footer"
            ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900/40"
            : "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950"
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Full width — Footer
          </span>
          {footers.length === 0 && (
            <span className="text-xs text-zinc-400">Drop footer here</span>
          )}
        </div>
        <div className="space-y-4">
          {footers.map((f) => (
            <FooterBlock
              key={f.id}
              mode="builder"
              selected={selected?.scope === "footer" && selected.id === f.id}
              onSelect={() => onSelectFooter(f.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

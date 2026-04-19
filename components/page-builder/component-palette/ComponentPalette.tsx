import { PaletteRow } from "@/components/page-builder/palette-row";
import type { PaletteType } from "@/lib/builder-types";

type ComponentPaletteProps = {
  onPaletteDragStart: (type: PaletteType) => (e: React.DragEvent) => void;
};

export function ComponentPalette({ onPaletteDragStart }: ComponentPaletteProps) {
  return (
    <aside className="w-full shrink-0 space-y-3 lg:w-52">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Components
      </p>
      <div className="space-y-2">
        <PaletteRow
          label="Hero"
          hint="Full width"
          draggable
          onDragStart={onPaletteDragStart("hero")}
        />
        <PaletteRow
          label="Card"
          hint="Left / right when 3 cols"
          draggable
          onDragStart={onPaletteDragStart("card")}
        />
        <PaletteRow
          label="Button"
          hint="Any column"
          draggable
          onDragStart={onPaletteDragStart("button")}
        />
        <PaletteRow
          label="Footer"
          hint="Full width · bottom"
          draggable
          onDragStart={onPaletteDragStart("footer")}
        />
      </div>
    </aside>
  );
}

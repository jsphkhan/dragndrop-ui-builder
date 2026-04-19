type PaletteRowProps = {
  label: string;
  hint: string;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
};

export function PaletteRow({
  label,
  hint,
  draggable,
  onDragStart,
}: PaletteRowProps) {
  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className="cursor-grab rounded-lg border border-zinc-200 bg-white px-3 py-2 shadow-sm active:cursor-grabbing dark:border-zinc-800 dark:bg-zinc-950"
    >
      <p className="text-sm font-medium">{label}</p>
      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{hint}</p>
    </div>
  );
}

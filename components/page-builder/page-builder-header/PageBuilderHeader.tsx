type PageBuilderHeaderProps = {
  columnCount: 2 | 3;
  onColumnCountChange: (count: 2 | 3) => void;
  onPreview: () => void;
};

export function PageBuilderHeader({
  columnCount,
  onColumnCountChange,
  onPreview,
}: PageBuilderHeaderProps) {
  return (
    <header className="border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold tracking-tight">
            Page builder
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Drag blocks onto the stage. Hero is always full width.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Columns
          </span>
          <div className="inline-flex rounded-md border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => onColumnCountChange(2)}
              className={`rounded px-2.5 py-1 text-xs font-medium ${
                columnCount === 2
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              2
            </button>
            <button
              type="button"
              onClick={() => onColumnCountChange(3)}
              className={`rounded px-2.5 py-1 text-xs font-medium ${
                columnCount === 3
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              3
            </button>
          </div>
          <button
            type="button"
            onClick={onPreview}
            className="rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Preview page
          </button>
        </div>
      </div>
    </header>
  );
}

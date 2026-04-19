"use client";

import { useCallback, useMemo, useState } from "react";
import { BuilderCanvas } from "@/components/page-builder/builder-canvas";
import { ComponentPalette } from "@/components/page-builder/component-palette";
import { PageBuilderHeader } from "@/components/page-builder/page-builder-header";
import { PropertyPanel } from "@/components/page-builder/property-panel";
import {
  BUILDER_DRAG_MIME,
  emptyColumns,
  parseBuilderDragPayload,
  type BuilderDragPayload,
} from "@/lib/builder-dnd";
import {
  type BuilderFooter,
  type BuilderHero,
  type ColumnItem,
  type PaletteType,
  type SelectedRef,
  createFromPalette,
  snapCardColumnIndex,
  snapColumnIndex,
} from "@/lib/builder-types";
import { savePreviewSnapshot } from "@/lib/preview-storage";

export function PageBuilder() {
  const [columnCount, setColumnCount] = useState<2 | 3>(2);
  const [heroes, setHeroes] = useState<BuilderHero[]>([]);
  const [footers, setFooters] = useState<BuilderFooter[]>([]);
  const [columns, setColumns] = useState<ColumnItem[][]>(() => emptyColumns(2));
  const [selected, setSelected] = useState<SelectedRef | null>(null);
  const [dragOver, setDragOver] = useState<
    | null
    | { kind: "hero" }
    | { kind: "column"; index: number }
    | { kind: "footer" }
  >(null);

  const syncColumnsWidth = useCallback((next: 2 | 3) => {
    setColumnCount(next);
    setColumns((prev) => {
      const nextCols = emptyColumns(next);
      for (let i = 0; i < Math.min(prev.length, next); i++) {
        nextCols[i] = prev[i] ?? [];
      }
      if (prev.length === 3 && next === 2) {
        nextCols[1] = [...(nextCols[1] ?? []), ...(prev[2] ?? [])];
      }
      return nextCols;
    });
    setSelected(null);
  }, []);

  const selectedHero = useMemo(
    () =>
      selected?.scope === "hero"
        ? heroes.find((h) => h.id === selected.id) ?? null
        : null,
    [heroes, selected],
  );

  const selectedColumnItem = useMemo(() => {
    if (selected?.scope !== "column") return null;
    for (const col of columns) {
      const found = col.find((c) => c.id === selected.id);
      if (found) return found;
    }
    return null;
  }, [columns, selected]);

  const selectedFooterId =
    selected?.scope === "footer" ? selected.id : null;

  const updateHero = (id: string, patch: Partial<BuilderHero["props"]>) => {
    setHeroes((list) =>
      list.map((h) =>
        h.id === id ? { ...h, props: { ...h.props, ...patch } } : h,
      ),
    );
  };

  const updateColumnItem = (
    id: string,
    patch: Partial<ColumnItem["props"]>,
  ) => {
    setColumns((cols) =>
      cols.map((col) =>
        col.map((item) =>
          item.id === id
            ? ({ ...item, props: { ...item.props, ...patch } } as ColumnItem)
            : item,
        ),
      ),
    );
  };

  const removeHero = (id: string) => {
    setHeroes((h) => h.filter((x) => x.id !== id));
    setSelected((s) => (s?.scope === "hero" && s.id === id ? null : s));
  };

  const removeColumnItem = (id: string) => {
    setColumns((cols) => cols.map((c) => c.filter((x) => x.id !== id)));
    setSelected((s) => (s?.scope === "column" && s.id === id ? null : s));
  };

  const removeFooter = (id: string) => {
    setFooters((f) => f.filter((x) => x.id !== id));
    setSelected((s) => (s?.scope === "footer" && s.id === id ? null : s));
  };

  const onPaletteDragStart = (type: PaletteType) => (e: React.DragEvent) => {
    const payload: BuilderDragPayload = { source: "palette", type };
    e.dataTransfer.setData(BUILDER_DRAG_MIME, JSON.stringify(payload));
    e.dataTransfer.effectAllowed = "copy";
  };

  const allowDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const addHero = (item: BuilderHero) => {
    setHeroes((h) => [...h, item]);
  };

  const addFooter = (item: BuilderFooter) => {
    setFooters((f) => [...f, item]);
  };

  const addColumnItem = (item: ColumnItem, columnIndex: number) => {
    setColumns((cols) => {
      const next = cols.map((c) => [...c]);
      const col =
        item.type === "card"
          ? snapCardColumnIndex(columnIndex, columnCount)
          : snapColumnIndex(columnIndex, columnCount);
      if (!next[col]) next[col] = [];
      next[col] = [...next[col], item];
      return next;
    });
  };

  const moveColumnItem = (
    item: ColumnItem,
    fromColumn: number,
    toColumn: number,
  ) => {
    const to =
      item.type === "card"
        ? snapCardColumnIndex(toColumn, columnCount)
        : snapColumnIndex(toColumn, columnCount);
    setColumns((cols) => {
      const next = cols.map((c) => c.map((x) => x));
      const fromList = next[fromColumn] ?? [];
      const idx = fromList.findIndex((x) => x.id === item.id);
      if (idx === -1) return cols;
      const [removed] = fromList.splice(idx, 1);
      if (!removed) return cols;
      next[fromColumn] = [...fromList];
      next[to] = [...(next[to] ?? []), removed];
      return next;
    });
  };

  const handleHeroDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
    const raw = e.dataTransfer.getData(BUILDER_DRAG_MIME);
    const data = parseBuilderDragPayload(raw);
    if (!data) return;

    if (data.source === "palette" && data.type === "hero") {
      addHero(createFromPalette("hero") as BuilderHero);
    }
  };

  const handleFooterDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
    const raw = e.dataTransfer.getData(BUILDER_DRAG_MIME);
    const data = parseBuilderDragPayload(raw);
    if (!data) return;

    if (data.source === "palette" && data.type === "footer") {
      addFooter(createFromPalette("footer") as BuilderFooter);
    }
  };

  const handleColumnDrop = (columnIndex: number) => (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
    const raw = e.dataTransfer.getData(BUILDER_DRAG_MIME);
    const data = parseBuilderDragPayload(raw);
    if (!data) return;

    if (data.source === "palette") {
      if (data.type === "hero" || data.type === "footer") return;
      const created: ColumnItem =
        data.type === "card"
          ? createFromPalette("card")
          : createFromPalette("button");
      addColumnItem(created, columnIndex);
      return;
    }

    if (data.source === "canvas" && data.item.type !== "hero") {
      const from = data.fromColumn;
      if (typeof from === "number" && from !== columnIndex) {
        moveColumnItem(data.item, from, columnIndex);
      }
    }
  };

  const startCanvasColumnDrag =
    (item: ColumnItem, fromColumn: number) =>
    (e: React.DragEvent) => {
      const payload: BuilderDragPayload = {
        source: "canvas",
        item,
        fromColumn,
      };
      e.dataTransfer.setData(BUILDER_DRAG_MIME, JSON.stringify(payload));
      e.dataTransfer.effectAllowed = "move";
    };

  const gridClass =
    columnCount === 2
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
      : "grid grid-cols-1 gap-4 sm:grid-cols-3";

  const openPreviewInNewTab = () => {
    savePreviewSnapshot({ columnCount, heroes, columns, footers });
    window.open("/preview", "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <PageBuilderHeader
        columnCount={columnCount}
        onColumnCountChange={syncColumnsWidth}
        onPreview={openPreviewInNewTab}
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-6 lg:flex-row">
        <ComponentPalette onPaletteDragStart={onPaletteDragStart} />
        <BuilderCanvas
          columnCount={columnCount}
          heroes={heroes}
          columns={columns}
          footers={footers}
          selected={selected}
          dragOver={dragOver}
          gridClass={gridClass}
          onSelectHero={(id) => setSelected({ scope: "hero", id })}
          onSelectColumnItem={(id) => setSelected({ scope: "column", id })}
          onSelectFooter={(id) => setSelected({ scope: "footer", id })}
          onDragOverHero={(e) => {
            allowDrop(e);
            setDragOver({ kind: "hero" });
          }}
          onDragOverFooter={(e) => {
            allowDrop(e);
            setDragOver({ kind: "footer" });
          }}
          onDragLeave={() => setDragOver(null)}
          onDropHero={handleHeroDrop}
          onDropFooter={handleFooterDrop}
          onDragOverColumn={(colIndex) => (e) => {
            allowDrop(e);
            setDragOver({ kind: "column", index: colIndex });
          }}
          onDropColumn={handleColumnDrop}
          startCanvasColumnDrag={startCanvasColumnDrag}
        />
        <PropertyPanel
          selectedHero={selectedHero}
          selectedColumnItem={selectedColumnItem}
          footerSelected={selected?.scope === "footer"}
          selectedFooterId={selectedFooterId}
          onUpdateHero={updateHero}
          onUpdateColumnItem={updateColumnItem}
          onRemoveHero={removeHero}
          onRemoveColumnItem={removeColumnItem}
          onRemoveFooter={removeFooter}
        />
      </div>
    </div>
  );
}

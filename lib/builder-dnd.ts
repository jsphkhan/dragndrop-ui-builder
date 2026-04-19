import type {
  BuilderHero,
  ColumnItem,
  PaletteType,
} from "@/lib/builder-types";

export const BUILDER_DRAG_MIME = "application/x-dragndrop-builder";

export type BuilderDragPayload =
  | { source: "palette"; type: PaletteType }
  | { source: "canvas"; item: ColumnItem | BuilderHero; fromColumn?: number };

export function parseBuilderDragPayload(
  raw: string,
): BuilderDragPayload | null {
  try {
    return JSON.parse(raw) as BuilderDragPayload;
  } catch {
    return null;
  }
}

export function emptyColumns(count: 2 | 3): ColumnItem[][] {
  return Array.from({ length: count }, () => []);
}

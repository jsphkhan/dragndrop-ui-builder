import type { BuilderPageSnapshot } from "@/lib/builder-types";

export const PREVIEW_STORAGE_KEY = "dragndrop-ui-builder:preview";

/**
 * Uses localStorage (not sessionStorage) so a preview opened in a new tab can
 * read the snapshot: sessionStorage is scoped per tab, so it is empty there.
 */
export function savePreviewSnapshot(snapshot: BuilderPageSnapshot): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Quota or private mode — preview in new tab may stay empty
  }
}

export function loadPreviewSnapshot(): BuilderPageSnapshot | null {
  if (typeof localStorage === "undefined") return null;
  const raw = localStorage.getItem(PREVIEW_STORAGE_KEY);
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as unknown;
    if (!v || typeof v !== "object") return null;
    const o = v as Record<string, unknown>;
    if (o.columnCount !== 2 && o.columnCount !== 3) return null;
    if (!Array.isArray(o.heroes) || !Array.isArray(o.columns)) return null;
    const footers = Array.isArray(o.footers)
      ? (o.footers as BuilderPageSnapshot["footers"])
      : [];
    return {
      columnCount: o.columnCount,
      heroes: o.heroes as BuilderPageSnapshot["heroes"],
      columns: o.columns as BuilderPageSnapshot["columns"],
      footers,
    };
  } catch {
    return null;
  }
}

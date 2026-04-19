import { ColumnStack } from "@/components/page-builder/column-stack";
import { FooterBlock } from "@/components/page-builder/footer-block";
import { HeroBlock } from "@/components/page-builder/hero";
import type { BuilderPageSnapshot } from "@/lib/builder-types";

export function PublishedPageView({
  snapshot,
}: {
  snapshot: BuilderPageSnapshot;
}) {
  const { columnCount, heroes, columns, footers } = snapshot;
  const gridClass =
    columnCount === 2
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
      : "grid grid-cols-1 gap-4 sm:grid-cols-3";

  return (
    <div className="space-y-8">
      {heroes.map((h) => (
        <HeroBlock key={h.id} item={h} mode="preview" />
      ))}
      <div className={gridClass}>
        {columns.map((items, i) => (
          <ColumnStack
            key={i}
            items={items}
            mode="preview"
            selectedId={null}
            onSelect={() => {}}
          />
        ))}
      </div>
      {footers.map((f) => (
        <FooterBlock key={f.id} mode="preview" />
      ))}
    </div>
  );
}

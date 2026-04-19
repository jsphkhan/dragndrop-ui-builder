import { ButtonBlock } from "@/components/page-builder/button";
import { CardBlock } from "@/components/page-builder/card";
import type { ColumnItem } from "@/lib/builder-types";

type BlockMode = "builder" | "preview";

type ColumnStackProps = {
  items: ColumnItem[];
  mode: BlockMode;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function ColumnStack({
  items,
  mode,
  selectedId,
  onSelect,
}: ColumnStackProps) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => {
        const sel = selectedId === item.id;
        if (item.type === "card") {
          return (
            <CardBlock
              key={item.id}
              item={item}
              mode={mode}
              selected={sel}
              onSelect={() => onSelect(item.id)}
            />
          );
        }
        return (
          <ButtonBlock
            key={item.id}
            item={item}
            mode={mode}
            selected={sel}
            onSelect={() => onSelect(item.id)}
          />
        );
      })}
    </div>
  );
}

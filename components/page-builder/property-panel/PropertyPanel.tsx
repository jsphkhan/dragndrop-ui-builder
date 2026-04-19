import { PropertyField } from "@/components/page-builder/property-field";
import type {
  BuilderHero,
  ColumnItem,
} from "@/lib/builder-types";

type PropertyPanelProps = {
  selectedHero: BuilderHero | null;
  selectedColumnItem: ColumnItem | null;
  footerSelected: boolean;
  onUpdateHero: (id: string, patch: Partial<BuilderHero["props"]>) => void;
  onUpdateColumnItem: (
    id: string,
    patch: Partial<ColumnItem["props"]>,
  ) => void;
  onRemoveHero: (id: string) => void;
  onRemoveColumnItem: (id: string) => void;
  onRemoveFooter: (id: string) => void;
  selectedFooterId: string | null;
};

export function PropertyPanel({
  selectedHero,
  selectedColumnItem,
  footerSelected,
  onUpdateHero,
  onUpdateColumnItem,
  onRemoveHero,
  onRemoveColumnItem,
  onRemoveFooter,
  selectedFooterId,
}: PropertyPanelProps) {
  const empty =
    !selectedHero && !selectedColumnItem && !footerSelected;

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Properties
      </p>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950">
        {empty && (
          <p className="text-zinc-500 dark:text-zinc-400">
            Select a block on the stage to edit its properties.
          </p>
        )}

        {selectedHero && (
          <div className="space-y-3">
            <PropertyField
              label="Title"
              value={selectedHero.props.title}
              onChange={(v) => onUpdateHero(selectedHero.id, { title: v })}
            />
            <PropertyField
              label="Description"
              value={selectedHero.props.description}
              onChange={(v) =>
                onUpdateHero(selectedHero.id, { description: v })
              }
              multiline
            />
            <PropertyField
              label="Image URL"
              value={selectedHero.props.imageSrc}
              onChange={(v) => onUpdateHero(selectedHero.id, { imageSrc: v })}
            />
            <button
              type="button"
              onClick={() => onRemoveHero(selectedHero.id)}
              className="w-full rounded-md border border-red-200 bg-red-50 py-1.5 text-xs font-medium text-red-800 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
            >
              Remove hero
            </button>
          </div>
        )}

        {selectedColumnItem?.type === "card" && (
          <div className="space-y-3">
            <PropertyField
              label="Title"
              value={selectedColumnItem.props.title}
              onChange={(v) =>
                onUpdateColumnItem(selectedColumnItem.id, { title: v })
              }
            />
            <PropertyField
              label="Description"
              value={selectedColumnItem.props.description}
              onChange={(v) =>
                onUpdateColumnItem(selectedColumnItem.id, { description: v })
              }
              multiline
            />
            <PropertyField
              label="Image URL"
              value={selectedColumnItem.props.imageSrc}
              onChange={(v) =>
                onUpdateColumnItem(selectedColumnItem.id, { imageSrc: v })
              }
            />
            <button
              type="button"
              onClick={() => onRemoveColumnItem(selectedColumnItem.id)}
              className="w-full rounded-md border border-red-200 bg-red-50 py-1.5 text-xs font-medium text-red-800 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
            >
              Remove card
            </button>
          </div>
        )}

        {selectedColumnItem?.type === "button" && (
          <div className="space-y-3">
            <PropertyField
              label="Label"
              value={selectedColumnItem.props.label}
              onChange={(v) =>
                onUpdateColumnItem(selectedColumnItem.id, { label: v })
              }
            />
            <button
              type="button"
              onClick={() => onRemoveColumnItem(selectedColumnItem.id)}
              className="w-full rounded-md border border-red-200 bg-red-50 py-1.5 text-xs font-medium text-red-800 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
            >
              Remove button
            </button>
          </div>
        )}

        {footerSelected && selectedFooterId && (
          <div className="space-y-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Almosafer footer (logo, legal line, and links). No editable fields.
            </p>
            <button
              type="button"
              onClick={() => onRemoveFooter(selectedFooterId)}
              className="w-full rounded-md border border-red-200 bg-red-50 py-1.5 text-xs font-medium text-red-800 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
            >
              Remove footer
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

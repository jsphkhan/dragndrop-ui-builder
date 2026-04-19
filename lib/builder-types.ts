export type PaletteType = "card" | "button" | "hero" | "footer";

export type HeroProps = {
  title: string;
  description: string;
  imageSrc: string;
};

export type CardProps = {
  title: string;
  description: string;
  imageSrc: string;
};

export type ButtonProps = {
  label: string;
};

export type BuilderHero = {
  id: string;
  type: "hero";
  props: HeroProps;
};

export type BuilderCard = {
  id: string;
  type: "card";
  props: CardProps;
};

export type BuilderButton = {
  id: string;
  type: "button";
  props: ButtonProps;
};

export type BuilderFooter = {
  id: string;
  type: "footer";
};

export type ColumnItem = BuilderCard | BuilderButton;

/** Serializable page state for opening /preview in a new tab. */
export type BuilderPageSnapshot = {
  columnCount: 2 | 3;
  heroes: BuilderHero[];
  columns: ColumnItem[][];
  footers: BuilderFooter[];
};

export type SelectedRef =
  | { scope: "hero"; id: string }
  | { scope: "column"; id: string }
  | { scope: "footer"; id: string };

function newId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}

const placeholder = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export function createFromPalette(type: "hero"): BuilderHero;
export function createFromPalette(type: "card"): BuilderCard;
export function createFromPalette(type: "button"): BuilderButton;
export function createFromPalette(type: "footer"): BuilderFooter;
export function createFromPalette(
  type: PaletteType,
): BuilderHero | BuilderCard | BuilderButton | BuilderFooter {
  const id = newId();
  switch (type) {
    case "hero":
      return {
        id,
        type: "hero",
        props: {
          title: "Headline",
          description: "A short supporting line for your hero section.",
          imageSrc: placeholder("hero", 1200, 480),
        },
      };
    case "card":
      return {
        id,
        type: "card",
        props: {
          title: "Card title",
          description: "Card description goes here.",
          imageSrc: placeholder("card", 480, 280),
        },
      };
    case "button":
      return {
        id,
        type: "button",
        props: { label: "Button" },
      };
    case "footer":
      return { id, type: "footer" };
  }
}

/** Cards use outer columns only when layout is 3 columns. */
export function snapCardColumnIndex(
  rawColumn: number,
  columnCount: 2 | 3,
): number {
  if (columnCount === 2) {
    return rawColumn <= 0 ? 0 : 1;
  }
  if (rawColumn <= 0) return 0;
  if (rawColumn >= 2) return 2;
  return 0;
}

export function snapColumnIndex(
  rawColumn: number,
  columnCount: 2 | 3,
): number {
  return Math.max(0, Math.min(columnCount - 1, rawColumn));
}

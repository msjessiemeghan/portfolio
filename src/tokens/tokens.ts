/**
 * The one token file. Every color and display setting on the site
 * comes from here: the CSS variables, the theme switch, and the
 * token table on /colophon.
 *
 * Tier 1 (primitives) are raw values. Tier 2 (themes) map semantic
 * roles to primitives. Components only ever read the semantic names.
 */

export const primitives = {
  violet50: "#F4F2FF",
  violet100: "#E4DEFF",
  violet200: "#D9D3F5",
  violet400: "#9C83FF",
  violet600: "#5E2BFF",
  violet800: "#2E2760",
  violet900: "#1C1446",
  violet950: "#140F33",
  slate500: "#5A5480",
  slate300: "#A9A3CC",
  pink300: "#FF8FC6",
  /** Pantone 15-0343 Greenery, Color of the Year 2017. The logo mark. */
  greenery: "#88B04B",
  white: "#FFFFFF",
  black: "#000000",
} as const;

type Primitive = keyof typeof primitives;

export type SemanticRole =
  | "ground"
  | "ink"
  | "muted"
  | "accent"
  | "bloom"
  | "rule"
  | "focus"
  | "mark";

export interface Theme {
  label: string;
  description: string;
  colors: Record<SemanticRole, Primitive>;
  /** Display face (Alfa Slab One) settings. It has one weight and no width axis, so themes vary tracking. */
  display: { tracking: string };
}

export const themes = {
  daylight: {
    label: "Daylight",
    description: "The default: ultraviolet on violet-white.",
    colors: {
      ground: "violet50",
      ink: "violet900",
      muted: "slate500",
      accent: "violet600",
      bloom: "pink300",
      rule: "violet200",
      focus: "violet600",
      mark: "greenery",
    },
    display: { tracking: "-0.01em" },
  },
  night: {
    label: "Night",
    description: "Same system, inverted, with looser display tracking.",
    colors: {
      ground: "violet950",
      ink: "violet50",
      muted: "slate300",
      accent: "violet400",
      bloom: "pink300",
      rule: "violet800",
      focus: "pink300",
      mark: "greenery",
    },
    display: { tracking: "0.03em" },
  },
  print: {
    label: "Print",
    description: "Black ink on white stock, tightly set, like a magazine page.",
    colors: {
      ground: "white",
      ink: "black",
      muted: "black",
      accent: "black",
      bloom: "black",
      rule: "black",
      focus: "black",
      mark: "black",
    },
    display: { tracking: "-0.035em" },
  },
} satisfies Record<string, Theme>;

export type ThemeName = keyof typeof themes;
export const themeNames = Object.keys(themes) as ThemeName[];
export const defaultTheme: ThemeName = "daylight";

/** Resolve a theme's semantic roles to hex values. */
export function resolve(name: ThemeName): Record<SemanticRole, string> {
  const t: Theme = themes[name];
  const out = {} as Record<SemanticRole, string>;
  for (const role of Object.keys(t.colors) as SemanticRole[]) {
    out[role] = primitives[t.colors[role]];
  }
  return out;
}

/** Build the CSS that defines every theme as a [data-theme] block. */
export function themeCss(): string {
  return themeNames
    .map((name) => {
      const c = resolve(name);
      const d = themes[name].display;
      const selector =
        name === defaultTheme ? `:root, [data-theme="${name}"]` : `[data-theme="${name}"]`;
      const vars = [
        ...Object.entries(c).map(([role, hex]) => `--${role}: ${hex};`),
        `--display-tracking: ${d.tracking};`,
      ].join(" ");
      return `${selector} { ${vars} }`;
    })
    .join("\n");
}

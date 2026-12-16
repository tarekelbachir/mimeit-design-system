// Generated from tokens/design-tokens.json. Do not edit.
export type ThemeMode = 'light' | 'dark';
export type ColorRole = "bg" | "surface" | "surfaceSunken" | "text" | "textMuted" | "textAccent" | "textSuccess" | "textDanger" | "outline" | "outlineControl" | "shadow" | "focus" | "action" | "onAction" | "actionEdge" | "energy" | "onEnergy" | "energyEdge" | "success" | "onSuccess" | "successEdge" | "danger" | "onDanger" | "dangerEdge" | "wave" | "misprint";
export declare const tokens: {
  readonly color: Readonly<Record<ThemeMode, Readonly<Record<ColorRole, string>>>>;
  readonly font: Readonly<Record<"display" | "body", string>>;
  readonly text: Readonly<Record<"caption" | "body" | "lead" | "button" | "title" | "headline" | "word" | "stage", string>>;
  readonly space: Readonly<Record<"1" | "2" | "3" | "4" | "6" | "8" | "12", string>>;
  readonly radius: Readonly<Record<"control" | "card" | "pill", string>>;
  readonly stroke: Readonly<Record<"line" | "focus", string>>;
  readonly punch: Readonly<Record<"md" | "lg" | "ink", string>>;
  readonly size: Readonly<Record<"tap" | "tapLg", string>>;
  readonly tilt: Readonly<Record<"button" | "sticker" | "row", string>>;
  readonly motion: Readonly<Record<"fast" | "base" | "slow", string>>;
  readonly ease: Readonly<Record<"spring" | "pop", string>>;
};

export type LogoStyle =
  | "minimalist"
  | "modern"
  | "vintage"
  | "bold"
  | "playful"
  | "luxury"
  | "tech"
  | "organic";

export type LogoColorScheme =
  | "monochrome"
  | "vibrant"
  | "pastel"
  | "dark"
  | "earth"
  | "neon";

export interface LogoRequest {
  brandName: string;
  description: string;
  style: LogoStyle;
  colorScheme: LogoColorScheme;
  industry?: string;
}

export interface LogoConcept {
  svgCode: string;
  rationale: string;
  colorPalette: string[];
  fontSuggestion: string;
  tagline?: string;
}

export interface LogoResult {
  concepts: LogoConcept[];
  brandName: string;
  style: LogoStyle;
  mock?: boolean;
}

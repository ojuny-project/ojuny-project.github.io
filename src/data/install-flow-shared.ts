import type { GraphicKind } from "./install-graphics";

export type TechnicalLevel = "low" | "medium" | "high";
export type LevelText = Record<TechnicalLevel, string>;

export function lt(low: string, medium: string, high: string): LevelText {
  return { low, medium, high };
}

export function pickLevel(value: LevelText, level: TechnicalLevel): string {
  return value[level];
}

export interface StepOption {
  id: string;
  title: LevelText;
  body: LevelText;
  actions?: LevelText[];
  href?: string;
  linkLabel?: LevelText;
  commands?: string[];
}

export interface FlowStep {
  id: string;
  title: LevelText;
  body: LevelText;
  media?: LevelText;
  direct?: LevelText;
  actions?: LevelText[];
  mediaActions?: LevelText[];
  directActions?: LevelText[];
  options?: StepOption[];
  commands?: string[];
  needs?: LevelText;
  outcome?: LevelText;
  warning?: LevelText;
  mediaWarning?: LevelText;
  directWarning?: LevelText;
  screenshot: string;
  extraScreenshots?: string[];
  graphic: GraphicKind;
}

export interface FlowDefinition {
  id: FlowId;
  title: LevelText;
  summary: LevelText;
  steps: FlowStep[];
}

export type FlowId =
  | "attended-calamares"
  | "attended-terminal"
  | "unattended"
  | "nix-connect"
  | "liveimg";

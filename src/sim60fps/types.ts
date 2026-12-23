export type SimLang = 'vi' | 'en';

export interface BiText {
  vi: string;
  en: string;
}

export interface TrayItem {
  id: string;
  icon: string;
  name: BiText;
  roleBadge: BiText;
  desc: BiText;
  color: string;
}

export interface DropTargetZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: BiText;
  accentColor?: string;
}

export interface InspectableHitbox {
  id: string;
  infoKey?: string;
  name: BiText;
  category: BiText;
  role: BiText;
  x: number;
  y: number;
  r: number;
  w?: number;
  h?: number;
  shape?: 'circle' | 'rect';
}

export interface StageDefinition {
  id: string;
  title: BiText;
  prepPrompt: BiText;
  animPrompt: BiText;
  summaryTitle: BiText;
  summaryDesc: BiText;
  trayItems: TrayItem[];
  dropZones: DropTargetZone[];
  durationSec: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  glow?: boolean;
}

export interface BrownianMolecule {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  color: string;
  textColor: string;
  radius: number;
  phase: number;
  infoKey?: string;
  inspectName?: BiText;
  inspectCategory?: BiText;
  inspectRole?: BiText;
}

export interface SimVariantOption {
  id: string;
  label: BiText;
  color: string;
}

export type SimMode = 'explore' | 'formula';

export interface Step2CanvasCallout {
  x: number;
  y: number;
  label: string;
  value: string;
  color: string;
  anchorX?: number;
  anchorY?: number;
}

export interface Step2Preset {
  id: string;
  label: BiText;
  tag?: BiText;
  sceneNote?: BiText;
  variantId?: string;
  params?: Record<string, number | string>;
  jumpStage?: number;
}

export interface Step2SliderSpec {
  key: string;
  label: BiText;
  unit: BiText;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  formatValue?: (val: number, lang: SimLang) => string;
}

export interface Step2VarChip {
  symbol: string;
  label: BiText;
  hitboxIds: string[];
  color: string;
}

export interface Step2FormulaToken {
  kind: 'op' | 'var' | 'param';
  text: string;
  paramKey?: string;
  hitboxIds?: string[];
  color?: string;
  hint?: BiText;
}

export interface Step2LiveTelemetry {
  label: string;
  liveExpr: string;
  pct: number; // 0..100
  accentColor: string;
}

export interface Step2ChartSeries {
  label: BiText;
  color: string;
  fn: (x: number, params: Record<string, number | string>, variantId: string) => number;
}

export interface Step2ClauseChartSpec {
  paramKey: string;
  title: BiText;
  xLabel: BiText;
  yLabel: BiText;
  minX: number;
  maxX: number;
  step: number;
  formatX?: (x: number, lang: SimLang) => string;
  formatY: (y: number, lang: SimLang) => string;
  thresholdY?: number;
  thresholdLabel?: BiText;
  series: Step2ChartSeries[];
}

export interface Step2LabChallenge {
  id: string;
  title: BiText;
  prompt: BiText;
  hint: BiText;
  focusClauseId?: string;
  check: (params: Record<string, number | string>, variantId: string) => boolean;
}

export interface Step2FormulaClause {
  id: string;
  stageIndex: number; // 0 | 1 | 2
  revealAt: number; // 0..1 stageProgress threshold
  title: BiText;
  whatItCalculates: BiText;
  fromPrevious: BiText;
  symbolic: string;
  linkedHitboxes?: string[];
  varChips?: Step2VarChip[];
  evaluate: (
    params: Record<string, number | string>,
    variantId: string,
    lang: SimLang
  ) => {
    substituted: string;
    result: string;
    bioLink: string;
    steps?: string[];
  };
  getCallouts?: (
    params: Record<string, number | string>,
    variantId: string,
    stageProgress: number,
    lang: SimLang
  ) => Step2CanvasCallout[];
}

export interface Step2SimSpec {
  simType: string;
  defaultParams: Record<string, number | string>;
  presets: Step2Preset[];
  sliders: Step2SliderSpec[];
  clauses: Step2FormulaClause[];
}

export interface SimRuntimeContext {
  width: number;
  height: number;
  lang: SimLang;
  mode: SimMode;
  params: Record<string, number | string>;
  focusedClauseId?: string | null;
  focusedHitboxIds?: string[];
  stageIndex: number;
  subStep: 1 | 2;
  stageTime: number;
  stageProgress: number; // 0..1
  globalTime: number;
  variantId: string;
  droppedItemIds: string[];
  selectedInspectId: string | null;
  hitboxes: InspectableHitbox[];
  brownianPool: BrownianMolecule[];
  particles: Particle[];
  sfx: {
    snap: () => void;
    pair: () => void;
    weld: () => void;
    complete: () => void;
  };
  spawnParticles: (x: number, y: number, color: string, count?: number, speed?: number) => void;
  registerHitbox: (hb: InspectableHitbox) => void;
  emitMilestone: (key: string, fn: () => void) => void;
}

export interface SimLessonModule {
  namespace: string;
  simType: string;
  title: BiText;
  stages: StageDefinition[];
  variants?: SimVariantOption[];
  variantLabel?: BiText;
  initLessonState: () => Record<string, unknown>;
  initBrownianPool: (width: number, height: number) => BrownianMolecule[];
  renderCanvas: (
    ctx: CanvasRenderingContext2D,
    runtime: SimRuntimeContext,
    lessonState: Record<string, unknown>
  ) => void;
}

export type LessonKind = 'quant' | 'mech' | 'desc';

export interface LessonHook {
  bridgeLine: string;
  question: string;
  quickType?: 'choice' | 'number';
  quickOptions?: string[];
  placeholder?: string;
}

export interface DetailedExampleData {
  problem: string;
  steps: string[];
}

export interface MountHostCallbacks {
  container: HTMLElement;
  mode?: SimMode;
  lessonKind?: LessonKind;
  getLang: () => SimLang;
  isSoundEnabled: () => boolean;
  onInspect: (infoKey: string | undefined, card: { name: string; category: string; role: string }) => void;
  onNextStep2: () => void;
  onBackToStep1?: () => void;
  onNextStep3?: () => void;
  onStep2ExploreProgress?: (exploredCount: number, ready: boolean) => void;
  getDetailedExample?: () => DetailedExampleData | null;
  footerLeftEl: HTMLElement | null;
  footerRightEl: HTMLElement | null;
  initialStage?: number;
  getHook?: () => LessonHook | null;
  getHookGuess?: () => string;
  onSaveHookGuess?: (val: string) => void;
  quizBookmarkActive?: boolean;
  onReturnToQuiz?: () => void;
}

declare global {
  interface Window {
    SIM_60FPS_LESSONS?: Record<string, SimLessonModule>;
    SIM_60FPS_MOUNT?: (simType: string, callbacks: MountHostCallbacks) => void;
    SIM_60FPS_UNMOUNT?: () => void;
    SIM_60FPS_REFRESH_LANG?: () => void;
  }
}

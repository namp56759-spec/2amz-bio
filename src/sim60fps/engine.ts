import {
  getClauseChartSpec,
  getClauseTokens,
  getSimChallenges,
  renderCanvasFormulaVisualProof,
} from './formulaLinkage';
import { STEP2_SIM_SPECS } from './step2Specs';
import { createStep2GuideTour, Step2GuideTourHandle } from './step2GuideTour';
import {
  BiText,
  BrownianMolecule,
  InspectableHitbox,
  MountHostCallbacks,
  Particle,
  SimLang,
  SimLessonModule,
  SimRuntimeContext,
  Step2CanvasCallout,
  Step2ClauseChartSpec,
  Step2FormulaToken,
} from './types';

export const LOGICAL_W = 760;
export const LOGICAL_H = 380;

export function t(bt: BiText, lang: SimLang): string {
  return lang === 'en' ? bt.en : bt.vi;
}

export function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const cl = Math.max(0, Math.min(1, x));
  return 1 + c3 * Math.pow(cl - 1, 3) + c1 * Math.pow(cl - 1, 2);
}

export function easeInOutCubic(x: number): number {
  const cl = Math.max(0, Math.min(1, x));
  return cl < 0.5 ? 4 * cl * cl * cl : 1 - Math.pow(-2 * cl + 2, 3) / 2;
}

export function quadBezier(
  p0x: number,
  p0y: number,
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  u: number
): { x: number; y: number } {
  const s = Math.max(0, Math.min(1, u));
  const inv = 1 - s;
  return {
    x: inv * inv * p0x + 2 * inv * s * cx + s * s * p1x,
    y: inv * inv * p0y + 2 * inv * s * cy + s * s * p1y,
  };
}

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawLabGrid(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  // Minor grid (20px)
  ctx.strokeStyle = '#eef2f6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 20) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += 20) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  // Major grid (80px)
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 80) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += 80) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

export function drawBrownianPool(
  ctx: CanvasRenderingContext2D,
  pool: BrownianMolecule[],
  runtime: SimRuntimeContext
): void {
  for (const m of pool) {
    const pulse = 1 + 0.04 * Math.sin(runtime.globalTime * 3 + m.phase);
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.scale(pulse, pulse);

    ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;

    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.arc(0, 0, m.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.stroke();

    ctx.fillStyle = m.textColor;
    ctx.font = `900 ${m.radius > 13 ? 11 : 9.5}px Nunito, Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.label, 0, 0.5);
    ctx.restore();

    if (m.inspectName && m.inspectCategory && m.inspectRole) {
      runtime.registerHitbox({
        id: m.id,
        infoKey: m.infoKey,
        name: m.inspectName,
        category: m.inspectCategory,
        role: m.inspectRole,
        x: m.x,
        y: m.y,
        r: m.radius + 5,
        shape: 'circle',
      });
    }
  }
}

export function drawStep2CanvasCallouts(
  ctx: CanvasRenderingContext2D,
  callouts: Step2CanvasCallout[],
  focused?: boolean
): void {
  for (const c of callouts.slice(0, 2)) {
    ctx.save();
    ctx.font = '700 9.5px Nunito, Inter, sans-serif';
    const wTop = ctx.measureText(c.label).width;
    ctx.font = '800 10.5px Nunito, Inter, sans-serif';
    const wBot = ctx.measureText(c.value).width;
    const boxW = Math.min(280, Math.max(132, Math.max(wTop, wBot) + 22));
    const boxH = 34;
    const bx = Math.max(10, Math.min(LOGICAL_W - boxW - 10, c.x - boxW / 2));
    const by = Math.max(10, Math.min(LOGICAL_H - boxH - 10, c.y - boxH / 2));
    const cx = bx + boxW / 2;
    const cy = by + boxH / 2;

    if (typeof c.anchorX === 'number' && typeof c.anchorY === 'number') {
      ctx.strokeStyle = c.color;
      ctx.lineWidth = focused ? 2.2 : 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(c.anchorX, c.anchorY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.arc(c.anchorX, c.anchorY, focused ? 4.5 : 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowColor = 'rgba(15, 23, 42, 0.25)';
    ctx.shadowBlur = focused ? 10 : 6;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    drawRoundedRect(ctx, bx, by, boxW, boxH, 8);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = c.color;
    ctx.lineWidth = focused ? 2 : 1.5;
    ctx.stroke();

    ctx.fillStyle = '#bae6fd';
    ctx.font = '700 9.2px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.label, cx, by + 10.5, boxW - 14);

    ctx.fillStyle = '#fef08a';
    ctx.font = '800 10.5px Nunito, Inter, sans-serif';
    ctx.fillText(c.value, cx, by + 24, boxW - 14);
    ctx.restore();
  }
}

// ==================== WEB AUDIO API SYNTHESIZER ====================
class BioSimSynthAudio {
  private ctx: AudioContext | null = null;
  private isEnabled: () => boolean;

  constructor(isEnabled: () => boolean) {
    this.isEnabled = isEnabled;
  }

  private getCtx(): AudioContext | null {
    if (!this.isEnabled()) return null;
    try {
      if (!this.ctx) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  snap(): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.08);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  pair(): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  weld(): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [587.33, 880];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now + idx * 0.035);
      osc.frequency.exponentialRampToValueAtTime(f * 1.18, now + idx * 0.035 + 0.1);
      gain.gain.setValueAtTime(0.09, now + idx * 0.035);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.035);
      osc.stop(now + idx * 0.035 + 0.15);
    });
  }

  complete(): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.075);
      gain.gain.setValueAtTime(0.16, now + idx * 0.075);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.075);
      osc.stop(now + idx * 0.075 + 0.24);
    });
  }
}

// ==================== ACTIVE INSTANCE CONTROLLER ====================
let activeDispose: (() => void) | null = null;
let activeRefreshLang: (() => void) | null = null;

export function unmountActive60FpsSim(): void {
  if (activeDispose) {
    activeDispose();
    activeDispose = null;
    activeRefreshLang = null;
  }
}

export function refreshActive60FpsLang(): void {
  if (activeRefreshLang) activeRefreshLang();
}

export function mount60FpsSim(
  mod: SimLessonModule,
  callbacks: MountHostCallbacks
): void {
  unmountActive60FpsSim();

  const {
    container,
    mode = 'explore',
    lessonKind = 'quant',
    getLang,
    isSoundEnabled,
    onInspect,
    onNextStep2,
    onBackToStep1,
    onNextStep3,
    onStep2ExploreProgress,
    getDetailedExample,
    footerLeftEl,
    footerRightEl,
    initialStage,
    getHook,
    getHookGuess,
    onSaveHookGuess,
    quizBookmarkActive,
    onReturnToQuiz,
  } = callbacks;

  const isFormulaMode = mode === 'formula';
  const expandedContainerWidth = isFormulaMode && container.classList.contains('max-w-5xl');
  if (expandedContainerWidth) {
    container.classList.remove('max-w-5xl');
    container.classList.add('max-w-7xl');
  }
  const step2Spec = isFormulaMode ? STEP2_SIM_SPECS[mod.simType] || null : null;
  let activeExtraTab: 'chart' | 'challenge' | 'example' | null = null;
  let params: Record<string, number | string> = step2Spec ? { ...step2Spec.defaultParams } : {};
  let activePresetId: string | null =
    step2Spec && step2Spec.presets.length > 0 ? step2Spec.presets[0].id : null;
  const exploredTokens = new Set<string>();
  let lastRevealMask = '';
  let focusedClauseId: string | null = null;
  let lockedClauseId: string | null =
    step2Spec && step2Spec.clauses.length > 0 ? step2Spec.clauses[0].id : null;
  let hoveredClauseId: string | null = null;
  let focusedVarSymbol: string | null = null;
  let hoveredVarHitboxes: string[] | null = null;
  let hoveredVarLabel: string | null = null;
  let focusedVarColor = '#f59e0b';
  let canvasHoverClauseId: string | null = null;
  let canvasHoverVarSym: string | null = null;
  let deltaBannerText: string | null = null;
  let deltaBannerTimer: ReturnType<typeof setTimeout> | null = null;
  let lastDockClauseId: string | null = null;
  let activeTetherSourceEl: HTMLElement | null = null;
  let activeTetherColor = '#f59e0b';
  let activeTetherHitboxes: string[] | null = null;
  let isInlineScrubbing = false;
  let activeChallengeIdx = 0;
  let challengeHintOpen = false;
  const solvedChallengeIds = new Set<string>();
  let lastLaserKey = '';
  let selectedFormulaTokenIdx: number | null = null;
  let selectedFormulaTokenColor = '#f59e0b';
  let selectedFormulaTokenHitboxes: string[] | null = null;
  let timelineTime = 0;
  let lastSyncedTokenMask = '';
  let lastDwellStatusKey = '';
  let lastSyncedStepIdx = -1;
  let lastSyncedIsDwelling = false;
  let isFormulaTokenClickSuppressed = false;

  const synth = new BioSimSynthAudio(isSoundEnabled);
  let step2PromptShown = false;
  const step2Tour: Step2GuideTourHandle | null = isFormulaMode
    ? createStep2GuideTour({
        getLang,
        onPauseIfPlaying: () => {
          if (!isPlaying) return false;
          isPlaying = false;
          lastSyncedStepIdx = -1;
          refreshStageUI();
          return true;
        },
        onResume: () => {
          if (stageCompletedOverlayShown || isPlaying) return;
          isPlaying = true;
          lastSyncedStepIdx = -1;
          refreshStageUI();
        },
        onTrySuccessSound: () => synth.pair(),
      })
    : null;

  const initialLockedClause =
    isFormulaMode && step2Spec && lockedClauseId
      ? step2Spec.clauses.find((c) => c.id === lockedClauseId) || step2Spec.clauses[0]
      : null;

  let stageIndex = initialLockedClause
    ? initialLockedClause.stageIndex
    : typeof initialStage === 'number'
    ? Math.max(0, Math.min(mod.stages.length - 1, initialStage))
    : 0;
  let subStep: 1 | 2 = 2;
  let stageTime = 0;
  let globalTime = 0;
  let isPlaying = true;
  let simSpeed = 1;
  let isTurboHeld = false;
  let stageCompletedOverlayShown = false;
  let variantId =
    step2Spec && step2Spec.presets[0]?.variantId
      ? step2Spec.presets[0].variantId
      : mod.variants && mod.variants.length > 0
      ? mod.variants[0].id
      : 'default';
  let droppedItemIds: string[] = (mod.stages[stageIndex]?.trayItems || []).map((i) => i.id);
  let selectedInspectId: string | null = null;
  let selectedInspectCard: { name: string; category: string; role: string; color?: string; symbolBadge?: string } | null = null;
  let lessonState = mod.initLessonState();
  let brownianPool = mod.initBrownianPool(LOGICAL_W, LOGICAL_H);
  const particles: Particle[] = [];
  const firedMilestones = new Set<string>();
  let currentHitboxes: InspectableHitbox[] = [];
  let hoveredInspectId: string | null = null;
  let rafId: number | null = null;
  let lastFrameTime = performance.now();
  let isScrubbing = false;
  let isSimGuideOpen = false;
  let guideFocusStep = 0;
  let spotlightElements: HTMLElement[] = [];

  const STAGE_TIME_SCALE = 2.5;
  // Step 2 Microlearning pacing: ~50% slower motion (2× duration) + 1.25–1.5s dwell pause between steps
  const STEP2_STAGE_TIME_SCALE = 5.0;

  function getCurStage() {
    return mod.stages[stageIndex] || mod.stages[0];
  }

  function getStageDuration(stage: { durationSec: number }): number {
    const scale = isFormulaMode ? STEP2_STAGE_TIME_SCALE : STAGE_TIME_SCALE;
    const minDur = isFormulaMode ? 16 : 8;
    return Math.max(minDur, Number((stage.durationSec * scale).toFixed(1)));
  }

  interface Step2TimelineSpec {
    stepCount: number;
    motionDur: number;
    segDur: number;
    dwellSec: number;
    totalDuration: number;
    steps: string[];
  }

  interface Step2TimelineSnap {
    stageProgress: number;
    activeStepIdx: number;
    isDwelling: boolean;
    dwellRemainingSec: number;
    dwellProgress: number;
    stepProgress: number;
    done: boolean;
  }

  function getStep2DwellSec(): number {
    // 1.25s at 1x, 1.5s at 0.5x — right inside the 1–1.5s microlearning rest window
    return simSpeed <= 0.5 ? 1.5 : 1.25;
  }

  function getStep2Timeline(
    cl: NonNullable<typeof step2Spec>['clauses'][number] | null,
    stage: { durationSec: number },
    lang: SimLang
  ): Step2TimelineSpec {
    const motionDur = getStageDuration(stage);
    const ev = cl ? cl.evaluate(params, variantId, lang) : null;
    const steps = ev && ev.steps && ev.steps.length > 0 ? ev.steps : ev ? [ev.substituted] : [''];
    const stepCount = Math.max(1, steps.length);
    const segDur = motionDur / stepCount;
    const dwellSec = stepCount > 1 ? getStep2DwellSec() : 0;
    const totalDuration = motionDur + Math.max(0, stepCount - 1) * dwellSec;
    return { stepCount, motionDur, segDur, dwellSec, totalDuration, steps };
  }

  function evalStep2Timeline(tl: Step2TimelineSpec, tSec: number): Step2TimelineSnap {
    const clamped = Math.max(0, Math.min(tl.totalDuration, tSec));
    if (clamped >= tl.totalDuration - 0.0001) {
      return {
        stageProgress: 1,
        activeStepIdx: tl.stepCount - 1,
        isDwelling: false,
        dwellRemainingSec: 0,
        dwellProgress: 0,
        stepProgress: 1,
        done: true,
      };
    }

    let cursor = 0;
    for (let i = 0; i < tl.stepCount; i++) {
      const segEnd = cursor + tl.segDur;
      if (clamped < segEnd) {
        const localFrac = Math.max(0, Math.min(1, (clamped - cursor) / Math.max(0.001, tl.segDur)));
        const stageProgress = (i + localFrac) / tl.stepCount;
        return {
          stageProgress,
          activeStepIdx: i,
          isDwelling: false,
          dwellRemainingSec: 0,
          dwellProgress: 0,
          stepProgress: localFrac,
          done: false,
        };
      }
      cursor = segEnd;
      if (i < tl.stepCount - 1 && tl.dwellSec > 0) {
        const dwellEnd = cursor + tl.dwellSec;
        if (clamped < dwellEnd) {
          const dFrac = Math.max(0, Math.min(1, (clamped - cursor) / tl.dwellSec));
          return {
            stageProgress: (i + 1) / tl.stepCount,
            activeStepIdx: i,
            isDwelling: true,
            dwellRemainingSec: Math.max(0, dwellEnd - clamped),
            dwellProgress: dFrac,
            stepProgress: 1,
            done: false,
          };
        }
        cursor = dwellEnd;
      }
    }

    return {
      stageProgress: 1,
      activeStepIdx: tl.stepCount - 1,
      isDwelling: false,
      dwellRemainingSec: 0,
      dwellProgress: 0,
      stepProgress: 1,
      done: true,
    };
  }

  function getStep2TimelineStartForStep(tl: Step2TimelineSpec, stepIdx: number): number {
    const idx = Math.max(0, Math.min(tl.stepCount - 1, stepIdx));
    return idx * (tl.segDur + tl.dwellSec);
  }

  function getSyncedTokenIndices(
    cl: NonNullable<typeof step2Spec>['clauses'][number],
    activeStepIdx: number,
    steps: string[],
    lang: SimLang
  ): number[] {
    const tokens = getClauseTokens(cl.id, params, variantId, lang);
    if (!tokens || tokens.length === 0) return [];
    const interactiveIndices: number[] = [];
    tokens.forEach((tk, idx) => {
      if (tk.kind === 'var' || tk.kind === 'param') interactiveIndices.push(idx);
    });
    if (interactiveIndices.length === 0) return [];
    const stepCount = Math.max(1, steps.length);
    const stepText = (steps[Math.min(activeStepIdx, steps.length - 1)] || '').toLowerCase();

    // Try matching step text against token base symbols/words first for tight semantic sync
    const scored: { idx: number; score: number }[] = interactiveIndices.map((tIdx) => {
      const tk = tokens[tIdx];
      const raw = tk.text.trim();
      const baseSym = raw.split(/[=(:]/)[0].trim().toLowerCase();
      let score = 0;
      if (baseSym && baseSym.length >= 2) {
        if (stepText.includes(baseSym)) score += 3;
        const words = baseSym.split(/\s+/).filter((w) => w.length >= 3);
        words.forEach((w) => {
          if (stepText.includes(w)) score += 2;
        });
      } else if (baseSym.length === 1) {
        const re = new RegExp(`(^|[^a-zA-Z0-9à-ỹ_])${baseSym.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-zA-Z0-9à-ỹ_]|$)`, 'i');
        if (re.test(stepText)) score += 2;
      }
      if (tk.paramKey && stepText.includes(tk.paramKey.toLowerCase())) {
        score += 2;
      }
      // Slight tie-breaker towards sequential progression across steps
      const posFrac = interactiveIndices.indexOf(tIdx) / Math.max(1, interactiveIndices.length);
      const stepFrac = activeStepIdx / Math.max(1, stepCount);
      if (Math.abs(posFrac - stepFrac) <= 0.36) score += 0.5;
      return { idx: tIdx, score };
    });

    const matched = scored.filter((s) => s.score >= 2).sort((a, b) => b.score - a.score);
    if (matched.length > 0) {
      // Keep top 1–2 tightly related symbols highlighted so it's clean and scannable
      return matched.slice(0, 2).map((m) => m.idx);
    }

    // Fallback: smooth sequential partition across transformation steps
    const startI = Math.floor((activeStepIdx / stepCount) * interactiveIndices.length);
    const endI = Math.max(
      startI + 1,
      Math.ceil(((activeStepIdx + 1) / stepCount) * interactiveIndices.length)
    );
    return interactiveIndices.slice(startI, Math.min(interactiveIndices.length, endI));
  }

  function getFormulaTokenExplanation(
    cl: NonNullable<typeof step2Spec>['clauses'][number],
    tok: Step2FormulaToken,
    lang: SimLang
  ): { name: string; category: string; role: string; color: string; symbolBadge: string } {
    const col = tok.color || '#38bdf8';
    const isParam = tok.kind === 'param';
    let role = tok.hint ? t(tok.hint, lang) : '';
    let extraLabel = '';
    if (isParam && tok.paramKey && step2Spec) {
      const sl = step2Spec.sliders.find((s) => s.key === tok.paramKey);
      if (sl) {
        extraLabel = t(sl.label, lang);
        const unit = t(sl.unit, lang);
        const curVal = typeof params[sl.key] === 'number' ? (params[sl.key] as number) : sl.defaultValue;
        const formatted = sl.formatValue
          ? sl.formatValue(curVal, lang)
          : curVal.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
        if (!role) {
          role =
            lang === 'en'
              ? `Adjustable parameter: ${extraLabel} (currently ${formatted}${unit ? ' ' + unit : ''}). Drag ⇄ on this badge or use the slider to watch the simulation update.`
              : `Tham số có thể chỉnh: ${extraLabel} (hiện tại ${formatted}${unit ? ' ' + unit : ''}). Kéo ngang ⇄ trên ký hiệu này hoặc chỉnh thanh trượt để xem mô phỏng đổi theo.`;
        } else {
          role = `${role} ${
            lang === 'en'
              ? `(Current value: ${formatted}${unit ? ' ' + unit : ''})`
              : `(Giá trị hiện tại: ${formatted}${unit ? ' ' + unit : ''})`
          }`;
        }
      }
    }
    if (!role) {
      role = t(cl.whatItCalculates, lang);
    }
    const category = isParam
      ? lang === 'en'
        ? 'Input Parameter'
        : 'Tham số đầu vào'
      : lang === 'en'
      ? 'Formula Symbol'
      : 'Ký hiệu trong công thức';
    const name = extraLabel || (lang === 'en' ? `Meaning of "${tok.text}"` : `Ý nghĩa ký hiệu "${tok.text}"`);
    return {
      name,
      category,
      role,
      color: col,
      symbolBadge: tok.text,
    };
  }

  function spawnParticles(
    x: number,
    y: number,
    color: string,
    count = 14,
    speed = 130
  ): void {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = speed * (0.45 + Math.random() * 0.75);
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.35,
        size: 2.2 + Math.random() * 3.2,
        color,
        glow: true,
      });
    }
  }

  function updateBrownian(dt: number): void {
    for (const m of brownianPool) {
      // Gentle random thermal jitter
      m.vx += (Math.random() - 0.5) * 65 * dt;
      m.vy += (Math.random() - 0.5) * 65 * dt;
      const maxSpd = 32;
      const spd = Math.hypot(m.vx, m.vy);
      if (spd > maxSpd) {
        m.vx = (m.vx / spd) * maxSpd;
        m.vy = (m.vy / spd) * maxSpd;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;

      // Soft boundary bounce in top/bottom outer margins so center stays clear
      const pad = m.radius + 8;
      if (m.x < pad) {
        m.x = pad;
        m.vx = Math.abs(m.vx);
      } else if (m.x > LOGICAL_W - pad) {
        m.x = LOGICAL_W - pad;
        m.vx = -Math.abs(m.vx);
      }
      if (m.y < pad) {
        m.y = pad;
        m.vy = Math.abs(m.vy);
      } else if (m.y > LOGICAL_H - pad) {
        m.y = LOGICAL_H - pad;
        m.vy = -Math.abs(m.vy);
      }
    }
  }

  function updateParticles(dt: number): void {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
    }
  }

  function renderParticles(ctx: CanvasRenderingContext2D): void {
    for (const p of particles) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.glow) {
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
      }
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.6 + 0.4 * alpha), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawSingleRing(ctx: CanvasRenderingContext2D, hb: InspectableHitbox, isSelected: boolean): void {
    const blink = isSelected ? 0.65 + 0.35 * Math.sin(globalTime * 7.5) : 0.85;
    const scalePulse = isSelected ? 1 + 0.04 * Math.sin(globalTime * 6) : 1.02;
    ctx.save();
    ctx.strokeStyle = isSelected ? '#f97316' : '#0284c7';
    ctx.globalAlpha = blink;
    ctx.lineWidth = isSelected ? 3 : 2.5;
    ctx.setLineDash(isSelected ? [6, 4] : [5, 3]);
    ctx.lineDashOffset = isSelected ? -globalTime * 28 : -globalTime * 16;

    if (hb.shape === 'rect' && hb.w && hb.h) {
      const pad = 6 * scalePulse;
      drawRoundedRect(ctx, hb.x - pad, hb.y - pad, hb.w + pad * 2, hb.h + pad * 2, 12);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(hb.x, hb.y, (hb.r + 5) * scalePulse, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function findMatchedFormulaForHitbox(hitboxId: string): {
    clause: NonNullable<typeof step2Spec>['clauses'][number];
    varChip: NonNullable<NonNullable<typeof step2Spec>['clauses'][number]['varChips']>[number] | null;
  } | null {
    if (!isFormulaMode || !step2Spec) return null;
    const matched = getClausesForHitbox(hitboxId);
    if (matched.length === 0) return null;
    const clause = matched.find((c) => c.stageIndex === stageIndex) || matched[0];
    const varChip =
      (clause.varChips || []).find((vc) =>
        vc.hitboxIds.some((pat) => hitboxMatchesPattern(hitboxId, pat))
      ) || null;
    return { clause, varChip };
  }

  function renderInspectRing(ctx: CanvasRenderingContext2D, lang: SimLang): void {
    if (hoveredInspectId && hoveredInspectId !== selectedInspectId) {
      const hoverHb = currentHitboxes.find((h) => h.id === hoveredInspectId);
      if (hoverHb) {
        drawSingleRing(ctx, hoverHb, false);
        const cx = hoverHb.shape === 'rect' && hoverHb.w ? hoverHb.x + hoverHb.w / 2 : hoverHb.x;
        const topY = hoverHb.shape === 'rect' ? hoverHb.y : hoverHb.y - hoverHb.r;
        const titleLine = `🔍 ${t(hoverHb.name, lang)}`;
        const formulaLink = isFormulaMode ? findMatchedFormulaForHitbox(hoverHb.id) : null;
        let formulaLine = '';
        if (formulaLink) {
          const ev = formulaLink.clause.evaluate(params, variantId, lang);
          const tag = formulaLink.varChip
            ? formulaLink.varChip.symbol
            : t(formulaLink.clause.title, lang);
          formulaLine = `🔗 ${tag}  ➔  ${ev.result}`;
        }

        ctx.save();
        ctx.font = '800 10.5px Nunito, Inter, sans-serif';
        const w1 = ctx.measureText(titleLine).width;
        const w2 = formulaLine ? ctx.measureText(formulaLine).width : 0;
        const tw = Math.min(360, Math.max(120, Math.max(w1, w2) + 22));
        const boxH = formulaLine ? 40 : 24;
        const bx = Math.max(8, Math.min(LOGICAL_W - tw - 8, cx - tw / 2));
        const by =
          topY > boxH + 14
            ? topY - (boxH + 8)
            : Math.min(
                LOGICAL_H - boxH - 8,
                (hoverHb.shape === 'rect' && hoverHb.h ? hoverHb.y + hoverHb.h : hoverHb.y + hoverHb.r) + 8
              );
        ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
        ctx.strokeStyle = formulaLine ? '#f59e0b' : '#38bdf8';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, bx, by, tw, boxH, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (formulaLine) {
          ctx.fillText(titleLine, bx + tw / 2, by + 12, tw - 14);
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.fillStyle = '#fde047';
          ctx.fillText(formulaLine, bx + tw / 2, by + 28.5, tw - 14);
        } else {
          ctx.fillText(titleLine, bx + tw / 2, by + 12.5, tw - 14);
        }
        ctx.restore();
      }
    }

    if (selectedInspectId) {
      const hb = currentHitboxes.find((h) => h.id === selectedInspectId);
      if (hb) {
        drawSingleRing(ctx, hb, true);
      }
    }

    // Live in-canvas visual coach callout when Interactive Spotlight Tour is open
    if (isSimGuideOpen && guideFocusStep === 1 && !selectedInspectId && currentHitboxes.length > 0) {
      const targetHb = currentHitboxes[0];
      drawSingleRing(ctx, targetHb, true);
      const cx = targetHb.shape === 'rect' && targetHb.w ? targetHb.x + targetHb.w / 2 : targetHb.x;
      const topY = targetHb.shape === 'rect' ? targetHb.y : targetHb.y - targetHb.r;
      const bob = Math.sin(globalTime * 6) * 4;
      const tag = lang === 'en' ? '👆 Tap here!' : '👆 Bấm thử!';
      ctx.save();
      ctx.font = '900 11.5px Nunito, Inter, sans-serif';
      const tw = ctx.measureText(tag).width + 20;
      const bx = Math.max(8, Math.min(LOGICAL_W - tw - 8, cx - tw / 2));
      const by = Math.max(8, topY - 32 + bob);
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, bx, by, tw, 24, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, bx + tw / 2, by + 12.5);
      ctx.restore();
    }
  }

  function escapeHtml(raw: string): string {
    return raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function recordExplored(token: string): void {
    const before = exploredTokens.size;
    exploredTokens.add(token);
    if (exploredTokens.size !== before) {
      if (onStep2ExploreProgress) {
        onStep2ExploreProgress(exploredTokens.size, exploredTokens.size >= 1);
      }
      syncStep3ReadyFooter();
    }
  }

  function syncStep3ReadyFooter(): void {
    if (!isFormulaMode) return;
    const btn3 = document.getElementById('toStep3Btn');
    const lang = getLang();
    if (!btn3) return;
    const ready = exploredTokens.size >= 1;
    btn3.className = ready
      ? 'duo-btn duo-btn-green w-full sm:w-auto px-7 py-3 rounded-2xl font-black text-sm uppercase ring-2 ring-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.45)] transition-all'
      : 'duo-btn duo-btn-green w-full sm:w-auto px-7 py-3 rounded-2xl font-black text-sm uppercase opacity-90 transition-all';
    btn3.textContent = ready
      ? lang === 'en'
        ? '✓ Ready: Start Quiz →'
        : '✓ Đã khám phá — Vào Quiz →'
      : lang === 'en'
      ? 'Start Practical Quiz →'
      : 'Vào Thực hành Quiz →';
  }

  function hitboxMatchesPattern(hitboxId: string, pattern: string): boolean {
    if (pattern.endsWith('*')) {
      return hitboxId.startsWith(pattern.slice(0, -1));
    }
    return hitboxId === pattern;
  }

  function getClausesForHitbox(hitboxId: string) {
    if (!step2Spec) return [];
    return step2Spec.clauses.filter(
      (c) =>
        (c.linkedHitboxes || []).some((pat) => hitboxMatchesPattern(hitboxId, pat)) ||
        (c.varChips || []).some((vc) => vc.hitboxIds.some((pat) => hitboxMatchesPattern(hitboxId, pat)))
    );
  }

  function getActiveHighlightContext(progress: number, lang: SimLang): {
    clauseId: string | null;
    patterns: string[];
    color: string;
    badgeText: string | null;
    isExplicit: boolean;
  } {
    if (!isFormulaMode || !step2Spec) {
      return { clauseId: null, patterns: [], color: '#38bdf8', badgeText: null, isExplicit: false };
    }
    if (hoveredVarHitboxes && hoveredVarHitboxes.length > 0) {
      return {
        clauseId: hoveredClauseId || focusedClauseId,
        patterns: hoveredVarHitboxes,
        color: focusedVarColor,
        badgeText: hoveredVarLabel,
        isExplicit: true,
      };
    }
    if (selectedFormulaTokenHitboxes && selectedFormulaTokenHitboxes.length > 0 && selectedFormulaTokenIdx !== null) {
      const cl = getActiveDockClause(progress);
      const tokens = cl ? getClauseTokens(cl.id, params, variantId, lang) : null;
      const tok = tokens && tokens[selectedFormulaTokenIdx] ? tokens[selectedFormulaTokenIdx] : null;
      return {
        clauseId: cl?.id || null,
        patterns: selectedFormulaTokenHitboxes,
        color: selectedFormulaTokenColor,
        badgeText: tok ? tok.text : null,
        isExplicit: true,
      };
    }
    const targetId = hoveredClauseId || focusedClauseId;
    if (targetId) {
      const cl = step2Spec.clauses.find((c) => c.id === targetId);
      if (cl) {
        if (focusedVarSymbol && cl.varChips) {
          const vc = cl.varChips.find((v) => v.symbol === focusedVarSymbol);
          if (vc) {
            return {
              clauseId: cl.id,
              patterns: vc.hitboxIds,
              color: vc.color,
              badgeText: `${vc.symbol} · ${t(vc.label, lang)}`,
              isExplicit: true,
            };
          }
        }
        return {
          clauseId: cl.id,
          patterns: cl.linkedHitboxes || [],
          color: '#f59e0b',
          badgeText: `🔗 ${t(cl.title, lang)}`,
          isExplicit: true,
        };
      }
    }
    // Synchronize Canvas halo automatically with the currently highlighted formula token(s)
    const activeCl = getActiveDockClause(progress);
    if (activeCl) {
      const tl = getStep2Timeline(activeCl, getCurStage(), lang);
      const snap = evalStep2Timeline(tl, timelineTime);
      const toks = getClauseTokens(activeCl.id, params, variantId, lang);
      const syncedIdxs = getSyncedTokenIndices(activeCl, snap.activeStepIdx, tl.steps, lang);
      const syncedPatterns: string[] = [];
      let syncedColor = '#38bdf8';
      let syncedBadge: string | null = null;
      if (toks && syncedIdxs.length > 0) {
        syncedIdxs.forEach((ti) => {
          const tk = toks[ti];
          if (tk && tk.hitboxIds && tk.hitboxIds.length > 0) {
            syncedPatterns.push(...tk.hitboxIds);
            if (!syncedBadge) {
              syncedColor = tk.color || '#38bdf8';
              syncedBadge = tk.text;
            }
          }
        });
      }
      if (syncedPatterns.length > 0) {
        return {
          clauseId: activeCl.id,
          patterns: Array.from(new Set(syncedPatterns)),
          color: syncedColor,
          badgeText: syncedBadge,
          isExplicit: false,
        };
      }
      return {
        clauseId: activeCl.id,
        patterns: activeCl.linkedHitboxes || [],
        color: '#38bdf8',
        badgeText: null,
        isExplicit: false,
      };
    }
    return { clauseId: null, patterns: [], color: '#38bdf8', badgeText: null, isExplicit: false };
  }

  function addCutoutShape(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ): void {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function renderStep2FocusHalos(ctx: CanvasRenderingContext2D, progress: number, lang: SimLang): void {
    const hi = getActiveHighlightContext(progress, lang);
    if (!hi.patterns || hi.patterns.length === 0) return;
    const matchedHbs = currentHitboxes.filter((hb) =>
      hi.patterns.some((pat) => hitboxMatchesPattern(hb.id, pat))
    );
    if (matchedHbs.length === 0) return;

    const pulse = 0.55 + 0.45 * Math.sin(globalTime * 5.5);
    const padBoost = hi.isExplicit ? 8 + 2 * Math.sin(globalTime * 5.5) : 5;

    // 1. Gentle spotlight cutout veil only when explicitly spotlighting a formula or component
    if (hi.isExplicit) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, LOGICAL_W, LOGICAL_H);
      matchedHbs.forEach((hb) => {
        const p = padBoost + 4;
        if (hb.shape === 'rect' && hb.w && hb.h) {
          addCutoutShape(ctx, hb.x - p, hb.y - p, hb.w + p * 2, hb.h + p * 2, 12);
        } else {
          const rr = hb.r + p;
          ctx.moveTo(hb.x + rr, hb.y);
          ctx.arc(hb.x, hb.y, rr, 0, Math.PI * 2);
        }
      });
      ctx.fillStyle = 'rgba(2, 6, 23, 0.24)';
      ctx.fill('evenodd');
      ctx.restore();
    }

    // 2. Clean Target Halos + Corner Brackets (no diagonal laser beams cluttering the diagram)
    matchedHbs.forEach((hb, idx) => {
      if (hb.id === selectedInspectId) return;
      ctx.save();
      ctx.strokeStyle = hi.color;
      ctx.globalAlpha = hi.isExplicit ? 0.6 + 0.35 * pulse : 0.3 + 0.2 * pulse;
      ctx.lineWidth = hi.isExplicit ? 2.6 : 1.8;
      ctx.setLineDash([6, 4]);
      ctx.lineDashOffset = -globalTime * 20;

      if (hb.shape === 'rect' && hb.w && hb.h) {
        const rx = hb.x - padBoost;
        const ry = hb.y - padBoost;
        const rw = hb.w + padBoost * 2;
        const rh = hb.h + padBoost * 2;
        drawRoundedRect(ctx, rx, ry, rw, rh, 10);
        ctx.stroke();

        if (hi.isExplicit) {
          ctx.setLineDash([]);
          ctx.globalAlpha = 0.95;
          ctx.lineWidth = 2.5;
          const bLen = Math.min(12, rw * 0.2, rh * 0.32);
          ctx.beginPath();
          ctx.moveTo(rx, ry + bLen); ctx.lineTo(rx, ry); ctx.lineTo(rx + bLen, ry);
          ctx.moveTo(rx + rw - bLen, ry); ctx.lineTo(rx + rw, ry); ctx.lineTo(rx + rw, ry + bLen);
          ctx.moveTo(rx, ry + rh - bLen); ctx.lineTo(rx, ry + rh); ctx.lineTo(rx + bLen, ry + rh);
          ctx.moveTo(rx + rw - bLen, ry + rh); ctx.lineTo(rx + rw, ry + rh); ctx.lineTo(rx + rw, ry + rh - bLen);
          ctx.stroke();
        }
      } else {
        const rr = hb.r + padBoost;
        ctx.beginPath();
        ctx.arc(hb.x, hb.y, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      if (hi.isExplicit && hi.badgeText && idx === 0) {
        const cleanBadge = hi.badgeText.replace(/^🔗\s*/, '');
        const cx = hb.shape === 'rect' && hb.w ? hb.x + hb.w / 2 : hb.x;
        const topY = hb.shape === 'rect' ? hb.y : hb.y - hb.r;
        ctx.save();
        ctx.font = '800 10px Nunito, Inter, sans-serif';
        const label = cleanBadge.length > 40 ? cleanBadge.slice(0, 38) + '…' : cleanBadge;
        const tw = Math.min(260, Math.max(96, ctx.measureText(label).width + 18));
        const bx = Math.max(8, Math.min(LOGICAL_W - tw - 8, cx - tw / 2));
        const by = topY > 36 ? topY - 28 : Math.min(LOGICAL_H - 36, (hb.shape === 'rect' && hb.h ? hb.y + hb.h : hb.y + hb.r) + 8);
        ctx.fillStyle = hi.color;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        drawRoundedRect(ctx, bx, by, tw, 20, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + tw / 2, by + 10.5, tw - 10);
        ctx.restore();
      }
    });
  }

  function getActiveClausesInfo(): {
    clauses: typeof step2Spec extends null ? never : NonNullable<typeof step2Spec>['clauses'];
    targetStage: number | null;
  } {
    if (!step2Spec) return { clauses: [], targetStage: null };
    const matched = step2Spec.clauses.filter((c) => c.stageIndex === stageIndex);
    if (matched.length > 0) {
      return { clauses: matched, targetStage: null };
    }
    return {
      clauses: step2Spec.clauses,
      targetStage: step2Spec.clauses[0]?.stageIndex ?? null,
    };
  }

  function computeRevealMask(_progress: number): string {
    if (!isFormulaMode || !step2Spec) return '';
    return `LOCK:${lockedClauseId || ''}|S:${stageIndex}|F:${focusedClauseId || ''}|V:${focusedVarSymbol || ''}|FT:${selectedFormulaTokenIdx ?? ''}|DONE:${stageCompletedOverlayShown ? '1' : '0'}`;
  }

  function focusClauseAndSeek(clauseId: string, varSymbol: string | null = null, autoPlay = true): void {
    if (!step2Spec) return;
    const cl = step2Spec.clauses.find((c) => c.id === clauseId);
    if (!cl) return;
    const changedClause = lockedClauseId !== cl.id;
    lockedClauseId = cl.id;
    focusedClauseId = varSymbol ? cl.id : null;
    focusedVarSymbol = varSymbol;
    selectedFormulaTokenIdx = null;
    selectedFormulaTokenHitboxes = null;
    selectedInspectId = null;
    selectedInspectCard = null;
    recordExplored(`focus:${cl.id}`);

    if (changedClause || stageIndex !== cl.stageIndex) {
      stageIndex = cl.stageIndex;
      subStep = 2;
      timelineTime = 0;
      stageTime = 0;
      stageCompletedOverlayShown = false;
      isPlaying = autoPlay;
      droppedItemIds = (mod.stages[stageIndex]?.trayItems || []).map((i) => i.id);
      firedMilestones.clear();
      lastSyncedStepIdx = -1;
      lastSyncedTokenMask = '';
      lastDwellStatusKey = '';
      refreshStageUI();
      refreshInspectUI();
    } else if (!varSymbol) {
      // Same locked formula clicked without varSymbol: toggle spotlight only, keep timeline
      refreshStageUI();
    }
    synth.pair();
    renderStep2FormulaDeck(true);
  }

  function getActiveDockClause(_progress: number) {
    if (!step2Spec) return null;
    if (lockedClauseId) {
      const locked = step2Spec.clauses.find((c) => c.id === lockedClauseId);
      if (locked) return locked;
    }
    return step2Spec.clauses[0] || null;
  }

  function snapshotDockResult(progress: number): { clauseId: string | null; result: string | null } {
    if (!isFormulaMode || !step2Spec) return { clauseId: null, result: null };
    const cl = getActiveDockClause(progress);
    if (!cl) return { clauseId: null, result: null };
    const ev = cl.evaluate(params, variantId, getLang());
    return { clauseId: cl.id, result: ev.result };
  }

  function triggerParamDeltaFeedback(
    prev: { clauseId: string | null; result: string | null },
    progress: number
  ): void {
    if (!isFormulaMode || !step2Spec) return;
    const cl =
      (prev.clauseId ? step2Spec.clauses.find((c) => c.id === prev.clauseId) : undefined) ||
      getActiveDockClause(progress);
    if (!cl) return;
    const lang = getLang();
    const ev = cl.evaluate(params, variantId, lang);

    if (prev.result && ev.result !== prev.result) {
      deltaBannerText = `${prev.result}  ➔  ${ev.result}`;
      if (deltaBannerTimer) clearTimeout(deltaBannerTimer);
      deltaBannerTimer = setTimeout(() => {
        deltaBannerText = null;
        const el = document.getElementById('sim60DeltaBanner');
        if (el) el.classList.add('hidden');
      }, 6500);
    }

    // Burst glowing sparks onto Canvas hitboxes linked to the altered formula
    const pats = cl.linkedHitboxes || [];
    const matched = currentHitboxes.filter((hb) =>
      pats.some((p) => hitboxMatchesPattern(hb.id, p))
    );
    matched.slice(0, 6).forEach((hb) => {
      const cx = hb.shape === 'rect' && hb.w ? hb.x + hb.w / 2 : hb.x;
      const cy = hb.shape === 'rect' && hb.h ? hb.y + hb.h / 2 : hb.y;
      spawnParticles(cx, cy, '#38bdf8', 10, 125);
    });
  }

  function applyStep2ParamValue(key: string, rawVal: number, fromInlineDrag = false): boolean {
    if (!isFormulaMode || !step2Spec) return false;
    const spec = step2Spec.sliders.find((s) => s.key === key);
    if (!spec) return false;

    const clamped = Math.max(spec.min, Math.min(spec.max, rawVal));
    const snapped = Number(
      (Math.round((clamped - spec.min) / spec.step) * spec.step + spec.min).toFixed(6)
    );
    const nextVal = Math.max(spec.min, Math.min(spec.max, snapped));
    if (params[key] === nextVal) return false;

    const curDur = getStageDuration(getCurStage());
    const curProg = curDur > 0 ? Math.max(0, Math.min(1, stageTime / curDur)) : 1;
    const prevSnap = snapshotDockResult(curProg);

    params[key] = nextVal;
    activePresetId = null;
    document.querySelectorAll<HTMLButtonElement>('.sim60-step2-preset').forEach((other) => {
      other.className =
        'sim60-step2-preset px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap bg-slate-800 text-slate-200 hover:bg-slate-700';
    });

    const lang = getLang();
    const formatted = spec.formatValue
      ? spec.formatValue(nextVal, lang)
      : nextVal.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
    const sliderEl = document.getElementById(`sim60Slider_${key}`) as HTMLInputElement | null;
    if (sliderEl) sliderEl.value = String(nextVal);
    const valEl = document.getElementById(`sim60SliderVal_${key}`);
    if (valEl) valEl.textContent = `${formatted} ${t(spec.unit, lang)}`;

    recordExplored(`slider:${key}`);
    triggerParamDeltaFeedback(prevSnap, curProg);
    checkLabChallengeCompletion();

    if (fromInlineDrag) {
      updateFormulaValuesInPlace(curProg);
    } else {
      renderStep2FormulaDeck(true);
    }
    return true;
  }

  function syncExtrasDrawerDOM(): void {
    const panels: Array<{ key: 'chart' | 'challenge' | 'example'; id: string }> = [
      { key: 'chart', id: 'sim60ExtraPanel_chart' },
      { key: 'challenge', id: 'sim60ExtraPanel_challenge' },
      { key: 'example', id: 'sim60ExtraPanel_example' },
    ];
    panels.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) el.classList.toggle('hidden', activeExtraTab !== p.key);
    });
    document.querySelectorAll<HTMLButtonElement>('.sim60-extra-tab-btn').forEach((btn) => {
      const key = btn.dataset.extraTab as 'chart' | 'challenge' | 'example' | undefined;
      const isAct = key === activeExtraTab;
      btn.className = `sim60-extra-tab-btn px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer transition-colors flex items-center gap-1.5 ${
        isAct
          ? 'bg-sky-500 text-slate-950 shadow-sm'
          : 'bg-slate-900/90 hover:bg-slate-800 text-slate-300 border border-white/10'
      }`;
    });
    const badge = document.getElementById('sim60ChallengeSolvedBadge');
    if (badge) {
      badge.classList.toggle('hidden', solvedChallengeIds.size === 0);
    }
  }

  function checkLabChallengeCompletion(): void {
    if (!isFormulaMode) return;
    const challenges = getSimChallenges(mod.simType);
    if (challenges.length === 0) return;
    const cur = challenges[activeChallengeIdx % challenges.length];
    if (!cur) return;
    const isNowSolved = cur.check(params, variantId);
    if (isNowSolved && !solvedChallengeIds.has(cur.id)) {
      solvedChallengeIds.add(cur.id);
      recordExplored(`challenge:${cur.id}`);
      synth.complete();
      spawnParticles(LOGICAL_W * 0.5, LOGICAL_H * 0.45, '#22c55e', 28, 210);
      spawnParticles(LOGICAL_W * 0.5, LOGICAL_H * 0.45, '#facc15', 18, 170);
      activeExtraTab = 'challenge';
      syncExtrasDrawerDOM();
      renderLabChallengeBox();
    } else if (isNowSolved || solvedChallengeIds.has(cur.id)) {
      syncExtrasDrawerDOM();
      renderLabChallengeBox();
    }
  }

  function renderLabChallengeBox(): void {
    if (!isFormulaMode) return;
    const box = document.getElementById('sim60LabChallengeBox');
    if (!box) return;
    const challenges = getSimChallenges(mod.simType);
    if (challenges.length === 0) {
      box.innerHTML = '';
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    const lang = getLang();
    const cur = challenges[activeChallengeIdx % challenges.length];
    const solved = cur.check(params, variantId);
    if (solved) solvedChallengeIds.add(cur.id);

    box.innerHTML = `
      <div class="rounded-xl border transition-all px-3.5 py-2.5 space-y-1.5 ${
        solved
          ? 'border-emerald-400/60 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
          : 'border-violet-400/40 bg-violet-500/10'
      }">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-sm shrink-0">${solved ? '🏆' : '🧪'}</span>
            <span class="text-[11px] font-black uppercase tracking-wider truncate ${
              solved ? 'text-emerald-300' : 'text-violet-300'
            }">${escapeHtml(t(cur.title, lang))}</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="sim60ChallengeHintBtn" class="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10.5px] font-bold text-slate-200 cursor-pointer">
              💡 ${lang === 'en' ? 'Hint' : 'Gợi ý'}
            </button>
            ${
              challenges.length > 1
                ? `<button type="button" id="sim60ChallengeNextBtn" class="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10.5px] font-bold text-sky-300 cursor-pointer">
                    ${lang === 'en' ? 'Next' : 'Đổi'} ↻
                  </button>`
                : ''
            }
          </div>
        </div>
        <div class="text-xs font-bold text-white leading-snug">
          ${escapeHtml(t(cur.prompt, lang))}
        </div>
        ${
          challengeHintOpen
            ? `<div class="text-[11px] text-amber-200 bg-slate-950/60 rounded-lg px-2.5 py-1.5 border border-amber-400/30">
                💡 ${escapeHtml(t(cur.hint, lang))}
              </div>`
            : ''
        }
        ${
          solved
            ? `<div class="text-[11px] font-extrabold text-emerald-300 flex items-center gap-1.5 pt-0.5">
                <span>✓</span>
                <span>${
                  lang === 'en'
                    ? 'Target achieved! Notice how the Canvas and formula locked together.'
                    : 'Chuẩn xác! Bạn vừa tự điều khiển mô phỏng khớp với công thức!'
                }</span>
              </div>`
            : ''
        }
      </div>
    `;

    const hintBtn = document.getElementById('sim60ChallengeHintBtn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        challengeHintOpen = !challengeHintOpen;
        renderLabChallengeBox();
      });
    }
    const nextBtn = document.getElementById('sim60ChallengeNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activeChallengeIdx = (activeChallengeIdx + 1) % challenges.length;
        challengeHintOpen = false;
        const nextCh = challenges[activeChallengeIdx];
        if (nextCh?.focusClauseId) {
          focusClauseAndSeek(nextCh.focusClauseId, null);
        }
        renderLabChallengeBox();
      });
    }
  }

  function buildInteractiveSymbolicHtml(
    c: NonNullable<typeof step2Spec>['clauses'][number],
    lang: SimLang,
    compact = false
  ): string {
    const tokens: Step2FormulaToken[] | null = getClauseTokens(c.id, params, variantId, lang);
    if (!tokens || tokens.length === 0) {
      return `
        <div class="font-mono ${compact ? 'text-xs' : 'text-sm sm:text-base'} font-bold text-amber-300 tracking-wide leading-relaxed">
          ${escapeHtml(c.symbolic)}
        </div>
      `;
    }

    const tokensHtml = tokens
      .map((tok, tIdx) => {
        if (tok.kind === 'op') {
          return `<span class="text-slate-300 font-semibold whitespace-pre-wrap">${escapeHtml(tok.text)}</span>`;
        }
        const col = tok.color || '#38bdf8';
        const hbAttr = tok.hitboxIds && tok.hitboxIds.length > 0 ? escapeHtml(tok.hitboxIds.join(',')) : '';
        const hintStr = tok.hint ? escapeHtml(t(tok.hint, lang)) : '';
        const isSelected = !compact && selectedFormulaTokenIdx === tIdx;
        if (tok.kind === 'param' && tok.paramKey) {
          return `<span data-token-idx="${tIdx}" data-clause-id="${c.id}" data-param-key="${escapeHtml(
            tok.paramKey
          )}" data-hitboxes="${hbAttr}" data-color="${col}" data-hint="${hintStr}" class="sim60-inline-param inline-flex items-center gap-1 ${
            compact ? 'px-1.5 py-0.5 text-xs' : 'px-2.5 py-1 text-xs sm:text-sm'
          } mx-0.5 rounded-lg font-mono font-black cursor-pointer select-none transition-all duration-300 hover:scale-105 border border-dashed ${
            isSelected ? 'ring-2 ring-amber-300 scale-105' : ''
          }" style="color:${col}; border-color:${col}; background:rgba(255,255,255,0.07);" title="${hintStr}"><span>${escapeHtml(
            tok.text
          )}</span>${compact ? '' : '<span class="text-[10px] opacity-80">⇄</span>'}</span>`;
        }
        return `<button type="button" data-token-idx="${tIdx}" data-clause-id="${c.id}" data-hitboxes="${hbAttr}" data-color="${col}" data-hint="${hintStr}" class="sim60-token-var inline-flex items-center gap-1 ${
          compact ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-xs sm:text-sm'
        } mx-0.5 rounded-lg font-mono font-extrabold cursor-pointer transition-all duration-300 hover:brightness-125 border-b-2 ${
          isSelected ? 'ring-2 ring-amber-300 scale-105' : ''
        }" style="color:${col}; border-bottom-color:${col}; background:rgba(255,255,255,0.05);" title="${hintStr}">${escapeHtml(
          tok.text
        )}</button>`;
      })
      .join('');

    if (compact) {
      return `<div class="flex flex-wrap items-center gap-y-1 leading-snug">${tokensHtml}</div>`;
    }

    return `
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-y-1.5 leading-relaxed">
          ${tokensHtml}
        </div>
        <div id="sim60TokenHint" data-default-hint="" class="hidden text-[11px] font-medium text-amber-200"></div>
      </div>
    `;
  }

  function buildInteractiveChartSvgInner(
    spec: Step2ClauseChartSpec,
    lang: SimLang
  ): string {
    const W = 320;
    const H = 96;
    const padL = 10;
    const padR = 10;
    const padT = 12;
    const padB = 18;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const stepsCount = Math.max(2, Math.round((spec.maxX - spec.minX) / spec.step));
    const xs: number[] = [];
    for (let i = 0; i <= stepsCount; i++) {
      xs.push(spec.minX + i * spec.step);
    }

    let minY = Infinity;
    let maxY = -Infinity;
    spec.series.forEach((sr) => {
      xs.forEach((x) => {
        const y = sr.fn(x, params, variantId);
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      });
    });
    if (typeof spec.thresholdY === 'number') {
      minY = Math.min(minY, spec.thresholdY);
      maxY = Math.max(maxY, spec.thresholdY);
    }
    if (!Number.isFinite(minY) || !Number.isFinite(maxY) || maxY <= minY) {
      minY = 0;
      maxY = 10;
    }
    const spanY = maxY - minY;
    const yLo = minY - spanY * 0.08;
    const yHi = maxY + spanY * 0.08;

    const toSvgX = (x: number) =>
      padL + ((x - spec.minX) / Math.max(1e-6, spec.maxX - spec.minX)) * plotW;
    const toSvgY = (y: number) =>
      padT + plotH - ((y - yLo) / Math.max(1e-6, yHi - yLo)) * plotH;

    const rawCur = Number(params[spec.paramKey]);
    const curX = Math.max(
      spec.minX,
      Math.min(spec.maxX, Number.isFinite(rawCur) ? rawCur : spec.minX)
    );
    const curSvgX = toSvgX(curX);

    const thresholdSvg =
      typeof spec.thresholdY === 'number'
        ? `<line x1="${padL}" y1="${toSvgY(spec.thresholdY).toFixed(1)}" x2="${W - padR}" y2="${toSvgY(
            spec.thresholdY
          ).toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />`
        : '';

    const seriesSvg = spec.series
      .map((sr) => {
        const pts = xs
          .map((x) => `${toSvgX(x).toFixed(1)},${toSvgY(sr.fn(x, params, variantId)).toFixed(1)}`)
          .join(' ');
        const curY = sr.fn(curX, params, variantId);
        const cy = toSvgY(curY);
        return `
          <polyline fill="none" stroke="${sr.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
          <circle cx="${curSvgX.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="${sr.color}" stroke="#0f172a" stroke-width="1.5" />
        `;
      })
      .join('');

    const legendHtml = spec.series
      .map((sr) => {
        const val = sr.fn(curX, params, variantId);
        return `<span class="inline-flex items-center gap-1 text-[10.5px] font-bold" style="color:${sr.color}">
          <span class="w-2 h-2 rounded-full" style="background:${sr.color}"></span>
          <span>${escapeHtml(t(sr.label, lang))}: ${escapeHtml(spec.formatY(val, lang))}</span>
        </span>`;
      })
      .join('');

    return `
      <svg id="sim60ChartSvg" data-param-key="${escapeHtml(spec.paramKey)}" data-min-x="${spec.minX}" data-max-x="${spec.maxX}" data-step="${spec.step}" viewBox="0 0 ${W} ${H}" class="w-full h-24 cursor-ew-resize select-none touch-none block">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#334155" stroke-width="1" />
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#334155" stroke-width="1" />
        ${thresholdSvg}
        <line x1="${curSvgX.toFixed(1)}" y1="${padT}" x2="${curSvgX.toFixed(1)}" y2="${H - padB}" stroke="#f8fafc" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.65" />
        ${seriesSvg}
        <text x="${padL}" y="${H - 4}" fill="#94a3b8" font-size="9" font-weight="700">${
          spec.formatX ? spec.formatX(spec.minX, lang) : spec.minX
        }</text>
        <text x="${W - padR}" y="${H - 4}" text-anchor="end" fill="#94a3b8" font-size="9" font-weight="700">${
          spec.formatX ? spec.formatX(spec.maxX, lang) : spec.maxX
        }</text>
        <text x="${curSvgX.toFixed(1)}" y="${H - 4}" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="800">${
          spec.formatX ? spec.formatX(curX, lang) : curX
        }</text>
      </svg>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">${legendHtml}</div>
    `;
  }

  function buildInteractiveChartHtml(
    c: NonNullable<typeof step2Spec>['clauses'][number],
    lang: SimLang
  ): string {
    const spec = getClauseChartSpec(c.id);
    if (!spec) return '';
    return `
      <div class="rounded-xl border border-white/10 bg-slate-950/75 p-3 space-y-1.5">
        <div class="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-300">
          <span>📈 ${escapeHtml(t(spec.title, lang))}</span>
          <span class="text-[10px] text-sky-400 font-extrabold">${
            lang === 'en' ? 'Drag graph ⇄' : 'Kéo trên đồ thị ⇄'
          }</span>
        </div>
        <div id="sim60ChartContainer">
          ${buildInteractiveChartSvgInner(spec, lang)}
        </div>
      </div>
    `;
  }

  function formatSymbolicLinesHtml(symbolic: string, sizeClass = 'text-[15px] sm:text-base'): string {
    const parts = symbolic
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length <= 1) {
      return `<div class="font-mono ${sizeClass} font-black text-amber-300 tracking-wide leading-snug">${escapeHtml(symbolic)}</div>`;
    }
    return `<div class="space-y-1">${parts
      .map(
        (part) =>
          `<div class="font-mono ${sizeClass} font-black text-amber-300 tracking-wide leading-snug">${escapeHtml(part)}</div>`
      )
      .join('')}</div>`;
  }

  function updateFormulaValuesInPlace(progress: number): void {
    if (!isFormulaMode || !step2Spec) return;
    const activeClause = getActiveDockClause(progress);
    if (!activeClause) return;
    const lang = getLang();
    const ev = activeClause.evaluate(params, variantId, lang);

    const resEl = document.getElementById('sim60FormulaResult');
    if (resEl) resEl.textContent = `= ${ev.result}`;
    const bioEl = document.getElementById('sim60FormulaBioLink');
    if (bioEl) bioEl.textContent = ev.bioLink;

    const deltaEl = document.getElementById('sim60DeltaBanner');
    if (deltaEl) {
      if (deltaBannerText) {
        deltaEl.textContent = `(${deltaBannerText})`;
        deltaEl.className = 'text-[11px] font-bold text-amber-300 tabular-nums';
      } else {
        deltaEl.className = 'hidden';
      }
    }

    const tokens = getClauseTokens(activeClause.id, params, variantId, lang);
    if (tokens) {
      tokens.forEach((tok, idx) => {
        if (tok.kind === 'param') {
          document.querySelectorAll<HTMLElement>(`.sim60-inline-param[data-token-idx="${idx}"]`).forEach((el) => {
            const txtSpan = el.querySelector('span');
            if (txtSpan) txtSpan.textContent = tok.text;
          });
        } else if (tok.kind === 'var') {
          document.querySelectorAll<HTMLElement>(`.sim60-token-var[data-token-idx="${idx}"]`).forEach((el) => {
            el.textContent = tok.text;
          });
        }
      });
    }

    const chartCont = document.getElementById('sim60ChartContainer');
    const chartSpec = getClauseChartSpec(activeClause.id);
    if (chartCont && chartSpec) {
      chartCont.innerHTML = buildInteractiveChartSvgInner(chartSpec, lang);
      bindChartDragEvents();
    }

    syncLiveTelemetryAndStepsDOM(progress);
  }

  function bindChartDragEvents(): void {
    const svgEl = document.getElementById('sim60ChartSvg') as SVGSVGElement | null;
    if (!svgEl) return;
    const paramKey = svgEl.dataset.paramKey || '';
    const minX = Number(svgEl.dataset.minX);
    const maxX = Number(svgEl.dataset.maxX);
    if (!paramKey || !Number.isFinite(minX) || !Number.isFinite(maxX)) return;

    const applyClientX = (clientX: number) => {
      const rect = svgEl.getBoundingClientRect();
      if (rect.width <= 0) return;
      const padFracL = 10 / 320;
      const padFracR = 10 / 320;
      const rel = (clientX - rect.left) / rect.width;
      const norm = Math.max(0, Math.min(1, (rel - padFracL) / (1 - padFracL - padFracR)));
      const rawVal = minX + norm * (maxX - minX);
      applyStep2ParamValue(paramKey, rawVal, true);
    };

    svgEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      isInlineScrubbing = true;
      applyClientX(e.clientX);
      const onMove = (ev: PointerEvent) => applyClientX(ev.clientX);
      const onUp = () => {
        isInlineScrubbing = false;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        renderStep2FormulaDeck(true);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  }

  function updateLaserTetherBridge(progress: number, lang: SimLang): void {
    const svg = document.getElementById('sim60LaserBridge') as SVGSVGElement | null;
    const grid = document.getElementById('sim60Step2Grid');
    const canvas = document.getElementById('dna-sim-canvas') as HTMLCanvasElement | null;
    if (!svg || !grid || !canvas) return;

    const gridRect = grid.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    if (gridRect.width <= 0 || canvasRect.width <= 0 || canvasRect.height <= 0) {
      if (lastLaserKey !== 'none') {
        svg.innerHTML = '';
        lastLaserKey = 'none';
      }
      return;
    }

    let sourceEl: HTMLElement | null = null;
    let targetPatterns: string[] = [];
    let color = '#f59e0b';
    let reverseDir = false;

    if (activeTetherSourceEl && document.body.contains(activeTetherSourceEl) && activeTetherHitboxes?.length) {
      sourceEl = activeTetherSourceEl;
      targetPatterns = activeTetherHitboxes;
      color = activeTetherColor;
    } else if (hoveredInspectId) {
      const match = findMatchedFormulaForHitbox(hoveredInspectId);
      if (match) {
        const matchedToken = Array.from(
          document.querySelectorAll<HTMLElement>('#sim60ActiveFormulaCard .sim60-token-var')
        ).find((tok) => {
          const r = tok.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return false;
          const raw = tok.dataset.hitboxes || '';
          const pats = raw ? raw.split(',').filter(Boolean) : [];
          return pats.some((p) => hitboxMatchesPattern(hoveredInspectId!, p));
        });
        const chipEl = match.varChip
          ? document.querySelector<HTMLElement>(
              `.sim60-var-chip[data-clause-id="${match.clause.id}"][data-var-sym="${match.varChip.symbol}"]`
            )
          : null;
        sourceEl =
          matchedToken ||
          chipEl ||
          document.querySelector<HTMLElement>('#sim60ActiveFormulaCard');
        targetPatterns = [hoveredInspectId];
        color = matchedToken?.dataset.color || match.varChip?.color || '#38bdf8';
        reverseDir = true;
      }
    } else if (selectedFormulaTokenIdx !== null && selectedFormulaTokenHitboxes?.length) {
      sourceEl = document.querySelector<HTMLElement>(
        `#sim60ActiveFormulaCard [data-token-idx="${selectedFormulaTokenIdx}"]`
      );
      targetPatterns = selectedFormulaTokenHitboxes;
      color = selectedFormulaTokenColor;
    } else {
      const hi = getActiveHighlightContext(progress, lang);
      if (hi.isExplicit && hi.patterns.length > 0) {
        if (focusedVarSymbol && hi.clauseId) {
          sourceEl = document.querySelector<HTMLElement>(
            `.sim60-var-chip[data-clause-id="${hi.clauseId}"][data-var-sym="${focusedVarSymbol}"]`
          );
        }
        if (!sourceEl) {
          sourceEl =
            document.querySelector<HTMLElement>('#sim60ActiveFormulaCard .sim60-spot-clause') ||
            document.querySelector<HTMLElement>('#sim60ActiveFormulaCard');
        }
        targetPatterns = hi.patterns;
        color = hi.color;
      } else if (hi.patterns.length > 0 && gridRect.width >= 900) {
        // On side-by-side desktop view, connect the currently synced formula symbol directly to Canvas
        const activeCl = getActiveDockClause(progress);
        if (activeCl) {
          const tl = getStep2Timeline(activeCl, getCurStage(), lang);
          const snap = evalStep2Timeline(tl, timelineTime);
          if (!isPlaying || snap.isDwelling) {
            const syncedIdxs = getSyncedTokenIndices(activeCl, snap.activeStepIdx, tl.steps, lang);
            for (const ti of syncedIdxs) {
              const tokEl = document.querySelector<HTMLElement>(
                `#sim60ActiveFormulaCard [data-token-idx="${ti}"]`
              );
              const rawHb = tokEl?.dataset.hitboxes || '';
              if (tokEl && rawHb) {
                sourceEl = tokEl;
                targetPatterns = rawHb.split(',').filter(Boolean);
                color = tokEl.dataset.color || hi.color;
                break;
              }
            }
          }
        }
      }
    }

    if (!sourceEl || targetPatterns.length === 0) {
      if (lastLaserKey !== 'none') {
        svg.innerHTML = '';
        lastLaserKey = 'none';
      }
      return;
    }

    const matchedHbs = currentHitboxes.filter((hb) =>
      targetPatterns.some((pat) => hitboxMatchesPattern(hb.id, pat))
    );
    if (matchedHbs.length === 0) {
      if (lastLaserKey !== 'none') {
        svg.innerHTML = '';
        lastLaserKey = 'none';
      }
      return;
    }

    const hb = matchedHbs[0];
    const hbCxLogical = hb.shape === 'rect' && hb.w ? hb.x + hb.w / 2 : hb.x;
    const hbCyLogical = hb.shape === 'rect' && hb.h ? hb.y + hb.h / 2 : hb.y;
    const tx = canvasRect.left - gridRect.left + (hbCxLogical / LOGICAL_W) * canvasRect.width;
    const ty = canvasRect.top - gridRect.top + (hbCyLogical / LOGICAL_H) * canvasRect.height;

    const srcRect = sourceEl.getBoundingClientRect();
    if (srcRect.width <= 0 || srcRect.height <= 0) {
      if (lastLaserKey !== 'none') {
        svg.innerHTML = '';
        lastLaserKey = 'none';
      }
      return;
    }
    const isStacked = srcRect.left < canvasRect.right - 20;
    const sx = isStacked
      ? srcRect.left - gridRect.left + srcRect.width * 0.5
      : srcRect.left - gridRect.left - 4;
    const sy = isStacked
      ? srcRect.top - gridRect.top - 2
      : srcRect.top - gridRect.top + srcRect.height * 0.5;

    const key = `${Math.round(sx)},${Math.round(sy)}->${Math.round(tx)},${Math.round(ty)}:${color}:${reverseDir}`;
    if (key === lastLaserKey) return;
    lastLaserKey = key;

    const dx = tx - sx;
    const dy = ty - sy;
    const cp1x = isStacked ? sx : sx + dx * 0.42;
    const cp1y = isStacked ? sy - Math.min(70, Math.abs(dy) * 0.4) : sy - 18;
    const cp2x = isStacked ? tx : tx - dx * 0.35;
    const cp2y = isStacked ? ty + Math.min(70, Math.abs(dy) * 0.4) : ty - 18;
    const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(
      1
    )}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;

    svg.innerHTML = `
      <path d="${d}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" opacity="0.18" />
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 5" opacity="0.92">
        <animate attributeName="stroke-dashoffset" from="${reverseDir ? '-22' : '22'}" to="0" dur="0.75s" repeatCount="indefinite" />
      </path>
      <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="${color}" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="7" fill="none" stroke="${color}" stroke-width="2" opacity="0.9">
        <animate attributeName="r" values="5;10;5" dur="1.1s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.95;0.35;0.95" dur="1.1s" repeatCount="indefinite" />
      </circle>
      <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.5" fill="${color}" />
    `;
  }

  function buildStepsBreakdownHtml(
    c: NonNullable<typeof step2Spec>['clauses'][number],
    _ev: { substituted: string; result: string; bioLink: string; steps?: string[] },
    _progress: number,
    _targetStage: number | null,
    lang: SimLang
  ): string {
    const tl = getStep2Timeline(c, getCurStage(), lang);
    const snap = evalStep2Timeline(tl, timelineTime);

    return `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <span>${lang === 'en' ? 'Steps' : 'Các bước'}</span>
          <span id="sim60StepDwellBadge" class="text-[10.5px] font-extrabold normal-case ${
            snap.isDwelling
              ? 'text-amber-300'
              : snap.done
              ? 'text-emerald-300'
              : 'text-sky-300'
          }">${
            snap.isDwelling
              ? lang === 'en'
                ? `⏸ Pause ${snap.dwellRemainingSec.toFixed(1)}s`
                : `⏸ Nghỉ ${snap.dwellRemainingSec.toFixed(1)}s`
              : snap.done
              ? lang === 'en'
                ? '✓ Complete'
                : '✓ Hoàn tất'
              : `${lang === 'en' ? 'Step' : 'Bước'} ${snap.activeStepIdx + 1}/${tl.stepCount}`
          }</span>
        </div>
        <div class="rounded-xl border border-white/10 bg-slate-950/70 overflow-hidden divide-y divide-white/10">
          ${tl.steps
            .map((st, sIdx) => {
              const isLive = !snap.done && sIdx === snap.activeStepIdx;
              const isDone = snap.done || sIdx < snap.activeStepIdx;
              const isDwellHere = isLive && snap.isDwelling;
              const fillPct = isDone ? 100 : isLive ? Math.round(snap.stepProgress * 100) : 0;
              return `
            <button type="button" data-step-clause="${c.id}" data-step-idx="${sIdx}" class="sim60-step-btn w-full text-left relative overflow-hidden flex items-start gap-2.5 px-3 py-2.5 text-[12.5px] leading-relaxed cursor-pointer transition-colors ${
                isDwellHere
                  ? 'bg-amber-500/20 text-amber-50 border-l-4 border-amber-400'
                  : isLive
                  ? 'bg-sky-500/20 text-white border-l-4 border-sky-400'
                  : isDone
                  ? 'text-slate-200 hover:bg-white/5 border-l-4 border-emerald-500/40'
                  : 'text-slate-400 hover:bg-white/5 border-l-4 border-transparent'
              }">
              <span class="sim60-step-num shrink-0 w-5 h-5 rounded-full font-bold text-[11px] flex items-center justify-center mt-0.5 tabular-nums ${
                isDwellHere
                  ? 'bg-amber-400 text-slate-950'
                  : isLive
                  ? 'bg-sky-400 text-slate-950'
                  : isDone
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-white/10 text-slate-300'
              }">${isDone ? '✓' : sIdx + 1}</span>
              <span class="font-semibold tabular-nums flex-1">${escapeHtml(st)}</span>
              <span class="sim60-step-fill absolute left-0 bottom-0 h-0.5 transition-all duration-75 ${
                isDwellHere ? 'bg-amber-400' : 'bg-sky-400'
              }" style="width:${fillPct}%"></span>
            </button>
          `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function syncFormulaHoverClasses(): void {
    if (!isFormulaMode) return;
    document.querySelectorAll<HTMLButtonElement>('.sim60-dock-clause-tab').forEach((tabEl) => {
      const cid = tabEl.dataset.dockClause || '';
      const isHoverHit = canvasHoverClauseId === cid;
      tabEl.classList.toggle('ring-2', isHoverHit);
      tabEl.classList.toggle('ring-sky-300', isHoverHit);
    });
    document.querySelectorAll<HTMLButtonElement>('.sim60-var-chip').forEach((btn) => {
      const cid = btn.dataset.clauseId || '';
      const sym = btn.dataset.varSym || '';
      const isHoverHit =
        canvasHoverClauseId === cid && (!canvasHoverVarSym || canvasHoverVarSym === sym);
      btn.classList.toggle('ring-1', isHoverHit);
      btn.classList.toggle('ring-sky-300', isHoverHit);
    });
    document.querySelectorAll<HTMLElement>('.sim60-token-var, .sim60-inline-param').forEach((tok) => {
      const raw = tok.dataset.hitboxes || '';
      const pats = raw ? raw.split(',').filter(Boolean) : [];
      const isHit =
        !!hoveredInspectId && pats.some((p) => hitboxMatchesPattern(hoveredInspectId!, p));
      tok.classList.toggle('ring-2', isHit);
      tok.classList.toggle('ring-sky-300', isHit);
    });
  }

  function syncTokenAutoHighlight(
    cl: NonNullable<typeof step2Spec>['clauses'][number],
    snap: Step2TimelineSnap,
    tl: Step2TimelineSpec,
    lang: SimLang
  ): void {
    const syncedIdxs = getSyncedTokenIndices(cl, snap.activeStepIdx, tl.steps, lang);
    const mask = `${cl.id}|${syncedIdxs.join(',')}|S:${selectedFormulaTokenIdx ?? ''}|D:${snap.isDwelling ? '1' : '0'}`;
    if (mask === lastSyncedTokenMask) return;
    lastSyncedTokenMask = mask;

    const syncedSet = new Set(syncedIdxs);
    document.querySelectorAll<HTMLElement>('.sim60-token-var, .sim60-inline-param').forEach((el) => {
      const idx = Number(el.dataset.tokenIdx);
      const isSel = selectedFormulaTokenIdx === idx;
      const isSync = syncedSet.has(idx);
      const active = isSel || isSync;
      const col = el.dataset.color || '#38bdf8';

      if (isSel) {
        el.style.background = `${col}38`;
        el.style.boxShadow = `0 0 0 2px #fde047, 0 0 18px ${col}99`;
        el.classList.add('scale-105');
      } else if (isSync) {
        el.style.background = `${col}2e`;
        el.style.boxShadow = snap.isDwelling
          ? `0 0 0 2px #fbbf24, 0 0 16px rgba(251,191,36,0.75)`
          : `0 0 0 1.5px ${col}, 0 0 14px ${col}80`;
        el.classList.add('scale-105');
      } else {
        el.style.background = el.classList.contains('sim60-inline-param')
          ? 'rgba(255,255,255,0.07)'
          : 'rgba(255,255,255,0.04)';
        el.style.boxShadow = 'none';
        el.classList.remove('scale-105');
      }
      el.style.opacity = active || selectedFormulaTokenIdx === null ? '1' : '0.68';
    });
  }

  function syncLiveTelemetryAndStepsDOM(progress: number): void {
    if (!isFormulaMode || !step2Spec) return;
    const lang = getLang();
    const cl = getActiveDockClause(progress);
    if (!cl) return;

    const tl = getStep2Timeline(cl, getCurStage(), lang);
    const snap = evalStep2Timeline(tl, timelineTime);

    syncTokenAutoHighlight(cl, snap, tl, lang);

    const dwellBadge = document.getElementById('sim60StepDwellBadge');
    const dwellKey = `${snap.done ? 'DONE' : snap.isDwelling ? 'DW' : 'MV'}:${snap.activeStepIdx}:${
      snap.isDwelling ? snap.dwellRemainingSec.toFixed(1) : ''
    }`;
    if (dwellBadge && dwellKey !== lastDwellStatusKey) {
      lastDwellStatusKey = dwellKey;
      dwellBadge.className = `text-[10.5px] font-extrabold normal-case tabular-nums ${
        snap.isDwelling ? 'text-amber-300' : snap.done ? 'text-emerald-300' : 'text-sky-300'
      }`;
      dwellBadge.textContent = snap.isDwelling
        ? lang === 'en'
          ? `⏸ Pause ${snap.dwellRemainingSec.toFixed(1)}s`
          : `⏸ Nghỉ ${snap.dwellRemainingSec.toFixed(1)}s`
        : snap.done
        ? lang === 'en'
          ? '✓ Complete'
          : '✓ Hoàn tất'
        : `${lang === 'en' ? 'Step' : 'Bước'} ${snap.activeStepIdx + 1}/${tl.stepCount}`;
    }

    const stepBadge = document.getElementById('sim60SubStepBadge');
    if (stepBadge && (snap.activeStepIdx !== lastSyncedStepIdx || snap.isDwelling !== lastSyncedIsDwelling)) {
      lastSyncedStepIdx = snap.activeStepIdx;
      lastSyncedIsDwelling = snap.isDwelling;
      if (stageCompletedOverlayShown || snap.done) {
        stepBadge.className = 'text-[11px] font-bold text-emerald-400 whitespace-nowrap';
        stepBadge.textContent = lang === 'en' ? '✓ Finished — Tap Next' : '✓ Hoàn tất — Bấm Tiếp theo';
      } else if (!isPlaying) {
        stepBadge.className = 'text-[11px] font-bold text-amber-300 whitespace-nowrap';
        stepBadge.textContent = lang === 'en' ? '⏸ Paused' : '⏸ Đang tạm dừng';
      } else if (snap.isDwelling) {
        stepBadge.className = 'text-[11px] font-bold text-amber-300 whitespace-nowrap';
        stepBadge.textContent =
          lang === 'en'
            ? `⏸ Pause between steps (${snap.activeStepIdx + 1}/${tl.stepCount})`
            : `⏸ Nghỉ chuyển bước (${snap.activeStepIdx + 1}/${tl.stepCount})`;
      } else {
        stepBadge.className = 'text-[11px] font-bold text-sky-400 whitespace-nowrap';
        stepBadge.textContent =
          lang === 'en'
            ? `Step ${snap.activeStepIdx + 1}/${tl.stepCount}`
            : `Đang chạy · Bước ${snap.activeStepIdx + 1}/${tl.stepCount}`;
      }
    }

    const stepBtns = document.querySelectorAll<HTMLButtonElement>('.sim60-step-btn');
    if (stepBtns.length === 0) return;

    stepBtns.forEach((btn) => {
      const sIdx = Number(btn.dataset.stepIdx) || 0;
      const isLive = !snap.done && sIdx === snap.activeStepIdx;
      const isDone = snap.done || sIdx < snap.activeStepIdx;
      const isDwellHere = isLive && snap.isDwelling;
      const fillPct = isDone ? 100 : isLive ? Math.round(snap.stepProgress * 100) : 0;

      const fillEl = btn.querySelector<HTMLElement>('.sim60-step-fill');
      if (fillEl) {
        fillEl.style.width = `${fillPct}%`;
        fillEl.className = `sim60-step-fill absolute left-0 bottom-0 h-0.5 transition-all duration-75 ${
          isDwellHere ? 'bg-amber-400' : 'bg-sky-400'
        }`;
      }

      const stateChar = isDwellHere ? 'W' : isLive ? 'L' : isDone ? 'D' : 'P';
      const prevState = btn.dataset.stepState || '';
      if (prevState !== stateChar) {
        btn.dataset.stepState = stateChar;
        const numEl = btn.querySelector<HTMLElement>('.sim60-step-num');
        btn.className = `sim60-step-btn w-full text-left relative overflow-hidden flex items-start gap-2.5 px-3 py-2.5 text-[12.5px] leading-relaxed cursor-pointer transition-colors ${
          isDwellHere
            ? 'bg-amber-500/20 text-amber-50 border-l-4 border-amber-400'
            : isLive
            ? 'bg-sky-500/20 text-white border-l-4 border-sky-400'
            : isDone
            ? 'text-slate-200 hover:bg-white/5 border-l-4 border-emerald-500/40'
            : 'text-slate-400 hover:bg-white/5 border-l-4 border-transparent'
        }`;
        if (numEl) {
          numEl.className = `sim60-step-num shrink-0 w-5 h-5 rounded-full font-bold text-[11px] flex items-center justify-center mt-0.5 tabular-nums ${
            isDwellHere
              ? 'bg-amber-400 text-slate-950'
              : isLive
              ? 'bg-sky-400 text-slate-950'
              : isDone
              ? 'bg-emerald-500/20 text-emerald-300'
              : 'bg-white/10 text-slate-300'
          }`;
          numEl.textContent = isDone ? '✓' : String(sIdx + 1);
        }
      }
    });
  }

  function showFormulaSymbolInfoCard(
    cl: NonNullable<typeof step2Spec>['clauses'][number],
    tokIdx: number
  ): void {
    const lang = getLang();
    const tokens = getClauseTokens(cl.id, params, variantId, lang);
    const tok = tokens?.[tokIdx];
    if (!tok || tok.kind === 'op') return;

    // Gently pause so the learner can read the Info Card calmly without losing place
    isPlaying = false;
    selectedFormulaTokenIdx = tokIdx;
    selectedFormulaTokenColor = tok.color || '#38bdf8';
    selectedFormulaTokenHitboxes = tok.hitboxIds && tok.hitboxIds.length > 0 ? tok.hitboxIds : null;
    selectedInspectId = null;

    const info = getFormulaTokenExplanation(cl, tok, lang);
    selectedInspectCard = {
      name: info.name,
      category: info.category,
      role: info.role,
      color: info.color,
      symbolBadge: info.symbolBadge,
    };
    recordExplored(`token:${cl.id}:${tokIdx}`);
    lastSyncedTokenMask = '';
    synth.pair();
    refreshStageUI();
    refreshInspectUI();
    const curDur = getStageDuration(getCurStage());
    const curProg = curDur > 0 ? stageTime / curDur : 0;
    syncLiveTelemetryAndStepsDOM(curProg);
    onInspect(undefined, {
      name: info.name,
      category: info.category,
      role: info.role,
    });
  }

  function bindFormulaInteractiveRoot(rootEl: HTMLElement, _dur: number): void {
    const tokenHintEl = document.getElementById('sim60TokenHint');
    const defaultTokenHint = tokenHintEl?.dataset.defaultHint || '';

    rootEl.querySelectorAll<HTMLButtonElement>('.sim60-token-var').forEach((tokBtn) => {
      const cid = tokBtn.dataset.clauseId || '';
      const tokIdx = Number(tokBtn.dataset.tokenIdx);
      const hbsRaw = tokBtn.dataset.hitboxes || '';
      const hbs = hbsRaw ? hbsRaw.split(',').filter(Boolean) : [];
      const col = tokBtn.dataset.color || '#38bdf8';
      const hint = tokBtn.dataset.hint || '';

      tokBtn.addEventListener('mouseenter', () => {
        if (hbs.length > 0) {
          hoveredVarHitboxes = hbs;
          hoveredVarLabel = tokBtn.textContent?.trim() || null;
          focusedVarColor = col;
          activeTetherSourceEl = tokBtn;
          activeTetherHitboxes = hbs;
          activeTetherColor = col;
        }
        if (tokenHintEl && hint) {
          tokenHintEl.textContent = `💡 ${hint}`;
          tokenHintEl.classList.remove('hidden');
        }
      });
      tokBtn.addEventListener('mouseleave', () => {
        hoveredVarHitboxes = null;
        hoveredVarLabel = null;
        if (activeTetherSourceEl === tokBtn) {
          activeTetherSourceEl = null;
          activeTetherHitboxes = null;
        }
        if (tokenHintEl) {
          tokenHintEl.textContent = defaultTokenHint;
          if (!defaultTokenHint) tokenHintEl.classList.add('hidden');
        }
      });
      tokBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!step2Spec) return;
        const cl = step2Spec.clauses.find((c) => c.id === cid) || getActiveDockClause(0);
        if (cl && Number.isFinite(tokIdx)) {
          showFormulaSymbolInfoCard(cl, tokIdx);
        }
      });
    });

    rootEl.querySelectorAll<HTMLElement>('.sim60-inline-param').forEach((paramEl) => {
      const key = paramEl.dataset.paramKey || '';
      const cid = paramEl.dataset.clauseId || '';
      const tokIdx = Number(paramEl.dataset.tokenIdx);
      const hbsRaw = paramEl.dataset.hitboxes || '';
      const hbs = hbsRaw ? hbsRaw.split(',').filter(Boolean) : [];
      const col = paramEl.dataset.color || '#f59e0b';
      const hint = paramEl.dataset.hint || '';
      const slSpec = step2Spec?.sliders.find((s) => s.key === key);

      paramEl.addEventListener('mouseenter', () => {
        if (hbs.length > 0) {
          hoveredVarHitboxes = hbs;
          hoveredVarLabel = paramEl.textContent?.trim() || null;
          focusedVarColor = col;
          activeTetherSourceEl = paramEl;
          activeTetherHitboxes = hbs;
          activeTetherColor = col;
        }
        if (tokenHintEl && hint) {
          tokenHintEl.textContent = `💡 ${hint}`;
          tokenHintEl.classList.remove('hidden');
        }
      });
      paramEl.addEventListener('mouseleave', () => {
        if (!isInlineScrubbing) {
          hoveredVarHitboxes = null;
          hoveredVarLabel = null;
          if (activeTetherSourceEl === paramEl) {
            activeTetherSourceEl = null;
            activeTetherHitboxes = null;
          }
          if (tokenHintEl) {
            tokenHintEl.textContent = defaultTokenHint;
            if (!defaultTokenHint) tokenHintEl.classList.add('hidden');
          }
        }
      });

      if (slSpec) {
        paramEl.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          isInlineScrubbing = true;
          isFormulaTokenClickSuppressed = false;
          const startX = e.clientX;
          let moved = false;
          const startVal =
            typeof params[key] === 'number' ? (params[key] as number) : slSpec.defaultValue;
          const range = Math.max(1, slSpec.max - slSpec.min);

          const onMove = (ev: PointerEvent) => {
            const dx = ev.clientX - startX;
            if (Math.abs(dx) >= 6) {
              moved = true;
              isFormulaTokenClickSuppressed = true;
              if (hbs.length > 0) {
                hoveredVarHitboxes = hbs;
                focusedVarColor = col;
                activeTetherSourceEl = paramEl;
                activeTetherHitboxes = hbs;
                activeTetherColor = col;
              }
              const delta = (dx / 140) * range;
              applyStep2ParamValue(key, startVal + delta, true);
            }
          };
          const onUp = () => {
            isInlineScrubbing = false;
            hoveredVarHitboxes = null;
            hoveredVarLabel = null;
            activeTetherSourceEl = null;
            activeTetherHitboxes = null;
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            if (!moved) {
              const cl = step2Spec?.clauses.find((c) => c.id === cid) || getActiveDockClause(0);
              if (cl && Number.isFinite(tokIdx)) {
                showFormulaSymbolInfoCard(cl, tokIdx);
              }
            } else {
              renderStep2FormulaDeck(true);
            }
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        });
      } else {
        paramEl.addEventListener('click', (e) => {
          e.stopPropagation();
          if (isFormulaTokenClickSuppressed) return;
          const cl = step2Spec?.clauses.find((c) => c.id === cid) || getActiveDockClause(0);
          if (cl && Number.isFinite(tokIdx)) {
            showFormulaSymbolInfoCard(cl, tokIdx);
          }
        });
      }
    });

    bindChartDragEvents();

    rootEl.querySelectorAll<HTMLButtonElement>('.sim60-step-btn').forEach((stepBtn) => {
      const cid = stepBtn.dataset.stepClause || '';
      const sIdx = Number(stepBtn.dataset.stepIdx) || 0;
      stepBtn.addEventListener('mouseenter', () => {
        hoveredClauseId = cid;
      });
      stepBtn.addEventListener('mouseleave', () => {
        if (hoveredClauseId === cid) hoveredClauseId = null;
      });
      stepBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!step2Spec) return;
        const cl = step2Spec.clauses.find((c) => c.id === cid) || getActiveDockClause(0);
        if (!cl) return;
        const tl = getStep2Timeline(cl, getCurStage(), getLang());
        const targetTime = getStep2TimelineStartForStep(tl, sIdx) + tl.segDur * 0.65;
        timelineTime = Math.max(0, Math.min(tl.totalDuration, targetTime));
        const snap = evalStep2Timeline(tl, timelineTime);
        stageTime = snap.stageProgress * getStageDuration(getCurStage());
        stageCompletedOverlayShown = false;
        isPlaying = false;
        lastSyncedTokenMask = '';
        lastDwellStatusKey = '';
        firedMilestones.clear();
        recordExplored(`step:${cl.id}:${sIdx}`);
        synth.pair();
        refreshStageUI();
        renderStep2FormulaDeck(true);
      });
    });

    rootEl.querySelectorAll<HTMLButtonElement>('.sim60-dock-clause-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const cid = tabBtn.dataset.dockClause;
        if (!cid) return;
        focusClauseAndSeek(cid, null, true);
      });
    });

    rootEl.querySelectorAll<HTMLButtonElement>('.sim60-jump-stage-clause').forEach((jumpBtn) => {
      jumpBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = jumpBtn.dataset.jumpClause;
        if (!cid) return;
        focusClauseAndSeek(cid, null, true);
      });
    });

    const formulaReplayBtn = rootEl.querySelector<HTMLButtonElement>('#sim60FormulaReplayBtn');
    if (formulaReplayBtn) {
      formulaReplayBtn.addEventListener('click', () => {
        replayCurrentFormula();
      });
    }

    const formulaFinishQuizBtn = rootEl.querySelector<HTMLButtonElement>('#sim60FormulaFinishQuizBtn');
    if (formulaFinishQuizBtn && onNextStep3) {
      formulaFinishQuizBtn.addEventListener('click', onNextStep3);
    }

    rootEl.querySelectorAll<HTMLButtonElement>('.sim60-spot-clause').forEach((spotBtn) => {
      spotBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = spotBtn.dataset.spotClause;
        if (!cid) return;
        if (focusedClauseId === cid && !focusedVarSymbol) {
          focusedClauseId = null;
        } else {
          focusedClauseId = cid;
          focusedVarSymbol = null;
        }
        renderStep2FormulaDeck(true);
      });
    });

    const lang = getLang();
    rootEl.querySelectorAll<HTMLButtonElement>('.sim60-var-chip').forEach((vcBtn) => {
      const cid = vcBtn.dataset.clauseId || '';
      const sym = vcBtn.dataset.varSym || '';
      const col = vcBtn.dataset.varColor || '#f59e0b';
      const cl = step2Spec?.clauses.find((c) => c.id === cid);
      const vc = cl?.varChips?.find((v) => v.symbol === sym);
      vcBtn.addEventListener('mouseenter', () => {
        if (vc) {
          hoveredVarHitboxes = vc.hitboxIds;
          hoveredVarLabel = `${vc.symbol} · ${t(vc.label, lang)}`;
          focusedVarColor = col;
          activeTetherSourceEl = vcBtn;
          activeTetherHitboxes = vc.hitboxIds;
          activeTetherColor = col;
        }
      });
      vcBtn.addEventListener('mouseleave', () => {
        hoveredVarHitboxes = null;
        hoveredVarLabel = null;
        if (activeTetherSourceEl === vcBtn) {
          activeTetherSourceEl = null;
          activeTetherHitboxes = null;
        }
      });
      vcBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!cl || !vc) return;
        // Pause & display concise Info Card + highlight on Canvas
        isPlaying = false;
        focusedClauseId = cl.id;
        focusedVarSymbol = sym;
        selectedFormulaTokenIdx = null;
        selectedFormulaTokenHitboxes = vc.hitboxIds;
        selectedFormulaTokenColor = col;
        const firstHb = currentHitboxes.find((hb) =>
          vc.hitboxIds.some((pat) => hitboxMatchesPattern(hb.id, pat))
        );
        selectedInspectId = firstHb ? firstHb.id : null;
        selectedInspectCard = {
          name: firstHb ? t(firstHb.name, lang) : t(vc.label, lang),
          category: firstHb
            ? t(firstHb.category, lang)
            : lang === 'en'
            ? 'Formula Component'
            : 'Thành phần công thức',
          role: firstHb ? t(firstHb.role, lang) : t(cl.whatItCalculates, lang),
          color: col,
          symbolBadge: vc.symbol,
        };
        synth.pair();
        refreshStageUI();
        refreshInspectUI();
        renderStep2FormulaDeck(true);
      });
    });
  }

  function renderStep2FormulaDeck(forceEval = false): void {
    if (!isFormulaMode || !step2Spec) return;
    const deck = document.getElementById('sim60FormulaClauses');
    if (!deck) return;

    const lang = getLang();
    const isConcept = lessonKind === 'mech' || lessonKind === 'desc';
    const stage = getCurStage();
    const dur = getStageDuration(stage);
    const progress = dur > 0 ? Math.max(0, Math.min(1, stageTime / dur)) : 1;
    const mask = computeRevealMask(progress);
    if (!forceEval && mask === lastRevealMask) return;
    lastRevealMask = mask;

    const allClauses = step2Spec.clauses;
    const activeClause = getActiveDockClause(progress);
    if (!activeClause) {
      deck.innerHTML = '';
      return;
    }

    lastDockClauseId = activeClause.id;
    lastSyncedTokenMask = '';
    lastDwellStatusKey = '';
    recordExplored(`clause:${activeClause.id}`);

    const activeIdx = Math.max(0, allClauses.findIndex((c) => c.id === activeClause.id));
    const prevClause = activeIdx > 0 ? allClauses[activeIdx - 1] : null;
    const nextClause = activeIdx + 1 < allClauses.length ? allClauses[activeIdx + 1] : null;
    const ev = activeClause.evaluate(params, variantId, lang);
    const isFocused = focusedClauseId === activeClause.id;
    const isDone = stageCompletedOverlayShown;

    // 1. Compact Pinned Formula Sequence Stepper (manual navigation only)
    const stepperHtml =
      allClauses.length > 1
        ? `
        <div class="flex flex-wrap items-center gap-1.5">
          ${allClauses
            .map((cl, idx) => {
              const isAct = cl.id === activeClause.id;
              const isVisited = exploredTokens.has(`clause:${cl.id}`);
              return `
                <button type="button" data-dock-clause="${cl.id}" class="sim60-dock-clause-tab px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                  isAct
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : isVisited
                    ? 'bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800/85 hover:bg-slate-700 text-slate-300 border border-slate-700/80'
                }" title="${escapeHtml(t(cl.title, lang))}">
                  ${idx + 1}/${allClauses.length}${isAct ? '' : isVisited ? ' ✓' : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      `
        : '';

    const deltaHtml = deltaBannerText
      ? `<span id="sim60DeltaBanner" class="text-[11px] font-bold text-amber-300 tabular-nums">(${escapeHtml(deltaBannerText)})</span>`
      : `<span id="sim60DeltaBanner" class="hidden"></span>`;

    // Prominent manual navigation footer — never auto-advances!
    const navFooterHtml = `
      <div class="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-1.5">
          ${
            prevClause
              ? `<button type="button" data-jump-clause="${prevClause.id}" class="sim60-jump-stage-clause px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer whitespace-nowrap">
                  ← ${lang === 'en' ? 'Previous' : 'Trước'}
                </button>`
              : ''
          }
          <button type="button" id="sim60FormulaReplayBtn" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-300 cursor-pointer whitespace-nowrap">
            ↺ ${lang === 'en' ? 'Replay' : 'Xem lại'}
          </button>
        </div>
        ${
          nextClause
            ? `<button type="button" data-jump-clause="${nextClause.id}" class="sim60-jump-stage-clause duo-btn ${
                isDone ? 'duo-btn-green ring-2 ring-emerald-300 animate-pulse' : 'duo-btn-blue'
              } px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap">
                ${lang === 'en' ? 'Next' : 'Tiếp theo'} →
              </button>`
            : `<button type="button" id="sim60FormulaFinishQuizBtn" class="duo-btn duo-btn-green px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap ${
                isDone ? 'ring-2 ring-emerald-300' : ''
              }">
                ✓ ${lang === 'en' ? 'Finish → Quiz' : 'Xong → Vào Quiz'}
              </button>`
        }
      </div>
    `;

    // Update mobile pinned compact formula strip if present
    const mobilePinned = document.getElementById('sim60MobilePinnedFormula');
    if (mobilePinned) {
      mobilePinned.innerHTML = `
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="text-[10.5px] font-black uppercase tracking-wider text-sky-400">
            ${isConcept ? (lang === 'en' ? 'Principle' : 'Nguyên lý') : (lang === 'en' ? 'Formula' : 'Công thức')} ${activeIdx + 1}/${allClauses.length}
          </span>
          <span class="text-[10.5px] font-black text-emerald-400 shrink-0">= ${escapeHtml(ev.result)}</span>
        </div>
        ${formatSymbolicLinesHtml(activeClause.symbolic, 'text-xs')}
      `;
    }

    // Update optional Chart container inside the collapsed chart tab (if open or closed)
    const chartWrap = document.getElementById('sim60ExtraPanel_chart');
    if (chartWrap) {
      chartWrap.innerHTML = buildInteractiveChartHtml(activeClause, lang);
    }
    const chartTabBtn = document.querySelector<HTMLButtonElement>('.sim60-extra-tab-btn[data-extra-tab="chart"]');
    if (chartTabBtn) {
      const hasChart = !!getClauseChartSpec(activeClause.id);
      chartTabBtn.classList.toggle('hidden', !hasChart);
      if (!hasChart && activeExtraTab === 'chart') {
        activeExtraTab = null;
        syncExtrasDrawerDOM();
      }
    }

    // 2. Clean, Focused Active Formula Card (minimal text, zero redundancy)
    deck.innerHTML = `
      <div class="space-y-3">
        <div id="sim60ActiveFormulaCard" class="rounded-2xl border ${
          isDone ? 'border-emerald-400/70' : 'border-slate-700/80'
        } bg-slate-900/95 p-4 sm:p-5 space-y-3 shadow-xl transition-colors">
          ${stepperHtml}

          <div class="flex items-start justify-between gap-2.5">
            <h3 class="text-base sm:text-lg font-black text-white leading-snug">
              ${escapeHtml(t(activeClause.title, lang))}
            </h3>
            <button type="button" data-spot-clause="${activeClause.id}" class="sim60-spot-clause px-3 py-1 rounded-xl text-[11px] font-black whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isFocused
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-400/30'
            }">
              ${
                isFocused
                  ? lang === 'en'
                    ? '🎯 Highlighting'
                    : '🎯 Đang soi'
                  : lang === 'en'
                  ? '🎯 Spot'
                  : '🎯 Soi hình'
              }
            </button>
          </div>

          <!-- Clean Formula Box: Symbolic -> Interactive Tokens -> Result + 1-line BioLink -->
          <div class="rounded-xl bg-slate-950/95 border border-sky-400/35 p-3.5 space-y-2.5 shadow-inner">
            ${formatSymbolicLinesHtml(activeClause.symbolic)}
            <div class="pt-2 border-t border-white/10">
              ${buildInteractiveSymbolicHtml(activeClause, lang)}
            </div>
            <div class="pt-2 border-t border-white/10 space-y-1">
              <div class="flex flex-wrap items-baseline gap-2">
                <span id="sim60FormulaResult" class="text-base sm:text-lg font-black text-emerald-400 tabular-nums">= ${escapeHtml(
                  ev.result
                )}</span>
                ${deltaHtml}
              </div>
              <p id="sim60FormulaBioLink" class="text-xs text-slate-300 leading-relaxed">${escapeHtml(ev.bioLink)}</p>
            </div>
          </div>

          ${buildStepsBreakdownHtml(activeClause, ev, progress, null, lang)}
          ${navFooterHtml}
        </div>
      </div>
    `;

    bindFormulaInteractiveRoot(deck, dur);
    if (mobilePinned) {
      bindFormulaInteractiveRoot(mobilePinned, dur);
    }
    syncLiveTelemetryAndStepsDOM(progress);
    syncFormulaHoverClasses();
  }

  // ==================== DOM SHELL RENDERING ====================
  function buildShell(): void {
    const lang = getLang();
    const stage = getCurStage();

    if (isFormulaMode) {
      const isConcept = lessonKind === 'mech' || lessonKind === 'desc';
      const detailedEx = getDetailedExample ? getDetailedExample() : null;

      const presetsHtml =
        step2Spec && step2Spec.presets.length > 0
          ? `
        <div class="flex flex-wrap items-center gap-1.5">
          ${step2Spec.presets
            .map((pr) => {
              const act = activePresetId === pr.id;
              return `<button type="button" data-step2-preset="${pr.id}" class="sim60-step2-preset px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                act
                  ? 'bg-sky-500 text-slate-950'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }">${escapeHtml(t(pr.label, lang))}</button>`;
            })
            .join('')}
        </div>
      `
          : '';

      const slidersHtml =
        step2Spec && step2Spec.sliders.length > 0
          ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 pt-2 border-t border-white/10">
          ${step2Spec.sliders
            .map((sl) => {
              const curVal =
                typeof params[sl.key] === 'number' ? (params[sl.key] as number) : sl.defaultValue;
              const formatted = sl.formatValue
                ? sl.formatValue(curVal, lang)
                : curVal.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
              return `
              <div class="space-y-1">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <label for="sim60Slider_${sl.key}" class="font-semibold text-slate-200 truncate">${escapeHtml(t(sl.label, lang))}</label>
                  <span id="sim60SliderVal_${sl.key}" class="font-bold text-sky-300 tabular-nums whitespace-nowrap shrink-0">${formatted} ${escapeHtml(t(sl.unit, lang))}</span>
                </div>
                <input id="sim60Slider_${sl.key}" data-slider-key="${sl.key}" type="range" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${curVal}" class="sim60-step2-slider w-full accent-[#1cb0f6] cursor-pointer h-1.5 rounded-lg bg-slate-700" />
              </div>
            `;
            })
            .join('')}
        </div>
      `
          : '';

      const dockedSandboxHtml =
        presetsHtml || slidersHtml
          ? `
        <div id="sim60Step2SandboxBar" class="bg-slate-900 text-white border-b border-slate-800 px-4 py-3 space-y-2.5">
          ${presetsHtml}
          ${slidersHtml}
        </div>
      `
          : '';

      const activeLocked = getActiveDockClause(0);
      const initTl = activeLocked ? getStep2Timeline(activeLocked, stage, lang) : null;
      const initDurLabel = initTl ? initTl.totalDuration.toFixed(1) : getStageDuration(stage).toFixed(1);

      container.innerHTML = `
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-sky-400">
              ${
                isConcept
                  ? lang === 'en'
                    ? 'Step 2/3 • Principles & Simulation'
                    : 'Bước 2/3 • Nguyên lý & Mô phỏng'
                  : lang === 'en'
                  ? 'Step 2/3 • Formulas & Simulation'
                  : 'Bước 2/3 • Công thức & Mô phỏng'
              }
            </span>
            <h2 class="text-xl sm:text-2xl font-black text-white drop-shadow">${t(mod.title, lang)}</h2>
          </div>
          <button
            type="button"
            id="sim60OpenStep2TourBtn"
            class="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-sky-400/40 text-xs font-extrabold text-sky-300 cursor-pointer transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>❓</span>
            <span>${lang === 'en' ? 'Guide' : 'Hướng dẫn'}</span>
          </button>
        </div>

        <!-- Compact Pinned Formula Bar for mobile/tablet -->
        <div id="sim60MobilePinnedFormula" class="lg:hidden sticky top-2 z-20 mb-3 rounded-2xl bg-slate-950/95 backdrop-blur-md border border-sky-400/40 px-3.5 py-2 shadow-xl"></div>

        <div id="sim60Step2Grid" class="relative grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <svg id="sim60LaserBridge" class="pointer-events-none absolute inset-0 w-full h-full z-30 overflow-visible"></svg>

          <!-- LEFT: Pinned Simulation Canvas + Playback + Controls -->
          <div class="lg:col-span-7 lg:sticky lg:top-3 space-y-3">
            <div class="relative rounded-2xl border border-slate-700/80 bg-[#f8fafc] overflow-hidden shadow-xl">
              <div class="bg-slate-900/95 border-b border-slate-800 px-3.5 py-1.5 flex items-center justify-between gap-2 text-[11px]">
                <span class="text-slate-300 font-semibold">${
                  lang === 'en' ? '👆 Click diagram to inspect' : '👆 Bấm hình để soi'
                }</span>
                <span id="sim60SubStepBadge" class="text-[11px] font-bold text-sky-400 whitespace-nowrap">
                  ${isPlaying ? (lang === 'en' ? 'Running' : 'Đang chạy') : lang === 'en' ? 'Paused' : 'Đang tạm dừng'}
                </span>
              </div>

              <div class="relative w-full bg-[#f8fafc]" id="sim60CanvasWrap">
                <canvas id="dna-sim-canvas" class="block w-full h-auto touch-none"></canvas>
                <div id="sim60Step2EndPill" class="hidden absolute bottom-2.5 right-2.5 left-2.5 sm:left-auto z-10 flex flex-wrap items-center justify-between sm:justify-end gap-2 bg-slate-950/95 border border-emerald-400/70 rounded-xl px-3 py-2 shadow-xl">
                  <span class="text-[11px] font-bold text-emerald-300">
                    ✓ ${lang === 'en' ? 'Done' : 'Đã xong'}
                  </span>
                  <div class="flex items-center gap-1.5">
                    <button type="button" id="sim60Step2ReplayPillBtn" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white cursor-pointer whitespace-nowrap">↺ ${
                      lang === 'en' ? 'Replay' : 'Xem lại'
                    }</button>
                    <button type="button" id="sim60Step2NextPillBtn" class="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[11px] font-black text-slate-950 cursor-pointer whitespace-nowrap">${
                      lang === 'en' ? 'Next →' : 'Tiếp theo →'
                    }</button>
                  </div>
                </div>
              </div>

              <!-- Info Card (Subtitle Box for clicked formula symbol OR canvas component) -->
              <div id="sim60InspectCard" class="${
                selectedInspectCard ? '' : 'hidden'
              } bg-slate-950 text-white border-t-2 border-amber-400/80 px-4 py-3 animate-slide-up"></div>

              <!-- Unified Simple Playback Bar -->
              <div id="sim60PlaybackBar" class="bg-slate-900 text-white border-t border-slate-800 px-3.5 py-2.5 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <button type="button" id="sim60BottomPauseBtn" class="duo-btn ${
                      isPlaying ? 'duo-btn-orange' : 'duo-btn-green'
                    } px-3.5 py-1.5 rounded-xl text-xs font-black shrink-0 flex items-center gap-1.5">
                      ${isPlaying ? `⏸ ${lang === 'en' ? 'Pause' : 'Tạm dừng'}` : `▶ ${lang === 'en' ? 'Play' : 'Phát'}`}
                    </button>
                    <button type="button" id="sim60ReplayBtn" class="duo-btn duo-btn-white px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 flex items-center gap-1">
                      ↺ ${lang === 'en' ? 'Replay' : 'Xem lại'}
                    </button>
                    <div class="flex items-center bg-slate-950 border border-slate-700 rounded-xl p-0.5 gap-0.5" role="group" aria-label="Playback speed">
                      ${[0.5, 1]
                        .map(
                          (sp) => `
                        <button type="button" data-speed="${sp}" class="sim60-speed-btn px-2.5 py-1 rounded-lg text-[11px] font-black cursor-pointer transition-colors ${
                          simSpeed === sp ? 'bg-[#1cb0f6] text-white' : 'text-slate-300 hover:bg-slate-800'
                        }">${sp}x</button>
                      `
                        )
                        .join('')}
                    </div>
                  </div>
                  <span id="sim60TimeLabel" class="text-[11px] font-bold text-sky-300 tabular-nums shrink-0">0.0s / ${initDurLabel}s</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <input type="range" id="sim60ScrubRange" min="0" max="1000" value="0" class="w-full accent-[#1cb0f6] cursor-pointer h-2 rounded-lg bg-slate-700" />
                </div>
              </div>

              ${dockedSandboxHtml}
            </div>
          </div>

          <!-- RIGHT: Focused Formula Card + Optional Collapsed Tabs -->
          <div class="lg:col-span-5 lg:sticky lg:top-2 space-y-2.5" id="sim60Step2Deck">
            <div id="sim60FormulaClauses"></div>
            ${(() => {
              const hasChart = !!getClauseChartSpec(activeLocked?.id || '');
              const hasCh = getSimChallenges(mod.simType).length > 0;
              if (!hasChart && !hasCh && !detailedEx) return '';
              return `
                <div class="space-y-2">
                  <div id="sim60ExtrasTabs" class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-extra-tab="chart" class="sim60-extra-tab-btn ${hasChart ? '' : 'hidden'} px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer transition-colors flex items-center gap-1.5">
                      <span>📈</span>
                      <span>${lang === 'en' ? 'Graph' : 'Đồ thị'}</span>
                    </button>
                    ${
                      hasCh
                        ? `<button type="button" data-extra-tab="challenge" class="sim60-extra-tab-btn px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer transition-colors flex items-center gap-1.5">
                            <span>🧪</span>
                            <span>${lang === 'en' ? 'Challenge' : 'Thử thách'}</span>
                            <span id="sim60ChallengeSolvedBadge" class="${solvedChallengeIds.size > 0 ? '' : 'hidden'} text-xs">🏆</span>
                          </button>`
                        : ''
                    }
                    ${
                      detailedEx
                        ? `<button type="button" data-extra-tab="example" class="sim60-extra-tab-btn px-3 py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer transition-colors flex items-center gap-1.5">
                            <span>📝</span>
                            <span>${lang === 'en' ? 'Example' : 'Ví dụ mẫu'}</span>
                          </button>`
                        : ''
                    }
                  </div>
                  <div id="sim60ExtraPanel_chart" class="${activeExtraTab === 'chart' ? '' : 'hidden'}"></div>
                  ${
                    hasCh
                      ? `<div id="sim60ExtraPanel_challenge" class="${activeExtraTab === 'challenge' ? '' : 'hidden'}">
                          <div id="sim60LabChallengeBox" class="hidden"></div>
                        </div>`
                      : `<div id="sim60LabChallengeBox" class="hidden"></div>`
                  }
                  ${
                    detailedEx
                      ? `<div id="sim60ExtraPanel_example" class="${activeExtraTab === 'example' ? '' : 'hidden'} rounded-xl border border-white/10 bg-slate-900/90 p-3.5 space-y-2">
                          <div class="text-xs font-bold text-white leading-relaxed">${escapeHtml(detailedEx.problem)}</div>
                          <div class="space-y-1.5">
                            ${detailedEx.steps
                              .map(
                                (st, i) => `
                              <div class="text-xs text-slate-200 leading-relaxed">
                                <span class="font-bold text-emerald-400">${i + 1}.</span> ${escapeHtml(st)}
                              </div>
                            `
                              )
                              .join('')}
                          </div>
                        </div>`
                      : ''
                  }
                </div>
              `;
            })()}
          </div>
        </div>
      `;

      if (footerLeftEl) {
        footerLeftEl.innerHTML = quizBookmarkActive && onReturnToQuiz
          ? `<div class="flex flex-wrap gap-2">
              <button type="button" id="backToStep1Btn" class="duo-btn duo-btn-white px-4 py-2.5 rounded-2xl font-extrabold text-xs uppercase">${
                lang === 'en' ? '← Back to Simulation' : '← Xem lại Mô phỏng'
              }</button>
              <button type="button" id="step2FooterReturnQuizBtn" class="duo-btn duo-btn-blue px-4 py-2.5 rounded-2xl font-black text-xs uppercase">↩ ${
                lang === 'en' ? 'Return to Quiz Question' : 'Quay lại câu Quiz đang làm'
              }</button>
            </div>`
          : `<button type="button" id="backToStep1Btn" class="duo-btn duo-btn-white px-5 py-2.5 rounded-2xl font-extrabold text-xs uppercase">${
              lang === 'en' ? '← Back to Simulation' : '← Xem lại Mô phỏng'
            }</button>`;
        const backBtn = document.getElementById('backToStep1Btn');
        if (backBtn && onBackToStep1) backBtn.addEventListener('click', onBackToStep1);
        const retBtn = document.getElementById('step2FooterReturnQuizBtn');
        if (retBtn && onReturnToQuiz) retBtn.addEventListener('click', onReturnToQuiz);
      }

      if (footerRightEl) {
        footerRightEl.innerHTML = `
          <button type="button" id="toStep3Btn" class="duo-btn duo-btn-green w-full sm:w-auto px-7 py-3 rounded-2xl font-black text-sm uppercase">
            ${lang === 'en' ? 'Start Practical Quiz →' : 'Vào Thực hành Quiz →'}
          </button>
        `;
        const btn3 = document.getElementById('toStep3Btn');
        if (btn3 && onNextStep3) btn3.addEventListener('click', onNextStep3);
        syncStep3ReadyFooter();
      }

      lastRevealMask = '';
      setupCanvasRetina();
      bindShellControls();
      refreshStageUI();
      refreshInspectUI();
      renderLabChallengeBox();
      syncExtrasDrawerDOM();
      renderStep2FormulaDeck(true);
      const openTourBtn = document.getElementById('sim60OpenStep2TourBtn');
      if (openTourBtn && step2Tour) {
        openTourBtn.addEventListener('click', () => step2Tour.startTour());
      }
      return;
    }

    container.innerHTML = `
      <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
            ${lang === 'en' ? 'Step 1/3 • 60fps Canvas Physics Lab' : 'Bước 1/3 • Phòng thí nghiệm Vật lý 60fps'}
          </span>
          <h2 class="text-xl sm:text-2xl font-black text-white drop-shadow">${t(mod.title, lang)}</h2>
        </div>
        <div id="sim60ToolbarControls" class="flex flex-wrap items-center gap-2 rounded-xl transition-all">
          <div class="flex items-center bg-slate-900/90 border border-slate-700 rounded-xl p-1 gap-1">
            ${[0.5, 1, 2]
              .map(
                (sp) => `
              <button type="button" data-speed="${sp}" class="sim60-speed-btn px-2.5 py-1 rounded-lg text-[11px] font-black cursor-pointer ${
                simSpeed === sp
                  ? 'bg-[#1cb0f6] text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }">${sp}x</button>
            `
              )
              .join('')}
          </div>
          <button type="button" id="sim60TurboBtn" class="duo-btn duo-btn-orange px-3 py-1.5 rounded-xl text-xs font-black select-none" title="${
            lang === 'en' ? 'Hold to fast-forward 3.5x' : 'Nhấn giữ để tua nhanh 3.5x'
          }">⚡ ${lang === 'en' ? 'Hold Turbo' : 'Giữ Tua nhanh'}</button>
          <button type="button" id="sim60PlayPauseBtn" class="duo-btn ${
            isPlaying ? 'duo-btn-orange' : 'duo-btn-green'
          } px-3.5 py-1.5 rounded-xl text-xs font-black ${
            subStep === 1 ? 'opacity-50 pointer-events-none' : ''
          }">
            ${isPlaying ? '⏸ ' + (lang === 'en' ? 'Pause' : 'Tạm dừng') : '▶ ' + (lang === 'en' ? 'Resume' : 'Chạy tiếp')}
          </button>
          <button type="button" id="sim60ResetBtn" class="duo-btn duo-btn-white px-3 py-1.5 rounded-xl text-xs font-extrabold" title="${
            lang === 'en' ? 'Reset simulation' : 'Đặt lại từ Giai đoạn 1'
          }">↺</button>
          <button type="button" id="sim60GuideToggleBtn" class="duo-btn ${
            isSimGuideOpen ? 'duo-btn-blue' : 'duo-btn-white'
          } px-3 py-1.5 rounded-xl text-xs font-black" title="${
            lang === 'en' ? 'Visual interactive tour' : 'Chỉ trực tiếp trên màn hình'
          }">🎯 ${lang === 'en' ? 'Show Me' : 'Chỉ thao tác'}</button>
        </div>
      </div>

      <!-- Visual Interactive Spotlight Coach (Zero Text Wall — Highlights Live UI & Lets User Try 1-Click) -->
      <div id="sim60DetailedGuidePanel" class="${
        isSimGuideOpen ? '' : 'hidden'
      } mb-3 bg-slate-950 border-2 border-amber-400/60 rounded-2xl p-3 sm:p-3.5 text-white shadow-xl"></div>

      <!-- 3-Stage Stepper & Current Sub-step Status -->
      <div id="sim60StageBar" class="mb-3 bg-slate-900/95 text-white rounded-2xl p-3.5 border border-slate-700"></div>

      ${
        mod.variants && mod.variants.length > 0
          ? `
        <div id="sim60VariantBar" class="mb-3 bg-slate-900/90 border border-slate-700 rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center gap-2">
          <span class="text-xs font-black text-amber-300 mr-1">${
            mod.variantLabel ? t(mod.variantLabel, lang) : lang === 'en' ? 'Variant:' : 'Dạng:'
          }</span>
          ${mod.variants
            .map(
              (v) => `
            <button type="button" data-variant="${v.id}" class="sim60-variant-btn duo-btn px-3 py-1 rounded-xl text-xs font-black ${
              variantId === v.id ? 'duo-btn-orange' : 'duo-btn-white'
            }">${t(v.label, lang)}</button>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }

      <!-- Main 60fps Canvas Card -->
      <div class="relative rounded-3xl border-2 border-slate-200 bg-[#f8fafc] overflow-hidden shadow-xl">
        <!-- Top Hint Bar -->
        <div class="bg-slate-900/95 border-b border-slate-800 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="text-emerald-400 font-extrabold flex items-center gap-1.5">
            <span>👆</span>
            <span>${
              lang === 'en'
                ? 'Tip: Click directly on any moving or paused figure in the picture to read what it does (+3 XP)'
                : 'Mẹo: Bấm thẳng vào từng enzyme hay phân tử trong hình bên dưới để xem giải thích (+3 XP)'
            }</span>
          </span>
          <span id="sim60SubStepBadge" class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-500/20 text-sky-300 border border-sky-400/30">
            ${
              isPlaying
                ? lang === 'en'
                  ? '60fps Live'
                  : 'Đang chạy 60fps'
                : lang === 'en'
                ? 'Paused'
                : 'Đang tạm dừng'
            }
          </span>
        </div>

        <!-- HTML5 Retina Canvas Container + Stage Completion Blur Overlay -->
        <div class="relative w-full bg-[#f8fafc]" id="sim60CanvasWrap">
          <canvas id="dna-sim-canvas" class="block w-full h-auto touch-none"></canvas>

          <!-- stage-blur-overlay (backdrop-filter: blur(8px)) -->
          <div id="stage-blur-overlay" class="stage-blur-overlay hidden absolute inset-0 z-20 flex items-center justify-center p-3 sm:p-4 bg-slate-900/45 overflow-y-auto" style="backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);">
            <div class="bg-white/95 border-2 border-emerald-400 rounded-3xl p-4 sm:p-6 max-w-lg w-full text-center shadow-2xl animate-slide-up my-auto">
              <div class="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-2">✨</div>
              <h3 id="sim60OverlayTitle" class="text-base sm:text-xl font-black text-slate-800"></h3>
              <p id="sim60OverlayDesc" class="text-xs sm:text-sm text-slate-600 font-semibold mt-1 mb-3 leading-relaxed"></p>
              <div id="sim60HookBox" class="hidden text-left bg-amber-50 border border-amber-300 rounded-2xl p-3 sm:p-3.5 mb-3.5 space-y-2"></div>
              <div class="flex flex-wrap gap-2 justify-center">
                <button type="button" id="sim60NextStageBtn" class="duo-btn duo-btn-green px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm uppercase"></button>
                <button type="button" id="sim60InspectOverlayBtn" class="duo-btn duo-btn-white px-3.5 py-2.5 rounded-2xl font-extrabold text-xs uppercase">🔍 ${
                  lang === 'en' ? 'Inspect Canvas' : 'Soi thành phần'
                }</button>
                <button type="button" id="sim60ReplayStageBtn" class="duo-btn duo-btn-white px-3.5 py-2.5 rounded-2xl font-extrabold text-xs uppercase">↺ ${
                  lang === 'en' ? 'Replay' : 'Xem lại'
                }</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Click-to-Inspect Detail Card directly below Canvas so it stays immediately visible when paused -->
        <div id="sim60InspectCard" class="${
          selectedInspectCard ? '' : 'hidden'
        } bg-slate-950 text-white border-t-2 border-orange-500 px-5 py-3.5 animate-slide-up"></div>

        <!-- Sub-step 2: Dedicated Pause / Resume & Scrub Bar directly under Canvas -->
        <div id="sim60PlaybackBar" class="${
          subStep === 2 ? '' : 'hidden'
        } bg-slate-900 text-white border-t-2 border-slate-700 px-4 py-3 flex flex-wrap items-center gap-3">
          <button type="button" id="sim60BottomPauseBtn" class="duo-btn ${
            isPlaying ? 'duo-btn-orange' : 'duo-btn-green'
          } px-4 py-2 rounded-xl text-xs sm:text-sm font-black shrink-0 flex items-center gap-1.5">
            ${
              isPlaying
                ? `⏸ ${lang === 'en' ? 'Pause' : 'Tạm dừng'}`
                : `▶ ${lang === 'en' ? 'Resume' : 'Tiếp tục'}`
            }
          </button>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="sim60StepBackBtn" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-black cursor-pointer" title="${
              lang === 'en' ? 'Rewind 0.5s & Pause' : 'Lùi lại 0.5 giây & Tạm dừng'
            }">◀ -0.5s</button>
            <button type="button" id="sim60StepFwdBtn" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-black cursor-pointer" title="${
              lang === 'en' ? 'Step forward 0.5s' : 'Tua tới 0.5 giây'
            }">+0.5s ▶</button>
          </div>
          <div class="flex-1 min-w-[160px] flex items-center gap-2.5">
            <input type="range" id="sim60ScrubRange" min="0" max="1000" value="0" class="w-full accent-[#1cb0f6] cursor-pointer h-2 rounded-lg bg-slate-700" />
            <span id="sim60TimeLabel" class="text-[11px] font-black text-sky-300 tabular-nums shrink-0">0.0s / ${getStageDuration(stage).toFixed(1)}s</span>
          </div>
          <span id="sim60PausedHint" class="${
            !isPlaying && !stageCompletedOverlayShown ? '' : 'hidden'
          } px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[11px] font-extrabold">
            ⏸ ${
              lang === 'en'
                ? 'Paused — Click any component on Canvas to inspect'
                : 'Đang tạm dừng — Bấm vào thành phần trên hình để xem giải thích'
            }
          </span>
        </div>
      </div>
    `;

    // Footer buttons (keep exact Step 1 -> Step 2 Duolingo flow)
    if (footerLeftEl) {
      if (quizBookmarkActive && onReturnToQuiz) {
        footerLeftEl.innerHTML = `
          <button type="button" id="sim60ReturnQuizBtn" class="duo-btn duo-btn-blue px-4 py-2 rounded-2xl font-black text-xs uppercase">
            ↩ ${lang === 'en' ? 'Return to Quiz Question' : 'Quay lại câu Quiz đang làm'}
          </button>
        `;
        const retBtn = document.getElementById('sim60ReturnQuizBtn');
        if (retBtn) retBtn.addEventListener('click', onReturnToQuiz);
      } else {
        footerLeftEl.innerHTML = `<span class="text-xs font-bold text-slate-300">${
          lang === 'en'
            ? 'Explore all 3 stages at 60fps or continue to the next step'
            : 'Khám phá 3 giai đoạn mô phỏng 60fps hoặc chuyển sang bước giải thích'
        }</span>`;
      }
    }
    if (footerRightEl) {
      const hookData = getHook ? getHook() : null;
      footerRightEl.innerHTML = `
        <button type="button" id="sim60ToStep2Btn" class="duo-btn duo-btn-green w-full sm:w-auto px-8 py-3 rounded-2xl font-black text-sm uppercase">
          ${
            hookData
              ? lang === 'en'
                ? 'Continue to Explanation →'
                : 'Tiếp tục: Xem giải thích →'
              : lang === 'en'
              ? 'Next: Formulas & Example →'
              : 'Tiếp tục: Công thức & Ví dụ →'
          }
        </button>
      `;
      const btn2 = document.getElementById('sim60ToStep2Btn');
      if (btn2) btn2.addEventListener('click', onNextStep2);
    }

    setupCanvasRetina();
    bindShellControls();
    refreshStageUI();
    refreshInspectUI();
  }

  function setupCanvasRetina(): void {
    const canvas = document.getElementById('dna-sim-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(LOGICAL_W * dpr);
    canvas.height = Math.round(LOGICAL_H * dpr);
  }

  function refreshStageUI(): void {
    const lang = getLang();
    const stage = getCurStage();

    const bar = document.getElementById('sim60StageBar');
    if (bar) {
      bar.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${mod.stages
              .map(
                (st, idx) => `
              <button type="button" data-stage-jump="${idx}" class="sim60-stage-jump px-3 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                idx === stageIndex
                  ? 'bg-[#58cc02] text-slate-950 shadow'
                  : idx < stageIndex
                  ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400'
              }">
                ${lang === 'en' ? 'Stage' : 'Giai đoạn'} ${idx + 1}
              </button>
            `
              )
              .join('')}
          </div>
          <span class="text-[11px] font-extrabold text-amber-300">
            ${lang === 'en' ? 'Progress' : 'Tiến trình'}: ${stageIndex + 1} / ${mod.stages.length}
          </span>
        </div>
        <div class="text-sm font-black text-white">${t(stage.title, lang)}</div>
        <div class="text-xs text-slate-300 mt-0.5">${
          subStep === 1 ? t(stage.prepPrompt, lang) : t(stage.animPrompt, lang)
        }</div>
      `;

      bar.querySelectorAll<HTMLButtonElement>('.sim60-stage-jump').forEach((b) => {
        b.addEventListener('click', () => {
          const targetIdx = Number(b.dataset.stageJump);
          jumpToStage(targetIdx);
        });
      });
    }

    const badge = document.getElementById('sim60SubStepBadge');
    if (badge) {
      if (isFormulaMode && stageCompletedOverlayShown) {
        badge.className = 'text-[11px] font-bold text-emerald-400 whitespace-nowrap';
        badge.textContent = lang === 'en' ? '✓ Finished — Click Next' : '✓ Hoàn tất — Bấm Tiếp theo';
      } else if (isPlaying) {
        badge.className = 'text-[11px] font-bold text-sky-400 whitespace-nowrap';
        badge.textContent = isFormulaMode
          ? lang === 'en'
            ? 'Running'
            : 'Đang chạy chậm rãi'
          : lang === 'en'
          ? '60fps Live'
          : 'Đang chạy 60fps';
      } else {
        badge.className = 'text-[11px] font-bold text-amber-300 whitespace-nowrap';
        badge.textContent = lang === 'en' ? '⏸ Paused' : '⏸ Đang tạm dừng';
      }
    }

    const playBtn = document.getElementById('sim60PlayPauseBtn');
    if (playBtn) {
      playBtn.className = `duo-btn ${
        isPlaying ? 'duo-btn-orange' : 'duo-btn-green'
      } px-3.5 py-1.5 rounded-xl text-xs font-black`;
      playBtn.innerHTML = isPlaying
        ? `⏸ ${lang === 'en' ? 'Pause' : 'Tạm dừng'}`
        : `▶ ${lang === 'en' ? 'Resume' : 'Chạy tiếp'}`;
    }

    const playbackBar = document.getElementById('sim60PlaybackBar');
    if (playbackBar) {
      playbackBar.classList.remove('hidden');
      const bPause = document.getElementById('sim60BottomPauseBtn');
      if (bPause) {
        bPause.className = `duo-btn ${
          isPlaying ? 'duo-btn-orange' : 'duo-btn-green'
        } px-4 py-2 rounded-xl text-xs ${isFormulaMode ? '' : 'sm:text-sm'} font-black shrink-0 flex items-center gap-1.5`;
        bPause.innerHTML = isPlaying
          ? `⏸ ${lang === 'en' ? 'Pause' : 'Tạm dừng'}`
          : stageCompletedOverlayShown && isFormulaMode
          ? `▶ ${lang === 'en' ? 'Play Again' : 'Phát lại'}`
          : `▶ ${lang === 'en' ? 'Play' : isFormulaMode ? 'Phát' : 'Tiếp tục'}`;
      }
      const pHint = document.getElementById('sim60PausedHint');
      if (pHint) {
        pHint.classList.toggle('hidden', isPlaying || stageCompletedOverlayShown);
      }
      syncScrubDOM();
    }

    const endPill = document.getElementById('sim60Step2EndPill');
    if (endPill) {
      endPill.classList.toggle('hidden', !(isFormulaMode && stageCompletedOverlayShown));
      const nextPillBtn = document.getElementById('sim60Step2NextPillBtn');
      if (nextPillBtn && step2Spec) {
        const curCl = getActiveDockClause(1);
        const curIdx = curCl ? step2Spec.clauses.findIndex((c) => c.id === curCl.id) : 0;
        const hasNext = curIdx >= 0 && curIdx + 1 < step2Spec.clauses.length;
        nextPillBtn.classList.remove('hidden');
        nextPillBtn.textContent = hasNext
          ? lang === 'en'
            ? 'Next →'
            : 'Tiếp theo →'
          : lang === 'en'
          ? 'Start Quiz →'
          : 'Vào Quiz →';
      }
    }

    const overlay = document.getElementById('stage-blur-overlay');
    if (overlay) {
      if (!isFormulaMode && subStep === 2 && stageCompletedOverlayShown) {
        const titleEl = document.getElementById('sim60OverlayTitle');
        const descEl = document.getElementById('sim60OverlayDesc');
        const hookBox = document.getElementById('sim60HookBox');
        const nextBtn = document.getElementById('sim60NextStageBtn');
        const isLast = stageIndex >= mod.stages.length - 1;
        const hookData = isLast && getHook ? getHook() : null;
        if (titleEl) titleEl.textContent = t(stage.summaryTitle, lang);
        if (descEl) descEl.textContent = t(stage.summaryDesc, lang);
        if (hookBox) {
          if (hookData) {
            const curGuess = getHookGuess ? getHookGuess() : '';
            const safeQuestion = hookData.question
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');
            let inputHtml = '';
            if (hookData.quickType === 'choice' && Array.isArray(hookData.quickOptions) && hookData.quickOptions.length > 0) {
              inputHtml = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">${hookData.quickOptions
                .map((opt) => {
                  const safeOpt = opt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
                  const active = curGuess === opt;
                  return `<button type="button" data-hook-opt="${safeOpt}" class="sim60-hook-opt px-3 py-2 rounded-xl border text-xs font-extrabold text-left cursor-pointer transition-colors ${
                    active
                      ? 'bg-amber-400 border-amber-500 text-slate-950'
                      : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-100'
                  }">${safeOpt}</button>`;
                })
                .join('')}</div>`;
            } else {
              const safeVal = curGuess.replace(/"/g, '&quot;');
              const safePh = (hookData.placeholder || (lang === 'en' ? 'Quick guess (optional)...' : 'Đoán nhanh (không bắt buộc)...')).replace(/"/g, '&quot;');
              inputHtml = `<input id="sim60HookInput" type="text" inputmode="decimal" value="${safeVal}" placeholder="${safePh}" class="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white text-slate-900 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-400" />`;
            }
            hookBox.innerHTML = `
              <div class="text-[11px] font-black uppercase tracking-wider text-amber-700">
                ❓ ${lang === 'en' ? 'Pause & Think Before Step 2' : 'Câu hỏi treo — Hãy thử đoán nhanh'}
              </div>
              <div class="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug">${safeQuestion}</div>
              ${inputHtml}
            `;
            hookBox.classList.remove('hidden');
            hookBox.querySelectorAll<HTMLButtonElement>('.sim60-hook-opt').forEach((optBtn) => {
              optBtn.addEventListener('click', () => {
                const chosen = optBtn.dataset.hookOpt || '';
                if (onSaveHookGuess) onSaveHookGuess(chosen);
                hookBox.querySelectorAll<HTMLButtonElement>('.sim60-hook-opt').forEach((other) => {
                  const isAct = (other.dataset.hookOpt || '') === chosen;
                  other.className = `sim60-hook-opt px-3 py-2 rounded-xl border text-xs font-extrabold text-left cursor-pointer transition-colors ${
                    isAct
                      ? 'bg-amber-400 border-amber-500 text-slate-950'
                      : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-100'
                  }`;
                });
              });
            });
            const hookInput = document.getElementById('sim60HookInput') as HTMLInputElement | null;
            if (hookInput && onSaveHookGuess) {
              hookInput.addEventListener('input', () => {
                onSaveHookGuess(hookInput.value);
              });
            }
          } else {
            hookBox.innerHTML = '';
            hookBox.classList.add('hidden');
          }
        }
        if (nextBtn) {
          nextBtn.textContent = isLast
            ? hookData
              ? lang === 'en'
                ? 'See Explanation in Step 2 →'
                : 'Để xem bước sau giải thích →'
              : lang === 'en'
              ? 'Continue to Formulas & Example →'
              : 'Sang Bước 2: Công thức & Ví dụ →'
            : lang === 'en'
            ? 'Start Next Step →'
            : 'Bắt đầu bước tiếp theo →';
        }
        overlay.classList.remove('hidden');
      } else {
        overlay.classList.add('hidden');
      }
    }

    if (isFormulaMode) {
      renderStep2FormulaDeck(false);
    }

    if (isSimGuideOpen) {
      refreshSimGuideSpotlight();
    }
  }

  function refreshInspectUI(): void {
    const lang = getLang();
    const cardEl = document.getElementById('sim60InspectCard');
    if (!cardEl) return;

    if (!selectedInspectCard) {
      cardEl.classList.add('hidden');
      cardEl.innerHTML = '';
      return;
    }

    let formulaLinkHtml = '';
    if (isFormulaMode && step2Spec && selectedInspectId) {
      const matched = getClausesForHitbox(selectedInspectId);
      if (matched.length > 0) {
        const itemsHtml = matched
          .slice(0, 2)
          .map((mc) => {
            const ev = mc.evaluate(params, variantId, lang);
            return `
              <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 border border-amber-400/35 rounded-xl px-3 py-2">
                <div class="min-w-0">
                  <div class="text-[11px] font-black text-amber-300 truncate">${escapeHtml(mc.symbolic)}</div>
                  <div class="text-[11px] font-bold text-emerald-300 tabular-nums truncate">➔ ${escapeHtml(ev.result)}</div>
                </div>
                <button type="button" data-inspect-focus-clause="${mc.id}" class="sim60-inspect-focus-btn px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10.5px] font-black whitespace-nowrap shrink-0 cursor-pointer">
                  ${lang === 'en' ? 'Show Formula →' : 'Xem công thức →'}
                </button>
              </div>
            `;
          })
          .join('');
        formulaLinkHtml = `
          <div class="mt-2.5 pt-2 border-t border-white/10 space-y-1.5">
            <div class="text-[10.5px] font-black uppercase tracking-wider text-sky-300">
              🔗 ${lang === 'en' ? 'Linked to Formula' : 'Kết nối với công thức'}
            </div>
            ${itemsHtml}
          </div>
        `;
      }
    }

    const badgeBg = selectedInspectCard.color || '#f97316';
    const symbolPillHtml = selectedInspectCard.symbolBadge
      ? `<span class="px-2 py-0.5 rounded-md font-mono font-black text-xs border" style="color:${badgeBg}; border-color:${badgeBg}; background:${badgeBg}20;">${escapeHtml(
          selectedInspectCard.symbolBadge
        )}</span>`
      : '';

    cardEl.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1 min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-slate-950 font-black text-[10px] uppercase tracking-wider" style="background:${badgeBg}">
              ${escapeHtml(selectedInspectCard.category)}
            </span>
            ${symbolPillHtml}
            <span class="font-black text-sm sm:text-base text-white">${escapeHtml(selectedInspectCard.name)}</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-100 leading-relaxed">${escapeHtml(selectedInspectCard.role)}</p>
          ${formulaLinkHtml}
        </div>
        <button type="button" id="sim60CloseInspectBtn" class="text-slate-400 hover:text-white font-black text-lg px-2 cursor-pointer shrink-0" title="${
          lang === 'en' ? 'Close' : 'Đóng'
        }">✕</button>
      </div>
    `;
    cardEl.classList.remove('hidden');
    cardEl.querySelectorAll<HTMLButtonElement>('.sim60-inspect-focus-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.inspectFocusClause;
        if (cid) focusClauseAndSeek(cid, null, false);
      });
    });
    const closeBtn = document.getElementById('sim60CloseInspectBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        selectedInspectId = null;
        selectedInspectCard = null;
        selectedFormulaTokenIdx = null;
        selectedFormulaTokenHitboxes = null;
        lastSyncedTokenMask = '';
        refreshInspectUI();
        if (isFormulaMode) {
          const curDur = getStageDuration(getCurStage());
          syncLiveTelemetryAndStepsDOM(curDur > 0 ? stageTime / curDur : 0);
        }
      });
    }
  }

  function syncScrubDOM(): void {
    const stage = getCurStage();
    const scrub = document.getElementById('sim60ScrubRange') as HTMLInputElement | null;
    const tLabel = document.getElementById('sim60TimeLabel');
    if (isFormulaMode && step2Spec) {
      const cl = getActiveDockClause(0);
      const tl = getStep2Timeline(cl, stage, getLang());
      const ratio = tl.totalDuration > 0 ? Math.max(0, Math.min(1, timelineTime / tl.totalDuration)) : 0;
      if (scrub && !isScrubbing) {
        scrub.value = String(Math.round(ratio * 1000));
      }
      if (tLabel) {
        tLabel.textContent = `${timelineTime.toFixed(1)}s / ${tl.totalDuration.toFixed(1)}s`;
      }
      return;
    }
    const dur = getStageDuration(stage);
    const ratio = dur > 0 ? Math.max(0, Math.min(1, stageTime / dur)) : 0;
    if (scrub && !isScrubbing) {
      scrub.value = String(Math.round(ratio * 1000));
    }
    if (tLabel) {
      tLabel.textContent = `${stageTime.toFixed(1)}s / ${dur.toFixed(1)}s`;
    }
  }

  function replayCurrentFormula(): void {
    stageCompletedOverlayShown = false;
    subStep = 2;
    timelineTime = 0;
    stageTime = 0;
    isPlaying = true;
    selectedFormulaTokenIdx = null;
    selectedFormulaTokenHitboxes = null;
    selectedInspectId = null;
    selectedInspectCard = null;
    lastSyncedStepIdx = -1;
    lastSyncedTokenMask = '';
    lastDwellStatusKey = '';
    firedMilestones.clear();
    refreshStageUI();
    refreshInspectUI();
    if (isFormulaMode) {
      renderStep2FormulaDeck(true);
    }
  }

  function togglePlayPause(): void {
    if (subStep !== 2) return;
    if (stageCompletedOverlayShown) {
      replayCurrentFormula();
      return;
    }
    isPlaying = !isPlaying;
    lastSyncedStepIdx = -1;
    lastSyncedIsDwelling = !lastSyncedIsDwelling;
    refreshStageUI();
    if (isFormulaMode) {
      const curDur = getStageDuration(getCurStage());
      syncLiveTelemetryAndStepsDOM(curDur > 0 ? stageTime / curDur : 0);
    }
  }

  function seekStageTime(nextTime: number, pauseAfter = true): void {
    if (subStep !== 2) return;
    const stage = getCurStage();
    const dur = getStageDuration(stage);
    if (isFormulaMode && step2Spec) {
      const cl = getActiveDockClause(0);
      const tl = getStep2Timeline(cl, stage, getLang());
      timelineTime = Math.max(0, Math.min(tl.totalDuration, nextTime));
      const snap = evalStep2Timeline(tl, timelineTime);
      stageTime = snap.stageProgress * dur;
      stageCompletedOverlayShown = snap.done;
    } else {
      stageTime = Math.max(0, Math.min(dur, nextTime));
      if (stageTime < dur) {
        stageCompletedOverlayShown = false;
      }
    }
    firedMilestones.clear();
    if (pauseAfter) isPlaying = false;
    lastSyncedTokenMask = '';
    lastDwellStatusKey = '';
    lastSyncedStepIdx = -1;
    refreshStageUI();
    if (isFormulaMode) {
      renderStep2FormulaDeck(true);
    }
  }

  function jumpToStage(idx: number): void {
    stageIndex = Math.max(0, Math.min(mod.stages.length - 1, idx));
    subStep = 2;
    timelineTime = 0;
    stageTime = 0;
    isPlaying = true;
    stageCompletedOverlayShown = false;
    selectedFormulaTokenIdx = null;
    selectedFormulaTokenHitboxes = null;
    selectedInspectId = null;
    selectedInspectCard = null;
    droppedItemIds = (mod.stages[stageIndex]?.trayItems || []).map((i) => i.id);
    firedMilestones.clear();
    lastSyncedStepIdx = -1;
    lastSyncedTokenMask = '';
    lastDwellStatusKey = '';
    if (isFormulaMode && step2Spec) {
      const matched = step2Spec.clauses.find((c) => c.stageIndex === stageIndex);
      if (matched) lockedClauseId = matched.id;
      recordExplored(`stage:${stageIndex}`);
    }
    refreshStageUI();
    refreshInspectUI();
    if (isFormulaMode) {
      renderStep2FormulaDeck(true);
    }
  }

  const SPOTLIGHT_CLASSES = ['ring-4', 'ring-amber-400', 'shadow-[0_0_24px_rgba(251,191,36,0.7)]'];

  function clearGuideSpotlights(): void {
    spotlightElements.forEach((el) => {
      SPOTLIGHT_CLASSES.forEach((cls) => el.classList.remove(cls));
    });
    spotlightElements = [];
  }

  function refreshSimGuideSpotlight(): void {
    clearGuideSpotlights();
    const panel = document.getElementById('sim60DetailedGuidePanel');
    if (!panel) return;
    if (!isSimGuideOpen) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');

    const lang = getLang();
    const steps = [
      {
        pill: lang === 'en' ? '1. Speed & Scrub' : '1. Tua & Dừng',
        visual: '[0.5x]  [⚡]  [⏸ Space]  [◀ ▶]',
        caption: lang === 'en' ? 'Slow, fast, pause & seek' : 'Chỉnh tốc độ & tua như video',
        demoLabel: lang === 'en' ? '⏸ Try Scrubber' : '⏸ Thử thanh tua',
        targets: ['sim60ToolbarControls', 'sim60PlaybackBar'],
      },
      {
        pill: lang === 'en' ? '2. Tap Canvas' : '2. Soi hình',
        visual: lang === 'en' ? '👆 Tap Figure ➔ 📖 Info Card' : '👆 Chạm phân tử ➔ 📖 Thẻ SGK',
        caption: lang === 'en' ? 'Click glowing ring on picture' : 'Bấm trực tiếp vào hình vẽ',
        demoLabel: lang === 'en' ? '🔍 Inspect Sample' : '🔍 Soi thử 1 hình',
        targets: ['sim60CanvasWrap'],
      },
      {
        pill: lang === 'en' ? '3. Switch Scene' : '3. Đổi cảnh',
        visual: lang === 'en' ? '[Stage 1·2·3] + [Variants]' : '[Giai đoạn 1·2·3] + [Nút cam]',
        caption: lang === 'en' ? 'Jump stages or compare cases' : 'Đổi chặng hoặc so sánh dạng',
        demoLabel: lang === 'en' ? '⏭ Next Stage' : '⏭ Sang chặng kế',
        targets: ['sim60StageBar', 'sim60VariantBar'],
      },
    ];

    if (guideFocusStep >= steps.length) guideFocusStep = 0;
    const cur = steps[guideFocusStep] || steps[0];
    cur.targets.forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.classList.contains('hidden')) {
        SPOTLIGHT_CLASSES.forEach((cls) => el.classList.add(cls));
        spotlightElements.push(el);
      }
    });

    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10">
        <div class="flex flex-wrap items-center gap-1.5">
          ${steps
            .map(
              (st, idx) => `
            <button type="button" data-guide-step="${idx}" class="sim60-guide-tab px-2.5 py-1 rounded-xl text-[11px] font-black cursor-pointer transition-all ${
                idx === guideFocusStep
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }">${st.pill}</button>
          `
            )
            .join('')}
        </div>
        <button type="button" id="sim60GuideDismissBtn" class="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-rose-500/30 text-xs font-black text-slate-200 cursor-pointer">✕</button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex flex-wrap items-center gap-2.5 min-w-0">
          <span class="px-2.5 py-1 rounded-xl bg-slate-900 border border-amber-400/50 text-xs font-black text-amber-300 tracking-wide">${cur.visual}</span>
          <span class="text-xs font-bold text-slate-200">${cur.caption}</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" id="sim60GuideDemoBtn" class="duo-btn duo-btn-green px-3 py-1.5 rounded-xl text-[11px] font-black uppercase">${cur.demoLabel}</button>
          <button type="button" id="sim60GuideNextBtn" class="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-black text-sky-300 cursor-pointer">${
            guideFocusStep < steps.length - 1 ? (lang === 'en' ? 'Next →' : 'Tiếp →') : (lang === 'en' ? 'Done ✓' : 'Xong ✓')
          }</button>
        </div>
      </div>
    `;

    panel.querySelectorAll<HTMLButtonElement>('.sim60-guide-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        guideFocusStep = Number(tab.dataset.guideStep) || 0;
        refreshSimGuideSpotlight();
      });
    });

    const dismissBtn = document.getElementById('sim60GuideDismissBtn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => setSimGuideOpen(false));
    }

    const nextBtn = document.getElementById('sim60GuideNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (guideFocusStep < steps.length - 1) {
          guideFocusStep += 1;
          refreshSimGuideSpotlight();
        } else {
          setSimGuideOpen(false);
        }
      });
    }

    const demoBtn = document.getElementById('sim60GuideDemoBtn');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        if (guideFocusStep === 0) {
          const st = getCurStage();
          seekStageTime(Math.max(0.6, getStageDuration(st) * 0.25), true);
        } else if (guideFocusStep === 1) {
          isPlaying = false;
          refreshStageUI();
          setTimeout(() => {
            if (currentHitboxes.length > 0) {
              const hb = currentHitboxes[0];
              const l = getLang();
              selectedInspectId = hb.id;
              selectedInspectCard = {
                name: t(hb.name, l),
                category: t(hb.category, l),
                role: t(hb.role, l),
              };
              synth.pair();
              refreshInspectUI();
              onInspect(hb.infoKey, selectedInspectCard);
            }
          }, 90);
        } else {
          const nextIdx = (stageIndex + 1) % mod.stages.length;
          jumpToStage(nextIdx);
        }
      });
    }
  }

  function setSimGuideOpen(open: boolean): void {
    isSimGuideOpen = open;
    const toggleBtn = document.getElementById('sim60GuideToggleBtn');
    if (toggleBtn) {
      toggleBtn.className = `duo-btn ${
        isSimGuideOpen ? 'duo-btn-blue' : 'duo-btn-white'
      } px-3 py-1.5 rounded-xl text-xs font-black`;
    }
    if (isSimGuideOpen) {
      refreshSimGuideSpotlight();
    } else {
      clearGuideSpotlights();
      const panel = document.getElementById('sim60DetailedGuidePanel');
      if (panel) panel.classList.add('hidden');
    }
  }

  function bindShellControls(): void {
    const guideToggleBtn = document.getElementById('sim60GuideToggleBtn');
    if (guideToggleBtn) {
      guideToggleBtn.addEventListener('click', () => {
        if (!isSimGuideOpen) {
          guideFocusStep = 0;
        }
        setSimGuideOpen(!isSimGuideOpen);
      });
    }

    document.querySelectorAll<HTMLButtonElement>('.sim60-speed-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const nextSpeed = Number(b.dataset.speed) || 1;
        // Preserve relative progress when switching between 0.5x and 1x in Step 2 (dwell sec adjusts smoothly)
        if (isFormulaMode && step2Spec) {
          const cl = getActiveDockClause(0);
          const stage = getCurStage();
          const oldTl = getStep2Timeline(cl, stage, getLang());
          const frac = oldTl.totalDuration > 0 ? timelineTime / oldTl.totalDuration : 0;
          simSpeed = nextSpeed;
          const newTl = getStep2Timeline(cl, stage, getLang());
          timelineTime = Math.max(0, Math.min(newTl.totalDuration, frac * newTl.totalDuration));
          syncScrubDOM();
        } else {
          simSpeed = nextSpeed;
        }
        document.querySelectorAll<HTMLButtonElement>('.sim60-speed-btn').forEach((other) => {
          const act = Number(other.dataset.speed) === simSpeed;
          other.className = `sim60-speed-btn ${isFormulaMode ? 'px-3' : 'px-2.5'} py-1 rounded-lg text-[11px] font-black cursor-pointer transition-colors ${
            act ? 'bg-[#1cb0f6] text-white' : 'text-slate-300 hover:bg-slate-800'
          }`;
        });
      });
    });

    const turboBtn = document.getElementById('sim60TurboBtn');
    if (turboBtn) {
      const startTurbo = () => {
        isTurboHeld = true;
        turboBtn.classList.add('ring-2', 'ring-amber-300');
      };
      const stopTurbo = () => {
        isTurboHeld = false;
        turboBtn.classList.remove('ring-2', 'ring-amber-300');
      };
      turboBtn.addEventListener('pointerdown', startTurbo);
      turboBtn.addEventListener('pointerup', stopTurbo);
      turboBtn.addEventListener('pointerleave', stopTurbo);
      turboBtn.addEventListener('pointercancel', stopTurbo);
    }

    const playBtn = document.getElementById('sim60PlayPauseBtn');
    if (playBtn) {
      playBtn.addEventListener('click', togglePlayPause);
    }

    const bottomPauseBtn = document.getElementById('sim60BottomPauseBtn');
    if (bottomPauseBtn) {
      bottomPauseBtn.addEventListener('click', togglePlayPause);
    }

    const replaySimpleBtn = document.getElementById('sim60ReplayBtn');
    if (replaySimpleBtn) {
      replaySimpleBtn.addEventListener('click', replayCurrentFormula);
    }

    const stepBackBtn = document.getElementById('sim60StepBackBtn');
    if (stepBackBtn) {
      stepBackBtn.addEventListener('click', () => {
        seekStageTime((isFormulaMode ? timelineTime : stageTime) - 0.5, true);
      });
    }

    const stepFwdBtn = document.getElementById('sim60StepFwdBtn');
    if (stepFwdBtn) {
      stepFwdBtn.addEventListener('click', () => {
        seekStageTime((isFormulaMode ? timelineTime : stageTime) + 0.5, true);
      });
    }

    const scrubRange = document.getElementById('sim60ScrubRange') as HTMLInputElement | null;
    if (scrubRange) {
      scrubRange.addEventListener('pointerdown', () => {
        isScrubbing = true;
      });
      scrubRange.addEventListener('pointerup', () => {
        isScrubbing = false;
      });
      scrubRange.addEventListener('input', () => {
        const stage = getCurStage();
        const frac = Number(scrubRange.value) / 1000;
        if (isFormulaMode && step2Spec) {
          const tl = getStep2Timeline(getActiveDockClause(0), stage, getLang());
          seekStageTime(frac * tl.totalDuration, true);
        } else {
          seekStageTime(frac * getStageDuration(stage), true);
        }
      });
    }

    const resetBtn = document.getElementById('sim60ResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        lessonState = mod.initLessonState();
        brownianPool = mod.initBrownianPool(LOGICAL_W, LOGICAL_H);
        particles.length = 0;
        selectedInspectId = null;
        selectedInspectCard = null;
        if (isFormulaMode && step2Spec) {
          params = { ...step2Spec.defaultParams };
          activePresetId = step2Spec.presets.length > 0 ? step2Spec.presets[0].id : null;
          if (step2Spec.presets[0]?.variantId) {
            variantId = step2Spec.presets[0].variantId;
          }
          const lang = getLang();
          document.querySelectorAll<HTMLButtonElement>('.sim60-step2-preset').forEach((other) => {
            const act = other.dataset.step2Preset === activePresetId;
            other.className = `sim60-step2-preset px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
              act ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`;
          });
          step2Spec.sliders.forEach((sl) => {
            const val = typeof params[sl.key] === 'number' ? (params[sl.key] as number) : sl.defaultValue;
            const inputEl = document.getElementById(`sim60Slider_${sl.key}`) as HTMLInputElement | null;
            if (inputEl) inputEl.value = String(val);
            const valEl = document.getElementById(`sim60SliderVal_${sl.key}`);
            if (valEl) {
              const formatted = sl.formatValue
                ? sl.formatValue(val, lang)
                : val.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
              valEl.textContent = `${formatted} ${t(sl.unit, lang)}`;
            }
          });
          lastRevealMask = '';
          lockedClauseId = step2Spec.clauses[0]?.id || null;
          lastSyncedIsDwelling = false;
          renderLabChallengeBox();
        }
        refreshInspectUI();
        jumpToStage(0);
      });
    }

    if (isFormulaMode) {
      document.querySelectorAll<HTMLButtonElement>('.sim60-step2-preset').forEach((pb) => {
        pb.addEventListener('click', () => {
          if (!step2Spec) return;
          const pid = pb.dataset.step2Preset;
          const pr = step2Spec.presets.find((p) => p.id === pid);
          if (!pr) return;
          const curDur = getStageDuration(getCurStage());
          const curProg = curDur > 0 ? Math.max(0, Math.min(1, stageTime / curDur)) : 1;
          const prevSnap = snapshotDockResult(curProg);

          activePresetId = pr.id;
          if (pr.variantId) variantId = pr.variantId;
          if (pr.params) {
            Object.assign(params, pr.params);
          }
          const lang = getLang();
          document.querySelectorAll<HTMLButtonElement>('.sim60-step2-preset').forEach((other) => {
            const act = other.dataset.step2Preset === activePresetId;
            other.className = `sim60-step2-preset px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
              act ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`;
          });
          step2Spec.sliders.forEach((sl) => {
            const val = typeof params[sl.key] === 'number' ? (params[sl.key] as number) : sl.defaultValue;
            const inputEl = document.getElementById(`sim60Slider_${sl.key}`) as HTMLInputElement | null;
            if (inputEl) inputEl.value = String(val);
            const valEl = document.getElementById(`sim60SliderVal_${sl.key}`);
            if (valEl) {
              const formatted = sl.formatValue
                ? sl.formatValue(val, lang)
                : val.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
              valEl.textContent = `${formatted} ${t(sl.unit, lang)}`;
            }
          });
          recordExplored(`preset:${pr.id}`);
          synth.pair();
          if (typeof pr.jumpStage === 'number') {
            jumpToStage(pr.jumpStage);
          } else {
            timelineTime = 0;
            stageTime = 0;
            isPlaying = true;
            stageCompletedOverlayShown = false;
            lastSyncedStepIdx = -1;
            lastSyncedTokenMask = '';
            lastDwellStatusKey = '';
            lastSyncedIsDwelling = false;
            firedMilestones.clear();
            refreshStageUI();
          }
          const nextDur = getStageDuration(getCurStage());
          const nextProg = nextDur > 0 ? Math.max(0, Math.min(1, stageTime / nextDur)) : 1;
          triggerParamDeltaFeedback(prevSnap, nextProg);
          checkLabChallengeCompletion();
          renderStep2FormulaDeck(true);
        });
      });

      document.querySelectorAll<HTMLInputElement>('.sim60-step2-slider').forEach((slEl) => {
        slEl.addEventListener('input', () => {
          if (!step2Spec) return;
          const key = slEl.dataset.sliderKey;
          if (!key) return;
          const curDur = getStageDuration(getCurStage());
          const curProg = curDur > 0 ? Math.max(0, Math.min(1, stageTime / curDur)) : 1;
          const prevSnap = snapshotDockResult(curProg);

          const numVal = Number(slEl.value);
          params[key] = numVal;
          activePresetId = null;
          document.querySelectorAll<HTMLButtonElement>('.sim60-step2-preset').forEach((other) => {
            other.className =
              'sim60-step2-preset px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap bg-slate-800 text-slate-200 hover:bg-slate-700';
          });
          const spec = step2Spec.sliders.find((s) => s.key === key);
          const valEl = document.getElementById(`sim60SliderVal_${key}`);
          const lang = getLang();
          if (spec && valEl) {
            const formatted = spec.formatValue
              ? spec.formatValue(numVal, lang)
              : numVal.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
            valEl.textContent = `${formatted} ${t(spec.unit, lang)}`;
          }
          recordExplored(`slider:${key}`);
          triggerParamDeltaFeedback(prevSnap, curProg);
          checkLabChallengeCompletion();
          updateFormulaValuesInPlace(curProg);
        });
        slEl.addEventListener('change', () => {
          if (!step2Spec) return;
          renderStep2FormulaDeck(true);
        });
      });

      document.querySelectorAll<HTMLButtonElement>('.sim60-extra-tab-btn').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const tabKey = tabBtn.dataset.extraTab as 'chart' | 'challenge' | 'example' | undefined;
          if (!tabKey) return;
          activeExtraTab = activeExtraTab === tabKey ? null : tabKey;
          syncExtrasDrawerDOM();
          if (activeExtraTab === 'chart') {
            bindChartDragEvents();
          }
        });
      });

      const step2ReplayPillBtn = document.getElementById('sim60Step2ReplayPillBtn');
      if (step2ReplayPillBtn) {
        step2ReplayPillBtn.addEventListener('click', replayCurrentFormula);
      }

      const step2NextPillBtn = document.getElementById('sim60Step2NextPillBtn');
      if (step2NextPillBtn) {
        step2NextPillBtn.addEventListener('click', () => {
          if (!step2Spec) return;
          const curCl = getActiveDockClause(1);
          const curIdx = curCl ? step2Spec.clauses.findIndex((c) => c.id === curCl.id) : 0;
          if (curIdx >= 0 && curIdx + 1 < step2Spec.clauses.length) {
            focusClauseAndSeek(step2Spec.clauses[curIdx + 1].id, null, true);
          } else if (onNextStep3) {
            onNextStep3();
          }
        });
      }
    }

    const nextStageBtn = document.getElementById('sim60NextStageBtn');
    if (nextStageBtn) {
      nextStageBtn.addEventListener('click', () => {
        if (stageIndex < mod.stages.length - 1) {
          jumpToStage(stageIndex + 1);
        } else {
          onNextStep2();
        }
      });
    }

    const inspectOverlayBtn = document.getElementById('sim60InspectOverlayBtn');
    if (inspectOverlayBtn) {
      inspectOverlayBtn.addEventListener('click', () => {
        stageCompletedOverlayShown = false;
        isPlaying = false;
        refreshStageUI();
      });
    }

    const replayBtn = document.getElementById('sim60ReplayStageBtn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        stageCompletedOverlayShown = false;
        subStep = 2;
        stageTime = 0;
        isPlaying = true;
        firedMilestones.clear();
        refreshStageUI();
      });
    }

    document.querySelectorAll<HTMLButtonElement>('.sim60-variant-btn').forEach((vb) => {
      vb.addEventListener('click', () => {
        const nextVar = vb.dataset.variant;
        if (!nextVar) return;
        variantId = nextVar;
        document.querySelectorAll<HTMLButtonElement>('.sim60-variant-btn').forEach((other) => {
          const act = other.dataset.variant === variantId;
          other.className = `sim60-variant-btn duo-btn px-3 py-1 rounded-xl text-xs font-black ${
            act ? 'duo-btn-orange' : 'duo-btn-white'
          }`;
        });
        if (subStep === 2) {
          stageTime = 0;
          isPlaying = true;
          stageCompletedOverlayShown = false;
          firedMilestones.clear();
          refreshStageUI();
        }
      });
    });

    function findHitboxAt(lx: number, ly: number): InspectableHitbox | null {
      for (let i = currentHitboxes.length - 1; i >= 0; i--) {
        const hb = currentHitboxes[i];
        if (hb.shape === 'rect' && hb.w && hb.h) {
          if (lx >= hb.x && lx <= hb.x + hb.w && ly >= hb.y && ly <= hb.y + hb.h) {
            return hb;
          }
        } else {
          const dist = Math.hypot(lx - hb.x, ly - hb.y);
          if (dist <= hb.r) {
            return hb;
          }
        }
      }
      return null;
    }

    // Canvas Hover Highlight & Click-to-Inspect
    const canvas = document.getElementById('dna-sim-canvas') as HTMLCanvasElement | null;
    if (canvas) {

      canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const lx = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
        const ly = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;
        const hit = findHitboxAt(lx, ly);
        hoveredInspectId = hit ? hit.id : null;
        canvas.style.cursor = hit ? 'pointer' : 'default';

        if (isFormulaMode) {
          const match = hit ? findMatchedFormulaForHitbox(hit.id) : null;
          const nextCid = match ? match.clause.id : null;
          const nextSym = match && match.varChip ? match.varChip.symbol : null;
          if (nextCid !== canvasHoverClauseId || nextSym !== canvasHoverVarSym) {
            canvasHoverClauseId = nextCid;
            canvasHoverVarSym = nextSym;
            syncFormulaHoverClasses();
          }
        }
      });

      canvas.addEventListener('mouseleave', () => {
        hoveredInspectId = null;
        canvas.style.cursor = 'default';
        if (isFormulaMode && (canvasHoverClauseId || canvasHoverVarSym)) {
          canvasHoverClauseId = null;
          canvasHoverVarSym = null;
          syncFormulaHoverClasses();
        }
      });

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const lx = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
        const ly = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;
        const lang = getLang();

        const hit = findHitboxAt(lx, ly);

        if (hit) {
          selectedInspectId = hit.id;
          selectedFormulaTokenIdx = null;
          selectedFormulaTokenHitboxes = null;
          selectedInspectCard = {
            name: t(hit.name, lang),
            category: t(hit.category, lang),
            role: t(hit.role, lang),
          };
          if (isFormulaMode && step2Spec) {
            // Pause smoothly so learner can read the Info Card calmly without losing current formula!
            isPlaying = false;
            const match = findMatchedFormulaForHitbox(hit.id);
            if (match && match.clause.id === lockedClauseId) {
              focusedClauseId = match.clause.id;
              focusedVarSymbol = match.varChip ? match.varChip.symbol : null;
            }
            recordExplored(`inspect:${hit.id}`);
            lastSyncedTokenMask = '';
            refreshStageUI();
            renderStep2FormulaDeck(true);
          }
          synth.pair();
          refreshInspectUI();
          onInspect(hit.infoKey, selectedInspectCard);
        } else {
          selectedInspectId = null;
          selectedInspectCard = null;
          selectedFormulaTokenIdx = null;
          selectedFormulaTokenHitboxes = null;
          lastSyncedTokenMask = '';
          refreshInspectUI();
          if (isFormulaMode) {
            const curDur = getStageDuration(getCurStage());
            syncLiveTelemetryAndStepsDOM(curDur > 0 ? stageTime / curDur : 0);
          }
        }
      });
    }
  }

  // ==================== 60FPS PHYSICS & RENDER LOOP ====================
  function frame(now: number): void {
    const rawDt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    const speedMult = simSpeed * (isTurboHeld ? 3.5 : 1);
    const dt = rawDt * speedMult;
    globalTime += rawDt;

    updateBrownian(rawDt);
    updateParticles(dt);

    const stage = getCurStage();
    const stageDur = getStageDuration(stage);
    if (subStep === 2 && isPlaying && !stageCompletedOverlayShown) {
      if (isFormulaMode && step2Spec) {
        const activeCl = getActiveDockClause(0);
        const tl = getStep2Timeline(activeCl, stage, getLang());
        const preSnap = evalStep2Timeline(tl, timelineTime);
        // During dwell pause (1.25s–1.5s), advance in real wall-clock seconds while holding canvas still.
        // During motion, advance at simSpeed (where 1x is already 50% slower than Step 1!).
        const stepDt = preSnap.isDwelling ? rawDt : rawDt * simSpeed;
        timelineTime += stepDt;
        const postSnap = evalStep2Timeline(tl, timelineTime);
        stageTime = postSnap.stageProgress * stageDur;

        if (postSnap.done || timelineTime >= tl.totalDuration) {
          timelineTime = tl.totalDuration;
          stageTime = stageDur;
          stageCompletedOverlayShown = true;
          isPlaying = false;
          synth.complete();
          spawnParticles(LOGICAL_W / 2, LOGICAL_H / 2, '#10b981', 26, 200);
          // Stay locked on the current formula — NEVER auto-advance!
          lastSyncedStepIdx = -1;
          lastDwellStatusKey = '';
          refreshStageUI();
          renderStep2FormulaDeck(true);
        } else {
          syncScrubDOM();
          syncLiveTelemetryAndStepsDOM(postSnap.stageProgress);
        }
      } else {
        stageTime += dt;
        if (stageTime >= stageDur) {
          stageTime = stageDur;
          stageCompletedOverlayShown = true;
          isPlaying = false;
          synth.complete();
          spawnParticles(LOGICAL_W / 2, LOGICAL_H / 2, '#10b981', 26, 200);
          refreshStageUI();
        } else {
          syncScrubDOM();
        }
      }
    }

    const canvas = document.getElementById('dna-sim-canvas') as HTMLCanvasElement | null;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dpr = canvas.width / LOGICAL_W;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        drawLabGrid(ctx, LOGICAL_W, LOGICAL_H);

        currentHitboxes = [];
        const lang = getLang();
        const progress =
          subStep === 1
            ? 0
            : Math.max(0, Math.min(1, stageDur > 0 ? stageTime / stageDur : 1));

        const hiCtx = getActiveHighlightContext(progress, lang);
        const runtime: SimRuntimeContext = {
          width: LOGICAL_W,
          height: LOGICAL_H,
          lang,
          mode,
          params,
          focusedClauseId: hiCtx.clauseId,
          focusedHitboxIds: hiCtx.patterns,
          stageIndex,
          subStep,
          stageTime,
          stageProgress: progress,
          globalTime,
          variantId,
          droppedItemIds,
          selectedInspectId,
          hitboxes: currentHitboxes,
          brownianPool,
          particles,
          sfx: {
            snap: () => synth.snap(),
            pair: () => synth.pair(),
            weld: () => synth.weld(),
            complete: () => synth.complete(),
          },
          spawnParticles,
          registerHitbox: (hb) => currentHitboxes.push(hb),
          emitMilestone: (key, fn) => {
            const fullKey = `${stageIndex}:${variantId}:${key}`;
            if (!firedMilestones.has(fullKey)) {
              firedMilestones.add(fullKey);
              fn();
            }
          },
        };

        drawBrownianPool(ctx, brownianPool, runtime);
        mod.renderCanvas(ctx, runtime, lessonState);
        if (isFormulaMode && step2Spec && subStep === 2) {
          const activeCalloutClause = getActiveDockClause(progress);
          if (
            activeCalloutClause &&
            (activeCalloutClause.stageIndex !== stageIndex || progress >= activeCalloutClause.revealAt)
          ) {
            renderCanvasFormulaVisualProof(
              ctx,
              activeCalloutClause.id,
              params,
              variantId,
              progress,
              stageIndex,
              globalTime,
              lang,
              hiCtx.isExplicit && hiCtx.clauseId === activeCalloutClause.id
            );
          }
          renderStep2FocusHalos(ctx, progress, lang);
          if (
            activeCalloutClause &&
            activeCalloutClause.getCallouts &&
            (activeCalloutClause.stageIndex !== stageIndex || progress >= activeCalloutClause.revealAt)
          ) {
            const list = activeCalloutClause.getCallouts(params, variantId, progress, lang);
            if (list.length > 0) {
              drawStep2CanvasCallouts(
                ctx,
                list,
                hiCtx.isExplicit && hiCtx.clauseId === activeCalloutClause.id
              );
            }
          }
        }
        renderParticles(ctx);
        renderInspectRing(ctx, lang);
        if (isFormulaMode && step2Spec) {
          updateLaserTetherBridge(progress, lang);
        }
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  buildShell();
  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(frame);
  if (step2Tour && !step2PromptShown) {
    step2PromptShown = true;
    requestAnimationFrame(() => step2Tour.openAskPrompt());
  }

  activeRefreshLang = () => {
    const prevInspectId = selectedInspectId;
    buildShell();
    if (prevInspectId) {
      const hb = currentHitboxes.find((h) => h.id === prevInspectId);
      if (hb) {
        const lang = getLang();
        selectedInspectCard = {
          name: t(hb.name, lang),
          category: t(hb.category, lang),
          role: t(hb.role, lang),
        };
        refreshInspectUI();
      }
    }
  };

  function onKeyDown(e: KeyboardEvent): void {
    if (e.code !== 'Space') return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
    if (subStep === 2) {
      e.preventDefault();
      togglePlayPause();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  (window as any).__openSim60InteractiveGuide = (scrollIntoView = true) => {
    guideFocusStep = 0;
    setSimGuideOpen(true);
    if (scrollIntoView) {
      const panel = document.getElementById('sim60DetailedGuidePanel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  activeDispose = () => {
    step2Tour?.destroy();
    clearGuideSpotlights();
    if (expandedContainerWidth) {
      container.classList.remove('max-w-7xl');
      container.classList.add('max-w-5xl');
    }
    if (deltaBannerTimer) {
      clearTimeout(deltaBannerTimer);
      deltaBannerTimer = null;
    }
    if ((window as any).__openSim60InteractiveGuide) {
      delete (window as any).__openSim60InteractiveGuide;
    }
    window.removeEventListener('keydown', onKeyDown);
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    isTurboHeld = false;
  };
}

import { SimLang } from './types';

export interface Step2GuideTourOptions {
  getLang: () => SimLang;
  onPauseIfPlaying?: () => boolean;
  onResume?: () => void;
  onTrySuccessSound?: () => void;
}

export interface Step2GuideTourHandle {
  openAskPrompt: () => void;
  startTour: () => void;
  destroy: () => void;
}

interface TourStepDef {
  id: string;
  selector: string;
  pad: number;
  title: { vi: string; en: string };
  desc: { vi: string; en: string };
  tryHint: { vi: string; en: string };
  doneHint: { vi: string; en: string };
  requireTry: boolean;
  matchEvent: (e: Event, targetEl: HTMLElement) => boolean;
}

const TOUR_STEPS: TourStepDef[] = [
  {
    id: 'canvas',
    selector: '#sim60CanvasWrap',
    pad: 8,
    title: {
      vi: 'Sơ đồ mô phỏng trực tiếp',
      en: 'Live Simulation Diagram',
    },
    desc: {
      vi: 'Hình vẽ chuyển động theo công thức. Bấm vào bất kỳ bộ phận nào trên hình để xem chú thích chi tiết.',
      en: 'The diagram animates with the formula. Tap any part of it to inspect its role.',
    },
    tryHint: {
      vi: 'Làm thử: Bấm vào một vùng bất kỳ trên hình sáng.',
      en: 'Try it: Click anywhere on the highlighted diagram.',
    },
    doneHint: {
      vi: 'Tuyệt vời! Bạn đã thử soi sơ đồ thành công.',
      en: 'Awesome! You interacted with the diagram.',
    },
    requireTry: true,
    matchEvent: (e, targetEl) => {
      if (e.type !== 'pointerdown' && e.type !== 'click') return false;
      const node = e.target as Node | null;
      return !!node && targetEl.contains(node);
    },
  },
  {
    id: 'sliders',
    selector: '#sim60Step2SandboxBar',
    pad: 8,
    title: {
      vi: 'Kéo số lượng & chọn tình huống',
      en: 'Quantity Sliders & Presets',
    },
    desc: {
      vi: 'Kéo thanh trượt để thay đổi số lượng hoặc bấm nút mẫu có sẵn — sơ đồ và kết quả sẽ tự co giãn theo ngay.',
      en: 'Drag a slider or pick a preset — the diagram and numbers scale instantly.',
    },
    tryHint: {
      vi: 'Làm thử: Kéo một thanh trượt hoặc bấm một nút mẫu.',
      en: 'Try it: Drag a slider or click a preset button.',
    },
    doneHint: {
      vi: 'Tuyệt vời! Mô phỏng đã thay đổi theo thao tác của bạn.',
      en: 'Great! The simulation updated live with your input.',
    },
    requireTry: true,
    matchEvent: (e, targetEl) => {
      const el = e.target as HTMLElement | null;
      if (!el || !targetEl.contains(el)) return false;
      if ((e.type === 'input' || e.type === 'change') && el.closest('.sim60-step2-slider')) {
        return true;
      }
      if (e.type === 'click' && el.closest('.sim60-step2-preset')) {
        return true;
      }
      return false;
    },
  },
  {
    id: 'formula',
    selector: '#sim60ActiveFormulaCard',
    pad: 8,
    title: {
      vi: 'Thẻ công thức tương tác',
      en: 'Interactive Formula Card',
    },
    desc: {
      vi: 'Mỗi ký hiệu màu gắn với một bộ phận trên hình. Bấm ký hiệu để nối tia sáng, hoặc bấm từng bước giải bên dưới.',
      en: 'Each colored symbol links to the diagram. Click a symbol to tether it, or select a step below.',
    },
    tryHint: {
      vi: 'Làm thử: Bấm một ký hiệu màu, số tham số hoặc bước giải.',
      en: 'Try it: Click a colored symbol, parameter, or step.',
    },
    doneHint: {
      vi: 'Chuẩn rồi! Ký hiệu và sơ đồ đã liên kết trực tiếp.',
      en: 'Nice! You linked the formula directly to the diagram.',
    },
    requireTry: true,
    matchEvent: (e, targetEl) => {
      if (e.type !== 'click' && e.type !== 'pointerdown') return false;
      const el = e.target as HTMLElement | null;
      if (!el || !targetEl.contains(el)) return false;
      return !!el.closest(
        '.sim60-token-var, .sim60-inline-param, .sim60-spot-clause, .sim60-step-btn'
      );
    },
  },
  {
    id: 'playback',
    selector: '#sim60PlaybackBar',
    pad: 8,
    title: {
      vi: 'Thanh điều khiển phát lại',
      en: 'Playback Controls',
    },
    desc: {
      vi: 'Tạm dừng, xem lại từ đầu, chọn tốc độ 0.5x/1x hoặc kéo thanh tua để quan sát kỹ từng khoảnh khắc.',
      en: 'Pause, replay, switch between 0.5x/1x speed, or scrub to any moment.',
    },
    tryHint: {
      vi: 'Làm thử: Bấm Tạm dừng/Phát, Xem lại, đổi tốc độ hoặc kéo thanh tua.',
      en: 'Try it: Toggle Pause/Play, Replay, speed, or scrub.',
    },
    doneHint: {
      vi: 'Tốt lắm! Bạn đã làm chủ thanh điều khiển mô phỏng.',
      en: 'Nice! You now control the simulation timeline.',
    },
    requireTry: true,
    matchEvent: (e, targetEl) => {
      const el = e.target as HTMLElement | null;
      if (!el || !targetEl.contains(el)) return false;
      if (
        e.type === 'click' &&
        el.closest('#sim60BottomPauseBtn, #sim60ReplayBtn, .sim60-speed-btn')
      ) {
        return true;
      }
      if ((e.type === 'input' || e.type === 'change') && el.closest('#sim60ScrubRange')) {
        return true;
      }
      return false;
    },
  },
  {
    id: 'extras',
    selector: '#sim60ExtrasTabs',
    pad: 8,
    title: {
      vi: 'Đồ thị, Thử thách & Ví dụ mẫu',
      en: 'Graph, Challenge & Example Tabs',
    },
    desc: {
      vi: 'Mở thêm đồ thị trực quan, thử thách thực hành nhỏ hoặc ví dụ giải mẫu từng bước để hiểu sâu hơn.',
      en: 'Open extra tabs to view live graphs, try mini challenges, or read worked examples.',
    },
    tryHint: {
      vi: 'Làm thử: Bấm mở một tab bất kỳ trong vùng sáng.',
      en: 'Try it: Click any tab in the highlighted bar.',
    },
    doneHint: {
      vi: 'Tuyệt vời! Bạn đã mở thử phần mở rộng.',
      en: 'Awesome! You opened an extra panel.',
    },
    requireTry: true,
    matchEvent: (e, targetEl) => {
      if (e.type !== 'click') return false;
      const el = e.target as HTMLElement | null;
      return !!el && targetEl.contains(el) && !!el.closest('.sim60-extra-tab-btn');
    },
  },
  {
    id: 'step3',
    selector: '#toStep3Btn',
    pad: 8,
    title: {
      vi: 'Sẵn sàng vào thực hành Quiz',
      en: 'Ready for the Practical Quiz',
    },
    desc: {
      vi: 'Sau khi khám phá xong Bước 2, bấm nút này để sang Bước 3 làm bài tập trắc nghiệm vận dụng.',
      en: 'Once you finish exploring Step 2, click this button to move to the Step 3 quiz.',
    },
    tryHint: {
      vi: 'Bạn đã xem xong tất cả các thành phần!',
      en: 'You have reviewed every component!',
    },
    doneHint: {
      vi: 'Sẵn sàng khám phá Bước 2 ngay thôi!',
      en: 'You are ready to explore Step 2!',
    },
    requireTry: false,
    matchEvent: () => false,
  },
];

function isVisibleEl(el: HTMLElement | null): el is HTMLElement {
  if (!el) return false;
  if (el.classList.contains('hidden')) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
}

export function createStep2GuideTour(opts: Step2GuideTourOptions): Step2GuideTourHandle {
  const { getLang, onPauseIfPlaying, onResume, onTrySuccessSound } = opts;

  let promptRoot: HTMLDivElement | null = null;
  let tourRoot: HTMLDivElement | null = null;
  let dimTop: HTMLDivElement | null = null;
  let dimBottom: HTMLDivElement | null = null;
  let dimLeft: HTMLDivElement | null = null;
  let dimRight: HTMLDivElement | null = null;
  let ringEl: HTMLDivElement | null = null;
  let arrowEl: HTMLDivElement | null = null;
  let cardEl: HTMLDivElement | null = null;

  let activeSteps: TourStepDef[] = [];
  let stepIdx = 0;
  let triedIds = new Set<string>();
  let trackRafId: number | null = null;
  let didPauseForPrompt = false;
  let destroyed = false;
  let tryListenersAttached = false;

  const esc = (s: string): string =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function removePrompt(): void {
    if (promptRoot) {
      promptRoot.remove();
      promptRoot = null;
    }
    window.removeEventListener('keydown', onPromptKeyDown);
  }

  function onPromptKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      removePrompt();
      if (didPauseForPrompt) {
        didPauseForPrompt = false;
        onResume?.();
      }
    }
  }

  function onTourKeyDown(e: KeyboardEvent): void {
    if (!tourRoot) return;
    if (e.key === 'Escape') {
      closeTour();
    } else if (e.key === 'ArrowRight') {
      if (stepIdx < activeSteps.length - 1) {
        goToStep(stepIdx + 1);
      }
    } else if (e.key === 'ArrowLeft') {
      if (stepIdx > 0) {
        goToStep(stepIdx - 1);
      }
    }
  }

  function onDocTryEvent(e: Event): void {
    if (!tourRoot || activeSteps.length === 0) return;
    const step = activeSteps[stepIdx];
    if (!step || !step.requireTry || triedIds.has(step.id)) return;
    const targetEl = document.querySelector<HTMLElement>(step.selector);
    if (!isVisibleEl(targetEl)) return;
    if (step.matchEvent(e, targetEl)) {
      triedIds.add(step.id);
      onTrySuccessSound?.();
      updateCardContent();
      updateRingState(true);
    }
  }

  function attachTryListeners(): void {
    if (tryListenersAttached) return;
    tryListenersAttached = true;
    document.addEventListener('click', onDocTryEvent, true);
    document.addEventListener('pointerdown', onDocTryEvent, true);
    document.addEventListener('input', onDocTryEvent, true);
    document.addEventListener('change', onDocTryEvent, true);
    window.addEventListener('keydown', onTourKeyDown);
    window.addEventListener('resize', updatePositions);
    window.addEventListener('scroll', updatePositions, true);
  }

  function detachTryListeners(): void {
    if (!tryListenersAttached) return;
    tryListenersAttached = false;
    document.removeEventListener('click', onDocTryEvent, true);
    document.removeEventListener('pointerdown', onDocTryEvent, true);
    document.removeEventListener('input', onDocTryEvent, true);
    document.removeEventListener('change', onDocTryEvent, true);
    window.removeEventListener('keydown', onTourKeyDown);
    window.removeEventListener('resize', updatePositions);
    window.removeEventListener('scroll', updatePositions, true);
  }

  function stopTracking(): void {
    if (trackRafId !== null) {
      cancelAnimationFrame(trackRafId);
      trackRafId = null;
    }
  }

  function startTracking(): void {
    stopTracking();
    const tick = () => {
      if (!tourRoot || destroyed) return;
      updatePositions();
      trackRafId = requestAnimationFrame(tick);
    };
    trackRafId = requestAnimationFrame(tick);
  }

  function updateRingState(isDone: boolean): void {
    if (!ringEl) return;
    ringEl.className = isDone
      ? 'fixed z-[71] pointer-events-none rounded-2xl border-[3px] border-emerald-400 shadow-[0_0_0_3px_rgba(16,185,129,0.28),0_0_26px_rgba(16,185,129,0.6)] transition-colors duration-200'
      : 'fixed z-[71] pointer-events-none rounded-2xl border-[3px] border-amber-400 shadow-[0_0_0_3px_rgba(251,191,36,0.28),0_0_26px_rgba(251,191,36,0.65)] animate-pulse transition-colors duration-200';
  }

  function updatePositions(): void {
    if (!tourRoot || !dimTop || !dimBottom || !dimLeft || !dimRight || !ringEl || !arrowEl || !cardEl) {
      return;
    }
    const step = activeSteps[stepIdx];
    if (!step) return;
    const targetEl = document.querySelector<HTMLElement>(step.selector);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (!isVisibleEl(targetEl)) {
      dimTop.style.top = '0px';
      dimTop.style.left = '0px';
      dimTop.style.width = `${vw}px`;
      dimTop.style.height = `${vh}px`;
      dimBottom.style.height = '0px';
      dimLeft.style.width = '0px';
      dimRight.style.width = '0px';
      ringEl.classList.add('hidden');
      arrowEl.classList.add('hidden');
      cardEl.style.left = `${Math.max(12, Math.round((vw - cardEl.offsetWidth) / 2))}px`;
      cardEl.style.top = `${Math.max(12, Math.round((vh - cardEl.offsetHeight) / 2))}px`;
      return;
    }

    const r = targetEl.getBoundingClientRect();
    const pad = step.pad;
    const left = Math.max(0, r.left - pad);
    const top = Math.max(0, r.top - pad);
    const right = Math.min(vw, r.right + pad);
    const bottom = Math.min(vh, r.bottom + pad);
    const holeW = Math.max(0, right - left);
    const holeH = Math.max(0, bottom - top);

    // 4-rect non-blocking cutout around the highlighted element
    dimTop.style.top = '0px';
    dimTop.style.left = '0px';
    dimTop.style.width = `${vw}px`;
    dimTop.style.height = `${top}px`;

    dimBottom.style.top = `${bottom}px`;
    dimBottom.style.left = '0px';
    dimBottom.style.width = `${vw}px`;
    dimBottom.style.height = `${Math.max(0, vh - bottom)}px`;

    dimLeft.style.top = `${top}px`;
    dimLeft.style.left = '0px';
    dimLeft.style.width = `${left}px`;
    dimLeft.style.height = `${holeH}px`;

    dimRight.style.top = `${top}px`;
    dimRight.style.left = `${right}px`;
    dimRight.style.width = `${Math.max(0, vw - right)}px`;
    dimRight.style.height = `${holeH}px`;

    ringEl.classList.remove('hidden');
    ringEl.style.left = `${left}px`;
    ringEl.style.top = `${top}px`;
    ringEl.style.width = `${holeW}px`;
    ringEl.style.height = `${holeH}px`;

    // Position instruction card safely inside viewport
    const cardW = cardEl.offsetWidth || Math.min(340, vw - 24);
    const cardH = cardEl.offsetHeight || 200;
    const gap = 18;
    const targetCenterX = left + holeW / 2;

    const spaceBelow = vh - bottom;
    const spaceAbove = top;
    let cardLeft = Math.round(targetCenterX - cardW / 2);
    cardLeft = Math.max(12, Math.min(vw - cardW - 12, cardLeft));

    let cardTop: number;
    let arrowDir: 'up' | 'down' | 'none' = 'none';

    if (spaceBelow >= cardH + gap + 8) {
      cardTop = Math.round(bottom + gap);
      arrowDir = 'up';
    } else if (spaceAbove >= cardH + gap + 8) {
      cardTop = Math.round(top - cardH - gap);
      arrowDir = 'down';
    } else {
      // Very tall target (like canvas + controls on small screens): float card near top or bottom corner
      const putNearBottom = targetEl.getBoundingClientRect().top < vh * 0.35;
      cardTop = putNearBottom
        ? Math.max(12, vh - cardH - 14)
        : 12;
      arrowDir = 'none';
    }

    cardEl.style.left = `${cardLeft}px`;
    cardEl.style.top = `${cardTop}px`;

    if (arrowDir === 'none') {
      arrowEl.classList.add('hidden');
    } else {
      arrowEl.classList.remove('hidden');
      const arrowX = Math.max(
        cardLeft + 24,
        Math.min(cardLeft + cardW - 24, Math.round(targetCenterX))
      );
      arrowEl.style.left = `${arrowX - 14}px`;
      if (arrowDir === 'up') {
        arrowEl.style.top = `${Math.round(bottom + 2)}px`;
        arrowEl.innerHTML = `<span class="inline-block text-amber-300 text-lg leading-none drop-shadow animate-bounce">▲</span>`;
      } else {
        arrowEl.style.top = `${Math.round(top - 22)}px`;
        arrowEl.innerHTML = `<span class="inline-block text-amber-300 text-lg leading-none drop-shadow animate-bounce">▼</span>`;
      }
    }
  }

  function updateCardContent(): void {
    if (!cardEl || activeSteps.length === 0) return;
    const lang = getLang();
    const step = activeSteps[stepIdx];
    const isDone = !step.requireTry || triedIds.has(step.id);
    const isFirst = stepIdx === 0;
    const isLast = stepIdx === activeSteps.length - 1;

    const statusBadgeHtml = isDone
      ? `<div class="flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-3 py-2 text-[11.5px] font-bold text-emerald-200 leading-snug">
          <span class="shrink-0">✅</span>
          <span>${esc(lang === 'en' ? step.doneHint.en : step.doneHint.vi)}</span>
        </div>`
      : `<div class="flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3 py-2 text-[11.5px] font-bold text-amber-200 leading-snug">
          <span class="shrink-0 animate-pulse">👆</span>
          <span>${esc(lang === 'en' ? step.tryHint.en : step.tryHint.vi)}</span>
        </div>`;

    const dotsHtml = activeSteps
      .map((st, idx) => {
        const cls =
          idx === stepIdx
            ? 'w-4 h-1.5 rounded-full bg-amber-400'
            : triedIds.has(st.id) || !st.requireTry
            ? 'w-1.5 h-1.5 rounded-full bg-emerald-400'
            : 'w-1.5 h-1.5 rounded-full bg-slate-600';
        return `<span class="${cls} transition-all"></span>`;
      })
      .join('');

    cardEl.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="px-2 py-0.5 rounded-lg bg-sky-500/20 border border-sky-400/40 text-[10.5px] font-black uppercase tracking-wider text-sky-300">
          ${lang === 'en' ? `Step ${stepIdx + 1} / ${activeSteps.length}` : `Bước ${stepIdx + 1} / ${activeSteps.length}`}
        </span>
        <button type="button" data-tour-action="skip" class="text-[11px] font-bold text-slate-400 hover:text-white cursor-pointer px-1.5 py-0.5 rounded-lg hover:bg-slate-800 transition-colors">
          ${lang === 'en' ? 'Skip' : 'Bỏ qua'}
        </button>
      </div>
      <h3 class="text-[15px] font-black text-white leading-snug mb-1">
        ${esc(lang === 'en' ? step.title.en : step.title.vi)}
      </h3>
      <p class="text-[12.5px] text-slate-300 leading-relaxed mb-2.5">
        ${esc(lang === 'en' ? step.desc.en : step.desc.vi)}
      </p>
      <div class="mb-3">${statusBadgeHtml}</div>
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1">${dotsHtml}</div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" data-tour-action="prev" ${
            isFirst ? 'disabled' : ''
          } class="px-2.5 py-1.5 rounded-xl text-[11.5px] font-extrabold border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors">
            ${lang === 'en' ? '◀ Back' : '◀ Trước'}
          </button>
          <button type="button" data-tour-action="next" class="px-3.5 py-1.5 rounded-xl text-[11.5px] font-black cursor-pointer transition-colors ${
            isLast
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
          }">
            ${
              isLast
                ? lang === 'en'
                  ? '🚀 Start!'
                  : '🚀 Bắt đầu chơi!'
                : lang === 'en'
                ? 'Next ▶'
                : 'Tiếp ▶'
            }
          </button>
        </div>
      </div>
    `;

    cardEl.querySelector('[data-tour-action="skip"]')?.addEventListener('click', () => closeTour());
    cardEl.querySelector('[data-tour-action="prev"]')?.addEventListener('click', () => {
      if (stepIdx > 0) goToStep(stepIdx - 1);
    });
    cardEl.querySelector('[data-tour-action="next"]')?.addEventListener('click', () => {
      if (isLast) {
        closeTour();
      } else {
        goToStep(stepIdx + 1);
      }
    });
  }

  function goToStep(idx: number): void {
    stepIdx = Math.max(0, Math.min(activeSteps.length - 1, idx));
    const step = activeSteps[stepIdx];
    const targetEl = step ? document.querySelector<HTMLElement>(step.selector) : null;
    if (targetEl) {
      try {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      } catch {
        targetEl.scrollIntoView();
      }
    }
    const isDone = !!step && (!step.requireTry || triedIds.has(step.id));
    updateCardContent();
    updateRingState(isDone);
    updatePositions();
  }

  function closeTour(): void {
    stopTracking();
    detachTryListeners();
    if (tourRoot) {
      tourRoot.remove();
      tourRoot = null;
    }
    dimTop = null;
    dimBottom = null;
    dimLeft = null;
    dimRight = null;
    ringEl = null;
    arrowEl = null;
    cardEl = null;
    if (didPauseForPrompt) {
      didPauseForPrompt = false;
      onResume?.();
    }
  }

  function startTour(): void {
    if (destroyed) return;
    removePrompt();
    closeTour();

    activeSteps = TOUR_STEPS.filter((st) => isVisibleEl(document.querySelector<HTMLElement>(st.selector)));
    if (activeSteps.length === 0) {
      onResume?.();
      return;
    }

    // Resume simulation so learners see immediate live reactions when trying sliders/canvas
    didPauseForPrompt = false;
    onResume?.();

    stepIdx = 0;
    triedIds = new Set<string>();

    tourRoot = document.createElement('div');
    tourRoot.id = 'sim60Step2TourRoot';
    tourRoot.setAttribute('role', 'dialog');
    tourRoot.setAttribute('aria-modal', 'false');

    const makeDim = (id: string): HTMLDivElement => {
      const d = document.createElement('div');
      d.id = id;
      d.className = 'fixed z-[70] bg-slate-950/65 pointer-events-auto';
      return d;
    };

    dimTop = makeDim('sim60Step2TourDimTop');
    dimBottom = makeDim('sim60Step2TourDimBottom');
    dimLeft = makeDim('sim60Step2TourDimLeft');
    dimRight = makeDim('sim60Step2TourDimRight');

    ringEl = document.createElement('div');
    ringEl.id = 'sim60Step2TourRing';

    arrowEl = document.createElement('div');
    arrowEl.id = 'sim60Step2TourArrow';
    arrowEl.className = 'fixed z-[72] pointer-events-none w-7 flex items-center justify-center';

    cardEl = document.createElement('div');
    cardEl.id = 'sim60Step2TourCard';
    cardEl.className =
      'fixed z-[73] w-[min(344px,calc(100vw-24px))] rounded-2xl border border-sky-400/50 bg-slate-950/95 backdrop-blur-md p-4 shadow-2xl text-white';

    tourRoot.append(dimTop, dimBottom, dimLeft, dimRight, ringEl, arrowEl, cardEl);
    document.body.appendChild(tourRoot);

    attachTryListeners();
    goToStep(0);
    startTracking();
  }

  function openAskPrompt(): void {
    if (destroyed) return;
    closeTour();
    removePrompt();

    const lang = getLang();
    didPauseForPrompt = !!onPauseIfPlaying?.();

    promptRoot = document.createElement('div');
    promptRoot.id = 'sim60Step2TourPrompt';
    promptRoot.className =
      'fixed inset-0 z-[75] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4';
    promptRoot.setAttribute('role', 'dialog');
    promptRoot.setAttribute('aria-modal', 'true');

    promptRoot.innerHTML = `
      <div class="w-full max-w-md rounded-3xl border border-sky-400/40 bg-slate-950/95 p-6 shadow-2xl text-center text-white space-y-4">
        <div class="mx-auto w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-2xl">
          🧭
        </div>
        <div class="space-y-1.5">
          <h3 class="text-lg sm:text-xl font-black text-white leading-snug">
            ${
              lang === 'en'
                ? 'Need a quick tour of Step 2 before playing?'
                : 'Bạn có cần hướng dẫn các thành phần trước khi chơi không?'
            }
          </h3>
          <p class="text-[13px] text-slate-300 leading-relaxed">
            ${
              lang === 'en'
                ? 'We will point to each control one by one so you can try it hands-on right away.'
                : 'Hệ thống sẽ trỏ vào từng thành phần để bạn bấm làm thử trực tiếp cho quen tay trước khi chơi.'
            }
          </p>
        </div>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          <button type="button" id="sim60Step2TourYesBtn" class="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black cursor-pointer transition-colors">
            ${lang === 'en' ? 'Yes, guide me' : 'Có, hướng dẫn tôi'}
          </button>
          <button type="button" id="sim60Step2TourNoBtn" class="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-bold cursor-pointer transition-colors">
            ${lang === 'en' ? 'No, play now' : 'Không, chơi ngay'}
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(promptRoot);
    window.addEventListener('keydown', onPromptKeyDown);

    promptRoot.querySelector('#sim60Step2TourYesBtn')?.addEventListener('click', () => {
      startTour();
    });
    promptRoot.querySelector('#sim60Step2TourNoBtn')?.addEventListener('click', () => {
      removePrompt();
      if (didPauseForPrompt) {
        didPauseForPrompt = false;
        onResume?.();
      }
    });
  }

  function destroy(): void {
    destroyed = true;
    removePrompt();
    closeTour();
  }

  return {
    openAskPrompt,
    startTour,
    destroy,
  };
}

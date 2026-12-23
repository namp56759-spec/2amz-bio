import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule, SimRuntimeContext } from './types';

type ChrVariant = 'loss' | 'dup' | 'inv' | 'trans' | 'aneu' | 'poly';

interface ChrStructConfig {
  kind: 'struct';
  mode: 'loss' | 'dup' | 'inv' | 'trans';
  mutLabelVi: string;
  mutLabelEn: string;
  segs: string[];
  col: string;
  noteVi: string;
  noteEn: string;
}

interface ChrNumConfig {
  kind: 'num';
  mode: 'aneu' | 'poly';
  col: string;
  noteVi: string;
  noteEn: string;
}

const WT_SEGS = ['A', 'B', 'C', 'D', '●', 'E', 'F', 'G'];
const CHR2_SEGS = ['K', 'L', '●', 'M', 'N'];

const CHR_CONFIGS: Record<ChrVariant, ChrStructConfig | ChrNumConfig> = {
  loss: {
    kind: 'struct',
    mode: 'loss',
    mutLabelVi: 'Dưới: Mất đoạn (Mất B-C)',
    mutLabelEn: 'Bottom: Deletion (Lost B-C)',
    segs: ['A', 'D', '●', 'E', 'F', 'G'],
    col: '#ef4444',
    noteVi:
      'Trên: Bình thường (A-B-C-D-●-E-F-G) | Dưới: Mất đoạn B-C → chỉ còn A-D-●-E-F-G (ngắn hơn, giảm gene).',
    noteEn:
      'Top: Normal (A-B-C-D-●-E-F-G) | Bottom: Deletion lost B-C → A-D-●-E-F-G (shorter, fewer genes).',
  },
  dup: {
    kind: 'struct',
    mode: 'dup',
    mutLabelVi: 'Dưới: Lặp đoạn (Thêm B-C)',
    mutLabelEn: 'Bottom: Duplication (+B-C)',
    segs: ['A', 'B', 'C', 'B', 'C', 'D', '●', 'E', 'F', 'G'],
    col: '#f59e0b',
    noteVi:
      'Trên: Bình thường (A-B-C-D-●-E-F-G) | Dưới: Lặp đoạn B-C → A-B-C-B-C-D-●-E-F-G (dài hơn, tăng bản sao gene).',
    noteEn:
      'Top: Normal (A-B-C-D-●-E-F-G) | Bottom: Duplication gained extra B-C → longer chromosome.',
  },
  inv: {
    kind: 'struct',
    mode: 'inv',
    mutLabelVi: 'Dưới: Đảo đoạn (B-C-D → D-C-B)',
    mutLabelEn: 'Bottom: Inversion (B-C-D → D-C-B)',
    segs: ['A', 'D', 'C', 'B', '●', 'E', 'F', 'G'],
    col: '#8b5cf6',
    noteVi:
      'Trên: Bình thường (A-B-C-D-●-E-F-G) | Dưới: Đảo đoạn B-C-D quay 180° → A-D-C-B-●-E-F-G (đổi trật tự gene).',
    noteEn:
      'Top: Normal (A-B-C-D-●-E-F-G) | Bottom: Inversion rotated B-C-D 180° → A-D-C-B-●-E-F-G.',
  },
  trans: {
    kind: 'struct',
    mode: 'trans',
    mutLabelVi: 'Dưới: Chuyển đoạn (Nhận M-N)',
    mutLabelEn: 'Bottom: Translocation (+M-N)',
    segs: ['A', 'B', 'C', 'D', '●', 'E', 'F', 'M', 'N'],
    col: '#06b6d4',
    noteVi:
      'Trên: 2 NST bình thường (1 & 2) | Dưới: NST 1 nhận M-N từ NST 2; NST 2 nhận G từ NST 1 (chuyển đoạn không tương đồng).',
    noteEn:
      'Top: Normal Chr 1 & Chr 2 | Bottom: Non-homologous swap — Chr 1 gains M-N; Chr 2 gains G.',
  },
  aneu: {
    kind: 'num',
    mode: 'aneu',
    col: '#f97316',
    noteVi:
      'Quy tắc Lệch bội (2n+1): GP rối loạn 1 cặp (Cặp 21 không phân li) → giao tử (n+1) × (n) → hợp tử 2n+1 (3 chiếc NST 21).',
    noteEn:
      'Aneuploidy Rule (2n+1): Nondisjunction of 1 pair (Chr 21) → (n+1) × (n) → 2n+1 zygote (3 copies of Chr 21).',
  },
  poly: {
    kind: 'num',
    mode: 'poly',
    col: '#10b981',
    noteVi:
      'Quy tắc Đa bội (3n): Colchicine làm rối loạn TOÀN BỘ thoi vô sắc → giao tử (2n) × (n) → hợp tử 3n (mọi cặp đều có 3 chiếc).',
    noteEn:
      'Polyploidy Rule (3n): Total spindle collapse creates (2n) gamete; (2n) × (n) → 3n zygote (3 copies per set).',
  },
};

function drawChromatidBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  fill: string,
  isCentromere: boolean,
  scale = 1,
  w = 40,
  h = 32,
  angleRad = 0,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (angleRad !== 0) ctx.rotate(angleRad);
  ctx.scale(scale, scale);

  if (isCentromere) {
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(w, h) * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.font = '900 12px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('●', 0, 0.5);
  } else {
    ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = fill;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 8);
    ctx.fill();
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${h >= 32 ? 13.5 : 11.5}px Nunito, Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 1);
  }
  ctx.restore();
}

function drawCutMarker(ctx: CanvasRenderingContext2D, x: number, y: number, alpha = 1): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x, y - 24);
  ctx.lineTo(x, y + 24);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ef4444';
  ctx.font = '900 13px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✂', x, y - 27);
  ctx.restore();
}

function drawSingleChromosomeStick(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  col: string,
  height: number,
  label = '',
  scale = 1,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const half = height / 2;
  ctx.strokeStyle = col;
  ctx.lineWidth = 8.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -half);
  ctx.lineTo(0, half);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (label) {
    ctx.fillStyle = '#334155';
    ctx.font = '900 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, 0, half + 14);
  }
  ctx.restore();
}

function drawCellBox(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  stroke: string,
  fill: string,
  title: string,
  titleColor = '#1e293b',
  dashed = false
): void {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4;
  if (dashed) ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);

  if (title) {
    ctx.fillStyle = titleColor;
    ctx.font = '900 11px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, cx, cy - ry - 8);
  }
  ctx.restore();
}

function drawSpindleFibers(
  ctx: CanvasRenderingContext2D,
  leftPoleX: number,
  rightPoleX: number,
  cy: number,
  targets: Array<{ x: number; y: number; brokenSide?: 'left' | 'right' | 'both' }>
): void {
  ctx.save();
  [leftPoleX, rightPoleX].forEach((px) => {
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(px, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  targets.forEach((tg) => {
    const drawSide = (poleX: number, isBroken: boolean) => {
      ctx.save();
      ctx.strokeStyle = isBroken ? '#ef4444' : '#94a3b8';
      ctx.lineWidth = isBroken ? 1.8 : 1.4;
      ctx.setLineDash(isBroken ? [4, 4] : [3, 3]);
      ctx.beginPath();
      ctx.moveTo(poleX, cy);
      if (isBroken) {
        const midX = poleX + (tg.x - poleX) * 0.55;
        const midY = cy + (tg.y - cy) * 0.55;
        ctx.lineTo(midX, midY);
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✕', midX, midY + 4);
      } else {
        ctx.lineTo(tg.x, tg.y);
        ctx.stroke();
      }
      ctx.restore();
    };

    drawSide(leftPoleX, tg.brokenSide === 'left' || tg.brokenSide === 'both');
    drawSide(rightPoleX, tg.brokenSide === 'right' || tg.brokenSide === 'both');
  });
  ctx.restore();
}

export const SIM_LESSON_5: SimLessonModule = {
  namespace: 'SIM_LESSON_5',
  simType: 'chromosomal_mutation',
  title: {
    vi: '⚡ Bài 5: Đột biến nhiễm sắc thể (60fps)',
    en: '⚡ Lesson 5: Chromosomal Mutations (60fps)',
  },
  variantLabel: { vi: 'Chọn dạng Đột biến NST:', en: 'Chromosome Mutation Type:' },
  variants: [
    { id: 'loss', label: { vi: 'Mất đoạn', en: 'Deletion' }, color: '#ef4444' },
    { id: 'dup', label: { vi: 'Lặp đoạn', en: 'Duplication' }, color: '#f59e0b' },
    { id: 'inv', label: { vi: 'Đảo đoạn', en: 'Inversion' }, color: '#8b5cf6' },
    { id: 'trans', label: { vi: 'Chuyển đoạn', en: 'Translocation' }, color: '#06b6d4' },
    { id: 'aneu', label: { vi: 'Lệch bội (2n+1)', en: 'Aneuploidy (2n+1)' }, color: '#f97316' },
    { id: 'poly', label: { vi: 'Đa bội (3n)', en: 'Polyploidy (3n)' }, color: '#10b981' },
  ],
  stages: [
    {
      id: 'l5_s1',
      title: {
        vi: 'Giai đoạn 1: Đối chiếu NST Bình thường (Trên) & NST trước đột biến',
        en: 'Stage 1: Normal Chromosome (Top) Baseline Setup',
      },
      prepPrompt: {
        vi: 'Chọn dạng đột biến phía trên rồi kéo Bộ NST chuẩn (2n) vào vùng mục tiêu để đối chiếu.',
        en: 'Select a mutation type above and drag the Normal 2n Chromosome onto the target zone.',
      },
      animPrompt: {
        vi: 'Hàng trên luôn giữ NST bình thường (A-B-C-D-●-E-F-G) để đối chiếu trực tiếp với NST ở hàng dưới.',
        en: 'The top row keeps the normal chromosome (A-B-C-D-●-E-F-G) for direct comparison with the bottom row.',
      },
      summaryTitle: {
        vi: 'Đã xác lập NST Bình thường chuẩn đối chiếu!',
        en: 'Normal Reference Chromosome Verified!',
      },
      summaryDesc: {
        vi: 'Tiếp theo, hãy kích hoạt tác nhân gây đột biến để xem hàng dưới biến đổi khác với hàng trên như thế nào.',
        en: 'Next, trigger the mutagen to watch the bottom chromosome transform compared to the normal top row.',
      },
      durationSec: 3.2,
      trayItems: [
        {
          id: 'wt_chr',
          icon: '🧬',
          name: { vi: 'Bộ NST chuẩn 2n', en: 'Normal 2n Chromosome' },
          roleBadge: { vi: 'Đối chiếu hàng trên', en: 'Top Reference' },
          desc: {
            vi: 'Nhiễm sắc thể bình thường làm chuẩn đối chiếu so sánh trực tiếp trên-dưới.',
            en: 'Intact normal chromosome displayed on top for direct top-vs-bottom comparison.',
          },
          color: '#3b82f6',
        },
      ],
      dropZones: [
        {
          id: 'chr_wt_zone',
          x: 225,
          y: 162,
          w: 310,
          h: 64,
          label: { vi: 'Thả Bộ NST chuẩn tại đây', en: 'Drop Normal Chromosome here' },
          accentColor: '#3b82f6',
        },
      ],
    },
    {
      id: 'l5_s2',
      title: {
        vi: 'Giai đoạn 2: Cơ chế Đứt gãy / Xoay đoạn / Không phân li ở hàng dưới',
        en: 'Stage 2: Breakage / Rotation / Nondisjunction Mechanism',
      },
      prepPrompt: {
        vi: 'Kéo Tác nhân (Tia X / Colchicine) vào vùng giữa để kích hoạt cơ chế đột biến ngay dưới NST bình thường.',
        en: 'Drag the Agent (X-Ray / Colchicine) onto the middle zone to trigger the mutation below the normal row.',
      },
      animPrompt: {
        vi: 'So sánh trực tiếp: Hàng trên giữ nguyên NST bình thường; hàng dưới thực hiện cắt/lặp/quay 180°/chuyển đoạn hoặc không phân li!',
        en: 'Compare directly: Top remains normal; bottom executes deletion/duplication/180° inversion/translocation or nondisjunction!',
      },
      summaryTitle: {
        vi: 'Đã phát sinh đột biến tại hàng dưới!',
        en: 'Mutation Mechanism Completed!',
      },
      summaryDesc: {
        vi: 'Các đoạn đứt/xoay/chuyển hoặc giao tử bất thường (n+1) / (2n) đã hình thành theo đúng quy tắc.',
        en: 'Broken/rotated/swapped segments or mutant gametes (n+1) / (2n) formed by exact biological rules.',
      },
      durationSec: 4.2,
      trayItems: [
        {
          id: 'chr_mutagen',
          icon: '⚡',
          name: { vi: 'Tia X / Hóa chất Colchicine', en: 'X-Ray / Colchicine' },
          roleBadge: { vi: 'Kích hoạt cơ chế', en: 'Trigger Mechanism' },
          desc: {
            vi: 'Tia X gây đứt gãy cấu trúc NST; Colchicine gây không phân li tạo giao tử (n+1) hoặc (2n).',
            en: 'X-ray triggers chromosome breaks; Colchicine disrupts spindle forming (n+1) or (2n) gametes.',
          },
          color: '#ef4444',
        },
      ],
      dropZones: [
        {
          id: 'chr_break_zone',
          x: 230,
          y: 146,
          w: 300,
          h: 62,
          label: { vi: 'Thả Tia X / Colchicine tại đây', en: 'Drop X-Ray / Colchicine here' },
          accentColor: '#ef4444',
        },
      ],
    },
    {
      id: 'l5_s3',
      title: {
        vi: 'Giai đoạn 3: Kết quả NST Bình thường (Trên) vs NST Đột biến (Dưới)',
        en: 'Stage 3: Normal (Top) vs Mutant Chromosome (Bottom)',
      },
      prepPrompt: {
        vi: 'Kéo Cơ chế nối đoạn / Thụ tinh vào vùng bên dưới để hoàn chỉnh NST đột biến đối chiếu với NST bình thường.',
        en: 'Drag the Rejoining / Fertilization module onto the bottom zone to finalize the mutant result.',
      },
      animPrompt: {
        vi: 'Quan sát đối chiếu: Hàng trên là NST bình thường, hàng dưới là NST đã đột biến (hoặc hợp tử 2n+1 / 3n)!',
        en: 'Side-by-side comparison: Top is normal, bottom is the resulting mutant chromosome (or 2n+1 / 3n zygote)!',
      },
      summaryTitle: {
        vi: 'Hoàn tất đối chiếu Đột biến Nhiễm sắc thể!',
        en: 'Chromosomal Mutation Comparison Complete!',
      },
      summaryDesc: {
        vi: 'Bạn có thể đổi sang dạng đột biến khác ở thanh phía trên để xem sự khác biệt trên-dưới cho từng loại.',
        en: 'Switch between the 6 tabs above to compare Top (Normal) vs Bottom (Mutant) for each mutation type.',
      },
      durationSec: 4.3,
      trayItems: [
        {
          id: 'chr_rejoin',
          icon: '🔧',
          name: { vi: 'Nối đoạn & Hoàn thiện đối chiếu', en: 'Rejoin & Finalize Comparison' },
          roleBadge: { vi: 'Hoàn tất đột biến', en: 'Complete Mutation' },
          desc: {
            vi: 'Hàn gắn các đầu đứt thành NST đột biến ở hàng dưới hoặc hợp tử 2n+1 / 3n.',
            en: 'Welds broken fragments into the bottom mutant chromosome or 2n+1 / 3n zygote.',
          },
          color: '#10b981',
        },
      ],
      dropZones: [
        {
          id: 'chr_final_zone',
          x: 220,
          y: 222,
          w: 320,
          h: 70,
          label: { vi: 'Thả Cơ chế nối lại / Thụ tinh tại đây', en: 'Drop Rejoining / Fertilization here' },
          accentColor: '#10b981',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'Seg', col: '#8b5cf6', fg: '#ffffff', key: 'chr_struct' },
      { lbl: '2n+1', col: '#f97316', fg: '#ffffff', key: 'chr_aneu' },
      { lbl: '3n', col: '#10b981', fg: '#ffffff', key: 'chr_poly' },
      { lbl: 'X-ray', col: '#ef4444', fg: '#ffffff', key: 'chr_struct' },
      { lbl: 'Colch', col: '#06b6d4', fg: '#0f172a', key: 'chr_poly' },
    ];
    return items.map((it, i) => ({
      id: `l5_brown_${i}`,
      x: 80 + i * 145,
      y: i % 2 === 0 ? 22 : h - 22,
      vx: (i % 2 === 0 ? 1 : -1) * 14,
      vy: (i % 2 === 0 ? 1 : -1) * 7,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: 13,
      phase: i * 1.15,
      infoKey: it.key,
      inspectName: {
        vi:
          it.key === 'chr_struct'
            ? `Đoạn NST / Tác nhân (${it.lbl})`
            : it.key === 'chr_aneu'
            ? 'Thể lệch bội (2n+1)'
            : 'Thể đa bội / Colchicine',
        en:
          it.key === 'chr_struct'
            ? `Chromosome Segment (${it.lbl})`
            : it.key === 'chr_aneu'
            ? 'Aneuploid Set (2n+1)'
            : 'Polyploid / Colchicine',
      },
      inspectCategory: {
        vi: 'Thành phần Đột biến NST',
        en: 'Chromosomal Mutation Element',
      },
      inspectRole: {
        vi:
          it.key === 'chr_aneu'
            ? 'Xảy ra khi 1 hoặc vài cặp NST không phân li trong giảm phân tạo giao tử (n+1) và (n-1).'
            : it.key === 'chr_poly'
            ? 'Colchicine ức chế toàn bộ thoi vô sắc gây không phân li toàn bộ bộ NST tạo giao tử (2n).'
            : 'Đoạn NST có thể bị mất, lặp (trao đổi chéo không cân), đảo 180° hoặc chuyển sang NST không tương đồng.',
        en:
          it.key === 'chr_aneu'
            ? 'Occurs when 1 or a few pairs fail to separate in meiosis, yielding (n+1) and (n-1) gametes.'
            : it.key === 'chr_poly'
            ? 'Colchicine disrupts all spindle fibers, preventing whole-genome separation and creating (2n) gametes.'
            : 'Segments may delete, duplicate (unequal crossing-over), invert 180°, or translocate between non-homologs.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const vKey = (rt.variantId in CHR_CONFIGS ? rt.variantId : 'loss') as ChrVariant;
    const cfg = CHR_CONFIGS[vKey];

    if (cfg.kind === 'struct') {
      renderStructuralMutation(ctx, rt, cfg.mode, cfg);
    } else {
      renderNumericalMutation(ctx, rt, cfg);
    }

    if (rt.mode === 'formula') {
      const nBase = typeof rt.params?.nBase === 'number' ? rt.params.nBase : 12;
      const isAneu = vKey === 'aneu';
      const isPoly = vKey === 'poly';
      const totalChr = isAneu ? 2 * nBase + 1 : isPoly ? 3 * nBase : 2 * nBase;
      const label = isAneu
        ? `n = ${nBase} → 2n+1 = ${totalChr} NST`
        : isPoly
        ? `n = ${nBase} → 3n = ${totalChr} NST`
        : `n = ${nBase} → 2n = ${totalChr} NST`;
      const bx = cfg.kind === 'struct' ? 182 : 24;
      const by = cfg.kind === 'struct' ? 160 : 34;
      const bw = 418;
      const bh = 28;

      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = cfg.col;
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, bx, by, bw, bh, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.font = '900 10.2px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bx + 10, by + 14.5);

      // Draw proportional mini chromosome sticks for ALL nBase pairs (4..24)
      const sticksStart = bx + 178;
      const availW = bw - 188;
      const visPairs = Math.max(1, Math.round(nBase));
      const step = Math.min(14, availW / visPairs);
      const stickGap = visPairs > 18 ? 2.1 : 3.0;
      const stickW = visPairs > 18 ? 1.5 : 2.1;
      for (let i = 0; i < visPairs; i++) {
        const sx = sticksStart + i * step;
        const copies = isPoly ? 3 : isAneu && i === visPairs - 1 ? 3 : 2;
        for (let c = 0; c < copies; c++) {
          ctx.fillStyle =
            c === 2 && isAneu
              ? '#f97316'
              : c === 2 && isPoly
              ? '#10b981'
              : '#38bdf8';
          ctx.fillRect(sx + c * stickGap, by + 7, stickW, 14);
        }
      }
      ctx.restore();
    }

    // Bottom summary bar
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 24, 340, rt.width - 48, 28, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.6px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const note = rt.lang === 'en' ? cfg.noteEn : cfg.noteVi;
    ctx.fillText(note.slice(0, 120), rt.width / 2, 354);
    ctx.restore();
  },
};

// ==================== STRUCTURAL MUTATIONS: TOP = NORMAL, BOTTOM = MUTANT ====================
function renderStructuralMutation(
  ctx: CanvasRenderingContext2D,
  rt: SimRuntimeContext,
  vKey: 'loss' | 'dup' | 'inv' | 'trans',
  cfg: ChrStructConfig
): void {
  const { width, stageIndex, subStep, stageProgress, lang } = rt;

  const startX = 185;
  const stepX = 56;
  const topY = vKey === 'trans' || vKey === 'dup' ? 68 : 84;
  const topY2 = 112;
  const botY = vKey === 'trans' ? 240 : 254;
  const botY2 = 286;

  // 1. TOP CONTAINER CARD: ALWAYS NORMAL CHROMOSOME(S)
  ctx.save();
  ctx.fillStyle = 'rgba(239, 246, 255, 0.78)';
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 1.8;
  drawRoundedRect(
    ctx,
    24,
    36,
    width - 48,
    vKey === 'trans' || vKey === 'dup' ? 102 : 76,
    14
  );
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1d4ed8';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    lang === 'en' ? 'TOP: Normal Chromosome' : 'TRÊN: NST Bình thường',
    36,
    topY + 4
  );
  ctx.restore();

  // Draw Normal Chromosome #1 on TOP
  const appear = stageIndex === 0 && subStep === 2 ? Math.min(1, stageProgress * 1.6) : 1;
  ctx.save();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(startX - 18, topY);
  ctx.lineTo(startX + (WT_SEGS.length - 1) * stepX + 18, topY);
  ctx.stroke();
  ctx.restore();

  WT_SEGS.forEach((seg, idx) => {
    const sx = startX + idx * stepX;
    const pop =
      stageIndex === 0 && subStep === 2
        ? easeOutBack(Math.max(0, Math.min(1, appear * 8 - idx * 0.55)))
        : 1;
    if (pop <= 0.05) return;

    const highlightTarget =
      (vKey === 'loss' && (seg === 'B' || seg === 'C')) ||
      (vKey === 'dup' && (seg === 'B' || seg === 'C')) ||
      (vKey === 'inv' && (seg === 'B' || seg === 'C' || seg === 'D')) ||
      (vKey === 'trans' && seg === 'G');

    drawChromatidBar(
      ctx,
      sx,
      topY,
      seg,
      highlightTarget ? cfg.col : '#3b82f6',
      seg === '●',
      pop,
      vKey === 'trans' || vKey === 'dup' ? 38 : 42,
      vKey === 'trans' || vKey === 'dup' ? 28 : 32
    );

    rt.registerHitbox({
      id: `l5_wt_seg_${idx}`,
      infoKey: 'chr_struct',
      name: {
        vi: seg === '●' ? 'Tâm động NST bình thường (●)' : `Đoạn bình thường: ${seg}`,
        en: seg === '●' ? 'Normal Centromere (●)' : `Normal Band: ${seg}`,
      },
      category: { vi: 'NST Bình thường (Đối chiếu)', en: 'Normal Reference Chromosome' },
      role: {
        vi: 'Trình tự chuẩn A-B-C-D-●-E-F-G trước khi bị đột biến.',
        en: 'Standard intact sequence A-B-C-D-●-E-F-G before mutation.',
      },
      x: sx,
      y: topY,
      r: 22,
      shape: 'circle',
    });
  });

  // Second reference chromosome on TOP for Duplication (Homolog #2) and Translocation (Non-homolog #2)
  if (vKey === 'dup' || vKey === 'trans') {
    const segList2 = vKey === 'dup' ? WT_SEGS : CHR2_SEGS;
    const s2StartX = vKey === 'dup' ? startX : 241;

    ctx.save();
    ctx.fillStyle = vKey === 'dup' ? '#475569' : '#0e7490';
    ctx.font = '800 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      vKey === 'dup'
        ? lang === 'en'
          ? 'Homolog #2 (donor):'
          : 'Chiếc tương đồng 2:'
        : lang === 'en'
        ? 'Chr #2 (non-homolog):'
        : 'NST số 2 (khác cặp):',
      36,
      topY2 + 3
    );
    ctx.strokeStyle = vKey === 'dup' ? '#94a3b8' : '#22d3ee';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(s2StartX - 16, topY2);
    ctx.lineTo(s2StartX + (segList2.length - 1) * stepX + 16, topY2);
    ctx.stroke();
    ctx.restore();

    segList2.forEach((seg, idx) => {
      const sx = s2StartX + idx * stepX;
      const isDonor =
        (vKey === 'dup' && (seg === 'B' || seg === 'C')) ||
        (vKey === 'trans' && (seg === 'M' || seg === 'N'));
      drawChromatidBar(
        ctx,
        sx,
        topY2,
        seg,
        isDonor ? cfg.col : vKey === 'dup' ? '#64748b' : '#0891b2',
        seg === '●',
        appear,
        38,
        28
      );
    });
    rt.registerHitbox({
      id: 'l5_ref2_chr',
      infoKey: 'chr_struct',
      name: {
        vi: vKey === 'dup' ? 'NST tương đồng thứ 2 (Nguồn cho B-C)' : 'NST số 2 (Khác cặp tương đồng)',
        en: vKey === 'dup' ? 'Homolog #2 (B-C Donor)' : 'Non-Homologous Chromosome #2',
      },
      category: { vi: 'NST Đối chiếu', en: 'Reference Chromosome' },
      role: { vi: cfg.noteVi, en: cfg.noteEn },
      x: s2StartX - 20,
      y: topY2 - 18,
      w: (segList2.length - 1) * stepX + 40,
      h: 36,
      r: 30,
      shape: 'rect',
    });
  }

  // 2. BOTTOM CONTAINER CARD: ALWAYS MUTANT CHROMOSOME (OR TRANSFORMING INTO MUTANT)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 247, 237, 0.72)';
  ctx.strokeStyle = cfg.col;
  ctx.lineWidth = 1.8;
  drawRoundedRect(
    ctx,
    24,
    vKey === 'trans' ? 206 : 214,
    width - 48,
    vKey === 'trans' ? 116 : 104,
    14
  );
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = cfg.col;
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    lang === 'en' ? cfg.mutLabelEn : cfg.mutLabelVi,
    36,
    botY - (vKey === 'trans' ? 14 : 20)
  );
  ctx.restore();

  // Helper to draw final mutant row directly aligned under Top Row
  const drawBottomMutantFinal = (u: number, showCallout: boolean) => {
    const segs = cfg.segs;
    const gap = segs.length >= 10 ? 48 : stepX;
    const mStartX = segs.length >= 10 ? 158 : startX;

    ctx.save();
    ctx.strokeStyle = cfg.col;
    ctx.lineWidth = 5;
    ctx.globalAlpha = u;
    ctx.beginPath();
    ctx.moveTo(mStartX - 18, botY);
    ctx.lineTo(mStartX + (segs.length - 1) * gap + 18, botY);
    ctx.stroke();
    ctx.restore();

    segs.forEach((seg, idx) => {
      const targetX = mStartX + idx * gap;
      const isHighlight =
        (vKey === 'dup' && (idx === 3 || idx === 4)) ||
        (vKey === 'inv' && idx >= 1 && idx <= 3) ||
        (vKey === 'trans' && (seg === 'M' || seg === 'N'));

      drawChromatidBar(
        ctx,
        targetX,
        botY,
        seg,
        isHighlight ? cfg.col : '#3b82f6',
        seg === '●',
        0.88 + 0.12 * u,
        segs.length >= 10 ? 37 : 42,
        vKey === 'trans' ? 28 : 32,
        0,
        u
      );

      rt.registerHitbox({
        id: `l5_mut_seg_${idx}`,
        infoKey: 'chr_struct',
        name: {
          vi: `Đoạn sau đột biến (${seg})`,
          en: `Mutated Band (${seg})`,
        },
        category: { vi: cfg.mutLabelVi, en: cfg.mutLabelEn },
        role: { vi: cfg.noteVi, en: cfg.noteEn },
        x: targetX,
        y: botY,
        r: 22,
        shape: 'circle',
      });
    });

    if (vKey === 'trans') {
      const c2Mut = ['K', 'L', '●', 'G'];
      const c2Start = 241;
      ctx.save();
      ctx.strokeStyle = '#0891b2';
      ctx.lineWidth = 4.5;
      ctx.globalAlpha = u;
      ctx.beginPath();
      ctx.moveTo(c2Start - 16, botY2);
      ctx.lineTo(c2Start + (c2Mut.length - 1) * stepX + 16, botY2);
      ctx.stroke();
      ctx.fillStyle = '#0e7490';
      ctx.font = '800 10px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(lang === 'en' ? 'Chr #2 (+G):' : 'NST 2 (+G):', 36, botY2 + 3);
      ctx.restore();

      c2Mut.forEach((s, i) => {
        drawChromatidBar(
          ctx,
          c2Start + i * stepX,
          botY2,
          s,
          s === 'G' ? '#f97316' : '#0891b2',
          s === '●',
          0.95,
          38,
          28,
          0,
          u
        );
      });
    }

    if (showCallout && u > 0.7) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      if (vKey === 'inv') {
        // Dashed alignment connectors between top B-C-D and bottom D-C-B
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(startX + stepX, topY + 18);
        ctx.lineTo(startX + 3 * stepX, botY - 18);
        ctx.moveTo(startX + 3 * stepX, topY + 18);
        ctx.lineTo(startX + stepX, botY - 18);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#6d28d9';
        ctx.fillText(
          lang === 'en'
            ? 'Flipped 180°: Top B-C-D → Bottom D-C-B'
            : 'Đối chiếu: Trên B-C-D → Dưới đảo thành D-C-B',
          startX + 2 * stepX,
          botY + 34
        );
      } else if (vKey === 'loss') {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(startX + 1.5 * stepX, topY + 18);
        ctx.lineTo(startX + 0.5 * stepX, botY - 18);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#dc2626';
        ctx.fillText(
          lang === 'en'
            ? 'Top had B-C → Bottom lost B-C (shorter!)'
            : 'Trên có B-C → Dưới đã mất hẳn đoạn B-C (ngắn hơn!)',
          width / 2,
          botY + 34
        );
      } else if (vKey === 'dup') {
        ctx.fillStyle = '#b45309';
        ctx.fillText(
          lang === 'en'
            ? 'Top has 1× B-C → Bottom has 2× B-C (longer!)'
            : 'Trên có 1 đoạn B-C → Dưới lặp thành 2 đoạn B-C liên tiếp!',
          width / 2,
          botY + 34
        );
      }
      ctx.restore();
    }
  };

  // ---------------- STAGE 1 ----------------
  if (stageIndex === 0) {
    if (subStep === 1) {
      // Preview ghost of mutant chromosome on bottom row while dropZone sits in the middle
      drawBottomMutantFinal(0.28, false);
    } else {
      const p = easeOutBack(Math.min(1, stageProgress * 1.4));
      drawBottomMutantFinal(p, true);
    }
    return;
  }

  // ---------------- STAGE 2: LIVE TRANSFORMATION ON BOTTOM ROW (TOP STAYS NORMAL!) ----------------
  if (stageIndex === 1) {
    if (subStep === 1) {
      // Static pre-break copy at bottom row matching Top before dropZone triggers
      WT_SEGS.forEach((seg, idx) => {
        drawChromatidBar(ctx, startX + idx * stepX, botY, seg, '#3b82f6', seg === '●', 0.92, 40, 30);
      });
      return;
    }

    const strikeU = Math.min(1, stageProgress * 2.2);
    const phase2 = stageProgress > 0.36 ? easeInOutCubic((stageProgress - 0.36) / 0.64) : 0;

    if (strikeU >= 0.85) {
      rt.emitMilestone(`chr_break_${vKey}`, () => {
        rt.sfx.snap();
        rt.spawnParticles(300, botY, cfg.col, 24, 175);
      });
    }

    // Flying X-Ray bolt targeting the bottom chromosome
    if (strikeU < 0.96) {
      const boltPos = quadBezier(60, 140, 180, 155, startX + stepX * 2, botY - 12, easeInOutCubic(strikeU));
      ctx.save();
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(boltPos.x, boltPos.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⚡X', boltPos.x, boltPos.y);
      ctx.restore();
    }

    if (vKey === 'loss') {
      // Bottom row starts as A-B-C-D-●-E-F-G; B-C breaks & falls away; D..G shifts left to A
      if (phase2 > 0.05 && phase2 < 0.85) {
        drawCutMarker(ctx, startX + stepX * 0.5, botY, 1 - phase2 * 0.5);
        drawCutMarker(ctx, startX + stepX * 2.5, botY, 1 - phase2 * 0.5);
      }
      drawChromatidBar(ctx, startX, botY, 'A', '#3b82f6', false, 0.95);
      const dropY = botY + phase2 * 44;
      const dropAlpha = Math.max(0.18, 1 - phase2 * 0.82);
      drawChromatidBar(ctx, startX + stepX * 1, dropY, 'B', '#ef4444', false, 0.88, 38, 30, -phase2 * 0.25, dropAlpha);
      drawChromatidBar(ctx, startX + stepX * 2, dropY + 3, 'C', '#ef4444', false, 0.88, 38, 30, phase2 * 0.25, dropAlpha);
      ['D', '●', 'E', 'F', 'G'].forEach((s, i) => {
        const curX = startX + (i + 3) * stepX - phase2 * stepX * 2;
        drawChromatidBar(ctx, curX, botY, s, '#3b82f6', s === '●', 0.95);
      });
      if (phase2 > 0.45) {
        ctx.save();
        ctx.fillStyle = '#dc2626';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          lang === 'en' ? 'B-C broken off → A joins D' : 'B-C đứt rơi → A nối liền D!',
          startX + stepX * 1.5,
          botY + 48
        );
        ctx.restore();
      }
    } else if (vKey === 'dup') {
      const mStartX = 158;
      const gap = 48;
      ['A', 'B', 'C'].forEach((s, i) => {
        drawChromatidBar(ctx, mStartX + i * gap, botY, s, '#3b82f6', false, 0.92, 37, 30);
      });
      ['D', '●', 'E', 'F', 'G'].forEach((s, i) => {
        const curX = mStartX + (i + 3) * gap + phase2 * gap * 2;
        drawChromatidBar(ctx, curX, botY, s, '#3b82f6', s === '●', 0.92, 37, 30);
      });
      // Extra B, C fly from Top Homolog #2 (topY2) down into gap after C on Bottom row
      const bFly = quadBezier(startX + stepX, topY2, 240, 175, mStartX + 3 * gap, botY, phase2);
      const cFly = quadBezier(startX + 2 * stepX, topY2, 300, 175, mStartX + 4 * gap, botY, phase2);
      drawChromatidBar(ctx, bFly.x, bFly.y, 'B', '#f59e0b', false, 0.96, 37, 30);
      drawChromatidBar(ctx, cFly.x, cFly.y, 'C', '#f59e0b', false, 0.96, 37, 30);
    } else if (vKey === 'inv') {
      // Inversion right on the bottom row directly underneath Top's B-C-D!
      if (phase2 > 0.05 && phase2 < 0.9) {
        drawCutMarker(ctx, startX + stepX * 0.5, botY, 1 - phase2 * 0.4);
        drawCutMarker(ctx, startX + stepX * 3.5, botY, 1 - phase2 * 0.4);
      }
      drawChromatidBar(ctx, startX, botY, 'A', '#3b82f6', false, 0.95);
      ['●', 'E', 'F', 'G'].forEach((s, i) => {
        drawChromatidBar(ctx, startX + (i + 4) * stepX, botY, s, '#3b82f6', s === '●', 0.95);
      });

      const centerX = startX + stepX * 2;
      const theta = phase2 * Math.PI; // 0 -> 180°
      const bx = centerX - Math.cos(theta) * stepX;
      const by = botY - Math.sin(theta) * 28;
      const dx = centerX + Math.cos(theta) * stepX;
      const dy = botY + Math.sin(theta) * 28;

      ctx.save();
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(centerX, botY, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      drawChromatidBar(ctx, bx, by, 'B', '#8b5cf6', false, 0.96, 40, 32);
      drawChromatidBar(ctx, centerX, botY, 'C', '#8b5cf6', false, 0.96, 40, 32);
      drawChromatidBar(ctx, dx, dy, 'D', '#8b5cf6', false, 0.96, 40, 32);

      ctx.save();
      ctx.fillStyle = '#6d28d9';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'en' ? 'B-C-D rotating 180° → D-C-B' : 'Đoạn B-C-D quay 180° → D-C-B',
        centerX,
        botY + 46
      );
      ctx.restore();
    } else if (vKey === 'trans') {
      const c2Start = 241;
      ['A', 'B', 'C', 'D', '●', 'E', 'F'].forEach((s, i) => {
        drawChromatidBar(ctx, startX + i * stepX, botY, s, '#3b82f6', s === '●', 0.92, 38, 28);
      });
      ['K', 'L', '●'].forEach((s, i) => {
        drawChromatidBar(ctx, c2Start + i * stepX, botY2, s, '#0891b2', s === '●', 0.92, 38, 28);
      });
      // M-N fly up from bottom Chr2 to Chr1, G flies down from Chr1 to Chr2
      const mPos = quadBezier(c2Start + 3 * stepX, botY2, 520, 260, startX + 7 * stepX, botY, phase2);
      const nPos = quadBezier(c2Start + 4 * stepX, botY2, 575, 260, startX + 8 * stepX, botY, phase2);
      const gPos = quadBezier(startX + 7 * stepX, botY, 470, 265, c2Start + 3 * stepX, botY2, phase2);
      drawChromatidBar(ctx, mPos.x, mPos.y, 'M', '#06b6d4', false, 0.96, 38, 28);
      drawChromatidBar(ctx, nPos.x, nPos.y, 'N', '#06b6d4', false, 0.96, 38, 28);
      drawChromatidBar(ctx, gPos.x, gPos.y, 'G', '#f97316', false, 0.96, 38, 28);
    }

    rt.registerHitbox({
      id: `l5_s2_mut_zone_${vKey}`,
      infoKey: 'chr_struct',
      name: { vi: cfg.mutLabelVi, en: cfg.mutLabelEn },
      category: { vi: 'Cơ chế đang diễn ra', en: 'Active Mutation Mechanism' },
      role: { vi: cfg.noteVi, en: cfg.noteEn },
      x: 48,
      y: vKey === 'trans' ? 206 : 214,
      w: width - 96,
      h: vKey === 'trans' ? 116 : 104,
      r: 45,
      shape: 'rect',
    });
    return;
  }

  // ---------------- STAGE 3: FINAL COMPARISON TOP (NORMAL) VS BOTTOM (MUTANT) ----------------
  const joinU = subStep === 1 ? 0.35 : easeInOutCubic(Math.min(1, stageProgress * 1.2));
  if (subStep === 2 && stageProgress > 0.72) {
    rt.emitMilestone(`chr_rejoin_${vKey}`, () => {
      rt.sfx.weld();
      rt.spawnParticles(width / 2, botY, cfg.col, 24, 165);
    });
  }
  drawBottomMutantFinal(joinU, subStep === 2);
}

// ==================== NUMERICAL MUTATIONS: ANEUPLOIDY (2n+1) & POLYPLOIDY (3n) ====================
function renderNumericalMutation(
  ctx: CanvasRenderingContext2D,
  rt: SimRuntimeContext,
  cfg: ChrNumConfig
): void {
  const { width, stageIndex, subStep, stageProgress, lang } = rt;
  const isAneu = cfg.mode === 'aneu';

  // ---------------- STAGE 1: Normal 2n Meiocyte vs Partner 2n Meiocyte ----------------
  if (stageIndex === 0) {
    const appear = subStep === 2 ? easeOutBack(Math.min(1, stageProgress * 1.4)) : 1;

    drawCellBox(
      ctx,
      230,
      168,
      170,
      102,
      '#3b82f6',
      'rgba(239, 246, 255, 0.85)',
      lang === 'en' ? 'Parent Meiocyte #1 (2n)' : 'Tế bào sinh giao tử P₁ (2n)',
      '#1d4ed8'
    );
    drawSpindleFibers(ctx, 84, 376, 168, [
      { x: 205, y: 140 },
      { x: 255, y: 198 },
    ]);

    drawSingleChromosomeStick(ctx, 198, 140, '#3b82f6', 52, '', appear);
    drawSingleChromosomeStick(ctx, 214, 140, '#3b82f6', 52, 'Cặp 1', appear);
    drawSingleChromosomeStick(ctx, 248, 198, isAneu ? '#ef4444' : '#8b5cf6', 36, '', appear);
    drawSingleChromosomeStick(
      ctx,
      264,
      198,
      isAneu ? '#ef4444' : '#8b5cf6',
      36,
      isAneu ? 'Cặp 21' : 'Cặp 2',
      appear
    );

    drawCellBox(
      ctx,
      565,
      168,
      135,
      94,
      '#10b981',
      'rgba(236, 253, 245, 0.85)',
      lang === 'en' ? 'Parent Meiocyte #2 (2n)' : 'Tế bào sinh giao tử P₂ (2n)',
      '#047857'
    );
    drawSingleChromosomeStick(ctx, 540, 144, '#3b82f6', 48, '', appear);
    drawSingleChromosomeStick(ctx, 554, 144, '#3b82f6', 48, '2n', appear);
    drawSingleChromosomeStick(ctx, 582, 194, isAneu ? '#ef4444' : '#8b5cf6', 34, '', appear);
    drawSingleChromosomeStick(ctx, 596, 194, isAneu ? '#ef4444' : '#8b5cf6', 34, '', appear);

    rt.registerHitbox({
      id: 'l5_num_s1_p1',
      infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
      name: {
        vi: 'Tế bào lưỡng bội P₁ (2n)',
        en: 'Diploid Meiocyte P₁ (2n)',
      },
      category: { vi: 'Bộ NST lưỡng bội 2n', en: 'Normal Diploid (2n)' },
      role: {
        vi: 'Mỗi cặp NST tương đồng có 2 chiếc chuẩn bị bước vào giảm phân (bên này sẽ xảy ra rối loạn phân li).',
        en: 'Each homologous pair has 2 chromosomes entering meiosis (nondisjunction occurs here).',
      },
      x: 230,
      y: 168,
      r: 88,
      shape: 'circle',
    });
    rt.registerHitbox({
      id: 'l5_num_s1_p2',
      infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
      name: {
        vi: 'Tế bào lưỡng bội P₂ (2n — bình thường)',
        en: 'Diploid Meiocyte P₂ (2n — normal)',
      },
      category: { vi: 'Bộ NST lưỡng bội 2n', en: 'Normal Diploid (2n)' },
      role: {
        vi: 'Giảm phân bình thường tạo giao tử đơn bội (n) để thụ tinh với giao tử đột biến từ P₁.',
        en: 'Undergoes normal meiosis to produce haploid (n) gamete that fuses with P₁ mutant gamete.',
      },
      x: 565,
      y: 168,
      r: 80,
      shape: 'circle',
    });
    return;
  }

  // ---------------- STAGE 2: MEIOTIC NONDISJUNCTION RULE ----------------
  if (stageIndex === 1) {
    const p = subStep === 1 ? 0 : easeInOutCubic(stageProgress);

    if (subStep === 2 && stageProgress > 0.35) {
      rt.emitMilestone(`spindle_err_${cfg.mode}`, () => {
        rt.sfx.snap();
        rt.spawnParticles(250, 145, '#ef4444', 24, 170);
      });
    }

    drawCellBox(
      ctx,
      250,
      152,
      210,
      100,
      subStep === 2 && stageProgress > 0.35 ? '#ef4444' : '#3b82f6',
      'rgba(255, 251, 235, 0.88)',
      isAneu
        ? lang === 'en'
          ? 'Meiosis P₁: Pair 21 Fails to Separate!'
          : 'Giảm phân P₁: Cặp 21 KHÔNG phân li!'
        : lang === 'en'
        ? 'Meiosis P₁: ALL Spindle Fibers Collapse!'
        : 'Giảm phân P₁: Toàn bộ thoi vô sắc ĐỨT GÃY!',
      '#b91c1c'
    );

    if (isAneu) {
      drawSpindleFibers(ctx, 64, 436, 152, [
        { x: 245, y: 118 },
        {
          x: 245,
          y: 186,
          brokenSide: subStep === 2 && stageProgress > 0.25 ? 'right' : undefined,
        },
      ]);

      drawSingleChromosomeStick(ctx, 236 - p * 106, 118, '#3b82f6', 48, p > 0.8 ? '1' : '');
      drawSingleChromosomeStick(ctx, 262 + p * 108, 118, '#3b82f6', 48, p > 0.8 ? '1' : '');

      drawSingleChromosomeStick(ctx, 236 - p * 86, 186, '#ef4444', 34, '');
      drawSingleChromosomeStick(ctx, 262 - p * 92, 186, '#f97316', 34, p > 0.8 ? 'Cặp 21 (×2)' : '');

      if (p > 0.72) {
        drawCellBox(ctx, 145, 154, 62, 70, '#f97316', 'rgba(255,237,213,0.45)', '', '#c2410c', true);
        drawCellBox(ctx, 370, 154, 52, 70, '#94a3b8', 'rgba(241,245,249,0.45)', '', '#475569', true);
        ctx.save();
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#c2410c';
        ctx.fillText(lang === 'en' ? 'Gamete (n+1)' : 'Giao tử (n+1)', 145, 280);
        ctx.fillStyle = '#64748b';
        ctx.fillText(lang === 'en' ? 'Gamete (n-1)' : 'Giao tử (n-1)', 370, 280);
        ctx.restore();
      }
    } else {
      const broken = subStep === 2 && stageProgress > 0.25 ? 'both' : undefined;
      drawSpindleFibers(ctx, 64, 436, 152, [
        { x: 245, y: 118, brokenSide: broken },
        { x: 245, y: 186, brokenSide: broken },
      ]);

      drawSingleChromosomeStick(ctx, 232 - p * 92, 122, '#3b82f6', 46, '');
      drawSingleChromosomeStick(ctx, 250 - p * 92, 122, '#3b82f6', 46, '');
      drawSingleChromosomeStick(ctx, 232 - p * 92, 184, '#8b5cf6', 34, '');
      drawSingleChromosomeStick(ctx, 250 - p * 92, 184, '#8b5cf6', 34, '');

      if (p > 0.72) {
        drawCellBox(ctx, 149, 154, 68, 74, '#10b981', 'rgba(209,250,229,0.4)', '', '#047857', true);
        drawCellBox(ctx, 370, 154, 48, 64, '#cbd5e1', 'rgba(241,245,249,0.5)', '', '#64748b', true);
        ctx.save();
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#047857';
        ctx.fillText(lang === 'en' ? 'Diploid Gamete (2n)' : 'Giao tử (2n)', 149, 280);
        ctx.fillStyle = '#64748b';
        ctx.fillText(lang === 'en' ? 'Empty (0)' : 'Giao tử rỗng (0)', 370, 280);
        ctx.restore();
      }
    }

    drawCellBox(
      ctx,
      610,
      152,
      105,
      90,
      '#10b981',
      'rgba(236, 253, 245, 0.85)',
      lang === 'en' ? 'Normal P₂ → Gamete (n)' : 'P₂ bình thường → (n)',
      '#047857'
    );
    drawSingleChromosomeStick(ctx, 594, 152, '#3b82f6', 48, '1');
    drawSingleChromosomeStick(ctx, 624, 152, isAneu ? '#ef4444' : '#8b5cf6', 34, isAneu ? '21' : '2');

    rt.registerHitbox({
      id: 'l5_num_s2_gamete',
      infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
      name: {
        vi: isAneu ? 'Giảm phân P₁ → Giao tử (n+1) & (n-1)' : 'Giảm phân P₁ → Giao tử (2n) & (0)',
        en: isAneu ? 'P₁ Meiosis → (n+1) & (n-1) Gametes' : 'P₁ Meiosis → (2n) & (0) Gametes',
      },
      category: { vi: 'Kết quả Giảm phân bất thường', en: 'Abnormal Meiosis Output' },
      role: { vi: cfg.noteVi, en: cfg.noteEn },
      x: 100,
      y: 68,
      w: 310,
      h: 195,
      r: 72,
      shape: 'rect',
    });
    rt.registerHitbox({
      id: 'l5_num_s2_p2_gam',
      infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
      name: { vi: 'Giao tử bình thường từ P₂ (n)', en: 'Normal P₂ Gamete (n)' },
      category: { vi: 'Giao tử đơn bội chuẩn', en: 'Normal Haploid Gamete' },
      role: {
        vi: 'Mỗi cặp NST phân li bình thường tạo giao tử chứa đúng 1 chiếc mỗi cặp (n).',
        en: 'Normal segregation places 1 chromosome from each pair into gamete (n).',
      },
      x: 610,
      y: 152,
      r: 68,
      shape: 'circle',
    });
    return;
  }

  // ---------------- STAGE 3: FERTILIZATION RULE -> ZYGOTE (2n+1) OR (3n) ----------------
  const fuseU = subStep === 1 ? 0 : easeInOutCubic(Math.min(1, stageProgress * 1.15));

  if (subStep === 2 && stageProgress > 0.72) {
    rt.emitMilestone(`zygote_done_${cfg.mode}`, () => {
      rt.sfx.weld();
      rt.spawnParticles(width / 2, 260, cfg.col, 26, 180);
    });
  }

  drawCellBox(
    ctx,
    185,
    114,
    108,
    56,
    cfg.col,
    'rgba(255, 247, 237, 0.9)',
    isAneu
      ? lang === 'en'
        ? 'Mutant Gamete (n + 1)'
        : 'Giao tử đột biến (n + 1)'
      : lang === 'en'
      ? 'Mutant Gamete (2n)'
      : 'Giao tử đột biến (2n)',
    isAneu ? '#c2410c' : '#047857'
  );
  if (isAneu) {
    drawSingleChromosomeStick(ctx, 148, 114, '#3b82f6', 42, '');
    drawSingleChromosomeStick(ctx, 188, 114, '#ef4444', 30, '');
    drawSingleChromosomeStick(ctx, 212, 114, '#f97316', 30, '');
  } else {
    drawSingleChromosomeStick(ctx, 144, 114, '#3b82f6', 42, '');
    drawSingleChromosomeStick(ctx, 162, 114, '#3b82f6', 42, '');
    drawSingleChromosomeStick(ctx, 198, 114, '#8b5cf6', 30, '');
    drawSingleChromosomeStick(ctx, 216, 114, '#8b5cf6', 30, '');
  }

  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 22px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('×', width / 2, 114);
  ctx.restore();

  drawCellBox(
    ctx,
    575,
    114,
    102,
    56,
    '#10b981',
    'rgba(236, 253, 245, 0.9)',
    lang === 'en' ? 'Normal Gamete (n)' : 'Giao tử bình thường (n)',
    '#047857'
  );
  drawSingleChromosomeStick(ctx, 554, 114, '#3b82f6', 42, '');
  drawSingleChromosomeStick(ctx, 594, 114, isAneu ? '#ef4444' : '#8b5cf6', 30, '');

  const zyX = width / 2;
  const zyY = 262;

  if (subStep === 2) {
    drawCellBox(
      ctx,
      zyX,
      zyY,
      195,
      60,
      cfg.col,
      'rgba(255, 255, 255, 0.96)',
      isAneu
        ? lang === 'en'
          ? 'Zygote: 2n + 1 (Trisomy)'
          : 'Hợp tử Thể ba: (n+1) + (n) = 2n + 1!'
        : lang === 'en'
        ? 'Zygote: 3n (Triploidy)'
        : 'Hợp tử Tam bội: (2n) + (n) = 3n!',
      isAneu ? '#c2410c' : '#047857'
    );

    if (isAneu) {
      const p1a = quadBezier(148, 114, 210, 185, 295, zyY, fuseU);
      const p1b = quadBezier(554, 114, 450, 185, 315, zyY, fuseU);
      drawSingleChromosomeStick(ctx, p1a.x, p1a.y, '#3b82f6', 46);
      drawSingleChromosomeStick(ctx, p1b.x, p1b.y, '#3b82f6', 46);

      const p21a = quadBezier(188, 114, 280, 190, 425, zyY, fuseU);
      const p21b = quadBezier(212, 114, 310, 190, 445, zyY, fuseU);
      const p21c = quadBezier(594, 114, 520, 190, 465, zyY, fuseU);
      drawSingleChromosomeStick(ctx, p21a.x, p21a.y, '#ef4444', 32);
      drawSingleChromosomeStick(ctx, p21b.x, p21b.y, '#f97316', 32);
      drawSingleChromosomeStick(ctx, p21c.x, p21c.y, '#ef4444', 32);

      if (fuseU > 0.85) {
        ctx.save();
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#1d4ed8';
        ctx.fillText(lang === 'en' ? 'Pair 1 (2)' : 'Cặp 1 (2 chiếc)', 305, zyY + 38);
        ctx.fillStyle = '#c2410c';
        ctx.fillText(lang === 'en' ? 'Pair 21 (3!)' : 'Cặp 21 (3 chiếc!)', 445, zyY + 38);
        ctx.restore();
      }
    } else {
      const p1a = quadBezier(144, 114, 200, 185, 285, zyY, fuseU);
      const p1b = quadBezier(162, 114, 225, 185, 305, zyY, fuseU);
      const p1c = quadBezier(554, 114, 440, 185, 325, zyY, fuseU);
      drawSingleChromosomeStick(ctx, p1a.x, p1a.y, '#3b82f6', 46);
      drawSingleChromosomeStick(ctx, p1b.x, p1b.y, '#3b82f6', 46);
      drawSingleChromosomeStick(ctx, p1c.x, p1c.y, '#10b981', 46);

      const p2a = quadBezier(198, 114, 290, 190, 425, zyY, fuseU);
      const p2b = quadBezier(216, 114, 320, 190, 445, zyY, fuseU);
      const p2c = quadBezier(594, 114, 520, 190, 465, zyY, fuseU);
      drawSingleChromosomeStick(ctx, p2a.x, p2a.y, '#8b5cf6', 32);
      drawSingleChromosomeStick(ctx, p2b.x, p2b.y, '#8b5cf6', 32);
      drawSingleChromosomeStick(ctx, p2c.x, p2c.y, '#10b981', 32);

      if (fuseU > 0.85) {
        ctx.save();
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#1d4ed8';
        ctx.fillText(lang === 'en' ? 'Set 1 (3 copies!)' : 'Cặp 1 (3 chiếc!)', 305, zyY + 38);
        ctx.fillStyle = '#047857';
        ctx.fillText(lang === 'en' ? 'Set 2 (3 copies!)' : 'Cặp 2 (3 chiếc!)', 445, zyY + 38);
        ctx.restore();
      }
    }

    rt.registerHitbox({
      id: 'l5_num_zygote',
      infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
      name: {
        vi: isAneu ? 'Hợp tử Lệch bội Thể ba (2n+1)' : 'Hợp tử Đa bội Tam bội (3n)',
        en: isAneu ? 'Trisomy Zygote (2n+1)' : 'Triploid Zygote (3n)',
      },
      category: { vi: 'Đột biến Số lượng NST', en: 'Chromosome Number Mutation' },
      role: { vi: cfg.noteVi, en: cfg.noteEn },
      x: zyX,
      y: zyY,
      r: 85,
      shape: 'circle',
    });
  }

  rt.registerHitbox({
    id: 'l5_num_s3_mut_gam',
    infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
    name: {
      vi: isAneu ? 'Giao tử đột biến (n + 1)' : 'Giao tử đột biến (2n)',
      en: isAneu ? 'Mutant Gamete (n + 1)' : 'Mutant Gamete (2n)',
    },
    category: { vi: 'Giao tử từ P₁', en: 'P₁ Gamete' },
    role: {
      vi: isAneu
        ? 'Mang dư 1 chiếc NST ở cặp 21 (tổng n+1) do cặp 21 không phân li.'
        : 'Giữ toàn bộ bộ NST 2n do thoi vô sắc bị đứt gãy toàn phần.',
      en: isAneu
        ? 'Carries 1 extra chromosome 21 (n+1) from nondisjunction.'
        : 'Retains full 2n genome after total spindle collapse.',
    },
    x: 185,
    y: 114,
    r: 68,
    shape: 'circle',
  });
  rt.registerHitbox({
    id: 'l5_num_s3_norm_gam',
    infoKey: isAneu ? 'chr_aneu' : 'chr_poly',
    name: { vi: 'Giao tử bình thường (n)', en: 'Normal Gamete (n)' },
    category: { vi: 'Giao tử từ P₂', en: 'P₂ Gamete' },
    role: {
      vi: 'Giao tử đơn bội chuẩn (n) mang 1 chiếc của mỗi cặp NST đến thụ tinh.',
      en: 'Normal haploid (n) gamete contributing 1 chromosome per pair at fertilization.',
    },
    x: 575,
    y: 114,
    r: 64,
    shape: 'circle',
  });
}

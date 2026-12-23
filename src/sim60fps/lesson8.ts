import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

function drawChromatidStick(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  topAllele: string,
  botAllele: string,
  topCol: string,
  botCol: string,
  h = 136,
  showWeldSeam = false,
  topTag = ''
): void {
  const half = h / 2;
  ctx.save();

  if (topTag) {
    ctx.fillStyle = '#475569';
    ctx.font = '900 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(topTag, x, y - half - 13);
  }

  // Top arm
  ctx.strokeStyle = topCol;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y - half);
  ctx.lineTo(x, y + 6);
  ctx.stroke();

  // Bottom arm (from chiasma seam y+14 down to bottom)
  ctx.strokeStyle = botCol;
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.lineTo(x, y + half);
  ctx.stroke();

  // Optional weld seam showing recombinant junction between topCol and botCol
  if (showWeldSeam) {
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 10);
    ctx.lineTo(x + 10, y + 10);
    ctx.stroke();
  }

  // Centromere
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 14, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Allele labels
  ctx.font = '900 12px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(topAllele, x, y - half + 15);
  ctx.fillText(botAllele, x, y + half - 15);
  ctx.restore();
}

function drawGameteCircle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  colTop: string,
  colBot: string,
  subText: string,
  scale = 1,
  dimmed = false
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha = dimmed ? 0.35 : 1;

  // Split circle visual so recombinant Ab/aB clearly show dual origin!
  ctx.beginPath();
  ctx.arc(0, 0, 21, -Math.PI / 2, Math.PI / 2, true);
  ctx.closePath();
  ctx.fillStyle = colTop;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, 21, -Math.PI / 2, Math.PI / 2, false);
  ctx.closePath();
  ctx.fillStyle = colBot;
  ctx.fill();

  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 21, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 12.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(15,23,42,0.55)';
  ctx.shadowBlur = 3;
  ctx.fillText(label, 0, 0.5);

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#334155';
  ctx.font = '900 9.5px Nunito, Inter, sans-serif';
  ctx.fillText(subText, 0, 32);
  ctx.restore();
}

export const SIM_LESSON_8: SimLessonModule = {
  namespace: 'SIM_LESSON_8',
  simType: 'linkage_crossing_over',
  title: {
    vi: '🔀 Bài 8: Liên kết & Hoán vị gene (60fps)',
    en: '🔀 Lesson 8: Gene Linkage & Crossing-Over (60fps)',
  },
  variantLabel: { vi: 'Chọn tần số hoán vị (f):', en: 'Recombination Freq (f):' },
  variants: [
    { id: 'f0', label: { vi: 'f = 0% (Liên kết hoàn toàn)', en: 'f = 0% (Complete Linkage)' }, color: '#3b82f6' },
    { id: 'f20', label: { vi: 'f = 20% (Hoán vị nhẹ)', en: 'f = 20% (20 cM)' }, color: '#f59e0b' },
    { id: 'f40', label: { vi: 'f = 40% (Hoán vị cao)', en: 'f = 40% (40 cM)' }, color: '#10b981' },
  ],
  stages: [
    {
      id: 'l8_s1',
      title: {
        vi: 'Giai đoạn 1: Tiếp hợp Cặp NST kép tương đồng (AB/ab)',
        en: 'Stage 1: Synapsis of Homologous Pair (AB/ab)',
      },
      prepPrompt: {
        vi: 'Chọn tần số hoán vị f phía trên rồi kéo Cặp NST kép AB/ab vào vùng Tiếp hợp ở Kỳ đầu I.',
        en: 'Select frequency f above and drag the Homologous Pair AB/ab into the Prophase I zone.',
      },
      animPrompt: {
        vi: 'Hai NST kép tương đồng gồm 4 chromatid (1, 2 mang AB và 3, 4 mang ab) tiến lại tiếp hợp song song với nhau.',
        en: 'Two homologous chromosomes (chromatids 1,2 with AB and 3,4 with ab) align side by side in synapsis.',
      },
      summaryTitle: {
        vi: 'Đã tiếp hợp thành công tại Kỳ đầu Giảm phân I!',
        en: 'Prophase I Synapsis Complete!',
      },
      summaryDesc: {
        vi: 'Chromatid (2) mang AB và chromatid (3) mang ab nằm kề nhau — sẵn sàng cho bước trao đổi chéo (hoặc giữ liên kết).',
        en: 'Non-sister chromatids (2) AB and (3) ab lie side by side — ready for crossing-over or complete linkage.',
      },
      durationSec: 3.2,
      trayItems: [
        {
          id: 'homolog_pair',
          icon: '🧬',
          name: { vi: 'Cặp NST kép tương đồng (AB/ab)', en: 'Homologous Bivalent (AB/ab)' },
          roleBadge: { vi: 'Tiếp hợp GP I', en: 'Prophase I Synapsis' },
          desc: {
            vi: 'Gồm 2 chromatid mang AB (xanh) và 2 chromatid mang ab (cam) xếp đối xứng.',
            en: 'Contains two AB chromatids (blue) and two ab chromatids (orange) aligned symmetrically.',
          },
          color: '#3b82f6',
        },
      ],
      dropZones: [
        {
          id: 'link_synapsis_zone',
          x: 105,
          y: 88,
          w: 230,
          h: 185,
          label: { vi: 'Thả Cặp NST kép AB/ab tại đây', en: 'Drop Homologs AB/ab here' },
          accentColor: '#3b82f6',
        },
      ],
    },
    {
      id: 'l8_s2',
      title: {
        vi: 'Giai đoạn 2: Bắt chéo tại Chiasma & Trao đổi đoạn B ↔ b',
        en: 'Stage 2: Chiasma Crossing-Over & Segment Swap (B ↔ b)',
      },
      prepPrompt: {
        vi: 'Kéo Điểm bắt chéo (Chiasma) vào giữa chromatid (2) và (3) để xem quá trình cắt – nối chéo đoạn B ↔ b.',
        en: 'Drag the Chiasma complex onto chromatids (2) and (3) to watch the B ↔ b cut-and-swap.',
      },
      animPrompt: {
        vi: 'Quan sát 2 chromatid (2) & (3) bắt chéo hình chữ X tại Chiasma, cắt đứt và nối đổi đoạn B ↔ b tạo 2 chromatid mới Ab & aB!',
        en: 'Watch chromatids (2) & (3) cross at the Chiasma, break, and swap B ↔ b to form recombinant Ab & aB!',
      },
      summaryTitle: {
        vi: 'Hoàn tất Trao đổi chéo tại Chiasma!',
        en: 'Chiasma Crossing-Over Complete!',
      },
      summaryDesc: {
        vi: 'Khi f > 0%, hai chromatid (2) và (3) đã mang màu ghép mới (Ab và aB). Khi f = 0%, chúng không bắt chéo.',
        en: 'When f > 0%, chromatids (2) & (3) now carry recombined segments (Ab & aB). At f = 0%, no swap occurs.',
      },
      durationSec: 4.4,
      trayItems: [
        {
          id: 'chiasma_cut',
          icon: '✂️',
          name: { vi: 'Phức hợp Chiasma (Bắt chéo B ↔ b)', en: 'Chiasma Complex (Swap B ↔ b)' },
          roleBadge: { vi: 'Hoán vị gene', en: 'Crossing-Over' },
          desc: {
            vi: 'Cắt và nối chéo 2 chromatid khác nguồn (2) & (3) ở kỳ đầu giảm phân I.',
            en: 'Breaks and rejoins non-sister chromatids (2) & (3) during Prophase I.',
          },
          color: '#f59e0b',
        },
      ],
      dropZones: [
        {
          id: 'link_chiasma_zone',
          x: 135,
          y: 120,
          w: 170,
          h: 135,
          label: { vi: 'Thả Chiasma lên (2) & (3)', en: 'Drop Chiasma on (2) & (3)' },
          accentColor: '#f59e0b',
        },
      ],
    },
    {
      id: 'l8_s3',
      title: {
        vi: 'Giai đoạn 3: Tách về 4 Giao tử & Tính tỉ lệ (1-f)/2 và f/2',
        en: 'Stage 3: Segregation into 4 Gametes & (1-f)/2, f/2 Ratios',
      },
      prepPrompt: {
        vi: 'Kéo Thoi phân bào vào khung để tách 4 chromatid thành giao tử Liên kết & Hoán vị, rồi đối chiếu công thức tỉ lệ.',
        en: 'Drag the Meiotic Spindle to segregate the 4 chromatids into Linked & Recombinant gametes with exact ratios.',
      },
      animPrompt: {
        vi: 'Mỗi chromatid tách thành 1 giao tử (AB, Ab, aB, ab). Bảng bên phải tính rõ công thức: Liên kết = (1-f)/2; Hoán vị = f/2!',
        en: 'Each chromatid separates into one gamete (AB, Ab, aB, ab). Right board computes Linked = (1-f)/2 and Recomb = f/2!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Liên kết & Hoán vị gene!',
        en: 'Linkage & Crossing-Over Simulation Complete!',
      },
      summaryDesc: {
        vi: 'Giao tử liên kết (AB, ab) luôn chiếm đa số (1-f)/2; giao tử hoán vị (Ab, aB) sinh ra từ trao đổi chéo chiếm f/2 (≤ 25%).',
        en: 'Parental gametes (AB, ab) always form the majority (1-f)/2; recombinant gametes (Ab, aB) equal f/2 (≤ 25%).',
      },
      durationSec: 4.2,
      trayItems: [
        {
          id: 'meiotic_spindle',
          icon: '📊',
          name: { vi: 'Tách giao tử & Tính công thức f%', en: 'Segregate Gametes & Tally' },
          roleBadge: { vi: '(1-f)/2 & f/2', en: '(1-f)/2 & f/2' },
          desc: {
            vi: 'Phân li 4 chromatid thành giao tử và hiển thị cách tính tỉ lệ phần trăm trên bảng.',
            en: 'Segregates all 4 chromatids into gametes and shows exact percentage calculation.',
          },
          color: '#10b981',
        },
      ],
      dropZones: [
        {
          id: 'link_gamete_zone',
          x: 380,
          y: 78,
          w: 330,
          h: 225,
          label: { vi: 'Thả Thoi phân bào tại đây', en: 'Drop Spindle Tally here' },
          accentColor: '#10b981',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'AB', col: '#0284c7', fg: '#ffffff', key: 'homolog' },
      { lbl: 'ab', col: '#ea580c', fg: '#ffffff', key: 'homolog' },
      { lbl: 'Ab', col: '#10b981', fg: '#ffffff', key: 'recomb_gamete' },
      { lbl: 'aB', col: '#16a34a', fg: '#ffffff', key: 'recomb_gamete' },
      { lbl: 'cM', col: '#facc15', fg: '#0f172a', key: 'chiasma' },
    ];
    return items.map((it, i) => ({
      id: `l8_brown_${i}`,
      x: 75 + i * 150,
      y: i % 2 === 0 ? 24 : h - 24,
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
          it.key === 'homolog'
            ? `Giao tử liên kết (${it.lbl})`
            : it.key === 'recomb_gamete'
            ? `Giao tử hoán vị (${it.lbl})`
            : 'Đơn vị bản đồ (cM) & Chiasma',
        en:
          it.key === 'homolog'
            ? `Parental Gamete (${it.lbl})`
            : it.key === 'recomb_gamete'
            ? `Recombinant Gamete (${it.lbl})`
            : 'Map Unit (cM) & Chiasma',
      },
      inspectCategory: { vi: 'Liên kết & Hoán vị gene', en: 'Linkage & Recombination' },
      inspectRole: {
        vi:
          it.key === 'homolog'
            ? 'Chiếm tỉ lệ lớn (1-f)/2 do các gene nằm trên cùng 1 NST có xu hướng đi cùng nhau.'
            : it.key === 'recomb_gamete'
            ? 'Chiếm tỉ lệ f/2 được sinh ra nhờ sự trao đổi chéo giữa 2 chromatid khác nguồn.'
            : '1% hoán vị tương ứng 1 centiMorgan (cM) khoảng cách trên bản đồ di truyền.',
        en:
          it.key === 'homolog'
            ? 'Majority class (1-f)/2 because linked genes on the same chromosome tend to co-segregate.'
            : it.key === 'recomb_gamete'
            ? 'Minority class f/2 formed by crossing-over between non-sister chromatids.'
            : '1% recombination frequency corresponds to 1 centiMorgan (cM) map distance.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang, mode, params } = rt;
    const freq =
      mode === 'formula' && typeof params?.fPct === 'number'
        ? params.fPct
        : variantId === 'f0'
        ? 0
        : variantId === 'f40'
        ? 40
        : 20;
    const linkPct = (100 - freq) / 2;
    const recPct = freq / 2;

    const synU = stageIndex === 0 ? (subStep === 2 ? easeInOutCubic(stageProgress) : 0) : 1;
    const crossU =
      stageIndex < 1 ? 0 : stageIndex === 1 ? (subStep === 2 ? easeInOutCubic(stageProgress) : 0) : 1;
    const segU =
      stageIndex < 2 ? 0 : subStep === 2 ? easeInOutCubic(Math.min(1, stageProgress * 1.15)) : 0;

    // Milestones & SFX
    if (stageIndex === 0 && subStep === 2 && stageProgress > 0.65) {
      rt.emitMilestone('link_s1', () => {
        rt.sfx.pair();
        rt.spawnParticles(195, 175, '#38bdf8', 18, 130);
      });
    }
    if (stageIndex === 1 && subStep === 2 && stageProgress > 0.42) {
      rt.emitMilestone(`link_s2_cut_${freq}`, () => {
        if (freq > 0) {
          rt.sfx.snap();
          rt.spawnParticles(195, 198, '#facc15', 26, 180);
        } else {
          rt.sfx.pair();
        }
      });
    }
    if (stageIndex === 1 && subStep === 2 && freq > 0 && stageProgress > 0.72) {
      rt.emitMilestone(`link_s2_weld_${freq}`, () => {
        rt.sfx.weld();
        rt.spawnParticles(178, 198, '#10b981', 14, 120);
        rt.spawnParticles(212, 198, '#0284c7', 14, 120);
      });
    }
    if (stageIndex === 2 && subStep === 2 && stageProgress > 0.75) {
      rt.emitMilestone(`link_done_${freq}`, () => {
        rt.sfx.complete();
        rt.spawnParticles(538, 190, '#10b981', 22, 160);
      });
    }

    // ---------------- LEFT PANEL: CHROMOSOMES & CHIASMA & SEGREGATING GAMETES ----------------
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.93)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, 26, 56, 325, 262, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 11.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      stageIndex === 0
        ? lang === 'en'
          ? '1. Prophase I Synapsis (4 Chromatids)'
          : '1. Tiếp hợp Kỳ đầu I (4 Chromatid)'
        : stageIndex === 1
        ? freq === 0
          ? lang === 'en'
            ? '2. Complete Linkage (f = 0% — No Swap)'
            : '2. Liên kết hoàn toàn (Không bắt chéo)'
          : lang === 'en'
          ? `2. Chiasma Crossing-Over (B ↔ b)`
          : '2. Bắt chéo Chiasma & Đổi đoạn B ↔ b'
        : lang === 'en'
        ? '3. 4 Chromatids → 4 Gametes'
        : '3. Phân li 4 Chromatid → 4 Giao tử',
      188,
      79
    );
    ctx.restore();

    const cy = stageIndex === 2 ? 154 : 176;
    const stickH = stageIndex === 2 ? 114 : 134;
    const spread = 1 - synU * 0.48;
    const baseSpread = stageIndex === 2 ? segU * 14 : 0;
    const x1 = 136 - spread * 24 - baseSpread * 1.4;
    const x2 = 166 - spread * 18 - baseSpread * 0.5;
    const x3 = 210 + spread * 18 + baseSpread * 0.5;
    const x4 = 240 + spread * 24 + baseSpread * 1.4;

    const isSwapped = freq > 0 && (stageIndex === 2 || (stageIndex === 1 && crossU >= 0.68));
    const isCrossingStage = freq > 0 && stageIndex === 1 && subStep === 2;

    // Chromatid (1) — always AB (blue)
    drawChromatidStick(ctx, x1, cy, 'A', 'B', '#0284c7', '#0284c7', stickH, false, '(1)');
    // Chromatid (4) — always ab (orange)
    drawChromatidStick(ctx, x4, cy, 'a', 'b', '#ea580c', '#ea580c', stickH, false, '(4)');

    if (isCrossingStage && crossU < 0.68) {
      // Crystal-clear 2-subphase animated crossing-over at Chiasma!
      const bendU = crossU < 0.36 ? easeInOutCubic(crossU / 0.36) : 1;
      const cutProgress = crossU >= 0.36 ? (crossU - 0.36) / 0.32 : 0;
      const midX = (x2 + x3) / 2;
      const chiasmaY = cy + 12;
      const botY = cy + stickH / 2;

      // Top labels (2) and (3) + Centromeres + Top arms (A on left, a on right)
      ctx.save();
      ctx.fillStyle = '#475569';
      ctx.font = '900 10px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('(2)', x2, cy - stickH / 2 - 13);
      ctx.fillText('(3)', x3, cy - stickH / 2 - 13);

      // Upper arms down to Chiasma pivot
      ctx.lineWidth = 13.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(x2, cy - stickH / 2);
      ctx.lineTo(x2 + (midX - x2) * bendU * 0.45, chiasmaY);
      ctx.stroke();

      ctx.strokeStyle = '#ea580c';
      ctx.beginPath();
      ctx.moveTo(x3, cy - stickH / 2);
      ctx.lineTo(x3 - (x3 - midX) * bendU * 0.45, chiasmaY);
      ctx.stroke();

      // Lower crossing arms: left chromatid's bottom swings right, right chromatid's bottom swings left!
      const endLeftX = x2 + (x3 - x2) * bendU;
      const endRightX = x3 - (x3 - x2) * bendU;
      const pivotLeftX = x2 + (midX - x2) * bendU * 0.45;
      const pivotRightX = x3 - (x3 - midX) * bendU * 0.45;

      // Gap opening right at the cut point during cutProgress > 0.3
      const cutGap = cutProgress > 0.25 ? Math.sin(Math.min(1, (cutProgress - 0.25) / 0.75) * Math.PI) * 7 : 0;

      ctx.strokeStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(pivotLeftX + cutGap * 0.5, chiasmaY + cutGap * 0.5);
      ctx.lineTo(endLeftX, botY);
      ctx.stroke();

      ctx.strokeStyle = '#ea580c';
      ctx.beginPath();
      ctx.moveTo(pivotRightX - cutGap * 0.5, chiasmaY + cutGap * 0.5);
      ctx.lineTo(endRightX, botY);
      ctx.stroke();

      // Centromeres & Top Alleles A, a
      [
        { px: x2, lbl: 'A' },
        { px: x3, lbl: 'a' },
      ].forEach((c) => {
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(c.px, cy - 14, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 12px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.lbl, c.px, cy - stickH / 2 + 15);
      });

      // Bottom Alleles B (blue) & b (orange) visibly crossing sides!
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('B', endLeftX, botY - 14);
      ctx.fillText('b', endRightX, botY - 14);

      // Highlighted Chiasma knot at exact intersection (midX, chiasmaY + 8)
      const pulseR = 13 + 2.5 * Math.sin(rt.globalTime * 8);
      ctx.fillStyle = cutProgress > 0.2 ? '#ef4444' : '#facc15';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(midX, chiasmaY + 8, pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = cutProgress > 0.2 ? '#ffffff' : '#0f172a';
      ctx.font = '900 11px Nunito, Inter, sans-serif';
      ctx.fillText(cutProgress > 0.2 ? '✂' : '×', midX, chiasmaY + 8.5);

      // Callout pill right below chromatids
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, 72, cy + stickH / 2 + 14, 232, 30, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400e';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        cutProgress > 0.2
          ? lang === 'en'
            ? '✂ Cutting & Swapping B ↔ b at Chiasma!'
            : '✂ Cắt & Đổi chéo đoạn B ↔ b tại Chiasma!'
          : lang === 'en'
          ? 'Chromatids (2) & (3) cross at Chiasma'
          : '(2) & (3) bắt chéo hình chữ X tại Chiasma',
        188,
        cy + stickH / 2 + 29
      );
      ctx.restore();
    } else {
      // Non-crossing state OR finished crossing-over!
      drawChromatidStick(
        ctx,
        x2,
        cy,
        'A',
        isSwapped ? 'b' : 'B',
        '#0284c7',
        isSwapped ? '#ea580c' : '#0284c7',
        stickH,
        isSwapped,
        '(2)'
      );
      drawChromatidStick(
        ctx,
        x3,
        cy,
        'a',
        isSwapped ? 'B' : 'b',
        '#ea580c',
        isSwapped ? '#0284c7' : '#ea580c',
        stickH,
        isSwapped,
        '(3)'
      );

      if (stageIndex === 1) {
        ctx.save();
        if (freq === 0) {
          // Complete linkage lock indicator
          ctx.fillStyle = '#dbeafe';
          ctx.strokeStyle = '#3b82f6';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, 64, cy + stickH / 2 + 14, 248, 30, 9);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1d4ed8';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            lang === 'en'
              ? '🔒 f = 0%: No Chiasma → Kept AB, ab intact!'
              : '🔒 f = 0%: Không bắt chéo → Giữ nguyên AB, ab',
            188,
            cy + stickH / 2 + 29
          );
        } else if (isSwapped) {
          ctx.fillStyle = '#dcfce7';
          ctx.strokeStyle = '#16a34a';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, 60, cy + stickH / 2 + 14, 256, 30, 9);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#166534';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            lang === 'en'
              ? '✓ Swapped! New recombinants: (2) Ab & (3) aB'
              : '✓ Đã đổi đoạn! Sinh ra 2 loại mới: (2) Ab & (3) aB',
            188,
            cy + stickH / 2 + 29
          );
        }
        ctx.restore();
      }
    }

    // Stage 3: Show each of the 4 chromatids segregating into its Gamete below!
    if (stageIndex === 2) {
      const gamSpecs = [
        {
          cx: x1,
          gx: 68,
          lbl: 'AB',
          c1: '#0284c7',
          c2: '#0284c7',
          sub: `${linkPct}%`,
          kind: lang === 'en' ? 'Linked' : 'Liên kết',
          dim: false,
        },
        {
          cx: x2,
          gx: 148,
          lbl: freq > 0 ? 'Ab' : 'AB',
          c1: '#0284c7',
          c2: freq > 0 ? '#ea580c' : '#0284c7',
          sub: freq > 0 ? `${recPct}%` : `${linkPct}%`,
          kind: freq > 0 ? (lang === 'en' ? 'Recomb' : 'Hoán vị') : (lang === 'en' ? 'Linked' : 'Liên kết'),
          dim: false,
        },
        {
          cx: x3,
          gx: 228,
          lbl: freq > 0 ? 'aB' : 'ab',
          c1: '#ea580c',
          c2: freq > 0 ? '#0284c7' : '#ea580c',
          sub: freq > 0 ? `${recPct}%` : `${linkPct}%`,
          kind: freq > 0 ? (lang === 'en' ? 'Recomb' : 'Hoán vị') : (lang === 'en' ? 'Linked' : 'Liên kết'),
          dim: false,
        },
        {
          cx: x4,
          gx: 308,
          lbl: 'ab',
          c1: '#ea580c',
          c2: '#ea580c',
          sub: `${linkPct}%`,
          kind: lang === 'en' ? 'Linked' : 'Liên kết',
          dim: false,
        },
      ];

      gamSpecs.forEach((gm, idx) => {
        const startY = cy + stickH / 2 + 6;
        const endY = 272;
        const curY = startY + (endY - startY) * segU;
        const curX = gm.cx + (gm.gx - gm.cx) * segU;

        if (segU > 0.1) {
          ctx.save();
          ctx.strokeStyle = idx === 1 || idx === 2 ? (freq > 0 ? '#10b981' : '#94a3b8') : '#94a3b8';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(gm.cx, startY);
          ctx.lineTo(curX, curY - 22);
          ctx.stroke();
          ctx.restore();
        }

        if (subStep === 2 && segU > 0.15) {
          const popScale = easeOutBack(Math.min(1, segU * 1.4));
          drawGameteCircle(
            ctx,
            curX,
            curY,
            gm.lbl,
            gm.c1,
            gm.c2,
            `${gm.kind} (${gm.sub})`,
            popScale,
            gm.dim
          );

          rt.registerHitbox({
            id: `l8_s3_gam_circle_${idx}`,
            infoKey: (idx === 1 || idx === 2) && freq > 0 ? 'recomb_gamete' : 'homolog',
            name: {
              vi: `Giao tử ${gm.lbl} từ Chromatid (${idx + 1}) — ${gm.kind}`,
              en: `Gamete ${gm.lbl} from Chromatid (${idx + 1}) — ${gm.kind}`,
            },
            category: { vi: 'Phân li Giảm phân', en: 'Meiotic Gamete Output' },
            role: {
              vi:
                (idx === 1 || idx === 2) && freq > 0
                  ? `Giao tử hoán vị ${gm.lbl} được tách từ chromatid (${idx + 1}) đã trao đổi chéo, tỉ lệ f/2 = ${recPct}%.`
                  : `Giao tử liên kết ${gm.lbl} giữ nguyên tổ hợp bố mẹ từ chromatid (${idx + 1}), tỉ lệ (1-f)/2 = ${linkPct}%.`,
              en:
                (idx === 1 || idx === 2) && freq > 0
                  ? `Recombinant gamete ${gm.lbl} derived from crossed-over chromatid (${idx + 1}), ratio f/2 = ${recPct}%.`
                  : `Parental gamete ${gm.lbl} retains intact chromosome (${idx + 1}), ratio (1-f)/2 = ${linkPct}%.`,
            },
            x: curX,
            y: curY,
            r: 25,
            shape: 'circle',
          });
        }
      });
    }

    // Individual hitboxes on Chromatid (2)/(3) Chiasma zone + Chromatid (1)/(4)
    rt.registerHitbox({
      id: 'l8_chr_outer',
      infoKey: 'homolog',
      name: { vi: 'Chromatid ngoài (1) AB & (4) ab', en: 'Outer Chromatids (1) AB & (4) ab' },
      category: { vi: 'Chromatid không bắt chéo', en: 'Non-Crossing Chromatids' },
      role: {
        vi: 'Không tham gia trao đổi chéo nên luôn tạo giao tử liên kết AB và ab.',
        en: 'Do not cross over, always forming parental linked gametes AB and ab.',
      },
      x: x1 - 14,
      y: cy - stickH / 2,
      w: 36,
      h: stickH,
      r: 30,
      shape: 'rect',
    });
    rt.registerHitbox({
      id: 'l8_chiasma_center',
      infoKey: freq > 0 && stageIndex >= 1 ? 'chiasma' : 'homolog',
      name: {
        vi: freq > 0 ? 'Vùng bắt chéo Chiasma: Chromatid (2) & (3)' : 'Cặp Chromatid trong (2) & (3)',
        en: freq > 0 ? 'Chiasma Zone: Chromatids (2) & (3)' : 'Inner Chromatids (2) & (3)',
      },
      category: { vi: 'Cơ sở Trao đổi chéo', en: 'Crossing-Over Site' },
      role: {
        vi:
          freq > 0
            ? 'Hai chromatid khác nguồn (2) & (3) tiếp hợp và đổi đoạn B ↔ b tại điểm Chiasma tạo ra giao tử hoán vị Ab và aB.'
            : 'Với f = 0%, hai chromatid (2) & (3) không xảy ra trao đổi chéo nên giữ nguyên liên kết hoàn toàn.',
        en:
          freq > 0
            ? 'Non-sister chromatids (2) & (3) swap B ↔ b segments at the Chiasma to create recombinant Ab and aB.'
            : 'At f = 0%, chromatids (2) & (3) stay completely linked with no segment exchange.',
      },
      x: x2 - 12,
      y: cy - stickH / 2,
      w: x3 - x2 + 24,
      h: stickH,
      r: 45,
      shape: 'rect',
    });

    // ---------------- RIGHT BLACKBOARD: STAGE-SPECIFIC CLEAR EXPLANATION ----------------
    const rx = 372;
    const ry = 56;
    const rw = 362;
    const rh = 262;
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, rx, ry, rw, rh, 16);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (stageIndex === 0) {
      // Stage 1 Blackboard: Structural breakdown (no confusing % bars yet!)
      ctx.save();
      ctx.fillStyle = '#38bdf8';
      ctx.font = '900 12.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'en' ? 'STAGE 1: BIVALENT STRUCTURE (AB/ab)' : 'BẢNG 1: CẤU TRÚC CẶP NST KÉP (AB/ab)',
        rx + rw / 2,
        ry + 28
      );

      const bullets = [
        {
          col: '#38bdf8',
          title: lang === 'en' ? 'Chromatids (1) & (2) — Blue:' : 'Chromatid (1) & (2) — Màu Xanh:',
          desc: lang === 'en' ? 'Carry linked dominant alleles A and B' : 'Cùng mang cặp gene trội liên kết A và B',
        },
        {
          col: '#fb923c',
          title: lang === 'en' ? 'Chromatids (3) & (4) — Orange:' : 'Chromatid (3) & (4) — Màu Cam:',
          desc: lang === 'en' ? 'Carry linked recessive alleles a and b' : 'Cùng mang cặp gene lặn liên kết a và b',
        },
        {
          col: '#facc15',
          title: lang === 'en' ? 'Non-sister pair (2) & (3):' : 'Cặp khác nguồn (2) & (3) kề nhau:',
          desc:
            freq > 0
              ? lang === 'en'
                ? `Synapse closely → ready to swap B ↔ b (f = ${freq}%)`
                : `Áp sát nhau để chuẩn bị trao đổi chéo (f = ${freq}%)`
              : lang === 'en'
              ? 'f = 0%: Stay parallel with NO crossing-over'
              : 'f = 0%: Chỉ xếp song song, KHÔNG trao đổi chéo',
        },
      ];

      bullets.forEach((b, i) => {
        const by = ry + 54 + i * 62;
        ctx.fillStyle = '#1e293b';
        drawRoundedRect(ctx, rx + 18, by, rw - 36, 52, 10);
        ctx.fill();
        ctx.fillStyle = b.col;
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(b.title, rx + 30, by + 20);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 10.8px Nunito, Inter, sans-serif';
        ctx.fillText(b.desc, rx + 30, by + 39);
      });
      ctx.restore();

      rt.registerHitbox({
        id: 'l8_board_s1',
        infoKey: 'homolog',
        name: { vi: 'Bảng giải thích Cặp NST kép AB/ab', en: 'Bivalent Structure Board' },
        category: { vi: 'Giai đoạn 1: Tiếp hợp', en: 'Stage 1: Synapsis' },
        role: {
          vi: 'Cặp NST kép gồm 4 chromatid xếp song song; hai chromatid nằm sát giữa là (2) và (3) khác nguồn gốc.',
          en: 'Bivalent has 4 aligned chromatids; inner pair (2) and (3) are non-sister chromatids.',
        },
        x: rx,
        y: ry,
        w: rw,
        h: rh,
        r: 40,
        shape: 'rect',
      });
    } else if (stageIndex === 1) {
      // Stage 2 Blackboard: Live 3-step crossing-over tracker (NO jumping percentage bars!)
      const curPhase = subStep === 1 ? -1 : crossU < 0.36 ? 0 : crossU < 0.68 ? 1 : 2;
      ctx.save();
      ctx.fillStyle = '#facc15';
      ctx.font = '900 12.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        freq === 0
          ? lang === 'en'
            ? 'STAGE 2: WHY NO CROSSING-OVER (f = 0%)'
            : 'BẢNG 2: LIÊN KẾT HOÀN TOÀN (f = 0%)'
          : lang === 'en'
          ? 'STAGE 2: CHIASMA MECHANISM STEP-BY-STEP'
          : 'BẢNG 2: DIỄN BIẾN TRAO ĐỔI CHÉO TẠI CHIASMA',
        rx + rw / 2,
        ry + 28
      );

      const steps =
        freq === 0
          ? [
              {
                t: lang === 'en' ? '1. Tight Linkage between A & B' : '1. Gene A và B nằm quá sát nhau',
                d: lang === 'en' ? 'No break occurs between (2) and (3)' : 'Không có sự tiếp hợp đứt gãy giữa (2) và (3)',
              },
              {
                t: lang === 'en' ? '2. Chromatids stay unswapped' : '2. Các chromatid giữ nguyên vẹn',
                d: lang === 'en' ? 'Still (1) AB, (2) AB, (3) ab, (4) ab' : 'Vẫn nguyên: (1) AB, (2) AB, (3) ab, (4) ab',
              },
              {
                t: lang === 'en' ? '3. Result: Only 2 gamete types' : '3. Kết quả: Chỉ tạo 2 loại giao tử',
                d: lang === 'en' ? '50% AB  and  50% ab (0% recombinant)' : '50% AB và 50% ab (Hoán vị = 0%)',
              },
            ]
          : [
              {
                t: lang === 'en' ? 'Step 1: Cross-shape at Chiasma' : 'Bước 1: Bắt chéo chữ X tại Chiasma',
                d: lang === 'en' ? 'Lower arms of (2) AB & (3) ab overlap' : 'Vai dưới của (2) AB và (3) ab bắt chéo lên nhau',
              },
              {
                t: lang === 'en' ? 'Step 2: ✂ Cut & Swap B ↔ b' : 'Bước 2: ✂ Cắt đứt và đổi đoạn B ↔ b',
                d: lang === 'en' ? 'Blue B attaches to a; Orange b to A' : 'Đoạn B (xanh) nối sang a; đoạn b (cam) nối sang A',
              },
              {
                t: lang === 'en' ? 'Step 3: 2 New Recombinant Chromatids' : 'Bước 3: Tạo 2 chromatid hoán vị mới',
                d: lang === 'en' ? '(1) AB, (2) Ab [new], (3) aB [new], (4) ab' : '(1) AB, (2) Ab [mới], (3) aB [mới], (4) ab',
              },
            ];

      steps.forEach((st, idx) => {
        const sy = ry + 48 + idx * 52;
        const active = idx === curPhase;
        const done = curPhase > idx;
        ctx.fillStyle = active ? 'rgba(249, 115, 22, 0.22)' : done ? 'rgba(16, 185, 129, 0.14)' : '#1e293b';
        ctx.strokeStyle = active ? '#f97316' : done ? '#10b981' : '#334155';
        ctx.lineWidth = active ? 2 : 1.2;
        drawRoundedRect(ctx, rx + 16, sy, rw - 32, 44, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = active ? '#fdba74' : done ? '#6ee7b7' : '#f8fafc';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(st.t, rx + 26, sy + 16);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 10.2px Nunito, Inter, sans-serif';
        ctx.fillText(st.d, rx + 26, sy + 33);
      });

      // Bottom frequency interpretation box
      ctx.fillStyle = '#1e293b';
      drawRoundedRect(ctx, rx + 16, ry + 206, rw - 32, 44, 10);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 10.4px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        freq === 0
          ? lang === 'en'
            ? 'Linked genes co-segregate 100% of the time.'
            : 'Khi f = 0%: 100% tế bào giảm phân không có trao đổi chéo.'
          : lang === 'en'
          ? `At f = ${freq}%: ${freq * 2}% of cells undergo this swap; ${100 - freq * 2}% do not.`
          : `Với f = ${freq}%: Có ${freq * 2}% tế bào xảy ra bắt chéo này (${100 - freq * 2}% không bắt chéo).`,
        rx + rw / 2,
        ry + 228
      );
      ctx.restore();

      rt.registerHitbox({
        id: 'l8_board_s2',
        infoKey: 'chiasma',
        name: { vi: 'Bảng diễn biến Chiasma', en: 'Chiasma Mechanism Board' },
        category: { vi: 'Giai đoạn 2: Trao đổi chéo', en: 'Stage 2: Crossing-Over' },
        role: {
          vi:
            freq === 0
              ? 'Khi f = 0%, không có cắt nối chéo giữa (2) và (3) nên chỉ sinh giao tử liên kết.'
              : `Mỗi tế bào có bắt chéo tạo 1 AB : 1 Ab : 1 aB : 1 ab. Với f = ${freq}% tức có ${freq * 2}% tế bào xảy ra bắt chéo.`,
          en:
            freq === 0
              ? 'At f = 0%, no break/rejoin happens so only parental gametes form.'
              : `One crossover cell makes 1 AB : 1 Ab : 1 aB : 1 ab. Frequency f = ${freq}% corresponds to ${freq * 2}% crossover cells.`,
        },
        x: rx,
        y: ry,
        w: rw,
        h: rh,
        r: 40,
        shape: 'rect',
      });
    } else {
      // Stage 3 Blackboard: Clean, logical Ratio Calculation (bars start at 0 in Stage 3 and grow once cleanly!)
      const barProg = subStep === 2 ? easeInOutCubic(Math.min(1, stageProgress * 1.15)) : 0;

      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'en'
          ? `STAGE 3: GAMETE RATIOS (f = ${freq}%)`
          : `BẢNG 3: TÍNH TỈ LỆ 4 GIAO TỬ (f = ${freq}%)`,
        rx + rw / 2,
        ry + 24
      );
      ctx.fillStyle = '#94a3b8';
      ctx.font = '800 10px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en'
          ? `Linked = (100% - ${freq}%)/2 = ${linkPct}%   |   Recomb = ${freq}%/2 = ${recPct}%`
          : `Liên kết = (100% - ${freq}%)/2 = ${linkPct}%   |   Hoán vị = ${freq}%/2 = ${recPct}%`,
        rx + rw / 2,
        ry + 43
      );
      ctx.restore();

      const rows = [
        {
          g: 'AB',
          tag: lang === 'en' ? 'Linked' : 'Liên kết',
          formula: `(100% - ${freq}%)/2`,
          pct: linkPct,
          col: '#0284c7',
          key: 'homolog',
        },
        {
          g: 'ab',
          tag: lang === 'en' ? 'Linked' : 'Liên kết',
          formula: `(100% - ${freq}%)/2`,
          pct: linkPct,
          col: '#ea580c',
          key: 'homolog',
        },
        {
          g: 'Ab',
          tag: lang === 'en' ? 'Recomb' : 'Hoán vị',
          formula: `${freq}% / 2`,
          pct: recPct,
          col: freq > 0 ? '#10b981' : '#334155',
          key: 'recomb_gamete',
        },
        {
          g: 'aB',
          tag: lang === 'en' ? 'Recomb' : 'Hoán vị',
          formula: `${freq}% / 2`,
          pct: recPct,
          col: freq > 0 ? '#16a34a' : '#334155',
          key: 'recomb_gamete',
        },
      ];

      rows.forEach((r, idx) => {
        const yRow = ry + 58 + idx * 48;
        const shownPct = Math.round(r.pct * barProg);
        const barW = r.pct === 0 ? 0 : Math.max(6, (r.pct / 50) * 190 * barProg);

        ctx.save();
        ctx.fillStyle = '#1e293b';
        drawRoundedRect(ctx, rx + 16, yRow, rw - 32, 38, 10);
        ctx.fill();

        if (barW > 0) {
          ctx.fillStyle = r.col;
          drawRoundedRect(ctx, rx + 16, yRow, barW, 38, 10);
          ctx.fill();
        }

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`${r.g} (${r.tag})`, rx + 26, yRow + 15);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 9.5px Nunito, Inter, sans-serif';
        ctx.fillText(`= ${r.formula}`, rx + 26, yRow + 30);

        ctx.fillStyle = r.pct === 0 ? '#64748b' : '#fde047';
        ctx.font = '900 14px Nunito, Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(subStep === 1 ? `${r.pct}%` : `${shownPct}%`, rx + rw - 26, yRow + 24);
        ctx.restore();

        rt.registerHitbox({
          id: `l8_gam_${idx}`,
          infoKey: r.key,
          name: { vi: `Giao tử ${r.g} (${r.tag}): ${r.pct}%`, en: `Gamete ${r.g} (${r.tag}): ${r.pct}%` },
          category: { vi: 'Công thức tỉ lệ giao tử', en: 'Gamete Ratio Formula' },
          role: {
            vi:
              idx < 2
                ? `Giao tử liên kết ${r.g} = (100% - f) / 2 = (100% - ${freq}%) / 2 = ${linkPct}% (gồm các tế bào không hoán vị + nửa số tế bào có hoán vị).`
                : `Giao tử hoán vị ${r.g} = f / 2 = ${freq}% / 2 = ${recPct}% (chỉ được sinh ra từ các tế bào có trao đổi chéo tại Chiasma).`,
            en:
              idx < 2
                ? `Parental gamete ${r.g} = (100% - f)/2 = ${linkPct}%.`
                : `Recombinant gamete ${r.g} = f/2 = ${recPct}% (produced solely by crossing-over).`,
          },
          x: rx + 16,
          y: yRow,
          w: rw - 32,
          h: 38,
          r: 30,
          shape: 'rect',
        });
      });
    }

    // Bottom summary banner
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 26, 340, width - 52, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.6px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      lang === 'en'
        ? `AB/ab (f = ${freq}%): Linked AB = ab = (1-f)/2 = ${linkPct}%  |  Recombinant Ab = aB = f/2 = ${recPct}%`
        : `AB/ab (f = ${freq}%): Giao tử liên kết AB = ab = (1-f)/2 = ${linkPct}%  |  Hoán vị Ab = aB = f/2 = ${recPct}%`,
      width / 2,
      354
    );
    ctx.restore();
  },
};

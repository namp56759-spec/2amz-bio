import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
} from './engine';
import { BrownianMolecule, SimLessonModule, SimRuntimeContext } from './types';

type MendelVariant = 'Aa_Aa' | 'Aa_aa' | 'AaBb_AaBb';

function drawPeaSeed(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  isYellow: boolean,
  isWrinkled: boolean,
  r = 15,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;

  ctx.fillStyle = isYellow ? '#facc15' : '#22c55e';
  ctx.strokeStyle = isYellow ? '#ca8a04' : '#15803d';
  ctx.lineWidth = 2;

  ctx.beginPath();
  if (isWrinkled) {
    const lobes = 10;
    for (let i = 0; i <= lobes; i++) {
      const a = (i / lobes) * Math.PI * 2;
      const rad = r * (i % 2 === 0 ? 1.0 : 0.84);
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  } else {
    ctx.arc(0, 0, r, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.arc(-r * 0.3, -r * 0.3, r * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGameteChip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  allele: string,
  prefix: string,
  active: boolean,
  scale = 1
): void {
  const isDom = allele.includes('A');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  if (active) {
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 12;
  }
  ctx.fillStyle = isDom ? '#facc15' : '#4ade80';
  ctx.strokeStyle = active ? '#f97316' : '#ffffff';
  ctx.lineWidth = active ? 3 : 2;
  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 13px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(prefix ? `${prefix}${allele}` : allele, 0, 1);
  ctx.restore();
}

export const SIM_LESSON_6: SimLessonModule = {
  namespace: 'SIM_LESSON_6',
  simType: 'mendel_laws',
  title: {
    vi: '🌱 Bài 6: Quy luật Mendel (60fps)',
    en: '🌱 Lesson 6: Mendelian Inheritance (60fps)',
  },
  variantLabel: { vi: 'Chọn phép lai:', en: 'Cross Type:' },
  variants: [
    { id: 'Aa_Aa', label: { vi: 'Phân li (Aa × Aa)', en: 'Monohybrid (Aa × Aa)' }, color: '#1cb0f6' },
    { id: 'Aa_aa', label: { vi: 'Lai phân tích (Aa × aa)', en: 'Testcross (Aa × aa)' }, color: '#58cc02' },
    { id: 'AaBb_AaBb', label: { vi: 'Phân li độc lập (AaBb × AaBb)', en: 'Dihybrid (AaBb × AaBb)' }, color: '#f59e0b' },
  ],
  stages: [
    {
      id: 'l6_s1',
      title: {
        vi: 'Giai đoạn 1: Từ Kiểu gene Bố Mẹ (P) → Tách thành Giao tử',
        en: 'Stage 1: Parental Genotypes (P) → Meiotic Gametes',
      },
      prepPrompt: {
        vi: 'Chọn phép lai phía trên rồi kéo Cặp NST P vào vùng Giảm phân để xem bố và mẹ tạo ra những giao tử nào.',
        en: 'Select a cross above and drag Parent Chromosomes to see which gametes each parent produces.',
      },
      animPrompt: {
        vi: 'Mỗi cơ thể P tách cặp allele của mình (VD: Aa tách thành 1/2 A và 1/2 a) để chuẩn bị cho bước thụ tinh.',
        en: 'Each parent splits its allele pair (e.g., Aa splits into 1/2 A and 1/2 a) prior to fertilization.',
      },
      summaryTitle: {
        vi: 'Đã hiểu nguồn gốc các Giao tử của Bố & Mẹ!',
        en: 'Parental Gametes Segregated!',
      },
      summaryDesc: {
        vi: 'Tiếp theo, ta sẽ đặt giao tử Mẹ lên hàng ngang và giao tử Bố lên hàng dọc để ghép Khung Punnett từng ô một.',
        en: 'Next, we place maternal gametes across the top and paternal gametes down the side to build the Punnett square cell-by-cell.',
      },
      durationSec: 3.6,
      trayItems: [
        {
          id: 'p_alleles',
          icon: '🧬',
          name: { vi: 'Cặp NST mang allele P', en: 'Parental Allele Pairs' },
          roleBadge: { vi: 'Tách giao tử', en: 'Gamete Split' },
          desc: {
            vi: 'Phân li cặp allele trong giảm phân để xác định các loại giao tử ở bố và mẹ.',
            en: 'Segregates allele pairs in meiosis to identify paternal & maternal gametes.',
          },
          color: '#1cb0f6',
        },
      ],
      dropZones: [
        {
          id: 'mendel_gamete_zone',
          x: 205,
          y: 122,
          w: 350,
          h: 88,
          label: { vi: 'Thả Cặp NST P để Tách giao tử', en: 'Drop Parent Alleles to Split' },
          accentColor: '#1cb0f6',
        },
      ],
    },
    {
      id: 'l6_s2',
      title: {
        vi: 'Giai đoạn 2: Cách ghép Giao tử Bố (♂) × Giao tử Mẹ (♀) vào từng ô Punnett',
        en: 'Stage 2: Step-by-Step Punnett Cell Assembly (♂ × ♀)',
      },
      prepPrompt: {
        vi: 'Kéo Thụ tinh vào Khung Punnett để xem từng giao tử hàng dọc (♂) ghép với giao tử hàng ngang (♀) tạo thành từng ô.',
        en: 'Drag Fertilization onto the Punnett grid to watch each row (♂) fuse with each column (♀) cell-by-cell.',
      },
      animPrompt: {
        vi: 'Theo dõi bảng hướng dẫn bên phải: mỗi cặp giao tử ♂ và ♀ bay vào gặp nhau tại giao điểm để tạo ra kiểu gene hợp tử F₁!',
        en: 'Watch the step guide on the right: each ♂ and ♀ gamete flies to their intersection cell to form an F₁ zygote!',
      },
      summaryTitle: {
        vi: 'Đã ghép xong toàn bộ Khung Punnett F₁!',
        en: 'All F₁ Punnett Cells Assembled!',
      },
      summaryDesc: {
        vi: 'Mỗi ô trong khung tương ứng với 1 tổ hợp thụ tinh có xác suất bằng nhau. Tiếp theo ta sẽ gom đếm tỉ lệ %!',
        en: 'Each cell represents one equal-probability fertilization outcome. Next, we tally them into ratios!',
      },
      durationSec: 5.2,
      trayItems: [
        {
          id: 'punnett_fuse',
          icon: '🌾',
          name: { vi: 'Ghép Giao tử ♂ × ♀ vào Punnett', en: 'Fuse ♂ × ♀ into Punnett Cells' },
          roleBadge: { vi: 'Thụ tinh từng ô', en: 'Cell-by-Cell Fusion' },
          desc: {
            vi: 'Chiếu giao điểm Hàng (♂) × Cột (♀) để giải thích chi tiết từng ô hợp tử F₁.',
            en: 'Highlights Row (♂) × Column (♀) intersections to explain every zygote cell clearly.',
          },
          color: '#eab308',
        },
      ],
      dropZones: [
        {
          id: 'mendel_punnett_zone',
          x: 110,
          y: 92,
          w: 280,
          h: 210,
          label: { vi: 'Thả Giao tử vào Khung Punnett', en: 'Drop Gametes into Punnett Grid' },
          accentColor: '#eab308',
        },
      ],
    },
    {
      id: 'l6_s3',
      title: {
        vi: 'Giai đoạn 3: Gom nhóm từ Khung Punnett → Tỉ lệ % Kiểu gene & Kiểu hình',
        en: 'Stage 3: Tallying Punnett Cells → Genotype & Phenotype Ratios',
      },
      prepPrompt: {
        vi: 'Kéo Bộ đếm thống kê sang bảng bên phải để gom các ô cùng màu từ Khung Punnett thành tỉ lệ %.',
        en: 'Drag the Counter onto the right panel to group matching Punnett cells into percentages.',
      },
      animPrompt: {
        vi: 'Các ô hạt giống màu từ Khung Punnett được gom lại và quy đổi trực tiếp sang phân số và phần trăm (%)!',
        en: 'Matching seeds from the Punnett cells are grouped together and converted into exact fractions and percentages!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Quy luật Mendel!',
        en: 'Mendelian Inheritance Simulation Complete!',
      },
      summaryDesc: {
        vi: 'Giờ bạn đã nắm rõ từ lúc tách giao tử, ghép từng ô Punnett đến cách đếm ra tỉ lệ 3:1, 1:1 hay 9:3:3:1.',
        en: 'You now saw the full pipeline: gamete formation, cell-by-cell Punnett fusion, and final ratio counting.',
      },
      durationSec: 4.0,
      trayItems: [
        {
          id: 'ratio_tally',
          icon: '📊',
          name: { vi: 'Gom đếm từ Punnett → Tỉ lệ %', en: 'Count Punnett → % Ratios' },
          roleBadge: { vi: 'Tổng hợp kết quả', en: 'Tally Results' },
          desc: {
            vi: 'Đếm số ô từng loại kiểu hình trong Khung Punnett để rút ra tỉ lệ đời con F₁.',
            en: 'Counts matching cells in the Punnett grid to derive F₁ offspring ratios.',
          },
          color: '#22c55e',
        },
      ],
      dropZones: [
        {
          id: 'mendel_ratio_zone',
          x: 410,
          y: 78,
          w: 315,
          h: 230,
          label: { vi: 'Thả Bộ đếm tỉ lệ % tại đây', en: 'Drop % Counter here' },
          accentColor: '#22c55e',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'A', col: '#eab308', fg: '#0f172a', key: 'allele_dom' },
      { lbl: 'a', col: '#22c55e', fg: '#ffffff', key: 'allele_rec' },
      { lbl: 'B', col: '#f59e0b', fg: '#ffffff', key: 'allele_dom' },
      { lbl: 'b', col: '#38bdf8', fg: '#0f172a', key: 'allele_rec' },
      { lbl: 'F1', col: '#8b5cf6', fg: '#ffffff', key: 'punnett' },
    ];
    return items.map((it, i) => ({
      id: `l6_brown_${i}`,
      x: 75 + i * 150,
      y: i % 2 === 0 ? 22 : h - 22,
      vx: (i % 2 === 0 ? 1 : -1) * 14,
      vy: (i % 2 === 0 ? 1 : -1) * 7,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: 13,
      phase: i * 1.1,
      infoKey: it.key,
      inspectName: {
        vi:
          it.key === 'allele_dom'
            ? `Allele trội (${it.lbl})`
            : it.key === 'allele_rec'
            ? `Allele lặn (${it.lbl})`
            : 'Khung Punnett F₁',
        en:
          it.key === 'allele_dom'
            ? `Dominant Allele (${it.lbl})`
            : it.key === 'allele_rec'
            ? `Recessive Allele (${it.lbl})`
            : 'F₁ Punnett Square',
      },
      inspectCategory: { vi: 'Di truyền Mendel', en: 'Mendelian Genetics' },
      inspectRole: {
        vi:
          it.key === 'allele_dom'
            ? 'Biểu hiện kiểu hình trội ngay cả khi đứng cùng allele lặn (Aa).'
            : it.key === 'allele_rec'
            ? 'Chỉ biểu hiện ra kiểu hình lặn khi đồng hợp lặn (aa).'
            : 'Bảng kết hợp hàng (giao tử bố) × cột (giao tử mẹ) để tính tổ hợp hợp tử F₁.',
        en:
          it.key === 'allele_dom'
            ? 'Expresses dominant phenotype even in heterozygous (Aa) state.'
            : it.key === 'allele_rec'
            ? 'Expressed only when homozygous recessive (aa).'
            : 'Grid crossing row (paternal) × column (maternal) gametes to find F₁ zygotes.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const vKey = (rt.variantId in { Aa_Aa: 1, Aa_aa: 1, AaBb_AaBb: 1 }
      ? rt.variantId
      : 'Aa_Aa') as MendelVariant;

    if (vKey === 'AaBb_AaBb') {
      renderDihybridClear(ctx, rt);
    } else {
      renderMonohybridClear(ctx, rt, vKey === 'Aa_aa');
    }

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 24, 340, rt.width - 48, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.8px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const msg =
      vKey === 'AaBb_AaBb'
        ? rt.lang === 'en'
          ? 'AaBb × AaBb: 4 gamete types (AB, Ab, aB, ab) → 16 Punnett cells → 9 Yellow Round : 3 Yellow Wrinkled : 3 Green Round : 1 Green Wrinkled'
          : 'AaBb × AaBb: 4 loại giao tử → 16 ô Punnett → Gom được 9 Vàng trơn : 3 Vàng nhăn : 3 Xanh trơn : 1 Xanh nhăn'
        : vKey === 'Aa_aa'
        ? rt.lang === 'en'
          ? 'Testcross Aa × aa: ♂ gives 1/2 A, 1/2 a; ♀ gives 100% a → Punnett cells: 1 Aa (50% Yellow) : 1 aa (50% Green)'
          : 'Lai phân tích Aa × aa: ♂ tạo (1/2 A, 1/2 a) × ♀ tạo (100% a) → 1 Aa (50% Vàng) : 1 aa (50% Xanh)'
        : rt.lang === 'en'
        ? 'Segregation Aa × Aa: ♂(1/2 A, 1/2 a) × ♀(1/2 A, 1/2 a) → 4 cells: 1 AA : 2 Aa : 1 aa → 3 Yellow (75%) : 1 Green (25%)'
        : 'Quy luật Phân li Aa × Aa: ♂(1/2 A, 1/2 a) × ♀(1/2 A, 1/2 a) → 4 ô: 1 AA : 2 Aa : 1 aa → 3 Vàng (75%) : 1 Xanh (25%)';
    ctx.fillText(msg, rt.width / 2, 354);
    ctx.restore();
  },
};

// ==================== MONOHYBRID (Aa x Aa OR Aa x aa) ====================
function renderMonohybridClear(
  ctx: CanvasRenderingContext2D,
  rt: SimRuntimeContext,
  isTest: boolean
): void {
  const { stageIndex, subStep, stageProgress, lang } = rt;
  const p1Rows = ['A', 'a']; // ♂ Father rows
  const p2Cols = isTest ? ['a'] : ['A', 'a']; // ♀ Mother cols (1 col for testcross aa = 100% a!)

  // ---------------- STAGE 1: CLEAR P -> GAMETES SPLIT ----------------
  if (stageIndex === 0) {
    const sep = subStep === 1 ? 0 : easeInOutCubic(stageProgress);
    if (subStep === 2 && stageProgress > 0.65) {
      rt.emitMilestone('mendel_s1', () => {
        rt.sfx.pair();
        rt.spawnParticles(200, 215, '#facc15', 16, 130);
        rt.spawnParticles(560, 215, '#22c55e', 16, 130);
      });
    }

    const drawParentCard = (
      cx: number,
      title: string,
      isYellow: boolean,
      alleles: string[],
      ratioText: string,
      sideId: string
    ) => {
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.strokeStyle = isYellow ? '#eab308' : '#22c55e';
      ctx.lineWidth = 2.4;
      drawRoundedRect(ctx, cx - 140, 48, 280, 74, 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 12.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(title, cx, 72);
      ctx.restore();
      drawPeaSeed(ctx, cx - 102, 85, isYellow, false, 15, 1);

      rt.registerHitbox({
        id: `l6_parent_${sideId}`,
        infoKey: isYellow ? 'allele_dom' : 'allele_rec',
        name: { vi: title, en: title },
        category: { vi: 'Thế hệ bố mẹ (P)', en: 'Parental Generation (P)' },
        role: {
          vi:
            alleles.length === 1
              ? `Cơ thể đồng hợp lặn aa chỉ tạo 1 loại giao tử duy nhất là 100% ${alleles[0]}.`
              : 'Cơ thể dị hợp Aa phân li đồng đều trong giảm phân tạo 1/2 giao tử A và 1/2 giao tử a.',
          en:
            alleles.length === 1
              ? `Homozygous recessive aa produces only 1 gamete type: 100% ${alleles[0]}.`
              : 'Heterozygous Aa segregates equally in meiosis to yield 1/2 A and 1/2 a gametes.',
        },
        x: cx - 140,
        y: 48,
        w: 280,
        h: 74,
        r: 30,
        shape: 'rect',
      });

      // Allele letters splitting downward along dashed paths
      alleles.forEach((al, idx) => {
        const offsetX = alleles.length === 1 ? 0 : idx === 0 ? -68 : 68;
        const targetX = cx + offsetX * sep;
        const targetY = 98 + sep * 124;

        if (sep > 0.1) {
          ctx.save();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(cx, 122);
          ctx.lineTo(targetX, targetY - 22);
          ctx.stroke();
          ctx.restore();
        }
        drawGameteChip(ctx, targetX, targetY, al, '', false, 1.05);

        rt.registerHitbox({
          id: `l6_s1_gam_${sideId}_${idx}`,
          infoKey: al === 'A' ? 'allele_dom' : 'allele_rec',
          name: {
            vi: `Giao tử ${sideId === 'dad' ? '♂' : '♀'} mang allele ${al}`,
            en: `${sideId === 'dad' ? '♂ Paternal' : '♀ Maternal'} Gamete (${al})`,
          },
          category: { vi: 'Giao tử đơn bội (n)', en: 'Haploid Gamete (n)' },
          role: {
            vi:
              alleles.length === 1
                ? `Chiếm tỉ lệ 100% vì cơ thể đồng hợp aa chỉ mang allele lặn ${al}.`
                : `Chiếm tỉ lệ 1/2 (50%) do cặp allele Aa phân li độc lập về 2 cực trong giảm phân.`,
            en:
              alleles.length === 1
                ? `Makes up 100% of gametes since aa only carries recessive allele ${al}.`
                : `Makes up 1/2 (50%) of gametes when Aa segregates equally during meiosis.`,
          },
          x: targetX,
          y: targetY,
          r: 23,
          shape: 'circle',
        });
      });

      if (sep > 0.7) {
        ctx.save();
        ctx.fillStyle = '#334155';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ratioText, cx, 268);
        ctx.restore();
      }
    };

    drawParentCard(
      195,
      lang === 'en' ? '♂ Father: Aa (Yellow Seed)' : '♂ Bố: Aa (Hạt Vàng)',
      true,
      ['A', 'a'],
      lang === 'en' ? 'Produces: 1/2 A (50%)  &  1/2 a (50%)' : 'Giảm phân tạo: 1/2 A (50%)  &  1/2 a (50%)',
      'dad'
    );
    drawParentCard(
      565,
      isTest
        ? lang === 'en'
          ? '♀ Mother: aa (Green Seed)'
          : '♀ Mẹ: aa (Hạt Xanh)'
        : lang === 'en'
        ? '♀ Mother: Aa (Yellow Seed)'
        : '♀ Mẹ: Aa (Hạt Vàng)',
      !isTest,
      isTest ? ['a'] : ['A', 'a'],
      isTest
        ? lang === 'en'
          ? 'Produces: 100% a (only 1 gamete type)'
          : 'Giảm phân tạo: 100% a (1 loại giao tử)'
        : lang === 'en'
        ? 'Produces: 1/2 A (50%)  &  1/2 a (50%)'
        : 'Giảm phân tạo: 1/2 A (50%)  &  1/2 a (50%)',
      'mom'
    );
    return;
  }

  // ---------------- STAGE 2 & 3: STEP-BY-STEP PUNNETT GRID (LEFT) + GUIDE / TALLY (RIGHT) ----------------
  const gridLeft = 128;
  const gridTop = 98;
  const cellW = isTest ? 205 : 114;
  const cellH = 92;
  const totalCells = p1Rows.length * p2Cols.length;

  // Axis Labels
  ctx.save();
  ctx.fillStyle = '#be185d';
  ctx.font = '900 11.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'en' ? '♀ Maternal Gametes (Columns)' : '♀ Giao tử Mẹ (Cột)',
    gridLeft + (p2Cols.length * cellW) / 2,
    44
  );

  ctx.fillStyle = '#1d4ed8';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'en' ? '♂ Father' : '♂ Bố', 52, gridTop - 16);
  ctx.fillText(lang === 'en' ? '(Rows)' : '(Hàng)', 52, gridTop - 2);
  ctx.restore();

  // Determine which cell is currently assembling in Stage 2 subStep 2
  const exactStep = stageIndex === 1 && subStep === 2 ? stageProgress * totalCells : totalCells;
  const activeCellIdx =
    stageIndex === 1 && subStep === 2 ? Math.min(totalCells - 1, Math.floor(exactStep)) : -1;
  const activeLocalU = stageIndex === 1 && subStep === 2 ? exactStep - Math.floor(exactStep) : 1;
  const activeRow = activeCellIdx >= 0 ? Math.floor(activeCellIdx / p2Cols.length) : -1;
  const activeCol = activeCellIdx >= 0 ? activeCellIdx % p2Cols.length : -1;

  // Draw column headers (♀ Mother gametes)
  p2Cols.forEach((al, c) => {
    const hx = gridLeft + c * cellW + cellW / 2;
    const hy = gridTop - 26;
    drawGameteChip(ctx, hx, hy, al, '♀', activeCol === c, 0.92);
    rt.registerHitbox({
      id: `l6_col_hdr_${c}`,
      infoKey: al === 'A' ? 'allele_dom' : 'allele_rec',
      name: { vi: `Giao tử Mẹ: ♀${al} (Cột ${c + 1})`, en: `Maternal Gamete: ♀${al} (Col ${c + 1})` },
      category: { vi: 'Đầu cột Punnett (♀)', en: 'Punnett Column Header (♀)' },
      role: {
        vi: `Cung cấp allele ${al} cho tất cả các ô nằm thẳng xuống ở Cột ${c + 1} (tỉ lệ ${p2Cols.length === 1 ? '100%' : '1/2'}).`,
        en: `Contributes allele ${al} down to every cell in Column ${c + 1} (${p2Cols.length === 1 ? '100%' : '1/2'} frequency).`,
      },
      x: hx,
      y: hy,
      r: 22,
      shape: 'circle',
    });
  });

  // Draw row headers (♂ Father gametes)
  p1Rows.forEach((al, r) => {
    const hx = gridLeft - 36;
    const hy = gridTop + r * cellH + cellH / 2;
    drawGameteChip(ctx, hx, hy, al, '♂', activeRow === r, 0.92);
    rt.registerHitbox({
      id: `l6_row_hdr_${r}`,
      infoKey: al === 'A' ? 'allele_dom' : 'allele_rec',
      name: { vi: `Giao tử Bố: ♂${al} (Hàng ${r + 1})`, en: `Paternal Gamete: ♂${al} (Row ${r + 1})` },
      category: { vi: 'Đầu hàng Punnett (♂)', en: 'Punnett Row Header (♂)' },
      role: {
        vi: `Cung cấp allele ${al} cho tất cả các ô nằm ngang ở Hàng ${r + 1} (tỉ lệ 1/2 = 50%).`,
        en: `Contributes allele ${al} across every cell in Row ${r + 1} (1/2 = 50% frequency).`,
      },
      x: hx,
      y: hy,
      r: 22,
      shape: 'circle',
    });
  });

  // Draw Punnett cells
  for (let r = 0; r < p1Rows.length; r++) {
    for (let c = 0; c < p2Cols.length; c++) {
      const idx = r * p2Cols.length + c;
      const cx = gridLeft + c * cellW;
      const cy = gridTop + r * cellH;
      const centerX = cx + cellW / 2;
      const centerY = cy + cellH / 2;
      const alFather = p1Rows[r];
      const alMother = p2Cols[c];
      const kg = [alFather, alMother].sort().join('');
      const isDom = kg.includes('A');

      const isDone =
        stageIndex === 2 ||
        (stageIndex === 1 && subStep === 2 && (idx < activeCellIdx || (idx === activeCellIdx && activeLocalU > 0.65)));
      const isActive = stageIndex === 1 && subStep === 2 && idx === activeCellIdx;

      // Cell box
      ctx.save();
      ctx.fillStyle = isDone
        ? isDom
          ? 'rgba(254, 240, 138, 0.94)'
          : 'rgba(187, 247, 208, 0.94)'
        : isActive
        ? 'rgba(255, 247, 237, 0.96)'
        : 'rgba(241, 245, 249, 0.85)';
      ctx.strokeStyle = isActive ? '#f97316' : isDone ? (isDom ? '#eab308' : '#22c55e') : '#cbd5e1';
      ctx.lineWidth = isActive ? 3 : 2;
      drawRoundedRect(ctx, cx + 4, cy + 4, cellW - 8, cellH - 8, 12);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      if (!isDone && !isActive) {
        // Placeholder waiting indicator showing intersection equation
        ctx.save();
        ctx.fillStyle = '#94a3b8';
        ctx.font = '800 12px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`♂${alFather} + ♀${alMother} = ?`, centerX, centerY + 4);
        ctx.restore();
      } else if (isActive && activeLocalU <= 0.65) {
        // Animate the two gametes flying from Row header (♂) and Col header (♀) into the cell center!
        const flyU = easeInOutCubic(activeLocalU / 0.65);
        const startMaleX = gridLeft - 36;
        const startMaleY = centerY;
        const startFemX = centerX;
        const startFemY = gridTop - 26;

        // Crosshair intersection lines
        ctx.save();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.45)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(startMaleX + 20, startMaleY);
        ctx.lineTo(centerX, centerY);
        ctx.moveTo(startFemX, startFemY + 20);
        ctx.lineTo(centerX, centerY);
        ctx.stroke();
        ctx.restore();

        const mx = startMaleX + (centerX - 18 - startMaleX) * flyU;
        const fx = startFemX + (centerX + 18 - startFemX) * flyU;
        const fy = startFemY + (centerY - startFemY) * flyU;
        drawGameteChip(ctx, mx, centerY, alFather, '', true, 0.72);
        drawGameteChip(ctx, fx, fy, alMother, '', true, 0.72);
      } else {
        // Populated cell!
        if (stageIndex === 1 && subStep === 2 && isActive) {
          rt.emitMilestone(`punnett_cell_pop_${idx}`, () => {
            rt.sfx.pair();
            rt.spawnParticles(centerX, centerY, isDom ? '#facc15' : '#22c55e', 14, 110);
          });
        }
        const pop = isActive ? easeOutBack(Math.min(1, (activeLocalU - 0.65) / 0.3)) : 1;

        drawPeaSeed(ctx, centerX - 24, centerY + 4, isDom, false, 13.5, pop);
        ctx.save();
        ctx.fillStyle = '#475569';
        ctx.font = '800 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`♂${alFather} + ♀${alMother}`, centerX + 2, cy + 20);

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 17px Nunito, Inter, sans-serif';
        ctx.fillText(kg, centerX + 18, centerY + 4);

        ctx.font = '800 10px Nunito, Inter, sans-serif';
        ctx.fillStyle = isDom ? '#a16207' : '#15803d';
        ctx.fillText(
          isDom ? (lang === 'en' ? 'Yellow' : 'Vàng') : lang === 'en' ? 'Green' : 'Xanh',
          centerX + 18,
          centerY + 22
        );
        ctx.restore();
      }

      // Always register hitbox for every Punnett cell (waiting, animating, or finished) so pausing lets user click any cell!
      rt.registerHitbox({
        id: `l6_cell_${idx}`,
        infoKey: 'punnett',
        name: {
          vi: `Ô ${idx + 1} (Hàng ${r + 1}, Cột ${c + 1}): ♂${alFather} + ♀${alMother} → ${kg}`,
          en: `Cell ${idx + 1} (Row ${r + 1}, Col ${c + 1}): ♂${alFather} + ♀${alMother} → ${kg}`,
        },
        category: { vi: 'Ô tổ hợp Punnett', en: 'Punnett Combination' },
        role: {
          vi: `Lấy giao tử hàng ♂${alFather} kết hợp giao tử cột ♀${alMother} → tạo hợp tử ${kg} (tỉ lệ 1/${totalCells} = ${Math.round(100 / totalCells)}%, kiểu hình ${
            isDom ? 'Hạt Vàng' : 'Hạt Xanh'
          }).`,
          en: `Fuses row gamete ♂${alFather} with column gamete ♀${alMother} → zygote ${kg} (1/${totalCells} = ${Math.round(100 / totalCells)}%, ${
            isDom ? 'Yellow' : 'Green'
          } Seed).`,
        },
        x: cx + 4,
        y: cy + 4,
        w: cellW - 8,
        h: cellH - 8,
        r: 40,
        shape: 'rect',
      });
    }
  }

  // ---------------- RIGHT PANEL: STAGE 2 = LIVE CELL EXPLANATION; STAGE 3 = % RATIO TALLY ----------------
  const panelX = 392;
  const panelY = 58;
  const panelW = 342;
  const panelH = 246;

  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, panelX, panelY, panelW, panelH, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (stageIndex === 1) {
    // Stage 2 Right Panel: Clear Beginner-Friendly Step Explanation (NO overwhelming % chart yet!)
    ctx.save();
    ctx.fillStyle = '#38bdf8';
    ctx.font = '900 12.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en' ? 'HOW TO READ PUNNETT CELLS' : 'CÁCH GHÉP TỪNG Ô PUNNETT',
      panelX + panelW / 2,
      panelY + 28
    );

    if (subStep === 1) {
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 12px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? '1. Columns top = Maternal gametes (♀)' : '1. Hàng trên = Giao tử của Mẹ (♀)',
        panelX + panelW / 2,
        panelY + 76
      );
      ctx.fillText(
        lang === 'en' ? '2. Rows left = Paternal gametes (♂)' : '2. Cột trái = Giao tử của Bố (♂)',
        panelX + panelW / 2,
        panelY + 108
      );
      ctx.fillStyle = '#fde047';
      ctx.font = '800 12px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? '3. Intersection = Offspring genotype!' : '3. Giao nhau tại ô = Hợp tử F₁!',
        panelX + panelW / 2,
        panelY + 144
      );
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 11px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? 'Drop or click Execute to watch each cell form!' : 'Thả vào khung hoặc bấm Thực hiện để xem!',
        panelX + panelW / 2,
        panelY + 190
      );
    } else if (activeCellIdx >= 0) {
      const r = activeRow;
      const c = activeCol;
      const alF = p1Rows[r];
      const alM = p2Cols[c];
      const kg = [alF, alM].sort().join('');
      const isDom = kg.includes('A');

      ctx.fillStyle = '#fb923c';
      ctx.font = '900 13px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en'
          ? `Assembling Cell ${activeCellIdx + 1} / ${totalCells}`
          : `Đang ghép Ô ${activeCellIdx + 1} / ${totalCells}`,
        panelX + panelW / 2,
        panelY + 66
      );

      // Equation card inside panel
      ctx.fillStyle = '#1e293b';
      drawRoundedRect(ctx, panelX + 24, panelY + 84, panelW - 48, 72, 12);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 18px Nunito, Inter, sans-serif';
      ctx.fillText(`♂${alF}  +  ♀${alM}  →  ${kg}`, panelX + panelW / 2, panelY + 116);
      ctx.fillStyle = isDom ? '#facc15' : '#4ade80';
      ctx.font = '800 12px Nunito, Inter, sans-serif';
      ctx.fillText(
        isDom
          ? lang === 'en'
            ? 'Yellow Seed (Dominant A masks a)'
            : 'Kiểu hình: Hạt Vàng (Allele trội A át a)'
          : lang === 'en'
          ? 'Green Seed (Homozygous recessive aa)'
          : 'Kiểu hình: Hạt Xanh (Đồng hợp lặn aa)',
        panelX + panelW / 2,
        panelY + 142
      );

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 11px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en'
          ? `Each cell has equal probability: 1/${totalCells} (${Math.round(100 / totalCells)}%)`
          : `Mỗi ô chiếm xác suất ngang nhau: 1/${totalCells} (${Math.round(100 / totalCells)}%)`,
        panelX + panelW / 2,
        panelY + 196
      );
    }
    ctx.restore();

    rt.registerHitbox({
      id: 'l6_guide_panel',
      infoKey: 'punnett',
      name: { vi: 'Bảng hướng dẫn ghép ô Punnett', en: 'Punnett Step-by-Step Guide' },
      category: { vi: 'Nguyên tắc Khung Punnett', en: 'Punnett Rules' },
      role: {
        vi: `Mỗi ô là giao điểm giữa 1 giao tử bố (♂ hàng dọc) và 1 giao tử mẹ (♀ hàng ngang), có xác suất xuất hiện bằng nhau = 1/${totalCells}.`,
        en: `Each cell intersects 1 paternal row gamete (♂) and 1 maternal column gamete (♀) with equal probability = 1/${totalCells}.`,
      },
      x: panelX,
      y: panelY,
      w: panelW,
      h: panelH,
      r: 40,
      shape: 'rect',
    });
    return;
  }

  // Stage 3 Right Panel: Animated Tally & Percentage Breakdown
  const barProg = subStep === 2 ? easeInOutCubic(Math.min(1, stageProgress * 1.2)) : 0.15;
  if (subStep === 2 && stageProgress > 0.72) {
    rt.emitMilestone('mendel_ratio_done', () => {
      rt.sfx.weld();
      rt.spawnParticles(panelX + panelW / 2, panelY + 125, '#facc15', 20, 150);
    });
  }

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 12.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'en' ? 'COUNT FROM PUNNETT → % RATIO' : 'GOM ĐẾM TỪ BẢNG PUNNETT → TỈ LỆ %',
    panelX + panelW / 2,
    panelY + 28
  );

  const totalSample =
    rt.mode === 'formula' && typeof rt.params?.sampleN === 'number' ? rt.params.sampleN : 1600;
  const sampleScale = rt.mode === 'formula' ? Math.max(0.18, Math.min(1, totalSample / 3200)) : 1;
  const yellowCount = isTest ? 1 : 3;
  const greenCount = 1;
  const yellowPct = isTest ? 50 : 75;
  const greenPct = isTest ? 50 : 25;
  const yellowPlants = Math.round((totalSample * yellowPct) / 100);
  const greenPlants = totalSample - yellowPlants;
  const maxBarW = 240;

  // Yellow group
  ctx.fillStyle = '#facc15';
  drawRoundedRect(ctx, panelX + 26, panelY + 58, (yellowPct / 100) * maxBarW * barProg * sampleScale, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.font = '900 11.2px Nunito, Inter, sans-serif';
  ctx.textAlign = 'left';
  const yPlantSuffix =
    rt.mode === 'formula'
      ? ` = ${yellowPlants.toLocaleString()} ${lang === 'en' ? 'pl.' : 'cây'}`
      : '';
  ctx.fillText(
    `${yellowCount}/${totalCells} = ${yellowPct}% ${lang === 'en' ? 'Yellow' : 'Vàng'} (${isTest ? '1 Aa' : '1 AA+2 Aa'})${yPlantSuffix}`,
    panelX + 26,
    panelY + 100
  );

  // Green group
  ctx.fillStyle = '#22c55e';
  drawRoundedRect(ctx, panelX + 26, panelY + 124, (greenPct / 100) * maxBarW * barProg * sampleScale, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#86efac';
  const gPlantSuffix =
    rt.mode === 'formula'
      ? ` = ${greenPlants.toLocaleString()} ${lang === 'en' ? 'pl.' : 'cây'}`
      : '';
  ctx.fillText(
    `${greenCount}/${totalCells} = ${greenPct}% ${lang === 'en' ? 'Green' : 'Xanh'} (1 aa)${gPlantSuffix}`,
    panelX + 26,
    panelY + 166
  );

  // Live proportional pea-seed cluster in Formula mode so dragging sampleN multiplies visible seeds!
  if (rt.mode === 'formula') {
    const dotTotal = Math.max(4, Math.min(48, Math.round((totalSample / 3200) * 48)));
    const dotYellow = Math.round((dotTotal * yellowPct) / 100);
    const cols = 16;
    for (let d = 0; d < dotTotal; d++) {
      const col = d % cols;
      const row = Math.floor(d / cols);
      const dx = panelX + 32 + col * 14.5;
      const dy = panelY + 178 + row * 9.5;
      ctx.fillStyle = d < dotYellow ? '#facc15' : '#22c55e';
      ctx.beginPath();
      ctx.arc(dx, dy, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#38bdf8';
  ctx.font = '900 13px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    isTest
      ? lang === 'en'
        ? 'Final Ratio: 1 Yellow : 1 Green (1 : 1)'
        : 'Kết luận: Tỉ lệ 1 Vàng : 1 Xanh (1 : 1)'
      : lang === 'en'
      ? 'Final Ratio: 3 Yellow : 1 Green (3 : 1)'
      : 'Kết luận: Tỉ lệ 3 Vàng : 1 Xanh (3 : 1)',
    panelX + panelW / 2,
    panelY + 220
  );
  ctx.restore();

  rt.registerHitbox({
    id: 'l6_tally_yellow',
    infoKey: 'allele_dom',
    name: {
      vi: `Nhóm Hạt Vàng: ${yellowCount}/${totalCells} (${yellowPct}%)`,
      en: `Yellow Seed Group: ${yellowCount}/${totalCells} (${yellowPct}%)`,
    },
    category: { vi: 'Thống kê Kiểu hình', en: 'Phenotype Tally' },
    role: {
      vi: `Gom toàn bộ các ô có ít nhất 1 allele trội A (${isTest ? '1 Aa' : '1 AA + 2 Aa'}) → chiếm ${yellowPct}% đời con F₁.`,
      en: `Groups all cells carrying at least one dominant A (${isTest ? '1 Aa' : '1 AA + 2 Aa'}) → ${yellowPct}% of F₁.`,
    },
    x: panelX + 18,
    y: panelY + 48,
    w: panelW - 36,
    h: 72,
    r: 30,
    shape: 'rect',
  });
  rt.registerHitbox({
    id: 'l6_tally_green',
    infoKey: 'allele_rec',
    name: {
      vi: `Nhóm Hạt Xanh: ${greenCount}/${totalCells} (${greenPct}%)`,
      en: `Green Seed Group: ${greenCount}/${totalCells} (${greenPct}%)`,
    },
    category: { vi: 'Thống kê Kiểu hình', en: 'Phenotype Tally' },
    role: {
      vi: `Chỉ duy nhất tổ hợp đồng hợp lặn aa biểu hiện hạt xanh → chiếm ${greenPct}% đời con F₁.`,
      en: `Only homozygous recessive aa expresses green seed → ${greenPct}% of F₁.`,
    },
    x: panelX + 18,
    y: panelY + 124,
    w: panelW - 36,
    h: 72,
    r: 30,
    shape: 'rect',
  });
}

// ==================== DIHYBRID (AaBb x AaBb) ====================
function renderDihybridClear(ctx: CanvasRenderingContext2D, rt: SimRuntimeContext): void {
  const { width, stageIndex, subStep, stageProgress, lang } = rt;

  if (stageIndex === 0) {
    const p = subStep === 1 ? 0 : easeInOutCubic(stageProgress);
    if (subStep === 2 && stageProgress > 0.7) {
      rt.emitMilestone('dihybrid_gametes', () => {
        rt.sfx.pair();
        rt.spawnParticles(width / 2, 230, '#f59e0b', 20, 150);
      });
    }

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 165, 48, 430, 68, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 13px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en'
        ? 'AaBb splits (1/2 A, 1/2 a) × (1/2 B, 1/2 b)'
        : 'Cơ thể P: AaBb tách thành (1/2 A, 1/2 a) kết hợp (1/2 B, 1/2 b)',
      width / 2,
      74
    );
    ctx.font = '800 11px Nunito, Inter, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText(
      lang === 'en' ? 'Forms 4 gamete types (1/4 = 25% each):' : 'Tạo 4 loại giao tử ngang nhau (mỗi loại 1/4 = 25%):',
      width / 2,
      98
    );
    ctx.restore();

    rt.registerHitbox({
      id: 'l6_di_parent_box',
      infoKey: 'allele_dom',
      name: { vi: 'Cơ thể dị hợp 2 cặp gene (AaBb)', en: 'Dihybrid Parent (AaBb)' },
      category: { vi: 'Phân li độc lập', en: 'Independent Assortment' },
      role: {
        vi: 'Hai cặp allele Aa và Bb phân li độc lập nhau trong giảm phân nên tổ hợp tự do thành 2 × 2 = 4 loại giao tử.',
        en: 'Gene pairs Aa and Bb assort independently during meiosis, forming 2 × 2 = 4 equal gamete types.',
      },
      x: 165,
      y: 48,
      w: 430,
      h: 68,
      r: 30,
      shape: 'rect',
    });

    const gams = ['AB', 'Ab', 'aB', 'ab'];
    const cols = ['#eab308', '#f59e0b', '#22c55e', '#38bdf8'];
    gams.forEach((g, idx) => {
      const tx = 145 + idx * 155;
      const curX = width / 2 + (tx - width / 2) * p;
      const curY = 128 + p * 114;
      ctx.save();
      ctx.fillStyle = cols[idx];
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(curX, curY, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 16px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(g, curX, curY);
      ctx.restore();

      rt.registerHitbox({
        id: `l6_di_s1_gam_${idx}`,
        infoKey: g.includes('A') ? 'allele_dom' : 'allele_rec',
        name: { vi: `Giao tử ${g} (tỉ lệ 1/4 = 25%)`, en: `Gamete ${g} (1/4 = 25%)` },
        category: { vi: 'Giao tử phân li độc lập', en: 'Dihybrid Gamete' },
        role: {
          vi: `Tạo thành từ tổ hợp allele ${g[0]} (1/2) và ${g[1]} (1/2) → xác suất 1/2 × 1/2 = 1/4.`,
          en: `Combines allele ${g[0]} (1/2) and ${g[1]} (1/2) → probability 1/2 × 1/2 = 1/4.`,
        },
        x: curX,
        y: curY,
        r: 28,
        shape: 'circle',
      });

      if (p > 0.75) {
        ctx.save();
        ctx.fillStyle = '#1e293b';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1/4 (25%)', curX, curY + 42);
        ctx.restore();
      }
    });
    return;
  }

  // Stage 2 & 3: 4x4 Punnett Grid
  const gams = ['AB', 'Ab', 'aB', 'ab'];
  const gx = 104;
  const gy = 84;
  const cw = 64;
  const ch = 54;

  ctx.save();
  ctx.fillStyle = '#be185d';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'en' ? '♀ Maternal Gametes (Cols)' : '♀ Giao tử Mẹ (Cột)', gx + cw * 2, 46);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('♂ Bố', 44, gy + ch * 2);
  ctx.restore();

  gams.forEach((g, i) => {
    const colX = gx + i * cw + cw / 2;
    const colY = gy - 12;
    const rowX = gx - 24;
    const rowY = gy + i * ch + ch / 2 + 4;
    ctx.save();
    ctx.fillStyle = '#1e293b';
    ctx.font = '900 11px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`♀${g}`, colX, colY);
    ctx.fillText(`♂${g}`, rowX, rowY);
    ctx.restore();

    rt.registerHitbox({
      id: `l6_di_col_${i}`,
      infoKey: 'punnett',
      name: { vi: `Giao tử Mẹ ♀${g} (Cột ${i + 1})`, en: `Maternal Gamete ♀${g} (Col ${i + 1})` },
      category: { vi: 'Đầu cột 4×4', en: '4×4 Column Header' },
      role: {
        vi: `Giao tử ♀${g} (chiếm 1/4) kết hợp với 4 giao tử hàng dọc của bố tạo 4 ô trong Cột ${i + 1}.`,
        en: `Gamete ♀${g} (1/4) combines down Column ${i + 1} with each paternal row gamete.`,
      },
      x: colX,
      y: colY - 3,
      r: 18,
      shape: 'circle',
    });
    rt.registerHitbox({
      id: `l6_di_row_${i}`,
      infoKey: 'punnett',
      name: { vi: `Giao tử Bố ♂${g} (Hàng ${i + 1})`, en: `Paternal Gamete ♂${g} (Row ${i + 1})` },
      category: { vi: 'Đầu hàng 4×4', en: '4×4 Row Header' },
      role: {
        vi: `Giao tử ♂${g} (chiếm 1/4) kết hợp sang ngang với 4 giao tử của mẹ tạo 4 ô trong Hàng ${i + 1}.`,
        en: `Gamete ♂${g} (1/4) combines across Row ${i + 1} with each maternal column gamete.`,
      },
      x: rowX,
      y: rowY - 4,
      r: 18,
      shape: 'circle',
    });
  });

  const activeIdx =
    stageIndex === 1 && subStep === 2 ? Math.min(15, Math.floor(stageProgress * 16)) : 15;

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const idx = r * 4 + c;
      const gStr = gams[r] + gams[c];
      const hasA = gStr.includes('A');
      const hasB = gStr.includes('B');
      const kgText = `${hasA ? (gStr.match(/A/g)?.length === 2 ? 'AA' : 'Aa') : 'aa'}${hasB ? (gStr.match(/B/g)?.length === 2 ? 'BB' : 'Bb') : 'bb'}`;
      const cellX = gx + c * cw;
      const cellY = gy + r * ch;

      const vis =
        stageIndex === 2 ? 1 : subStep === 1 ? 0 : idx <= activeIdx ? 1 : 0;

      ctx.save();
      ctx.fillStyle =
        vis > 0.1
          ? hasA && hasB
            ? '#fde047'
            : hasA && !hasB
            ? '#fb923c'
            : !hasA && hasB
            ? '#4ade80'
            : '#38bdf8'
          : '#f1f5f9';
      ctx.strokeStyle = stageIndex === 1 && subStep === 2 && idx === activeIdx ? '#f97316' : '#ffffff';
      ctx.lineWidth = stageIndex === 1 && subStep === 2 && idx === activeIdx ? 2.6 : 1.5;
      drawRoundedRect(ctx, cellX + 2, cellY + 2, cw - 4, ch - 4, 8);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      if (vis > 0.1) {
        if (stageIndex === 1 && subStep === 2 && idx === activeIdx) {
          rt.emitMilestone(`di_cell_${idx}`, () => {
            if (idx % 3 === 0) rt.sfx.pair();
          });
        }
        drawPeaSeed(ctx, cellX + cw / 2, cellY + ch / 2 - 7, hasA, !hasB, 9.5, 1);
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 8.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(kgText, cellX + cw / 2, cellY + ch - 7);
        ctx.restore();
      } else {
        ctx.save();
        ctx.fillStyle = '#94a3b8';
        ctx.font = '800 9px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('?', cellX + cw / 2, cellY + ch / 2 + 3);
        ctx.restore();
      }

      const traitVi = `${hasA ? 'Vàng' : 'Xanh'} ${hasB ? 'trơn' : 'nhăn'}`;
      const traitEn = `${hasA ? 'Yellow' : 'Green'} ${hasB ? 'Round' : 'Wrinkled'}`;
      rt.registerHitbox({
        id: `l6_di_cell_${idx}`,
        infoKey: 'punnett',
        name: {
          vi: `Ô ${idx + 1}/16: ♂${gams[r]} + ♀${gams[c]} → ${kgText}`,
          en: `Cell ${idx + 1}/16: ♂${gams[r]} + ♀${gams[c]} → ${kgText}`,
        },
        category: { vi: 'Ô Punnett 4×4', en: '4×4 Punnett Cell' },
        role: {
          vi: `Giao tử hàng ♂${gams[r]} ghép với giao tử cột ♀${gams[c]} → kiểu gene ${kgText} (Kiểu hình: ${traitVi}, tỉ lệ 1/16 = 6,25%).`,
          en: `Combines ♂${gams[r]} × ♀${gams[c]} → genotype ${kgText} (${traitEn}, probability 1/16 = 6.25%).`,
        },
        x: cellX + 2,
        y: cellY + 2,
        w: cw - 4,
        h: ch - 4,
        r: 24,
        shape: 'rect',
      });
    }
  }

  // Right Panel: Stage 2 shows Step Guide; Stage 3 shows 9:3:3:1 Tally
  const rx = 388;
  const ry = 66;
  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, rx, ry, 342, 236, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (stageIndex === 1) {
    const r = Math.floor(activeIdx / 4);
    const c = activeIdx % 4;
    const gStr = gams[r] + gams[c];
    const hasA = gStr.includes('A');
    const hasB = gStr.includes('B');
    const kgText = `${hasA ? (gStr.match(/A/g)?.length === 2 ? 'AA' : 'Aa') : 'aa'}${hasB ? (gStr.match(/B/g)?.length === 2 ? 'BB' : 'Bb') : 'bb'}`;

    ctx.save();
    ctx.fillStyle = '#38bdf8';
    ctx.font = '900 12.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en' ? 'HOW 16 CELLS ARE FORMED' : 'CÁCH GHÉP 16 Ô PUNNETT (4 × 4)',
      rx + 171,
      ry + 30
    );

    if (subStep === 2) {
      ctx.fillStyle = '#fb923c';
      ctx.font = '900 12.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? `Cell ${activeIdx + 1}/16:` : `Đang ghép Ô ${activeIdx + 1}/16:`,
        rx + 171,
        ry + 68
      );
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 17px Nunito, Inter, sans-serif';
      ctx.fillText(`♂${gams[r]}  +  ♀${gams[c]}  →  ${kgText}`, rx + 171, ry + 104);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 12px Nunito, Inter, sans-serif';
      ctx.fillText(
        `${hasA ? (lang === 'en' ? 'Yellow' : 'Vàng') : lang === 'en' ? 'Green' : 'Xanh'} • ${
          hasB ? (lang === 'en' ? 'Round' : 'Trơn') : lang === 'en' ? 'Wrinkled' : 'Nhăn'
        }`,
        rx + 171,
        ry + 136
      );
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 11px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? 'Each cell = 1/4 × 1/4 = 1/16' : 'Mỗi ô xác suất = 1/4 × 1/4 = 1/16',
        rx + 171,
        ry + 182
      );
    } else {
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 11.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? 'Drop or click Execute to populate each cell!' : 'Bấm Thực hiện để xem ghép lần lượt 16 ô!',
        rx + 171,
        ry + 120
      );
    }
    ctx.restore();

    rt.registerHitbox({
      id: 'l6_di_guide_panel',
      infoKey: 'punnett',
      name: { vi: 'Bảng ghép Punnett 4 × 4 (16 ô)', en: '4 × 4 Punnett Assembly Guide' },
      category: { vi: 'Phân li độc lập', en: 'Independent Assortment' },
      role: {
        vi: 'Vì mỗi bên bố mẹ tạo 4 loại giao tử (tỉ lệ 1/4 mỗi loại), khung Punnett có 4 × 4 = 16 tổ hợp hợp tử xác suất bằng nhau (1/16).',
        en: 'Because each parent produces 4 gametes (1/4 each), the 4 × 4 grid has 16 equal zygote outcomes (1/16 each).',
      },
      x: rx,
      y: ry,
      w: 342,
      h: 236,
      r: 40,
      shape: 'rect',
    });
    return;
  }

  // Stage 3: 9:3:3:1 Breakdown
  const barScale = subStep === 2 ? easeInOutCubic(Math.min(1, stageProgress * 1.2)) : 0.2;
  if (subStep === 2 && stageProgress > 0.72) {
    rt.emitMilestone('dihybrid_done', () => {
      rt.sfx.weld();
      rt.spawnParticles(rx + 171, ry + 120, '#fde047', 22, 160);
    });
  }

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 12px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'en' ? 'COUNT 16 CELLS → 9 : 3 : 3 : 1' : 'GOM 16 Ô → TỈ LỆ 9 : 3 : 3 : 1', rx + 171, ry + 26);
  ctx.restore();

  const groups = [
    { n: 9, col: '#fde047', vi: '9/16 (56,25%) Vàng trơn (A_B_)', en: '9/16 Yellow Round (A_B_)', y: true, w: false, roleVi: 'Gom 9 ô màu vàng trên bảng Punnett có ít nhất 1 allele A và 1 allele B.' },
    { n: 3, col: '#fb923c', vi: '3/16 (18,75%) Vàng nhăn (A_bb)', en: '3/16 Yellow Wrinkled (A_bb)', y: true, w: true, roleVi: 'Gom 3 ô màu cam mang kiểu gene A_bb (hạt vàng nhưng vỏ nhăn).' },
    { n: 3, col: '#4ade80', vi: '3/16 (18,75%) Xanh trơn (aaB_)', en: '3/16 Green Round (aaB_)', y: false, w: false, roleVi: 'Gom 3 ô màu xanh lá mang kiểu gene aaB_ (hạt xanh nhưng vỏ trơn).' },
    { n: 1, col: '#38bdf8', vi: '1/16 (6,25%) Xanh nhăn (aabb)', en: '1/16 Green Wrinkled (aabb)', y: false, w: true, roleVi: 'Duy nhất 1 ô góc dưới cùng bên phải mang đồng hợp lặn kép aabb.' },
  ];

  const totalDiSample =
    rt.mode === 'formula' && typeof rt.params?.sampleN === 'number' ? rt.params.sampleN : 1600;
  const diSampleScale = rt.mode === 'formula' ? Math.max(0.18, Math.min(1, totalDiSample / 3200)) : 1;
  groups.forEach((g, idx) => {
    const gyRow = ry + 56 + idx * 45;
    const plantQty = Math.round((totalDiSample * g.n) / 16);
    const labelBase = lang === 'en' ? g.en : g.vi;
    const labelWithN =
      rt.mode === 'formula'
        ? `${labelBase} = ${plantQty.toLocaleString()} ${lang === 'en' ? 'pl.' : 'cây'}`
        : labelBase;
    drawPeaSeed(ctx, rx + 26, gyRow, g.y, g.w, 11, 1);
    ctx.save();
    ctx.fillStyle = g.col;
    const barW = Math.max(8, (g.n / 9) * 185 * barScale * diSampleScale);
    drawRoundedRect(ctx, rx + 48, gyRow - 10, barW, 18, 6);
    ctx.fill();

    // Mini proportional pea dots next to the bar in Formula mode
    if (rt.mode === 'formula') {
      const miniSeeds = Math.max(1, Math.min(12, Math.round((plantQty / 1800) * 12)));
      for (let ms = 0; ms < miniSeeds; ms++) {
        ctx.fillStyle = g.col;
        ctx.beginPath();
        ctx.arc(rx + 48 + barW + 10 + ms * 7.5, gyRow - 1, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 10.2px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(labelWithN, rx + 48, gyRow + 22);
    ctx.restore();

    rt.registerHitbox({
      id: `l6_di_ratio_${idx}`,
      infoKey: 'punnett',
      name: { vi: g.vi, en: g.en },
      category: { vi: 'Nhóm Kiểu hình F₂', en: 'F₂ Phenotype Group' },
      role: { vi: g.roleVi, en: `${g.en} counted directly from the 4×4 Punnett square.` },
      x: rx + 12,
      y: gyRow - 16,
      w: 318,
      h: 42,
      r: 22,
      shape: 'rect',
    });
  });
}

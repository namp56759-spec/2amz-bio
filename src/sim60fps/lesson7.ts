import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule, SimRuntimeContext } from './types';

function drawFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  petalColor: string,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    ctx.save();
    ctx.rotate(ang);
    ctx.fillStyle = petalColor;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, -11, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGenotypeCaseCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  geno: string,
  statusText: string,
  outcomeLabel: string,
  isColored: boolean,
  accentCol: string,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = isColored ? (accentCol === '#ef4444' ? '#fef2f2' : '#fdf2f8') : '#f8fafc';
  ctx.strokeStyle = isColored ? accentCol : '#94a3b8';
  ctx.lineWidth = isColored ? 2.2 : 1.6;
  drawRoundedRect(ctx, x, y, w, h, 11);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '900 12.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(geno, x + w / 2, y + 18);

  ctx.fillStyle = '#475569';
  ctx.font = '700 9.6px Nunito, Inter, sans-serif';
  ctx.fillText(statusText, x + w / 2, y + 34);

  ctx.fillStyle = isColored ? accentCol : '#64748b';
  ctx.font = '900 10.5px Nunito, Inter, sans-serif';
  ctx.fillText(outcomeLabel, x + w / 2, y + 51);
  ctx.restore();
}

export const SIM_LESSON_7: SimLessonModule = {
  namespace: 'SIM_LESSON_7',
  simType: 'gene_interaction',
  title: {
    vi: '🎨 Bài 7: Tương tác gene (60fps)',
    en: '🎨 Lesson 7: Gene Interactions (60fps)',
  },
  variantLabel: { vi: 'Chọn kiểu tương tác:', en: 'Interaction Mode:' },
  variants: [
    { id: 'comp', label: { vi: 'Bổ sung (9 Đỏ : 7 Trắng)', en: 'Complementary (9:7)' }, color: '#ec4899' },
    { id: 'epi', label: { vi: 'Át chế (13 Trắng : 3 Màu)', en: 'Dominant Epistasis (13:3)' }, color: '#f59e0b' },
  ],
  stages: [
    {
      id: 'l7_s1',
      title: {
        vi: 'Giai đoạn 1: Vai trò của Gene thứ nhất (Enzyme A / Gene C)',
        en: 'Stage 1: Role of the First Gene (Enzyme A / Gene C)',
      },
      prepPrompt: {
        vi: 'Chọn kiểu tương tác phía trên rồi kéo Enzyme A / Gene C vào chuỗi sinh hóa để xem bước chuyển hóa đầu tiên.',
        en: 'Select an interaction mode above and drag Enzyme A / Gene C into the biochemical pathway.',
      },
      animPrompt: {
        vi: 'Gene thứ nhất tạo ra enzyme xúc tác bước chuyển hóa ban đầu — chưa đủ một mình quyết định toàn bộ tỉ lệ F₂!',
        en: 'The first gene produces an enzyme catalyzing the first step—not acting in isolation at F₂!',
      },
      summaryTitle: {
        vi: 'Đã hiểu vai trò bước 1 của chuỗi sinh hóa!',
        en: 'Step 1 Biochemical Role Understood!',
      },
      summaryDesc: {
        vi: 'Tiếp theo ở Giai đoạn 2, ta sẽ đưa sản phẩm của gene thứ hai (Enzyme B hoặc Gene át chế I) vào chuỗi để kiểm tra cả 4 trường hợp kiểu gene.',
        en: 'Next in Stage 2, we add the second gene product (Enzyme B or Epistatic I) and test all 4 genotype cases.',
      },
      durationSec: 3.4,
      trayItems: [
        {
          id: 'enz_first',
          icon: '⚗️',
          name: { vi: 'Enzyme A / Enzyme Gene C', en: 'Enzyme A / Gene C Enzyme' },
          roleBadge: { vi: 'Xúc tác bước 1', en: 'Step 1 Catalyst' },
          desc: {
            vi: 'Biến đổi tiền chất không màu thành chất trung gian (bổ sung) hoặc sắc tố màu (át chế).',
            en: 'Converts colorless precursor into intermediate (complementary) or pigment (epistasis).',
          },
          color: '#0284c7',
        },
      ],
      dropZones: [
        {
          id: 'gi_step1_zone',
          x: 165,
          y: 66,
          w: 230,
          h: 82,
          label: { vi: 'Thả Enzyme A / C vào mũi tên 1', en: 'Drop Enzyme A / C on Step 1' },
          accentColor: '#0284c7',
        },
      ],
    },
    {
      id: 'l7_s2',
      title: {
        vi: 'Giai đoạn 2: Tương tác với Gene thứ hai & Thử 4 Kiểu gene',
        en: 'Stage 2: Second Gene Interaction & Testing 4 Genotypes',
      },
      prepPrompt: {
        vi: 'Kéo Enzyme B (hoặc Chất ức chế I) vào chuỗi sinh hóa để xem 4 nhóm kiểu gene tạo ra kiểu hình nào.',
        en: 'Drag Enzyme B (or Inhibitor I) into the pathway to see which phenotype each of the 4 genotype classes yields.',
      },
      animPrompt: {
        vi: 'Theo dõi kết quả 4 nhóm kiểu gene bên dưới: nhóm nào đi hết chuỗi sẽ có màu; nhóm nào bị đứt hoặc bị khóa đều cho màu Trắng!',
        en: 'Watch the 4 genotype classes below: only unobstructed pathways produce color; blocked or broken ones stay White!',
      },
      summaryTitle: {
        vi: 'Đã phân loại xong 4 nhóm kiểu gene từ chuỗi sinh hóa!',
        en: 'All 4 Genotype Classes Classified!',
      },
      summaryDesc: {
        vi: 'Sang Giai đoạn 3, ta giữ nguyên 4 nhóm kiểu gene này và gán đúng số tổ hợp (9 : 3 : 3 : 1) của F₂ để gom thành tỉ lệ 9:7 hoặc 13:3.',
        en: 'In Stage 3, we keep these exact 4 genotype classes and assign their F₂ Mendel counts (9:3:3:1) to derive 9:7 or 13:3.',
      },
      durationSec: 4.2,
      trayItems: [
        {
          id: 'enz_second',
          icon: '🧪',
          name: { vi: 'Enzyme B / Chất ức chế Gene I', en: 'Enzyme B / Inhibitor I' },
          roleBadge: { vi: 'Quyết định kiểu hình', en: 'Phenotype Switch' },
          desc: {
            vi: 'Hoàn thiện sắc tố đỏ khi có đủ A & B, hoặc khóa Enzyme C khiến lông trắng khi có allele I.',
            en: 'Completes red pigment with A & B, or locks Enzyme C to white whenever allele I is present.',
          },
          color: '#9333ea',
        },
      ],
      dropZones: [
        {
          id: 'gi_step2_zone',
          x: 395,
          y: 66,
          w: 240,
          h: 82,
          label: { vi: 'Thả Enzyme B / Gene I tại đây', en: 'Drop Enzyme B / Gene I here' },
          accentColor: '#9333ea',
        },
      ],
    },
    {
      id: 'l7_s3',
      title: {
        vi: 'Giai đoạn 3: Gom 4 nhóm kiểu gene F₂ (9:3:3:1) → Tỉ lệ chung',
        en: 'Stage 3: Grouping the 4 F₂ Classes (9:3:3:1) → Final Ratio',
      },
      prepPrompt: {
        vi: 'Kéo Bộ gom nhóm F₂ vào bảng bên dưới để gộp 4 nhóm kiểu gene ở Giai đoạn 2 thành tỉ lệ 9:7 hoặc 13:3.',
        en: 'Drag the F₂ Grouper below to merge the 4 genotype classes from Stage 2 into 9:7 or 13:3.',
      },
      animPrompt: {
        vi: 'Các nhóm cho cùng kiểu hình Trắng từ bước 2 được cộng dồn số tổ hợp (3+3+1=7 hoặc 9+3+1=13), biến tỉ lệ 9:3:3:1 thành 9:7 hoặc 13:3!',
        en: 'Classes producing White in Stage 2 combine (3+3+1=7 or 9+3+1=13), transforming 9:3:3:1 into 9:7 or 13:3!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Tương tác gene!',
        en: 'Gene Interaction Simulation Complete!',
      },
      summaryDesc: {
        vi: 'Bạn đã thấy rõ sự liên kết: Chuỗi sinh hóa (GĐ 1–2) quy định kiểu hình từng nhóm kiểu gene → Gom các nhóm giống màu ở F₂ tạo ra tỉ lệ 9:7 hoặc 13:3.',
        en: 'You connected the full chain: Biochemical pathway (Stages 1–2) determines each genotype outcome → Merging identical phenotypes in F₂ gives 9:7 or 13:3.',
      },
      durationSec: 4.0,
      trayItems: [
        {
          id: 'gi_f2_tally',
          icon: '📊',
          name: { vi: 'Gom 4 nhóm kiểu gene F₂ (9:3:3:1)', en: 'Merge 4 F₂ Genotype Classes' },
          roleBadge: { vi: 'Gom nhóm tỉ lệ', en: 'Group Ratios' },
          desc: {
            vi: 'Cộng số tổ hợp của các nhóm có cùng kiểu hình từ Giai đoạn 2 để rút ra tỉ lệ cuối cùng.',
            en: 'Sums F₂ combinations sharing the same phenotype from Stage 2 into the final ratio.',
          },
          color: '#ec4899',
        },
      ],
      dropZones: [
        {
          id: 'gi_f2_zone',
          x: 130,
          y: 175,
          w: 500,
          h: 130,
          label: { vi: 'Thả Bộ gom nhóm F₂ tại đây', en: 'Drop F₂ Grouper here' },
          accentColor: '#ec4899',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'EnzA', col: '#0284c7', fg: '#ffffff', key: 'pathway_a' },
      { lbl: 'EnzB', col: '#9333ea', fg: '#ffffff', key: 'pathway_b' },
      { lbl: 'Gen I', col: '#f59e0b', fg: '#0f172a', key: 'epistasis' },
      { lbl: 'A_B_', col: '#ef4444', fg: '#ffffff', key: 'pathway_b' },
      { lbl: 'iiC_', col: '#ec4899', fg: '#ffffff', key: 'epistasis' },
    ];
    return items.map((it, i) => ({
      id: `l7_brown_${i}`,
      x: 75 + i * 150,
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
          it.key === 'pathway_a'
            ? 'Enzyme A (Sản phẩm gene A)'
            : it.key === 'pathway_b'
            ? 'Enzyme B (Tương tác bổ sung)'
            : 'Gene át chế I',
        en:
          it.key === 'pathway_a'
            ? 'Enzyme A (Gene A Product)'
            : it.key === 'pathway_b'
            ? 'Enzyme B (Complementary)'
            : 'Epistatic Gene I',
      },
      inspectCategory: { vi: 'Sản phẩm Tương tác gene', en: 'Gene Interaction Product' },
      inspectRole: {
        vi:
          it.key === 'pathway_a'
            ? 'Xúc tác chuyển hóa tiền chất không màu thành chất trung gian.'
            : it.key === 'pathway_b'
            ? 'Phối hợp với Enzyme A tạo sắc tố đỏ ở kiểu gene A_B_ (9/16).'
            : 'Allele trội I át chế sự tạo sắc tố của gene C, khiến I_C_ có kiểu hình trắng.',
        en:
          it.key === 'pathway_a'
            ? 'Catalyzes conversion of colorless precursor into colorless intermediate.'
            : it.key === 'pathway_b'
            ? 'Collaborates with Enzyme A to yield red pigment in A_B_ (9/16).'
            : 'Dominant allele I masks gene C expression, leaving I_C_ white.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const isComp = rt.variantId !== 'epi';
    if (isComp) {
      renderComplementaryClear(ctx, rt);
    } else {
      renderEpistasisClear(ctx, rt);
    }

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 24, 340, rt.width - 48, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.6px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      isComp
        ? rt.lang === 'en'
          ? 'Complementary (9:7): 9/16 A_B_ has BOTH Enzyme A & B → Red; remaining 7/16 (3 A_bb + 3 aaB_ + 1 aabb) lack ≥1 enzyme → White'
          : 'Bổ sung (9:7): Chỉ 9/16 A_B_ có đủ Enzyme A & B → Đỏ; 7/16 còn lại (3 A_bb + 3 aaB_ + 1 aabb) thiếu ít nhất 1 enzyme → Trắng'
        : rt.lang === 'en'
        ? 'Dominant Epistasis (13:3): 13/16 (9 I_C_ + 3 I_cc + 1 iicc) blocked or missing C → White; only 3/16 iiC_ unblocked → Colored'
        : 'Át chế trội (13:3): 13/16 (9 I_C_ + 3 I_cc + 1 iicc) bị khóa hoặc thiếu C → Trắng; chỉ 3/16 iiC_ không bị khóa → Màu',
      rt.width / 2,
      354
    );
    ctx.restore();
  },
};

// ==================== COMPLEMENTARY (9 RED : 7 WHITE) ====================
function renderComplementaryClear(ctx: CanvasRenderingContext2D, rt: SimRuntimeContext): void {
  const { width, stageIndex, subStep, stageProgress, lang } = rt;
  const rowY = 104;

  const s1U = stageIndex === 0 ? (subStep === 2 ? easeInOutCubic(stageProgress) : 0) : 1;
  const s2U = stageIndex < 1 ? 0 : stageIndex === 1 ? (subStep === 2 ? easeInOutCubic(stageProgress) : 0) : 1;

  if (stageIndex === 0 && subStep === 2 && stageProgress > 0.65) {
    rt.emitMilestone('comp_s1', () => {
      rt.sfx.pair();
      rt.spawnParticles(345, rowY, '#0284c7', 16, 130);
    });
  }
  if (stageIndex === 1 && subStep === 2 && stageProgress > 0.65) {
    rt.emitMilestone('comp_s2', () => {
      rt.sfx.weld();
      rt.spawnParticles(590, rowY, '#ef4444', 22, 165);
    });
  }
  if (stageIndex === 2 && subStep === 2 && stageProgress > 0.72) {
    rt.emitMilestone('comp_f2_done', () => {
      rt.sfx.complete();
      rt.spawnParticles(575, 245, '#ef4444', 22, 160);
    });
  }

  // ---------- TOP BAR: PERSISTENT BIOCHEMICAL PATHWAY ----------
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, 26, 48, width - 52, 108, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Node 1: Precursor
  ctx.save();
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 44, rowY - 24, 128, 48, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'en' ? 'Precursor' : 'Tiền chất', 108, rowY - 3);
  ctx.font = '700 9.5px Nunito, Inter, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(lang === 'en' ? '(Colorless)' : '(Không màu)', 108, rowY + 13);
  ctx.restore();
  rt.registerHitbox({
    id: 'l7_precursor',
    infoKey: 'pathway_a',
    name: { vi: 'Tiền chất không màu', en: 'Colorless Precursor' },
    category: { vi: 'Chuỗi sinh hóa', en: 'Biochemical Pathway' },
    role: {
      vi: 'Chất nền ban đầu không màu. Nếu kiểu gene là aa (không có Enzyme A), chuỗi dừng tại đây → Hoa Trắng.',
      en: 'Colorless starting substrate. In aa genotypes (lacking Enzyme A), synthesis stops here → White flower.',
    },
    x: 44,
    y: rowY - 24,
    w: 128,
    h: 48,
    r: 28,
    shape: 'rect',
  });

  // Arrow 1 + Enzyme A
  ctx.save();
  ctx.strokeStyle = s1U > 0.5 ? '#0284c7' : '#cbd5e1';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(176, rowY);
  ctx.lineTo(272, rowY);
  ctx.stroke();
  ctx.restore();

  const enzAY = 66 + (1 - Math.min(1, s1U * 1.4)) * -10;
  ctx.save();
  ctx.globalAlpha = 0.35 + 0.65 * s1U;
  ctx.fillStyle = '#0284c7';
  drawRoundedRect(ctx, 184, enzAY - 13, 80, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 10.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Enzyme A', 224, enzAY + 3.5);
  ctx.font = '800 9.2px Nunito, Inter, sans-serif';
  ctx.fillStyle = '#0369a1';
  ctx.fillText(lang === 'en' ? 'from Allele A_' : 'do allele A tạo', 224, rowY + 22);
  ctx.restore();
  rt.registerHitbox({
    id: 'l7_enz_a',
    infoKey: 'pathway_a',
    name: { vi: 'Enzyme A (Sản phẩm của allele trội A)', en: 'Enzyme A (from dominant A)' },
    category: { vi: 'Bước chuyển hóa 1', en: 'Step 1 Catalyst' },
    role: {
      vi: 'Xúc tác biến Tiền chất trắng thành Chất trung gian (vẫn trắng). Kiểu gene AA hoặc Aa đều có Enzyme A; aa thì không.',
      en: 'Converts Precursor into Intermediate (still white). AA/Aa produce Enzyme A; aa does not.',
    },
    x: 184,
    y: enzAY - 13,
    w: 80,
    h: 26,
    r: 24,
    shape: 'rect',
  });

  // Node 2: Intermediate
  ctx.save();
  ctx.fillStyle = s1U > 0.55 ? '#e0f2fe' : '#f8fafc';
  ctx.strokeStyle = s1U > 0.55 ? '#0284c7' : '#cbd5e1';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 276, rowY - 24, 136, 48, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'en' ? 'Intermediate' : 'Chất trung gian', 344, rowY - 3);
  ctx.font = '700 9.5px Nunito, Inter, sans-serif';
  ctx.fillStyle = '#0369a1';
  ctx.fillText(lang === 'en' ? '(Still White!)' : '(Vẫn chưa có màu!)', 344, rowY + 13);
  ctx.restore();
  rt.registerHitbox({
    id: 'l7_intermediate',
    infoKey: 'pathway_a',
    name: { vi: 'Chất trung gian (Vẫn trắng)', en: 'Colorless Intermediate' },
    category: { vi: 'Chuỗi sinh hóa', en: 'Biochemical Pathway' },
    role: {
      vi: 'Nếu chỉ có A mà thiếu B (kiểu gene A_bb), phản ứng dừng ở đây nên hoa vẫn có màu Trắng!',
      en: 'If genotype is A_bb (has A, lacks B), pathway stalls here and flower remains White!',
    },
    x: 276,
    y: rowY - 24,
    w: 136,
    h: 48,
    r: 28,
    shape: 'rect',
  });

  // Arrow 2 + Enzyme B
  ctx.save();
  ctx.strokeStyle = s2U > 0.5 ? '#9333ea' : '#cbd5e1';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(416, rowY);
  ctx.lineTo(512, rowY);
  ctx.stroke();
  ctx.restore();

  if (stageIndex >= 1) {
    const bPos = quadBezier(464, 46, 464, 56, 464, 66, s2U);
    ctx.save();
    ctx.globalAlpha = 0.25 + 0.75 * s2U;
    ctx.fillStyle = '#9333ea';
    drawRoundedRect(ctx, bPos.x - 40, bPos.y - 13, 80, 26, 8);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 10.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Enzyme B', bPos.x, bPos.y + 3.5);
    ctx.font = '800 9.2px Nunito, Inter, sans-serif';
    ctx.fillStyle = '#7e22ce';
    ctx.fillText(lang === 'en' ? 'from Allele B_' : 'do allele B tạo', 464, rowY + 22);
    ctx.restore();
    rt.registerHitbox({
      id: 'l7_enz_b',
      infoKey: 'pathway_b',
      name: { vi: 'Enzyme B (Sản phẩm của allele trội B)', en: 'Enzyme B (from dominant B)' },
      category: { vi: 'Bước chuyển hóa 2', en: 'Step 2 Catalyst' },
      role: {
        vi: 'Biến Chất trung gian thành Sắc tố Đỏ. Chỉ khi có ĐỦ cả A và B (A_B_) thì chuỗi mới hoàn tất!',
        en: 'Converts Intermediate into Red Pigment. Both A and B (A_B_) are required to finish!',
      },
      x: bPos.x - 40,
      y: bPos.y - 13,
      w: 80,
      h: 26,
      r: 24,
      shape: 'rect',
    });
  }

  // Node 3: Red Pigment + Flower
  const redReady = s2U > 0.65;
  ctx.save();
  ctx.fillStyle = redReady ? '#fef2f2' : '#f8fafc';
  ctx.strokeStyle = redReady ? '#ef4444' : '#cbd5e1';
  ctx.lineWidth = 2.4;
  drawRoundedRect(ctx, 516, rowY - 28, 198, 56, 14);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  drawFlower(ctx, 548, rowY, redReady ? '#ef4444' : '#e2e8f0', 0.86 + 0.14 * s2U);
  ctx.save();
  ctx.fillStyle = redReady ? '#b91c1c' : '#64748b';
  ctx.font = '900 12px Nunito, Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    redReady ? (lang === 'en' ? 'Red Pigment!' : 'Sắc tố Đỏ!') : (lang === 'en' ? 'Waiting...' : 'Chờ Enzyme B'),
    578,
    rowY - 4
  );
  ctx.font = '800 10px Nunito, Inter, sans-serif';
  ctx.fillText(redReady ? (lang === 'en' ? 'Needs A_B_' : 'Cần đủ A_B_') : '...', 578, rowY + 13);
  ctx.restore();
  rt.registerHitbox({
    id: 'l7_pigment_out',
    infoKey: 'pathway_b',
    name: { vi: 'Sắc tố Hoa Đỏ (Cần đủ A_B_)', en: 'Red Flower Pigment (Requires A_B_)' },
    category: { vi: 'Sản phẩm cuối cùng', en: 'Final Product' },
    role: {
      vi: 'Hoa chỉ có màu Đỏ khi có đủ Enzyme A (từ allele A) lẫn Enzyme B (từ allele B).',
      en: 'Red color develops only when both Enzyme A and Enzyme B are active (A_B_).',
    },
    x: 516,
    y: rowY - 28,
    w: 198,
    h: 56,
    r: 32,
    shape: 'rect',
  });

  // ---------- BOTTOM AREA: CLEAR CAUSAL CONNECTION PER STAGE ----------
  if (stageIndex === 0) {
    // Stage 1 Bottom: Simple 2-card takeaway (NO confusing F2 percentages!)
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, 26, 170, width - 52, 152, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = '900 12.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en' ? 'STAGE 1 CONCLUSION: WHAT GENE A DOES ALONE' : 'KẾT LUẬN BƯỚC 1: GENE A MỘT MÌNH LÀM ĐƯỢC GÌ?',
      width / 2,
      196
    );

    const cardA = {
      x: 52,
      t: lang === 'en' ? 'Allele A present (AA / Aa)' : 'Có allele trội A (AA hoặc Aa)',
      d: lang === 'en'
        ? 'Produces Enzyme A → makes Intermediate (White).'
        : 'Tạo Enzyme A → biến Tiền chất thành Chất trung gian (vẫn Trắng).',
      col: '#38bdf8',
    };
    const cardB = {
      x: 396,
      t: lang === 'en' ? 'Homozygous aa (No A)' : 'Đồng hợp lặn aa (Không có A)',
      d: lang === 'en'
        ? 'No Enzyme A → stops at Precursor (White Flower).'
        : 'Không có Enzyme A → dừng ngay ở Tiền chất (Hoa Trắng).',
      col: '#94a3b8',
    };
    [cardA, cardB].forEach((c) => {
      ctx.fillStyle = '#1e293b';
      drawRoundedRect(ctx, c.x, 214, 312, 86, 12);
      ctx.fill();
      ctx.fillStyle = c.col;
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(c.t, c.x + 16, 240);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 11px Nunito, Inter, sans-serif';
      ctx.fillText(c.d.slice(0, 48), c.x + 16, 265);
      if (c.d.length > 48) {
        ctx.fillText(c.d.slice(48).trim(), c.x + 16, 283);
      }
    });
    ctx.restore();
    return;
  }

  // Stage 2 & Stage 3 share the EXACT SAME 4 GENOTYPE CASE CARDS on the left/bottom!
  const cases = [
    {
      geno: 'A_B_',
      f2Count: 9,
      statusVi: 'Đủ Enz A + Enz B ✓',
      statusEn: 'Has Enz A + Enz B ✓',
      outVi: '🌸 Hoa Đỏ',
      outEn: '🌸 Red',
      colored: true,
      col: '#ef4444',
      roleVi: 'Có cả Enzyme A và Enzyme B → chuỗi sinh hóa chạy trọn vẹn tạo sắc tố Hoa Đỏ (9/16 ở F₂).',
    },
    {
      geno: 'A_bb',
      f2Count: 3,
      statusVi: 'Có Enz A, thiếu Enz B ✕',
      statusEn: 'Enz A only, no B ✕',
      outVi: '⚪ Hoa Trắng',
      outEn: '⚪ White',
      colored: false,
      col: '#94a3b8',
      roleVi: 'Chỉ đi đến Chất trung gian rồi dừng vì thiếu Enzyme B → Hoa Trắng (3/16 ở F₂).',
    },
    {
      geno: 'aaB_',
      f2Count: 3,
      statusVi: 'Thiếu Enz A, có Enz B ✕',
      statusEn: 'No Enz A, has B ✕',
      outVi: '⚪ Hoa Trắng',
      outEn: '⚪ White',
      colored: false,
      col: '#94a3b8',
      roleVi: 'Thiếu Enzyme A nên không có Chất trung gian cho Enzyme B xúc tác → Hoa Trắng (3/16 ở F₂).',
    },
    {
      geno: 'aabb',
      f2Count: 1,
      statusVi: 'Thiếu cả Enz A & B ✕',
      statusEn: 'Lacks both A & B ✕',
      outVi: '⚪ Hoa Trắng',
      outEn: '⚪ White',
      colored: false,
      col: '#94a3b8',
      roleVi: 'Không tạo được cả hai enzyme → dừng từ tiền chất → Hoa Trắng (1/16 ở F₂).',
    },
  ];

  if (stageIndex === 1) {
    // Stage 2: Show the 4 Genotype Tests appearing one-by-one clearly across the bottom!
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, 26, 170, width - 52, 152, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.font = '900 12px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en'
        ? 'STAGE 2: TESTING ALL 4 GENOTYPE COMBINATIONS ON THE PATHWAY'
        : 'BƯỚC 2: THỬ CẢ 4 NHÓM KIỂU GENE TRÊN CHUỖI SINH HÓA',
      width / 2,
      194
    );
    ctx.restore();

    cases.forEach((c, idx) => {
      const revealU = subStep === 1 ? 0.35 : Math.max(0, Math.min(1, (stageProgress - idx * 0.18) / 0.25));
      const pop = subStep === 1 ? 1 : easeOutBack(revealU);
      const cw = 158;
      const cx = 46 + idx * 170;
      const cy = 212 + (1 - Math.min(1, pop)) * 10;
      drawGenotypeCaseCard(
        ctx,
        cx,
        cy,
        cw,
        66,
        c.geno,
        lang === 'en' ? c.statusEn : c.statusVi,
        lang === 'en' ? c.outEn : c.outVi,
        c.colored,
        c.col,
        0.25 + 0.75 * revealU
      );
      rt.registerHitbox({
        id: `l7_case_${idx}`,
        infoKey: c.colored ? 'pathway_b' : 'pathway_a',
        name: { vi: `Kiểu gene ${c.geno} → ${c.outVi}`, en: `${c.geno} → ${c.outEn}` },
        category: { vi: 'Kiểm tra chuỗi sinh hóa', en: 'Pathway Genotype Test' },
        role: { vi: c.roleVi, en: c.statusEn },
        x: cx,
        y: cy,
        w: cw,
        h: 66,
        r: 28,
        shape: 'rect',
      });
    });

    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '800 10.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en'
        ? 'Notice: Only 1 group (A_B_) finishes the pathway; 3 groups (A_bb, aaB_, aabb) stall and stay White!'
        : 'Nhận xét: Chỉ có nhóm A_B_ chạy hết chuỗi cho Hoa Đỏ; cả 3 nhóm A_bb, aaB_, aabb đều cho Hoa Trắng!',
      width / 2,
      302
    );
    ctx.restore();
    return;
  }

  // ---------- STAGE 3: CONNECT THOSE EXACT 4 GROUPS (9:3:3:1) DIRECTLY INTO 9 ĐỎ : 7 TRẮNG! ----------
  const mergeU = subStep === 2 ? easeInOutCubic(Math.min(1, stageProgress * 1.15)) : 0;

  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, 26, 168, width - 52, 160, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 11.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'en'
      ? 'STAGE 3: ASSIGN F₂ MENDELIAN COUNTS (9 : 3 : 3 : 1) → MERGE BY PHENOTYPE'
      : 'BƯỚC 3: GẮN TỈ LỆ F₂ (AaBb × AaBb = 9 : 3 : 3 : 1) VÀO 4 NHÓM TRÊN → GOM MÀU',
    width / 2,
    190
  );
  ctx.restore();

  // Left: 2x2 grid of the exact 4 classes with their F2 fractions
  cases.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 44 + col * 164;
    const cy = 204 + row * 60;
    const labelStr = `${c.f2Count}/16 ${c.geno}`;
    drawGenotypeCaseCard(
      ctx,
      cx,
      cy,
      154,
      54,
      labelStr,
      lang === 'en' ? c.statusEn : c.statusVi,
      lang === 'en' ? c.outEn : c.outVi,
      c.colored,
      c.col,
      1
    );
    rt.registerHitbox({
      id: `l7_s3_case_${idx}`,
      infoKey: c.colored ? 'pathway_b' : 'pathway_a',
      name: { vi: `${labelStr} → ${c.outVi}`, en: `${labelStr} → ${c.outEn}` },
      category: { vi: 'Nhóm F₂ từ Bước 2', en: 'F₂ Group from Stage 2' },
      role: { vi: c.roleVi, en: c.statusEn },
      x: cx,
      y: cy,
      w: 154,
      h: 54,
      r: 24,
      shape: 'rect',
    });
  });

  // Arrows connecting left 4 classes -> right 2 merged buckets!
  ctx.save();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(202, 224);
  ctx.lineTo(432, 228);
  ctx.stroke();

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(364, 231);
  ctx.lineTo(432, 286);
  ctx.moveTo(202, 286);
  ctx.lineTo(432, 286);
  ctx.moveTo(364, 286);
  ctx.lineTo(432, 286);
  ctx.stroke();
  ctx.restore();

  // Right: 2 clean merged F2 result cards (9/16 Red vs 3+3+1 = 7/16 White)
  const redBoxAlpha = subStep === 1 ? 0.35 : 0.35 + 0.65 * mergeU;
  const totalF2Comp = rt.mode === 'formula' && typeof rt.params?.totalF2 === 'number' ? rt.params.totalF2 : 320;
  const f2CompScale = rt.mode === 'formula' ? Math.max(0.12, Math.min(1, totalF2Comp / 1600)) : 1;
  const redPlants = Math.round((totalF2Comp * 9) / 16);
  const whiteCompPlants = totalF2Comp - redPlants;

  ctx.save();
  ctx.globalAlpha = redBoxAlpha;
  ctx.fillStyle = '#7f1d1d';
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.2;
  drawRoundedRect(ctx, 434, 204, 282, 54, 12);
  ctx.fill();
  ctx.stroke();
  if (rt.mode === 'formula') {
    ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
    drawRoundedRect(ctx, 436, 206, Math.max(10, 278 * f2CompScale * (9 / 16 + 0.4375)), 50, 10);
    ctx.fill();
  }
  ctx.fillStyle = '#fecaca';
  ctx.font = '900 12.8px Nunito, Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    rt.mode === 'formula'
      ? `9/16 ${lang === 'en' ? 'RED' : 'HOA ĐỎ'} = ${redPlants.toLocaleString()} ${lang === 'en' ? 'pl.' : 'cây'}`
      : '9/16 HOA ĐỎ (56,25%)',
    450,
    224
  );
  ctx.fillStyle = '#fde047';
  ctx.font = '800 10.5px Nunito, Inter, sans-serif';
  ctx.fillText(lang === 'en' ? '= 9 A_B_ (both enzymes active)' : '= 9 A_B_ (đủ cả Enz A & Enz B)', 450, 241);
  if (rt.mode === 'formula') {
    const rDots = Math.max(1, Math.min(18, Math.round((redPlants / 900) * 18)));
    for (let d = 0; d < rDots; d++) {
      ctx.fillStyle = '#fca5a5';
      ctx.beginPath();
      ctx.arc(452 + d * 13.5, 252, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // White merged card
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#cbd5e1';
  drawRoundedRect(ctx, 434, 264, 282, 54, 12);
  ctx.fill();
  ctx.stroke();
  if (rt.mode === 'formula') {
    ctx.fillStyle = 'rgba(226, 232, 240, 0.22)';
    drawRoundedRect(ctx, 436, 266, Math.max(10, 278 * f2CompScale * (7 / 9)), 50, 10);
    ctx.fill();
  }
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 12.8px Nunito, Inter, sans-serif';
  ctx.fillText(
    rt.mode === 'formula'
      ? `7/16 ${lang === 'en' ? 'WHITE' : 'HOA TRẮNG'} = ${whiteCompPlants.toLocaleString()} ${lang === 'en' ? 'pl.' : 'cây'}`
      : '7/16 HOA TRẮNG (43,75%)',
    450,
    284
  );
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '800 10.5px Nunito, Inter, sans-serif';
  ctx.fillText('= 3 A_bb + 3 aaB_ + 1 aabb', 450, 301);
  if (rt.mode === 'formula') {
    const wDots = Math.max(1, Math.min(18, Math.round((whiteCompPlants / 900) * 18)));
    for (let d = 0; d < wDots; d++) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(452 + d * 13.5, 312, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  rt.registerHitbox({
    id: 'l7_s3_red_sum',
    infoKey: 'pathway_b',
    name: { vi: 'Tổng hợp Hoa Đỏ: 9/16 (56,25%)', en: 'Red Flower Total: 9/16 (56.25%)' },
    category: { vi: 'Kết quả F₂ Bổ sung', en: 'Complementary F₂ Result' },
    role: {
      vi: 'Chỉ có 9/16 A_B_ hội đủ cả 2 allele trội A và B nên tạo được cả Enzyme A và Enzyme B → Hoa Đỏ.',
      en: 'Only 9/16 A_B_ possess both dominant A and B to produce Red pigment.',
    },
    x: 434,
    y: 204,
    w: 282,
    h: 54,
    r: 30,
    shape: 'rect',
  });
  rt.registerHitbox({
    id: 'l7_s3_white_sum',
    infoKey: 'pathway_a',
    name: { vi: 'Tổng hợp Hoa Trắng: 3 + 3 + 1 = 7/16 (43,75%)', en: 'White Flower Total: 7/16 (43.75%)' },
    category: { vi: 'Kết quả F₂ Bổ sung', en: 'Complementary F₂ Result' },
    role: {
      vi: '3 nhóm kiểu gene khác nhau (3 A_bb, 3 aaB_, 1 aabb) nhưng cùng bị đứt chuỗi sinh hóa → đều cho kiểu hình Hoa Trắng.',
      en: 'Three distinct genotype groups (3 A_bb, 3 aaB_, 1 aabb) stall on the pathway and merge into 7/16 White.',
    },
    x: 434,
    y: 264,
    w: 282,
    h: 54,
    r: 30,
    shape: 'rect',
  });
}

// ==================== DOMINANT EPISTASIS (13 WHITE : 3 COLORED) ====================
function renderEpistasisClear(ctx: CanvasRenderingContext2D, rt: SimRuntimeContext): void {
  const { width, stageIndex, subStep, stageProgress, lang } = rt;
  const rowY = 110;

  const s1U = stageIndex === 0 ? (subStep === 2 ? easeInOutCubic(stageProgress) : 0) : 1;
  const s2U = stageIndex < 1 ? 0 : stageIndex === 1 ? (subStep === 2 ? easeInOutCubic(stageProgress) : 0) : 1;

  if (stageIndex === 0 && subStep === 2 && stageProgress > 0.65) {
    rt.emitMilestone('epi_s1', () => {
      rt.sfx.pair();
      rt.spawnParticles(565, rowY, '#ec4899', 18, 140);
    });
  }
  if (stageIndex === 1 && subStep === 2 && stageProgress > 0.65) {
    rt.emitMilestone('epi_s2', () => {
      rt.sfx.snap();
      rt.spawnParticles(345, rowY, '#f59e0b', 22, 165);
    });
  }
  if (stageIndex === 2 && subStep === 2 && stageProgress > 0.72) {
    rt.emitMilestone('epi_f2_done', () => {
      rt.sfx.complete();
      rt.spawnParticles(575, 245, '#f59e0b', 22, 160);
    });
  }

  // ---------- TOP BAR: PERSISTENT EPISTASIS BIOCHEMICAL MODEL ----------
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, 26, 48, width - 52, 110, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Node 1: Precursor
  ctx.save();
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 52, rowY - 24, 155, 48, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lang === 'en' ? 'Colorless Precursor' : 'Tiền chất trắng', 129, rowY + 4);
  ctx.restore();
  rt.registerHitbox({
    id: 'l7_epi_precursor',
    infoKey: 'epistasis',
    name: { vi: 'Tiền chất không màu', en: 'Colorless Precursor' },
    category: { vi: 'Chuỗi sinh hóa', en: 'Biochemical Pathway' },
    role: {
      vi: 'Chất nền tạo sắc tố lông. Nếu Enzyme C bị thiếu (cc) hoặc bị khóa (do I), lông giữ nguyên màu Trắng.',
      en: 'Pigment precursor. If Enzyme C is absent (cc) or blocked (by I), coat stays White.',
    },
    x: 52,
    y: rowY - 24,
    w: 155,
    h: 48,
    r: 28,
    shape: 'rect',
  });

  // Arrow + Enzyme C
  const blocked = stageIndex >= 1 && s2U > 0.65;
  ctx.save();
  ctx.strokeStyle = blocked ? '#f59e0b' : s1U > 0.5 ? '#ec4899' : '#cbd5e1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(212, rowY);
  ctx.lineTo(486, rowY);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.35 + 0.65 * s1U;
  ctx.fillStyle = blocked ? '#94a3b8' : '#db2777';
  drawRoundedRect(ctx, 294, rowY - 15, 112, 30, 9);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Enzyme C (Gene C)', 350, rowY + 4);
  ctx.restore();
  rt.registerHitbox({
    id: 'l7_epi_enzc',
    infoKey: 'epistasis',
    name: { vi: 'Enzyme C (Sản phẩm của Gene C)', en: 'Enzyme C (from Gene C)' },
    category: { vi: 'Bước tạo sắc tố', en: 'Pigment Catalyst' },
    role: {
      vi: 'Xúc tác tạo sắc tố lông Màu. Khi không có chất ức chế (kiểu gene iiC_), Enzyme C hoạt động tự do tạo lông Màu.',
      en: 'Catalyzes coat pigment synthesis. Unblocked in iiC_, it yields Colored coat.',
    },
    x: 294,
    y: rowY - 15,
    w: 112,
    h: 30,
    r: 26,
    shape: 'rect',
  });

  // Inhibitor Lock from Gene I in Stage 2 & 3!
  if (stageIndex >= 1) {
    const lockPos = quadBezier(480, 48, 420, 62, 350, 74, s2U);
    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, lockPos.x - 86, lockPos.y - 14, 172, 26, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 10.2px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en' ? '🔒 Inhibitor I blocks Enzyme C' : '🔒 Chất ức chế I khóa Enzyme C',
      lockPos.x,
      lockPos.y + 3
    );
    ctx.restore();
    rt.registerHitbox({
      id: 'l7_epi_i',
      infoKey: 'epistasis',
      name: { vi: 'Gene át chế I (Khóa Enzyme C)', en: 'Epistatic Inhibitor I' },
      category: { vi: 'Tương tác Át chế trội', en: 'Dominant Epistasis' },
      role: {
        vi: 'Khi có allele trội I (II hoặc Ii), chất ức chế khóa chặt Enzyme C làm cả kiểu gene có C (I_C_) cũng hóa Trắng!',
        en: 'Dominant allele I blocks Enzyme C so even I_C_ genotypes become White!',
      },
      x: lockPos.x - 86,
      y: lockPos.y - 14,
      w: 172,
      h: 26,
      r: 28,
      shape: 'rect',
    });
  }

  // Node 2: Pigment Output
  const coloredNow = stageIndex === 0 && s1U > 0.6;
  ctx.save();
  ctx.fillStyle = coloredNow ? '#fdf2f8' : '#f8fafc';
  ctx.strokeStyle = coloredNow ? '#ec4899' : '#94a3b8';
  ctx.lineWidth = 2.4;
  drawRoundedRect(ctx, 492, rowY - 26, 206, 52, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = coloredNow ? '#be185d' : '#475569';
  ctx.font = '900 11.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    stageIndex === 0
      ? coloredNow
        ? lang === 'en'
          ? '🎨 Colored Pigment (if no I)'
          : '🎨 Sắc tố Màu (khi không bị I khóa)'
        : lang === 'en'
        ? 'Waiting for Gene C...'
        : 'Chờ Enzyme C...'
      : lang === 'en'
      ? 'With I: Blocked → White! (Only iiC_ Colored)'
      : 'Nếu có I: Bị khóa → Trắng! (Chỉ iiC_ có Màu)',
    595,
    rowY + 4
  );
  ctx.restore();

  // ---------- BOTTOM AREA ----------
  if (stageIndex === 0) {
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, 26, 170, width - 52, 152, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.font = '900 12.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en' ? 'STAGE 1 CONCLUSION: WHAT GENE C DOES ALONE' : 'KẾT LUẬN BƯỚC 1: VAI TRÒ CỦA GENE TẠO MÀU (C)',
      width / 2,
      196
    );
    [
      {
        x: 52,
        t: lang === 'en' ? 'Allele C present (CC / Cc)' : 'Có allele trội C (CC hoặc Cc)',
        d: lang === 'en' ? 'Makes Enzyme C → converts precursor to Pigment.' : 'Tạo Enzyme C → chuyển tiền chất thành sắc tố Màu.',
        c: '#f472b6',
      },
      {
        x: 396,
        t: lang === 'en' ? 'Homozygous cc (No C)' : 'Đồng hợp lặn cc (Không có C)',
        d: lang === 'en' ? 'No Enzyme C → coat stays White regardless of I.' : 'Không có Enzyme C → lông luôn Trắng dù I thế nào.',
        c: '#94a3b8',
      },
    ].forEach((b) => {
      ctx.fillStyle = '#1e293b';
      drawRoundedRect(ctx, b.x, 214, 312, 86, 12);
      ctx.fill();
      ctx.fillStyle = b.c;
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(b.t, b.x + 16, 240);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 11px Nunito, Inter, sans-serif';
      ctx.fillText(b.d, b.x + 16, 268);
    });
    ctx.restore();
    return;
  }

  const epiCases = [
    {
      geno: 'I_C_',
      f2Count: 9,
      statusVi: 'Có C nhưng bị I khóa 🔒',
      statusEn: 'Has C, blocked by I 🔒',
      outVi: '⚪ Lông Trắng',
      outEn: '⚪ White',
      colored: false,
      col: '#94a3b8',
      roleVi: 'Dù có gene C nhưng allele át chế trội I tiết chất ức chế khóa Enzyme C → Lông Trắng (9/16 F₂).',
    },
    {
      geno: 'I_cc',
      f2Count: 3,
      statusVi: 'Không có C (lại có I)',
      statusEn: 'No C (and has I)',
      outVi: '⚪ Lông Trắng',
      outEn: '⚪ White',
      colored: false,
      col: '#94a3b8',
      roleVi: 'Không có Enzyme C nên không tạo được sắc tố → Lông Trắng (3/16 F₂).',
    },
    {
      geno: 'iiC_',
      f2Count: 3,
      statusVi: 'Có C, KHÔNG có I 🔓',
      statusEn: 'Has C, NO inhibitor I 🔓',
      outVi: '🎨 Lông Màu',
      outEn: '🎨 Colored',
      colored: true,
      col: '#ec4899',
      roleVi: 'Đồng hợp lặn ii không tạo chất ức chế, Enzyme C hoạt động tự do tạo sắc tố → Lông Màu (3/16 F₂).',
    },
    {
      geno: 'iicc',
      f2Count: 1,
      statusVi: 'Không có cả I lẫn C',
      statusEn: 'Lacks both I and C',
      outVi: '⚪ Lông Trắng',
      outEn: '⚪ White',
      colored: false,
      col: '#94a3b8',
      roleVi: 'Không có Enzyme C tạo sắc tố → Lông Trắng (1/16 F₂).',
    },
  ];

  if (stageIndex === 1) {
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, 26, 170, width - 52, 152, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = '900 12px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en'
        ? 'STAGE 2: TESTING ALL 4 GENOTYPE COMBINATIONS WITH GENE I'
        : 'BƯỚC 2: THỬ CẢ 4 NHÓM KIỂU GENE KHI CÓ GENE ÁT CHẾ I',
      width / 2,
      194
    );
    ctx.restore();

    epiCases.forEach((c, idx) => {
      const revealU = subStep === 1 ? 0.35 : Math.max(0, Math.min(1, (stageProgress - idx * 0.18) / 0.25));
      const cw = 158;
      const cx = 46 + idx * 170;
      const cy = 212;
      drawGenotypeCaseCard(
        ctx,
        cx,
        cy,
        cw,
        66,
        c.geno,
        lang === 'en' ? c.statusEn : c.statusVi,
        lang === 'en' ? c.outEn : c.outVi,
        c.colored,
        c.col,
        0.25 + 0.75 * revealU
      );
      rt.registerHitbox({
        id: `l7_epi_case_${idx}`,
        infoKey: 'epistasis',
        name: { vi: `Kiểu gene ${c.geno} → ${c.outVi}`, en: `${c.geno} → ${c.outEn}` },
        category: { vi: 'Kiểm tra Át chế', en: 'Epistasis Genotype Test' },
        role: { vi: c.roleVi, en: c.statusEn },
        x: cx,
        y: cy,
        w: cw,
        h: 66,
        r: 28,
        shape: 'rect',
      });
    });

    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '800 10.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      lang === 'en'
        ? 'Notice: Only iiC_ escapes inhibition I and expresses Color; the other 3 groups all yield White!'
        : 'Nhận xét: Chỉ duy nhất nhóm iiC_ thoát khỏi chất ức chế I nên có Lông Màu; 3 nhóm còn lại đều Trắng!',
      width / 2,
      302
    );
    ctx.restore();
    return;
  }

  // Stage 3: Merge the 4 exact genotype cards into 13 White : 3 Colored
  const mergeU = subStep === 2 ? easeInOutCubic(Math.min(1, stageProgress * 1.15)) : 0;

  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, 26, 168, width - 52, 160, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 11.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'en'
      ? 'STAGE 3: ASSIGN F₂ COUNTS (9 : 3 : 3 : 1) → MERGE INTO 13 WHITE : 3 COLORED'
      : 'BƯỚC 3: GẮN TỈ LỆ F₂ (IiCc × IiCc = 9 : 3 : 3 : 1) VÀO 4 NHÓM TRÊN → GOM MÀU',
    width / 2,
    190
  );
  ctx.restore();

  epiCases.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 44 + col * 164;
    const cy = 204 + row * 60;
    const labelStr = `${c.f2Count}/16 ${c.geno}`;
    drawGenotypeCaseCard(
      ctx,
      cx,
      cy,
      154,
      54,
      labelStr,
      lang === 'en' ? c.statusEn : c.statusVi,
      lang === 'en' ? c.outEn : c.outVi,
      c.colored,
      c.col,
      1
    );
    rt.registerHitbox({
      id: `l7_epi_s3_case_${idx}`,
      infoKey: 'epistasis',
      name: { vi: `${labelStr} → ${c.outVi}`, en: `${labelStr} → ${c.outEn}` },
      category: { vi: 'Nhóm F₂ từ Bước 2', en: 'F₂ Group from Stage 2' },
      role: { vi: c.roleVi, en: c.statusEn },
      x: cx,
      y: cy,
      w: 154,
      h: 54,
      r: 24,
      shape: 'rect',
    });
  });

  // Connectors
  ctx.save();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(202, 224);
  ctx.lineTo(432, 228);
  ctx.moveTo(364, 224);
  ctx.lineTo(432, 228);
  ctx.moveTo(364, 286);
  ctx.lineTo(432, 228);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(202, 290);
  ctx.lineTo(432, 290);
  ctx.stroke();
  ctx.restore();

  // Right merged summary boxes
  const sumAlpha = subStep === 1 ? 0.35 : 0.35 + 0.65 * mergeU;
  const totalF2Epi = rt.mode === 'formula' && typeof rt.params?.totalF2 === 'number' ? rt.params.totalF2 : 320;
  const f2EpiScale = rt.mode === 'formula' ? Math.max(0.12, Math.min(1, totalF2Epi / 1600)) : 1;
  const whiteEpiPlants = Math.round((totalF2Epi * 13) / 16);
  const colorEpiPlants = totalF2Epi - whiteEpiPlants;

  ctx.save();
  ctx.globalAlpha = sumAlpha;
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.2;
  drawRoundedRect(ctx, 434, 204, 282, 54, 12);
  ctx.fill();
  ctx.stroke();
  if (rt.mode === 'formula') {
    ctx.fillStyle = 'rgba(226, 232, 240, 0.24)';
    drawRoundedRect(ctx, 436, 206, Math.max(10, 278 * f2EpiScale), 50, 10);
    ctx.fill();
  }
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 12.8px Nunito, Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    rt.mode === 'formula'
      ? `13/16 ${lang === 'en' ? 'WHITE' : 'LÔNG TRẮNG'} = ${whiteEpiPlants.toLocaleString()}`
      : '13/16 LÔNG TRẮNG (81,25%)',
    450,
    224
  );
  ctx.fillStyle = '#fde047';
  ctx.font = '800 10.5px Nunito, Inter, sans-serif';
  ctx.fillText('= 9 I_C_ + 3 I_cc + 1 iicc', 450, 241);
  if (rt.mode === 'formula') {
    const weDots = Math.max(1, Math.min(18, Math.round((whiteEpiPlants / 1300) * 18)));
    for (let d = 0; d < weDots; d++) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(452 + d * 13.5, 252, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#831843';
  ctx.strokeStyle = '#ec4899';
  drawRoundedRect(ctx, 434, 264, 282, 54, 12);
  ctx.fill();
  ctx.stroke();
  if (rt.mode === 'formula') {
    ctx.fillStyle = 'rgba(236, 72, 153, 0.35)';
    drawRoundedRect(ctx, 436, 266, Math.max(10, 278 * f2EpiScale * (3 / 13)), 50, 10);
    ctx.fill();
  }
  ctx.fillStyle = '#fbcfe8';
  ctx.font = '900 12.8px Nunito, Inter, sans-serif';
  ctx.fillText(
    rt.mode === 'formula'
      ? `3/16 ${lang === 'en' ? 'COLORED' : 'LÔNG MÀU'} = ${colorEpiPlants.toLocaleString()}`
      : '3/16 LÔNG MÀU (18,75%)',
    450,
    284
  );
  ctx.fillStyle = '#f9a8d4';
  ctx.font = '800 10.5px Nunito, Inter, sans-serif';
  ctx.fillText(lang === 'en' ? '= 3 iiC_ (unblocked by I)' : '= 3 iiC_ (không có I khóa C)', 450, 301);
  if (rt.mode === 'formula') {
    const ceDots = Math.max(1, Math.min(18, Math.round((colorEpiPlants / 1300) * 18)));
    for (let d = 0; d < ceDots; d++) {
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(452 + d * 13.5, 312, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  rt.registerHitbox({
    id: 'l7_epi_s3_white_sum',
    infoKey: 'epistasis',
    name: { vi: 'Tổng hợp Lông Trắng: 9 + 3 + 1 = 13/16', en: 'White Coat Total: 13/16' },
    category: { vi: 'Kết quả F₂ Át chế', en: 'Epistasis F₂ Result' },
    role: {
      vi: '9 I_C_ (bị I át chế) + 3 I_cc + 1 iicc (thiếu C) đều có lông Trắng → cộng lại bằng 13/16.',
      en: '9 I_C_ (masked by I) + 3 I_cc + 1 iicc (no C) all stay White → 13/16 total.',
    },
    x: 434,
    y: 204,
    w: 282,
    h: 54,
    r: 30,
    shape: 'rect',
  });
  rt.registerHitbox({
    id: 'l7_epi_s3_color_sum',
    infoKey: 'epistasis',
    name: { vi: 'Tổng hợp Lông Màu: 3/16 (iiC_)', en: 'Colored Coat Total: 3/16 (iiC_)' },
    category: { vi: 'Kết quả F₂ Át chế', en: 'Epistasis F₂ Result' },
    role: {
      vi: 'Chỉ duy nhất 3/16 iiC_ có Enzyme C hoạt động mà không bị chất ức chế I khóa → biểu hiện Lông Màu.',
      en: 'Only 3/16 iiC_ have active Enzyme C with no inhibitor I → Colored coat.',
    },
    x: 434,
    y: 264,
    w: 282,
    h: 54,
    r: 30,
    shape: 'rect',
  });
}

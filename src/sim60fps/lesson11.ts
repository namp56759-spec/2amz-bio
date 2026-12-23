import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

type TechVariant = 'insulin_ecoli' | 'bt_plant';

function drawScissors(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  snipPhase: number,
  color = '#ef4444'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const spread = 0.28 * Math.abs(Math.cos(snipPhase * Math.PI * 2));

  // Blade 1
  ctx.save();
  ctx.rotate(-spread);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(17, -3);
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.arc(-8, -5, 4.8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Blade 2
  ctx.save();
  ctx.rotate(spread);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(17, 3);
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.arc(-8, 5, 4.8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPlasmidRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  openGapRad: number,
  opts?: {
    hasGene?: boolean;
    geneLabel?: string;
    highlightMarker?: boolean;
    weldGlow?: number;
    hideLabels?: boolean;
  }
): void {
  ctx.save();
  ctx.translate(cx, cy);

  const halfGap = openGapRad / 2;
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = Math.max(4.5, r * 0.16);
  ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.arc(0, 0, r, halfGap, Math.PI * 2 - halfGap);
  ctx.stroke();

  // Marker gene (Antibiotic resistance) on left arc
  ctx.strokeStyle = opts?.highlightMarker ? '#16a34a' : '#22c55e';
  ctx.lineWidth = Math.max(5.5, r * 0.18);
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI * 0.78, Math.PI * 1.22);
  ctx.stroke();

  if (!opts?.hideLabels) {
    ctx.fillStyle = '#15803d';
    ctx.font = '900 9px Nunito, Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('Marker', -r - 8, 0);
  }

  // Origin of Replication (Ori)
  ctx.strokeStyle = '#8b5cf6';
  ctx.lineWidth = Math.max(4.5, r * 0.16);
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI * 1.42, Math.PI * 1.62);
  ctx.stroke();
  if (!opts?.hideLabels) {
    ctx.fillStyle = '#6d28d9';
    ctx.font = '800 8.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Ori', 0, -r - 10);
  }

  // Sticky-end staggered overhang tabs when cut open
  if (openGapRad > 0.1) {
    const topA = -halfGap;
    const botA = halfGap;
    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, Math.cos(topA) * (r - 5) - 5, Math.sin(topA) * (r - 5) - 9, 16, 10, 3);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, Math.cos(botA) * (r - 5) - 5, Math.sin(botA) * (r - 5) - 1, 16, 10, 3);
    ctx.fill();
    ctx.stroke();
  }

  // Inserted recombinant gene arc on right side
  if (opts?.hasGene) {
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = Math.max(6, r * 0.2);
    ctx.beginPath();
    ctx.arc(0, 0, r, -0.45, 0.45);
    ctx.stroke();

    if (opts.weldGlow && opts.weldGlow > 0.1) {
      [-0.45, 0.45].forEach((a) => {
        ctx.fillStyle = `rgba(250, 204, 21, ${0.4 + 0.5 * opts.weldGlow!})`;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 7, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    if (opts.geneLabel && !opts?.hideLabels) {
      ctx.fillStyle = '#b45309';
      ctx.font = '900 9.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(opts.geneLabel, r + 9, 0);
    }
  }

  ctx.restore();
}

function drawEcoliCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  opts?: {
    hasRecombinant?: boolean;
    poreOpen?: number;
    dead?: boolean;
    shield?: boolean;
    glow?: boolean;
    scale?: number;
  }
): void {
  const sc = opts?.scale ?? 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);

  if (opts?.dead) {
    ctx.globalAlpha = 0.45;
  }

  if (opts?.shield) {
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.55)';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, -w / 2 - 5, -h / 2 - 5, w + 10, h + 10, h / 2 + 5);
    ctx.stroke();
  }

  if (opts?.glow) {
    ctx.shadowColor = 'rgba(34, 197, 94, 0.45)';
    ctx.shadowBlur = 10;
  }

  ctx.fillStyle = opts?.dead ? '#fee2e2' : '#dcfce7';
  ctx.strokeStyle = opts?.dead ? '#ef4444' : '#16a34a';
  ctx.lineWidth = 2.4;
  if (opts?.poreOpen && opts.poreOpen > 0.1) {
    ctx.setLineDash([10, 5 * opts.poreOpen]);
  }
  drawRoundedRect(ctx, -w / 2, -h / 2, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.shadowColor = 'transparent';

  // Host chromosome tangle
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-w * 0.28, -h * 0.14);
  ctx.bezierCurveTo(-w * 0.08, -h * 0.28, -w * 0.32, h * 0.22, -w * 0.06, h * 0.16);
  ctx.stroke();

  if (opts?.hasRecombinant) {
    drawPlasmidRing(ctx, w * 0.18, 0, Math.min(13, h * 0.26), 0, {
      hasGene: true,
      highlightMarker: true,
      hideLabels: true,
    });
  }

  if (opts?.dead) {
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(12, 12);
    ctx.moveTo(12, -12);
    ctx.lineTo(-12, 12);
    ctx.stroke();
  }
  ctx.restore();
}

export const SIM_LESSON_11: SimLessonModule = {
  namespace: 'SIM_LESSON_11',
  simType: 'gene_tech_process',
  title: {
    vi: '🧪 Bài 11: Quy trình Công nghệ gene (60fps)',
    en: '🧪 Lesson 11: Genetic Engineering Process (60fps)',
  },
  variantLabel: { vi: 'Chọn đối tượng chuyển gene:', en: 'Target System:' },
  variants: [
    { id: 'insulin_ecoli', label: { vi: 'Gene Insulin → Vi khuẩn E. coli (Plasmid)', en: 'Insulin Gene → E. coli (Plasmid)' }, color: '#0284c7' },
    { id: 'bt_plant', label: { vi: 'Gene kháng sâu Bt → Cây trồng (Ti-Plasmid)', en: 'Bt Gene → Crops (Ti-Plasmid)' }, color: '#16a34a' },
  ],
  stages: [
    {
      id: 'l11_s1',
      title: {
        vi: 'Giai đoạn 1: Cơ chế cắt lệch bậc thang của Restrictase (G↓AATTC) tạo Đầu dính',
        en: 'Stage 1: Staggered Restrictase Cutting (G↓AATTC) Creating Sticky Ends',
      },
      prepPrompt: {
        vi: 'Chọn hệ chuyển gene phía trên rồi kéo Enzyme Cắt Giới Hạn (Restrictase EcoRI) vào khung để xem cận cảnh nhát cắt.',
        en: 'Pick a target system above and drag Restrictase (EcoRI) into the zone to watch the staggered molecular cut.',
      },
      animPrompt: {
        vi: 'Xem cận cảnh bên dưới: EcoRI cắt mạch trên giữa G↓A và cắt mạch dưới lệch sang giữa A↑G, rồi tách liên kết H để lộ 2 đầu dính bậc thang khớp nhau!',
        en: 'Look at the molecular zoom below: EcoRI snips the top strand at G↓A and bottom strand at A↑G, unzipping H-bonds into matching sticky ends!',
      },
      summaryTitle: {
        vi: 'Đã cắt xong Plasmid & Gene bằng CÙNG 1 Restrictase!',
        en: 'Plasmid & Target Gene Cut with Matching Sticky Ends!',
      },
      summaryDesc: {
        vi: 'Vì cắt lệch trên 2 mạch tại cùng trình tự G↓AATTC nên đầu dính A-A-T-T của plasmid và đầu dính T-T-A-A của gene sẽ bắt cặp khít với nhau.',
        en: 'Staggered cuts at G↓AATTC produce single-stranded overhangs (AATT vs TTAA) that anneal complementarily.',
      },
      durationSec: 5.2,
      trayItems: [
        {
          id: 'restrictase_cut',
          icon: '✂️',
          name: { vi: 'Enzyme Cắt Giới Hạn (EcoRI)', en: 'Restriction Enzyme (EcoRI)' },
          roleBadge: { vi: 'Cắt lệch bậc thang', en: 'Staggered Cut' },
          desc: {
            vi: 'Nhận biết trình tự đối xứng G↓AATTC trên cả Plasmid & DNA cho, cắt lệch 2 mạch tạo đầu dính bổ sung.',
            en: 'Recognizes palindromic G↓AATTC on both plasmid & donor DNA and makes staggered cuts for sticky ends.',
          },
          color: '#ef4444',
        },
      ],
      dropZones: [
        {
          id: 'l11_s1_zone',
          x: 185,
          y: 90,
          w: 390,
          h: 120,
          label: { vi: 'Thả Enzyme Restrictase cắt Plasmid & Gene tại đây', en: 'Drop Restrictase to perform staggered cut' },
          accentColor: '#ef4444',
        },
      ],
    },
    {
      id: 'l11_s2',
      title: {
        vi: 'Giai đoạn 2: Lắp ghép Đầu dính & DNA Ligase hàn kín tạo DNA Tái tổ hợp',
        en: 'Stage 2: Sticky-End Annealing & DNA Ligase Sealing Recombinant DNA',
      },
      prepPrompt: {
        vi: 'Kéo Enzyme nối DNA Ligase vào giữa để lắp đoạn gene vào plasmid và hàn kín liên kết cộng hóa trị.',
        en: 'Drag DNA Ligase into the center to insert the target gene and seal covalent bonds.',
      },
      animPrompt: {
        vi: 'Đầu dính bổ sung tự bắt cặp (liên kết H), sau đó DNA Ligase tới hàn kín khung đường-phosphate tạo vòng DNA tái tổ hợp bền vững!',
        en: 'Sticky ends anneal via H-bonds, then DNA Ligase seals phosphodiester backbones to form stable recombinant DNA!',
      },
      summaryTitle: {
        vi: 'Đã tổng hợp thành công phân tử DNA Tái tổ hợp!',
        en: 'Recombinant DNA Molecule Sealed!',
      },
      summaryDesc: {
        vi: 'Phân tử DNA tái tổ hợp chứa cả điểm khởi đầu nhân đôi (Ori), gene đánh dấu (Marker) và gene mục tiêu.',
        en: 'The recombinant plasmid contains Origin of Replication (Ori), selection Marker, and the inserted target gene.',
      },
      durationSec: 4.6,
      trayItems: [
        {
          id: 'ligase_weld',
          icon: '🔗',
          name: { vi: 'Enzyme nối DNA Ligase', en: 'DNA Ligase Enzyme' },
          roleBadge: { vi: 'Hàn liên kết cộng hóa trị', en: 'Phosphodiester Seal' },
          desc: {
            vi: 'Nối liền khung đường-phosphate giữa plasmid và đoạn gene ngoại lai tạo vòng DNA tái tổ hợp khép kín.',
            en: 'Forms covalent phosphodiester bonds sealing the target gene into the plasmid vector.',
          },
          color: '#f59e0b',
        },
      ],
      dropZones: [
        {
          id: 'l11_s2_zone',
          x: 260,
          y: 94,
          w: 240,
          h: 122,
          label: { vi: 'Thả DNA Ligase tạo DNA Tái tổ hợp', en: 'Drop DNA Ligase to seal DNA' },
          accentColor: '#f59e0b',
        },
      ],
    },
    {
      id: 'l11_s3',
      title: {
        vi: 'Giai đoạn 3: 3 Buồng liên hoàn — Biến nạp → Chọn lọc (Ampicillin) → Nhân dòng thu Sản phẩm',
        en: 'Stage 3: Transformation → Antibiotic Selection → Clonal Harvest',
      },
      prepPrompt: {
        vi: 'Kéo Quy trình Biến nạp – Chọn lọc – Nhân dòng vào khung bên phải để theo dõi đường đi từ tế bào nhận đến sản phẩm cuối.',
        en: 'Drag Transformation, Selection & Cloning into the right zone to trace cells from uptake through harvest.',
      },
      animPrompt: {
        vi: 'Theo dõi 3 buồng: (A) CaCl₂/xung điện đưa Plasmid vào tế bào; (B) Đĩa kháng sinh loại bỏ tế bào không có Marker; (C) Nhân dòng 1→2→4 tiết sản phẩm!',
        en: 'Follow 3 chambers: (A) CaCl₂/shock transformation; (B) Antibiotic dish eliminates cells lacking Marker; (C) Clones divide 1→2→4 & secrete product!',
      },
      summaryTitle: {
        vi: 'Hoàn tất trọn vẹn quy trình 4 bước Công nghệ gene!',
        en: 'Complete Genetic Engineering Pipeline Done!',
      },
      summaryDesc: {
        vi: 'Bấm Tạm dừng và chạm vào từng buồng (Biến nạp, Đĩa chọn lọc Ampicillin, Bình nhân dòng & Thu sản phẩm) để soi chi tiết.',
        en: 'Pause anytime and click any chamber (Transformation, Selection Dish, Cloning & Harvest) to inspect details.',
      },
      durationSec: 6.0,
      trayItems: [
        {
          id: 'transform_clone',
          icon: '⚡',
          name: { vi: 'Biến nạp → Chọn lọc → Nhân dòng', en: 'Transform → Select → Clone' },
          roleBadge: { vi: '3 bước chuyển & thu', en: 'Deliver, Screen & Harvest' },
          desc: {
            vi: 'Dùng CaCl₂ đưa DNA tái tổ hợp vào tế bào, sàng lọc trên đĩa kháng sinh bằng Marker rồi nhân bản thu protein.',
            en: 'Uses CaCl₂ for transformation, antibiotic dish screening via Marker, and cloning to harvest protein.',
          },
          color: '#10b981',
        },
      ],
      dropZones: [
        {
          id: 'l11_s3_zone',
          x: 240,
          y: 88,
          w: 480,
          h: 185,
          label: { vi: 'Thả Biến nạp, Chọn lọc & Nhân dòng tại đây', en: 'Drop Transformation, Selection & Cloning here' },
          accentColor: '#10b981',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (_w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'EcoRI', col: '#ef4444', fg: '#ffffff', key: 'restrictase' },
      { lbl: 'Ligase', col: '#f59e0b', fg: '#0f172a', key: 'ligase' },
      { lbl: 'Plasmid', col: '#0284c7', fg: '#ffffff', key: 'plasmid' },
      { lbl: 'CaCl₂', col: '#10b981', fg: '#ffffff', key: 'host_ecoli' },
      { lbl: 'Ampᴿ', col: '#22c55e', fg: '#ffffff', key: 'recombinant_dna' },
    ];
    return items.map((it, i) => ({
      id: `l11_brown_${i}`,
      x: 75 + i * 150,
      y: i % 2 === 0 ? 22 : h - 22,
      vx: (i % 2 === 0 ? 1 : -1) * 13,
      vy: (i % 2 === 0 ? 1 : -1) * 6,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: 13,
      phase: i * 1.15,
      infoKey: it.key,
      inspectName: {
        vi:
          it.lbl === 'EcoRI'
            ? 'Enzyme cắt giới hạn (EcoRI)'
            : it.lbl === 'Ligase'
            ? 'Enzyme nối (DNA Ligase)'
            : it.lbl === 'Plasmid'
            ? 'Thể truyền Plasmid'
            : it.lbl === 'CaCl₂'
            ? 'Muối CaCl₂ / Xung điện'
            : 'Gene đánh dấu (Marker Ampᴿ)',
        en:
          it.lbl === 'EcoRI'
            ? 'Restriction Enzyme (EcoRI)'
            : it.lbl === 'Ligase'
            ? 'DNA Ligase'
            : it.lbl === 'Plasmid'
            ? 'Plasmid Vector'
            : it.lbl === 'CaCl₂'
            ? 'CaCl₂ / Electroporation'
            : 'Selection Marker (Ampᴿ)',
      },
      inspectCategory: { vi: 'Công cụ Công nghệ gene', en: 'Genetic Engineering Tool' },
      inspectRole: {
        vi:
          it.lbl === 'EcoRI'
            ? 'Cắt lệch cả plasmid và DNA cho tại đúng trình tự G↓AATTC để tạo đầu dính bổ sung.'
            : it.lbl === 'Ligase'
            ? 'Xúc tác tạo liên kết phosphodiester hàn kín đoạn gene vào plasmid thành DNA tái tổ hợp.'
            : it.lbl === 'Plasmid'
            ? 'Phân tử DNA vòng nhỏ trong vi khuẩn có Ori tự nhân đôi và Marker chọn lọc.'
            : it.lbl === 'CaCl₂'
            ? 'Làm dãn màng tế bào nhận giúp DNA tái tổ hợp chui qua trong bước biến nạp.'
            : 'Giúp vi khuẩn mang plasmid sống sót trên môi trường chứa kháng sinh Ampicillin để chọn lọc.',
        en: 'Core molecular tool in the 4-step recombinant DNA engineering workflow.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang, globalTime } = rt;
    const sc: TechVariant = variantId === 'bt_plant' ? 'bt_plant' : 'insulin_ecoli';
    const geneName = sc === 'insulin_ecoli' ? (lang === 'en' ? 'Insulin Gene' : 'Gene Insulin') : lang === 'en' ? 'Bt Cry Gene' : 'Gene Bt';
    const vectorName = sc === 'insulin_ecoli' ? 'Plasmid' : 'Ti-Plasmid';

    // =========================================================================
    // STAGE 1: MACRO CUT + DETAILED STAGGERED MOLECULAR ZOOM (G↓AATTC / CTTAA↑G)
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const macroCutU = subStep === 2 ? Math.min(1, p1 / 0.55) : 0;
      const zoomSnipU = subStep === 2 ? Math.max(0, Math.min(1, (p1 - 0.12) / 0.45)) : 0;
      const zoomSplitU = subStep === 2 ? Math.max(0, Math.min(1, (p1 - 0.54) / 0.42)) : 0;

      if (subStep === 2 && stageProgress > 0.35) {
        rt.emitMilestone(`l11_s1_snip_${sc}`, () => {
          rt.sfx.snap();
          rt.spawnParticles(282, 232, '#ef4444', 12, 100);
          rt.spawnParticles(478, 286, '#ef4444', 12, 100);
        });
      }
      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l11_s1_sticky_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(380, 260, '#facc15', 16, 120);
        });
      }

      // Top Guide Banner
      ctx.save();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.94)';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 26, 12, width - 52, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 10.8px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        subStep === 1
          ? lang === 'en'
            ? 'Drop EcoRI Restrictase below to watch HOW staggered cutting creates complementary sticky ends'
            : 'Kéo thả Enzyme Cắt Giới Hạn (EcoRI) vào khung để xem CƠ CHẾ CẮT LỆCH 2 MẠCH tạo đầu dính bổ sung'
          : lang === 'en'
          ? 'Step 1: Top shows Plasmid & Gene separation; Bottom zooms in on EcoRI staggered cut (G↓AATTC)'
          : 'Bước 1: Trên là cắt tách Plasmid & Gene; Dưới là CẬN CẢNH cơ chế cắt lệch bậc thang của EcoRI (G↓AATTC)',
        width / 2,
        25
      );
      ctx.restore();

      if (subStep === 2) {
        // ---- TOP MACRO ROW (y: 44..186) ----
        // Left: Plasmid
        ctx.save();
        ctx.fillStyle = 'rgba(240, 249, 255, 0.94)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, 26, 44, 340, 140, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0369a1';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`1. ${vectorName}`, 40, 63);
        ctx.restore();

        const openGap = macroCutU > 0.5 ? ((macroCutU - 0.5) / 0.5) * 0.72 : 0;
        drawPlasmidRing(ctx, 166, 118, 42, openGap, { highlightMarker: true });
        drawScissors(ctx, 266 - 48 * Math.min(1, macroCutU / 0.55), 118, Math.PI, macroCutU * 3, '#ef4444');
        ctx.save();
        ctx.fillStyle = '#b45309';
        ctx.font = '800 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          openGap > 0.2 ? (lang === 'en' ? 'Opened at G↓AATTC' : 'Cắt mở vòng tại G↓AATTC') : 'EcoRI site',
          232,
          156
        );
        ctx.restore();

        // Right: Donor DNA + Target Gene
        ctx.save();
        ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, 394, 44, 340, 140, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b45309';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`2. ${lang === 'en' ? 'Donor DNA' : 'DNA Tế bào cho'}: ${geneName}`, 408, 63);
        ctx.restore();

        const drift = macroCutU > 0.55 ? ((macroCutU - 0.55) / 0.45) * 24 : 0;
        ctx.save();
        ctx.globalAlpha = Math.max(0.25, 1 - drift / 34);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(418 - drift, 120);
        ctx.lineTo(476 - drift, 120);
        ctx.moveTo(652 + drift, 120);
        ctx.lineTo(710 + drift, 120);
        ctx.stroke();
        ctx.restore();

        // Target gene bar
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(492, 120);
        ctx.lineTo(636, 120);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(geneName, 564, 98);
        ctx.restore();

        const scY = 74 + 42 * Math.min(1, macroCutU / 0.55);
        drawScissors(ctx, 484, scY, Math.PI / 2, macroCutU * 3, '#ef4444');
        drawScissors(ctx, 644, scY, Math.PI / 2, macroCutU * 3, '#ef4444');

        // ---- BOTTOM MOLECULAR ZOOM: HOW EcoRI CUTS TWO DNA STRANDS STAGGERED ----
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 26, 194, width - 52, 134, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#facc15';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          lang === 'en'
            ? '🔍 MOLECULAR ZOOM: HOW EcoRI MAKES A STAGGERED CUT (5’-G↓AATTC-3’)'
            : '🔍 CẬN CẢNH CƠ CHẾ CẮT: EcoRI CẮT LỆCH TRÊN HAI MẠCH DNA (5’-G↓AATTC-3’)',
          width / 2,
          213
        );
        ctx.restore();

        // 8 base pairs centered at x = 380, spacing = 46px:
        // Left of top cut (idx 0,1): T, G | Right of top cut (idx 2..7): A, A, T, T, C, A
        // Bottom strand cut is between idx 5 (A) and idx 6 (G):
        // Left piece keeps Top[0..1] + Bottom[0..5] -> Bottom overhang 3'-CTTAA!
        // Right piece keeps Top[2..7] + Bottom[6..7] -> Top overhang 5'-AATTC!
        const topBases = ['C', 'G', 'A', 'A', 'T', 'T', 'C', 'G'];
        const botBases = ['G', 'C', 'T', 'T', 'A', 'A', 'G', 'C'];
        const spacing = 44;
        const startX = 380 - 3.5 * spacing;
        const splitShift = 38 * zoomSplitU;

        const topY = 244;
        const botY = 286;

        // Backbones (split at top between idx 1 & 2, at bottom between idx 5 & 6)
        const xLeftEndTop = startX + 1.45 * spacing - splitShift;
        const xRightStartTop = startX + 1.55 * spacing + splitShift;
        const xLeftEndBot = startX + 5.45 * spacing - splitShift;
        const xRightStartBot = startX + 5.55 * spacing + splitShift;

        ctx.save();
        // Top backbone left & right halves
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(startX - 24 - splitShift, topY);
        ctx.lineTo(xLeftEndTop, topY);
        ctx.moveTo(xRightStartTop, topY);
        ctx.lineTo(startX + 7 * spacing + 24 + splitShift, topY);
        ctx.stroke();

        // Bottom backbone left & right halves
        ctx.strokeStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(startX - 24 - splitShift, botY);
        ctx.lineTo(xLeftEndBot, botY);
        ctx.moveTo(xRightStartBot, botY);
        ctx.lineTo(startX + 7 * spacing + 24 + splitShift, botY);
        ctx.stroke();

        // 5' / 3' labels
        ctx.fillStyle = '#94a3b8';
        ctx.font = '800 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText("5'", startX - 29 - splitShift, topY + 3);
        ctx.fillText("3'", startX - 29 - splitShift, botY + 3);
        ctx.textAlign = 'left';
        ctx.fillText("3'", startX + 7 * spacing + 29 + splitShift, topY + 3);
        ctx.fillText("5'", startX + 7 * spacing + 29 + splitShift, botY + 3);
        ctx.restore();

        // Draw each base pair with left/right separation!
        for (let i = 0; i < 8; i++) {
          const baseX = startX + i * spacing;
          const topShift = i <= 1 ? -splitShift : splitShift;
          const botShift = i <= 5 ? -splitShift : splitShift;
          const tx = baseX + topShift;
          const bx = baseX + botShift;
          const isPal = i >= 1 && i <= 6;

          // Vertical H-bond (breaks smoothly in middle AATT region as pieces separate!)
          if (i <= 1 || i >= 6 || zoomSplitU < 0.35) {
            ctx.save();
            ctx.strokeStyle = isPal ? '#facc15' : '#475569';
            ctx.globalAlpha = i >= 2 && i <= 5 ? Math.max(0, 1 - zoomSplitU * 2.5) : 0.7;
            ctx.lineWidth = 1.6;
            ctx.setLineDash([2.5, 2.5]);
            ctx.beginPath();
            ctx.moveTo(tx, topY + 11);
            ctx.lineTo(bx, botY - 11);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          // Top base pill
          ctx.save();
          ctx.fillStyle = isPal ? (i <= 1 ? '#0284c7' : '#d97706') : '#334155';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          drawRoundedRect(ctx, tx - 11, topY - 10, 22, 20, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 11px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(topBases[i], tx, topY + 0.5);

          // Bottom base pill
          ctx.fillStyle = isPal ? (i <= 5 ? '#0284c7' : '#d97706') : '#334155';
          drawRoundedRect(ctx, bx - 11, botY - 10, 22, 20, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.fillText(botBases[i], bx, botY + 0.5);
          ctx.restore();
        }

        // Zig-zag staggered cut line + Scissors cutting BOTH bonds!
        const cutTopX = startX + 1.5 * spacing;
        const cutBotX = startX + 5.5 * spacing;
        if (zoomSnipU > 0.15) {
          ctx.save();
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.4;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(cutTopX - splitShift * 0.2, topY - 18);
          ctx.lineTo(cutTopX, (topY + botY) / 2);
          ctx.lineTo(cutBotX, (topY + botY) / 2);
          ctx.lineTo(cutBotX + splitShift * 0.2, botY + 18);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          if (zoomSplitU < 0.7) {
            drawScissors(ctx, cutTopX, topY - 12 + 12 * Math.min(1, zoomSnipU), Math.PI / 2, zoomSnipU * 3, '#ef4444');
            drawScissors(ctx, cutBotX, botY + 12 - 12 * Math.min(1, zoomSnipU), -Math.PI / 2, zoomSnipU * 3, '#ef4444');
          }
        }

        // Bottom caption explaining the two overhangs
        ctx.save();
        ctx.fillStyle = zoomSplitU > 0.45 ? '#4ade80' : '#cbd5e1';
        ctx.font = '800 10px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          zoomSplitU > 0.45
            ? lang === 'en'
              ? '✓ Staggered cut complete → Single-stranded overhangs (3’-TTAA-5’ & 5’-AATT-3’) form matching Sticky Ends!'
              : '✓ Cắt lệch hoàn tất → Lộ 2 đầu mạch đơn (3’-TTAA & 5’-AATT) tạo ĐẦU DÍNH bổ sung khớp khít với nhau!'
            : lang === 'en'
            ? 'EcoRI cuts between G and A on BOTH strands (staggered) + unzips middle H-bonds...'
            : 'EcoRI cắt liên kết photphodieste giữa G và A trên CẢ 2 MẠCH rồi tách liên kết H ở giữa...',
          width / 2,
          314
        );
        ctx.restore();

        // Hitboxes Stage 1
        rt.registerHitbox({
          id: 'l11_s1_plasmid',
          infoKey: 'plasmid',
          name: { vi: `Thể truyền ${vectorName} & DNA cho`, en: `${vectorName} & Donor DNA` },
          category: { vi: 'Nguyên liệu ban đầu', en: 'Starting DNA' },
          role: {
            vi: 'Cả hai đều được cắt bằng CÙNG MỘT loại enzyme giới hạn (EcoRI) để tạo hai đầu dính có trình tự nucleotide bổ sung nhau.',
            en: 'Both vector and donor DNA are cut with the exact same restriction enzyme to produce matching sticky ends.',
          },
          x: 26,
          y: 44,
          w: 708,
          h: 140,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l11_s1_zoom',
          infoKey: 'restrictase',
          name: { vi: 'Cơ chế cắt lệch của Enzyme Restrictase (EcoRI)', en: 'Staggered Cut by EcoRI' },
          category: { vi: 'Đầu dính bậc thang', en: 'Sticky-End Mechanism' },
          role: {
            vi: 'EcoRI nhận biết 6 cặp nucleotide đối xứng (5’-GAATTC-3’), cắt lệch giữa G và A trên hai mạch ngược chiều → phá vỡ 4 liên kết H ở giữa để lộ 2 đầu dính (AATT và TTAA).',
            en: 'EcoRI cuts palindromic 5’-GAATTC-3’ asymmetrically between G and A on both strands, exposing complementary 4-nt sticky ends.',
          },
          x: 26,
          y: 194,
          w: 708,
          h: 134,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 2: STICKY-END ANNEALING + DNA LIGASE WELDING RECOMBINANT DNA
    // =========================================================================
    else if (stageIndex === 1) {
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const moveU = subStep === 2 ? Math.min(1, p2 / 0.45) : 0;
      const ligaseU = subStep === 2 ? Math.max(0, Math.min(1, (p2 - 0.42) / 0.36)) : 0;
      const doneU = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p2 - 0.72) / 0.28))) : 0;

      if (subStep === 2 && stageProgress > 0.43) {
        rt.emitMilestone(`l11_s2_anneal_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(380, 154, '#38bdf8', 14, 110);
        });
      }
      if (subStep === 2 && stageProgress > 0.74) {
        rt.emitMilestone(`l11_s2_weld_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(428, 122, '#facc15', 14, 125);
          rt.spawnParticles(428, 186, '#facc15', 14, 125);
        });
      }

      const plasX = subStep === 1 ? 136 : 136 + (380 - 136) * moveU;
      const plasY = 156;
      const genePos =
        subStep === 1
          ? { x: 624, y: 156 }
          : quadBezier(624, 156, 540, 82, 380 + 62, 156, moveU);

      const gapAmt = ligaseU > 0.65 ? Math.max(0, 0.78 * (1 - (ligaseU - 0.65) / 0.35)) : 0.78;
      drawPlasmidRing(ctx, plasX, plasY, 64, gapAmt, {
        hasGene: moveU > 0.92,
        geneLabel: moveU > 0.92 ? geneName : undefined,
        highlightMarker: true,
        weldGlow: ligaseU > 0.65 ? (ligaseU - 0.65) / 0.35 : 0,
      });

      if (moveU <= 0.92) {
        ctx.save();
        ctx.translate(genePos.x, genePos.y);
        ctx.rotate(moveU * (Math.PI / 2));
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-28, 0);
        ctx.lineTo(28, 0);
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(geneName, 0, -18);
        ctx.restore();
      }

      if (subStep === 2) {
        if (moveU > 0.85 && ligaseU < 0.7) {
          ctx.save();
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(426, 120);
          ctx.lineTo(444, 128);
          ctx.moveTo(426, 192);
          ctx.lineTo(444, 184);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        if (ligaseU > 0.02 && ligaseU < 0.98) {
          const topLig = quadBezier(380, 42, 420, 62, 434, 126, Math.min(1, ligaseU / 0.65));
          const botLig = quadBezier(380, 272, 420, 250, 434, 186, Math.min(1, ligaseU / 0.65));
          [topLig, botLig].forEach((lp) => {
            ctx.save();
            ctx.translate(lp.x, lp.y);
            ctx.fillStyle = '#f59e0b';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            drawRoundedRect(ctx, -26, -12, 52, 24, 12);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#0f172a';
            ctx.font = '900 9.5px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🔗 Ligase', 0, 0.5);
            ctx.restore();
          });
        }

        if (doneU > 0.05) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, doneU);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 26, 248, width - 52, 74, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#facc15';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            lang === 'en'
              ? 'RECOMBINANT DNA COMPLETE (H-Bonds → Covalent Phosphodiester Bonds)!'
              : 'HOÀN THÀNH PHÂN TỬ DNA TÁI TỔ HỢP (Bắt cặp H → Nối cộng hóa trị bởi Ligase)!',
            width / 2,
            271
          );
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '700 10.8px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en'
              ? `1. Sticky ends pair via A=T hydrogen bonds   |   2. DNA Ligase seals backbone → Seamless ${vectorName} + ${geneName}`
              : `1. Đầu dính khớp bổ sung theo nguyên tắc A=T, G≡C   |   2. Ligase hàn kín khung đường-phosphate → Vòng ${vectorName} mang ${geneName}`,
            width / 2,
            296
          );
          ctx.restore();
        }
      }

      rt.registerHitbox({
        id: 'l11_s2_recomb',
        infoKey: 'recombinant_dna',
        name: { vi: `DNA Tái tổ hợp (${vectorName} + ${geneName})`, en: `Recombinant DNA (${vectorName} + ${geneName})` },
        category: { vi: 'Phân tử lai', en: 'Chimeric Vector' },
        role: {
          vi: 'Kết hợp giữa vector plasmid và đoạn gene cần chuyển, tạo thành nhờ đầu dính bổ sung và enzyme DNA ligase.',
          en: 'Combines plasmid vector with target gene via sticky-end annealing and ligase sealing.',
        },
        x: plasX - 72,
        y: plasY - 72,
        w: 164,
        h: 144,
        r: 72,
        shape: 'circle',
      });
      rt.registerHitbox({
        id: 'l11_s2_ligase',
        infoKey: 'ligase',
        name: { vi: 'Enzyme nối DNA Ligase', en: 'DNA Ligase' },
        category: { vi: 'Enzyme hàn nối', en: 'Sealing Enzyme' },
        role: {
          vi: 'Tạo liên kết phosphodiester nối liền hai đầu cắt của plasmid và gene mục tiêu để vòng DNA tái tổ hợp không bị đứt rời.',
          en: 'Forms covalent phosphodiester bonds sealing the nicked sugar-phosphate backbones.',
        },
        x: 390,
        y: 80,
        w: 110,
        h: 150,
        r: 45,
        shape: 'rect',
      });
    }

    // =========================================================================
    // STAGE 3: 3 DISTINCT CHAMBERS — TRANSFORMATION -> SELECTION -> CLONING & HARVEST
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const transU = subStep === 2 ? Math.min(1, p3 / 0.34) : 0;
      const selectMoveU = subStep === 2 ? Math.max(0, Math.min(1, (p3 - 0.30) / 0.22)) : 0;
      const selectKillU = subStep === 2 ? Math.max(0, Math.min(1, (p3 - 0.46) / 0.24)) : 0;
      const cloneU = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p3 - 0.66) / 0.34))) : 0;

      if (subStep === 2 && stageProgress > 0.28) {
        rt.emitMilestone(`l11_s3_trans_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(132, 138, '#38bdf8', 14, 100);
        });
      }
      if (subStep === 2 && stageProgress > 0.56) {
        rt.emitMilestone(`l11_s3_sel_${sc}`, () => {
          rt.sfx.snap();
          rt.spawnParticles(368, 224, '#ef4444', 12, 95);
          rt.spawnParticles(368, 138, '#22c55e', 12, 95);
        });
      }
      if (subStep === 2 && stageProgress > 0.82) {
        rt.emitMilestone(`l11_s3_harv_${sc}`, () => {
          rt.sfx.complete();
          rt.spawnParticles(615, 220, sc === 'insulin_ecoli' ? '#ec4899' : '#f59e0b', 22, 145);
        });
      }

      // Left Source: Recombinant DNA ring (always visible at left when subStep === 1!)
      if (subStep === 1) {
        drawPlasmidRing(ctx, 114, 158, 52, 0, {
          hasGene: true,
          geneLabel: geneName,
          highlightMarker: true,
        });
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'en' ? 'Recombinant DNA' : 'DNA Tái tổ hợp', 114, 232);
        ctx.restore();
      }

      if (subStep === 2) {
        // -------------------------------------------------------------------
        // CHAMBER A (x: 24..242): BIẾN NẠP (CaCl2 / Xung điện)
        // -------------------------------------------------------------------
        ctx.save();
        ctx.fillStyle = 'rgba(240, 249, 255, 0.94)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 24, 44, 218, 282, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0369a1';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'en' ? 'A. TRANSFORMATION' : 'A. BIẾN NẠP (CaCl₂ / Xung)', 133, 64);
        ctx.fillStyle = '#475569';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? 'CaCl₂ opens pores → mixed uptake' : 'Mở lỗ màng → hỗn hợp nhận/không nhận',
          133,
          80
        );
        ctx.restore();

        // Top host cell: receives plasmid!
        const poreAmt = transU > 0.08 && transU < 0.85 ? Math.sin((transU / 0.85) * Math.PI) : 0;
        drawEcoliCell(ctx, 134, 142, 108, 56, {
          hasRecombinant: transU > 0.72,
          poreOpen: poreAmt,
          glow: transU > 0.72,
        });
        if (transU <= 0.72) {
          const pPos = quadBezier(52, 92, 104, 88, 152, 142, Math.min(1, transU / 0.72));
          drawPlasmidRing(ctx, pPos.x, pPos.y, 13, 0, {
            hasGene: true,
            highlightMarker: true,
            hideLabels: true,
          });
        }
        ctx.save();
        ctx.fillStyle = transU > 0.72 ? '#15803d' : '#0284c7';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          transU > 0.72
            ? lang === 'en'
              ? '✓ Took up Plasmid (Has Marker)'
              : '✓ Đã nhận Plasmid (Có Marker)'
            : lang === 'en'
            ? '⚡ Ca²⁺ / Shock pores'
            : '⚡ Ca²⁺ / Xung điện mở màng',
          133,
          184
        );

        // Bottom host cell: misses plasmid!
        drawEcoliCell(ctx, 134, 240, 108, 56, { hasRecombinant: false });
        ctx.fillStyle = '#64748b';
        ctx.font = '800 9.5px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? '✕ Missed Plasmid (No Marker)' : '✕ Chưa nhận Plasmid (Không Marker)',
          133,
          282
        );
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? 'Both cells go to Selection →' : 'Chuyển cả 2 sang Chọn lọc →',
          133,
          312
        );
        ctx.restore();

        // Arrow A -> B
        ctx.save();
        ctx.fillStyle = '#0284c7';
        ctx.font = '900 18px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('➔', 252, 185);
        ctx.restore();

        // -------------------------------------------------------------------
        // CHAMBER B (x: 262..480): CHỌN LỌC TRÊN ĐĨA KHÁNG SINH (AMPICILLIN)
        // -------------------------------------------------------------------
        ctx.save();
        ctx.fillStyle = 'rgba(254, 252, 232, 0.94)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 262, 44, 218, 282, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#b45309';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'en' ? 'B. ANTIBIOTIC SELECTION' : 'B. ĐĨA CHỌN LỌC KHÁNG SINH', 371, 64);
        ctx.fillStyle = '#78350f';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? 'Ampicillin Plate tests Marker gene' : 'Kháng sinh Ampicillin sàng lọc Marker',
          371,
          80
        );

        // Petri Agar Plate circle
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(371, 192, 92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        if (selectMoveU > 0.05) {
          const topX = 240 + (371 - 240) * selectMoveU;
          const botX = 240 + (371 - 240) * selectMoveU;

          // Red Antibiotic Dots attacking both cells on the dish
          if (selectKillU > 0.05) {
            for (let d = 0; d < 8; d++) {
              const ang = (d / 8) * Math.PI * 2 + globalTime * 1.4;
              const rx = 371 + Math.cos(ang) * 70;
              const ry = 192 + Math.sin(ang) * 70;
              ctx.save();
              ctx.fillStyle = '#ef4444';
              ctx.beginPath();
              ctx.arc(rx, ry, 3.6, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // Top cell survives thanks to Marker shield!
          drawEcoliCell(ctx, topX, 148, 88, 44, {
            hasRecombinant: true,
            shield: selectKillU > 0.35,
            glow: selectKillU > 0.35,
          });
          ctx.save();
          ctx.fillStyle = '#15803d';
          ctx.font = '900 9.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            selectKillU > 0.35
              ? lang === 'en'
                ? '✓ Marker resists Ampicillin!'
                : '✓ Gene Marker kháng thuốc → Sống!'
              : lang === 'en'
              ? 'Testing Marker...'
              : 'Đang kiểm tra Marker...',
            371,
            182
          );
          ctx.restore();

          // Bottom cell dies!
          drawEcoliCell(ctx, botX, 234, 88, 44, {
            hasRecombinant: false,
            dead: selectKillU > 0.45,
          });
          ctx.save();
          ctx.fillStyle = selectKillU > 0.45 ? '#dc2626' : '#78350f';
          ctx.font = '900 9.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            selectKillU > 0.45
              ? lang === 'en'
                ? '✕ No Marker → Lysed!'
                : '✕ Không Marker → Chết!'
              : '',
            371,
            268
          );
          ctx.fillStyle = '#92400e';
          ctx.font = '800 9.2px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en' ? 'Only pure clone picked →' : 'Chỉ tách dòng chuẩn →',
            371,
            312
          );
          ctx.restore();
        }

        // Arrow B -> C
        ctx.save();
        ctx.fillStyle = '#16a34a';
        ctx.font = '900 18px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('➔', 490, 185);
        ctx.restore();

        // -------------------------------------------------------------------
        // CHAMBER C (x: 500..736): NHÂN DÒNG & THU HOẠCH SẢN PHẨM
        // -------------------------------------------------------------------
        ctx.save();
        ctx.fillStyle = 'rgba(240, 253, 244, 0.95)';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, 500, 44, 236, 282, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#15803d';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'en' ? 'C. CLONING & HARVEST' : 'C. NHÂN DÒNG & THU SẢN PHẨM', 618, 64);
        ctx.fillStyle = '#166534';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? 'Selected clone multiplies 1→2→4' : 'Dòng chuẩn phân chia 1→2→4 & tiết chất',
          618,
          80
        );
        ctx.restore();

        if (cloneU > 0.04) {
          // 1 -> 2 -> 4 dividing recombinant clones!
          const clones = [
            { x: 562, y: 120, delay: 0.0 },
            { x: 672, y: 120, delay: 0.12 },
            { x: 562, y: 180, delay: 0.24 },
            { x: 672, y: 180, delay: 0.36 },
          ];
          clones.forEach((cl, idx) => {
            const cSc = Math.max(0, Math.min(1, (cloneU - cl.delay) / 0.55));
            if (cSc > 0.05) {
              drawEcoliCell(ctx, cl.x, cl.y, 82, 42, {
                hasRecombinant: true,
                glow: true,
                scale: cSc,
              });
              // Product protein particles streaming downward from each clone into Flask!
              const dropY = cl.y + 24 + ((globalTime * 36 + idx * 14) % 40);
              ctx.save();
              ctx.fillStyle = sc === 'insulin_ecoli' ? '#ec4899' : '#f59e0b';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.arc(cl.x, dropY, 5.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          });

          // Harvest Collection Vessel at bottom of Chamber C!
          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = sc === 'insulin_ecoli' ? '#ec4899' : '#f59e0b';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 518, 240, 200, 74, 12);
          ctx.fill();
          ctx.stroke();

          // Rising liquid fill bar inside flask
          const fillW = Math.max(8, 184 * Math.min(1, cloneU));
          ctx.fillStyle = sc === 'insulin_ecoli' ? 'rgba(236, 72, 153, 0.28)' : 'rgba(245, 158, 11, 0.28)';
          drawRoundedRect(ctx, 526, 250, fillW, 54, 8);
          ctx.fill();

          ctx.fillStyle = sc === 'insulin_ecoli' ? '#f9a8d4' : '#fde047';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            sc === 'insulin_ecoli'
              ? lang === 'en'
                ? '💉 HARVEST: PURE INSULIN'
                : '💉 THU HOẠCH: INSULIN NGƯỜI'
              : lang === 'en'
              ? '🛡️ HARVEST: Bt PROTEIN'
              : '🛡️ THU HOẠCH: PROTEIN Bt',
            618,
            268
          );
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en' ? 'Extracted & purified for use!' : 'Tách chiết tinh khiết số lượng lớn!',
            618,
            290
          );
          ctx.restore();
        }

        // Hitboxes Stage 3 (1 per chamber!)
        rt.registerHitbox({
          id: 'l11_s3_chA',
          infoKey: 'host_ecoli',
          name: { vi: 'Buồng A: Biến nạp (CaCl₂ / Xung điện)', en: 'Chamber A: Transformation' },
          category: { vi: 'Đưa DNA vào tế bào', en: 'Uptake Step' },
          role: {
            vi: 'CaCl₂ hoặc xung điện làm dãn màng tế bào nhận để DNA tái tổ hợp chui vào. Tuy nhiên chỉ một phần tế bào nhận được plasmid nên cần bước chọn lọc.',
            en: 'CaCl₂ or electroporation opens pores for plasmid uptake; only a subset transforms, requiring selection.',
          },
          x: 24,
          y: 44,
          w: 218,
          h: 282,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l11_s3_chB',
          infoKey: 'recombinant_dna',
          name: { vi: 'Buồng B: Đĩa chọn lọc Kháng sinh (Marker)', en: 'Chamber B: Antibiotic Selection' },
          category: { vi: 'Sàng lọc dòng chuẩn', en: 'Marker Screening' },
          role: {
            vi: 'Trên môi trường có kháng sinh Ampicillin, tế bào không mang plasmid bị tiêu diệt; chỉ dòng có gene Marker trên plasmid sống sót.',
            en: 'On Ampicillin plates, cells lacking the plasmid die; only cells carrying the Marker gene survive.',
          },
          x: 262,
          y: 44,
          w: 218,
          h: 282,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l11_s3_chC',
          infoKey: 'host_ecoli',
          name: { vi: 'Buồng C: Nhân dòng & Thu hoạch Sản phẩm', en: 'Chamber C: Cloning & Product Harvest' },
          category: { vi: 'Sản xuất công nghiệp', en: 'Bioproduction' },
          role: {
            vi:
              sc === 'insulin_ecoli'
                ? 'Từ dòng E. coli chuẩn đã chọn lọc, nuôi cấy nhân dòng (1→2→4→hàng tỉ tế bào) để tổng hợp và tách chiết Insulin người tinh khiết.'
                : 'Nhân dòng tế bào mang gene Bt rồi tái sinh hoặc thu nhận protein diệt sâu Bt với sản lượng lớn.',
            en: 'Selected clones multiply exponentially and secrete pure recombinant protein for harvest.',
          },
          x: 500,
          y: 44,
          w: 236,
          h: 282,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // Bottom Rule Strip
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 26, 338, width - 52, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.8px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      lang === 'en'
        ? '4-Step Pipeline: 1. Staggered Cut (EcoRI) → 2. Seal (Ligase) → 3. Transform (CaCl₂) → 4. Select (Ampicillin) & Harvest'
        : 'Quy trình chuẩn: B1. Cắt lệch (EcoRI) → B2. Nối (Ligase) → B3. Biến nạp (CaCl₂) → B4. Chọn lọc (Kháng sinh) & Thu sản phẩm',
      width / 2,
      352
    );
    ctx.restore();
  },
};

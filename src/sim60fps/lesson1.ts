import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

const BASE_COLORS: Record<string, { bg: string; fg: string; comp: string }> = {
  A: { bg: '#22c55e', fg: '#ffffff', comp: 'T' },
  T: { bg: '#ef4444', fg: '#ffffff', comp: 'A' },
  G: { bg: '#3b82f6', fg: '#ffffff', comp: 'C' },
  C: { bg: '#f59e0b', fg: '#0f172a', comp: 'G' },
};

const TEMPLATE_TOP = ['T', 'A', 'C', 'G', 'A', 'T', 'G', 'C'];
const TEMPLATE_BOT = ['A', 'T', 'G', 'C', 'T', 'A', 'C', 'G'];

export const SIM_LESSON_1: SimLessonModule = {
  namespace: 'SIM_LESSON_1',
  simType: 'dna_replication',
  title: {
    vi: '🧬 Bài 1: DNA & Tái bản DNA (60fps)',
    en: '🧬 Lesson 1: DNA & DNA Replication (60fps)',
  },
  stages: [
    {
      id: 'l1_s1',
      title: {
        vi: 'Giai đoạn 1: Tháo xoắn & Cắt liên kết Hydrogen',
        en: 'Stage 1: Unwinding & Breaking Hydrogen Bonds',
      },
      prepPrompt: {
        vi: 'Kéo Enzyme Helicase vào chạc chữ Y hoặc bấm Thực hiện để tháo xoắn DNA.',
        en: 'Drag Helicase onto the fork target or press Execute to unwind DNA.',
      },
      animPrompt: {
        vi: 'Helicase đang trượt từ trái sang phải, bẻ gãy các liên kết Hydrogen (A-T, G-C)!',
        en: 'Helicase glides left to right, snapping Hydrogen bonds (A-T, G-C)!',
      },
      summaryTitle: {
        vi: 'Đã mở hoàn toàn chạc chữ Y!',
        en: 'Replication Fork Opened!',
      },
      summaryDesc: {
        vi: 'Enzyme Helicase đã cắt đứt liên kết Hydrogen giữa 2 mạch khuôn 3\'→5\' và 5\'→3\', làm lộ các nucleotide tự do.',
        en: 'Helicase broke Hydrogen bonds between the 3\'→5\' and 5\'→3\' templates, exposing single-stranded bases.',
      },
      durationSec: 4.2,
      trayItems: [
        {
          id: 'helicase',
          icon: '✂️',
          name: { vi: 'Enzyme Helicase', en: 'Helicase Enzyme' },
          roleBadge: { vi: 'Tháo xoắn', en: 'Unwinder' },
          desc: {
            vi: 'Cắt đứt các liên kết Hydrogen giữa hai mạch đơn DNA, tách mạch tạo chạc chữ Y.',
            en: 'Breaks Hydrogen bonds between the two DNA strands, opening the Y-shaped replication fork.',
          },
          color: '#eab308',
        },
      ],
      dropZones: [
        {
          id: 'fork_zone',
          x: 135,
          y: 148,
          w: 120,
          h: 84,
          label: { vi: 'Thả Helicase tại đây', en: 'Drop Helicase here' },
          accentColor: '#eab308',
        },
      ],
    },
    {
      id: 'l1_s2',
      title: {
        vi: 'Giai đoạn 2: Tổng hợp 2 mạch mới (5\'→3\')',
        en: 'Stage 2: Synthesizing 2 New Strands (5\'→3\')',
      },
      prepPrompt: {
        vi: 'Kéo DNA Polymerase & Nucleotide tự do vào vùng tổng hợp để lắp cặp bổ sung.',
        en: 'Drag DNA Polymerase & free Nucleotides onto the fork to assemble new strands.',
      },
      animPrompt: {
        vi: 'Mạch khuôn 3\'→5\' tổng hợp liên tục; mạch khuôn 5\'→3\' tổng hợp gián đoạn tạo các đoạn Okazaki!',
        en: 'The 3\'→5\' template synthesizes continuously; the 5\'→3\' template forms Okazaki fragments!',
      },
      summaryTitle: {
        vi: 'Hoàn tất tổng hợp 2 mạch mới!',
        en: 'Both New Strands Synthesized!',
      },
      summaryDesc: {
        vi: 'DNA Polymerase chỉ tổng hợp theo chiều 5\'→3\', nên tạo ra 1 mạch dẫn đầu liên tục và các đoạn Okazaki rời rạc ở mạch đối diện.',
        en: 'DNA Polymerase only builds 5\'→3\', forming one continuous leading strand and short Okazaki fragments on the lagging strand.',
      },
      durationSec: 5.5,
      trayItems: [
        {
          id: 'dna_pol',
          icon: '🔧',
          name: { vi: 'DNA Polymerase', en: 'DNA Polymerase' },
          roleBadge: { vi: 'Tổng hợp 5\'→3\'', en: '5\'→3\' Builder' },
          desc: {
            vi: 'Lắp các nucleotide tự do theo nguyên tắc bổ sung (A-T, G-C) tạo mạch DNA mới.',
            en: 'Assembles free nucleotides by complementary base pairing (A-T, G-C) in the 5\'→3\' direction.',
          },
          color: '#10b981',
        },
        {
          id: 'free_nt',
          icon: '🧩',
          name: { vi: 'Nucleotide tự do (A,T,G,C)', en: 'Free Nucleotides (A,T,G,C)' },
          roleBadge: { vi: 'Nguyên liệu', en: 'Monomers' },
          desc: {
            vi: 'Đơn phân trong nhân tế bào bay vào khớp bổ sung với mạch khuôn.',
            en: 'Free monomers in the nucleus flying in to pair with the DNA template.',
          },
          color: '#3b82f6',
        },
      ],
      dropZones: [
        {
          id: 'top_strand_zone',
          x: 235,
          y: 88,
          w: 170,
          h: 64,
          label: { vi: 'Thả DNA Pol (Mạch trên)', en: 'Drop DNA Pol (Top)' },
          accentColor: '#10b981',
        },
        {
          id: 'bot_strand_zone',
          x: 235,
          y: 228,
          w: 170,
          h: 64,
          label: { vi: 'Thả Nucleotide (Mạch dưới)', en: 'Drop Nucleotides (Bottom)' },
          accentColor: '#3b82f6',
        },
      ],
    },
    {
      id: 'l1_3_s3',
      title: {
        vi: 'Giai đoạn 3: Ligase nối đoạn Okazaki & Hoàn tất',
        en: 'Stage 3: Ligase Joins Okazaki Fragments',
      },
      prepPrompt: {
        vi: 'Kéo Enzyme DNA Ligase vào khe hở giữa các đoạn Okazaki để hàn nối mạch hoàn chỉnh.',
        en: 'Drag DNA Ligase onto the Okazaki gaps to seal the lagging strand.',
      },
      animPrompt: {
        vi: 'DNA Ligase đang hàn gắn liên kết phosphodiester, hoàn thành 2 phân tử DNA con giống hệt nhau!',
        en: 'DNA Ligase welds phosphodiester nicks, completing 2 identical daughter DNA molecules!',
      },
      summaryTitle: {
        vi: 'Tạo thành 2 phân tử DNA con (Bán bảo toàn)!',
        en: '2 Daughter DNA Molecules Complete!',
      },
      summaryDesc: {
        vi: 'Mỗi phân tử DNA con mang 1 mạch khuôn cũ và 1 mạch mới tổng hợp — minh chứng nguyên tắc bán bảo toàn.',
        en: 'Each daughter DNA keeps 1 parental strand and 1 newly synthesized strand (semi-conservative replication).',
      },
      durationSec: 4.0,
      trayItems: [
        {
          id: 'ligase',
          icon: '🔗',
          name: { vi: 'Enzyme DNA Ligase', en: 'DNA Ligase Enzyme' },
          roleBadge: { vi: 'Hàn nối mạch', en: 'Sealer' },
          desc: {
            vi: 'Nối các đoạn Okazaki rời rạc thành một mạch đơn DNA liên tục bằng liên kết cộng hóa trị.',
            en: 'Seals nicks between Okazaki fragments with covalent phosphodiester bonds.',
          },
          color: '#ec4899',
        },
      ],
      dropZones: [
        {
          id: 'nick_zone',
          x: 340,
          y: 238,
          w: 190,
          h: 62,
          label: { vi: 'Thả DNA Ligase tại khe hở', en: 'Drop DNA Ligase at gaps' },
          accentColor: '#ec4899',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const labels = ['A', 'T', 'G', 'C', 'A', 'T', 'G', 'C'];
    return labels.map((lbl, idx) => {
      const col = BASE_COLORS[lbl];
      const isTop = idx % 2 === 0;
      return {
        id: `l1_brown_${idx}`,
        x: 70 + ((idx * 93) % (w - 140)),
        y: isTop ? 26 + (idx % 3) * 10 : h - 26 - (idx % 3) * 10,
        vx: (idx % 2 === 0 ? 1 : -1) * (14 + (idx % 4) * 4),
        vy: (isTop ? 1 : -1) * (8 + (idx % 3) * 4),
        label: lbl,
        color: col.bg,
        textColor: col.fg,
        radius: 12,
        phase: idx * 0.9,
        infoKey: 'base_pair',
        inspectName: {
          vi: `Nucleotide tự do (${lbl})`,
          en: `Free Nucleotide (${lbl})`,
        },
        inspectCategory: { vi: 'Đơn phân DNA', en: 'DNA Monomer' },
        inspectRole: {
          vi: `Chuyển động nhiệt tự do trong dịch nhân, sẵn sàng khớp bổ sung với ${col.comp} trên mạch khuôn.`,
          en: `Moves via thermal motion in the nucleoplasm, ready to base-pair with ${col.comp}.`,
        },
      };
    });
  },

  renderCanvas: (ctx, rt) => {
    const { width, height, stageIndex, subStep, stageProgress, lang, mode, params } = rt;
    const midY = height / 2;
    const pairsParam = mode === 'formula' && typeof params?.pairs === 'number' ? params.pairs : 1200;
    const pctAParam = mode === 'formula' && typeof params?.pctA === 'number' ? params.pctA : 25;
    const cyclesParam = mode === 'formula' && typeof params?.cycles === 'number' ? params.cycles : 3;

    // Dynamically scale visible base pairs with `pairs` slider (600 -> 4 bp, 1200 -> 8 bp, 2400 -> 12 bp)
    const pairCount =
      mode === 'formula'
        ? Math.max(4, Math.min(12, Math.round(4 + ((pairsParam - 600) / 1800) * 8)))
        : TEMPLATE_TOP.length;
    const startX = mode === 'formula' ? 112 : 155;
    const availSpanW = mode === 'formula' && stageIndex === 2 ? 468 : 498;
    const stepX =
      mode === 'formula'
        ? pairCount > 1
          ? availSpanW / (pairCount - 1)
          : availSpanW
        : 64;
    const pillSz = mode === 'formula' && pairCount > 9 ? 22 : 28;
    const pillHalf = pillSz / 2;
    const pillFont = mode === 'formula' && pairCount > 9 ? '900 10.5px Nunito, Inter, sans-serif' : '900 12px Nunito, Inter, sans-serif';

    let tplTop = TEMPLATE_TOP;
    let tplBot = TEMPLATE_BOT;
    if (mode === 'formula') {
      const atPairs = Math.max(
        1,
        Math.min(pairCount - 1, Math.round(((pctAParam * 2) / 100) * pairCount))
      );
      const atSeqTop = ['T', 'A', 'A', 'T', 'T', 'A', 'A', 'T', 'A', 'T', 'T', 'A'];
      const gcSeqTop = ['C', 'G', 'G', 'C', 'C', 'G', 'G', 'C', 'G', 'C', 'C', 'G'];
      tplTop = [];
      tplBot = [];
      for (let i = 0; i < pairCount; i++) {
        const useAt = i < atPairs;
        const bTop = useAt ? atSeqTop[i % atSeqTop.length] : gcSeqTop[i % gcSeqTop.length];
        tplTop.push(bTop);
        tplBot.push(BASE_COLORS[bTop].comp);
      }
    }

    // Unwind progress
    let unzipFrac = 0;
    if (stageIndex === 0) {
      unzipFrac = subStep === 1 ? 0 : easeInOutCubic(stageProgress);
    } else {
      unzipFrac = 1;
    }

    // Draw header banner inside canvas
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 13px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      lang === 'en' ? '3\' → 5\' Leading Template' : 'Mạch khuôn 3\' → 5\'',
      28,
      78
    );
    ctx.fillText(
      lang === 'en' ? '5\' → 3\' Lagging Template' : 'Mạch khuôn 5\' → 3\'',
      28,
      height - 64
    );
    ctx.restore();

    // Calculate y positions of each base slot
    const baseTopY: number[] = [];
    const baseBotY: number[] = [];
    for (let i = 0; i < tplTop.length; i++) {
      const threshold = i / tplTop.length;
      const openAmt =
        stageIndex === 0
          ? Math.max(0, Math.min(1, (unzipFrac - threshold * 0.85) / 0.25))
          : 1;
      baseTopY.push(midY - 26 - openAmt * 62);
      baseBotY.push(midY + 26 + openAmt * 62);

      // Fire snap event when H-bond breaks in stage 1
      if (stageIndex === 0 && subStep === 2 && openAmt > 0.25) {
        rt.emitMilestone(`snap_${i}`, () => {
          rt.sfx.snap();
          rt.spawnParticles(startX + i * stepX, midY, '#38bdf8', 10, 110);
        });
      }
    }

    // Draw Backbone Top (Blue 3'->5')
    ctx.save();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(28, midY - 26);
    for (let i = 0; i < tplTop.length; i++) {
      ctx.lineTo(startX + i * stepX, baseTopY[i]);
    }
    ctx.lineTo(width - 42, baseTopY[tplTop.length - 1]);
    ctx.stroke();

    // Draw Backbone Bottom (Violet 5'->3')
    ctx.strokeStyle = '#7c3aed';
    ctx.beginPath();
    ctx.moveTo(28, midY + 26);
    for (let i = 0; i < tplBot.length; i++) {
      ctx.lineTo(startX + i * stepX, baseBotY[i]);
    }
    ctx.lineTo(width - 42, baseBotY[tplBot.length - 1]);
    ctx.stroke();
    ctx.restore();

    // Register clickable template hitboxes
    rt.registerHitbox({
      id: 'tpl_top',
      infoKey: 'leading',
      name: { vi: 'Mạch khuôn 3\' → 5\'', en: '3\' → 5\' Template Strand' },
      category: { vi: 'DNA mẹ', en: 'Parental DNA' },
      role: {
        vi: 'Mạch khuôn để DNA Polymerase tổng hợp mạch dẫn đầu liên tục theo chiều 5\'→3\'.',
        en: 'Template for continuous 5\'→3\' leading strand synthesis.',
      },
      x: 150,
      y: baseTopY[2] - 16,
      w: 440,
      h: 32,
      r: 20,
      shape: 'rect',
    });
    rt.registerHitbox({
      id: 'tpl_bot',
      infoKey: 'okazaki',
      name: { vi: 'Mạch khuôn 5\' → 3\'', en: '5\' → 3\' Template Strand' },
      category: { vi: 'DNA mẹ', en: 'Parental DNA' },
      role: {
        vi: 'Mạch khuôn để tổng hợp mạch ra chậm (gián đoạn thành từng đoạn Okazaki theo chiều 5\'→3\').',
        en: 'Template for discontinuous lagging strand synthesis (Okazaki fragments 5\'→3\').',
      },
      x: 150,
      y: baseBotY[2] - 16,
      w: 440,
      h: 32,
      r: 20,
      shape: 'rect',
    });

    // Formula mode: live DNA length ruler in Stage 1
    if (mode === 'formula') {
      const spanStartX = startX - pillHalf;
      const spanEndX = startX + (pairCount - 1) * stepX + pillHalf;
      const rulerY = 44;
      const lengthA = Math.round(pairsParam * 3.4);
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(spanStartX, rulerY);
      ctx.lineTo(spanEndX, rulerY);
      ctx.moveTo(spanStartX, rulerY - 4);
      ctx.lineTo(spanStartX, rulerY + 4);
      ctx.moveTo(spanEndX, rulerY - 4);
      ctx.lineTo(spanEndX, rulerY + 4);
      ctx.stroke();

      const rulerLbl =
        lang === 'en'
          ? `${pairsParam.toLocaleString('en-US')} bp  •  L = ${lengthA.toLocaleString('en-US')} Å`
          : `${pairsParam.toLocaleString('vi-VN')} cặp Nu  •  L = ${lengthA.toLocaleString('vi-VN')} Å`;
      ctx.font = '900 10px Nunito, Inter, sans-serif';
      const lblW = ctx.measureText(rulerLbl).width + 14;
      const lblX = (spanStartX + spanEndX) / 2 - lblW / 2;
      ctx.fillStyle = '#0f172a';
      drawRoundedRect(ctx, lblX, rulerY - 9, lblW, 18, 9);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(rulerLbl, (spanStartX + spanEndX) / 2, rulerY + 0.5);
      ctx.restore();
    }

    // Formula mode parameters drive Stage 1-3 visuals; callout badge is drawn cleanly by engine.ts

    // Draw H-bonds & template nucleotides
    for (let i = 0; i < tplTop.length; i++) {
      const x = startX + i * stepX;
      const tTop = tplTop[i];
      const tBot = tplBot[i];
      const isAtPair = tTop === 'A' || tTop === 'T';

      // H-bond if still zipped
      const dist = baseBotY[i] - baseTopY[i];
      if (dist < 76) {
        const alpha = Math.max(0, 1 - (dist - 52) / 24);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(x, baseTopY[i] + 13);
        ctx.lineTo(x, baseBotY[i] - 13);
        ctx.stroke();
        ctx.restore();
      } else if (mode === 'formula' && stageIndex === 0) {
        ctx.save();
        ctx.fillStyle = isAtPair ? '#16a34a' : '#2563eb';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isAtPair ? '+2H' : '+3H', x, midY + 4);
        ctx.restore();
      }

      // Template Top Base pill
      const topCol = BASE_COLORS[tTop];
      ctx.save();
      ctx.fillStyle = topCol.bg;
      drawRoundedRect(ctx, x - pillHalf, baseTopY[i] - pillHalf, pillSz, pillSz, 7);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = topCol.fg;
      ctx.font = pillFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tTop, x, baseTopY[i] + 0.5);
      ctx.restore();

      // Template Bottom Base pill
      const botCol = BASE_COLORS[tBot];
      ctx.save();
      ctx.fillStyle = botCol.bg;
      drawRoundedRect(ctx, x - pillHalf, baseBotY[i] - pillHalf, pillSz, pillSz, 7);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = botCol.fg;
      ctx.font = pillFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tBot, x, baseBotY[i] + 0.5);
      ctx.restore();
    }

    // Stage 1: Helicase Enzyme
    if (stageIndex === 0 && subStep === 2) {
      const hx = 100 + easeInOutCubic(stageProgress) * 535;
      ctx.save();
      ctx.translate(hx, midY);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(24, -28);
      ctx.lineTo(24, 28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 11px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Helicase', 6, 0);
      ctx.restore();

      // Stage 1 Helicase H-bond count is shown cleanly via active formula callout

      rt.registerHitbox({
        id: 'helicase_actor',
        infoKey: 'helicase',
        name: { vi: 'Enzyme Helicase', en: 'Helicase Enzyme' },
        category: { vi: 'Enzyme tháo xoắn', en: 'Unwinding Enzyme' },
        role: {
          vi: 'Cắt đứt liên kết Hydrogen giữa A-T và G-C để mở chạc chữ Y.',
          en: 'Breaks Hydrogen bonds between A-T and G-C to open the replication fork.',
        },
        x: hx,
        y: midY,
        r: 30,
        shape: 'circle',
      });
    }

    // Stage 2 & 3: Newly synthesized strands (Leading & Okazaki)
    if (stageIndex >= 1) {
      const totalN = tplTop.length;
      const synthProgress = stageIndex === 1 ? (subStep === 1 ? 0 : stageProgress) : 1;

      // Top Leading Strand (synthesizes left to right i = 0..7)
      const topBuiltCount = Math.floor(synthProgress * totalN);
      if (synthProgress > 0) {
        const lastIdx = Math.min(totalN - 1, Math.floor(synthProgress * totalN));
        const endX =
          startX +
          Math.min(totalN - 1, synthProgress * (totalN - 1)) * stepX +
          14;
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(startX - 18, baseTopY[0] + 34);
        ctx.lineTo(Math.max(startX, endX), baseTopY[lastIdx] + 34);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < totalN; i++) {
        const slotStart = i / totalN;
        const slotEnd = (i + 0.85) / totalN;
        if (synthProgress < slotStart) continue;

        const u = Math.min(1, (synthProgress - slotStart) / (slotEnd - slotStart));
        const targetX = startX + i * stepX;
        const targetY = baseTopY[i] + 34;
        const compBase = BASE_COLORS[tplTop[i]].comp;
        const col = BASE_COLORS[compBase];

        // Bezier flight from top Brownian margin into slot
        const pos =
          u < 1
            ? quadBezier(targetX - 70, 26, targetX - 20, 48, targetX, targetY, easeInOutCubic(u))
            : { x: targetX, y: targetY };

        const scale = u >= 1 ? 1 : 0.75 + 0.25 * easeOutBack(u);

        if (u >= 0.98 && stageIndex === 1 && subStep === 2) {
          rt.emitMilestone(`pair_top_${i}`, () => {
            rt.sfx.pair();
            rt.spawnParticles(targetX, targetY - 14, col.bg, 10, 95);
          });
        }

        // H-bond indicator once snapped
        if (u >= 0.98) {
          ctx.save();
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(targetX, baseTopY[i] + 15);
          ctx.lineTo(targetX, targetY - 15);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.scale(scale, scale);
        ctx.fillStyle = col.bg;
        drawRoundedRect(ctx, -pillHalf + 1, -pillHalf + 1, pillSz - 2, pillSz - 2, 7);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = col.fg;
        ctx.font = pillFont;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(compBase, 0, 0.5);
        ctx.restore();
      }

      // Bottom Lagging Strand (dynamic Okazaki fragments built right-to-left)
      const okazakiOrder: number[] = [];
      for (let oi = totalN - 1; oi >= 0; oi--) okazakiOrder.push(oi);
      const break1 = Math.max(0, Math.floor(totalN / 3) - 1);
      const break2 = Math.max(break1 + 1, Math.floor((totalN * 2) / 3) - 1);
      const segBreaks = new Set<number>([break1, break2].filter((b) => b >= 0 && b < totalN - 1));
      const weldProgress = stageIndex === 2 ? (subStep === 1 ? 0 : stageProgress) : 0;

      // Draw lagging segments backbones
      const fragments: number[][] = [];
      const f1: number[] = [];
      const f2: number[] = [];
      const f3: number[] = [];
      for (let fi = 0; fi < totalN; fi++) {
        if (fi <= break1) f1.push(fi);
        else if (fi <= break2) f2.push(fi);
        else f3.push(fi);
      }
      if (f1.length) fragments.push(f1);
      if (f2.length) fragments.push(f2);
      if (f3.length) fragments.push(f3);

      fragments.forEach((frag, fIdx) => {
        const builtIndices = frag.filter((idx) => {
          const orderIdx = okazakiOrder.indexOf(idx);
          return synthProgress >= (orderIdx + 0.3) / totalN;
        });
        if (builtIndices.length > 0) {
          const minI = Math.min(...builtIndices);
          const maxI = Math.max(...builtIndices);
          const isWelded =
            stageIndex === 2 &&
            ((fIdx === 0 && weldProgress > 0.35) ||
              (fIdx === 1 && weldProgress > 0.35) ||
              (fIdx === 2 && weldProgress > 0.78));
          ctx.save();
          ctx.strokeStyle = isWelded ? '#10b981' : '#f97316';
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(startX + minI * stepX - 10, baseBotY[minI] - 34);
          ctx.lineTo(startX + maxI * stepX + 10, baseBotY[maxI] - 34);
          ctx.stroke();
          ctx.restore();
        }
      });

      // Weld bridges at nicks in Stage 3
      const nickCoords = Array.from(segBreaks).map((bIdx, nIdx) => ({
        x: startX + (bIdx + 0.5) * stepX,
        y: baseBotY[bIdx] - 34,
        at: nIdx === 0 ? 0.36 : 0.78,
      }));
      nickCoords.forEach((nk, nIdx) => {
        if (stageIndex === 2 && subStep === 2 && weldProgress >= nk.at) {
          rt.emitMilestone(`weld_nick_${nIdx}`, () => {
            rt.sfx.weld();
            rt.spawnParticles(nk.x, nk.y, '#ec4899', 22, 165);
          });
          ctx.save();
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(nk.x - 18, nk.y);
          ctx.lineTo(nk.x + 18, nk.y);
          ctx.stroke();
          ctx.restore();
        } else if ((stageIndex === 1 && synthProgress > 0.8) || (stageIndex === 2 && weldProgress < nk.at)) {
          // Visible nick gap indicator
          ctx.save();
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(nk.x, nk.y, 10, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      });

      // Draw Okazaki bases flying from bottom Brownian margin
      okazakiOrder.forEach((i, orderIdx) => {
        const slotStart = orderIdx / totalN;
        const slotEnd = (orderIdx + 0.85) / totalN;
        if (synthProgress < slotStart) return;

        const u = Math.min(1, (synthProgress - slotStart) / (slotEnd - slotStart));
        const targetX = startX + i * stepX;
        const targetY = baseBotY[i] - 34;
        const compBase = BASE_COLORS[tplBot[i]].comp;
        const col = BASE_COLORS[compBase];

        const pos =
          u < 1
            ? quadBezier(
                targetX + 60,
                height - 26,
                targetX + 15,
                height - 52,
                targetX,
                targetY,
                easeInOutCubic(u)
              )
            : { x: targetX, y: targetY };

        const scale = u >= 1 ? 1 : 0.75 + 0.25 * easeOutBack(u);

        if (u >= 0.98 && stageIndex === 1 && subStep === 2) {
          rt.emitMilestone(`pair_bot_${i}`, () => {
            rt.sfx.pair();
            rt.spawnParticles(targetX, targetY + 14, col.bg, 8, 90);
          });
        }

        if (u >= 0.98) {
          ctx.save();
          ctx.strokeStyle = segBreaks.has(i) && stageIndex < 2 ? '#f97316' : '#10b981';
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(targetX, baseBotY[i] - 15);
          ctx.lineTo(targetX, targetY + 15);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.scale(scale, scale);
        ctx.fillStyle = col.bg;
        drawRoundedRect(ctx, -pillHalf + 1, -pillHalf + 1, pillSz - 2, pillSz - 2, 7);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = col.fg;
        ctx.font = pillFont;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(compBase, 0, 0.5);
        ctx.restore();
      });

      // Stage 2: DNA Polymerase actors (Top leading + Bottom lagging)
      if (stageIndex === 1 && subStep === 2) {
        const topPolX = startX + synthProgress * (totalN - 1) * stepX + 16;
        const topPolY = baseTopY[0] + 34;
        ctx.save();
        ctx.translate(topPolX, topPolY);
        ctx.fillStyle = '#10b981';
        ctx.strokeStyle = '#065f46';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 10px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DNA Pol', 0, 0.5);
        ctx.restore();

        rt.registerHitbox({
          id: 'dna_pol_top',
          infoKey: 'dna_pol',
          name: { vi: 'DNA Polymerase (Mạch dẫn đầu)', en: 'DNA Polymerase (Leading)' },
          category: { vi: 'Enzyme tổng hợp', en: 'Synthesis Enzyme' },
          role: {
            vi: 'Trượt liên tục cùng chiều tháo xoắn để tổng hợp mạch mới 5\'→3\'.',
            en: 'Slides continuously with the fork to synthesize the 5\'→3\' leading strand.',
          },
          x: topPolX,
          y: topPolY,
          r: 32,
          shape: 'circle',
        });

        const curBotIdx = okazakiOrder[Math.min(totalN - 1, Math.floor(synthProgress * totalN))];
        const botPolX = startX + curBotIdx * stepX - 10;
        const botPolY = baseBotY[0] - 34;
        ctx.save();
        ctx.translate(botPolX, botPolY);
        ctx.fillStyle = '#0ea5e9';
        ctx.strokeStyle = '#075985';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 10px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DNA Pol', 0, 0.5);
        ctx.restore();

        rt.registerHitbox({
          id: 'dna_pol_bot',
          infoKey: 'okazaki',
          name: { vi: 'DNA Polymerase (Đoạn Okazaki)', en: 'DNA Polymerase (Lagging)' },
          category: { vi: 'Tổng hợp gián đoạn', en: 'Discontinuous Synthesis' },
          role: {
            vi: 'Tổng hợp ngược chiều tháo xoắn trên mạch khuôn 5\'→3\', tạo các đoạn Okazaki ngắn.',
            en: 'Synthesizes away from the fork on the 5\'→3\' template, forming Okazaki fragments.',
          },
          x: botPolX,
          y: botPolY,
          r: 32,
          shape: 'circle',
        });
      }

      // Stage 3: DNA Ligase actor gliding between nicks
      if (stageIndex === 2 && subStep === 2) {
        const ligPos = quadBezier(
          nickCoords[0].x - 40,
          midY + 10,
          (nickCoords[0].x + nickCoords[1].x) / 2,
          midY - 12,
          nickCoords[1].x + 25,
          nickCoords[1].y,
          easeInOutCubic(stageProgress)
        );
        ctx.save();
        ctx.translate(ligPos.x, ligPos.y);
        ctx.fillStyle = '#ec4899';
        ctx.strokeStyle = '#9d174d';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 10px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Ligase', 0, 0.5);
        ctx.restore();

        rt.registerHitbox({
          id: 'ligase_actor',
          infoKey: 'ligase',
          name: { vi: 'Enzyme DNA Ligase', en: 'DNA Ligase Enzyme' },
          category: { vi: 'Enzyme nối mạch', en: 'Ligation Enzyme' },
          role: {
            vi: 'Hàn gắn các khe hở giữa các đoạn Okazaki, hoàn thiện mạch đơn DNA liên tục.',
            en: 'Seals nicks between Okazaki fragments into a continuous DNA strand.',
          },
          x: ligPos.x,
          y: ligPos.y,
          r: 24,
          shape: 'circle',
        });
      }

      if (topBuiltCount >= 1 || stageIndex === 2) {
        rt.registerHitbox({
          id: 'leading_strand_hb',
          infoKey: 'leading',
          name: { vi: 'Mạch dẫn đầu (5\'→3\')', en: 'Leading Strand (5\'→3\')' },
          category: { vi: 'Mạch mới tổng hợp', en: 'Newly Synthesized' },
          role: {
            vi: 'Được tổng hợp liên tục nhờ DNA Polymerase trượt cùng chiều mở chạc chữ Y.',
            en: 'Synthesized continuously as DNA Polymerase follows the unwinding fork.',
          },
          x: 150,
          y: baseTopY[0] + 18,
          w: 440,
          h: 32,
          r: 18,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'lagging_strand_hb',
          infoKey: 'okazaki',
          name: { vi: 'Mạch ra chậm (Các đoạn Okazaki)', en: 'Lagging Strand (Okazaki Fragments)' },
          category: { vi: 'Mạch mới gián đoạn', en: 'Discontinuous Strand' },
          role: {
            vi: 'Tổng hợp ngược chiều tháo xoắn tạo các đoạn Okazaki, sau đó được Ligase nối liền.',
            en: 'Synthesized away from fork as Okazaki fragments, then sealed by DNA Ligase.',
          },
          x: 150,
          y: baseBotY[0] - 50,
          w: 440,
          h: 32,
          r: 18,
          shape: 'rect',
        });
      }

      // Stage 2 Free-Nu count is displayed cleanly via active formula callout

      if (mode === 'formula' && stageIndex === 2) {
        const totalDna = Math.pow(2, cyclesParam);
        const pureNew = Math.max(0, totalDna - 2);
        const sx = 602;
        const sy = 96;
        const sw = 148;
        const sh = 186;
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, sx, sy, sw, sh, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fbcfe8';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`2^${cyclesParam} = ${totalDna} DNA`, sx + sw / 2, sy + 18);

        // Draw ALL 2^k daughter DNA molecules cleanly in a responsive grid (2 hybrid + pure new)
        const cols = totalDna <= 2 ? 1 : totalDna <= 8 ? 2 : totalDna <= 16 ? 4 : 4;
        const rows = Math.ceil(totalDna / cols);
        const gridX = sx + 12;
        const gridY = sy + 30;
        const gridW = sw - 24;
        const gridH = sh - 68;
        const cellW = gridW / cols;
        const cellH = gridH / rows;
        const barW = Math.max(18, cellW - 8);
        const gap = rows >= 6 ? 2.5 : 4;
        const lineW = rows >= 8 ? 2 : 2.8;

        for (let m = 0; m < totalDna; m++) {
          const r = Math.floor(m / cols);
          const c = m % cols;
          const cx = gridX + c * cellW + (cellW - barW) / 2;
          const cy = gridY + r * cellH + cellH / 2 - gap / 2;
          const isHybrid = m < 2;
          ctx.strokeStyle = isHybrid ? (m === 0 ? '#38bdf8' : '#a78bfa') : '#10b981';
          ctx.lineWidth = lineW;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + barW, cy);
          ctx.stroke();

          ctx.strokeStyle = '#10b981';
          ctx.beginPath();
          ctx.moveTo(cx, cy + gap);
          ctx.lineTo(cx + barW, cy + gap);
          ctx.stroke();
        }

        ctx.fillStyle = '#93c5fd';
        ctx.font = '800 8.8px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? '■ 2 hybrid (blue/violet)' : '■ 2 mang mạch gốc (xanh/tím)',
          sx + sw / 2,
          sy + sh - 26
        );
        ctx.fillStyle = '#6ee7b7';
        ctx.font = '900 9.4px Nunito, Inter, sans-serif';
        ctx.fillText(
          `${pureNew} ${lang === 'en' ? 'pure new DNA' : 'DNA mới 100%'}`,
          sx + sw / 2,
          sy + sh - 11
        );
        ctx.restore();
      }
    }
  },
};

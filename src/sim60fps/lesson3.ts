import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

export const SIM_LESSON_3: SimLessonModule = {
  namespace: 'SIM_LESSON_3',
  simType: 'operon_lac',
  title: {
    vi: '🎛️ Bài 3: Điều hòa biểu hiện gene — Operon Lac (60fps)',
    en: '🎛️ Lesson 3: Gene Regulation — Lac Operon (60fps)',
  },
  stages: [
    {
      id: 'l3_s1',
      title: {
        vi: 'Giai đoạn 1: Trạng thái TẮT (Không có Lactose)',
        en: 'Stage 1: OFF State (No Lactose Present)',
      },
      prepPrompt: {
        vi: 'Kéo Protein ức chế (từ Gene điều hòa R) vào vùng vận hành O để quan sát cơ chế khóa phiên mã.',
        en: 'Drag Repressor Protein onto Operator O to observe transcriptional repression.',
      },
      animPrompt: {
        vi: 'Protein ức chế bám chặt vùng O; RNA Polymerase bị chặn lại và bật nảy ra — Z, Y, A KHÔNG phiên mã!',
        en: 'Repressor locks Operator O; RNA Polymerase bounces off blocked — Z, Y, A stay OFF!',
      },
      summaryTitle: {
        vi: 'Operon Lac đang ở trạng thái TẮT!',
        en: 'Lac Operon Locked in OFF State!',
      },
      summaryDesc: {
        vi: 'Khi môi trường không có lactose, Protein ức chế bám vào vùng O chặn đường trượt của RNA Polymerase giúp vi khuẩn tiết kiệm năng lượng.',
        en: 'Without lactose, the Repressor binds Operator O and blocks RNA Polymerase, conserving cellular energy.',
      },
      durationSec: 4.0,
      trayItems: [
        {
          id: 'repressor',
          icon: '🛑',
          name: { vi: 'Protein ức chế (Gene R)', en: 'Repressor Protein (Gene R)' },
          roleBadge: { vi: 'Khóa vùng O', en: 'Operator Blocker' },
          desc: {
            vi: 'Sản phẩm của gene điều hòa R, có ái lực cao bám vào vùng vận hành O khi vắng lactose.',
            en: 'Product of regulatory gene R that binds Operator O in the absence of lactose.',
          },
          color: '#ef4444',
        },
      ],
      dropZones: [
        {
          id: 'op_o_zone',
          x: 270,
          y: 162,
          w: 112,
          h: 66,
          label: { vi: 'Thả tại Vùng O', en: 'Drop at Operator O' },
          accentColor: '#ef4444',
        },
      ],
    },
    {
      id: 'l3_s2',
      title: {
        vi: 'Giai đoạn 2: Cảm ứng bởi Lactose — Bất hoạt Protein ức chế',
        en: 'Stage 2: Lactose Induction — Inactivating Repressor',
      },
      prepPrompt: {
        vi: 'Kéo phân tử đường Lactose (chất cảm ứng) vào gắn với Protein ức chế đang bám trên vùng O.',
        en: 'Drag Lactose molecules onto the Repressor locked on Operator O.',
      },
      animPrompt: {
        vi: 'Lactose bay vào liên kết làm biến đổi cấu hình Protein ức chế, khiến nó bật rời khỏi vùng O!',
        en: 'Lactose binds and deforms the Repressor protein, detaching it from Operator O!',
      },
      summaryTitle: {
        vi: 'Vùng vận hành O đã được giải phóng!',
        en: 'Operator O Unlocked!',
      },
      summaryDesc: {
        vi: 'Đường lactose đóng vai trò chất cảm ứng làm biến đổi cấu trúc không gian của protein ức chế, mở đường cho RNA Polymerase.',
        en: 'Lactose acts as an inducer altering Repressor conformation, clearing the path for RNA Polymerase.',
      },
      durationSec: 4.2,
      trayItems: [
        {
          id: 'lactose_inducer',
          icon: '🍬',
          name: { vi: 'Đường Lactose (Allolactose)', en: 'Lactose (Inducer)' },
          roleBadge: { vi: 'Chất cảm ứng', en: 'Inducer' },
          desc: {
            vi: 'Liên kết với protein ức chế làm thay đổi cấu hình không gian khiến nó không thể bám vùng O.',
            en: 'Binds the Repressor protein, changing its 3D shape so it releases Operator O.',
          },
          color: '#eab308',
        },
      ],
      dropZones: [
        {
          id: 'rep_target',
          x: 268,
          y: 114,
          w: 116,
          h: 72,
          label: { vi: 'Thả Lactose vào Ức chế', en: 'Drop Lactose on Repressor' },
          accentColor: '#eab308',
        },
      ],
    },
    {
      id: 'l3_s3',
      title: {
        vi: 'Giai đoạn 3: Trạng thái BẬT — Phiên mã & Tạo Enzyme Z, Y, A',
        en: 'Stage 3: ON State — Transcribing Z, Y, A Enzymes',
      },
      prepPrompt: {
        vi: 'Kéo Enzyme RNA Polymerase vào vùng khởi động P để tiến hành phiên mã nhóm gene cấu trúc.',
        en: 'Drag RNA Polymerase onto Promoter P to transcribe structural genes Z, Y, A.',
      },
      animPrompt: {
        vi: 'RNA Polymerase trượt qua P → O → Z → Y → A tổng hợp mRNA và tạo 3 loại enzyme phân giải Lactose!',
        en: 'RNA Polymerase glides across P → O → Z → Y → A producing mRNA and 3 lactose-digesting enzymes!',
      },
      summaryTitle: {
        vi: 'Operon Lac BẬT — Tổng hợp 3 Enzyme thành công!',
        en: 'Lac Operon ON — 3 Enzymes Produced!',
      },
      summaryDesc: {
        vi: 'Nhờ cơ chế bật/tắt linh hoạt theo nồng độ lactose, vi khuẩn E. coli vừa phân giải được đường khi cần, vừa tránh lãng phí vật chất.',
        en: 'Thanks to dynamic ON/OFF switching, E. coli produces lactose-metabolizing enzymes only when needed.',
      },
      durationSec: 4.8,
      trayItems: [
        {
          id: 'rna_pol_lac',
          icon: '🚂',
          name: { vi: 'Enzyme RNA Polymerase', en: 'RNA Polymerase' },
          roleBadge: { vi: 'Phiên mã Z-Y-A', en: 'Z-Y-A Transcriber' },
          desc: {
            vi: 'Bám vào vùng khởi động P và trượt qua vùng O đã mở để phiên mã đồng thời lacZ, lacY, lacA.',
            en: 'Binds Promoter P and slides past unlocked Operator O to transcribe lacZ, lacY, lacA.',
          },
          color: '#8b5cf6',
        },
      ],
      dropZones: [
        {
          id: 'prom_p_zone',
          x: 184,
          y: 158,
          w: 92,
          h: 70,
          label: { vi: 'Thả RNA Pol tại P', en: 'Drop RNA Pol at P' },
          accentColor: '#8b5cf6',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'Lac', col: '#facc15', fg: '#0f172a', key: 'lactose' },
      { lbl: 'Lac', col: '#eab308', fg: '#0f172a', key: 'lactose' },
      { lbl: 'Lac', col: '#fde047', fg: '#0f172a', key: 'lactose' },
      { lbl: 'rNTP', col: '#38bdf8', fg: '#0f172a', key: 'genes_zya' },
      { lbl: 'rNTP', col: '#818cf8', fg: '#ffffff', key: 'genes_zya' },
    ];
    return items.map((it, i) => ({
      id: `l3_brown_${i}`,
      x: 80 + i * 145,
      y: i % 2 === 0 ? 30 : h - 28,
      vx: (i % 2 === 0 ? 1 : -1) * 16,
      vy: (i % 2 === 0 ? 1 : -1) * 9,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: 13,
      phase: i * 1.3,
      infoKey: it.key,
      inspectName: {
        vi: it.lbl === 'Lac' ? 'Phân tử Lactose tự do' : 'Ribonucleotide tự do',
        en: it.lbl === 'Lac' ? 'Free Lactose Molecule' : 'Free Ribonucleotide',
      },
      inspectCategory: {
        vi: it.lbl === 'Lac' ? 'Chất cảm ứng' : 'Nguyên liệu mRNA',
        en: it.lbl === 'Lac' ? 'Inducer Sugar' : 'mRNA Monomer',
      },
      inspectRole: {
        vi:
          it.lbl === 'Lac'
            ? 'Khi xuất hiện trong môi trường, lactose bám làm bất hoạt protein ức chế.'
            : 'Nguyên liệu dùng để phiên mã nhóm gene Z, Y, A khi Operon Lac bật.',
        en:
          it.lbl === 'Lac'
            ? 'When present, lactose binds and inactivates the repressor protein.'
            : 'Used to transcribe lacZ, lacY, lacA when the Lac Operon is ON.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, lang } = rt;
    const trackY = 198;

    // DNA Track
    ctx.save();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(32, trackY);
    ctx.lineTo(width - 32, trackY);
    ctx.stroke();

    // Regions: Gene R, P, O, Z, Y, A
    const regions = [
      { id: 'gene_r', x: 45, w: 92, label: 'Gene R', bg: '#6366f1', info: 'gene_r', name: { vi: 'Gene điều hòa R (lacI)', en: 'Regulatory Gene R (lacI)' }, cat: { vi: 'Ngoài Operon', en: 'Outside Operon' }, role: { vi: 'Tổng hợp protein ức chế kiểm soát hoạt động của Operon Lac.', en: 'Produces the Repressor protein controlling the Lac Operon.' } },
      { id: 'promoter_p', x: 186, w: 80, label: 'Vùng P', bg: '#0ea5e9', info: 'promoter_p', name: { vi: 'Vùng khởi động P (Promoter)', en: 'Promoter Region P' }, cat: { vi: 'Operon Lac', en: 'Lac Operon' }, role: { vi: 'Vị trí enzyme RNA Polymerase bám vào để khởi đầu phiên mã.', en: 'Binding site where RNA Polymerase initiates transcription.' } },
      { id: 'operator_o', x: 274, w: 84, label: 'Vùng O', bg: '#f59e0b', info: 'operator_o', name: { vi: 'Vùng vận hành O (Operator)', en: 'Operator Region O' }, cat: { vi: 'Công tắc Operon', en: 'Operon Switch' }, role: { vi: 'Nơi Protein ức chế bám vào để ngăn RNA Polymerase phiên mã.', en: 'Binding site where Repressor blocks RNA Polymerase.' } },
      { id: 'gene_z', x: 374, w: 106, label: 'lacZ', bg: stageIndex === 2 && subStep === 2 && stageProgress > 0.35 ? '#16a34a' : '#334155', info: 'genes_zya', name: { vi: 'Gene cấu trúc lacZ', en: 'Structural Gene lacZ' }, cat: { vi: 'Nhóm Z-Y-A', en: 'Z-Y-A Cluster' }, role: { vi: 'Mã hóa enzyme β-Galactosidase thủy phân đường lactose.', en: 'Encodes β-Galactosidase to hydrolyze lactose.' } },
      { id: 'gene_y', x: 490, w: 106, label: 'lacY', bg: stageIndex === 2 && subStep === 2 && stageProgress > 0.62 ? '#16a34a' : '#334155', info: 'genes_zya', name: { vi: 'Gene cấu trúc lacY', en: 'Structural Gene lacY' }, cat: { vi: 'Nhóm Z-Y-A', en: 'Z-Y-A Cluster' }, role: { vi: 'Mã hóa enzyme Permease vận chuyển lactose qua màng tế bào.', en: 'Encodes Permease to transport lactose across the membrane.' } },
      { id: 'gene_a', x: 606, w: 106, label: 'lacA', bg: stageIndex === 2 && subStep === 2 && stageProgress > 0.85 ? '#16a34a' : '#334155', info: 'genes_zya', name: { vi: 'Gene cấu trúc lacA', en: 'Structural Gene lacA' }, cat: { vi: 'Nhóm Z-Y-A', en: 'Z-Y-A Cluster' }, role: { vi: 'Mã hóa enzyme Transacetylase tham gia chuyển hóa đường.', en: 'Encodes Transacetylase involved in sugar metabolism.' } },
    ];

    // Bracket indicating Operon Lac (P + O + Z + Y + A)
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(186, 238);
    ctx.lineTo(186, 248);
    ctx.lineTo(712, 248);
    ctx.lineTo(712, 238);
    ctx.stroke();
    ctx.fillStyle = '#475569';
    ctx.font = '800 11px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('OPERON LAC (P — O — Z — Y — A)', 449, 264);

    regions.forEach((rg) => {
      ctx.fillStyle = rg.bg;
      drawRoundedRect(ctx, rg.x, trackY - 22, rg.w, 44, 10);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 13px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(rg.label, rg.x + rg.w / 2, trackY + 0.5);

      rt.registerHitbox({
        id: rg.id,
        infoKey: rg.info,
        name: rg.name,
        category: rg.cat,
        role: rg.role,
        x: rg.x,
        y: trackY - 22,
        w: rg.w,
        h: 44,
        r: 22,
        shape: 'rect',
      });
    });
    ctx.restore();

    const lacScenario =
      rt.mode === 'formula' && typeof rt.params?.lacScenario === 'string'
        ? rt.params.lacScenario
        : 'has_lac';
    const isMutO = lacScenario === 'mut_o';
    const isForcedOff = lacScenario === 'no_lac';

    // Repressor Protein logic across 3 stages (or live Step 2 scenario)
    const opCenterX = 316;
    let repX = 91;
    let repY = 122;
    let repVisible = false;
    let repDeformed = false;

    if (isMutO) {
      // Operator O mutated: Repressor hovers nearby, unable to bind Operator O
      repVisible = true;
      repX = 148;
      repY = 82;
      ctx.save();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 3]);
      drawRoundedRect(ctx, 274, trackY - 22, 84, 44, 10);
      ctx.stroke();
      ctx.restore();
    } else if (stageIndex === 0 || isForcedOff) {
      if (subStep === 2) {
        repVisible = true;
        const flyU = stageIndex === 0 ? Math.min(1, stageProgress * 2.1) : 1;
        const pos = quadBezier(91, 132, 200, 74, opCenterX, trackY - 40, easeInOutCubic(flyU));
        repX = pos.x;
        repY = pos.y;
        if (flyU >= 0.96) {
          rt.emitMilestone('rep_lock', () => {
            rt.sfx.pair();
            rt.spawnParticles(opCenterX, trackY - 26, '#ef4444', 16, 120);
          });
        }
      }
    } else if (stageIndex === 1) {
      repVisible = true;
      if (subStep === 1) {
        repX = opCenterX;
        repY = trackY - 40;
      } else {
        // Lactose flies in and deforms repressor off Operator O
        const lacFlyU = Math.min(1, stageProgress * 2.2);
        const lacPos = quadBezier(
          90,
          44,
          195,
          62,
          opCenterX - 24,
          trackY - 44,
          easeInOutCubic(lacFlyU)
        );
        if (lacFlyU >= 0.95) {
          rt.emitMilestone('lac_bind', () => {
            rt.sfx.pair();
            rt.spawnParticles(opCenterX, trackY - 44, '#eab308', 16, 130);
          });
        }

        const detachU = Math.max(0, Math.min(1, (stageProgress - 0.45) / 0.55));
        repDeformed = detachU > 0.05;
        const detPos = quadBezier(
          opCenterX,
          trackY - 40,
          255,
          96,
          148,
          82,
          easeInOutCubic(detachU)
        );
        repX = detPos.x;
        repY = detPos.y;

        if (detachU > 0.12) {
          rt.emitMilestone('rep_release', () => {
            rt.sfx.snap();
            rt.spawnParticles(opCenterX, trackY - 26, '#38bdf8', 14, 115);
          });
        }

        // Draw Lactose molecule bound or flying
        const lx = detachU > 0.05 ? repX - 32 : lacPos.x;
        const ly = detachU > 0.05 ? repY : lacPos.y;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(14, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(-14, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 9px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Lac', 0, 0.5);
        ctx.restore();

        rt.registerHitbox({
          id: 'lactose_actor',
          infoKey: 'lactose',
          name: { vi: 'Đường Lactose (Chất cảm ứng)', en: 'Lactose (Inducer)' },
          category: { vi: 'Chất cảm ứng', en: 'Inducer' },
          role: {
            vi: 'Gắn vào protein ức chế, biến đổi cấu hình khiến protein này tách khỏi vùng O.',
            en: 'Binds the Repressor, changing its shape so it detaches from Operator O.',
          },
          x: lx,
          y: ly,
          r: 20,
          shape: 'circle',
        });
      }
    } else {
      // Stage 3: Inactive repressor + lactose floating aside
      repVisible = true;
      repDeformed = true;
      repX = 148;
      repY = 82;
      ctx.save();
      ctx.translate(repX - 32, repY);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(12, 0);
      ctx.lineTo(0, 12);
      ctx.lineTo(-12, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (repVisible) {
      ctx.save();
      ctx.translate(repX, repY);
      if (repDeformed) {
        ctx.rotate(-0.22);
        ctx.scale(1.05, 0.82);
      }
      ctx.fillStyle = repDeformed ? '#f97316' : '#ef4444';
      ctx.strokeStyle = repDeformed ? '#9a3412' : '#991b1b';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, -34, -18, 68, 36, repDeformed ? 18 : 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        repDeformed
          ? lang === 'en'
            ? 'Inactive'
            : 'Bất hoạt'
          : lang === 'en'
          ? 'Repressor'
          : 'Ức chế',
        0,
        0.5
      );
      ctx.restore();

      rt.registerHitbox({
        id: 'repressor_actor',
        infoKey: 'repressor',
        name: { vi: 'Protein ức chế', en: 'Repressor Protein' },
        category: { vi: 'Yếu tố điều hòa', en: 'Regulatory Factor' },
        role: {
          vi: 'Khi không có lactose: khóa chặt vùng O. Khi có lactose: bị bất hoạt và rời khỏi vùng O.',
          en: 'Without lactose: locks Operator O. With lactose: inactivated and detaches.',
        },
        x: repX - 34,
        y: repY - 18,
        w: 68,
        h: 36,
        r: 24,
        shape: 'rect',
      });
    }

    // RNA Polymerase across Stages
    if (((stageIndex === 0 && !isMutO) || isForcedOff) && subStep === 2 && (stageIndex > 0 || stageProgress > 0.35)) {
      // Blocked bounce off Operator O
      const u = stageIndex === 0 ? (stageProgress - 0.35) / 0.65 : stageProgress;
      const bounceX = 226 + Math.sin(u * Math.PI) * 34;
      if (u > 0.45) {
        rt.emitMilestone('rnap_blocked', () => {
          rt.sfx.snap();
          rt.spawnParticles(266, trackY - 36, '#ef4444', 12, 110);
        });
      }
      ctx.save();
      ctx.translate(bounceX, trackY - 40);
      ctx.fillStyle = '#8b5cf6';
      ctx.strokeStyle = '#5b21b6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('RNA Pol', 0, 0.5);
      ctx.restore();
    } else if ((stageIndex === 2 || isMutO) && !isForcedOff && subStep === 2) {
      // Active transcription Z-Y-A!
      const u = easeInOutCubic(stageProgress);
      const rnaX = 226 + u * 455;

      // Growing mRNA ribbon
      if (u > 0.25) {
        const mEnd = Math.min(705, rnaX);
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(374, trackY + 62);
        for (let x = 374; x <= mEnd; x += 12) {
          ctx.lineTo(x, trackY + 62 + Math.sin(x * 0.14) * 5);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Enzymes Z, Y, A popping out with spring scale
      const enzymes = [
        { name: 'β-Gal', at: 0.42, x: 427, col: '#10b981' },
        { name: 'Permease', at: 0.68, x: 543, col: '#0ea5e9' },
        { name: 'Transac.', at: 0.90, x: 659, col: '#f59e0b' },
      ];
      enzymes.forEach((ez, idx) => {
        if (u < ez.at) return;
        const popU = Math.min(1, (u - ez.at) / 0.14);
        const sc = easeOutBack(popU);
        rt.emitMilestone(`enzyme_zya_${idx}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(ez.x, trackY + 112, ez.col, 16, 130);
        });
        ctx.save();
        ctx.translate(ez.x, trackY + 114);
        ctx.scale(sc, sc);
        ctx.fillStyle = ez.col;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ez.name, 0, 0.5);
        ctx.restore();

        rt.registerHitbox({
          id: `enzyme_${idx}`,
          infoKey: 'genes_zya',
          name: { vi: `Enzyme ${ez.name}`, en: `${ez.name} Enzyme` },
          category: { vi: 'Sản phẩm Operon Lac', en: 'Lac Operon Product' },
          role: {
            vi: 'Enzyme phân giải và vận chuyển đường lactose cho vi khuẩn E. coli.',
            en: 'Enzyme responsible for lactose transport and breakdown in E. coli.',
          },
          x: ez.x,
          y: trackY + 114,
          r: 24,
          shape: 'circle',
        });
      });

      ctx.save();
      ctx.translate(rnaX, trackY - 40);
      ctx.fillStyle = '#8b5cf6';
      ctx.strokeStyle = '#5b21b6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 36, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('RNA Pol', 0, 0.5);
      ctx.restore();

      rt.registerHitbox({
        id: 'rna_pol_lac_actor',
        infoKey: 'rna_pol',
        name: { vi: 'Enzyme RNA Polymerase', en: 'RNA Polymerase' },
        category: { vi: 'Enzyme phiên mã', en: 'Transcription Enzyme' },
        role: {
          vi: 'Đang trượt qua vùng P → O → Z → Y → A phiên mã tạo 3 loại enzyme phân giải lactose.',
          en: 'Gliding across P → O → Z → Y → A to transcribe 3 lactose-digesting enzymes.',
        },
        x: rnaX,
        y: trackY - 40,
        r: 34,
        shape: 'circle',
      });
    }
  },
};

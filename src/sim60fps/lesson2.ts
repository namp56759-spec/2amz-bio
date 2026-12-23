import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

const DNA_TEMPLATE = ['TAC', 'CGA', 'ATG', 'ATT'];
const MRNA_CODONS = ['AUG', 'GCU', 'UAC', 'UAA'];
const ANTICODONS = ['UAC', 'CGA', 'AUG', 'STOP'];
const AMINO_ACIDS = ['Met', 'Ala', 'Tyr'];
const AA_COLORS = ['#10b981', '#0ea5e9', '#a855f7'];

const EXTRA_DNA_POOL = ['GCA', 'TTC', 'CCA', 'AGG', 'CTA'];
const EXTRA_MRNA_POOL = ['CGU', 'AAG', 'GGU', 'UCC', 'GAU'];
const EXTRA_ANTI_POOL = ['GCA', 'UUC', 'CCA', 'AGG', 'CUA'];
const EXTRA_AA_POOL = ['Arg', 'Lys', 'Gly', 'Ser', 'Asp'];
const EXTRA_AA_COLORS = ['#f59e0b', '#ec4899', '#14b8a6', '#6366f1', '#ef4444'];

export const SIM_LESSON_2: SimLessonModule = {
  namespace: 'SIM_LESSON_2',
  simType: 'transcription_translation',
  title: {
    vi: '📜 Bài 2: Phiên mã & Dịch mã (60fps)',
    en: '📜 Lesson 2: Transcription & Translation (60fps)',
  },
  stages: [
    {
      id: 'l2_s1',
      title: {
        vi: 'Giai đoạn 1: Phiên mã trong nhân (DNA → mRNA)',
        en: 'Stage 1: Nuclear Transcription (DNA → mRNA)',
      },
      prepPrompt: {
        vi: 'Kéo RNA Polymerase và Ribonucleotide tự do vào vùng khởi động gene để tổng hợp mRNA.',
        en: 'Drag RNA Polymerase & free Ribonucleotides onto the gene promoter to transcribe mRNA.',
      },
      animPrompt: {
        vi: 'RNA Polymerase trượt trên mạch khuôn 3\'→5\' tổng hợp phân tử mRNA 5\'AUG-GCU-UAC-UAA3\'!',
        en: 'RNA Polymerase glides along 3\'→5\' template synthesizing 5\'AUG-GCU-UAC-UAA3\' mRNA!',
      },
      summaryTitle: {
        vi: 'Phiên mã hoàn tất phân tử mRNA!',
        en: 'mRNA Transcription Complete!',
      },
      summaryDesc: {
        vi: 'Phân tử mRNA (5\' AUG - GCU - UAC - UAA 3\') đã được tổng hợp theo nguyên tắc bổ sung (A→U, T→A, G→C, C→G) và rời nhân ra tế bào chất.',
        en: 'mRNA (5\' AUG - GCU - UAC - UAA 3\') was built via complementary pairing (A→U, T→A, G→C, C→G) and enters the cytoplasm.',
      },
      durationSec: 4.5,
      trayItems: [
        {
          id: 'rna_pol',
          icon: '🧬',
          name: { vi: 'Enzyme RNA Polymerase', en: 'RNA Polymerase' },
          roleBadge: { vi: 'Phiên mã', en: 'Transcriber' },
          desc: {
            vi: 'Tháo xoắn cục bộ DNA và tổng hợp mạch mRNA theo chiều 5\'→3\'.',
            en: 'Unwinds DNA locally and builds 5\'→3\' mRNA along the 3\'→5\' template.',
          },
          color: '#8b5cf6',
        },
        {
          id: 'rntp',
          icon: '🧪',
          name: { vi: 'Ribonucleotide (A, U, G, C)', en: 'Ribonucleotides (A, U, G, C)' },
          roleBadge: { vi: 'Nguyên liệu RNA', en: 'RNA Monomers' },
          desc: {
            vi: 'Đơn phân tạo mạch mRNA (dùng U thay vì T để bắt cặp với A gốc).',
            en: 'RNA monomers using Uracil (U) instead of Thymine (T) to pair with template A.',
          },
          color: '#eab308',
        },
      ],
      dropZones: [
        {
          id: 'promoter_zone',
          x: 110,
          y: 66,
          w: 170,
          h: 64,
          label: { vi: 'Thả RNA Pol tại đây', en: 'Drop RNA Pol here' },
          accentColor: '#8b5cf6',
        },
        {
          id: 'rntp_zone',
          x: 320,
          y: 66,
          w: 170,
          h: 64,
          label: { vi: 'Thả Ribonucleotide', en: 'Drop Ribonucleotides' },
          accentColor: '#eab308',
        },
      ],
    },
    {
      id: 'l2_s2',
      title: {
        vi: 'Giai đoạn 2: Khởi đầu & Kéo dài chuỗi Polypeptide',
        en: 'Stage 2: Initiation & Polypeptide Elongation',
      },
      prepPrompt: {
        vi: 'Kéo Ribosome và phức hợp tRNA - Amino acid vào bộ ba mở đầu 5\'AUG3\' trên mRNA.',
        en: 'Drag Ribosome & tRNA-Amino acid complexes onto the start codon 5\'AUG3\'.',
      },
      animPrompt: {
        vi: 'Ribosome trượt từng bộ ba (AUG → GCU → UAC); tRNA bay vào khớp anticodon & nối liên kết peptide!',
        en: 'Ribosome reads codon by codon (AUG → GCU → UAC); tRNA docks and links peptide bonds!',
      },
      summaryTitle: {
        vi: 'Đã lắp ráp chuỗi Met — Ala — Tyr!',
        en: 'Met — Ala — Tyr Chain Assembled!',
      },
      summaryDesc: {
        vi: 'tRNA mang đối mã khớp bổ sung chính xác với từng codon trên mRNA, tạo liên kết peptide bền vững tại ribosome.',
        en: 'tRNA anticodons paired precisely with mRNA codons, forging peptide bonds inside the ribosome.',
      },
      durationSec: 5.5,
      trayItems: [
        {
          id: 'ribosome',
          icon: '⚙️',
          name: { vi: 'Ribosome (2 tiểu phần)', en: 'Ribosome (2 subunits)' },
          roleBadge: { vi: 'Bộ máy dịch mã', en: 'Translator' },
          desc: {
            vi: 'Kẹp lấy mRNA tại mã mở đầu AUG và trượt từng bộ ba theo chiều 5\'→3\'.',
            en: 'Clamps onto mRNA at start codon AUG and slides codon-by-codon (5\'→3\').',
          },
          color: '#2563eb',
        },
        {
          id: 'trna_aa',
          icon: '🚚',
          name: { vi: 'Phức hợp tRNA - Amino acid', en: 'tRNA - Amino Acid' },
          roleBadge: { vi: 'Vận chuyển aa', en: 'aa Carrier' },
          desc: {
            vi: 'Mang Met, Ala, Tyr đến ribosome nhờ bộ ba đối mã (anticodon).',
            en: 'Delivers Met, Ala, and Tyr to the ribosome via specific anticodon pairing.',
          },
          color: '#ec4899',
        },
      ],
      dropZones: [
        {
          id: 'aug_zone',
          x: 118,
          y: 210,
          w: 165,
          h: 74,
          label: { vi: 'Thả Ribosome tại AUG', en: 'Drop Ribosome at AUG' },
          accentColor: '#2563eb',
        },
        {
          id: 'trna_zone',
          x: 315,
          y: 210,
          w: 165,
          h: 74,
          label: { vi: 'Thả tRNA - Amino acid', en: 'Drop tRNA - Amino acid' },
          accentColor: '#ec4899',
        },
      ],
    },
    {
      id: 'l2_s3',
      title: {
        vi: 'Giai đoạn 3: Kết thúc tại UAA & Giải phóng Polypeptide',
        en: 'Stage 3: Termination at UAA & Polypeptide Release',
      },
      prepPrompt: {
        vi: 'Kéo Yếu tố giải phóng vào bộ ba kết thúc 5\'UAA3\' để hoàn tất dịch mã.',
        en: 'Drag Release Factor onto stop codon 5\'UAA3\' to finish translation.',
      },
      animPrompt: {
        vi: 'Ribosome gặp mã kết thúc UAA, tách 2 tiểu phần và giải phóng chuỗi Polypeptide hoàn chỉnh!',
        en: 'Ribosome hits stop codon UAA, dissociates, and releases the mature Polypeptide chain!',
      },
      summaryTitle: {
        vi: 'Hoàn thành tổng hợp Chuỗi Polypeptide!',
        en: 'Polypeptide Synthesis Complete!',
      },
      summaryDesc: {
        vi: 'Mã kết thúc UAA không mã hóa amino acid. Chuỗi Polypeptide được giải phóng và cuộn xoắn thành Protein thực hiện chức năng.',
        en: 'Stop codon UAA codes for no amino acid. The polypeptide is released to fold into a functional protein.',
      },
      durationSec: 3.8,
      trayItems: [
        {
          id: 'release_factor',
          icon: '🏁',
          name: { vi: 'Yếu tố giải phóng (Stop UAA)', en: 'Release Factor (Stop UAA)' },
          roleBadge: { vi: 'Kết thúc', en: 'Terminator' },
          desc: {
            vi: 'Nhận diện codon UAA (hoặc UAG, UGA), cắt chuỗi polypeptide khỏi tRNA cuối và tách ribosome.',
            en: 'Recognizes UAA/UAG/UGA stop codons, releases the polypeptide, and separates ribosome subunits.',
          },
          color: '#f97316',
        },
      ],
      dropZones: [
        {
          id: 'stop_zone',
          x: 525,
          y: 210,
          w: 155,
          h: 74,
          label: { vi: 'Thả tại mã kết thúc UAA', en: 'Drop at Stop UAA' },
          accentColor: '#f97316',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'U', col: '#eab308', fg: '#0f172a' },
      { lbl: 'A', col: '#22c55e', fg: '#ffffff' },
      { lbl: 'G', col: '#3b82f6', fg: '#ffffff' },
      { lbl: 'C', col: '#f97316', fg: '#ffffff' },
      { lbl: 'Met', col: '#10b981', fg: '#ffffff' },
      { lbl: 'Ala', col: '#0ea5e9', fg: '#ffffff' },
      { lbl: 'Tyr', col: '#a855f7', fg: '#ffffff' },
    ];
    return items.map((it, i) => ({
      id: `l2_brown_${i}`,
      x: 65 + ((i * 105) % (w - 130)),
      y: i < 4 ? 22 + (i % 2) * 10 : h - 24 - (i % 2) * 10,
      vx: (i % 2 === 0 ? 1 : -1) * (14 + i * 2),
      vy: (i < 4 ? 1 : -1) * 9,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: it.lbl.length > 1 ? 14 : 11,
      phase: i * 1.1,
      infoKey: it.lbl.length > 1 ? 'trna' : 'mrna',
      inspectName: {
        vi: it.lbl.length > 1 ? `Amino acid tự do (${it.lbl})` : `Ribonucleotide (${it.lbl})`,
        en: it.lbl.length > 1 ? `Free Amino Acid (${it.lbl})` : `Ribonucleotide (${it.lbl})`,
      },
      inspectCategory: {
        vi: it.lbl.length > 1 ? 'Nguyên liệu Protein' : 'Nguyên liệu RNA',
        en: it.lbl.length > 1 ? 'Protein Monomer' : 'RNA Monomer',
      },
      inspectRole: {
        vi:
          it.lbl.length > 1
            ? `Được tRNA gắn và vận chuyển vào ribosome để tổng hợp chuỗi polypeptide.`
            : `Đơn phân tự do trong nhân dùng để tổng hợp mRNA trong quá trình phiên mã.`,
        en:
          it.lbl.length > 1
            ? `Loaded onto tRNA and delivered to the ribosome for translation.`
            : `Free nuclear monomer used to build mRNA during transcription.`,
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, lang, mode, params } = rt;
    const codonsParam = mode === 'formula' && typeof params?.codons === 'number' ? params.codons : 400;
    const polyParam = mode === 'formula' && typeof params?.poly === 'number' ? Math.max(1, Math.min(6, Math.round(params.poly))) : 1;

    // Scale displayed codon count dynamically in Formula mode (100 -> 3 codons, 400 -> 6 codons, 600 -> 8 codons)
    const displayCount =
      mode === 'formula'
        ? Math.max(3, Math.min(8, Math.round(3 + ((codonsParam - 100) / 500) * 5)))
        : 4;
    const codingCount = displayCount - 1;
    const stopIdx = displayCount - 1;

    const dnaSeq: string[] = [];
    const mrnaSeq: string[] = [];
    const antiSeq: string[] = [];
    const aaSeq: string[] = [];
    const aaColSeq: string[] = [];
    if (mode === 'formula') {
      dnaSeq.push(DNA_TEMPLATE[0]);
      mrnaSeq.push(MRNA_CODONS[0]);
      antiSeq.push(ANTICODONS[0]);
      aaSeq.push(AMINO_ACIDS[0]);
      aaColSeq.push(AA_COLORS[0]);
      const midTotal = Math.max(1, displayCount - 2);
      const baseMidDna = [DNA_TEMPLATE[1], DNA_TEMPLATE[2], ...EXTRA_DNA_POOL];
      const baseMidMrna = [MRNA_CODONS[1], MRNA_CODONS[2], ...EXTRA_MRNA_POOL];
      const baseMidAnti = [ANTICODONS[1], ANTICODONS[2], ...EXTRA_ANTI_POOL];
      const baseMidAa = [AMINO_ACIDS[1], AMINO_ACIDS[2], ...EXTRA_AA_POOL];
      const baseMidCol = [AA_COLORS[1], AA_COLORS[2], ...EXTRA_AA_COLORS];
      for (let m = 0; m < midTotal; m++) {
        dnaSeq.push(baseMidDna[m % baseMidDna.length]);
        mrnaSeq.push(baseMidMrna[m % baseMidMrna.length]);
        antiSeq.push(baseMidAnti[m % baseMidAnti.length]);
        aaSeq.push(baseMidAa[m % baseMidAa.length]);
        aaColSeq.push(baseMidCol[m % baseMidCol.length]);
      }
      dnaSeq.push(DNA_TEMPLATE[3]);
      mrnaSeq.push(MRNA_CODONS[3]);
      antiSeq.push(ANTICODONS[3]);
    } else {
      dnaSeq.push(...DNA_TEMPLATE);
      mrnaSeq.push(...MRNA_CODONS);
      antiSeq.push(...ANTICODONS);
      aaSeq.push(...AMINO_ACIDS);
      aaColSeq.push(...AA_COLORS);
    }

    const codonX: number[] =
      mode === 'formula'
        ? Array.from({ length: displayCount }, (_, idx) => {
            const left = 112;
            const right = width - 92;
            return displayCount === 1 ? (left + right) / 2 : left + (idx * (right - left)) / (displayCount - 1);
          })
        : [155, 295, 435, 575];
    const boxW = mode === 'formula' ? (displayCount >= 7 ? 56 : displayCount >= 5 ? 64 : 72) : 72;
    const boxHalf = boxW / 2;
    const codonFont = mode === 'formula' && displayCount >= 7 ? '900 11.5px Nunito, Inter, sans-serif' : '900 13.5px Nunito, Inter, sans-serif';

    // 1. Nuclear Zone (Top)
    ctx.save();
    ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 26, 42, width - 52, 86, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0369a1';
    ctx.font = '900 11.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      lang === 'en'
        ? '1. NUCLEUS — DNA 3\'→5\' Template Strand'
        : '1. NHÂN TẾ BÀO — Mạch khuôn DNA 3\'→5\'',
      42,
      62
    );

    // DNA template strand line
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(46, 94);
    ctx.lineTo(width - 46, 94);
    ctx.stroke();

    dnaSeq.forEach((tri, i) => {
      const cx = codonX[i];
      ctx.fillStyle = '#0f172a';
      drawRoundedRect(ctx, cx - boxHalf, 77, boxW, 32, 8);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.font = codonFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tri, cx, 93);
    });
    ctx.restore();

    // Stage 1: Transcription animation (RNA Polymerase + growing mRNA)
    const transProg = stageIndex === 0 ? (subStep === 1 ? 0 : easeInOutCubic(stageProgress)) : 1;
    const mrnaY = stageIndex === 0 ? 142 + Math.max(0, (transProg - 0.72) / 0.28) * 106 : 248;

    if (stageIndex === 0 && subStep === 2) {
      const polX = 110 + transProg * 510;
      ctx.save();
      ctx.translate(polX, 94);
      ctx.fillStyle = '#8b5cf6';
      ctx.strokeStyle = '#5b21b6';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, -48, -18, 96, 36, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('RNA Pol', 0, 0.5);
      ctx.restore();

      rt.registerHitbox({
        id: 'rna_pol_actor',
        infoKey: 'rna_pol',
        name: { vi: 'Enzyme RNA Polymerase', en: 'RNA Polymerase' },
        category: { vi: 'Enzyme phiên mã', en: 'Transcription Enzyme' },
        role: {
          vi: 'Trượt trên mạch khuôn DNA 3\'→5\' tổng hợp phân tử mRNA 5\'→3\'.',
          en: 'Glides along 3\'→5\' DNA template to synthesize 5\'→3\' mRNA.',
        },
        x: polX - 48,
        y: 76,
        w: 96,
        h: 36,
        r: 20,
        shape: 'rect',
      });
    }

    // Draw mRNA strand & codons
    if (transProg > 0.05) {
      const visibleCodons = stageIndex === 0 ? Math.min(displayCount, Math.floor(transProg * (displayCount + 0.5))) : displayCount;
      ctx.save();
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(74, mrnaY);
      ctx.lineTo(stageIndex === 0 ? 120 + transProg * 530 : width - 64, mrnaY);
      ctx.stroke();

      ctx.fillStyle = '#b45309';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('5\' mRNA', 28, mrnaY + 4);
      ctx.fillText('3\'', width - 54, mrnaY + 4);
      ctx.restore();

      for (let i = 0; i < visibleCodons; i++) {
        const cx = codonX[i];
        if (stageIndex === 0 && subStep === 2) {
          rt.emitMilestone(`trans_codon_${i}`, () => {
            rt.sfx.pair();
            rt.spawnParticles(cx, mrnaY, '#eab308', 12, 105);
          });
        }
        const isStop = i === stopIdx;
        ctx.save();
        ctx.fillStyle = isStop ? '#fff7ed' : '#fef9c3';
        ctx.strokeStyle = isStop ? '#f97316' : '#ca8a04';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, cx - boxHalf, mrnaY - 17, boxW, 34, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isStop ? '#c2410c' : '#0f172a';
        ctx.font = codonFont;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(mrnaSeq[i], cx, mrnaY + 0.5);
        ctx.restore();

        rt.registerHitbox({
          id: i === stopIdx ? 'mrna_codon_3' : `mrna_codon_${i}`,
          infoKey: i === 0 ? 'codon_aug' : 'mrna',
          name: {
            vi: i === 0 ? 'Bộ ba mở đầu (5\'AUG3\')' : isStop ? 'Bộ ba kết thúc (5\'UAA3\')' : `Codon ${mrnaSeq[i]}`,
            en: i === 0 ? 'Start Codon (5\'AUG3\')' : isStop ? 'Stop Codon (5\'UAA3\')' : `Codon ${mrnaSeq[i]}`,
          },
          category: { vi: 'Mã di truyền mRNA', en: 'mRNA Codon' },
          role: {
            vi:
              i === 0
                ? 'Tín hiệu mở đầu dịch mã, mã hóa amino acid Methionine.'
                : isStop
                ? 'Tín hiệu kết thúc dịch mã, không mã hóa amino acid nào.'
                : `Bộ ba trên mRNA quy định amino acid ${aaSeq[i]} nhờ bắt cặp bổ sung với anticodon tRNA.`,
            en:
              i === 0
                ? 'Translation start signal encoding Methionine.'
                : isStop
                ? 'Translation stop signal encoding no amino acid.'
                : `mRNA triplet specifying ${aaSeq[i]} via tRNA anticodon pairing.`,
          },
          x: cx - boxHalf,
          y: mrnaY - 17,
          w: boxW,
          h: 34,
          r: 20,
          shape: 'rect',
        });
      }
    }

    // Stage 2 & 3: Cytoplasmic Translation (Ribosome, tRNA Bezier flight, Polypeptide chain)
    if (stageIndex >= 1) {
      let riboX = codonX[0];
      let builtAaCount = 0;

      if (stageIndex === 1) {
        if (subStep === 1) {
          riboX = codonX[0] - 58;
          builtAaCount = 0;
        } else {
          // Ribosome advances across all coding codons
          const stepPos = Math.min(codingCount - 1, Math.floor(stageProgress * codingCount));
          const subU = (stageProgress * codingCount) % 1;
          const prevX = codonX[Math.max(0, stepPos - 1)];
          const curX = codonX[stepPos];
          riboX =
            stepPos === 0
              ? curX
              : prevX + (curX - prevX) * easeInOutCubic(Math.min(1, subU * 2.2));
          builtAaCount =
            stageProgress > 0.92
              ? codingCount
              : Math.min(codingCount, Math.floor(stageProgress * codingCount + 0.55));

          // Active tRNA flying along Bezier curve into ribosome
          const activeSlot = Math.min(codingCount - 1, stepPos);
          const flyU = Math.min(1, subU * 1.45);
          const tPos = quadBezier(
            codonX[activeSlot] + 85,
            345,
            codonX[activeSlot] + 35,
            290,
            codonX[activeSlot],
            mrnaY - 38,
            easeInOutCubic(flyU)
          );

          if (flyU >= 0.85) {
            rt.emitMilestone(`trna_pair_${activeSlot}`, () => {
              rt.sfx.pair();
              rt.spawnParticles(codonX[activeSlot], mrnaY - 20, aaColSeq[activeSlot], 12, 105);
            });
          }
          if (flyU >= 0.98) {
            rt.emitMilestone(`trna_weld_${activeSlot}`, () => {
              rt.sfx.weld();
              rt.spawnParticles(codonX[activeSlot], mrnaY - 76, '#10b981', 12, 95);
            });
          }

          // Draw tRNA carrier
          ctx.save();
          ctx.translate(tPos.x, tPos.y);
          ctx.fillStyle = '#ec4899';
          ctx.strokeStyle = '#9d174d';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, -26, -10, 52, 30, 9);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`tRNA (${antiSeq[activeSlot]})`, 0, 5);

          // Attached amino acid sphere
          ctx.fillStyle = aaColSeq[activeSlot];
          ctx.beginPath();
          ctx.arc(0, -24, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.fillText(aaSeq[activeSlot], 0, -23.5);
          ctx.restore();

          rt.registerHitbox({
            id: 'trna_active',
            infoKey: 'trna',
            name: { vi: 'Phân tử tRNA vận chuyển', en: 'tRNA Adapter Molecule' },
            category: { vi: 'RNA vận chuyển', en: 'Transfer RNA' },
            role: {
              vi: 'Mang amino acid đặc hiệu và có bộ ba đối mã (anticodon) khớp bổ sung với codon trên mRNA.',
              en: 'Carries a specific amino acid and matches its anticodon to the mRNA codon.',
            },
            x: tPos.x,
            y: tPos.y,
            r: 32,
            shape: 'circle',
          });
        }
      } else {
        // Stage 3: Termination at UAA (stopIdx)
        builtAaCount = codingCount;
        const termU = subStep === 1 ? 0 : easeInOutCubic(stageProgress);
        riboX = codonX[codingCount - 1] + (codonX[stopIdx] - codonX[codingCount - 1]) * Math.min(1, termU * 1.4);

        if (subStep === 2 && termU > 0.48) {
          rt.emitMilestone('stop_release', () => {
            rt.sfx.snap();
            rt.spawnParticles(codonX[stopIdx], mrnaY, '#f97316', 22, 160);
          });
        }

        // Release factor docking
        if (subStep === 2) {
          const rfPos = quadBezier(
            codonX[stopIdx] + 75,
            345,
            codonX[stopIdx] + 25,
            292,
            codonX[stopIdx],
            mrnaY - 26,
            Math.min(1, termU * 1.6)
          );
          ctx.save();
          ctx.translate(rfPos.x, rfPos.y);
          ctx.fillStyle = '#f97316';
          ctx.strokeStyle = '#9a3412';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, -28, -14, 56, 28, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('RF (Stop)', 0, 0.5);
          ctx.restore();
        }
      }

      // Draw Ribosome (dissociating at end of Stage 3)
      const splitOffset =
        stageIndex === 2 && subStep === 2 ? Math.max(0, (stageProgress - 0.55) / 0.45) * 28 : 0;
      const riboAlpha =
        stageIndex === 2 && subStep === 2 ? Math.max(0.25, 1 - Math.max(0, (stageProgress - 0.55) / 0.45) * 0.75) : 0.88;

      if (!(stageIndex === 1 && subStep === 1)) {
        ctx.save();
        ctx.globalAlpha = riboAlpha;
        // Large subunit
        ctx.fillStyle = '#2563eb';
        ctx.strokeStyle = '#1e40af';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(riboX, mrnaY - 22 - splitOffset, 56, 28, 0, Math.PI, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Small subunit
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.ellipse(riboX, mrnaY + 22 + splitOffset, 48, 18, 0, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Ribosome', riboX, mrnaY - 28 - splitOffset);
        ctx.restore();

        // Trailing Polysome Ribosomes in Formula Sandbox Mode — ALL 1..6 ribosomes visible!
        if (rt.mode === 'formula' && polyParam > 1) {
          const extraCount = polyParam - 1;
          const availLeft = Math.max(40, riboX - 88);
          const spacing = Math.min(82, availLeft / Math.max(1, extraCount));
          for (let ex = 1; ex <= extraCount; ex++) {
            const exX = Math.max(76, riboX - ex * spacing);
            ctx.save();
            ctx.globalAlpha = 0.78;
            ctx.fillStyle = '#60a5fa';
            ctx.strokeStyle = '#1d4ed8';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.ellipse(exX, mrnaY - 18 - splitOffset, 30, 16, 0, Math.PI, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(exX, mrnaY + 18 + splitOffset, 26, 11, 0, 0, Math.PI);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 8.5px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`R${ex + 1}`, exX, mrnaY - 21 - splitOffset);

            // Mini emerging polypeptide chain rising from each extra ribosome
            const beads = Math.max(1, Math.min(4, Math.ceil((exX / width) * 5)));
            for (let b = 0; b < beads; b++) {
              ctx.fillStyle = aaColSeq[b % aaColSeq.length];
              ctx.beginPath();
              ctx.arc(exX, mrnaY - 38 - splitOffset - b * 9, 4.2, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
          ctx.save();
          ctx.fillStyle = '#0f172a';
          drawRoundedRect(ctx, 26, mrnaY + 46, 178, 22, 11);
          ctx.fill();
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.fillStyle = '#ddd6fe';
          ctx.font = '900 9.8px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            lang === 'en' ? `Polysome: ${polyParam} ribosomes → ${polyParam} chains` : `Polysome: ${polyParam} Ribosome → ${polyParam} chuỗi`,
            115,
            mrnaY + 57.5
          );
          ctx.restore();
        }

        rt.registerHitbox({
          id: 'ribosome_actor',
          infoKey: 'ribosome',
          name: { vi: 'Ribosome', en: 'Ribosome' },
          category: { vi: 'Bào quan dịch mã', en: 'Translation Organelle' },
          role: {
            vi: 'Đọc từng bộ ba trên mRNA theo chiều 5\'→3\' và xúc tác nối các amino acid.',
            en: 'Reads mRNA codons 5\'→3\' and catalyzes peptide bond formation.',
          },
          x: riboX,
          y: mrnaY,
          r: 48,
          shape: 'circle',
        });
      }

      // Formula mode visual scale (polysome ribosomes R2..R5) responds directly to sliders; callout badge is drawn cleanly by engine.ts

      // Draw Assembled Polypeptide Chain floating up when released
      if (builtAaCount > 0) {
        const floatUp =
          stageIndex === 2 && subStep === 2
            ? Math.max(0, (stageProgress - 0.55) / 0.45) * 26
            : 0;
        const polyY = 165 - floatUp;
        const startPolyX = 110;

        ctx.save();
        ctx.fillStyle = '#047857';
        ctx.font = '900 11.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          lang === 'en' ? 'Polypeptide Chain:' : 'Chuỗi Polypeptide:',
          startPolyX - 18,
          polyY - 24
        );

        for (let a = 0; a < builtAaCount; a++) {
          const aaStep = mode === 'formula' ? Math.min(58, 430 / Math.max(1, codingCount)) : 58;
          const ax = startPolyX + a * aaStep;
          const aaR = mode === 'formula' && codingCount > 5 ? 14 : 17;
          if (a > 0) {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(ax - aaStep + aaR, polyY);
            ctx.lineTo(ax - aaR, polyY);
            ctx.stroke();
          }
          ctx.fillStyle = aaColSeq[a % aaColSeq.length];
          ctx.beginPath();
          ctx.arc(ax, polyY, aaR, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = aaR < 16 ? '900 9.5px Nunito, Inter, sans-serif' : '900 11px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(aaSeq[a % aaSeq.length], ax, polyY + 0.5);
        }
        ctx.restore();

        rt.registerHitbox({
          id: 'poly_chain',
          infoKey: 'polypeptide',
          name: {
            vi: `Chuỗi Polypeptide (${aaSeq.slice(0, builtAaCount).join('-')})`,
            en: `Polypeptide Chain (${aaSeq.slice(0, builtAaCount).join('-')})`,
          },
          category: { vi: 'Sản phẩm dịch mã', en: 'Translation Product' },
          role: {
            vi: 'Chuỗi các amino acid liên kết bằng liên kết peptide, cuộn xoắn tạo phân tử Protein.',
            en: 'Chain of amino acids joined by peptide bonds that folds into a functional protein.',
          },
          x: startPolyX - 20,
          y: polyY - 20,
          w: builtAaCount * (mode === 'formula' ? Math.min(58, 430 / Math.max(1, codingCount)) : 58),
          h: 40,
          r: 22,
          shape: 'rect',
        });
      }
    }
  },
};

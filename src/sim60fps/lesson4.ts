import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

interface MutConfig {
  codons: string[];
  aas: string[];
  mutIndex: number;
  summaryVi: string;
  summaryEn: string;
}

const MUT_CONFIGS: Record<string, MutConfig> = {
  sub: {
    codons: ['AUG', 'GUA', 'CCU', 'GGC'],
    aas: ['Met', 'Val (!)', 'Pro', 'Gly'],
    mutIndex: 1,
    summaryVi: 'Thay thế 1 cặp nu (GAA → GUA): Đổi đúng 1 amino acid (Glu → Val, bệnh hồng cầu hình liềm), khung đọc giữ nguyên.',
    summaryEn: '1-Base Substitution (GAA → GUA): Alters only 1 amino acid (Glu → Val, sickle-cell), reading frame intact.',
  },
  ins: {
    codons: ['AUG', 'AGA', 'ACC', 'UGG'],
    aas: ['Met', 'Arg (!)', 'Thr (!)', 'Trp (!)'],
    mutIndex: 1,
    summaryVi: 'Thêm 1 cặp nu: Gây ĐỘT BIẾN DỊCH KHUNG từ vị trí thêm đến cuối gene, làm biến đổi hàng loạt amino acid!',
    summaryEn: '1-Base Insertion: Causes a FRAMESHIFT mutation altering every downstream codon and amino acid!',
  },
  del: {
    codons: ['AUG', 'AAC', 'CUG', 'GC-'],
    aas: ['Met', 'Asn (!)', 'Leu (!)', 'Err (!)'],
    mutIndex: 1,
    summaryVi: 'Mất 1 cặp nu: Làm lệch khung đọc bộ ba từ vị trí mất trở về sau, thay đổi nghiêm trọng chuỗi Polypeptide!',
    summaryEn: '1-Base Deletion: Shifts the downstream reading frame, severely disrupting the Polypeptide chain!',
  },
};

const WT_CODONS = ['AUG', 'GAA', 'CCU', 'GGC'];
const WT_AAS = ['Met', 'Glu', 'Pro', 'Gly'];

export const SIM_LESSON_4: SimLessonModule = {
  namespace: 'SIM_LESSON_4',
  simType: 'gene_mutation',
  title: {
    vi: '⚡ Bài 4: Đột biến gene (60fps)',
    en: '⚡ Lesson 4: Gene Mutations (60fps)',
  },
  variantLabel: { vi: 'Chọn dạng đột biến điểm:', en: 'Mutation Type:' },
  variants: [
    { id: 'sub', label: { vi: 'Thay thế 1 cặp (GAA→GUA)', en: 'Substitution (GAA→GUA)' }, color: '#f59e0b' },
    { id: 'ins', label: { vi: 'Thêm 1 cặp (Dịch khung)', en: 'Insertion (Frameshift)' }, color: '#ef4444' },
    { id: 'del', label: { vi: 'Mất 1 cặp (Dịch khung)', en: 'Deletion (Frameshift)' }, color: '#8b5cf6' },
  ],
  stages: [
    {
      id: 'l4_s1',
      title: {
        vi: 'Giai đoạn 1: Trình tự Gene gốc chuẩn (Đối chứng)',
        en: 'Stage 1: Normal Wild-Type Sequence (Baseline)',
      },
      prepPrompt: {
        vi: 'Kéo Gene gốc chuẩn vào vùng đối chứng để xác lập chuỗi Polypeptide bình thường trước đột biến.',
        en: 'Drag the Wild-Type Gene onto the target zone to establish the normal baseline polypeptide.',
      },
      animPrompt: {
        vi: 'Đang dịch mã trình tự chuẩn: AUG - GAA - CCU - GGC → Met - Glu - Pro - Gly.',
        en: 'Translating baseline sequence: AUG - GAA - CCU - GGC → Met - Glu - Pro - Gly.',
      },
      summaryTitle: {
        vi: 'Đã xác lập chuỗi chuẩn Met — Glu — Pro — Gly!',
        en: 'Baseline Met — Glu — Pro — Gly Established!',
      },
      summaryDesc: {
        vi: 'Khi chưa có tác nhân đột biến, các bộ ba được đọc chính xác tạo chuỗi Polypeptide bình thường.',
        en: 'Without mutagens, codons are read accurately to produce a normal functional Polypeptide.',
      },
      durationSec: 3.6,
      trayItems: [
        {
          id: 'wt_gene',
          icon: '🧬',
          name: { vi: 'Bản sao Gene chuẩn', en: 'Wild-Type Gene' },
          roleBadge: { vi: 'Đối chứng', en: 'Reference' },
          desc: {
            vi: 'Đoạn mã hóa chuẩn gồm 4 bộ ba để so sánh mức độ biến đổi sau đột biến.',
            en: 'Standard 4-codon reference segment used to compare post-mutation changes.',
          },
          color: '#10b981',
        },
      ],
      dropZones: [
        {
          id: 'wt_zone',
          x: 245,
          y: 92,
          w: 220,
          h: 64,
          label: { vi: 'Thả Gene chuẩn tại đây', en: 'Drop Reference Gene here' },
          accentColor: '#10b981',
        },
      ],
    },
    {
      id: 'l4_s2',
      title: {
        vi: 'Giai đoạn 2: Tác nhân đột biến tác động lên cặp Nucleotide',
        en: 'Stage 2: Mutagen Alters Nucleotide Sequence',
      },
      prepPrompt: {
        vi: 'Chọn dạng đột biến ở trên rồi kéo Tác nhân đột biến (5-BU / Tia UV) vào bộ ba số 2 (GAA).',
        en: 'Select a mutation type above and drag the Mutagen (5-BU / UV) onto codon #2 (GAA).',
      },
      animPrompt: {
        vi: 'Tác nhân đột biến va chạm làm biến đổi cặp nucleotide tại vị trí bộ ba số 2!',
        en: 'Mutagen strikes codon #2, altering the nucleotide sequence!',
      },
      summaryTitle: {
        vi: 'Trình tự mRNA đã bị đột biến!',
        en: 'mRNA Sequence Mutated!',
      },
      summaryDesc: {
        vi: 'Tùy thuộc vào dạng Thay thế hay Thêm/Mất mà số lượng bộ ba phía sau bị ảnh hưởng sẽ khác nhau hoàn toàn.',
        en: 'Depending on substitution vs. insertion/deletion, downstream codons are affected very differently.',
      },
      durationSec: 4.0,
      trayItems: [
        {
          id: 'mutagen',
          icon: '☢️',
          name: { vi: 'Tác nhân đột biến (5-BU / Tia UV)', en: 'Mutagen (5-BU / UV)' },
          roleBadge: { vi: 'Gây đột biến điểm', en: 'Point Mutagen' },
          desc: {
            vi: 'Gây bắt cặp nhầm (thay thế) hoặc đứt gãy chèn/mất 1 cặp nucleotide trên gene.',
            en: 'Causes base mispairing (substitution) or 1-base insertion/deletion.',
          },
          color: '#ef4444',
        },
      ],
      dropZones: [
        {
          id: 'codon2_zone',
          x: 238,
          y: 92,
          w: 132,
          h: 64,
          label: { vi: 'Thả Tác nhân vào GAA', en: 'Drop Mutagen at GAA' },
          accentColor: '#ef4444',
        },
      ],
    },
    {
      id: 'l4_s3',
      title: {
        vi: 'Giai đoạn 3: Dịch mã & Đánh giá hậu quả lên Protein',
        en: 'Stage 3: Translation & Protein Impact',
      },
      prepPrompt: {
        vi: 'Kéo Ribosome vào mRNA đột biến để kiểm tra sự thay đổi của chuỗi Polypeptide.',
        en: 'Drag Ribosome onto mutated mRNA to observe the Polypeptide outcome.',
      },
      animPrompt: {
        vi: 'Ribosome đang giải mã mRNA sau đột biến — quan sát các amino acid bị biến đổi màu cam/đỏ!',
        en: 'Ribosome translates mutated mRNA — observe altered amino acids highlighted in orange/red!',
      },
      summaryTitle: {
        vi: 'Hoàn tất phân tích hậu quả Đột biến gene!',
        en: 'Gene Mutation Impact Analyzed!',
      },
      summaryDesc: {
        vi: 'Đột biến thêm/mất (dịch khung) làm thay đổi hàng loạt amino acid, thường nghiêm trọng hơn đột biến thay thế 1 cặp nu.',
        en: 'Frameshift mutations (insertion/deletion) alter many amino acids, usually far worse than 1-base substitutions.',
      },
      durationSec: 4.4,
      trayItems: [
        {
          id: 'ribo_check',
          icon: '⚙️',
          name: { vi: 'Ribosome giải mã mRNA', en: 'Decoding Ribosome' },
          roleBadge: { vi: 'Kiểm tra Protein', en: 'Protein Check' },
          desc: {
            vi: 'Dịch mã từng bộ ba sau đột biến để tạo chuỗi Polypeptide mới (allele mới).',
            en: 'Translates mutated codons to assemble the altered Polypeptide (new allele).',
          },
          color: '#2563eb',
        },
      ],
      dropZones: [
        {
          id: 'ribo_mut_zone',
          x: 92,
          y: 215,
          w: 155,
          h: 72,
          label: { vi: 'Thả Ribosome tại đây', en: 'Drop Ribosome here' },
          accentColor: '#2563eb',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (w, h): BrownianMolecule[] => {
    const items = [
      { lbl: '5-BU', col: '#ef4444', fg: '#ffffff', key: 'mut_sub' },
      { lbl: 'UV', col: '#f59e0b', fg: '#0f172a', key: 'mut_frame' },
      { lbl: 'Val', col: '#f97316', fg: '#ffffff', key: 'allele_new' },
      { lbl: 'Glu', col: '#22c55e', fg: '#ffffff', key: 'polypeptide' },
      { lbl: 'Arg', col: '#a855f7', fg: '#ffffff', key: 'mut_frame' },
    ];
    return items.map((it, i) => ({
      id: `l4_brown_${i}`,
      x: 75 + i * 150,
      y: i % 2 === 0 ? 28 : h - 28,
      vx: (i % 2 === 0 ? 1 : -1) * 15,
      vy: (i % 2 === 0 ? 1 : -1) * 8,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: 13,
      phase: i * 1.2,
      infoKey: it.key,
      inspectName: {
        vi: it.lbl === '5-BU' || it.lbl === 'UV' ? `Tác nhân đột biến (${it.lbl})` : `Amino acid (${it.lbl})`,
        en: it.lbl === '5-BU' || it.lbl === 'UV' ? `Mutagen (${it.lbl})` : `Amino acid (${it.lbl})`,
      },
      inspectCategory: {
        vi: it.lbl === '5-BU' || it.lbl === 'UV' ? 'Tác nhân gây đột biến' : 'Đơn phân Protein',
        en: it.lbl === '5-BU' || it.lbl === 'UV' ? 'Mutagenic Agent' : 'Protein Monomer',
      },
      inspectRole: {
        vi:
          it.lbl === '5-BU'
            ? 'Chất đồng đẳng của base nitrogen gây bắt cặp nhầm dẫn tới thay thế cặp A-T bằng G-C.'
            : it.lbl === 'UV'
            ? 'Tia cực tím có thể làm sai lệch cấu trúc DNA gây đột biến điểm.'
            : 'Tham gia cấu tạo chuỗi Polypeptide sau khi dịch mã.',
        en:
          it.lbl === '5-BU'
            ? 'Base analog causing mispairing that substitutes A-T with G-C.'
            : it.lbl === 'UV'
            ? 'Ultraviolet light capable of damaging DNA and triggering point mutations.'
            : 'Building block assembled into the Polypeptide chain.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang } = rt;
    const cfg = MUT_CONFIGS[variantId] || MUT_CONFIGS.sub;
    const colX = [165, 305, 445, 585];
    const codonY = 122;
    const aaY = 254;

    const showMutatedCodons =
      (stageIndex === 1 && subStep === 2 && stageProgress > 0.45) || stageIndex === 2;
    const activeCodons = showMutatedCodons ? cfg.codons : WT_CODONS;

    // Stage 2: Mutagen flying projectile strike
    if (stageIndex === 1 && subStep === 2) {
      const strikeU = Math.min(1, stageProgress * 2.1);
      const pos = quadBezier(60, 44, 180, 46, colX[1], codonY - 12, easeInOutCubic(strikeU));
      if (strikeU >= 0.92) {
        rt.emitMilestone('mutagen_hit', () => {
          rt.sfx.snap();
          rt.spawnParticles(colX[1], codonY, '#ef4444', 24, 180);
        });
      }
      if (strikeU < 0.98) {
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 10px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5-BU', 0, 0.5);
        ctx.restore();
      }
    }

    // Label rows
    ctx.save();
    ctx.fillStyle = '#334155';
    ctx.font = '900 12px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('mRNA:', 36, codonY + 4);
    ctx.fillText('Protein:', 36, aaY + 4);
    ctx.restore();

    // Draw mRNA Codons
    activeCodons.forEach((cod, i) => {
      const cx = colX[i];
      const isMut =
        showMutatedCodons && (variantId === 'sub' ? i === 1 : i >= 1);
      const pop =
        stageIndex === 1 && subStep === 2 && stageProgress > 0.45 && isMut
          ? easeOutBack(Math.min(1, (stageProgress - 0.45) / 0.28))
          : 1;

      ctx.save();
      ctx.translate(cx, codonY);
      ctx.scale(pop, pop);
      ctx.fillStyle = isMut ? '#dc2626' : '#0f172a';
      ctx.strokeStyle = isMut ? '#fca5a5' : '#38bdf8';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, -48, -22, 96, 44, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 16px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cod, 0, 0.5);
      ctx.restore();

      rt.registerHitbox({
        id: `l4_codon_${i}`,
        infoKey: isMut ? (variantId === 'sub' ? 'mut_sub' : 'mut_frame') : 'mrna',
        name: {
          vi: isMut ? `Bộ ba đột biến (${cod})` : `Bộ ba chuẩn (${cod})`,
          en: isMut ? `Mutated Codon (${cod})` : `Normal Codon (${cod})`,
        },
        category: {
          vi: isMut
            ? variantId === 'sub'
              ? 'Đột biến thay thế'
              : 'Đột biến dịch khung'
            : 'Bộ ba mRNA',
          en: isMut
            ? variantId === 'sub'
              ? 'Base Substitution'
              : 'Frameshift Mutation'
            : 'mRNA Codon',
        },
        role: {
          vi: isMut
            ? lang === 'en'
              ? cfg.summaryEn
              : cfg.summaryVi
            : 'Mã hóa amino acid bình thường trong chuỗi polypeptide.',
          en: isMut ? cfg.summaryEn : 'Encodes a normal amino acid in the polypeptide.',
        },
        x: cx - 48,
        y: codonY - 22,
        w: 96,
        h: 44,
        r: 22,
        shape: 'rect',
      });
    });

    // Draw Polypeptide amino acids
    let visibleAas = 4;
    let useMutAas = false;
    if (stageIndex === 0) {
      visibleAas = subStep === 1 ? 0 : Math.min(4, Math.floor(stageProgress * 4.5));
      useMutAas = false;
    } else if (stageIndex === 1) {
      visibleAas = 4;
      useMutAas = false;
    } else {
      visibleAas = subStep === 1 ? 0 : Math.min(4, Math.floor(stageProgress * 4.4));
      useMutAas = true;
    }

    // Stage 3 moving ribosome
    if (stageIndex === 2 && subStep === 2) {
      const rPos = 120 + easeInOutCubic(stageProgress) * 485;
      ctx.save();
      ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, rPos - 56, codonY - 32, 112, 64, 24);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const aaList = useMutAas ? cfg.aas : WT_AAS;
    for (let i = 0; i < visibleAas; i++) {
      const ax = colX[i];
      const changed = aaList[i].includes('!');
      if ((stageIndex === 0 || stageIndex === 2) && subStep === 2) {
        rt.emitMilestone(`aa_pop_${stageIndex}_${i}`, () => {
          if (changed) rt.sfx.weld();
          else rt.sfx.pair();
          rt.spawnParticles(ax, aaY, changed ? '#f97316' : '#10b981', 12, 105);
        });
      }

      if (i > 0) {
        ctx.save();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(colX[i - 1] + 34, aaY);
        ctx.lineTo(ax - 34, aaY);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(ax, aaY);
      ctx.fillStyle = changed ? '#f97316' : '#10b981';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 13px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(aaList[i], 0, 0.5);
      ctx.restore();

      rt.registerHitbox({
        id: `l4_aa_${i}`,
        infoKey: changed ? 'allele_new' : 'polypeptide',
        name: {
          vi: changed ? `Amino acid biến đổi: ${aaList[i]}` : `Amino acid chuẩn: ${aaList[i]}`,
          en: changed ? `Altered Amino Acid: ${aaList[i]}` : `Normal Amino Acid: ${aaList[i]}`,
        },
        category: {
          vi: changed ? 'Allele đột biến' : 'Chuỗi chuẩn',
          en: changed ? 'Mutant Allele' : 'Wild-Type Chain',
        },
        role: {
          vi: changed
            ? 'Amino acid bị thay đổi do đột biến điểm, có thể làm biến đổi chức năng protein.'
            : 'Amino acid đúng với trình tự nguyên thủy.',
          en: changed
            ? 'Altered amino acid from point mutation, potentially modifying protein function.'
            : 'Matches the original wild-type protein sequence.',
        },
        x: ax,
        y: aaY,
        r: 34,
        shape: 'circle',
      });
    }

    // Formula mode: live 100-codon gene reading frame impact bar tied to mutPos slider
    if (rt.mode === 'formula') {
      const mutPos = typeof rt.params?.mutPos === 'number' ? rt.params.mutPos : 2;
      const barX = 74;
      const barY = 178;
      const barW = 432;
      const barH = 14;
      const cutFrac = Math.max(0.01, Math.min(0.99, (mutPos - 1) / 99));
      const cutX = barX + cutFrac * barW;
      const isFrame = variantId !== 'sub';
      const alteredCount = isFrame ? 100 - mutPos + 1 : 1;

      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = isFrame ? '#ef4444' : '#f59e0b';
      ctx.lineWidth = 1.4;
      drawRoundedRect(ctx, barX - 10, barY - 18, barW + 20, 44, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '800 9.8px Nunito, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        lang === 'en'
          ? `100-Codon Reading Frame | Mutation at #${mutPos}:`
          : `Khung đọc 100 codon | Đột biến tại codon #${mutPos}:`,
        barX,
        barY - 5
      );
      ctx.textAlign = 'right';
      ctx.fillStyle = isFrame ? '#fca5a5' : '#fde047';
      ctx.fillText(
        isFrame
          ? `${alteredCount} ${lang === 'en' ? 'codons shifted' : 'codon dịch khung'}`
          : lang === 'en'
          ? '≤ 1 codon altered'
          : '≤ 1 codon đổi',
        barX + barW,
        barY - 5
      );

      // Green intact prefix (1..mutPos-1)
      ctx.fillStyle = '#10b981';
      drawRoundedRect(ctx, barX, barY + 3, Math.max(4, cutX - barX), barH, 5);
      ctx.fill();

      // Downstream segment (intact green for sub, shifted red for ins/del)
      ctx.fillStyle = isFrame ? '#ef4444' : '#10b981';
      drawRoundedRect(ctx, cutX, barY + 3, Math.max(4, barX + barW - cutX), barH, 5);
      ctx.fill();

      // Mutation needle marker
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      drawRoundedRect(ctx, cutX - 4, barY, 8, barH + 6, 3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Bottom informative comparison pill
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 12px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    const note =
      stageIndex === 2 && subStep === 2 && stageProgress > 0.8
        ? lang === 'en'
          ? cfg.summaryEn
          : cfg.summaryVi
        : lang === 'en'
        ? 'Wild-type reference: AUG - GAA - CCU - GGC → Met - Glu - Pro - Gly'
        : 'Trình tự đối chứng gốc: AUG - GAA - CCU - GGC → Met - Glu - Pro - Gly';
    ctx.fillText(note.slice(0, 96), width / 2, 336);
    ctx.restore();
  },
};

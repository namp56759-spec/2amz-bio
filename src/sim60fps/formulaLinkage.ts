import { drawRoundedRect, easeInOutCubic } from './engine';
import {
  SimLang,
  Step2ClauseChartSpec,
  Step2FormulaToken,
  Step2LabChallenge,
  Step2LiveTelemetry,
} from './types';

function num(params: Record<string, number | string>, key: string, fallback: number): number {
  const v = Number(params[key]);
  return Number.isFinite(v) ? v : fallback;
}

function str(params: Record<string, number | string>, key: string, fallback: string): string {
  const v = params[key];
  return typeof v === 'string' && v.length > 0 ? v : fallback;
}

function fmt(val: number, lang: SimLang): string {
  return Number.isInteger(val)
    ? val.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN')
    : Number(val.toFixed(2)).toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
}

// ==================== 1. INTERACTIVE TOKENIZED FORMULAS ====================
// Turns static symbolic formulas into live, color-coded, scrubbable equations
// where parameters can be dragged inline and variables laser-tether to Canvas.
export function getClauseTokens(
  clauseId: string,
  params: Record<string, number | string>,
  variantId: string,
  lang: SimLang
): Step2FormulaToken[] | null {
  switch (clauseId) {
    // --- Lesson 1: DNA Replication ---
    case 'dna_c1_len': {
      const pairs = num(params, 'pairs', 1200);
      return [
        { kind: 'var', text: 'N', hitboxIds: ['tpl_top', 'tpl_bot'], color: '#38bdf8', hint: { vi: 'Tổng số Nu trên 2 mạch khuôn', en: 'Total nucleotides on both strands' } },
        { kind: 'op', text: ' = 2 × ' },
        { kind: 'param', text: `${fmt(pairs, lang)} cặp`, paramKey: 'pairs', hitboxIds: ['tpl_top', 'tpl_bot'], color: '#38bdf8', hint: { vi: 'Kéo ngang để đổi số cặp Nu (N/2)', en: 'Drag horizontally to change base pairs' } },
        { kind: 'op', text: '   |   ' },
        { kind: 'var', text: 'L', hitboxIds: ['tpl_top'], color: '#0ea5e9', hint: { vi: 'Chiều dài vật lý sợi DNA (Å)', en: 'Physical helix length (Å)' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(pairs, lang)}`, paramKey: 'pairs', color: '#38bdf8', hint: { vi: 'Kéo để đổi chiều dài gene', en: 'Drag to resize gene length' } },
        { kind: 'op', text: ' × 3,4 Å' },
      ];
    }
    case 'dna_c2_hbonds': {
      const pairs = num(params, 'pairs', 1200);
      const pctA = num(params, 'pctA', 25);
      const N = pairs * 2;
      const A = Math.round((N * pctA) / 100);
      const G = pairs - A;
      return [
        { kind: 'var', text: 'H', hitboxIds: ['helicase_actor'], color: '#eab308', hint: { vi: 'Tổng liên kết H do Helicase cắt đứt', en: 'Total H-bonds unzipped by Helicase' } },
        { kind: 'op', text: ' = 2×' },
        { kind: 'var', text: `A(${fmt(A, lang)})`, hitboxIds: ['tpl_top', 'tpl_bot'], color: '#22c55e', hint: { vi: 'Số cặp A=T (2 liên kết H)', en: 'A=T pairs (2 H-bonds)' } },
        { kind: 'op', text: ' + 3×' },
        { kind: 'var', text: `G(${fmt(G, lang)})`, hitboxIds: ['tpl_top', 'tpl_bot'], color: '#3b82f6', hint: { vi: 'Số cặp G≡C (3 liên kết H)', en: 'G≡C pairs (3 H-bonds)' } },
        { kind: 'op', text: '  [' },
        { kind: 'param', text: `%A=${pctA}%`, paramKey: 'pctA', hitboxIds: ['helicase_actor'], color: '#f59e0b', hint: { vi: 'Kéo ngang để đổi tỉ lệ %A (thấy ngay số cặp A-T vs G-C đổi màu trên hình!)', en: 'Drag to shift %A (watch A-T vs G-C colors update live!)' } },
        { kind: 'op', text: ']' },
      ];
    }
    case 'dna_c3_nt': {
      const pairs = num(params, 'pairs', 1200);
      const k = num(params, 'cycles', 3);
      return [
        { kind: 'var', text: 'N_mt', hitboxIds: ['dna_pol_top', 'dna_pol_bot'], color: '#10b981', hint: { vi: 'Nucleotide tự do DNA Pol lắp vào mạch mới', en: 'Free nucleotides assembled by DNA Pol' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(pairs * 2, lang)} nu`, paramKey: 'pairs', hitboxIds: ['tpl_top'], color: '#38bdf8', hint: { vi: 'Kéo để đổi kích thước N của DNA gốc', en: 'Drag to change parental N' } },
        { kind: 'op', text: ' × (2^' },
        { kind: 'param', text: `k=${k}`, paramKey: 'cycles', hitboxIds: ['leading_strand_hb', 'lagging_strand_hb'], color: '#ec4899', hint: { vi: 'Kéo ngang để đổi số lần tái bản k', en: 'Drag to change replication cycles k' } },
        { kind: 'op', text: ' − 1)' },
      ];
    }
    case 'dna_c4_semicon': {
      const k = num(params, 'cycles', 3);
      return [
        { kind: 'var', text: lang === 'en' ? 'Total DNA' : 'Tổng DNA', hitboxIds: ['ligase_actor', 'leading_strand_hb'], color: '#ec4899', hint: { vi: 'Tháp DNA con sau khi Ligase hàn nối', en: 'Daughter DNA stack after Ligase seals' } },
        { kind: 'op', text: ' = 2^' },
        { kind: 'param', text: `k=${k}`, paramKey: 'cycles', hitboxIds: ['ligase_actor'], color: '#ec4899', hint: { vi: 'Kéo ngang để thay đổi số đợt nhân đôi k', en: 'Drag to scale cycles k' } },
        { kind: 'op', text: '   |   ' },
        { kind: 'var', text: lang === 'en' ? '2 hybrid' : '2 mang mạch cũ', hitboxIds: ['tpl_top', 'tpl_bot'], color: '#0284c7', hint: { vi: '2 mạch khuôn gốc luôn giữ nguyên trong 2 phân tử', en: '2 parental strands remain in 2 hybrid molecules' } },
        { kind: 'op', text: ' + (2^k − 2) ' },
        { kind: 'var', text: lang === 'en' ? 'pure new' : 'mới 100%', hitboxIds: ['leading_strand_hb', 'lagging_strand_hb'], color: '#10b981', hint: { vi: 'Các phân tử tổng hợp hoàn toàn từ nguyên liệu mới', en: 'Molecules built 100% from new nucleotides' } },
      ];
    }

    // --- Lesson 2: Transcription & Translation ---
    case 'l2_c1_mrna': {
      const codons = num(params, 'codons', 400);
      return [
        { kind: 'var', text: 'rN', hitboxIds: ['rna_pol_actor'], color: '#8b5cf6', hint: { vi: 'Chiều dài mRNA do RNA Pol tổng hợp từ 1 mạch khuôn', en: 'mRNA length built by RNA Pol from 1 template' } },
        { kind: 'op', text: ' = N / 2 = ' },
        { kind: 'param', text: `${codons} codon`, paramKey: 'codons', hitboxIds: ['mrna_codon_*'], color: '#eab308', hint: { vi: 'Kéo ngang để đổi tổng số bộ ba trên mRNA', en: 'Drag to change total mRNA codons' } },
        { kind: 'op', text: ' × 3' },
      ];
    }
    case 'l2_c2_aa': {
      const codons = num(params, 'codons', 400);
      return [
        { kind: 'var', text: 'aa_chuỗi', hitboxIds: ['poly_chain'], color: '#10b981', hint: { vi: 'Số amino acid còn lại trong chuỗi hoàn chỉnh', en: 'Amino acids remaining in mature polypeptide' } },
        { kind: 'op', text: ' = (' },
        { kind: 'param', text: `${codons} codon`, paramKey: 'codons', hitboxIds: ['ribosome_actor'], color: '#38bdf8', hint: { vi: 'Kéo ngang để đổi số bộ ba mRNA', en: 'Drag to change mRNA codons' } },
        { kind: 'op', text: ') − 1(' },
        { kind: 'var', text: 'Stop', hitboxIds: ['mrna_codon_3'], color: '#f97316', hint: { vi: 'Mã kết thúc UAA không gọi tRNA', en: 'Stop codon UAA recruits no tRNA' } },
        { kind: 'op', text: ') − 1(' },
        { kind: 'var', text: 'Met', hitboxIds: ['trna_active'], color: '#ec4899', hint: { vi: 'Met mở đầu bị cắt bỏ sau dịch mã', en: 'Initial Met cleaved post-translation' } },
        { kind: 'op', text: ')' },
      ];
    }
    case 'l2_c3_poly': {
      const codons = num(params, 'codons', 400);
      const poly = num(params, 'poly', 3);
      return [
        { kind: 'var', text: lang === 'en' ? 'Chains' : 'Số chuỗi', hitboxIds: ['poly_chain'], color: '#10b981', hint: { vi: 'Mỗi Ribosome tạo 1 chuỗi polypeptide giống hệt nhau', en: 'Each ribosome produces 1 identical chain' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `k_ribo=${poly}`, paramKey: 'poly', hitboxIds: ['ribosome_actor'], color: '#8b5cf6', hint: { vi: 'Kéo ngang để thêm/bớt Ribosome trượt Polysome ngay trên hình!', en: 'Drag to add/remove Polysome ribosomes live on Canvas!' } },
        { kind: 'op', text: '   |   aa_mt = k_ribo × (' },
        { kind: 'param', text: `${codons}`, paramKey: 'codons', color: '#eab308' },
        { kind: 'op', text: ' − 1)' },
      ];
    }

    // --- Lesson 3: Operon Lac ---
    case 'l3_c1_off':
      return [
        { kind: 'var', text: 'Gene R', hitboxIds: ['gene_r'], color: '#6366f1', hint: { vi: 'Nằm ngoài Operon Lac, tạo protein ức chế', en: 'Outside Operon Lac; encodes Repressor' } },
        { kind: 'op', text: ' → ' },
        { kind: 'var', text: lang === 'en' ? 'Repressor' : 'Ức chế', hitboxIds: ['repressor_actor'], color: '#ef4444', hint: { vi: 'Khóa chặn vùng O khi vắng Lactose', en: 'Locks Operator O without Lactose' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: 'Vùng O', hitboxIds: ['operator_o'], color: '#f59e0b', hint: { vi: 'Công tắc đóng/mở cụm gene Z-Y-A', en: 'On/Off switch for Z-Y-A' } },
        { kind: 'op', text: variantId === 'mut_o' ? ' (O⁻) → LUÔN BẬT' : ' → TẮT Z-Y-A' },
      ];
    case 'l3_c2_ind':
      return [
        { kind: 'var', text: 'Lactose', hitboxIds: ['lactose_actor'], color: '#eab308', hint: { vi: 'Chất cảm ứng bám vào Protein ức chế', en: 'Inducer binding Repressor protein' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: lang === 'en' ? 'Repressor' : 'Ức chế', hitboxIds: ['repressor_actor'], color: '#ef4444', hint: { vi: 'Biến đổi cấu hình 3D → bật rời DNA', en: '3D shape shifts → detaches from DNA' } },
        { kind: 'op', text: ' ➔ ' },
        { kind: 'var', text: lang === 'en' ? 'Open O' : 'Mở Vùng O', hitboxIds: ['operator_o'], color: '#10b981', hint: { vi: 'Đường từ P qua Z-Y-A thông thoáng', en: 'Path from P to Z-Y-A opens' } },
      ];
    case 'l3_c3_on':
      return [
        { kind: 'var', text: 'RNA Pol', hitboxIds: ['rna_pol_lac_actor', 'promoter_p'], color: '#0ea5e9', hint: { vi: 'Bám Promoter P, trượt qua O', en: 'Binds Promoter P, glides past O' } },
        { kind: 'op', text: ' → ' },
        { kind: 'var', text: 'Z · Y · A', hitboxIds: ['gene_z', 'gene_y', 'gene_a'], color: '#16a34a', hint: { vi: 'Phiên mã chung 1 phân tử mRNA', en: 'Co-transcribed into 1 shared mRNA' } },
        { kind: 'op', text: ' → ' },
        { kind: 'var', text: 'Z : Y : A = 1 : 1 : 1', hitboxIds: ['enzyme_*'], color: '#10b981', hint: { vi: 'Tạo đồng thời 3 enzyme phân giải Lactose', en: 'Simultaneous synthesis of 3 enzymes' } },
      ];

    // --- Lesson 4: Gene Mutation ---
    case 'l4_c1_type':
      return [
        { kind: 'var', text: 'ΔN', hitboxIds: ['l4_codon_1'], color: '#ef4444', hint: { vi: 'Thay thế = 0 | Thêm = +2 | Mất = −2 nu', en: 'Sub = 0 | Ins = +2 | Del = −2 nt' } },
        { kind: 'op', text: variantId === 'ins' ? ' (+2 nu)   |   ΔL = +3,4 Å   |   ' : variantId === 'del' ? ' (−2 nu)   |   ΔL = −3,4 Å   |   ' : ' (0 nu)   |   ΔL = 0 Å   |   ' },
        { kind: 'var', text: 'ΔH', hitboxIds: ['l4_codon_*'], color: '#38bdf8', hint: { vi: 'Biến đổi liên kết Hydrogen giữa 2 mạch', en: 'Hydrogen bond delta across strands' } },
        { kind: 'op', text: variantId === 'ins' ? ' = +2 / +3' : variantId === 'del' ? ' = −2 / −3' : ' = 0 / ±1' },
      ];
    case 'l4_c2_frame': {
      const mutPos = num(params, 'mutPos', 2);
      return [
        { kind: 'var', text: lang === 'en' ? 'Site' : 'Vị trí', hitboxIds: ['l4_codon_1'], color: '#ef4444', hint: { vi: 'Vị trí đột biến cắt ngang khung đọc', en: 'Mutation index along 100 codons' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `codon #${mutPos}`, paramKey: 'mutPos', hitboxIds: ['l4_codon_1', 'l4_codon_2'], color: '#f59e0b', hint: { vi: 'Kéo ngang để dịch điểm đột biến dọc theo thanh 100 codon!', en: 'Drag to slide mutation index along the 100-codon bar!' } },
        { kind: 'op', text: variantId === 'sub' ? '  ➔  ≤ 1 ' : `  ➔  (100 − ${mutPos} + 1) = ${101 - mutPos} ` },
        { kind: 'var', text: lang === 'en' ? 'aa altered' : 'aa bị đổi', hitboxIds: ['l4_aa_*'], color: '#f97316', hint: { vi: 'Các amino acid phía sau điểm đột biến', en: 'Downstream amino acids affected' } },
      ];
    }

    // --- Lesson 5: Chromosomal Mutation ---
    case 'l5_c1_struct': {
      const n = num(params, 'nBase', 12);
      return [
        { kind: 'var', text: '2n', hitboxIds: ['l5_wt_seg_*', 'l5_num_s1_p1'], color: '#3b82f6', hint: { vi: 'Bộ NST lưỡng bội chuẩn của loài', en: 'Standard diploid chromosome set' } },
        { kind: 'op', text: ' = 2 × ' },
        { kind: 'param', text: `n=${n}`, paramKey: 'nBase', hitboxIds: ['l5_num_s1_p1', 'l5_num_s1_p2'], color: '#38bdf8', hint: { vi: 'Kéo ngang để đổi bộ đơn bội n của loài', en: 'Drag to change species haploid count n' } },
        { kind: 'op', text: variantId === 'aneu' ? `  ➔  2n+1 = ${2 * n + 1}` : variantId === 'poly' ? `  ➔  3n = ${3 * n}` : `  ➔  2n = ${2 * n} (` },
        ...(variantId === 'aneu' || variantId === 'poly'
          ? []
          : [{ kind: 'var' as const, text: lang === 'en' ? 'structure' : 'đổi cấu trúc', hitboxIds: ['l5_mut_seg_*'], color: '#f97316', hint: { vi: 'Chỉ đổi đoạn trên NST, giữ nguyên 2n', en: 'Changes segment only, 2n unchanged' } }, { kind: 'op' as const, text: ')' }]),
      ];
    }
    case 'l5_c2_gamete': {
      const n = num(params, 'nBase', 12);
      return [
        { kind: 'var', text: variantId === 'poly' ? '4n → GT 2n' : 'Max 2n+1', hitboxIds: ['l5_num_s3_mut_gam', 'l5_num_zygote'], color: '#10b981', hint: { vi: 'Số dạng thể ba tối đa = n cặp NST', en: 'Max trisomy types = n pairs' } },
        { kind: 'op', text: '  (với ' },
        { kind: 'param', text: `n=${n}`, paramKey: 'nBase', hitboxIds: ['l5_num_zygote'], color: '#f97316', hint: { vi: 'Kéo ngang để thay đổi bộ NST n', en: 'Drag to adjust n' } },
        { kind: 'op', text: variantId === 'poly' ? ` ➔ 2n = ${2 * n})` : ` ➔ ${n} dạng)` },
      ];
    }

    // --- Lesson 6: Mendel ---
    case 'l6_c1_gamete':
      return [
        { kind: 'var', text: lang === 'en' ? 'Gametes' : 'Giao tử', hitboxIds: ['l6_s1_gam_*', 'l6_di_s1_gam_*'], color: '#eab308', hint: { vi: 'Số loại giao tử = 2^n (n = số cặp dị hợp)', en: 'Gamete types = 2^n (n = heterozygous pairs)' } },
        { kind: 'op', text: ' = 2ⁿ   |   ' },
        { kind: 'var', text: lang === 'en' ? 'Punnett Cells' : 'Số tổ hợp', hitboxIds: ['l6_parent_*', 'l6_di_parent_box'], color: '#3b82f6', hint: { vi: 'G_mẹ × G_bố = tổng số ô bảng lai', en: 'Mother × Father gametes' } },
        { kind: 'op', text: variantId === 'AaBb_AaBb' ? ' = 4 × 4 = 16' : variantId === 'Aa_aa' ? ' = 2 × 1 = 2' : ' = 2 × 2 = 4' },
      ];
    case 'l6_c2_ratio': {
      const sampleN = num(params, 'sampleN', 1600);
      return [
        { kind: 'var', text: lang === 'en' ? 'Count' : 'Số cây', hitboxIds: ['l6_tally_*', 'l6_di_ratio_*'], color: '#22c55e', hint: { vi: 'Thanh thống kê tỉ lệ kiểu hình F₂', en: 'F₂ phenotype ratio bars' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(sampleN, lang)} cây`, paramKey: 'sampleN', hitboxIds: ['l6_cell_*', 'l6_di_cell_*'], color: '#38bdf8', hint: { vi: 'Kéo ngang để thay đổi tổng quy mô mẫu F₂!', en: 'Drag to scale F₂ sample size N!' } },
        { kind: 'op', text: variantId === 'AaBb_AaBb' ? ' × (9:3:3:1)/16' : variantId === 'Aa_aa' ? ' × (1:1)/2' : ' × (3:1)/4' },
      ];
    }

    // --- Lesson 7: Gene Interaction ---
    case 'l7_c1_pathway':
      return [
        { kind: 'var', text: variantId === 'epi' ? 'Gene C' : 'Enz A', hitboxIds: ['l7_enz_a', 'l7_epi_enzc'], color: '#0284c7', hint: { vi: 'Enzyme chặng 1 trong chuỗi sinh hóa', en: 'Step 1 enzyme in pathway' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: variantId === 'epi' ? 'Át chế I' : 'Enz B', hitboxIds: ['l7_enz_b', 'l7_epi_i'], color: '#9333ea', hint: { vi: 'Enzyme chặng 2 / alen át chế I', en: 'Step 2 enzyme / epistatic I' } },
        { kind: 'op', text: ' ➔ ' },
        { kind: 'var', text: variantId === 'epi' ? 'iiC_ (Màu)' : 'A_B_ (Đỏ)', hitboxIds: ['l7_pigment_out', 'l7_epi_*'], color: '#ec4899', hint: { vi: 'Tổ hợp kiểu gen cho sản phẩm sắc tố cuối', en: 'Genotype class producing pigment' } },
      ];
    case 'l7_c2_sum': {
      const totalF2 = num(params, 'totalF2', 320);
      return [
        { kind: 'var', text: lang === 'en' ? 'F₂ Groups' : 'Nhóm F₂', hitboxIds: ['l7_s3_red_sum', 'l7_s3_white_sum', 'l7_epi_s3_*'], color: '#ec4899', hint: { vi: 'Gom từ 16 phần chuẩn (9:3:3:1)', en: 'Collapsed from 16 parts (9:3:3:1)' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(totalF2, lang)} cây`, paramKey: 'totalF2', hitboxIds: ['l7_s3_case_*', 'l7_epi_s3_*'], color: '#f59e0b', hint: { vi: 'Kéo ngang để đổi tổng số cây F₂!', en: 'Drag to scale F₂ plant count!' } },
        { kind: 'op', text: variantId === 'epi' ? ' × (13 : 3) / 16' : ' × (9 : 7) / 16' },
      ];
    }

    // --- Lesson 8: Linkage & Crossing Over ---
    case 'l8_c1_cells': {
      const f = num(params, 'fPct', 20);
      return [
        { kind: 'var', text: lang === 'en' ? '% Crossover Cells' : '% TB Có TĐC', hitboxIds: ['l8_board_s2', 'l8_chr_outer'], color: '#38bdf8', hint: { vi: 'Tỉ lệ tế bào giảm phân xảy ra bắt chéo tại Chiasma', en: 'Meiotic cells undergoing chiasma swap' } },
        { kind: 'op', text: ' = 2 × ' },
        { kind: 'param', text: `f=${f}%`, paramKey: 'fPct', hitboxIds: ['l8_chiasma_center'], color: '#f59e0b', hint: { vi: 'Kéo ngang để chỉnh tần số hoán vị f (0% → 50%)!', en: 'Drag horizontally to tune recombination f (0% → 50%)!' } },
        { kind: 'op', text: ` = ${2 * f}%` },
      ];
    }
    case 'l8_c2_gametes': {
      const f = num(params, 'fPct', 20);
      return [
        { kind: 'var', text: 'AB = ab', hitboxIds: ['l8_gam_0', 'l8_gam_3', 'l8_s3_gam_circle_0', 'l8_s3_gam_circle_3'], color: '#3b82f6', hint: { vi: '2 giao tử liên kết ≥ 25%', en: '2 linked gametes ≥ 25%' } },
        { kind: 'op', text: ' = (100 − ' },
        { kind: 'param', text: `${f}%`, paramKey: 'fPct', hitboxIds: ['l8_gam_*'], color: '#f59e0b', hint: { vi: 'Kéo ngang để chỉnh f% — thanh giao tử trên Canvas co giãn 60fps!', en: 'Drag f% — gamete bars on Canvas morph at 60fps!' } },
        { kind: 'op', text: ')/2   |   ' },
        { kind: 'var', text: 'Ab = aB', hitboxIds: ['l8_gam_1', 'l8_gam_2', 'l8_s3_gam_circle_1', 'l8_s3_gam_circle_2'], color: '#10b981', hint: { vi: '2 giao tử hoán vị ≤ 25%', en: '2 recombinant gametes ≤ 25%' } },
        { kind: 'op', text: ` = ${f}%/2` },
      ];
    }

    // --- Lesson 9: Sex-Linked ---
    case 'l9_c1_gametes':
      return [
        { kind: 'var', text: '♀ Mẹ (XX)', hitboxIds: ['l9_s1_mom'], color: '#ec4899', hint: { vi: 'Truyền 1 NST X cho cả con trai lẫn con gái', en: 'Passes X to both sons and daughters' } },
        { kind: 'op', text: '  ×  ' },
        { kind: 'var', text: '♂ Bố (XY)', hitboxIds: ['l9_s1_dad'], color: '#3b82f6', hint: { vi: 'Truyền Y cho con trai và X cho con gái', en: 'Passes Y to sons and X to daughters' } },
      ];
    case 'l9_c2_prob':
      return [
        { kind: 'var', text: 'P(Xᵃ)', hitboxIds: ['l9_s3_egg_*'], color: '#ec4899', hint: { vi: 'Xác suất trứng mang allele bệnh từ mẹ', en: 'Egg probability carrying Xᵃ' } },
        { kind: 'op', text: ' × ' },
        { kind: 'var', text: 'P(Y)', hitboxIds: ['l9_s3_sperm_*'], color: '#38bdf8', hint: { vi: 'Xác suất tinh trùng Y từ bố (= 1/2)', en: 'Sperm Y probability (= 1/2)' } },
        { kind: 'op', text: ' = ' },
        { kind: 'var', text: 'P(♂ bệnh)', hitboxIds: ['l9_s3_child_*'], color: '#f59e0b', hint: { vi: 'Xác suất nhánh con trai bị bệnh trên tổng số con', en: 'Overall affected-son branch probability' } },
      ];

    // --- Lesson 10: Extranuclear ---
    case 'l10_c1_cyto':
      return [
        { kind: 'var', text: lang === 'en' ? 'Egg Plastids ♀ (100%)' : 'Noãn ♀ (100% TB chất)', hitboxIds: ['l10_s2_egg'], color: '#16a34a', hint: { vi: 'Trứng mang toàn bộ lục lạp/ti thể cho hợp tử', en: 'Egg supplies virtually all organelles' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: lang === 'en' ? 'Pollen Nucleus ♂' : 'Hạt phấn ♂ (Nhân)', hitboxIds: ['l10_s2_pollen', 'l10_s2_gate'], color: '#eab308', hint: { vi: 'Tinh tử chỉ truyền nhân qua ống phấn', en: 'Pollen delivers nucleus only' } },
      ];

    // --- Lesson 11 & 12: Gene Tech ---
    case 'l11_c1_cut':
      return [
        { kind: 'var', text: 'Plasmid', hitboxIds: ['l11_s1_plasmid'], color: '#0284c7', hint: { vi: 'Thể truyền cắt mở bằng cùng Restrictase', en: 'Vector cut open with same Restrictase' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: lang === 'en' ? 'Sticky Ends' : 'Đầu dính khớp', hitboxIds: ['l11_s1_zoom'], color: '#f59e0b', hint: { vi: 'Cùng 1 Restrictase tạo đầu dính bổ sung', en: 'Same Restrictase creates matching sticky ends' } },
        { kind: 'op', text: ' + Ligase' },
      ];
    case 'l11_c2_select':
      return [
        { kind: 'var', text: lang === 'en' ? 'Plate A (Dies)' : 'Đĩa A (Chết)', hitboxIds: ['l11_s3_chA'], color: '#ef4444', hint: { vi: 'Chưa nhận Plasmid nên chết vì Ampicillin', en: 'Lacks plasmid → killed by Ampicillin' } },
        { kind: 'op', text: '   vs   ' },
        { kind: 'var', text: lang === 'en' ? 'Plate B/C (Ampᴿ)' : 'Đĩa B/C (Sống Ampᴿ)', hitboxIds: ['l11_s3_chB', 'l11_s3_chC'], color: '#10b981', hint: { vi: 'Mang gene đánh dấu kháng kháng sinh sống sót', en: 'Carries antibiotic resistance marker' } },
      ];
    case 'l12_c1_match':
      return [
        { kind: 'var', text: lang === 'en' ? 'Donor Gene + Promoter' : 'Gene đích + Promoter', hitboxIds: ['l12_s1_box', 'l12_s2_box'], color: '#8b5cf6', hint: { vi: 'Promoter quyết định biểu hiện đúng mô/cơ quan', en: 'Promoter targets tissue-specific expression' } },
        { kind: 'op', text: ' ➔ ' },
        { kind: 'var', text: lang === 'en' ? 'Target Product' : 'Sản phẩm thu hoạch', hitboxIds: ['l12_s3_box'], color: '#10b981', hint: { vi: 'Insulin, Gạo vàng, Ngô Bt hoặc Sữa dê', en: 'Insulin, Golden Rice, Bt Crops, or Goat Milk' } },
      ];

    // --- Lesson 13: Ecosystem Structure ---
    case 'l13_c1_comp':
      return [
        { kind: 'var', text: 'Sinh cảnh', hitboxIds: ['l13_s1_abiotic'], color: '#38bdf8', hint: { vi: 'Nhân tố vô sinh (ánh sáng, nhiệt, khoáng)', en: 'Abiotic factors (light, minerals)' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: 'SV Sản xuất', hitboxIds: ['l13_s1_prod'], color: '#22c55e', hint: { vi: 'Mắt xích bắt buộc tổng hợp chất hữu cơ', en: 'Mandatory producer guild' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: 'Tiêu thụ', hitboxIds: ['l13_s1_cons'], color: '#f59e0b', hint: { vi: 'Thiên địch kiểm soát cân bằng số lượng', en: 'Predators regulate trophic balance' } },
        { kind: 'op', text: ' + ' },
        { kind: 'var', text: 'Phân giải', hitboxIds: ['l13_s1_decomp'], color: '#a855f7', hint: { vi: 'Mắt xích bắt buộc trả khoáng cho đất', en: 'Mandatory decomposer guild' } },
      ];
    case 'l13_c2_pyr':
      return [
        { kind: 'var', text: lang === 'en' ? 'Number / Biomass' : 'Tháp SL & Sinh khối', hitboxIds: ['l13_s3_pyr_num', 'l13_s3_pyr_bio'], color: '#f59e0b', hint: { vi: 'Có thể thắt đáy đảo ngược', en: 'Can invert in special ecosystems' } },
        { kind: 'op', text: '   ≠   ' },
        { kind: 'var', text: lang === 'en' ? 'Energy Pyramid' : 'Tháp Năng lượng', hitboxIds: ['l13_s3_pyr_ene'], color: '#10b981', hint: { vi: 'LUÔN đáy rộng – đỉnh hẹp (~10%/bậc)', en: 'ALWAYS upright (~10%/tier)' } },
      ];

    // --- Lesson 14: Energy Flow ---
    case 'l14_c1_e1': {
      const e1 = num(params, 'e1Kcal', 200000);
      return [
        { kind: 'var', text: lang === 'en' ? 'Solar Input' : 'Quang năng', hitboxIds: ['l14_s1_sun'], color: '#eab308', hint: { vi: 'Nguồn năng lượng đi 1 chiều vào hệ sinh thái', en: 'One-way solar input' } },
        { kind: 'op', text: ' ➔ ' },
        { kind: 'var', text: 'E₁', hitboxIds: ['l14_s1_prod'], color: '#16a34a', hint: { vi: 'Năng lượng tích lũy ở Bậc 1 (SV Sản xuất)', en: 'Energy stored in Level 1 Producers' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(e1, lang)} kcal`, paramKey: 'e1Kcal', hitboxIds: ['l14_s1_prod'], color: '#16a34a', hint: { vi: 'Kéo ngang để thay đổi E₁ đầu vào!', en: 'Drag horizontally to adjust E₁!' } },
      ];
    }
    case 'l14_c2_eff': {
      const e1 = num(params, 'e1Kcal', 200000);
      const h = num(params, 'hPct', 10);
      return [
        { kind: 'var', text: 'E_k', hitboxIds: ['l14_s2_tier_2', 'l14_s2_tier_3'], color: '#f97316', hint: { vi: 'Năng lượng còn lại ở bậc dinh dưỡng thứ k', en: 'Remaining energy at trophic level k' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(e1, lang)}`, paramKey: 'e1Kcal', hitboxIds: ['l14_s2_tier_0'], color: '#22c55e', hint: { vi: 'Kéo để đổi E₁ ở Bậc 1', en: 'Drag to scale producer E₁' } },
        { kind: 'op', text: ' × (' },
        { kind: 'param', text: `H=${h}%`, paramKey: 'hPct', hitboxIds: ['l14_s2_tier_1', 'l14_s2_tier_2'], color: '#f97316', hint: { vi: 'Kéo ngang để đổi hiệu suất sinh thái H%!', en: 'Drag to tune trophic efficiency H%!' } },
        { kind: 'op', text: ')^(k−1)' },
      ];
    }
    case 'l14_c3_limit': {
      const e1 = num(params, 'e1Kcal', 200000);
      const h = num(params, 'hPct', 10);
      return [
        { kind: 'var', text: 'E₅', hitboxIds: ['l14_s3_cap'], color: '#ef4444', hint: { vi: 'Năng lượng sót lại ở bậc 5 gây giới hạn chuỗi', en: 'Tiny energy at Level 5 caps food chain' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `${fmt(e1, lang)}`, paramKey: 'e1Kcal', color: '#22c55e' },
        { kind: 'op', text: '×(' },
        { kind: 'param', text: `${h}%`, paramKey: 'hPct', hitboxIds: ['l14_s3_diet'], color: '#10b981', hint: { vi: 'Kéo để đổi hiệu suất H% — xem E₅ và lợi thế chuỗi ngắn đổi tức thì!', en: 'Drag H% — watch E₅ & short-chain multiplier update live!' } },
        { kind: 'op', text: ')⁴   |   ' },
        { kind: 'var', text: lang === 'en' ? 'Short Chain' : 'Bỏ 1 bậc', hitboxIds: ['l14_s3_diet'], color: '#10b981', hint: { vi: 'Ăn bậc thấp tiết kiệm 100/H lần năng lượng', en: 'Eating lower tier saves 100/H× energy' } },
        { kind: 'op', text: ` = ${Number((100 / h).toFixed(1))}×` },
      ];
    }

    // --- Lesson 15: Biogeochemical ---
    case 'l15_c1_bal': {
      const emit = variantId === 'carbon_balanced' ? 0 : num(params, 'fossilRate', 8);
      if (variantId === 'nitrogen_cycle') {
        return [
          { kind: 'var', text: 'N₂ (78%)', hitboxIds: ['l15_atm'], color: '#0284c7', hint: { vi: 'Kho Nitrogen khí quyển cây không tự hút được', en: 'Atmospheric N₂ inaccessible directly' } },
          { kind: 'op', text: ' —(Rhizobium)→ ' },
          { kind: 'var', text: 'NH₄⁺ / NO₃⁻', hitboxIds: ['l15_s2_n_*'], color: '#10b981', hint: { vi: 'Đạm khoáng dễ tiêu cho rễ cây', en: 'Usable soil ammonium/nitrate' } },
        ];
      }
      return [
        { kind: 'var', text: 'ΔCO₂', hitboxIds: ['l15_atm'], color: emit > 0 ? '#ef4444' : '#0284c7', hint: { vi: 'Tích tụ CO₂ trong khí quyển mỗi năm', en: 'Net annual CO₂ buildup in atmosphere' } },
        { kind: 'op', text: ' = (' },
        { kind: 'var', text: lang === 'en' ? 'Respiration' : 'Hô hấp', hitboxIds: ['l15_s2_c_*'], color: '#f97316', hint: { vi: 'Dòng carbon sinh vật trả lại không khí', en: 'Biological respiration return' } },
        { kind: 'op', text: ' + ' },
        { kind: 'param', text: `${emit} GtC/yr`, paramKey: 'fossilRate', hitboxIds: ['l15_atm'], color: '#ef4444', hint: { vi: 'Kéo ngang để thay đổi tốc độ đốt nhiên liệu hóa thạch!', en: 'Drag to change fossil CO₂ emission rate!' } },
        { kind: 'op', text: ') − Quang hợp' },
      ];
    }

    // --- Lesson 16: Restoration & Conservation ---
    case 'l16_c1_sust': {
      const harv = num(params, 'harvestRate', 4);
      const reg = num(params, 'regenRate', 6);
      return [
        { kind: 'var', text: lang === 'en' ? 'Net Balance' : 'Cân bằng', hitboxIds: ['l16_s1_diag'], color: harv <= reg ? '#16a34a' : '#ef4444', hint: { vi: 'Thanh sức khỏe Hệ sinh thái & đường dự báo 10 năm', en: 'Ecosystem health & 10-year forecast' } },
        { kind: 'op', text: ' = ' },
        { kind: 'param', text: `R_ph=${reg}`, paramKey: 'regenRate', hitboxIds: ['l16_s1_diag'], color: '#16a34a', hint: { vi: 'Kéo ngang để đổi tốc độ tự phục hồi', en: 'Drag to adjust regeneration rate' } },
        { kind: 'op', text: ' − ' },
        { kind: 'param', text: `R_kt=${harv}`, paramKey: 'harvestRate', hitboxIds: ['l16_s1_diag'], color: '#f97316', hint: { vi: 'Kéo ngang để đổi tốc độ khai thác', en: 'Drag to adjust harvest rate' } },
      ];
    }
    case 'l16_c2_cons':
      return [
        { kind: 'var', text: lang === 'en' ? 'In-situ + Ex-situ + Livelihoods' : 'Nguyên vị + Chuyển vị + Sinh kế', hitboxIds: ['l16_s3_sust'], color: '#10b981', hint: { vi: '3 trụ cột phục hồi bền vững trên hình', en: '3 pillars of sustainable restoration' } },
      ];

    default:
      return null;
  }
}

// ==================== 2. LIVE 60FPS TELEMETRY SYNCED TO PLAYBACK ====================
export function getClauseLiveTelemetry(
  clauseId: string,
  params: Record<string, number | string>,
  variantId: string,
  progress: number,
  stageIndex: number,
  lang: SimLang
): Step2LiveTelemetry | null {
  const p = Math.max(0, Math.min(1, progress));
  const e = easeInOutCubic(p);

  switch (clauseId) {
    case 'dna_c1_len': {
      const pairs = num(params, 'pairs', 1200);
      const curPairs = stageIndex > 0 ? pairs : Math.round(pairs * (0.2 + 0.8 * e));
      const curL = curPairs * 3.4;
      return {
        label: lang === 'en' ? 'Live Helix Span Unwound' : 'Đo trực tiếp trên hình (60fps)',
        liveExpr: `${fmt(curPairs, lang)}/${fmt(pairs, lang)} ${lang === 'en' ? 'bp' : 'cặp'}  ➔  L = ${fmt(curL, lang)} Å`,
        pct: stageIndex > 0 ? 100 : Math.round(p * 100),
        accentColor: '#38bdf8',
      };
    }
    case 'dna_c2_hbonds': {
      const pairs = num(params, 'pairs', 1200);
      const pctA = num(params, 'pctA', 25);
      const A = Math.round((pairs * 2 * pctA) / 100);
      const G = pairs - A;
      const H = 2 * A + 3 * G;
      const frac = stageIndex > 0 ? 1 : e;
      const cutH = Math.round(H * frac);
      return {
        label: lang === 'en' ? 'Helicase H-Bonds Broken Live' : 'Helicase đang cắt trực tiếp trên hình',
        liveExpr: `✂️ ${fmt(cutH, lang)} / ${fmt(H, lang)} H  (${fmt(Math.round(A * frac), lang)} A=T · ${fmt(Math.round(G * frac), lang)} G≡C)`,
        pct: Math.round(frac * 100),
        accentColor: '#eab308',
      };
    }
    case 'dna_c3_nt': {
      const pairs = num(params, 'pairs', 1200);
      const k = num(params, 'cycles', 3);
      const N = pairs * 2;
      const totalNeed = N * (Math.pow(2, k) - 1);
      const frac = stageIndex > 1 ? 1 : stageIndex < 1 ? 0 : e;
      const curCyclePool = Math.round(N * frac);
      return {
        label: lang === 'en' ? 'Free Nucleotides Snapping Live' : 'Nu tự do đang lắp vào chạc Y',
        liveExpr: `${lang === 'en' ? 'Cycle 1' : 'Đợt 1'}: ${fmt(curCyclePool, lang)}/${fmt(N, lang)} nu  |  ${k} ${lang === 'en' ? 'cycles' : 'đợt'} = ${fmt(Math.round(totalNeed * frac), lang)} nu`,
        pct: Math.round(frac * 100),
        accentColor: '#10b981',
      };
    }
    case 'dna_c4_semicon': {
      const k = num(params, 'cycles', 3);
      const total = Math.pow(2, k);
      const curDna = Math.max(1, Math.round(Math.pow(2, k * e)));
      return {
        label: lang === 'en' ? 'Semi-Conservative Doubling' : 'Nhân đôi theo cấp số 2^k',
        liveExpr: `1 → ${curDna} / ${total} DNA  (2 ${lang === 'en' ? 'hybrid' : 'mang mạch cũ'} + ${Math.max(0, curDna - 2)} ${lang === 'en' ? 'new' : 'mới'})`,
        pct: Math.round(p * 100),
        accentColor: '#ec4899',
      };
    }
    case 'l2_c1_mrna': {
      const codons = num(params, 'codons', 400);
      const rN = codons * 3;
      const frac = stageIndex > 0 ? 1 : e;
      return {
        label: lang === 'en' ? 'RNA Pol Synthesis Live' : 'RNA Pol đang phiên mã trên khuôn',
        liveExpr: `${fmt(Math.round(rN * frac), lang)} / ${fmt(rN, lang)} rNu  (${Math.round(codons * frac)}/${codons} codon)`,
        pct: Math.round(frac * 100),
        accentColor: '#8b5cf6',
      };
    }
    case 'l2_c2_aa': {
      const codons = num(params, 'codons', 400);
      const aa = codons - 2;
      const frac = stageIndex > 1 ? 1 : stageIndex < 1 ? 0 : e;
      return {
        label: lang === 'en' ? 'Ribosome Peptide Assembly' : 'Ribosome đang nối Amino acid',
        liveExpr: `${fmt(Math.round(aa * frac), lang)} / ${fmt(aa, lang)} aa (${lang === 'en' ? 'Stop & Met excluded' : 'đã trừ UAA & Met'})`,
        pct: Math.round(frac * 100),
        accentColor: '#10b981',
      };
    }
    case 'l2_c3_poly': {
      const codons = num(params, 'codons', 400);
      const poly = num(params, 'poly', 3);
      const totalAa = poly * (codons - 1);
      return {
        label: lang === 'en' ? 'Polysome Parallel Yield' : `Polysome (${poly} Ribosome) đang chạy`,
        liveExpr: `${fmt(Math.round(totalAa * e), lang)} / ${fmt(totalAa, lang)} aa_mt  ➔  ${poly} ${lang === 'en' ? 'chains' : 'chuỗi'}`,
        pct: Math.round(p * 100),
        accentColor: '#8b5cf6',
      };
    }
    case 'l3_c1_off':
    case 'l3_c2_ind':
    case 'l3_c3_on': {
      const sc = str(params, 'lacScenario', 'has_lac');
      const isOff = sc === 'no_lac';
      return {
        label: lang === 'en' ? 'Operon Switch Telemetry' : 'Trạng thái Công tắc Operon trực tiếp',
        liveExpr: isOff
          ? lang === 'en'
            ? 'Gate O: LOCKED (0% RNA Pol passage)'
            : 'Vùng O: KHÓA CỨNG (0% RNA Pol qua được)'
          : lang === 'en'
          ? `Gate O: OPEN → Transcription ${Math.round(e * 100)}% (Z=Y=A)`
          : `Vùng O: MỞ → Phiên mã ${Math.round(e * 100)}% (Z : Y : A = 1:1:1)`,
        pct: isOff ? 0 : Math.round(e * 100),
        accentColor: isOff ? '#ef4444' : '#10b981',
      };
    }
    case 'l4_c2_frame': {
      const mutPos = num(params, 'mutPos', 2);
      const scanCodon = Math.max(1, Math.min(100, Math.round(1 + e * 99)));
      const isSub = variantId === 'sub';
      const hitYet = scanCodon >= mutPos;
      const curAltered = !hitYet ? 0 : isSub ? 1 : scanCodon - mutPos + 1;
      return {
        label: lang === 'en' ? 'Live 100-Codon Frame Scanner' : 'Quét khung đọc 100 codon (60fps)',
        liveExpr: `${lang === 'en' ? 'Scanning' : 'Đang quét'} #${scanCodon}/100  ➔  ${curAltered} ${lang === 'en' ? 'altered' : 'codon sai lệch'}`,
        pct: scanCodon,
        accentColor: isSub ? '#f59e0b' : '#ef4444',
      };
    }
    case 'l6_c2_ratio': {
      const total = num(params, 'sampleN', 1600);
      const curN = Math.round(total * e);
      const isDi = variantId === 'AaBb_AaBb';
      const isTest = variantId === 'Aa_aa';
      const topShare = isDi ? Math.round((curN * 9) / 16) : isTest ? Math.round(curN / 2) : Math.round((curN * 3) / 4);
      return {
        label: lang === 'en' ? 'F₂ Offspring Sampling Live' : 'Thống kê mẫu F₂ theo tiến trình hình',
        liveExpr: `${fmt(curN, lang)}/${fmt(total, lang)} ${lang === 'en' ? 'plants' : 'cây'} (${lang === 'en' ? 'Lead group' : 'Nhóm trội chính'}: ${fmt(topShare, lang)})`,
        pct: Math.round(e * 100),
        accentColor: '#22c55e',
      };
    }
    case 'l7_c2_sum': {
      const total = num(params, 'totalF2', 320);
      const curN = Math.round(total * e);
      const isEpi = variantId === 'epi';
      const mainN = Math.round((curN * (isEpi ? 13 : 9)) / 16);
      return {
        label: lang === 'en' ? 'F₂ Interaction Tally Live' : 'Gom nhóm 16 tổ hợp trực tiếp',
        liveExpr: `${fmt(curN, lang)}/${fmt(total, lang)} ${lang === 'en' ? 'plants' : 'cây'} (${isEpi ? '13/16 Trắng' : '9/16 Đỏ'}: ${fmt(mainN, lang)})`,
        pct: Math.round(e * 100),
        accentColor: '#ec4899',
      };
    }
    case 'l8_c1_cells': {
      const f = num(params, 'fPct', 20);
      return {
        label: lang === 'en' ? 'Chiasma Cell Proportion' : 'Tỉ lệ tế bào bắt chéo tại Chiasma',
        liveExpr: `${Math.round(2 * f * e)}% / ${2 * f}% ${lang === 'en' ? 'cells swap' : 'TB có trao đổi chéo'}`,
        pct: Math.round(e * 100),
        accentColor: '#f59e0b',
      };
    }
    case 'l8_c2_gametes': {
      const f = num(params, 'fPct', 20);
      const link = (100 - f) / 2;
      const rec = f / 2;
      return {
        label: lang === 'en' ? 'Gamete Bars Filling Live' : 'Thanh tỉ lệ giao tử đang tăng trên hình',
        liveExpr: `AB/ab: ${Number((link * e).toFixed(1))}%→${link}%  |  Ab/aB: ${Number((rec * e).toFixed(1))}%→${rec}%`,
        pct: Math.round(e * 100),
        accentColor: '#10b981',
      };
    }
    case 'l14_c2_eff': {
      const e1 = num(params, 'e1Kcal', 200000);
      const h = num(params, 'hPct', 10);
      const r = h / 100;
      const tier = e < 0.34 ? 2 : e < 0.68 ? 3 : 4;
      const val = Math.round(e1 * Math.pow(r, tier - 1));
      return {
        label: lang === 'en' ? 'Energy Cascade Wave' : 'Sóng truyền năng lượng qua các bậc',
        liveExpr: `Bậc ${tier} (E_${tier}) = ${fmt(val, lang)} kcal (${h}%^( ${tier - 1} ))`,
        pct: Math.round(e * 100),
        accentColor: '#f97316',
      };
    }
    case 'l14_c3_limit': {
      const e1 = num(params, 'e1Kcal', 200000);
      const h = num(params, 'hPct', 10);
      const e5 = Number((e1 * Math.pow(h / 100, 4)).toFixed(1));
      return {
        label: lang === 'en' ? 'Level 5 Residual Energy' : 'Năng lượng còn lại tới Bậc 5',
        liveExpr: `E₅ = ${fmt(e5, lang)} kcal  |  ${lang === 'en' ? 'Skip 1 tier' : 'Bỏ 1 bậc'} = ${Number((100 / h).toFixed(1))}×`,
        pct: Math.round(e * 100),
        accentColor: '#ef4444',
      };
    }
    case 'l15_c1_bal': {
      const emit = variantId === 'carbon_balanced' ? 0 : num(params, 'fossilRate', 8);
      if (variantId === 'nitrogen_cycle') {
        return {
          label: lang === 'en' ? 'Nitrogen Conversion Progress' : 'Chuyển hóa Nitrogen trên chu trình',
          liveExpr: `N₂ → NH₄⁺ / NO₃⁻ (${Math.round(e * 100)}%)`,
          pct: Math.round(e * 100),
          accentColor: '#10b981',
        };
      }
      const yrAccum = Number((emit * e).toFixed(1));
      return {
        label: lang === 'en' ? 'Annual CO₂ Accumulation' : 'CO₂ tích tụ thêm trong 1 năm mô phỏng',
        liveExpr: emit === 0 ? 'ΔCO₂ = 0.0 GtC (Cân bằng)' : `+${yrAccum} / +${emit} GtC/năm`,
        pct: Math.round(e * 100),
        accentColor: emit > 0 ? '#ef4444' : '#0284c7',
      };
    }
    case 'l16_c1_sust': {
      const harv = num(params, 'harvestRate', 4);
      const reg = num(params, 'regenRate', 6);
      const net = reg - harv;
      const proj10 = Math.max(0, 50 + net * 5 * e);
      return {
        label: lang === 'en' ? '5-Year Stock Simulation' : 'Dự báo trữ lượng sau 5 năm (từ gốc 50 đv)',
        liveExpr: `${net >= 0 ? '+' : ''}${net}/năm  ➔  ${Math.round(proj10)} đv (${net >= 0 ? 'Phục hồi' : 'Suy giảm!'})`,
        pct: Math.min(100, Math.max(0, Math.round(proj10))),
        accentColor: net >= 0 ? '#16a34a' : '#ef4444',
      };
    }
    default:
      return null;
  }
}

// ==================== 3. INTERACTIVE SENSITIVITY CHARTS ====================
// Clicking or dragging on the mini-chart directly adjusts the parameter at 60fps!
export function getClauseChartSpec(clauseId: string): Step2ClauseChartSpec | null {
  switch (clauseId) {
    case 'dna_c1_len':
      return {
        paramKey: 'pairs',
        title: { vi: 'Đồ thị Chiều dài L theo số cặp Nu (kéo trên biểu đồ)', en: 'Length L vs Base Pairs (drag on chart)' },
        xLabel: { vi: 'Cặp Nu', en: 'bp' },
        yLabel: { vi: 'L (Å)', en: 'L (Å)' },
        minX: 600,
        maxX: 2400,
        step: 100,
        formatY: (y, lang) => `${fmt(y, lang)} Å`,
        series: [
          { label: { vi: 'L = cặp × 3,4 Å', en: 'L = bp × 3.4 Å' }, color: '#38bdf8', fn: (x) => x * 3.4 },
        ],
      };
    case 'dna_c2_hbonds':
      return {
        paramKey: 'pctA',
        title: { vi: 'Độ bền nhiệt H theo %A (giảm %A → tăng G≡C → H vọt lên)', en: 'H-Bonds vs %A (less %A = more G≡C)' },
        xLabel: { vi: '%A', en: '%A' },
        yLabel: { vi: 'Liên kết H', en: 'H-bonds' },
        minX: 10,
        maxX: 40,
        step: 5,
        formatX: (x) => `${x}%`,
        formatY: (y, lang) => `${fmt(Math.round(y), lang)} H`,
        series: [
          {
            label: { vi: 'H = 2A + 3G', en: 'H = 2A + 3G' },
            color: '#eab308',
            fn: (pctA, p) => {
              const pairs = num(p, 'pairs', 1200);
              const A = Math.round(((pairs * 2) * pctA) / 100);
              return 2 * A + 3 * (pairs - A);
            },
          },
        ],
      };
    case 'dna_c3_nt':
    case 'dna_c4_semicon':
      return {
        paramKey: 'cycles',
        title: { vi: 'Bùng nổ hàm mũ 2ᵏ qua k lần tái bản (kéo để đổi k)', en: 'Exponential 2ᵏ Growth across Cycles k' },
        xLabel: { vi: 'k', en: 'k' },
        yLabel: { vi: 'DNA con', en: 'DNAs' },
        minX: 1,
        maxX: 5,
        step: 1,
        formatX: (x) => `k=${x}`,
        formatY: (y) => `${Math.round(y)} DNA`,
        series: [
          { label: { vi: 'Tổng 2ᵏ', en: 'Total 2ᵏ' }, color: '#ec4899', fn: (k) => Math.pow(2, k) },
          { label: { vi: 'Mới 100% (2ᵏ−2)', en: 'Pure New (2ᵏ−2)' }, color: '#10b981', fn: (k) => Math.max(0, Math.pow(2, k) - 2) },
        ],
      };
    case 'l2_c1_mrna':
    case 'l2_c2_aa':
      return {
        paramKey: 'codons',
        title: { vi: 'Tỉ lệ tuyến tính rN & aa_chuỗi theo số Codon', en: 'Linear rN & Mature aa vs Codons' },
        xLabel: { vi: 'Codon', en: 'Codon' },
        yLabel: { vi: 'Số lượng', en: 'Count' },
        minX: 100,
        maxX: 600,
        step: 50,
        formatY: (y, lang) => fmt(Math.round(y), lang),
        series: [
          { label: { vi: 'rN = 3×codon', en: 'rN = 3×codon' }, color: '#eab308', fn: (c) => c * 3 },
          { label: { vi: 'aa = codon − 2', en: 'aa = codon − 2' }, color: '#10b981', fn: (c) => c - 2 },
        ],
      };
    case 'l2_c3_poly':
      return {
        paramKey: 'poly',
        title: { vi: 'Tổng aa cung cấp tăng tuyến tính theo số Ribosome', en: 'Total aa_mt vs Ribosome Count' },
        xLabel: { vi: 'Ribo', en: 'Ribo' },
        yLabel: { vi: 'aa_mt', en: 'aa_mt' },
        minX: 1,
        maxX: 6,
        step: 1,
        formatX: (x) => `${x} ribo`,
        formatY: (y, lang) => `${fmt(Math.round(y), lang)} aa`,
        series: [
          { label: { vi: 'Tổng aa_mt', en: 'Total aa_mt' }, color: '#8b5cf6', fn: (poly, p) => poly * (num(p, 'codons', 400) - 1) },
        ],
      };
    case 'l4_c2_frame':
      return {
        paramKey: 'mutPos',
        title: { vi: 'Số codon bị lệch khung theo vị trí đột biến', en: 'Altered Codons vs Mutation Position' },
        xLabel: { vi: 'Vị trí', en: 'Site' },
        yLabel: { vi: 'Codon đổi', en: 'Altered' },
        minX: 2,
        maxX: 80,
        step: 2,
        formatX: (x) => `#${x}`,
        formatY: (y) => `${Math.round(y)}`,
        series: [
          {
            label: { vi: 'Số codon sai', en: 'Altered Codons' },
            color: '#ef4444',
            fn: (pos, _p, v) => (v === 'sub' ? 1 : 101 - pos),
          },
        ],
      };
    case 'l5_c1_struct':
    case 'l5_c2_gamete':
      return {
        paramKey: 'nBase',
        title: { vi: 'Biến đổi số lượng NST theo bộ đơn bội n', en: 'Chromosome Count vs Haploid n' },
        xLabel: { vi: 'n', en: 'n' },
        yLabel: { vi: 'Số NST', en: 'Chr' },
        minX: 4,
        maxX: 24,
        step: 1,
        formatX: (x) => `n=${x}`,
        formatY: (y) => `${Math.round(y)} NST`,
        series: [
          { label: { vi: 'Thể 3n', en: '3n' }, color: '#f97316', fn: (n) => 3 * n },
          { label: { vi: 'Lưỡng bội 2n', en: '2n' }, color: '#3b82f6', fn: (n) => 2 * n },
        ],
      };
    case 'l8_c1_cells':
    case 'l8_c2_gametes':
      return {
        paramKey: 'fPct',
        title: { vi: 'Giao tử Liên kết (xanh) vs Hoán vị (lục) khi kéo f%', en: 'Linked vs Recombinant Gametes as f% varies' },
        xLabel: { vi: 'f (%)', en: 'f (%)' },
        yLabel: { vi: '% Giao tử', en: '% Gamete' },
        minX: 0,
        maxX: 50,
        step: 2,
        formatX: (x) => `${x}%`,
        formatY: (y) => `${Number(y.toFixed(1))}%`,
        thresholdY: 25,
        thresholdLabel: { vi: 'Ngưỡng PLĐL 25%', en: '25% Independent' },
        series: [
          { label: { vi: 'Liên kết (100−f)/2', en: 'Linked (100−f)/2' }, color: '#3b82f6', fn: (f) => (100 - f) / 2 },
          { label: { vi: 'Hoán vị f/2', en: 'Recomb f/2' }, color: '#10b981', fn: (f) => f / 2 },
        ],
      };
    case 'l14_c2_eff':
    case 'l14_c3_limit':
      return {
        paramKey: 'hPct',
        title: { vi: 'Độ nhạy Năng lượng Bậc 4 & Bậc 5 theo hiệu suất H%', en: 'Energy at Tier 4 & Tier 5 vs Efficiency H%' },
        xLabel: { vi: 'H (%)', en: 'H (%)' },
        yLabel: { vi: 'kcal', en: 'kcal' },
        minX: 5,
        maxX: 20,
        step: 1,
        formatX: (x) => `${x}%`,
        formatY: (y, lang) => `${fmt(Math.round(y), lang)}`,
        series: [
          { label: { vi: 'E₄ (Bậc 4)', en: 'E₄ (Tier 4)' }, color: '#f97316', fn: (h, p) => num(p, 'e1Kcal', 200000) * Math.pow(h / 100, 3) },
          { label: { vi: 'E₅ (Bậc 5)', en: 'E₅ (Tier 5)' }, color: '#ef4444', fn: (h, p) => num(p, 'e1Kcal', 200000) * Math.pow(h / 100, 4) },
        ],
      };
    case 'l15_c1_bal':
      return {
        paramKey: 'fossilRate',
        title: { vi: 'Chênh lệch CO₂ tích tụ hàng năm theo phát thải hóa thạch', en: 'Net Annual CO₂ Buildup vs Fossil Emissions' },
        xLabel: { vi: 'GtC/năm', en: 'GtC/yr' },
        yLabel: { vi: 'ΔCO₂', en: 'ΔCO₂' },
        minX: 0,
        maxX: 12,
        step: 2,
        formatX: (x) => `${x} GtC`,
        formatY: (y) => `+${Math.round(y)} GtC`,
        thresholdY: 0,
        thresholdLabel: { vi: 'Cân bằng 0', en: '0 Balance' },
        series: [
          { label: { vi: 'ΔCO₂ ròng', en: 'Net ΔCO₂' }, color: '#ef4444', fn: (r) => r },
        ],
      };
    case 'l16_c1_sust':
      return {
        paramKey: 'harvestRate',
        title: { vi: 'Cân bằng (R_ph − R_kt) khi tăng tốc độ Khai thác', en: 'Net Balance (Regen − Harvest) vs Harvest Rate' },
        xLabel: { vi: 'R_kt', en: 'R_use' },
        yLabel: { vi: 'Đv/năm', en: 'u/yr' },
        minX: 1,
        maxX: 10,
        step: 1,
        formatX: (x) => `${x}`,
        formatY: (y) => `${y >= 0 ? '+' : ''}${Math.round(y)}`,
        thresholdY: 0,
        thresholdLabel: { vi: 'Ngưỡng bền vững = 0', en: 'Sustainable = 0' },
        series: [
          { label: { vi: 'R_ph − R_kt', en: 'Regen − Harvest' }, color: '#16a34a', fn: (h, p) => num(p, 'regenRate', 6) - h },
        ],
      };
    default:
      return null;
  }
}

// ==================== 4. INTERACTIVE "THỬ THÁCH LAB" GOALS ====================
export function getSimChallenges(simType: string): Step2LabChallenge[] {
  switch (simType) {
    case 'dna_replication':
      return [
        {
          id: 'c_dna_tm',
          title: { vi: 'Thử thách 1: Thiết kế Gene Bền Nhiệt', en: 'Challenge 1: High-Stability Gene' },
          prompt: { vi: 'Chỉnh tham số để DNA dài L = 4.080 Å (1.200 cặp) nhưng có H ≥ 3.360 liên kết H!', en: 'Set DNA to L = 4,080 Å (1,200 bp) with H ≥ 3,360 H-bonds!' },
          hint: { vi: 'Giữ 1.200 cặp Nu rồi kéo giảm %A xuống ≤ 15% để tăng tỉ lệ cặp G≡C (3 liên kết H).', en: 'Keep 1,200 bp and lower %A to ≤ 15% to boost triple-bonded G≡C pairs.' },
          focusClauseId: 'dna_c2_hbonds',
          check: (p) => {
            const pairs = num(p, 'pairs', 1200);
            const pctA = num(p, 'pctA', 25);
            const A = Math.round(((pairs * 2) * pctA) / 100);
            const H = 2 * A + 3 * (pairs - A);
            return pairs === 1200 && H >= 3360;
          },
        },
        {
          id: 'c_dna_16',
          title: { vi: 'Thử thách 2: Đạt 14 DNA Mới Hoàn Toàn', en: 'Challenge 2: Reach 14 Pure-New DNAs' },
          prompt: { vi: 'Chỉnh số lần tái bản k để thu được đúng 14 phân tử DNA mới hoàn toàn (2ᵏ − 2 = 14).', en: 'Tune replication cycles k to get exactly 14 pure-new DNAs (2ᵏ − 2 = 14).' },
          hint: { vi: '2⁴ − 2 = 16 − 2 = 14 → kéo k = 4 lần.', en: '2⁴ − 2 = 14 → set k = 4 cycles.' },
          focusClauseId: 'dna_c4_semicon',
          check: (p) => num(p, 'cycles', 3) === 4,
        },
      ];
    case 'transcription_translation':
      return [
        {
          id: 'c_l2_poly',
          title: { vi: 'Thử thách: Nhà máy Polysome 1.995 aa', en: 'Challenge: 1,995 aa Polysome Factory' },
          prompt: { vi: 'Chỉnh số codon và số Ribosome để tổng môi trường cung cấp đạt đúng 1.995 aa_mt (hoặc ≥ 2.500 aa_mt)!', en: 'Adjust codons & ribosomes so total aa_mt reaches ≥ 1,995 aa!' },
          hint: { vi: 'Thử 400 codon với 5 Ribosome → 5 × 399 = 1.995 aa_mt!', en: 'Try 400 codons with 5 Ribosomes → 5 × 399 = 1,995 aa_mt!' },
          focusClauseId: 'l2_c3_poly',
          check: (p) => num(p, 'poly', 3) * (num(p, 'codons', 400) - 1) >= 1995,
        },
      ];
    case 'operon_lac':
      return [
        {
          id: 'c_l3_mut',
          title: { vi: 'Thử thách: Tìm kịch bản Luôn Bật Bất Thường', en: 'Challenge: Always-ON Mutant' },
          prompt: { vi: 'Chọn tình huống khiến Z-Y-A phiên mã liên tục ngay cả khi không cần Lactose!', en: 'Select the scenario where Z-Y-A stays ON even without Lactose!' },
          hint: { vi: 'Chọn nút tình huống "Đột biến mất O" để vô hiệu hóa ổ khóa O.', en: 'Pick the "Operator O⁻" scenario to break the repressor dock.' },
          focusClauseId: 'l3_c1_off',
          check: (p) => str(p, 'lacScenario', 'has_lac') === 'mut_o',
        },
      ];
    case 'gene_mutation':
      return [
        {
          id: 'c_l4_heavy',
          title: { vi: 'Thử thách: Tối đa hóa Hậu quả Dịch khung', en: 'Challenge: Maximize Frameshift Damage' },
          prompt: { vi: 'Chuyển sang Thêm/Mất 1 cặp và chỉnh vị trí đột biến để có ≥ 91 codon bị xô lệch!', en: 'Switch to Insertion/Deletion and position mutation so ≥ 91 codons shift!' },
          hint: { vi: 'Đột biến càng gần đầu gene (codon #2..#10) số codon bị lệch càng lớn.', en: 'Place an indel near codon #2..#10.' },
          focusClauseId: 'l4_c2_frame',
          check: (p, v) => v !== 'sub' && 101 - num(p, 'mutPos', 2) >= 91,
        },
      ];
    case 'chromosomal_mutation':
      return [
        {
          id: 'c_l5_tri',
          title: { vi: 'Thử thách: Dưa hấu Tam bội 3n = 33', en: 'Challenge: Seedless Triploid 3n = 33' },
          prompt: { vi: 'Chọn dạng Đa bội (3n) và chỉnh bộ đơn bội n để hợp tử có đúng 33 NST!', en: 'Select Polyploidy (3n) and tune n so the zygote has 33 chromosomes!' },
          hint: { vi: 'Dưa hấu có n = 11 → 3n = 33 NST.', en: 'Watermelon has n = 11 → 3n = 33.' },
          focusClauseId: 'l5_c1_struct',
          check: (p, v) => v === 'poly' && num(p, 'nBase', 12) === 11,
        },
      ];
    case 'mendel_laws':
      return [
        {
          id: 'c_l6_di',
          title: { vi: 'Thử thách: Cánh đồng 1.800 Hạt Vàng-Trơn', en: 'Challenge: 1,800 Yellow-Round Plants' },
          prompt: { vi: 'Chọn phép lai Độc lập (9:3:3:1) và chỉnh N sao cho thu được đúng 1.800 cây Vàng-Trơn (9/16)!', en: 'Select Dihybrid (9:3:3:1) and tune N to yield 1,800 Yellow-Round plants!' },
          hint: { vi: '9/16 × 3.200 = 1.800 cây → kéo tổng mẫu N = 3.200.', en: '9/16 × 3,200 = 1,800 → set N = 3,200.' },
          focusClauseId: 'l6_c2_ratio',
          check: (p, v) => v === 'AaBb_AaBb' && Math.round((num(p, 'sampleN', 1600) * 9) / 16) === 1800,
        },
      ];
    case 'gene_interaction':
      return [
        {
          id: 'c_l7_red',
          title: { vi: 'Thử thách: Đạt Đúng 900 Hoa Đỏ (9:7)', en: 'Challenge: Exact 900 Red Flowers (9:7)' },
          prompt: { vi: 'Chọn Tương tác Bổ sung (9:7) và chỉnh tổng số cây F₂ để thu được đúng 900 cây Hoa Đỏ!', en: 'Choose Complementary (9:7) and tune total F₂ for exactly 900 Red flowers!' },
          hint: { vi: '9/16 × 1.600 = 900 cây.', en: '9/16 × 1,600 = 900 plants.' },
          focusClauseId: 'l7_c2_sum',
          check: (p, v) => v === 'comp' && Math.round((num(p, 'totalF2', 320) * 9) / 16) === 900,
        },
      ];
    case 'linkage_crossing_over':
      return [
        {
          id: 'c_l8_30',
          title: { vi: 'Thử thách: Tỉ lệ Giao tử Hoán vị = 15%', en: 'Challenge: 15% Recombinant Gametes' },
          prompt: { vi: 'Kéo tần số hoán vị f để mỗi giao tử hoán vị (Ab, aB) đạt đúng 15% (và 60% tế bào có TĐC)!', en: 'Tune f% so each recombinant gamete equals 15% (60% crossover cells)!' },
          hint: { vi: 'Ab = f/2 = 15% ➔ kéo f = 30%.', en: 'Ab = f/2 = 15% ➔ set f = 30%.' },
          focusClauseId: 'l8_c2_gametes',
          check: (p) => num(p, 'fPct', 20) === 30,
        },
      ];
    case 'sex_linked':
      return [
        {
          id: 'c_l9_cross',
          title: { vi: 'Thử thách: Kích hoạt Di truyền Chéo', en: 'Challenge: Trigger Criss-Cross Inheritance' },
          prompt: { vi: 'Chọn phép lai khiến 100% con trai mắc bệnh giống mẹ, còn 100% con gái bình thường giống bố!', en: 'Select the cross where 100% sons match affected mom and 100% daughters are healthy!' },
          hint: { vi: 'Mẹ đồng hợp lặn XᵃXᵃ × Bố XᴬY.', en: 'Pick Criss-Cross (XᵃXᵃ × XᴬY).' },
          focusClauseId: 'l9_c1_gametes',
          check: (_p, v) => v === 'affected_mom',
        },
      ];
    case 'extranuclear':
      return [
        {
          id: 'c_l10_rev',
          title: { vi: 'Thử thách: Đảo ngược Kiểu hình F₁ bằng Lai nghịch', en: 'Challenge: Flip F₁ via Reciprocal Cross' },
          prompt: { vi: 'Chứng minh vai trò tế bào chất noãn mẹ bằng cách tạo F₁ 100% Lá Trắng!', en: 'Prove maternal cytoplasm dominance by producing 100% White-leaf F₁!' },
          hint: { vi: 'Chọn Lai nghịch (♀ Trắng × ♂ Xanh).', en: 'Select Reciprocal Cross (♀ White × ♂ Green).' },
          focusClauseId: 'l10_c1_cyto',
          check: (_p, v) => v === 'nghich',
        },
      ];
    case 'gene_tech_process':
      return [
        {
          id: 'c_l11_bt',
          title: { vi: 'Thử thách: Kỹ thuật Chuyển gene Thực vật', en: 'Challenge: Plant Gene Transfer' },
          prompt: { vi: 'Chuyển sang quy trình dùng Ti-Plasmid đưa gene kháng sâu Bt vào cây trồng!', en: 'Switch to the Ti-Plasmid workflow transferring the Bt gene into crops!' },
          hint: { vi: 'Chọn nút kịch bản "Gene Bt → Ti-Plasmid & Cây trồng".', en: 'Click the "Bt Gene → Ti-Plasmid & Plant" preset.' },
          focusClauseId: 'l11_c1_cut',
          check: (_p, v) => v === 'bt_plant',
        },
      ];
    case 'gene_tech_apps':
      return [
        {
          id: 'c_l12_goat',
          title: { vi: 'Thử thách: Thu Dược phẩm từ Sữa Dê', en: 'Challenge: Harvest Human Drug from Milk' },
          prompt: { vi: 'Chọn ứng dụng ghép Promoter tuyến vú để chỉ tiết protein người vào sữa!', en: 'Select the application using a mammary-gland promoter!' },
          hint: { vi: 'Chọn tình huống "Sữa dê chứa Protein người".', en: 'Select "Milk-Expressed Human Drug".' },
          focusClauseId: 'l12_c1_match',
          check: (_p, v) => v === 'goat_milk',
        },
      ];
    case 'ecosystem_structure':
      return [
        {
          id: 'c_l13_casc',
          title: { vi: 'Thử thách: Quan sát Bùng nổ Chuỗi Thức Ăn', en: 'Challenge: Observe Trophic Cascade' },
          prompt: { vi: 'Kích hoạt kịch bản Mất Thiên địch để chứng kiến hậu quả khi thiếu sinh vật tiêu thụ bậc cao!', en: 'Trigger Predators Removed to observe the consumer cascade!' },
          hint: { vi: 'Chọn "Mất Thiên địch (Rắn/Cú)".', en: 'Pick "Predators Removed".' },
          focusClauseId: 'l13_c1_comp',
          check: (_p, v) => v === 'no_predator',
        },
      ];
    case 'energy_flow':
      return [
        {
          id: 'c_l14_e3',
          title: { vi: 'Thử thách: Giữ ≥ 18.000 kcal tại Bậc 3', en: 'Challenge: Retain ≥ 18,000 kcal at Tier 3' },
          prompt: { vi: 'Điều chỉnh E₁ và Hiệu suất H% để năng lượng còn lại ở Bậc 3 (E₃) đạt ít nhất 18.000 kcal!', en: 'Adjust E₁ and H% so Tier 3 energy (E₃) reaches at least 18,000 kcal!' },
          hint: { vi: 'Tăng E₁ ≥ 800.000 kcal và H% ≥ 15% (800.000 × 15%² = 18.000)!', en: 'Raise E₁ ≥ 800,000 and H% ≥ 15%!' },
          focusClauseId: 'l14_c2_eff',
          check: (p) => num(p, 'e1Kcal', 200000) * Math.pow(num(p, 'hPct', 10) / 100, 2) >= 18000,
        },
      ];
    case 'biogeochemical':
      return [
        {
          id: 'c_l15_zero',
          title: { vi: 'Thử thách: Đưa Khí hậu về Trạng thái Net-Zero', en: 'Challenge: Achieve Net-Zero Carbon' },
          prompt: { vi: 'Kéo phát thải hóa thạch về 0 GtC/năm để dòng Hút và dòng Thải CO₂ cân bằng hoàn toàn!', en: 'Lower fossil CO₂ emissions to 0 GtC/yr to balance Carbon uptake and release!' },
          hint: { vi: 'Kéo thanh "Cường độ phát thải CO₂ hóa thạch" về 0.', en: 'Slide Fossil CO₂ Emission Rate down to 0.' },
          focusClauseId: 'l15_c1_bal',
          check: (p, v) => v !== 'nitrogen_cycle' && (v === 'carbon_balanced' || num(p, 'fossilRate', 8) === 0),
        },
      ];
    case 'restoration_conservation':
      return [
        {
          id: 'c_l16_surplus',
          title: { vi: 'Thử thách: Đạt Thặng dư Phục hồi ≥ +5 đv/năm', en: 'Challenge: Reach ≥ +5/yr Recovery Surplus' },
          prompt: { vi: 'Điều chỉnh Khai thác & Tự phục hồi để hệ sinh thái tăng trưởng ít nhất +5 đv/năm!', en: 'Adjust Harvest & Regeneration to reach at least +5/yr net surplus!' },
          hint: { vi: 'Giảm R_khai thác xuống thấp và nâng R_phục hồi lên cao sao cho R_ph − R_kt ≥ 5.', en: 'Set R_reg − R_use ≥ 5.' },
          focusClauseId: 'l16_c1_sust',
          check: (p) => num(p, 'regenRate', 6) - num(p, 'harvestRate', 4) >= 5,
        },
      ];
    default:
      return [];
  }
}

// ==================== 5. IN-CANVAS VISUAL PROOFS ====================
// Crisp, 3Blue1Brown-style mathematical geometry rendered directly on Canvas
// synchronized with the active formula clause & 60fps playback.
export function renderCanvasFormulaVisualProof(
  ctx: CanvasRenderingContext2D,
  clauseId: string,
  params: Record<string, number | string>,
  variantId: string,
  stageProgress: number,
  stageIndex: number,
  globalTime: number,
  lang: SimLang,
  isExplicitFocus: boolean
): void {
  const pulse = 0.75 + 0.25 * Math.sin(globalTime * 5);

  if (clauseId === 'dna_c1_len' && stageIndex === 0) {
    // Draw precision 3.4 Å caliper ruler along bottom of the 8 DNA base pairs
    const startX = 155;
    const stepX = 64;
    const x1 = startX - 14;
    const x2 = startX + 7 * stepX + 14;
    const ry = 342;
    const pairs = num(params, 'pairs', 1200);
    const L = pairs * 3.4;

    ctx.save();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = isExplicitFocus ? 2.4 : 1.7;
    ctx.beginPath();
    ctx.moveTo(x1, ry - 7);
    ctx.lineTo(x1, ry + 4);
    ctx.lineTo(x2, ry + 4);
    ctx.lineTo(x2, ry - 7);
    // Tick marks for each base pair step (3.4 Å)
    for (let i = 1; i < 8; i++) {
      const tx = startX + i * stepX - stepX / 2;
      ctx.moveTo(tx, ry);
      ctx.lineTo(tx, ry + 4);
    }
    ctx.stroke();

    // Highlight one single 3.4 Å step bracket between pair 0 and pair 1
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(startX, ry - 18);
    ctx.lineTo(startX, ry - 11);
    ctx.lineTo(startX + stepX, ry - 11);
    ctx.lineTo(startX + stepX, ry - 18);
    ctx.stroke();

    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    drawRoundedRect(ctx, (x1 + x2) / 2 - 118, ry + 8, 236, 22, 7);
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '800 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `📏 1 ${lang === 'en' ? 'bp' : 'cặp'} = 3,4 Å  ➔  L = ${fmt(pairs, lang)} × 3,4 = ${fmt(L, lang)} Å`,
      (x1 + x2) / 2,
      ry + 19
    );
    ctx.restore();
  } else if (clauseId === 'dna_c2_hbonds' && stageIndex === 0) {
    // Live Helicase cumulative H-bond spark counter riding under Helicase wedge
    const pairs = num(params, 'pairs', 1200);
    const pctA = num(params, 'pctA', 25);
    const A = Math.round(((pairs * 2) * pctA) / 100);
    const G = pairs - A;
    const H = 2 * A + 3 * G;
    const u = easeInOutCubic(stageProgress);
    const hx = 100 + u * 535;
    const curH = Math.round(H * u);

    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, Math.max(12, Math.min(580, hx - 74)), 228, 148, 24, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '900 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `✂️ ${fmt(curH, lang)} / ${fmt(H, lang)} H`,
      Math.max(86, Math.min(654, hx)),
      240
    );
    ctx.restore();
  } else if (clauseId === 'dna_c4_semicon' && stageIndex === 2) {
    // Mini 2^k exponential tree badge in bottom-left clear margin
    const k = num(params, 'cycles', 3);
    const bx = 26;
    const by = 304;
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, bx, by, 230, 56, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f9a8d4';
    ctx.font = '900 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      lang === 'en' ? `Exponential 2^${k} Doubling:` : `Cấp số nhân 2^${k} qua ${k} lần:`,
      bx + 10,
      by + 16
    );
    const chain = Array.from({ length: k + 1 }, (_, i) => Math.pow(2, i)).join(' → ');
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 11.5px Nunito, Inter, sans-serif';
    ctx.fillText(chain, bx + 10, by + 39);
    ctx.restore();
  } else if (clauseId === 'l2_c1_mrna' && stageIndex === 0) {
    // 3 rNu per codon ruler bracket
    const codons = num(params, 'codons', 400);
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 210, 326, 340, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '900 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `📐 1 codon = 3 rNu  ➔  rN = ${codons} × 3 = ${fmt(codons * 3, lang)} rNu`,
      380,
      339
    );
    ctx.restore();
  } else if (clauseId === 'l4_c2_frame' && stageIndex === 1) {
    // Sweeping scanner laser needle across the 100-codon reading frame bar (x: 74..506, y: 181..195)
    const barX = 74;
    const barW = 432;
    const scanX = barX + easeInOutCubic(stageProgress) * barW;
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.moveTo(scanX, 174);
    ctx.lineTo(scanX, 202);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(scanX, 174, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (clauseId === 'l8_c1_cells' && stageIndex === 1) {
    // Live 2f% Crossover cell ring gauge
    const f = num(params, 'fPct', 20);
    const pct = (2 * f) / 100;
    const gx = 370;
    const gy = 84;
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, gx - 48, gy - 38, 96, 76, 12);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(gx, gy + 4, 20, 0, Math.PI * 2);
    ctx.stroke();

    if (pct > 0) {
      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(gx, gy + 4, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
      ctx.stroke();
    }
    ctx.fillStyle = '#fde047';
    ctx.font = '900 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`2f=${2 * f}%`, gx, gy + 4);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '800 8.5px Nunito, Inter, sans-serif';
    ctx.fillText(lang === 'en' ? 'Crossover' : 'TB bắt chéo', gx, gy - 26);
    ctx.restore();
  } else if (clauseId === 'l16_c1_sust' && stageIndex === 0) {
    // 10-year stock trajectory curve rendered directly in bottom-right of canvas!
    const harv = num(params, 'harvestRate', 4);
    const reg = num(params, 'regenRate', 6);
    const net = reg - harv;
    const gx = 540;
    const gy = 236;
    const gw = 192;
    const gh = 86;

    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.93)';
    ctx.strokeStyle = net >= 0 ? '#16a34a' : '#ef4444';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, gx, gy, gw, gh, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = net >= 0 ? '#86efac' : '#fca5a5';
    ctx.font = '900 9.2px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      lang === 'en' ? `10-Yr Forecast (${net >= 0 ? '+' : ''}${net}/yr)` : `Dự báo 10 năm (${net >= 0 ? '+' : ''}${net}/năm)`,
      gx + 10,
      gy + 15
    );

    const px0 = gx + 14;
    const py0 = gy + 24;
    const pw = gw - 28;
    const ph = gh - 34;

    // Baseline 50%
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px0, py0 + ph / 2);
    ctx.lineTo(px0 + pw, py0 + ph / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Trajectory line t = 0..10
    ctx.strokeStyle = net >= 0 ? '#22c55e' : '#ef4444';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let yr = 0; yr <= 10; yr++) {
      const stock = Math.max(0, Math.min(100, 50 + net * yr * 1.2));
      const x = px0 + (yr / 10) * pw;
      const y = py0 + ph - (stock / 100) * ph;
      if (yr === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }
}

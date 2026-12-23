import { Step2SimSpec, SimLang } from './types';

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

export const STEP2_SIM_SPECS: Record<string, Step2SimSpec> = {
  // ==================== L1_1: DNA & REPLICATION ====================
  dna_replication: {
    simType: 'dna_replication',
    defaultParams: { pairs: 1200, pctA: 25, cycles: 3 },
    presets: [
      {
        id: 'std',
        label: { vi: 'Đề chuẩn (N = 2.400)', en: 'Standard (N = 2,400)' },
        tag: { vi: 'Chuẩn', en: 'Standard' },
        sceneNote: { vi: 'Gene dài 1.200 cặp Nu, A = T = 25%, nhân đôi k = 3 lần.', en: '1,200 bp gene, A = T = 25%, replicating k = 3 cycles.' },
        params: { pairs: 1200, pctA: 25, cycles: 3 },
        jumpStage: 0,
      },
      {
        id: 'gc_rich',
        label: { vi: 'Giàu G-C (A = 15%)', en: 'G-C Rich (A = 15%)' },
        tag: { vi: 'Bền nhiệt', en: 'High Tm' },
        sceneNote: { vi: 'Tăng G≡C lên 35% (giảm A=T còn 15%) → liên kết H tăng mạnh, mạch khó tách hơn.', en: 'Raises G≡C to 35% (drops A=T to 15%) → more H-bonds, higher stability.' },
        params: { pairs: 1200, pctA: 15, cycles: 3 },
        jumpStage: 0,
      },
      {
        id: 'large_k5',
        label: { vi: 'Nhân đôi k = 4 lần', en: 'k = 4 Cycles' },
        tag: { vi: 'Mũ 2ᵏ', en: '2ᵏ Scale' },
        sceneNote: { vi: 'Tăng số lần nhân đôi lên k = 4 → tháp DNA con tăng vọt thành 2⁴ = 16 phân tử.', en: 'Increases cycles to k = 4 → daughter DNA stack jumps to 2⁴ = 16 copies.' },
        params: { pairs: 1500, pctA: 30, cycles: 4 },
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'pairs',
        label: { vi: 'Số cặp nucleotide (N/2)', en: 'Base Pairs (N/2)' },
        unit: { vi: 'cặp', en: 'bp' },
        min: 600,
        max: 2400,
        step: 100,
        defaultValue: 1200,
      },
      {
        key: 'pctA',
        label: { vi: 'Tỉ lệ %A (= %T)', en: '%A (= %T)' },
        unit: { vi: '%', en: '%' },
        min: 10,
        max: 40,
        step: 5,
        defaultValue: 25,
      },
      {
        key: 'cycles',
        label: { vi: 'Số lần tái bản (k)', en: 'Replication Cycles (k)' },
        unit: { vi: 'lần', en: 'cycles' },
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 3,
      },
    ],
    clauses: [
      {
        id: 'dna_c1_len',
        stageIndex: 0,
        revealAt: 0.05,
        title: { vi: 'Tổng số Nu (N) & Chiều dài gene (L)', en: 'Total Nucleotides (N) & Length (L)' },
        whatItCalculates: {
          vi: 'Đo kích thước của 1 phân tử DNA: có tất cả bao nhiêu nucleotide (N) và dài bao nhiêu Ångström (L).',
          en: 'Measures 1 DNA molecule: total nucleotide count (N) and physical helix length (L).',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ hình DNA: đếm số cặp nucleotide xếp dọc từ trái sang phải trên 2 mạch xoắn.',
          en: 'Starts from the DNA picture: counts base pairs lined up along the two strands.',
        },
        symbolic: 'N = 2 × (Số cặp Nu)   |   L = (N / 2) × 3,4 Å',
        linkedHitboxes: ['tpl_top', 'tpl_bot'],
        varChips: [
          { symbol: 'N = 2×cặp', label: { vi: '2 mạch khuôn', en: '2 Templates' }, hitboxIds: ['tpl_top', 'tpl_bot'], color: '#38bdf8' },
          { symbol: '3\'→5\'', label: { vi: 'Mạch dẫn', en: 'Leading Tpl' }, hitboxIds: ['tpl_top'], color: '#0ea5e9' },
          { symbol: '5\'→3\'', label: { vi: 'Mạch chậm', en: 'Lagging Tpl' }, hitboxIds: ['tpl_bot'], color: '#8b5cf6' },
        ],
        evaluate: (p, _v, lang) => {
          const pairs = num(p, 'pairs', 1200);
          const N = pairs * 2;
          const L = pairs * 3.4;
          return {
            substituted: `N = 2 × ${fmt(pairs, lang)} = ${fmt(N, lang)} nu  |  L = ${fmt(pairs, lang)} × 3,4 = ${fmt(L, lang)} Å`,
            result: `N = ${fmt(N, lang)} nu  |  L = ${fmt(L, lang)} Å`,
            steps: lang === 'en'
              ? [
                  `From the diagram: the double helix has ${fmt(pairs, lang)} paired nucleotides (2 strands facing each other).`,
                  `Total nucleotides N = 2 × ${fmt(pairs, lang)} = ${fmt(N, lang)} nu.`,
                  `Each base pair occupies 3.4 Å along the axis → Length L = ${fmt(pairs, lang)} × 3.4 = ${fmt(L, lang)} Å.`,
                ]
              : [
                  `Nhìn 2 mạch DNA trên hình: có ${fmt(pairs, lang)} cặp nucleotide xếp dọc theo chiều dài.`,
                  `Vì mỗi cặp gồm 2 nucleotide đối diện nhau nên tổng số Nu: N = 2 × ${fmt(pairs, lang)} = ${fmt(N, lang)} nu.`,
                  `Mỗi bậc thang (1 cặp) cao 3,4 Å → Chiều dài gene: L = ${fmt(pairs, lang)} × 3,4 = ${fmt(L, lang)} Å.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Two antiparallel strands face each other across the fork: each base pair spans 3.4 Å along the helix.'
                : 'Hai mạch DNA song song ngược chiều đang tách ra ở chạc chữ Y: mỗi cặp nu dài 3,4 Å nên N = 2 × số cặp.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const pairs = num(p, 'pairs', 1200);
          return [
            {
              x: 155,
              y: 42,
              label: lang === 'en' ? '① Total DNA Nucleotides' : '① Tính Tổng số Nu của DNA',
              value: `N = 2×${fmt(pairs, lang)} = ${fmt(pairs * 2, lang)} nu`,
              color: '#0284c7',
              anchorX: 155,
              anchorY: 115,
            },
          ];
        },
      },
      {
        id: 'dna_c2_hbonds',
        stageIndex: 0,
        revealAt: 0.42,
        title: { vi: 'Đếm liên kết Hydrogen bị Helicase cắt', en: 'Counting H-Bonds Broken by Helicase' },
        whatItCalculates: {
          vi: 'Tính tổng số liên kết Hydrogen (gạch nối giữa 2 mạch) mà enzyme Helicase phải cắt đứt để tách đôi DNA.',
          en: 'Counts total Hydrogen bonds between the two strands that Helicase must break to unzip DNA.',
        },
        fromPrevious: {
          vi: 'Lấy tổng số Nu (N) ở Công thức ①, tách thành %A và %G để tính tổng liên kết H.',
          en: 'Takes total nucleotides (N) from Formula ①, splits into A and G counts to sum H-bonds.',
        },
        symbolic: 'H = 2A + 3G = N + G',
        linkedHitboxes: ['helicase_actor', 'tpl_top', 'tpl_bot'],
        varChips: [
          { symbol: '2A + 3G', label: { vi: 'Mũi cắt Helicase', en: 'Helicase Wedge' }, hitboxIds: ['helicase_actor'], color: '#eab308' },
          { symbol: 'A=T, G≡C', label: { vi: 'Cặp Nu đối diện', en: 'Base Pairs' }, hitboxIds: ['tpl_top', 'tpl_bot'], color: '#22c55e' },
        ],
        evaluate: (p, _v, lang) => {
          const pairs = num(p, 'pairs', 1200);
          const N = pairs * 2;
          const pctA = num(p, 'pctA', 25);
          const pctG = 50 - pctA;
          const A = Math.round((N * pctA) / 100);
          const G = pairs - A;
          const H = 2 * A + 3 * G;
          return {
            substituted: `A = ${fmt(A, lang)} (${pctA}%), G = ${fmt(G, lang)} (${pctG}%) → H = 2×${fmt(A, lang)} + 3×${fmt(G, lang)}`,
            result: `H = ${fmt(H, lang)} ${lang === 'en' ? 'H-bonds' : 'liên kết H'}`,
            steps: lang === 'en'
              ? [
                  `Find A and G: %A + %G = 50%, so %G = 50% − ${pctA}% = ${pctG}%. Thus A = T = ${fmt(A, lang)} and G = C = ${fmt(G, lang)}.`,
                  `Each A=T pair has 2 dashed H-bonds and each G≡C pair has 3: H = 2×${fmt(A, lang)} + 3×${fmt(G, lang)}.`,
                  `Total broken by Helicase = ${fmt(2 * A, lang)} + ${fmt(3 * G, lang)} = ${fmt(H, lang)} H-bonds.`,
                ]
              : [
                  `Tìm số Nu mỗi loại: Vì %A + %G = 50% nên %G = 50% − ${pctA}% = ${pctG}%. Suy ra A = T = ${pctA}%×${fmt(N, lang)} = ${fmt(A, lang)}; G = C = ${fmt(G, lang)}.`,
                  `Nhìn vạch đứt ở giữa chạc chữ Y: cặp A=T nối 2 gạch (2 H), cặp G≡C nối 3 gạch (3 H).`,
                  `Cộng tổng lại: H = 2×${fmt(A, lang)} + 3×${fmt(G, lang)} = ${fmt(2 * A, lang)} + ${fmt(3 * G, lang)} = ${fmt(H, lang)} liên kết H.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Helicase breaks 2 H-bonds at each A=T pair and 3 H-bonds at each G≡C pair — higher G-C needs more energy.'
                : 'Helicase cắt 2 liên kết H ở mỗi cặp A=T và 3 liên kết H ở cặp G≡C — mạch càng giàu G-C càng bền nhiệt.',
          };
        },
        getCallouts: (p, _v, sp, lang) => {
          const pairs = num(p, 'pairs', 1200);
          const N = pairs * 2;
          const pctA = num(p, 'pctA', 25);
          const A = Math.round((N * pctA) / 100);
          const G = pairs - A;
          const H = 2 * A + 3 * G;
          return [
            {
              x: 545,
              y: 190,
              label: lang === 'en' ? '② H-Bonds Helicase Breaks' : '② Tính Liên kết H bị cắt',
              value: `H = 2(${fmt(A, lang)})+3(${fmt(G, lang)}) = ${fmt(H, lang)}${sp < 0.99 ? ` (${Math.round(sp * 100)}%)` : ''}`,
              color: '#eab308',
              anchorX: 440,
              anchorY: 190,
            },
          ];
        },
      },
      {
        id: 'dna_c3_nt',
        stageIndex: 1,
        revealAt: 0.25,
        title: { vi: 'Nucleotide tự do môi trường cung cấp', en: 'Free Nucleotides Consumed' },
        whatItCalculates: {
          vi: 'Tính xem tế bào phải lấy thêm bao nhiêu nucleotide tự do từ môi trường để đúc các mạch mới qua k lần nhân đôi.',
          en: 'Calculates how many free nucleotides must be imported from the cell pool across k replication cycles.',
        },
        fromPrevious: {
          vi: 'Sau khi Helicase cắt H (Công thức ②), DNA Pol dùng số Nu của 1 DNA gốc (N từ Công thức ①) nhân với (2ᵏ − 1).',
          en: 'After Helicase unzips H-bonds (Formula ②), DNA Pol multiplies parental N (from Formula ①) by (2ᵏ − 1).',
        },
        symbolic: 'N_mt = N × (2ᵏ − 1)   |   A_mt = A × (2ᵏ − 1)',
        linkedHitboxes: ['dna_pol_top', 'dna_pol_bot', 'leading_strand_hb', 'lagging_strand_hb'],
        varChips: [
          { symbol: 'DNA Pol', label: { vi: 'Lắp Nu tự do', en: 'Polymerase' }, hitboxIds: ['dna_pol_top', 'dna_pol_bot'], color: '#10b981' },
          { symbol: '2 mạch mới', label: { vi: 'Dẫn đầu & Okazaki', en: 'New Strands' }, hitboxIds: ['leading_strand_hb', 'lagging_strand_hb'], color: '#38bdf8' },
        ],
        evaluate: (p, _v, lang) => {
          const pairs = num(p, 'pairs', 1200);
          const N = pairs * 2;
          const k = num(p, 'cycles', 3);
          const pctA = num(p, 'pctA', 25);
          const A = Math.round((N * pctA) / 100);
          const totalDna = Math.pow(2, k);
          const mult = totalDna - 1;
          return {
            substituted: `N = ${fmt(N, lang)} nu, k = ${k} → (2^${k} − 1) = ${mult} → N_mt = ${fmt(N, lang)} × ${mult}`,
            result: `N_mt = ${fmt(N * mult, lang)} nu  |  A_mt = ${fmt(A * mult, lang)} nu`,
            steps: lang === 'en'
              ? [
                  `After k = ${k} replication cycles, 1 original DNA creates 2^${k} = ${totalDna} DNA molecules.`,
                  `Because 1 DNA worth of nucleotides already existed in the parent molecule, we subtract 1: ${totalDna} − 1 = ${mult} new DNA equivalents.`,
                  `Multiply by N = ${fmt(N, lang)} nu: N_mt = ${fmt(N, lang)} × ${mult} = ${fmt(N * mult, lang)} free nucleotides.`,
                ]
              : [
                  `Sau k = ${k} lần nhân đôi liên tiếp, 1 DNA mẹ tạo ra 2^${k} = ${totalDna} phân tử DNA con.`,
                  `Trong đó 2 mạch gốc (tương đương 1 DNA) đã có sẵn từ đầu nên môi trường chỉ cần cấp: 2^${k} − 1 = ${mult} phần DNA mới.`,
                  `Lấy ${fmt(N, lang)} × ${mult} = ${fmt(N * mult, lang)} Nu tự do (riêng A_mt = ${fmt(A, lang)} × ${mult} = ${fmt(A * mult, lang)}).`,
                ],
            bioLink:
              lang === 'en'
                ? 'Those flying free nucleotides build new strands across k cycles while 1 original DNA template stays inside.'
                : 'Các nucleotide tự do bay vào khớp bổ sung qua k lần nhân đôi; trừ 1 DNA mẹ ban đầu nên nhân với (2ᵏ − 1).',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const pairs = num(p, 'pairs', 1200);
          const N = pairs * 2;
          const k = num(p, 'cycles', 3);
          const mult = Math.pow(2, k) - 1;
          return [
            {
              x: 548,
              y: 44,
              label: lang === 'en' ? `③ Free Nu Needed (${k} cycles)` : `③ Tính Nu môi trường cấp thêm`,
              value: `N_mt = ${fmt(N, lang)}×${mult} = ${fmt(N * mult, lang)} nu`,
              color: '#10b981',
              anchorX: 460,
              anchorY: 85,
            },
          ];
        },
      },
      {
        id: 'dna_c4_semicon',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Nguyên tắc Bán bảo toàn sau k lần tái bản', en: 'Semi-Conservative Output After k Cycles' },
        whatItCalculates: {
          vi: 'Đếm tổng số phân tử DNA con tạo thành sau k lần nhân đôi và tách rõ có mấy phân tử còn giữ mạch cũ, mấy phân tử mới 100%.',
          en: 'Counts total daughter DNA molecules after k cycles and separates hybrid (1 old strand) vs 100% new DNA.',
        },
        fromPrevious: {
          vi: 'Từ số đợt k ở Công thức ③: 1 DNA mẹ tạo tổng 2ᵏ DNA con (trong đó N_mt đã xây 2ᵏ − 1 DNA mới hoàn chỉnh).',
          en: 'Follows k cycles from Formula ③: 1 parent forms 2ᵏ total daughters, with 2 retaining the 2 original strands.',
        },
        symbolic: 'Tổng DNA con = 2ᵏ   |   DNA mới hoàn toàn = 2ᵏ − 2',
        linkedHitboxes: ['ligase_actor', 'leading_strand_hb', 'lagging_strand_hb', 'tpl_top', 'tpl_bot'],
        varChips: [
          { symbol: 'Ligase', label: { vi: 'Nối hoàn chỉnh', en: 'DNA Ligase' }, hitboxIds: ['ligase_actor'], color: '#ec4899' },
          { symbol: '2 mạch cũ', label: { vi: 'Khuôn ban đầu', en: 'Parental' }, hitboxIds: ['tpl_top', 'tpl_bot'], color: '#0284c7' },
          { symbol: '2 mạch mới', label: { vi: 'Mới tổng hợp', en: 'New Strands' }, hitboxIds: ['leading_strand_hb', 'lagging_strand_hb'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const k = num(p, 'cycles', 3);
          const total = Math.pow(2, k);
          const pureNew = Math.max(0, total - 2);
          return {
            substituted: `Tổng DNA = 2^${k} = ${total}  |  DNA mang mạch cũ = 2  |  Mới hoàn toàn = ${total} − 2 = ${pureNew}`,
            result: `${total} DNA (${lang === 'en' ? '2 hybrid' : '2 mang mạch cũ'}, ${pureNew} ${lang === 'en' ? 'pure new' : 'mới hoàn toàn'})`,
            steps: lang === 'en'
              ? [
                  `Each cycle doubles the count → after k = ${k} rounds, there are 2^${k} = ${total} daughter DNA molecules.`,
                  `The 2 original parental strands never vanish — they end up in 2 separate hybrid DNA molecules.`,
                  `The remaining ${total} − 2 = ${pureNew} molecules are built 100% from newly synthesized strands.`,
                ]
              : [
                  `Mỗi lần nhân đôi số phân tử tăng gấp đôi → sau k = ${k} lần tạo ra 2^${k} = ${total} DNA con.`,
                  `Hai mạch khuôn ban đầu không bị phá hủy mà tách về 2 phân tử khác nhau → luôn có đúng 2 DNA mang 1 mạch cũ + 1 mạch mới.`,
                  `Phần còn lại gồm ${total} − 2 = ${pureNew} DNA được tổng hợp hoàn toàn từ nguyên liệu mới.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Ligase seals two daughter helices; after k cycles, the 2 parental strands remain in exactly 2 molecules.'
                : 'Ligase hàn hoàn chỉnh 2 DNA con; qua k đợt luôn có đúng 2 phân tử giữ lại 1 mạch gốc ban đầu.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const k = num(p, 'cycles', 3);
          const total = Math.pow(2, k);
          return [
            {
              x: 555,
              y: 332,
              label: lang === 'en' ? `④ Daughter DNAs After k=${k}` : `④ Tính Số DNA con sau k=${k} lần`,
              value: `2^${k} = ${total} DNA (2 cũ + ${Math.max(0, total - 2)} mới)`,
              color: '#ec4899',
              anchorX: 495,
              anchorY: 280,
            },
          ];
        },
      },
    ],
  },

  // ==================== L1_2: TRANSCRIPTION & TRANSLATION ====================
  transcription_translation: {
    simType: 'transcription_translation',
    defaultParams: { codons: 400, poly: 3 },
    presets: [
      {
        id: 'std',
        label: { vi: 'Chuẩn: 400 codon, 3 Ribosome', en: 'Standard: 400 codons, 3 Ribos' },
        tag: { vi: 'Chuẩn', en: 'Standard' },
        sceneNote: { vi: 'mRNA dài 400 bộ ba (1.200 rNu), có 3 Ribosome cùng trượt dịch mã.', en: '400-codon mRNA (1,200 rNu) translated by 3 ribosomes.' },
        params: { codons: 400, poly: 3 },
        jumpStage: 0,
      },
      {
        id: 'short_gene',
        label: { vi: 'Gene ngắn: 150 codon', en: 'Short gene: 150 codons' },
        tag: { vi: 'Đổi chiều dài', en: 'Shorter' },
        sceneNote: { vi: 'Thu ngắn mRNA xuống 150 codon → số rNu và số amino acid đều giảm theo.', en: 'Shortens mRNA to 150 codons → fewer rNu and amino acids.' },
        params: { codons: 150, poly: 2 },
        jumpStage: 1,
      },
      {
        id: 'polysome',
        label: { vi: 'Polysome: 5 Ribosome', en: 'Polysome: 5 Ribosomes' },
        tag: { vi: 'Hiệu suất cao', en: 'Polysome' },
        sceneNote: { vi: '5 Ribosome nối đuôi nhau trượt trên cùng 1 mRNA → tạo 5 chuỗi protein cùng lúc.', en: '5 ribosomes glide in tandem on 1 mRNA → 5 proteins simultaneously.' },
        params: { codons: 300, poly: 5 },
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'codons',
        label: { vi: 'Tổng số bộ ba trên mRNA', en: 'Total mRNA Codons' },
        unit: { vi: 'codon', en: 'codons' },
        min: 100,
        max: 600,
        step: 50,
        defaultValue: 400,
      },
      {
        key: 'poly',
        label: { vi: 'Số Ribosome trượt (Polysome)', en: 'Ribosomes (Polysome)' },
        unit: { vi: 'ribo', en: 'ribos' },
        min: 1,
        max: 6,
        step: 1,
        defaultValue: 3,
      },
    ],
    clauses: [
      {
        id: 'l2_c1_mrna',
        stageIndex: 0,
        revealAt: 0.15,
        title: { vi: 'Số ribonucleotide mRNA từ mạch khuôn DNA', en: 'mRNA Ribonucleotides from DNA Template' },
        whatItCalculates: {
          vi: 'Tính chiều dài (số rNu) của sợi mRNA vừa phiên mã và quy đổi ngược lại tổng số Nu của gene 2 mạch ban đầu.',
          en: 'Calculates mRNA length in ribonucleotides (rNu) and converts back to double-stranded gene size (N).',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ dải mRNA vàng trên hình: đếm số bộ ba (codon), mỗi bộ ba gồm đúng 3 ribonucleotide.',
          en: 'Starts from the yellow mRNA strip: multiplies codon count by 3 ribonucleotides per codon.',
        },
        symbolic: 'rN = N / 2 = Số codon × 3',
        linkedHitboxes: ['rna_pol_actor', 'mrna_codon_*'],
        varChips: [
          { symbol: 'RNA Pol', label: { vi: 'Trượt 1 mạch', en: 'RNA Polymerase' }, hitboxIds: ['rna_pol_actor'], color: '#8b5cf6' },
          { symbol: 'rN = 3×codon', label: { vi: 'Bộ ba mRNA', en: 'mRNA Codons' }, hitboxIds: ['mrna_codon_*'], color: '#eab308' },
        ],
        evaluate: (p, _v, lang) => {
          const codons = num(p, 'codons', 400);
          const rN = codons * 3;
          const N = rN * 2;
          return {
            substituted: `rN = ${codons} × 3 = ${fmt(rN, lang)} rNu  |  DNA N = 2 × ${fmt(rN, lang)} = ${fmt(N, lang)} nu`,
            result: `rN = ${fmt(rN, lang)} rNu  |  N = ${fmt(N, lang)} nu`,
            steps: lang === 'en'
              ? [
                  `Each mRNA codon consists of 3 consecutive ribonucleotides → rN = ${codons} × 3 = ${fmt(rN, lang)} rNu.`,
                  `RNA Polymerase copies only 1 DNA template strand, so the double-stranded gene has twice as many nucleotides: N = 2 × ${fmt(rN, lang)} = ${fmt(N, lang)} nu.`,
                ]
              : [
                  `Mỗi bộ ba (codon) trên dải mRNA vàng gồm đúng 3 ribonucleotide → rN = ${codons} × 3 = ${fmt(rN, lang)} rNu.`,
                  `Vì RNA Polymerase chỉ đọc 1 mạch khuôn của DNA nên tổng Nu cả 2 mạch gene gấp đôi: N = 2 × ${fmt(rN, lang)} = ${fmt(N, lang)} nu.`,
                ],
            bioLink:
              lang === 'en'
                ? 'RNA Polymerase reads only the single 3′→5′ DNA strand, so 1 mRNA equals half the gene’s total nucleotides.'
                : 'RNA Polymerase chỉ trượt trên 1 mạch khuôn 3′→5′, nên số rNu của mRNA bằng đúng một nửa tổng Nu của gene.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const codons = num(p, 'codons', 400);
          return [
            {
              x: 585,
              y: 132,
              label: lang === 'en' ? '① Total mRNA Ribonucleotides' : '① Tính Tổng rNu của mRNA',
              value: `rN = ${codons}×3 = ${fmt(codons * 3, lang)} rNu`,
              color: '#ca8a04',
              anchorX: 540,
              anchorY: 165,
            },
          ];
        },
      },
      {
        id: 'l2_c2_aa',
        stageIndex: 1,
        revealAt: 0.25,
        title: { vi: 'Số Amino acid trong 1 chuỗi Polypeptide', en: 'Amino Acids in 1 Polypeptide Chain' },
        whatItCalculates: {
          vi: 'Đếm xem 1 sợi mRNA tạo ra bao nhiêu amino acid trong 1 chuỗi protein hoàn chỉnh (và môi trường cần cấp bao nhiêu).',
          en: 'Counts how many amino acids end up in 1 mature protein chain (and how many tRNA must deliver).',
        },
        fromPrevious: {
          vi: 'Lấy tổng rN ở Công thức ① chia 3 để ra số bộ ba (codon), rồi trừ bộ ba kết thúc (và trừ tiếp Met mở đầu).',
          en: 'Divides rN from Formula ① by 3 to get codon count, then subtracts Stop (and initial Met).',
        },
        symbolic: 'aa_chuỗi = (rN / 3) − 2 = N / 6 − 2',
        linkedHitboxes: ['ribosome_actor', 'trna_active', 'poly_chain', 'mrna_codon_*'],
        varChips: [
          { symbol: 'Ribosome', label: { vi: 'Đọc từng codon', en: 'Ribosome' }, hitboxIds: ['ribosome_actor'], color: '#2563eb' },
          { symbol: 'tRNA', label: { vi: 'Mang aa', en: 'tRNA Carrier' }, hitboxIds: ['trna_active'], color: '#ec4899' },
          { symbol: 'aa_chuỗi', label: { vi: 'Chuỗi Met-Ala-Tyr', en: 'Polypeptide' }, hitboxIds: ['poly_chain'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const codons = num(p, 'codons', 400);
          const aaChain = codons - 2;
          const aaSynth = codons - 1;
          return {
            substituted: `aa_tổng hợp = ${codons} − 1 (UAA) = ${fmt(aaSynth, lang)}  |  aa_hoàn chỉnh = ${codons} − 2 = ${fmt(aaChain, lang)}`,
            result: `${fmt(aaChain, lang)} aa (${lang === 'en' ? 'needs' : 'cần'} ${fmt(aaSynth, lang)} aa_mt)`,
            steps: lang === 'en'
              ? [
                  `Out of ${codons} codons, the final Stop codon (UAA/UAG/UGA) recruits no tRNA (−1) → ${fmt(aaSynth, lang)} amino acids are brought in during translation.`,
                  `After synthesis finishes, the initial Methionine (from AUG) is cleaved off (−1 more) → ${codons} − 2 = ${fmt(aaChain, lang)} amino acids in the mature protein.`,
                ]
              : [
                  `Trong ${codons} bộ ba: bộ ba kết thúc UAA ở cuối không gọi tRNA nên không có amino acid (−1) → môi trường cung cấp ${codons} − 1 = ${fmt(aaSynth, lang)} aa.`,
                  `Khi hoàn tất dịch mã, amino acid mở đầu Met (ở codon AUG đầu tiên) bị cắt bỏ (−1 nữa) → chuỗi hoàn chỉnh còn ${codons} − 2 = ${fmt(aaChain, lang)} aa.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Ribosome translates codons until Stop UAA (no aa), and the initial Met is later cleaved (−2 total).'
                : 'Mã kết thúc UAA không mã hóa aa (-1) và Met mở đầu bị cắt bỏ sau dịch mã (-1 nữa) nên chuỗi hoàn chỉnh còn (codon − 2).',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const codons = num(p, 'codons', 400);
          return [
            {
              x: 495,
              y: 165,
              label: lang === 'en' ? '② Mature Protein Amino Acids' : '② Tính Số Amino acid 1 chuỗi',
              value: `aa = ${codons} − 2 = ${fmt(codons - 2, lang)} aa`,
              color: '#10b981',
              anchorX: 280,
              anchorY: 165,
            },
          ];
        },
      },
      {
        id: 'l2_c3_poly',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Năng suất Polysome & Liên kết Peptide', en: 'Polysome Yield & Peptide Bonds' },
        whatItCalculates: {
          vi: 'Tính tổng sản lượng protein khi nhiều Ribosome cùng trượt (Polysome) và số mối nối peptide trong mỗi chuỗi.',
          en: 'Calculates total output when multiple ribosomes translate 1 mRNA (Polysome) plus peptide bonds per chain.',
        },
        fromPrevious: {
          vi: 'Lấy số amino acid của 1 chuỗi từ Công thức ② nhân với số Ribosome trượt cùng lúc (k_ribo), đồng thời lấy (aa − 1) ra số liên kết peptide.',
          en: 'Multiplies 1-chain amino acids from Formula ② by ribosome count (k_ribo), and takes (aa − 1) for peptide bonds.',
        },
        symbolic: 'Tổng chuỗi = k_ribo   |   Liên kết peptide / chuỗi = aa − 1',
        linkedHitboxes: ['ribosome_actor', 'poly_chain', 'mrna_codon_3'],
        varChips: [
          { symbol: 'k_ribo', label: { vi: 'Polysome trượt', en: 'Polysome' }, hitboxIds: ['ribosome_actor'], color: '#8b5cf6' },
          { symbol: 'UAA (Stop)', label: { vi: 'Mã kết thúc', en: 'Stop Codon' }, hitboxIds: ['mrna_codon_3'], color: '#f97316' },
          { symbol: 'aa − 1', label: { vi: 'Lk Peptide', en: 'Peptide Chain' }, hitboxIds: ['poly_chain'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const codons = num(p, 'codons', 400);
          const poly = num(p, 'poly', 3);
          const aaChain = codons - 2;
          const bonds = aaChain - 1;
          const totalAa = poly * (codons - 1);
          return {
            substituted: `${poly} ribosome × (${codons}−1) = ${fmt(totalAa, lang)} aa_mt  |  Peptide = ${fmt(aaChain, lang)} − 1 = ${fmt(bonds, lang)}`,
            result: `${poly} ${lang === 'en' ? 'chains' : 'chuỗi'}  |  ${fmt(totalAa, lang)} aa_mt  |  ${fmt(bonds, lang)} lk peptide`,
            steps: lang === 'en'
              ? [
                  `${poly} ribosomes glide simultaneously along the same mRNA → they yield ${poly} identical polypeptide chains.`,
                  `Total amino acids consumed from cytoplasm = ${poly} × (${codons} − 1) = ${fmt(totalAa, lang)} aa.`,
                  `Between ${fmt(aaChain, lang)} linked amino acids in 1 mature chain, there are ${fmt(aaChain, lang)} − 1 = ${fmt(bonds, lang)} peptide bonds.`,
                ]
              : [
                  `Quan sát ${poly} ribosome cùng trượt nối đuôi nhau trên 1 sợi mRNA → tạo ra đúng ${poly} chuỗi polypeptide giống hệt nhau.`,
                  `Tổng aa môi trường phải cung cấp cho cả ${poly} ribosome là: ${poly} × (${codons} − 1) = ${fmt(totalAa, lang)} aa.`,
                  `Nối ${fmt(aaChain, lang)} hạt aa thành 1 hàng thẳng cần số mối nối (liên kết peptide) ít hơn 1: ${fmt(aaChain, lang)} − 1 = ${fmt(bonds, lang)} liên kết.`,
                ],
            bioLink:
              lang === 'en'
                ? 'When Ribosome hits Stop UAA and detaches, k ribosomes gliding on 1 mRNA yield k identical polypeptides.'
                : 'Ribosome chạm UAA giải phóng chuỗi; k ribosome cùng trượt trên 1 mRNA tạo nhanh k chuỗi polypeptide giống hệt nhau.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const poly = num(p, 'poly', 3);
          const codons = num(p, 'codons', 400);
          return [
            {
              x: 585,
              y: 332,
              label: lang === 'en' ? `③ Polysome Output (${poly} ribo)` : `③ Tính Sản lượng ${poly} Ribosome`,
              value: `${poly} ${lang === 'en' ? 'chains' : 'chuỗi'} · ${fmt((codons - 1) * poly, lang)} aa_mt`,
              color: '#8b5cf6',
              anchorX: 575,
              anchorY: 265,
            },
          ];
        },
      },
    ],
  },

  // ==================== L1_3: OPERON LAC ====================
  operon_lac: {
    simType: 'operon_lac',
    defaultParams: { lacScenario: 'has_lac' },
    presets: [
      {
        id: 'no_lac',
        label: { vi: 'Không Lactose (TẮT)', en: 'No Lactose (OFF)' },
        tag: { vi: 'Bình thường', en: 'Normal' },
        sceneNote: { vi: 'Không có Lactose → Protein ức chế bám chặt vào vùng O, chặn đứng RNA Polymerase.', en: 'No Lactose → Repressor locks onto Operator O and blocks RNA Polymerase.' },
        params: { lacScenario: 'no_lac' },
        jumpStage: 0,
      },
      {
        id: 'has_lac',
        label: { vi: 'Có Lactose (BẬT)', en: 'With Lactose (ON)' },
        tag: { vi: 'Cảm ứng', en: 'Induced' },
        sceneNote: { vi: 'Lactose gắn làm biến dạng Protein ức chế → rời khỏi O → RNA Pol trượt qua Z, Y, A.', en: 'Lactose changes Repressor shape → detaches from O → Z, Y, A transcribed.' },
        params: { lacScenario: 'has_lac' },
        jumpStage: 2,
      },
      {
        id: 'mut_o',
        label: { vi: 'Đột biến mất O (Luôn BẬT)', en: 'Operator O⁻ (Always ON)' },
        tag: { vi: 'Đột biến', en: 'Mutant' },
        sceneNote: { vi: 'Vùng O bị hỏng không giữ được chất ức chế → Operon luôn bật ngay cả khi thiếu Lactose.', en: 'Mutated Operator O cannot bind Repressor → Operon stays ON even without lactose.' },
        params: { lacScenario: 'mut_o' },
        jumpStage: 2,
      },
    ],
    sliders: [],
    clauses: [
      {
        id: 'l3_c1_off',
        stageIndex: 0,
        revealAt: 0.15,
        title: { vi: 'Cơ chế khóa vùng O khi vắng Lactose', en: 'Operator O Lock Without Lactose' },
        whatItCalculates: {
          vi: 'Xác định trạng thái BẬT hay TẮT của cụm gene Z-Y-A dựa vào việc Protein ức chế có bám được vào vùng O hay không.',
          en: 'Determines whether Z-Y-A structural genes are ON or OFF based on whether Repressor locks Operator O.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ sơ đồ Operon: kiểm tra Gene điều hòa R (bên ngoài) và công tắc vùng O nằm chắn trước Z-Y-A.',
          en: 'Starts from the Operon map: inspects Gene R outside the operon and the Operator O gate.',
        },
        symbolic: 'Gene R (ngoài Operon) → Protein ức chế + Vùng O → TẮT Z-Y-A',
        linkedHitboxes: ['gene_r', 'repressor_actor', 'operator_o'],
        varChips: [
          { symbol: 'Gene R', label: { vi: 'Ngoài Operon', en: 'Gene R' }, hitboxIds: ['gene_r'], color: '#6366f1' },
          { symbol: 'Ức chế', label: { vi: 'Protein khóa O', en: 'Repressor' }, hitboxIds: ['repressor_actor'], color: '#ef4444' },
          { symbol: 'Vùng O', label: { vi: 'Công tắc Operon', en: 'Operator O' }, hitboxIds: ['operator_o'], color: '#f59e0b' },
        ],
        evaluate: (p, _v, lang) => {
          const sc = str(p, 'lacScenario', 'has_lac');
          const isMutO = sc === 'mut_o';
          return {
            substituted: isMutO
              ? lang === 'en'
                ? 'Operator O mutated → Repressor CANNOT bind O!'
                : 'Vùng O hỏng → Protein ức chế không bám được!'
              : lang === 'en'
              ? 'No Lactose → Active Repressor locks Operator O'
              : 'Không Lactose → Ức chế bám chặt vùng O chặn RNA Pol',
            result: isMutO
              ? lang === 'en'
                ? 'Z-Y-A: ALWAYS ON'
                : 'Z-Y-A: LUÔN BẬT (kể cả không có Lactose)'
              : lang === 'en'
              ? 'Z-Y-A: OFF (0 enzymes)'
              : 'Z-Y-A: TẮT (Tiết kiệm năng lượng)',
            steps: isMutO
              ? lang === 'en'
                ? [
                    'Gene R still produces Repressor protein normally.',
                    'However, Operator O is mutated, so Repressor fails to lock onto O.',
                    'Result: RNA Polymerase passes freely → Z-Y-A stay ON constantly.',
                  ]
                : [
                    'Gene điều hòa R vẫn phiên mã tạo ra Protein ức chế bình thường.',
                    'Nhưng vùng O bị đột biến biến dạng nên Protein ức chế không bám khớp được vào O.',
                    'Kết quả: đường đi từ P sang Z-Y-A luôn thông → Operon LUÔN BẬT dù không có Lactose.',
                  ]
              : lang === 'en'
              ? [
                  'Gene R (outside the operon) continuously makes active Repressor protein.',
                  'Without Lactose, Repressor binds tightly to Operator O right next to Promoter P.',
                  'RNA Polymerase is physically blocked → 0 mRNA and 0 Z-Y-A enzymes.',
                ]
              : [
                  'Gene điều hòa R (nằm ngoài Operon) luôn tạo ra Protein ức chế ở dạng hoạt động.',
                  'Khi môi trường vắng Lactose, Protein ức chế bám chặt vào công tắc O ngay chắn đường.',
                  'RNA Polymerase không trượt qua được cụm Z-Y-A → Operon TẮT để tế bào không lãng phí năng lượng.',
                ],
            bioLink:
              lang === 'en'
                ? 'Gene R is outside the Lac Operon (P-O-Z-Y-A) and continuously expresses Repressor whether lactose exists or not.'
                : 'Gene điều hòa R nằm ngoài Operon Lac (P-O-Z-Y-A), luôn phiên mã tạo protein ức chế dù có hay không có lactose.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const sc = str(p, 'lacScenario', 'has_lac');
          return [
            {
              x: 316,
              y: 48,
              label: lang === 'en' ? '① Operator O Gate Status' : '① Kiểm tra Công tắc vùng O',
              value: sc === 'mut_o' ? (lang === 'en' ? 'MUTATED → ALWAYS OPEN' : 'HỎNG → LUÔN MỞ') : (lang === 'en' ? 'LOCKED (Z-Y-A OFF)' : 'ĐANG KHÓA (TẮT Z-Y-A)'),
              color: sc === 'mut_o' ? '#10b981' : '#ef4444',
              anchorX: 316,
              anchorY: 165,
            },
          ];
        },
      },
      {
        id: 'l3_c2_ind',
        stageIndex: 1,
        revealAt: 0.2,
        title: { vi: 'Cảm ứng Lactose làm biến đổi cấu hình', en: 'Lactose Changes Repressor Shape' },
        whatItCalculates: {
          vi: 'Giải thích điều kiện để tháo chốt vùng O: đường Lactose bám trực tiếp vào đâu để vô hiệu hóa Protein ức chế.',
          en: 'Explains what unlocks Operator O: where Lactose binds to inactivate the Repressor protein.',
        },
        fromPrevious: {
          vi: 'Nối tiếp Công thức ①: khi vùng O đang bị khóa, chỉ khi có chất cảm ứng Lactose làm biến dạng ức chế thì O mới mở.',
          en: 'Continues from Step ①: an intact Operator O stays locked until Lactose deforms the Repressor.',
        },
        symbolic: 'Lactose (Chất cảm ứng) + Protein ức chế → Bất hoạt → Mở vùng O',
        linkedHitboxes: ['lactose_actor', 'repressor_actor', 'operator_o'],
        varChips: [
          { symbol: 'Lactose', label: { vi: 'Chất cảm ứng', en: 'Inducer' }, hitboxIds: ['lactose_actor'], color: '#eab308' },
          { symbol: 'Ức chế', label: { vi: 'Bị bất hoạt', en: 'Repressor' }, hitboxIds: ['repressor_actor'], color: '#ef4444' },
          { symbol: 'Vùng O', label: { vi: 'Mở khóa', en: 'Operator O' }, hitboxIds: ['operator_o'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const sc = str(p, 'lacScenario', 'has_lac');
          const off = sc === 'no_lac';
          return {
            substituted: off
              ? lang === 'en'
                ? '0 Lactose → Repressor stays bound to O'
                : 'Môi trường không có Lactose → Ức chế giữ nguyên khóa'
              : lang === 'en'
              ? 'Lactose binds Repressor → 3D shape shifts → Detaches'
              : 'Lactose gắn vào ức chế → Biến đổi 3D → Bật rời khỏi O',
            result: off
              ? lang === 'en'
                ? 'Blocked (OFF)'
                : 'Vùng O vẫn ĐÓNG'
              : lang === 'en'
              ? 'Operator O Unlocked!'
              : 'Vùng O ĐƯỢC MỞ!',
            steps: off
              ? lang === 'en'
                ? [
                    'In the No Lactose scenario, zero inducer molecules enter the cell.',
                    'Repressor keeps its original shape and stays locked onto Operator O.',
                  ]
                : [
                    'Đang ở kịch bản Không có Lactose nên không có hạt chất cảm ứng nào xuất hiện.',
                    'Protein ức chế giữ nguyên cấu hình ban đầu và tiếp tục khóa chặt vùng O.',
                  ]
              : lang === 'en'
              ? [
                  'Lactose (allolactose) binds directly onto the Repressor protein — NOT onto DNA.',
                  'This changes the Repressor’s 3D shape so it can no longer grip Operator O and detaches.',
                ]
              : [
                  'Phân tử đường Lactose bay vào gắn trực tiếp lên Protein ức chế (chứ không gắn vào DNA).',
                  'Cấu hình không gian 3D của Protein ức chế bị biến đổi → mất khả năng bám nên bật rời khỏi vùng O.',
                ],
            bioLink:
              lang === 'en'
                ? 'Notice how Lactose binds directly to the Repressor protein — NOT to DNA or RNA Polymerase!'
                : 'Chú ý trên hình: Lactose gắn trực tiếp lên Protein ức chế (không gắn vào DNA) làm nó rời khỏi vùng O.',
          };
        },
        getCallouts: (_p, _v, sp, lang) => [
          {
            x: 175,
            y: 44,
            label: lang === 'en' ? '② How Lactose Unlocks O' : '② Tác động mở khóa của Lactose',
            value: sp > 0.45 ? (lang === 'en' ? 'Repressor Detached → O Open' : 'Ức chế bật rời → Mở O') : (lang === 'en' ? 'Lactose Binding Repressor...' : 'Lactose đang gắn vào Ức chế...'),
            color: '#eab308',
            anchorX: 250,
            anchorY: 120,
          },
        ],
      },
      {
        id: 'l3_c3_on',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Phiên mã đồng thời 1 mRNA → 3 Enzyme Z, Y, A', en: '1 Polycistronic mRNA → 3 Enzymes Z, Y, A' },
        whatItCalculates: {
          vi: 'Xác định tỉ lệ phiên mã giữa 3 gene cấu trúc Z, Y, A khi công tắc vùng O đã mở.',
          en: 'Determines the relative transcription rate of Z, Y, and A once Operator O is open.',
        },
        fromPrevious: {
          vi: 'Nối tiếp Công thức ②: sau khi vùng O mở, RNA Polymerase trượt thẳng 1 mạch từ P qua cả Z, Y, A tạo 1 mRNA chung.',
          en: 'Follows Step ②: once O unlocks, RNA Pol reads P → Z-Y-A in one continuous mRNA transcript.',
        },
        symbolic: 'RNA Pol → P → O → 1 mRNA chung → Enzyme Z + Y + A',
        linkedHitboxes: ['rna_pol_lac_actor', 'promoter_p', 'gene_z', 'gene_y', 'gene_a', 'enzyme_*'],
        varChips: [
          { symbol: 'RNA Pol', label: { vi: 'Bám P → O', en: 'RNA Pol' }, hitboxIds: ['rna_pol_lac_actor', 'promoter_p'], color: '#0ea5e9' },
          { symbol: 'Z-Y-A', label: { vi: 'Cụm gene cấu trúc', en: 'Z-Y-A Genes' }, hitboxIds: ['gene_z', 'gene_y', 'gene_a'], color: '#16a34a' },
          { symbol: '3 Enzyme', label: { vi: 'Z, Y, A bằng nhau', en: 'Z, Y, A' }, hitboxIds: ['enzyme_*'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const sc = str(p, 'lacScenario', 'has_lac');
          const off = sc === 'no_lac';
          return {
            substituted: off
              ? lang === 'en'
                ? 'No Lactose scenario selected → Transcription blocked'
                : 'Kịch bản Không Lactose → RNA Pol bị chặn tại O'
              : 'RNA Pol trượt P → O → lacZ + lacY + lacA → 1 mRNA chung',
            result: off
              ? lang === 'en'
                ? '0 mRNA, 0 enzymes'
                : '0 mRNA, 0 enzyme'
              : lang === 'en'
              ? '1 shared mRNA → Equal Z, Y, A synthesis'
              : '1 mRNA chung → Đồng loạt tạo Z, Y, A',
            steps: off
              ? lang === 'en'
                ? [
                    'Operator O remains locked in the No Lactose scenario.',
                    'RNA Polymerase cannot enter Z, Y, A → 0 mRNA and 0 lactose-digesting enzymes.',
                  ]
                : [
                    'Vùng O đang đóng nên RNA Polymerase bị chặn lại ở phía trước.',
                    'Cụm gene Z, Y, A không được phiên mã → tạo ra 0 mRNA và 0 enzyme.',
                  ]
              : lang === 'en'
              ? [
                  'With Operator O open, RNA Polymerase binds Promoter P and glides across lacZ, lacY, and lacA in one continuous pass.',
                  'That creates 1 shared polycistronic mRNA → so transcription counts of Z, Y, and A are strictly equal (1 : 1 : 1).',
                ]
              : [
                  'Vùng O đã mở trống → RNA Polymerase từ vùng khởi động P trượt thẳng một mạch qua cả 3 gene Z, Y, A.',
                  'Vì phiên mã chung thành 1 phân tử mRNA dài nên số lần phiên mã (số mRNA) của Z, Y, A luôn bằng nhau (tỉ lệ 1 : 1 : 1).',
                ],
            bioLink:
              lang === 'en'
                ? 'Because Z, Y, A share one Promoter P and one Operator O, their mRNA molecules are always transcribed equally together.'
                : 'Do Z, Y, A dùng chung 1 vùng P và 1 vùng O, số lần phiên mã (số mRNA) của Z, Y, A luôn bằng nhau!',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const sc = str(p, 'lacScenario', 'has_lac');
          return [
            {
              x: 540,
              y: 332,
              label: lang === 'en' ? '③ Z-Y-A Transcription Ratio' : '③ Tính Tỉ lệ phiên mã Z : Y : A',
              value: sc === 'no_lac' ? 'Z = Y = A = 0 (OFF)' : '1 mRNA chung → Z : Y : A = 1 : 1 : 1',
              color: '#10b981',
              anchorX: 543,
              anchorY: 260,
            },
          ];
        },
      },
    ],
  },

  // ==================== L1_4: GENE MUTATION ====================
  gene_mutation: {
    simType: 'gene_mutation',
    defaultParams: { mutPos: 2 },
    presets: [
      {
        id: 'sub',
        label: { vi: 'Thay thế 1 cặp (GAA→GUA)', en: 'Substitution (GAA→GUA)' },
        tag: { vi: 'Điểm', en: 'Point' },
        sceneNote: { vi: 'Thay 1 cặp Nu chỉ đổi nhiều nhất 1 bộ ba (1 amino acid), khung đọc phía sau giữ nguyên.', en: 'Replacing 1 pair alters at most 1 codon; downstream reading frame stays intact.' },
        variantId: 'sub',
        jumpStage: 2,
      },
      {
        id: 'ins',
        label: { vi: 'Thêm 1 cặp (Dịch khung +1)', en: 'Insertion (+1 Frameshift)' },
        tag: { vi: 'Dịch khung', en: 'Frameshift' },
        sceneNote: { vi: 'Chèn thêm 1 cặp Nu làm chiều dài tăng +3,4 Å và xô lệch toàn bộ các codon phía sau.', en: 'Inserting 1 pair adds +3.4 Å and shifts every codon downstream.' },
        variantId: 'ins',
        jumpStage: 2,
      },
      {
        id: 'del',
        label: { vi: 'Mất 1 cặp (Dịch khung -1)', en: 'Deletion (-1 Frameshift)' },
        tag: { vi: 'Dịch khung', en: 'Frameshift' },
        sceneNote: { vi: 'Mất 1 cặp Nu làm gene ngắn đi −3,4 Å và dịch khung đọc toàn bộ chuỗi phía sau.', en: 'Deleting 1 pair shrinks gene by −3.4 Å and frameshifts downstream.' },
        variantId: 'del',
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'mutPos',
        label: { vi: 'Vị trí cặp Nu đột biến (trên 100 codon)', en: 'Mutated Codon Index (of 100)' },
        unit: { vi: 'codon', en: 'codon' },
        min: 2,
        max: 80,
        step: 2,
        defaultValue: 2,
      },
    ],
    clauses: [
      {
        id: 'l4_c1_type',
        stageIndex: 0,
        revealAt: 0.15,
        title: { vi: 'Biến đổi số Nu & liên kết Hydrogen', en: 'Nucleotide & H-Bond Delta' },
        whatItCalculates: {
          vi: 'Tính xem đột biến làm tổng số Nu (ΔN), chiều dài gene (ΔL) và số liên kết H (ΔH) tăng hay giảm bao nhiêu.',
          en: 'Measures how much total nucleotides (ΔN), length (ΔL), and H-bonds (ΔH) change at the DNA level.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ điểm đột biến trên 2 mạch DNA: đếm số cặp Nu vừa được thêm, mất hay thay thế.',
          en: 'Starts at the DNA mutation site: counts how many base pairs were added, lost, or swapped.',
        },
        symbolic: 'ΔN (Thay = 0 | Thêm = +2 | Mất = −2)   |   ΔH = ±1, ±2 hoặc ±3',
        linkedHitboxes: ['l4_codon_1', 'l4_codon_*'],
        varChips: [
          { symbol: 'Codon #2', label: { vi: 'Vị trí tác động', en: 'Target Codon' }, hitboxIds: ['l4_codon_1'], color: '#ef4444' },
          { symbol: 'ΔN, ΔH', label: { vi: 'Toàn chuỗi mRNA', en: 'mRNA Segment' }, hitboxIds: ['l4_codon_*'], color: '#38bdf8' },
        ],
        evaluate: (_p, v, lang) => {
          const dN = v === 'ins' ? '+2 nu' : v === 'del' ? '−2 nu' : '0 nu';
          const dH =
            v === 'ins'
              ? '+2 hoặc +3 H'
              : v === 'del'
              ? '−2 hoặc −3 H'
              : lang === 'en'
              ? '0 (A-T↔T-A) or ±1 (A-T↔G-C)'
              : '0 (nếu A-T↔T-A) hoặc ±1 (nếu A-T↔G-C)';
          return {
            substituted:
              v === 'ins'
                ? lang === 'en'
                  ? '1 pair inserted → ΔN = +2 nu, ΔL = +3.4 Å, ΔH = +2 or +3'
                  : 'Chèn 1 cặp Nu → ΔN = +2 nu, ΔL = +3,4 Å, ΔH = +2 hoặc +3'
                : v === 'del'
                ? lang === 'en'
                  ? '1 pair deleted → ΔN = −2 nu, ΔL = −3.4 Å, ΔH = −2 or −3'
                  : 'Mất 1 cặp Nu → ΔN = −2 nu, ΔL = −3,4 Å, ΔH = −2 hoặc −3'
                : lang === 'en'
                ? '1 pair replaced → ΔN = 0 nu, ΔL = 0 Å, ΔH = 0 or ±1'
                : 'Thay thế 1 cặp Nu → ΔN = 0 nu, ΔL = 0 Å, ΔH = 0 hoặc ±1',
            result: `ΔN = ${dN}  |  ΔH = ${dH}`,
            steps:
              v === 'ins'
                ? lang === 'en'
                  ? [
                      'Adding 1 base pair inserts 2 complementary nucleotides (+2 nu) and extends the helix by +3.4 Å.',
                      'If an A=T pair is added, H increases by +2; if a G≡C pair is added, H increases by +3.',
                    ]
                  : [
                      'Chèn 1 cặp Nu nghĩa là thêm 2 nucleotide ở 2 mạch → tổng số Nu tăng +2 nu và chiều dài tăng +3,4 Å.',
                      'Nếu thêm cặp A=T thì tăng +2 liên kết H; nếu thêm cặp G≡C thì tăng +3 liên kết H.',
                    ]
                : v === 'del'
                ? lang === 'en'
                  ? [
                      'Removing 1 base pair deletes 2 nucleotides (−2 nu) and shortens the gene by −3.4 Å.',
                      'Losing A=T drops H by −2; losing G≡C drops H by −3.',
                    ]
                  : [
                      'Mất 1 cặp Nu nghĩa là mất 2 nucleotide trên 2 mạch → ΔN = −2 nu và chiều dài rút ngắn −3,4 Å.',
                      'Mất cặp A=T làm giảm 2 liên kết H; mất cặp G≡C làm giảm 3 liên kết H.',
                    ]
                : lang === 'en'
                ? [
                    'Swapping 1 base pair leaves total nucleotides unchanged (ΔN = 0, ΔL = 0).',
                    'Replacing A=T ↔ T=A keeps H unchanged (ΔH = 0); swapping A=T ↔ G≡C shifts H by ±1.',
                  ]
                : [
                    'Thay 1 cặp này bằng 1 cặp khác thì tổng số Nu không đổi (ΔN = 0, chiều dài L không đổi).',
                    'Thay A=T bằng T=A thì ΔH = 0 (như bệnh hồng cầu hình liềm HbS); thay A=T bằng G≡C thì ΔH tăng +1.',
                  ],
            bioLink:
              lang === 'en'
                ? 'Substitution leaves total length N unchanged, while insertion/deletion changes N by ±2 and length by ±3.4 Å.'
                : 'Thay thế giữ nguyên chiều dài L, còn thêm/mất 1 cặp Nu làm chiều dài thay đổi ±3,4 Å và ΔH đổi ±2 hoặc ±3.',
          };
        },
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 165,
            y: 50,
            label: lang === 'en' ? '① DNA Length & Nucleotide Change' : '① Tính Biến đổi số Nu & Chiều dài DNA',
            value: v === 'ins' ? 'ΔN = +2 nu · ΔL = +3,4 Å' : v === 'del' ? 'ΔN = −2 nu · ΔL = −3,4 Å' : 'ΔN = 0 · ΔL = 0 Å',
            color: v === 'sub' ? '#f59e0b' : '#ef4444',
            anchorX: 255,
            anchorY: 110,
          },
        ],
      },
      {
        id: 'l4_c2_frame',
        stageIndex: 1,
        revealAt: 0.25,
        title: { vi: 'Ảnh hưởng đến khung đọc mRNA & Amino acid', en: 'Reading Frame & Amino Acid Impact' },
        whatItCalculates: {
          vi: 'Đếm có bao nhiêu bộ ba (codon) và amino acid trên chuỗi protein bị làm sai lệch sau khi xảy ra đột biến.',
          en: 'Counts how many downstream mRNA codons and protein amino acids are altered by the mutation.',
        },
        fromPrevious: {
          vi: 'Lấy biến đổi ở DNA (Công thức ①) truyền sang mRNA: Thay thế (ΔN=0) giữ nguyên khung; Thêm/Mất (±2 nu) xô lệch toàn bộ codon từ vị trí đột biến.',
          en: 'Carries DNA change (Formula ①) onto mRNA: substitution keeps reading frame; indel shifts every downstream triplet.',
        },
        symbolic: 'Thay thế: tối đa 1 codon   |   Thêm/Mất: đổi toàn bộ từ vị trí đột biến',
        linkedHitboxes: ['l4_codon_1', 'l4_codon_2', 'l4_codon_3', 'l4_aa_*'],
        varChips: [
          { symbol: 'Khung đọc', label: { vi: 'Codon từ điểm cắt', en: 'Shifted Codons' }, hitboxIds: ['l4_codon_1', 'l4_codon_2', 'l4_codon_3'], color: '#ef4444' },
          { symbol: 'Protein', label: { vi: 'Amino acid đổi', en: 'Altered AA' }, hitboxIds: ['l4_aa_*'], color: '#f97316' },
        ],
        evaluate: (p, v, lang) => {
          const pos = num(p, 'mutPos', 2);
          const total = 100;
          const shifted = total - pos + 1;
          const affected = v === 'sub' ? '0 hoặc 1 codon' : `${shifted} codon (từ #${pos} → #${total})`;
          return {
            substituted:
              v === 'sub'
                ? `Thay tại codon #${pos} → Chỉ ảnh hưởng đúng codon #${pos} (các codon sau giữ nguyên)`
                : `Dịch khung tại codon #${pos} → 100 − ${pos} + 1 = ${shifted} codon bị xô lệch`,
            result:
              lang === 'en'
                ? v === 'sub'
                  ? 'Max 1 amino acid altered'
                  : `${shifted} codons frameshifted!`
                : `Ảnh hưởng: ${affected}`,
            steps:
              v === 'sub'
                ? lang === 'en'
                  ? [
                      `Only codon #${pos} changes; codons #${pos + 1}..#100 keep the exact same 3-base grouping.`,
                      `Result: 0 aa changed (silent mutation) or at most 1 aa changed (or early stop).`,
                    ]
                  : [
                      `Ribosome vẫn chia nhóm đúng 3 chữ một kể từ codon #${pos + 1} trở về sau.`,
                      `Do đó chỉ sai tối đa 1 amino acid tại vị trí #${pos} (thậm chí không đổi nếu mã thoái hóa).`,
                    ]
                : lang === 'en'
                ? [
                    `Ribosome reads non-overlapping triplets: adding/removing 1 base at codon #${pos} shifts every bracket downstream.`,
                    `From codon #${pos} to #100, ${total} − ${pos} + 1 = ${shifted} codons are altered (usually severing protein function).`,
                  ]
                : [
                    `Ribosome đọc liên tiếp 3 nu không gối nhau: thêm/bớt 1 nu tại vị trí #${pos} làm toàn bộ ranh giới bộ ba phía sau bị xô lệch.`,
                    `Số bộ ba bị đổi = 100 − ${pos} + 1 = ${shifted} codon → càng gần đầu gene hậu quả càng nặng.`,
                  ],
            bioLink:
              lang === 'en'
                ? 'The mRNA ribosome reads 3 bases at a time without overlap — adding or losing 1 base shifts every downstream triplet.'
                : 'Ribosome đọc liên tiếp 3 nu không gối nhau: thêm/bớt 1 cặp làm trượt khung đọc toàn bộ chuỗi phía sau điểm đột biến.',
          };
        },
        getCallouts: (p, v, _sp, lang) => {
          const pos = num(p, 'mutPos', 2);
          return [
            {
              x: 560,
              y: 230,
              label: lang === 'en' ? '② Count Altered Codons Downstream' : '② Tính Số codon bị sai lệch',
              value: v === 'sub' ? '≤ 1 codon (chỉ tại #' + pos + ')' : `100 − ${pos} + 1 = ${100 - pos + 1} codon bị đổi`,
              color: v === 'sub' ? '#d97706' : '#dc2626',
              anchorX: 430,
              anchorY: 205,
            },
          ];
        },
      },
    ],
  },

  // ==================== L1_5: CHROMOSOMAL MUTATION ====================
  chromosomal_mutation: {
    simType: 'chromosomal_mutation',
    defaultParams: { nBase: 12 },
    presets: [
      {
        id: 'loss',
        label: { vi: 'Cấu trúc: Mất đoạn (Giảm gene)', en: 'Structure: Deletion' },
        tag: { vi: 'Cấu trúc', en: 'Structural' },
        sceneNote: { vi: 'Đứt mất 1 đoạn trên chiếc NST → số lượng 2n không đổi nhưng mất gene.', en: 'Segment breaks off 1 chromosome → 2n stays constant while genes are lost.' },
        variantId: 'loss',
        jumpStage: 1,
      },
      {
        id: 'aneu',
        label: { vi: 'Lệch bội: Thể ba (2n + 1)', en: 'Aneuploidy: Trisomy (2n+1)' },
        tag: { vi: 'Số lượng', en: 'Number' },
        sceneNote: { vi: '1 cặp không phân li tạo giao tử (n+1) → hợp tử thừa 1 chiếc (2n + 1).', en: '1 pair fails to separate → (n+1) gamete forms a (2n + 1) zygote.' },
        variantId: 'aneu',
        jumpStage: 2,
      },
      {
        id: 'poly',
        label: { vi: 'Đa bội: Tam bội (3n)', en: 'Polyploidy: Triploid (3n)' },
        tag: { vi: 'Đa bội', en: 'Polyploid' },
        sceneNote: { vi: 'Toàn bộ các cặp NST không phân li → giao tử 2n gặp n tạo thể tam bội 3n.', en: 'All pairs fail to separate → 2n gamete + n gamete gives 3n triploid.' },
        variantId: 'poly',
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'nBase',
        label: { vi: 'Bộ NST đơn bội của loài (n)', en: 'Haploid Chromosome Set (n)' },
        unit: { vi: 'NST', en: 'chr' },
        min: 4,
        max: 24,
        step: 1,
        defaultValue: 12,
      },
    ],
    clauses: [
      {
        id: 'l5_c1_struct',
        stageIndex: 0,
        revealAt: 0.15,
        title: { vi: 'Quy tắc biến đổi số lượng NST & hàm lượng gene', en: 'Chromosome Count & Gene Dosage Rule' },
        whatItCalculates: {
          vi: 'Tính tổng số chiếc NST trong tế bào hợp tử (2n, 2n±1 hay 3n) tùy theo loại đột biến cấu trúc hay số lượng.',
          en: 'Determines total chromosome count in the zygote (2n, 2n±1, or 3n) across structural vs numerical mutations.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ bộ NST đơn bội (n cặp) trên hình: xem 1 đoạn NST bị đứt hay cả chiếc NST không phân li.',
          en: 'Starts from the haploid chromosome count (n): checks whether a segment breaks or whole chromosomes fail to separate.',
        },
        symbolic: 'Cấu trúc: 2n không đổi   |   Lệch bội: 2n ± 1   |   Đa bội: k·n (k ≥ 3)',
        linkedHitboxes: ['l5_wt_seg_*', 'l5_mut_seg_*', 'l5_num_s1_p1', 'l5_num_s1_p2'],
        varChips: [
          { symbol: 'NST gốc (2n)', label: { vi: 'Đối chứng', en: 'Normal 2n' }, hitboxIds: ['l5_wt_seg_*', 'l5_num_s1_p1', 'l5_num_s1_p2'], color: '#3b82f6' },
          { symbol: 'NST đột biến', label: { vi: 'Đoạn thay đổi', en: 'Mutated Chr' }, hitboxIds: ['l5_mut_seg_*'], color: '#f97316' },
        ],
        evaluate: (p, v, lang) => {
          const n = num(p, 'nBase', 12);
          const diploid = 2 * n;
          if (v === 'aneu') {
            return {
              substituted: `2n = 2×${n} = ${diploid} → Thể ba = ${diploid} + 1 = ${diploid + 1}  |  Thể một = ${diploid} − 1 = ${diploid - 1}`,
              result: `${diploid + 1} NST (${lang === 'en' ? 'Trisomy' : 'Thể ba 2n+1'})`,
              steps: lang === 'en'
                ? [
                    `Normal diploid set has 2n = 2 × ${n} = ${diploid} chromosomes.`,
                    `Non-disjunction in 1 pair yields an (n + 1) = ${n + 1} gamete; fusing with n = ${n} yields 2n + 1 = ${diploid + 1}.`,
                  ]
                : [
                    `Loài có bộ đơn bội n = ${n} → tế bào lưỡng bội bình thường có 2n = 2 × ${n} = ${diploid} chiếc NST.`,
                    `Chỉ 1 cặp không phân li tạo giao tử thừa 1 chiếc (n + 1 = ${n + 1}); thụ tinh với n = ${n} tạo hợp tử 2n + 1 = ${diploid + 1} NST.`,
                  ],
              bioLink:
                lang === 'en'
                  ? 'Non-disjunction of 1 homologous pair creates (n+1) and (n−1) gametes, changing chromosome count by ±1.'
                  : 'Một cặp NST không phân li ở giảm phân tạo giao tử (n+1) và (n−1), làm hợp tử đổi số lượng ở đúng 1 cặp.',
            };
          }
          if (v === 'poly') {
            return {
              substituted: `3n = 3 × ${n} = ${3 * n} NST  |  4n = 4 × ${n} = ${4 * n} NST`,
              result: `3n = ${3 * n} NST (${lang === 'en' ? 'Seedless / Large' : 'Quả to, không hạt'})`,
              steps: lang === 'en'
                ? [
                    `With n = ${n}, all pairs failing to separate creates a 2n = ${diploid} gamete.`,
                    `Fusing with a normal n = ${n} gamete yields 3n = 3 × ${n} = ${3 * n} chromosomes across every pair.`,
                  ]
                : [
                    `Thoi vô sắc hỏng làm toàn bộ ${n} cặp không phân li → tạo giao tử bất thường 2n = ${diploid} NST.`,
                    `Kết hợp giao tử bình thường n = ${n} → hợp tử tam bội 3n = 3 × ${n} = ${3 * n} NST (mỗi cặp đều có 3 chiếc).`,
                  ],
              bioLink:
                lang === 'en'
                  ? 'When ALL chromosome pairs fail to separate, a 2n gamete fuses with n to form a vigorous 3n triploid.'
                  : 'Toàn bộ các cặp NST không phân li tạo giao tử 2n; kết hợp n thành 3n (tam bội, không hạt, sinh khối lớn).',
            };
          }
          return {
            substituted: `Số NST giữ nguyên 2n = 2 × ${n} = ${diploid} NST (chỉ thay đổi cấu trúc 1 chiếc)`,
            result:
              v === 'inv' || v === 'trans'
                ? lang === 'en'
                  ? `Gene order altered (2n = ${diploid} intact)`
                  : `Đổi trật tự/nhóm liên kết (${diploid} NST)`
                : v === 'dup'
                ? lang === 'en'
                  ? `Segment duplicated (2n = ${diploid})`
                  : `Tăng số bản sao gene (${diploid} NST)`
                : lang === 'en'
                ? `Segment lost (2n = ${diploid})`
                : `Mất gene — giảm sức sống (${diploid} NST)`,
            steps: lang === 'en'
              ? [
                  `Structural mutations break and rejoin segments within/between chromosomes; total chromosome count stays 2n = ${diploid}.`,
                  `Deletion drops genes (often lethal), duplication boosts gene copies, while inversion/translocation rearrange gene order.`,
                ]
              : [
                  `Đột biến cấu trúc chỉ làm đứt hoặc nối lại đoạn NST, không làm tăng hay giảm số chiếc → bộ NST vẫn là 2n = ${diploid}.`,
                  `Mất đoạn làm mất gene (giảm sức sống); Lặp đoạn tăng bản sao gene; Đảo/Chuyển đoạn đổi vị trí và nhóm liên kết gene.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Structural breaks alter gene order or dosage along a single chromosome without changing total 2n count.'
                : 'Đột biến cấu trúc làm đứt/nối lại đoạn trên NST — làm đổi số lượng hoặc vị trí gene nhưng giữ nguyên bộ 2n.',
          };
        },
        getCallouts: (p, v, _sp, lang) => {
          const n = num(p, 'nBase', 12);
          const val = v === 'aneu' ? `2n+1 = ${2 * n + 1} NST` : v === 'poly' ? `3n = ${3 * n} NST` : `2n = ${2 * n} NST (không đổi)`;
          return [
            {
              x: 575,
              y: 44,
              label: lang === 'en' ? '① Zygote Chromosome Count' : '① Tính Số chiếc NST ở hợp tử',
              value: val,
              color: '#f97316',
              anchorX: 480,
              anchorY: 110,
            },
          ];
        },
      },
      {
        id: 'l5_c2_gamete',
        stageIndex: 2,
        revealAt: 0.25,
        title: { vi: 'Số lượng thể đột biến & Giao tử bất thường', en: 'Aneuploid Types & Gametes' },
        whatItCalculates: {
          vi: 'Đếm có tối đa bao nhiêu dạng thể ba (2n+1) khác nhau trong 1 loài, và giao tử tạo ra khi giảm phân ở thể 4n.',
          en: 'Counts max distinct trisomy types (2n+1) in a species and gamete ploidy from 4n meiosis.',
        },
        fromPrevious: {
          vi: 'Dựa vào số cặp NST của loài (n từ Công thức ①): mỗi cặp có thể thừa 1 chiếc tạo thành 1 dạng thể ba riêng biệt.',
          en: 'Uses species pair count n (from Formula ①): any of the n pairs can carry an extra chromosome.',
        },
        symbolic: 'Số loại thể ba tối đa = n   |   Thể 4n giảm phân tạo giao tử 2n',
        linkedHitboxes: ['l5_num_zygote', 'l5_num_s3_mut_gam', 'l5_num_s3_norm_gam', 'l5_mut_seg_*'],
        varChips: [
          { symbol: 'GT đột biến', label: { vi: '(n+1) hoặc (2n)', en: 'Mutant Gamete' }, hitboxIds: ['l5_num_s3_mut_gam'], color: '#f97316' },
          { symbol: 'Hợp tử', label: { vi: '2n+1 / 3n', en: 'Zygote' }, hitboxIds: ['l5_num_zygote', 'l5_mut_seg_*'], color: '#10b981' },
        ],
        evaluate: (p, v, lang) => {
          const n = num(p, 'nBase', 12);
          return {
            substituted:
              v === 'poly'
                ? `Thể 4n = 4×${n} = ${4 * n} NST giảm phân bình thường → giao tử 2n = ${2 * n} NST`
                : `Loài có n = ${n} cặp NST → mỗi cặp có thể thừa 1 chiếc → tối đa ${n} dạng thể ba`,
            result:
              v === 'poly'
                ? `4n → giao tử 2n = ${2 * n} NST`
                : `${n} ${lang === 'en' ? 'distinct trisomies' : 'dạng thể ba khác nhau'}`,
            steps:
              v === 'poly'
                ? lang === 'en'
                  ? [
                      `Even polyploids (4n = ${4 * n}) can pair chromosomes evenly during meiosis → fertile 2n = ${2 * n} gametes.`,
                      `Odd polyploids (3n = ${3 * n}) fail to pair evenly → sterile (seedless watermelon).`,
                    ]
                  : [
                      `Thể đa bội chẵn (4n = ${4 * n}) chia đôi đều khi giảm phân nên tạo giao tử 2n = ${2 * n} NST hữu thụ bình thường.`,
                      `Còn thể đa bội lẻ (3n = ${3 * n}) chia lẻ không tiếp hợp đều được nên thường bất thụ (tạo quả không hạt).`,
                    ]
                : lang === 'en'
                ? [
                    `Because the species has n = ${n} distinct chromosome pairs, any one of those ${n} pairs can carry an extra copy.`,
                    `Hence at most n = ${n} distinct trisomy (2n + 1) types exist.`,
                  ]
                : [
                    `Mỗi loài có n = ${n} cặp NST tương đồng khác nhau.`,
                    `Thừa 1 chiếc ở cặp số 1, cặp số 2... đến cặp số ${n} sẽ cho tối đa đúng n = ${n} dạng thể ba khác nhau.`,
                  ],
            bioLink:
              lang === 'en'
                ? 'In odd polyploids (3n), pairing fails in meiosis causing sterility; even polyploids (4n) stay fertile.'
                : 'Thể lẻ bội (3n) khó tiếp hợp cặp đôi nên thường bất thụ (tạo quả không hạt); thể 4n giảm phân tạo giao tử 2n hữu thụ.',
          };
        },
        getCallouts: (p, v, _sp, lang) => {
          const n = num(p, 'nBase', 12);
          return [
            {
              x: 560,
              y: 330,
              label: v === 'poly'
                ? (lang === 'en' ? '② 4n Meiosis Gamete Ploidy' : '② Tính Bộ NST giao tử từ thể 4n')
                : (lang === 'en' ? '② Max Distinct Trisomy Types' : '② Tính Số dạng thể ba tối đa'),
              value: v === 'poly' ? `2n = ${2 * n} NST (hữu thụ)` : `n = ${n} dạng thể ba`,
              color: '#10b981',
              anchorX: 430,
              anchorY: 260,
            },
          ];
        },
      },
    ],
  },

  // ==================== L2_1: MENDEL LAWS ====================
  mendel_laws: {
    simType: 'mendel_laws',
    defaultParams: { sampleN: 1600 },
    presets: [
      {
        id: 'mono',
        label: { vi: 'Phân li (Aa × Aa → 3:1)', en: 'Monohybrid (Aa × Aa → 3:1)' },
        tag: { vi: '1 cặp', en: '1 Pair' },
        sceneNote: { vi: '1 cặp allele Aa × Aa tạo lưới Punnett 2×2 cho 3 Trội : 1 Lặn.', en: '1 pair Aa × Aa builds a 2×2 Punnett grid yielding 3 Dominant : 1 Recessive.' },
        variantId: 'Aa_Aa',
        jumpStage: 2,
      },
      {
        id: 'test',
        label: { vi: 'Lai phân tích (Aa × aa → 1:1)', en: 'Testcross (Aa × aa → 1:1)' },
        tag: { vi: 'Kiểm tra', en: 'Test' },
        sceneNote: { vi: 'Lai với aa chỉ cho 1 loại giao tử a → F₁ bộc lộ đúng tỉ lệ 1 : 1.', en: 'Crossing with aa (1 gamete a) exposes the exact 1 : 1 ratio.' },
        variantId: 'Aa_aa',
        jumpStage: 2,
      },
      {
        id: 'di',
        label: { vi: 'Độc lập (AaBb × AaBb → 9:3:3:1)', en: 'Dihybrid (AaBb → 9:3:3:1)' },
        tag: { vi: '2 cặp', en: '2 Pairs' },
        sceneNote: { vi: '2 cặp AaBb cho 4 loại giao tử mỗi bên → lưới Punnett 4×4 = 16 ô (9:3:3:1).', en: '2 pairs AaBb yield 4 gametes each → 4×4 = 16 Punnett cells (9:3:3:1).' },
        variantId: 'AaBb_AaBb',
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'sampleN',
        label: { vi: 'Tổng số cá thể F₂ quan sát', en: 'Total F₂ Offspring' },
        unit: { vi: 'cây', en: 'plants' },
        min: 160,
        max: 3200,
        step: 160,
        defaultValue: 1600,
      },
    ],
    clauses: [
      {
        id: 'l6_c1_gamete',
        stageIndex: 0,
        revealAt: 0.2,
        title: { vi: 'Số loại giao tử & Tổ hợp hợp tử', en: 'Gamete Types & Punnett Combinations' },
        whatItCalculates: {
          vi: 'Đếm xem mỗi bên bố/mẹ tạo ra mấy loại giao tử (2ⁿ) và bảng lai Punnett sẽ có tổng cộng bao nhiêu ô tổ hợp.',
          en: 'Counts how many gamete types (2ⁿ) each parent forms and total Punnett square combinations.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ kiểu gen bố mẹ trên hình: đếm xem có n cặp allele dị hợp (Aa, Bb...) đang phân li.',
          en: 'Starts from parent genotypes on Canvas: counts n heterozygous gene pairs separating in meiosis.',
        },
        symbolic: 'Số loại giao tử = 2ⁿ   |   Số tổ hợp F₂ = G_mẹ × G_bố',
        linkedHitboxes: ['l6_parent_*', 'l6_s1_gam_*', 'l6_di_parent_box', 'l6_di_s1_gam_*'],
        varChips: [
          { symbol: 'P (2ⁿ)', label: { vi: 'Cơ thể bố mẹ', en: 'Parents' }, hitboxIds: ['l6_parent_*', 'l6_di_parent_box'], color: '#3b82f6' },
          { symbol: 'Giao tử', label: { vi: 'Phân li giảm phân', en: 'Gametes' }, hitboxIds: ['l6_s1_gam_*', 'l6_di_s1_gam_*'], color: '#eab308' },
        ],
        evaluate: (_p, v, lang) => {
          const isDi = v === 'AaBb_AaBb';
          const isTest = v === 'Aa_aa';
          const g1 = isDi ? 4 : 2;
          const g2 = isDi ? 4 : isTest ? 1 : 2;
          return {
            substituted: isDi
              ? `P dị hợp n = 2 cặp → 2² = 4 giao tử mỗi bên → 4 × 4 = 16 tổ hợp`
              : isTest
              ? `Aa (2¹ = 2 giao tử: A, a) × aa (2⁰ = 1 giao tử: a) → 2 × 1 = 2 tổ hợp`
              : `Aa (2¹ = 2 giao tử: A, a) × Aa (2¹ = 2 giao tử: A, a) → 2 × 2 = 4 tổ hợp`,
            result: `${g1} × ${g2} = ${g1 * g2} ${lang === 'en' ? 'combinations' : 'tổ hợp F₂'}`,
            steps: isDi
              ? lang === 'en'
                ? [
                    'AaBb has n = 2 heterozygous pairs → each parent forms 2² = 4 equally likely gametes (AB, Ab, aB, ab).',
                    'Multiplying mother × father gametes gives 4 × 4 = 16 Punnett squares.',
                  ]
                : [
                    'Cơ thể AaBb dị hợp n = 2 cặp allele → mỗi bên tạo 2² = 4 loại giao tử ngang nhau (AB, Ab, aB, ab).',
                    'Bảng Punnett gồm 4 hàng × 4 cột = 16 ô tổ hợp hợp tử.',
                  ]
              : isTest
              ? lang === 'en'
                ? [
                    'Heterozygous Aa forms 2 gametes (A, a); homozygous recessive aa forms only 1 gamete (a).',
                    'Combining them gives 2 × 1 = 2 outcomes: 1 Aa : 1 aa.',
                  ]
                : [
                    'Cây Aa có n = 1 cặp dị hợp tạo 2¹ = 2 loại giao tử (A, a); cây aa đồng hợp chỉ tạo 1 loại (a).',
                    'Tổng tổ hợp = 2 × 1 = 2 ô (1 Aa : 1 aa).',
                  ]
              : lang === 'en'
              ? [
                  'Each Aa parent has n = 1 heterozygous pair → 2¹ = 2 gametes (50% A : 50% a).',
                  'The 2 × 2 Punnett square gives 4 outcomes: 1 AA : 2 Aa : 1 aa.',
                ]
              : [
                  'Mỗi cây bố/mẹ Aa có n = 1 cặp dị hợp nên tạo 2¹ = 2 loại giao tử (50% A : 50% a).',
                  'Bảng Punnett 2 × 2 = 4 tổ hợp (1 AA : 2 Aa : 1 aa).',
                ],
            bioLink:
              lang === 'en'
                ? 'Independent chromosome alignment at Metaphase I lets each heterozygous pair multiply gamete types by 2.'
                : 'Mỗi cặp allele phân li độc lập ở kì giữa I làm số loại giao tử nhân đôi theo công thức 2ⁿ (n = số cặp dị hợp).',
          };
        },
        getCallouts: (_p, v, _sp, lang) => {
          const isDi = v === 'AaBb_AaBb';
          const isTest = v === 'Aa_aa';
          return [
            {
              x: 565,
              y: 44,
              label: lang === 'en' ? '① Gamete Types & Punnett Size' : '① Tính Số loại giao tử & Số ô tổ hợp',
              value: isDi ? '2²=4 giao tử → 4×4 = 16 ô' : isTest ? '2×1 = 2 tổ hợp (Aa, aa)' : '2¹=2 giao tử → 2×2 = 4 ô',
              color: '#0284c7',
              anchorX: 470,
              anchorY: 100,
            },
          ];
        },
      },
      {
        id: 'l6_c2_ratio',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Phân bố Kiểu hình F₂ theo tỉ lệ lý thuyết', en: 'Expected F₂ Phenotype Counts' },
        whatItCalculates: {
          vi: 'Quy đổi tỉ lệ phân số trên bảng Punnett (3:1, 1:1 hay 9:3:3:1) thành số lượng cây thực tế trên tổng N cây thu được.',
          en: 'Converts Punnett fractions (3:1, 1:1, or 9:3:3:1) into actual expected plant counts out of N total offspring.',
        },
        fromPrevious: {
          vi: 'Lấy tổng số ô tổ hợp ở Công thức ① (4 ô hay 16 ô), đếm số ô có cùng kiểu hình rồi nhân với tổng số cây F₂.',
          en: 'Groups matching phenotype squares from the Punnett grid in Formula ①, then multiplies by total F₂ plants.',
        },
        symbolic: 'Số cây = Tổng F₂ × Tỉ lệ kiểu hình (Quy tắc nhân xác suất)',
        linkedHitboxes: ['l6_cell_*', 'l6_tally_*', 'l6_di_cell_*', 'l6_di_ratio_*'],
        varChips: [
          { symbol: 'Bảng Punnett', label: { vi: 'Các ô tổ hợp', en: 'Punnett Cells' }, hitboxIds: ['l6_cell_*', 'l6_di_cell_*'], color: '#eab308' },
          { symbol: 'Tỉ lệ KH', label: { vi: 'Thanh thống kê', en: 'Ratio Tally' }, hitboxIds: ['l6_tally_*', 'l6_di_ratio_*'], color: '#22c55e' },
        ],
        evaluate: (p, v, lang) => {
          const total = num(p, 'sampleN', 1600);
          if (v === 'AaBb_AaBb') {
            const c9 = Math.round((total * 9) / 16);
            const c3 = Math.round((total * 3) / 16);
            const c1 = total - c9 - 2 * c3;
            return {
              substituted: `(3/4 : 1/4) × (3/4 : 1/4) = 9/16 : 3/16 : 3/16 : 1/16  × ${fmt(total, lang)}`,
              result: `${fmt(c9, lang)} : ${fmt(c3, lang)} : ${fmt(c3, lang)} : ${fmt(c1, lang)}`,
              steps: lang === 'en'
                ? [
                    `Split into 2 single traits: Trait A gives 3/4 A_ : 1/4 aa; Trait B gives 3/4 B_ : 1/4 bb.`,
                    `Multiply probabilities: A_B_ = (3/4)×(3/4) = 9/16; A_bb = aaB_ = (3/4)×(1/4) = 3/16; aabb = 1/16.`,
                    `Out of ${fmt(total, lang)} plants: ${fmt(c9, lang)} A_B_ : ${fmt(c3, lang)} A_bb : ${fmt(c3, lang)} aaB_ : ${fmt(c1, lang)} aabb.`,
                  ]
                : [
                    `Tách riêng từng tính trạng: (Aa×Aa → 3/4 A_ : 1/4 aa) và (Bb×Bb → 3/4 B_ : 1/4 bb).`,
                    `Nhân 2 cặp độc lập: A_B_ = 3/4 × 3/4 = 9/16; mỗi loại trội-lặn = 3/4 × 1/4 = 3/16; đồng lặn = 1/16.`,
                    `Nhân với tổng ${fmt(total, lang)} cây: ${fmt(c9, lang)} vàng-trơn : ${fmt(c3, lang)} vàng-nhăn : ${fmt(c3, lang)} xanh-trơn : ${fmt(c1, lang)} xanh-nhăn.`,
                  ],
              bioLink:
                lang === 'en'
                  ? 'Look at the Punnett grid: 9/16 double-dominant cells and 1/16 double-recessive come directly from (3:1)×(3:1).'
                  : 'Từ bảng Punnett 16 ô: tỉ lệ 9:3:3:1 chính là tích xác suất của 2 cặp độc lập (3/4 : 1/4) × (3/4 : 1/4).',
            };
          }
          if (v === 'Aa_aa') {
            const half = Math.round(total / 2);
            return {
              substituted: `1/2 A_ : 1/2 aa  ×  ${fmt(total, lang)}`,
              result: `${fmt(half, lang)} ${lang === 'en' ? 'Yellow' : 'Vàng'} : ${fmt(total - half, lang)} ${lang === 'en' ? 'Green' : 'Xanh'}`,
              steps: lang === 'en'
                ? [
                    `Aa × aa yields 1/2 Aa (dominant) and 1/2 aa (recessive).`,
                    `Out of ${fmt(total, lang)} plants: 50% × ${fmt(total, lang)} = ${fmt(half, lang)} plants of each phenotype.`,
                  ]
                : [
                    `Phép lai Aa × aa cho đúng 1/2 Aa (hạt vàng) và 1/2 aa (hạt xanh).`,
                    `Trên tổng ${fmt(total, lang)} cây: mỗi kiểu hình chiếm một nửa = ${fmt(half, lang)} cây.`,
                  ],
              bioLink:
                lang === 'en'
                  ? 'Crossing with recessive aa exposes the exact 1:1 gamete ratio (A : a) produced by the heterozygous parent.'
                  : 'Lai với đồng hợp lặn aa làm bộc lộ trực tiếp tỉ lệ giao tử 1A : 1a của cây mang kiểu hình trội.',
            };
          }
          const dom = Math.round((total * 3) / 4);
          return {
            substituted: `3/4 A_ (AA + 2Aa) : 1/4 aa  ×  ${fmt(total, lang)}`,
            result: `${fmt(dom, lang)} ${lang === 'en' ? 'Yellow' : 'Vàng (3/4)'} : ${fmt(total - dom, lang)} ${lang === 'en' ? 'Green' : 'Xanh (1/4)'}`,
            steps: lang === 'en'
              ? [
                  `From the 2×2 Punnett grid: 3 of 4 squares (1 AA + 2 Aa) carry dominant A_; 1 of 4 is aa.`,
                  `Out of ${fmt(total, lang)} plants: 3/4 × ${fmt(total, lang)} = ${fmt(dom, lang)} Yellow; 1/4 × ${fmt(total, lang)} = ${fmt(total - dom, lang)} Green.`,
                ]
              : [
                  `Đếm 4 ô trên bảng Punnett: có 3 ô mang alen trội (1 AA + 2 Aa → chiếm 3/4) và 1 ô đồng lặn (aa → chiếm 1/4).`,
                  `Nhân với ${fmt(total, lang)} cây: Vàng = ${fmt(total, lang)} × 3/4 = ${fmt(dom, lang)} cây; Xanh = ${fmt(total - dom, lang)} cây.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Equal fusion of 2 A:a gamete pools in the 2×2 square always yields 1 AA : 2 Aa : 1 aa (3 dominant : 1 recessive).'
                : 'Bảng 2×2 kết hợp ngẫu nhiên tạo 1 AA : 2 Aa : 1 aa — tỉ lệ kiểu hình 3 trội : 1 lặn chỉ đúng khi mẫu đủ lớn.',
          };
        },
        getCallouts: (p, v, _sp, lang) => {
          const total = num(p, 'sampleN', 1600);
          const ratioStr =
            v === 'AaBb_AaBb'
              ? `9/16×${fmt(total, lang)} = ${fmt(Math.round((total * 9) / 16), lang)} vàng-trơn`
              : v === 'Aa_aa'
              ? `1/2×${fmt(total, lang)} = ${fmt(Math.round(total / 2), lang)} : ${fmt(Math.round(total / 2), lang)}`
              : `3/4×${fmt(total, lang)} = ${fmt(Math.round((total * 3) / 4), lang)} vàng : ${fmt(Math.round(total / 4), lang)} xanh`;
          return [
            {
              x: 560,
              y: 332,
              label: lang === 'en' ? `② Expected F₂ Plants (N=${fmt(total, lang)})` : `② Tính Số cây từng kiểu hình (N=${fmt(total, lang)})`,
              value: ratioStr,
              color: '#16a34a',
              anchorX: 520,
              anchorY: 260,
            },
          ];
        },
      },
    ],
  },

  // ==================== L2_2: GENE INTERACTION ====================
  gene_interaction: {
    simType: 'gene_interaction',
    defaultParams: { totalF2: 320 },
    presets: [
      {
        id: 'comp',
        label: { vi: 'Bổ sung (9 Đỏ : 7 Trắng)', en: 'Complementary (9:7)' },
        tag: { vi: 'Bổ sung', en: 'Complement' },
        sceneNote: { vi: 'Cần cả Enzyme A và Enzyme B mới tạo sắc tố đỏ → 9 Đỏ (A_B_) : 7 Trắng.', en: 'Both Enzyme A and B are needed for red pigment → 9 Red : 7 White.' },
        variantId: 'comp',
        jumpStage: 2,
      },
      {
        id: 'epi',
        label: { vi: 'Át chế trội (13 Trắng : 3 Màu)', en: 'Epistasis (13:3)' },
        tag: { vi: 'Át chế', en: 'Epistasis' },
        sceneNote: { vi: 'Alen trội I khóa phản ứng tạo màu → nhóm mang I_ và iicc đều trắng (13 : 3).', en: 'Dominant allele I blocks pigment pathway → I_ and iicc stay white (13:3).' },
        variantId: 'epi',
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'totalF2',
        label: { vi: 'Số cây F₂ thu được', en: 'F₂ Plant Count' },
        unit: { vi: 'cây', en: 'plants' },
        min: 160,
        max: 1600,
        step: 160,
        defaultValue: 320,
      },
    ],
    clauses: [
      {
        id: 'l7_c1_pathway',
        stageIndex: 0,
        revealAt: 0.18,
        title: { vi: 'Con đường sinh hóa nối 2 locus gene', en: 'Two-Locus Biochemical Pathway' },
        whatItCalculates: {
          vi: 'Xác định kiểu gen nào đi hết dây chuyền enzyme để lên màu sắc tố (và kiểu gen nào bị tắc thành màu trắng).',
          en: 'Determines which genotype classes complete the two-enzyme pathway to make pigment vs stay white.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ sơ đồ phản ứng: nhìn 2 trạm Enzyme (A/B hoặc C/I) xem điều kiện nào cho phép sắc tố hình thành.',
          en: 'Starts from the metabolic diagram: checks which enzyme combination lets the pigment step finish.',
        },
        symbolic: 'Kiểu gen 16 tổ hợp (P: AaBb × AaBb) → Cùng 1 tính trạng màu sắc',
        linkedHitboxes: ['l7_precursor', 'l7_enz_a', 'l7_intermediate', 'l7_enz_b', 'l7_pigment_out', 'l7_epi_*'],
        varChips: [
          { symbol: 'Enz A / C', label: { vi: 'Chuyển hóa 1', en: 'Step 1 Enzyme' }, hitboxIds: ['l7_enz_a', 'l7_epi_enzc'], color: '#0284c7' },
          { symbol: 'Enz B / I', label: { vi: 'Tương tác 2', en: 'Step 2 / Lock I' }, hitboxIds: ['l7_enz_b', 'l7_epi_i'], color: '#9333ea' },
        ],
        evaluate: (_p, v, lang) => {
          const isEpi = v === 'epi';
          return {
            substituted: isEpi
              ? lang === 'en'
                ? 'Allele I blocks Enzyme C → only C_ii makes pigment'
                : 'Alen át chế I khóa Enzyme C → Chỉ C_ii mới tổng hợp sắc tố'
              : lang === 'en'
              ? 'Precursor —(Enzyme A)→ Intermediate —(Enzyme B)→ Red'
              : 'Tiền chất trắng —(A)→ Trung gian —(B)→ Đỏ (cần cả A_ và B_)',
            result: isEpi ? 'I_C_ / I_cc / iicc = Trắng | iiC_ = Màu' : 'A_B_ = Đỏ | (A_bb + aaB_ + aabb) = Trắng',
            steps: isEpi
              ? lang === 'en'
                ? [
                    'Gene C encodes pigment enzyme, while dominant allele I produces an inhibitor that shuts Enzyme C down.',
                    'Pigment forms ONLY when C_ is present AND I is absent (iiC_ = 3/16).',
                  ]
                : [
                    'Gene C tạo enzyme sinh màu, còn alen át chế I tạo chất ức chế khóa Enzyme C lại.',
                    'Chỉ kiểu gen có C_ và không bị I khóa (tức là iiC_) mới lên màu (= 3/16); cả 13/16 còn lại đều trắng.',
                  ]
              : lang === 'en'
              ? [
                  'Enzyme A converts colorless precursor → intermediate; Enzyme B converts intermediate → Red pigment.',
                  'Only genotypes with BOTH A_ and B_ complete both steps (9/16 Red); lacking either step stops the chain (7/16 White).',
                ]
              : [
                  'Chất trắng ban đầu phải đi qua 2 trạm: trạm Enzyme A → chất trung gian → trạm Enzyme B → màu Đỏ.',
                  'Chỉ nhóm A_B_ (9/16) có đủ cả 2 enzyme mới đi hết chuỗi ra màu Đỏ; thiếu A hoặc B đều kẹt lại thành hoa Trắng.',
                ],
            bioLink:
              lang === 'en'
                ? 'Genes do not mix directly — their enzyme products work sequentially along one shared metabolic chain.'
                : 'Các gene không tương tác trực tiếp mà sản phẩm enzyme của chúng phối hợp theo dây chuyền phản ứng sinh hóa.',
          };
        },
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 380,
            y: 44,
            label: lang === 'en' ? '① Genotypes That Make Pigment' : '① Điều kiện kiểu gen để lên màu',
            value: v === 'epi' ? 'Chỉ nhóm iiC_ lên màu (3/16)' : 'Chỉ nhóm A_B_ ra Đỏ (9/16)',
            color: v === 'epi' ? '#f59e0b' : '#ec4899',
            anchorX: 380,
            anchorY: 140,
          },
        ],
      },
      {
        id: 'l7_c2_sum',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Gộp nhóm biến dạng từ 9:3:3:1 → 9:7 hoặc 13:3', en: 'Collapsing 9:3:3:1 into 9:7 or 13:3' },
        whatItCalculates: {
          vi: 'Gộp tỉ lệ 4 nhóm F₂ (9:3:3:1) thành 2 màu 9:7 hoặc 13:3, rồi nhân với tổng số cây để tính số cây mỗi màu.',
          en: 'Merges 9:3:3:1 into 9:7 or 13:3 proportions and calculates exact plant counts for each phenotype.',
        },
        fromPrevious: {
          vi: 'Từ quy tắc lên màu ở Công thức ①: nhóm nào cùng cho màu trắng (hoặc cùng màu) thì cộng dồn phần tử trên mẫu số 16.',
          en: 'Uses the pigment rule from Step ①: merges classes with identical color out of 16 total parts.',
        },
        symbolic: 'Tổng phần = 16  (9+3+3+1)   |   Số cây = Tổng F₂ × (Phần / 16)',
        linkedHitboxes: ['l7_s3_case_*', 'l7_s3_red_sum', 'l7_s3_white_sum', 'l7_epi_s3_*'],
        varChips: [
          { symbol: '4 nhóm F₂', label: { vi: 'Tỉ lệ 9:3:3:1', en: '4 F₂ Classes' }, hitboxIds: ['l7_s3_case_*', 'l7_epi_s3_case_*'], color: '#f59e0b' },
          { symbol: 'Gom màu', label: { vi: '9:7 hoặc 13:3', en: 'Merged Ratio' }, hitboxIds: ['l7_s3_red_sum', 'l7_s3_white_sum', 'l7_epi_s3_white_sum', 'l7_epi_s3_color_sum'], color: '#ec4899' },
        ],
        evaluate: (p, v, lang) => {
          const total = num(p, 'totalF2', 320);
          if (v === 'epi') {
            const white = Math.round((total * 13) / 16);
            const color = total - white;
            return {
              substituted: `(9 I_C_ + 3 I_cc + 1 iicc) : 3 iiC_  =  13/16 : 3/16  × ${fmt(total, lang)}`,
              result: `${fmt(white, lang)} ${lang === 'en' ? 'White (13/16)' : 'Trắng (13/16)'} : ${fmt(color, lang)} ${lang === 'en' ? 'Colored (3/16)' : 'Có màu (3/16)'}`,
              steps: lang === 'en'
                ? [
                    `Start from 16 parts (9:3:3:1). Add the three white groups: 9 + 3 + 1 = 13 parts; colored = 3 parts.`,
                    `Multiply by ${fmt(total, lang)}: White = ${fmt(total, lang)} × 13/16 = ${fmt(white, lang)}; Colored = ${fmt(color, lang)}.`,
                  ]
                : [
                    `Gốc vẫn là 16 tổ hợp (9 + 3 + 3 + 1). Gom 3 nhóm bị khóa thành Trắng: 9 + 3 + 1 = 13 phần; nhóm iiC_ có màu = 3 phần.`,
                    `Trên ${fmt(total, lang)} cây: Trắng = ${fmt(total, lang)} × 13/16 = ${fmt(white, lang)} cây; Có màu = ${fmt(color, lang)} cây.`,
                  ],
              bioLink:
                lang === 'en'
                  ? 'Whenever total offspring proportions sum to 16 (like 13:3), two independently assorting genes control one trait.'
                  : 'Dấu hiệu nhận biết tương tác 2 gene PLĐL: tổng số tổ hợp bằng 16 (= 9+3+3+1 gộp lại thành 13:3 hoặc 9:7).',
            };
          }
          const red = Math.round((total * 9) / 16);
          const white = total - red;
          return {
            substituted: `9 A_B_ : (3 A_bb + 3 aaB_ + 1 aabb)  =  9/16 : 7/16  × ${fmt(total, lang)}`,
            result: `${fmt(red, lang)} ${lang === 'en' ? 'Red (9/16)' : 'Hoa Đỏ (9/16)'} : ${fmt(white, lang)} ${lang === 'en' ? 'White (7/16)' : 'Hoa Trắng (7/16)'}`,
            steps: lang === 'en'
              ? [
                  `Start from 16 parts (9:3:3:1). Only 9 A_B_ turns Red; the other three groups merge into 3 + 3 + 1 = 7 White.`,
                  `Out of ${fmt(total, lang)} plants: Red = ${fmt(total, lang)} × 9/16 = ${fmt(red, lang)}; White = ${fmt(white, lang)}.`,
                ]
              : [
                  `Gốc 9:3:3:1 có tổng 16 phần. Chỉ 9 phần A_B_ đủ 2 enzyme ra Đỏ; 3 nhóm thiếu enzyme gộp lại thành 3 + 3 + 1 = 7 phần Trắng.`,
                  `Trên ${fmt(total, lang)} cây: Đỏ = ${fmt(total, lang)} × 9/16 = ${fmt(red, lang)} cây; Trắng = ${fmt(white, lang)} cây.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Three white classes (3 A_bb + 3 aaB_ + 1 aabb) lack at least one enzyme, merging into 7/16 white!'
                : 'Cả 3 nhóm thiếu A hoặc B (3+3+1 = 7/16) đều ngừng chuỗi phản ứng giữa chừng nên gộp thành 7 phần hoa trắng.',
          };
        },
        getCallouts: (p, v, _sp, lang) => {
          const total = num(p, 'totalF2', 320);
          const isEpi = v === 'epi';
          const num1 = Math.round((total * (isEpi ? 13 : 9)) / 16);
          return [
            {
              x: 550,
              y: 332,
              label: isEpi
                ? (lang === 'en' ? `② Epistasis 13:3 Counts (N=${fmt(total, lang)})` : `② Tính Số cây theo 13:3 (N=${fmt(total, lang)})`)
                : (lang === 'en' ? `② Complementary 9:7 (N=${fmt(total, lang)})` : `② Tính Số cây theo 9:7 (N=${fmt(total, lang)})`),
              value: isEpi
                ? `${fmt(num1, lang)} ${lang === 'en' ? 'White' : 'Trắng'} : ${fmt(total - num1, lang)} ${lang === 'en' ? 'Color' : 'Màu'}`
                : `${fmt(num1, lang)} ${lang === 'en' ? 'Red' : 'Đỏ'} : ${fmt(total - num1, lang)} ${lang === 'en' ? 'White' : 'Trắng'}`,
              color: '#ec4899',
              anchorX: 480,
              anchorY: 270,
            },
          ];
        },
      },
    ],
  },

  // ==================== L2_3: LINKAGE & CROSSING OVER ====================
  linkage_crossing_over: {
    simType: 'linkage_crossing_over',
    defaultParams: { fPct: 20 },
    presets: [
      {
        id: 'f0',
        label: { vi: 'f = 0% (Liên kết hoàn toàn)', en: 'f = 0% (Complete Linkage)' },
        tag: { vi: 'Không TĐC', en: 'No Swap' },
        sceneNote: { vi: 'Không có trao đổi chéo (f = 0%) → chỉ tạo 2 loại giao tử liên kết 50% AB : 50% ab.', en: 'Zero crossing over (f = 0%) → only 50% AB and 50% ab linked gametes.' },
        variantId: 'f0',
        params: { fPct: 0 },
        jumpStage: 2,
      },
      {
        id: 'f20',
        label: { vi: 'f = 20% (Khoảng cách 20 cM)', en: 'f = 20% (20 cM Distance)' },
        tag: { vi: 'Chuẩn', en: 'Standard' },
        sceneNote: { vi: 'f = 20% → có 2f = 40% tế bào bắt chéo → mỗi giao tử hoán vị chiếm f/2 = 10%.', en: 'f = 20% → 2f = 40% crossover cells → each recombinant gamete is 10%.' },
        variantId: 'f20',
        params: { fPct: 20 },
        jumpStage: 2,
      },
      {
        id: 'f40',
        label: { vi: 'f = 40% (Gần phân li ĐL)', en: 'f = 40% (Near 50%)' },
        tag: { vi: 'Tần số cao', en: 'High f%' },
        sceneNote: { vi: '2 gene xa nhau (40 cM) → 80% tế bào bắt chéo → giao tử hoán vị tăng lên 20% mỗi loại.', en: 'Distant genes (40 cM) → 80% crossover cells → 20% each recombinant.' },
        variantId: 'f40',
        params: { fPct: 40 },
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'fPct',
        label: { vi: 'Tần số hoán vị gene (f)', en: 'Recombination Freq (f)' },
        unit: { vi: '% (cM)', en: '% (cM)' },
        min: 0,
        max: 50,
        step: 2,
        defaultValue: 20,
      },
    ],
    clauses: [
      {
        id: 'l8_c1_cells',
        stageIndex: 1,
        revealAt: 0.2,
        title: { vi: 'Tỉ lệ tế bào có trao đổi chéo tại Chiasma', en: 'Crossover Cells at Chiasma' },
        whatItCalculates: {
          vi: 'Tính xem có bao nhiêu % tế bào sinh tinh/trứng đã thực sự bắt chéo ở giảm phân để tạo ra được tần số hoán vị f%.',
          en: 'Calculates what percentage of meiotic cells actually underwent crossing over to produce frequency f%.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ hình 4 sợi chromatid tại điểm bắt chéo: chỉ 2/4 sợi đổi đoạn cho nhau nên 1 tế bào bắt chéo chỉ cho 50% giao tử hoán vị.',
          en: 'Starts from the 4 chromatids at Chiasma: only 2 of 4 swap segments, yielding 50% recombinant gametes per crossover cell.',
        },
        symbolic: '% Tế bào có TĐC = 2 × f   (vì 1 TB có TĐC tạo 50% giao tử HV)',
        linkedHitboxes: ['l8_chiasma_center', 'l8_chr_outer', 'l8_board_s2'],
        varChips: [
          { symbol: 'Chiasma', label: { vi: 'Điểm bắt chéo (2)↔(3)', en: 'Chiasma Swap' }, hitboxIds: ['l8_chiasma_center'], color: '#f59e0b' },
          { symbol: '2f (% TB)', label: { vi: 'Bảng đếm tế bào', en: 'Cell Tally' }, hitboxIds: ['l8_board_s2', 'l8_chr_outer'], color: '#38bdf8' },
        ],
        evaluate: (p, _v, lang) => {
          const f = num(p, 'fPct', 20);
          return {
            substituted: `f = ${f}% → % TB có bắt chéo = 2 × ${f}% = ${2 * f}%  |  Không TĐC = 100% − ${2 * f}% = ${100 - 2 * f}%`,
            result: `${2 * f}% ${lang === 'en' ? 'crossover cells' : 'TB có trao đổi chéo'} (${100 - 2 * f}% ${lang === 'en' ? 'non-crossover' : 'không TĐC'})`,
            steps: lang === 'en'
              ? [
                  `In 1 crossover cell, only 2 of the 4 chromatids (strands 2 & 3) swap segments → only 50% (half) of its gametes are recombinant.`,
                  `Therefore, to produce f = ${f}% recombinant gametes overall, 2 × ${f}% = ${2 * f}% of cells must undergo crossing over.`,
                ]
              : [
                  `Nhìn vào 4 nhiễm sắc tử trên hình: chỉ 2 sợi giữa (2)↔(3) bắt chéo, 2 sợi ngoài (1),(4) giữ nguyên → 1 tế bào có TĐC chỉ sinh ra 50% (một nửa) giao tử hoán vị.`,
                  `Vì vậy muốn tổng giao tử hoán vị đạt f = ${f}%, tỉ lệ tế bào xảy ra TĐC phải gấp đôi: 2 × ${f}% = ${2 * f}%.`,
                ],
            bioLink:
              lang === 'en'
                ? 'In each crossover cell, only 2 of the 4 chromatids swap B ↔ b, so recombinant gametes equal half the crossover cell rate.'
                : 'Mỗi tế bào bắt chéo chỉ tạo 2/4 (= 50%) giao tử hoán vị, nên tần số f luôn nhỏ hơn hoặc bằng 50% (tỉ lệ TB = 2f).',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const f = num(p, 'fPct', 20);
          return [
            {
              x: 188,
              y: 44,
              label: lang === 'en' ? '① % of Cells Crossing Over' : '① Tính % Tế bào có bắt chéo',
              value: `2 × f = 2 × ${f}% = ${2 * f}% TB (f=${f} cM)`,
              color: '#f59e0b',
              anchorX: 188,
              anchorY: 165,
            },
          ];
        },
      },
      {
        id: 'l8_c2_gametes',
        stageIndex: 2,
        revealAt: 0.15,
        title: { vi: 'Tỉ lệ giao tử Liên kết & Hoán vị (Kiểu dị hợp đều AB/ab)', en: 'Linked vs Recombinant Gametes (AB/ab)' },
        whatItCalculates: {
          vi: 'Tính tỉ lệ % của từng loại giao tử Liên kết (AB, ab) và từng loại giao tử Hoán vị (Ab, aB) sinh ra từ cơ thể AB/ab.',
          en: 'Calculates the exact % of each Linked gamete (AB, ab) and each Recombinant gamete (Ab, aB) from AB/ab.',
        },
        fromPrevious: {
          vi: 'Từ tần số hoán vị f (liên hệ với 2f ở Công thức ①): tổng 2 giao tử hoán vị bằng f nên mỗi loại là f/2; phần còn lại (100% − f) chia đôi cho 2 giao tử liên kết.',
          en: 'Uses frequency f (tied to 2f in Formula ①): splits f equally into Ab & aB (f/2 each), and splits (100% − f) into AB & ab.',
        },
        symbolic: 'AB = ab = (100% − f) / 2   |   Ab = aB = f / 2',
        linkedHitboxes: ['l8_gam_*', 'l8_s3_gam_circle_*'],
        varChips: [
          { symbol: '(100−f)/2', label: { vi: 'Giao tử Liên kết', en: 'Linked Gametes' }, hitboxIds: ['l8_gam_0', 'l8_gam_3', 'l8_s3_gam_circle_0', 'l8_s3_gam_circle_3'], color: '#3b82f6' },
          { symbol: 'f / 2', label: { vi: 'Giao tử Hoán vị', en: 'Recombinants' }, hitboxIds: ['l8_gam_1', 'l8_gam_2', 'l8_s3_gam_circle_1', 'l8_s3_gam_circle_2'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const f = num(p, 'fPct', 20);
          const link = (100 - f) / 2;
          const rec = f / 2;
          return {
            substituted: `AB = ab = (100 − ${f})/2 = ${link}%  |  Ab = aB = ${f}/2 = ${rec}%`,
            result: `Liên kết = ${link}%  |  Hoán vị = ${rec}%`,
            steps: lang === 'en'
              ? [
                  `Total recombinant gametes = f = ${f}%, split equally between the 2 types Ab and aB → ${f}% / 2 = ${rec}% each.`,
                  `Remaining linked gametes = 100% − ${f}% = ${100 - f}%, split equally between AB and ab → ${100 - f}% / 2 = ${link}% each.`,
                  `Quick check: ${link}% + ${link}% + ${rec}% + ${rec}% = 100%.`,
                ]
              : [
                  `Tổng 2 loại giao tử hoán vị (Ab + aB) bằng đúng f = ${f}% → chia đôi ra mỗi loại là ${f}% / 2 = ${rec}%.`,
                  `Phần còn lại là 2 giao tử liên kết (AB + ab) = 100% − ${f}% = ${100 - f}% → mỗi loại là ${100 - f}% / 2 = ${link}%.`,
                  `Kiểm tra lại: ${link}% + ${link}% + ${rec}% + ${rec}% = 100% (giao tử liên kết luôn ≥ 25%).`,
                ],
            bioLink:
              lang === 'en'
                ? 'Outer chromatids (1),(4) plus non-crossover cells form Linked gametes ≥ 25%; swapped (2),(3) form Recombinant gametes ≤ 25%.'
                : 'Nhìn 4 giao tử tách ra: giao tử liên kết luôn ≥ 25% (trừ f=50%), còn mỗi giao tử hoán vị sinh ra từ (2),(3) luôn bằng f/2 ≤ 25%.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const f = num(p, 'fPct', 20);
          return [
            {
              x: 188,
              y: 318,
              label: lang === 'en' ? '② Each Gamete Percentage' : '② Tính Tỉ lệ từng loại giao tử',
              value: `Liên kết ${(100 - f) / 2}% · Hoán vị ${f / 2}%`,
              color: '#10b981',
              anchorX: 188,
              anchorY: 272,
            },
          ];
        },
      },
    ],
  },

  // ==================== L2_4: SEX-LINKED INHERITANCE ====================
  sex_linked: {
    simType: 'sex_linked',
    defaultParams: { sibCount: 4 },
    presets: [
      {
        id: 'carrier',
        label: { vi: 'Mẹ mang gene (XᴬXᵃ × XᴬY)', en: 'Carrier Mom (XᴬXᵃ × XᴬY)' },
        tag: { vi: 'Ẩn gene', en: 'Carrier' },
        sceneNote: { vi: 'Mẹ XᴬXᵃ truyền Xᵃ cho 50% con; con trai nhận Y từ bố nên 50% con trai biểu hiện bệnh.', en: 'Mother XᴬXᵃ passes Xᵃ to 50% offspring; sons receive Y from father so 50% of sons are affected.' },
        variantId: 'carrier',
        jumpStage: 2,
      },
      {
        id: 'affected_mom',
        label: { vi: 'Di truyền chéo (XᵃXᵃ × XᴬY)', en: 'Criss-Cross (XᵃXᵃ × XᴬY)' },
        tag: { vi: 'Chéo giới', en: 'Criss-Cross' },
        sceneNote: { vi: 'Mẹ bệnh XᵃXᵃ truyền Xᵃ cho 100% con trai; bố khỏe truyền Xᴬ che lấp cho 100% con gái.', en: 'Affected mom passes Xᵃ to 100% of sons; healthy dad passes Xᴬ to mask it in all daughters.' },
        variantId: 'affected_mom',
        jumpStage: 2,
      },
      {
        id: 'y_linked',
        label: { vi: 'Trên Y — Truyền thẳng (XYᵃ)', en: 'Y-Linked (XX × XYᵃ)' },
        tag: { vi: 'Truyền thẳng', en: 'Y-Linked' },
        sceneNote: { vi: 'Gene trên Y chỉ đi theo dòng Bố → Con trai (100% con trai mắc, con gái 0%).', en: 'Y-linked gene flows strictly Father → Son (100% sons affected, 0% daughters).' },
        variantId: 'y_linked',
        jumpStage: 2,
      },
    ],
    sliders: [],
    clauses: [
      {
        id: 'l9_c1_gametes',
        stageIndex: 0,
        revealAt: 0.2,
        title: { vi: 'Cơ chế truyền NST X & Y từ bố mẹ', en: 'Transmission of X & Y Chromosomes' },
        whatItCalculates: {
          vi: 'Xác định con trai (XY) và con gái (XX) nhận NST giới tính chứa alen bệnh từ bố hay từ mẹ, và tỉ lệ biểu hiện ở mỗi giới.',
          en: 'Determines whether sons (XY) and daughters (XX) inherit the trait from mother or father, and rate per sex.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ sơ đồ truyền NST giới tính: Bố truyền Y cho con trai và X cho con gái; Mẹ truyền 1 X cho cả trai lẫn gái.',
          en: 'Starts from sex chromosome flow: Father passes Y to sons and X to daughters; Mother passes X to all children.',
        },
        symbolic: 'Con trai (XY): nhận Y từ Bố, X từ Mẹ   |   Con gái (XX): nhận 1 X từ Bố, 1 X từ Mẹ',
        linkedHitboxes: ['l9_s1_mom', 'l9_s1_dad'],
        varChips: [
          { symbol: '♀ Mẹ (XX)', label: { vi: 'Truyền X cho cả trai/gái', en: 'Mother XX' }, hitboxIds: ['l9_s1_mom'], color: '#ec4899' },
          { symbol: '♂ Bố (XY)', label: { vi: 'Truyền Y cho con trai', en: 'Father XY' }, hitboxIds: ['l9_s1_dad'], color: '#3b82f6' },
        ],
        evaluate: (_p, v, lang) => {
          if (v === 'y_linked') {
            return {
              substituted: `Bố XYᵃ → 50% X (cho con gái XX) + 50% Yᵃ (cho con trai XYᵃ)`,
              result: lang === 'en' ? '100% sons affected; 0% daughters' : '100% con trai mắc; 0% con gái mắc',
              steps: lang === 'en'
                ? [
                    'Father carries the allele on Y (XYᵃ); only sons inherit Y from their father.',
                    'Every daughter inherits X from father (never Y) → 0% daughters affected, 100% sons affected.',
                  ]
                : [
                    'Bố mang alen trên NST Y (XYᵃ); con gái chỉ nhận X từ bố chứ không bao giờ nhận Y.',
                    'Do đó 100% con trai nhận Yᵃ và biểu hiện tính trạng; 100% con gái không mắc.',
                  ],
              bioLink:
                lang === 'en'
                  ? 'Because only fathers pass Y chromosomes to sons, Y-linked traits never appear in daughters.'
                  : 'Vì chỉ con trai nhận NST Y từ bố, tính trạng trên vùng không tương đồng của Y truyền thẳng bố → con trai.',
            };
          }
          if (v === 'affected_mom') {
            return {
              substituted: `Mẹ XᵃXᵃ (100% Xᵃ) × Bố XᴬY (50% Xᴬ : 50% Y)`,
              result: lang === 'en' ? '100% sons affected (XᵃY) | 100% daughters normal carrier (XᴬXᵃ)' : '100% trai bệnh (XᵃY) | 100% gái bình thường mang gene (XᴬXᵃ)',
              steps: lang === 'en'
                ? [
                    'Mother XᵃXᵃ passes Xᵃ to 100% of children (both sons and daughters).',
                    'Sons get Y from father → XᵃY (100% affected); daughters get dominant Xᴬ from father → XᴬXᵃ (100% healthy carriers).',
                  ]
                : [
                    'Mẹ đồng lặn XᵃXᵃ chỉ tạo 1 loại trứng Xᵃ → mọi người con đều nhận Xᵃ từ mẹ.',
                    'Con trai nhận thêm Y từ bố thành XᵃY (100% mắc bệnh); con gái nhận thêm Xᴬ trội từ bố thành XᴬXᵃ (100% bình thường mang gene ẩn).',
                  ],
              bioLink:
                lang === 'en'
                  ? 'Criss-cross inheritance: Mother passes Xᵃ to all sons, while Father passes Xᴬ to mask it in all daughters.'
                  : 'Di truyền chéo đặc trưng: Mẹ truyền Xᵃ cho toàn bộ con trai; Bố truyền Xᴬ át bệnh cho toàn bộ con gái.',
            };
          }
          return {
            substituted: `Mẹ XᴬXᵃ (50% Xᴬ : 50% Xᵃ) × Bố XᴬY (50% Xᴬ : 50% Y)`,
            result: lang === 'en' ? '25% total affected (50% of sons)' : '25% chung (50% số con trai bị bệnh)',
            steps: lang === 'en'
              ? [
                  'Mother XᴬXᵃ passes Xᴬ (50%) or Xᵃ (50%); Father passes Xᴬ (50%) or Y (50%).',
                  'Daughters always get Xᴬ from Father (XᴬXᴬ or XᴬXᵃ → 0% affected); half of sons get Xᵃ from Mother (XᵃY).',
                ]
              : [
                  'Mẹ XᴬXᵃ cho 50% Xᴬ : 50% Xᵃ; Bố XᴬY cho 50% Xᴬ : 50% Y.',
                  'Con gái luôn nhận Xᴬ trội từ bố nên không ai bệnh; con trai nhận Y từ bố nên cứ nhận trúng Xᵃ từ mẹ là bị bệnh (1/2 số con trai).',
                ],
            bioLink:
              lang === 'en'
                ? 'Males only carry one X (hemizygous XᵃY), so one recessive allele from a carrier mother expresses the disease.'
                : 'Nam giới chỉ có 1 NST X (XᵃY) nên không có alen trội tương ứng che lấp — dễ biểu hiện bệnh lặn hơn nữ.',
          };
        },
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 575,
            y: 44,
            label: lang === 'en' ? '① Trait Risk by Child Sex' : '① Tỉ lệ mắc bệnh theo giới tính',
            value:
              v === 'y_linked'
                ? lang === 'en'
                  ? '100% Sons (Yᵃ) · 0% Girls'
                  : '100% Con trai · 0% Con gái'
                : v === 'affected_mom'
                ? lang === 'en'
                  ? '100% Sons (XᵃY) · 0% Girls'
                  : '100% Con trai (chéo từ mẹ)'
                : lang === 'en'
                ? '50% of Sons · 0% of Daughters'
                : '50% số Con trai · 0% Con gái',
            color: '#ec4899',
            anchorX: 480,
            anchorY: 140,
          },
        ],
      },
      {
        id: 'l9_c2_prob',
        stageIndex: 2,
        revealAt: 0.25,
        title: { vi: 'Phân biệt xác suất "trên tổng số con" vs "trong số con trai"', en: 'Overall Probability vs Within-Sons Risk' },
        whatItCalculates: {
          vi: 'Tính xác suất sinh một đứa con trai bị bệnh (tính trên cả 4 ô) so với xác suất bệnh khi đã biết chắc là con trai (chỉ tính 2 ô trai).',
          en: 'Distinguishes probability of having an affected son (out of all 4 outcomes) vs risk among sons (out of 2 male outcomes).',
        },
        fromPrevious: {
          vi: 'Nối tiếp giao tử X, Y từ Công thức ①: nhân P(giao tử mẹ) × P(giao tử bố = 1/2 Y) để ra xác suất từng nhánh con.',
          en: 'Multiplies mother and father gamete probabilities from Step ① to evaluate each of the 4 offspring branches.',
        },
        symbolic: 'P(Con trai bị bệnh) = P(Xᵃ từ mẹ) × P(Y từ bố) = 1/2 × 1/2 = 1/4',
        linkedHitboxes: ['l9_s3_egg_*', 'l9_s3_sperm_*', 'l9_s3_child_*'],
        varChips: [
          { symbol: 'Trứng & Tinh', label: { vi: 'Giao tử X, Y', en: 'Egg & Sperm' }, hitboxIds: ['l9_s3_egg_*', 'l9_s3_sperm_*'], color: '#38bdf8' },
          { symbol: 'F₁ (1/4)', label: { vi: 'Các nhánh con', en: 'Offspring' }, hitboxIds: ['l9_s3_child_*'], color: '#ec4899' },
        ],
        evaluate: (_p, v, lang) => {
          if (v === 'carrier') {
            return {
              substituted: `P(trai bệnh) = 1/2(Xᵃ) × 1/2(Y) = 1/4 = 25%  |  Trong nhóm con trai = 1/2 = 50%`,
              result: lang === 'en' ? '25% all children  ≠  50% of boys' : '25% tổng số con  ≠  50% số con trai',
              steps: lang === 'en'
                ? [
                    'Look at the 4 offspring squares (XᴬXᴬ, XᴬXᵃ, XᴬY, XᵃY): only 1 out of 4 is an affected boy → 1/4 = 25%.',
                    'If we already restrict to the 2 male squares (XᴬY, XᵃY), 1 out of 2 is affected → 1/2 = 50%.',
                  ]
                : [
                    'Đếm cả 4 nhánh con trên hình (XᴬXᴬ, XᴬXᵃ, XᴬY, XᵃY): chỉ có 1/4 nhánh là con trai bệnh → xác suất chung = 1/2 × 1/2 = 25%.',
                    'Còn nếu đề hỏi "trong số các con trai, xác suất bệnh là bao nhiêu?" thì chỉ xét 2 nhánh trai → 1/2 = 50%.',
                  ],
              bioLink:
                lang === 'en'
                  ? 'Check carefully whether the question already conditioned on sex ("of the sons" = 50%) or not ("a child" = 25%).'
                  : 'Bẫy đề thi hay hỏi: "xác suất sinh con trai bị bệnh" (25%) khác với "nếu đã là con trai, xác suất bệnh" (50%).',
            };
          }
          return {
            substituted:
              v === 'affected_mom'
                ? `Mọi con trai đều nhận Xᵃ từ mẹ (100% XᵃY) và Y từ bố → 2/4 tổng số con = 50%`
                : `Mọi con trai nhận Yᵃ từ bố (100% XYᵃ) → 2/4 tổng số con = 50%`,
            result: lang === 'en' ? '50% of total children (100% of sons)' : '50% tổng số con (100% con trai)',
            steps: lang === 'en'
              ? [
                  'Half of all zygotes are male (XY, 50%) and half are female (XX, 50%).',
                  'Because 100% of sons express the trait and 0% of daughters do, overall affected rate = 50% × 100% = 50%.',
                ]
              : [
                  'Xác suất sinh con trai là 1/2 (50%). Trong trường hợp này 100% con trai đều biểu hiện tính trạng.',
                  'Do đó tỉ lệ chung trên tổng số con = 50% × 100% = 50% (con gái = 0%).',
                ],
            bioLink:
              lang === 'en'
                ? 'Look at the Punnett branches on Canvas: half the offspring are male and 100% of those males inherit the trait.'
                : 'Quan sát nhánh sơ đồ lai: 100% nhánh XY đều nhận alen gây bệnh từ mẹ (chéo) hoặc từ bố (thẳng).',
          };
        },
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 560,
            y: 332,
            label: lang === 'en' ? '② Overall vs Within-Sons Risk' : '② Phân biệt 2 cách hỏi xác suất',
            value:
              v === 'carrier'
                ? lang === 'en'
                  ? '25% All Children ≠ 50% of Boys'
                  : '25% Tổng số con ≠ 50% Con trai'
                : lang === 'en'
                ? '50% All Children (100% of Boys)'
                : '50% Tổng số con (100% Con trai)',
            color: '#ec4899',
            anchorX: 480,
            anchorY: 265,
          },
        ],
      },
    ],
  },

  // ==================== L2_5: EXTRANUCLEAR INHERITANCE ====================
  extranuclear: {
    simType: 'extranuclear',
    defaultParams: { ratioCheck: 1 },
    presets: [
      {
        id: 'thuan',
        label: { vi: 'Lai thuận (♀ Xanh × ♂ Trắng)', en: 'Forward (♀ Green × ♂ White)' },
        tag: { vi: '100% Xanh', en: '100% Green' },
        sceneNote: { vi: 'Cây mẹ Lá Xanh truyền 100% lục lạp xanh qua tế bào chất noãn → F₁ 100% Xanh.', en: 'Green mother passes 100% green plastids in egg cytoplasm → F₁ 100% Green.' },
        variantId: 'thuan',
        jumpStage: 2,
      },
      {
        id: 'nghich',
        label: { vi: 'Lai nghịch (♀ Trắng × ♂ Xanh)', en: 'Reciprocal (♀ White × ♂ Green)' },
        tag: { vi: '100% Trắng', en: '100% White' },
        sceneNote: { vi: 'Đổi mẹ thành Lá Trắng → noãn truyền bạch lạp → F₁ 100% Trắng (ngược với lai thuận!).', en: 'White mother passes colorless plastids → F₁ 100% White (opposite result!).' },
        variantId: 'nghich',
        jumpStage: 2,
      },
      {
        id: 'dom',
        label: { vi: 'Cành lá đốm (Phân li hỗn loạn)', en: 'Variegated (Random Cytoplasm)' },
        tag: { vi: 'Theo mẹ', en: 'Maternal' },
        sceneNote: { vi: 'Cành đốm chứa cả 2 loại lạp thể → phân chia ngẫu nhiên khi nguyên phân nên không có tỉ lệ cố định.', en: 'Variegated branch holds mixed plastids → random split gives non-Mendelian mix.' },
        variantId: 'dom',
        jumpStage: 2,
      },
    ],
    sliders: [],
    clauses: [
      {
        id: 'l10_c1_cyto',
        stageIndex: 1,
        revealAt: 0.2,
        title: { vi: 'Cơ sở tế bào học: Tế bào chất Trứng áp đảo Tinh trùng', en: 'Cytological Basis: Egg Cytoplasm Dominates' },
        whatItCalculates: {
          vi: 'Dự đoán kiểu hình đời con F₁ dựa trên nguồn truyền lục lạp/ti thể trong tế bào chất (chỉ đi theo noãn mẹ, không qua hạt phấn bố).',
          en: 'Predicts F₁ phenotype from organelle cytoplasm inheritance (carried 100% by maternal egg, not paternal pollen).',
        },
        fromPrevious: {
          vi: 'Quan sát cổng thụ tinh trên hình: hạt phấn chỉ đưa nhân đi qua, toàn bộ lạp thể của hợp tử đến từ tế bào chất noãn mẹ.',
          en: 'Observes the fertilization gate: pollen delivers only a nucleus while egg cytoplasm supplies all plastids.',
        },
        symbolic: 'Hợp tử = Nhân(Bố + Mẹ) + Tế bào chất (100% từ Noãn/Mẹ)',
        linkedHitboxes: ['l10_s2_egg', 'l10_s2_gate', 'l10_s2_pollen'],
        varChips: [
          { symbol: 'Noãn ♀ (100%)', label: { vi: 'Truyền lạp thể', en: 'Egg Plastids' }, hitboxIds: ['l10_s2_egg'], color: '#16a34a' },
          { symbol: 'Hạt phấn ♂', label: { vi: 'Chủ yếu nhân', en: 'Pollen Nucleus' }, hitboxIds: ['l10_s2_pollen', 'l10_s2_gate'], color: '#eab308' },
        ],
        evaluate: (_p, v, lang) => ({
          substituted:
            v === 'nghich'
              ? lang === 'en'
                ? 'Egg carries white plastids (100%) × Pollen carries ~0 cytoplasm'
                : 'Noãn mẹ truyền lạp thể trắng (100%) × Hạt phấn bố gần như không truyền tb chất'
              : v === 'dom'
              ? lang === 'en'
                ? 'Egg from variegated branch carries mixed green + white plastids'
                : 'Noãn từ cành đốm mang ngẫu nhiên lục lạp xanh, trắng hoặc cả hai'
              : lang === 'en'
              ? 'Egg carries green chloroplasts (100%) × Pollen delivers only nucleus'
              : 'Noãn mẹ truyền lục lạp xanh (100%) × Hạt phấn bố chỉ góp nhân',
          result:
            v === 'nghich'
              ? lang === 'en'
                ? '100% F₁ White leaves (Maternal)'
                : 'F₁: 100% Lá Trắng (giống mẹ)'
              : v === 'dom'
              ? lang === 'en'
                ? 'F₁: Green, White & Spotted (non-Mendelian)'
                : 'F₁: Có Xanh, Trắng, Đốm (không theo tỉ lệ cố định)'
              : lang === 'en'
              ? '100% F₁ Green leaves (Maternal)'
              : 'F₁: 100% Lá Xanh (giống mẹ)',
          steps:
            v === 'nghich'
              ? lang === 'en'
                ? [
                    'During fertilization, pollen delivers only its haploid nucleus; white plastids in the egg fill the zygote.',
                    'All F₁ offspring resemble the mother (100% White), reversing the forward cross result.',
                  ]
                : [
                    'Khi thụ tinh, hạt phấn từ cây bố Xanh chỉ đưa nhân vào noãn, toàn bộ bào quan tế bào chất ở ngoài bị bỏ lại.',
                    'Hợp tử nhận 100% bạch lạp từ noãn mẹ Trắng → F₁ 100% Lá Trắng (lai thuận ≠ lai nghịch).',
                  ]
              : v === 'dom'
              ? lang === 'en'
                ? [
                    'Variegated branch cells carry both green chloroplasts and colorless leucoplasts.',
                    'Organelles partition randomly during cell division (no spindle mechanism) → mixed Green, White, and Spotted offspring.',
                  ]
                : [
                    'Tế bào ở cành đốm có lẫn cả lục lạp xanh và bạch lạp trắng trong tế bào chất.',
                    'Khi phân bào tạo noãn, các lạp thể chia ngẫu nhiên (không chia đều như NST) → F₁ ra đủ 3 kiểu màu không theo tỉ lệ Mendel.',
                  ]
              : lang === 'en'
              ? [
                  'The large egg cell provides virtually 100% of cytoplasm (and chloroplast DNA) to the zygote.',
                  'Regardless of pollen color, F₁ displays 100% Green leaves — strictly following the maternal line.',
                ]
              : [
                  'Noãn (trứng) có kích thước lớn chứa hầu như toàn bộ tế bào chất và lục lạp cho hợp tử.',
                  'Hạt phấn bố Trắng chỉ truyền nhân nên không ảnh hưởng màu lục lạp → F₁ 100% Lá Xanh giống mẹ.',
                ],
          bioLink:
            lang === 'en'
              ? 'Plastid and mitochondrial DNA reside in organelles outside the nucleus, so zygotes inherit them strictly from the mother.'
              : 'Gene nằm trong lục lạp / ti thể thuộc tế bào chất của noãn mẹ — kết quả lai thuận và lai nghịch hoàn toàn khác nhau.',
        }),
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 560,
            y: 44,
            label: lang === 'en' ? '① Where F₁ Traits Come From' : '① Nguồn quyết định kiểu hình F₁',
            value:
              v === 'nghich'
                ? lang === 'en'
                  ? '100% Egg Cytoplasm (White)'
                  : '100% Theo Noãn Mẹ (Trắng)'
                : v === 'dom'
                ? lang === 'en'
                  ? 'Random Cytoplasm Split'
                  : 'Chia ngẫu nhiên (Xanh/Trắng/Đốm)'
                : lang === 'en'
                ? '100% Egg Cytoplasm (Green)'
                : '100% Theo Noãn Mẹ (Xanh)',
            color: v === 'nghich' ? '#64748b' : v === 'dom' ? '#eab308' : '#16a34a',
            anchorX: 430,
            anchorY: 160,
          },
        ],
      },
    ],
  },

  // ==================== L3_1: GENE TECH PROCESS ====================
  gene_tech_process: {
    simType: 'gene_tech_process',
    defaultParams: { stepFocus: 1 },
    presets: [
      {
        id: 'insulin_ecoli',
        label: { vi: 'Insulin → Plasmid & E. coli', en: 'Insulin → Plasmid & E. coli' },
        tag: { vi: 'Vi khuẩn', en: 'Bacteria' },
        sceneNote: { vi: 'Chuyển gene Insulin người vào vòng Plasmid rồi đưa vào vi khuẩn E. coli sản xuất hàng loạt.', en: 'Inserts human Insulin gene into Plasmid and transforms E. coli.' },
        variantId: 'insulin_ecoli',
        jumpStage: 1,
      },
      {
        id: 'bt_plant',
        label: { vi: 'Gene Bt → Ti-Plasmid & Cây trồng', en: 'Bt Gene → Ti-Plasmid & Plant' },
        tag: { vi: 'Thực vật', en: 'Plant' },
        sceneNote: { vi: 'Dùng Ti-Plasmid của vi khuẩn đất đưa gene Bt chống sâu vào tế bào thực vật.', en: 'Uses Agrobacterium Ti-plasmid to transfer insect-resistant Bt gene into crops.' },
        variantId: 'bt_plant',
        jumpStage: 1,
      },
    ],
    sliders: [],
    clauses: [
      {
        id: 'l11_c1_cut',
        stageIndex: 0,
        revealAt: 0.2,
        title: { vi: 'Khâu 1: Tạo DNA tái tổ hợp — Cắt cùng 1 Restrictase', en: 'Step 1: Recombinant DNA — Same Restrictase' },
        whatItCalculates: {
          vi: 'Xác định 2 enzyme bắt buộc ở Khâu 1 (Restrictase để cắt cùng đầu dính và DNA Ligase để dán lại thành vòng DNA tái tổ hợp).',
          en: 'Identifies the two mandatory enzymes in Step 1 (one shared Restrictase for matching sticky ends + DNA Ligase).',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ đoạn gene cần chuyển và vòng Plasmid thể truyền: phải cắt mở bằng đúng cùng 1 loại kéo sinh học.',
          en: 'Starts with the donor gene and circular Plasmid vector: both must be cut with the exact same biological scissors.',
        },
        symbolic: 'Gene cần chuyển + Thể truyền → Cắt CÙNG 1 Restrictase → Đầu dính khớp bổ sung',
        linkedHitboxes: ['l11_s1_plasmid', 'l11_s1_zoom'],
        varChips: [
          { symbol: 'Thể truyền', label: { vi: 'Plasmid mở vòng', en: 'Plasmid Vector' }, hitboxIds: ['l11_s1_plasmid'], color: '#0284c7' },
          { symbol: 'Đầu dính', label: { vi: 'Khớp bổ sung', en: 'Sticky Ends' }, hitboxIds: ['l11_s1_zoom'], color: '#f59e0b' },
        ],
        evaluate: (_p, v, lang) => ({
          substituted:
            v === 'bt_plant'
              ? lang === 'en'
                ? 'Bt toxin gene + Agrobacterium Ti-plasmid → Same Restriction Enzyme'
                : 'Gene độc tố Bt + Ti-Plasmid → Cắt cùng 1 loại enzyme cắt giới hạn'
              : lang === 'en'
              ? 'Human Insulin gene + E. coli Plasmid → Same Restriction Enzyme'
              : 'Gene Insulin người + Plasmid E. coli → Cắt cùng 1 Restrictase',
          result: lang === 'en' ? 'Matching sticky ends ready for Ligase' : 'Đầu dính A-T / G-C khớp nhau 100%',
          steps: lang === 'en'
            ? [
                'Cut BOTH the donor gene and the Plasmid vector with the SAME restriction enzyme so they expose matching single-stranded sticky ends.',
                'Add DNA Ligase to seal phosphodiester bonds into a closed Recombinant DNA circle.',
              ]
            : [
                'Bước 1: Dùng CÙNG 1 loại enzyme cắt giới hạn (Restrictase) cắt cả đoạn gene cần chuyển lẫn vòng Plasmid để tạo đầu dính khớp bổ sung A-T / G-C.',
                'Bước 2: Dùng enzyme nối DNA Ligase hàn liền mạch tạo phân tử DNA tái tổ hợp hoàn chỉnh.',
              ],
          bioLink:
            lang === 'en'
              ? 'Using two DIFFERENT restriction enzymes produces incompatible ends that Ligase cannot join together!'
              : 'Phải dùng CÙNG 1 loại Restrictase cắt cả gene và thể truyền thì đầu dính mới khớp bổ sung để DNA Ligase hàn lại.',
        }),
        getCallouts: (_p, _v, _sp, lang) => [
          {
            x: 550,
            y: 44,
            label: lang === 'en' ? '① Recombinant DNA Rule' : '① Nguyên tắc tạo DNA tái tổ hợp',
            value: lang === 'en' ? 'Same 1 Restrictase + DNA Ligase' : 'CÙNG 1 Restrictase + Nối bằng Ligase',
            color: '#0284c7',
            anchorX: 430,
            anchorY: 165,
          },
        ],
      },
      {
        id: 'l11_c2_select',
        stageIndex: 2,
        revealAt: 0.25,
        title: { vi: 'Khâu 3: Sàng lọc dòng mang DNA tái tổ hợp bằng Kháng sinh', en: 'Step 3: Antibiotic Selection' },
        whatItCalculates: {
          vi: 'Phân biệt đĩa vi khuẩn nào đã nhận thành công DNA tái tổ hợp dựa vào gene đánh dấu kháng kháng sinh trên Plasmid.',
          en: 'Identifies which bacterial colonies carry the recombinant plasmid using antibiotic marker survival.',
        },
        fromPrevious: {
          vi: 'Nối tiếp Khâu 1 (tạo vòng Plasmid có mang gene kháng Ampᴿ): sau khi đưa vào vi khuẩn, nhỏ kháng sinh để loại tế bào chưa nhận Plasmid.',
          en: 'Follows Step 1 (Plasmid carries Ampᴿ marker): after transformation, antibiotic kills cells lacking the plasmid.',
        },
        symbolic: 'Môi trường có Ampicillin → Chỉ tế bào nhận Plasmid mang gene kháng Ampᴿ sống sót',
        linkedHitboxes: ['l11_s3_chA', 'l11_s3_chB', 'l11_s3_chC'],
        varChips: [
          { symbol: 'Đĩa A (Chết)', label: { vi: 'Không Plasmid', en: 'No Plasmid' }, hitboxIds: ['l11_s3_chA'], color: '#ef4444' },
          { symbol: 'Đĩa B/C (Ampᴿ)', label: { vi: 'Nhận DNA TTH', en: 'Selected Clone' }, hitboxIds: ['l11_s3_chB', 'l11_s3_chC'], color: '#10b981' },
        ],
        evaluate: (_p, _v, lang) => ({
          substituted: lang === 'en'
            ? 'Plate A (no plasmid) dies  |  Plate B/C (has Ampᴿ marker) survives'
            : 'Đĩa A (chưa nhận plasmid) chết  |  Đĩa có Ampᴿ sống sót',
          result: lang === 'en' ? 'Pure clone isolated via marker gene' : 'Phân lập đúng dòng mang gene đích nhờ gene đánh dấu',
          steps: lang === 'en'
            ? [
                'Only a small fraction of bacteria successfully take up the Recombinant Plasmid.',
                'Growing all cells on Ampicillin kills untransformed cells (Plate A) while cells carrying the Ampᴿ marker survive and clone.',
              ]
            : [
                'Sau khi biến nạp bằng sốc nhiệt/xung điện, chỉ một phần vi khuẩn nhận được Plasmid.',
                'Nuôi trên đĩa thạch chứa kháng sinh Ampicillin: tế bào không nhận Plasmid (Đĩa A) chết, chỉ dòng có gene đánh dấu kháng Ampᴿ sống và nhân lên.',
              ],
          bioLink:
            lang === 'en'
              ? 'Marker genes (like antibiotic resistance) let scientists distinguish transformed cells without sequencing every colony.'
              : 'Gene đánh dấu (như kháng Ampicillin) trên thể truyền giúp lọc riêng những tế bào đã nhận DNA tái tổ hợp.',
        }),
        getCallouts: (_p, _v, _sp, lang) => [
          {
            x: 560,
            y: 44,
            label: lang === 'en' ? '② How to Isolate Transformed Cells' : '② Cách lọc dòng mang gene đích',
            value: lang === 'en' ? 'Ampᴿ marker survives; Plate A dies' : 'Đĩa mang Ampᴿ sống · Đĩa A chết',
            color: '#10b981',
            anchorX: 470,
            anchorY: 165,
          },
        ],
      },
    ],
  },

  // ==================== L3_2: GENE TECH APPS ====================
  gene_tech_apps: {
    simType: 'gene_tech_apps',
    defaultParams: { appCheck: 1 },
    presets: [
      {
        id: 'insulin',
        label: { vi: 'Insulin người (E. coli)', en: 'Human Insulin (E. coli)' },
        tag: { vi: 'Y dược', en: 'Pharma' },
        sceneNote: { vi: 'Chuyển cDNA Insulin (đã bỏ intron) vào E. coli nhân đôi cực nhanh mỗi 20 phút.', en: 'Transfers intron-free Insulin cDNA into fast-dividing E. coli.' },
        variantId: 'insulin',
        jumpStage: 1,
      },
      {
        id: 'golden_rice',
        label: { vi: 'Gạo vàng (Tiền Vitamin A)', en: 'Golden Rice (β-Carotene)' },
        tag: { vi: 'Dinh dưỡng', en: 'Nutrition' },
        sceneNote: { vi: 'Gắn promoter đặc hiệu nội nhũ giúp hạt gạo tổng hợp β-carotene màu vàng.', en: 'Uses endosperm-specific promoter so rice grains synthesize β-carotene.' },
        variantId: 'golden_rice',
        jumpStage: 1,
      },
      {
        id: 'goat_milk',
        label: { vi: 'Sữa Dê chứa Protein người', en: 'Transgenic Goat Milk' },
        tag: { vi: 'Động vật', en: 'Animal' },
        sceneNote: { vi: 'Vi tiêm gene người gắn promoter tuyến vú vào hợp tử dê → thu thuốc từ sữa.', en: 'Microinjects mammary-targeted human gene into goat zygote → milk harvest.' },
        variantId: 'goat_milk',
        jumpStage: 1,
      },
    ],
    sliders: [],
    clauses: [
      {
        id: 'l12_c1_match',
        stageIndex: 1,
        revealAt: 0.2,
        title: { vi: 'Chọn Vật chủ & Promoter đặc hiệu theo từng sản phẩm', en: 'Matching Host & Tissue-Specific Promoter' },
        whatItCalculates: {
          vi: 'Chọn đúng loại sinh vật nhận gene (vi khuẩn, thực vật hay động vật) và trình tự cDNA/promoter phù hợp với sản phẩm cần thu.',
          en: 'Matches each target product to the right recipient host (E. coli, crop, or goat) and promoter/cDNA type.',
        },
        fromPrevious: {
          vi: 'Quan sát 4 dây chuyền trên hình: đối chiếu loại DNA đưa vào (cDNA hay gene gắn promoter mô đích) với sản phẩm thu được.',
          en: 'Compares the 4 pipelines on Canvas: matches inserted DNA type (intronless cDNA vs tissue promoter) to harvest.',
        },
        symbolic: 'Vật chủ (Vi khuẩn / Thực vật / Động vật) + Promoter đặc hiệu → Biểu hiện đúng mô đích',
        linkedHitboxes: ['l12_s2_ins', 'l12_s2_gold', 'l12_s2_bt', 'l12_s2_goat'],
        varChips: [
          { symbol: 'E. coli', label: { vi: 'Insulin cDNA', en: 'Insulin Host' }, hitboxIds: ['l12_s2_ins'], color: '#0ea5e9' },
          { symbol: 'Cây trồng', label: { vi: 'Gạo vàng & Bt', en: 'GM Crops' }, hitboxIds: ['l12_s2_gold', 'l12_s2_bt'], color: '#eab308' },
          { symbol: 'Động vật', label: { vi: 'Tuyến vú Dê', en: 'Transgenic Goat' }, hitboxIds: ['l12_s2_goat'], color: '#ec4899' },
        ],
        evaluate: (_p, v, lang) => {
          const map: Record<string, { sub: string; res: string; link: string; steps: string[] }> = {
            insulin: {
              sub: lang === 'en' ? 'cDNA (no introns) → E. coli divides every 20 min' : 'cDNA không intron → E. coli nhân đôi 20 phút/lần',
              res: lang === 'en' ? 'Pure human insulin (no animal allergy)' : 'Sản lượng Insulin người khổng lồ, không gây dị ứng',
              link: lang === 'en' ? 'Bacteria lack intron splicing, so human cDNA is inserted instead of raw genomic DNA.' : 'Vi khuẩn không cắt được intron nên phải chuyển cDNA mã hóa Insulin đã loại bỏ intron.',
              steps: lang === 'en'
                ? [
                    'Prokaryotes (E. coli) cannot remove eukaryotic introns, so mature cDNA synthesized from mRNA is used.',
                    'Fast binary fission produces huge amounts of exact human insulin without animal rejection.',
                  ]
                : [
                    'Vi khuẩn E. coli không có bộ máy cắt intron của sinh vật nhân thực, nên phải dùng cDNA (đã loại bỏ intron).',
                    'E. coli sinh sản 20 phút/lần tạo lượng Insulin giống hệt người, không gây phản ứng miễn dịch như insulin lợn/bò.',
                  ],
            },
            golden_rice: {
              sub: lang === 'en' ? 'Carotene pathway genes + Endosperm promoter' : 'Gene β-carotene + Promoter nội nhũ hạt gạo',
              res: lang === 'en' ? 'Pro-vitamin A synthesized inside rice grain' : 'Hạt gạo tổng hợp tiền chất Vitamin A (màu vàng)',
              link: lang === 'en' ? 'An endosperm-specific promoter switches the pathway ON specifically in the edible seed grain.' : 'Dùng promoter đặc hiệu giúp hạt gạo tích lũy β-carotene ngay trong nội nhũ.',
              steps: lang === 'en'
                ? [
                    'Wild rice already makes β-carotene in green leaves, not in the white edible grain.',
                    'Adding phytoene synthase genes linked to an endosperm promoter switches synthesis ON inside the grain.',
                  ]
                : [
                    'Cây lúa bình thường chỉ tạo β-carotene ở lá xanh chứ không tạo ở hạt gạo trắng.',
                    'Khi nối gene tổng hợp β-carotene với promoter đặc hiệu nội nhũ, hạt gạo tự chuyển hóa tạo tiền Vitamin A.',
                  ],
            },
            goat_milk: {
              sub: lang === 'en' ? 'Human protein gene + Mammary promoter → Microinjection' : 'Gene người + Promoter tuyến vú → Vi tiêm hợp tử dê',
              res: lang === 'en' ? 'Human drug secreted directly into goat milk' : 'Thu protein người tinh sạch dễ dàng từ sữa dê',
              link: lang === 'en' ? 'Linking the human gene to a mammary promoter limits expression safely to milk glands.' : 'Gắn promoter tuyến vú giúp dê chỉ tiết protein người vào sữa mà không ảnh hưởng cơ quan khác.',
              steps: lang === 'en'
                ? [
                    'Human gene is microinjected into a fertilized goat egg right after mating, then implanted into a surrogate.',
                    'Because it uses a mammary-gland promoter, the protein is secreted cleanly into milk without harming the goat.',
                  ]
                : [
                    'Dùng kim vi tiêm đưa gene người vào nhân hợp tử dê rồi cấy vào tử cung dê mẹ mang thai hộ.',
                    'Nhờ gắn promoter tuyến vú, protein người chỉ tiết vào sữa (dễ tách chiết và không gây hại cho con dê).',
                  ],
            },
            bt_crops: {
              sub: lang === 'en' ? 'Bacillus thuringiensis Cry gene → Crop genome' : 'Gene Cry từ vi khuẩn Bt → Chuyển vào ngô/bông',
              res: lang === 'en' ? 'Self-defense against caterpillars, less pesticide' : 'Cây tự tạo protein diệt sâu bộ cánh vảy, giảm thuốc trừ sâu',
              link: lang === 'en' ? 'Bt Cry toxin activates only in alkaline insect guts and is harmless to humans.' : 'Độc tố Bt chỉ hoạt hóa trong ruột kiềm của sâu non nên an toàn cho người.',
              steps: lang === 'en'
                ? [
                    'Transferring the bacterial Cry gene lets plant leaves express Cry protein internally.',
                    'Cry protein activates only in the alkaline gut of caterpillars, cutting chemical pesticide use.',
                  ]
                : [
                    'Chuyển gene Cry của vi khuẩn Bt vào cây trồng giúp lá cây tự tổng hợp protein diệt sâu.',
                    'Protein này chỉ hoạt hóa trong môi trường kiềm ở ruột sâu non, vô hại với môi trường acid dạ dày người.',
                  ],
            },
          };
          const item = map[v] || map.insulin;
          return { substituted: item.sub, result: item.res, bioLink: item.link, steps: item.steps };
        },
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 565,
            y: 44,
            label: lang === 'en' ? '① Why This Host & Promoter' : '① Lý do chọn Vật chủ & Promoter',
            value:
              v === 'goat_milk'
                ? lang === 'en'
                  ? 'Mammary Promoter → Milk Harvest'
                  : 'Promoter tuyến vú → Thu từ Sữa'
                : v === 'golden_rice'
                ? lang === 'en'
                  ? 'Endosperm Promoter → β-Carotene'
                  : 'Promoter nội nhũ → Tạo Vitamin A'
                : v === 'bt_crops'
                ? lang === 'en'
                  ? 'Cry Gene → Less Pesticide'
                  : 'Gene Cry → Cây tự diệt sâu'
                : lang === 'en'
                ? 'Intronless cDNA → Fast E. coli'
                : 'Dùng cDNA bỏ intron → E. coli nhân nhanh',
            color: '#8b5cf6',
            anchorX: 430,
            anchorY: 160,
          },
        ],
      },
    ],
  },

  // ==================== L4_1: ECOSYSTEM STRUCTURE ====================
  ecosystem_structure: {
    simType: 'ecosystem_structure',
    defaultParams: { trophicCheck: 1 },
    presets: [
      {
        id: 'grassland',
        label: { vi: 'Đồng ruộng Cân bằng', en: 'Balanced Field' },
        tag: { vi: 'Ổn định', en: 'Balanced' },
        sceneNote: { vi: 'Đủ cả 3 nhóm sinh vật (Sản xuất – Tiêu thụ – Phân giải) giúp vòng tuần hoàn khép kín.', en: 'All 3 guilds (Producers – Consumers – Decomposers) keep the cycle closed.' },
        variantId: 'grassland',
        jumpStage: 1,
      },
      {
        id: 'no_predator',
        label: { vi: 'Mất Thiên địch (Rắn/Cú)', en: 'Predators Removed' },
        tag: { vi: 'Mất kiểm soát', en: 'Cascade' },
        sceneNote: { vi: 'Loại bỏ Rắn/Cú → Chuột và Châu chấu không bị kìm hãm nên bùng phát tàn phá lúa.', en: 'Removing snakes/owls lets rats/locusts surge and strip rice fields.' },
        variantId: 'no_predator',
        jumpStage: 1,
      },
      {
        id: 'no_decomposer',
        label: { vi: 'Mất SV Phân giải (Tắc vòng tuần hoàn)', en: 'No Decomposers' },
        tag: { vi: 'Tồn đọng xác', en: 'Blocked Cycle' },
        sceneNote: { vi: 'Không có Vi khuẩn/Nấm phân giải → xác hữu cơ ứ đọng, đất cạn khoáng cho cây.', en: 'No bacteria/fungi → dead biomass piles up and soil minerals run dry.' },
        variantId: 'no_decomposer',
        jumpStage: 0,
      },
    ],
    sliders: [],
    clauses: [
      {
        id: 'l13_c1_comp',
        stageIndex: 0,
        revealAt: 0.2,
        title: { vi: '2 Thành phần bắt buộc & Cơ chế điều chỉnh', en: 'Essential Ecosystem Guilds & Trophic Control' },
        whatItCalculates: {
          vi: 'Kiểm tra hệ sinh thái có giữ được cân bằng hay sụp đổ dựa vào 2 nhóm bắt buộc (Sản xuất & Phân giải) và thiên địch điều tiết.',
          en: 'Evaluates whether an ecosystem stays balanced or collapses based on producers, decomposers, and predators.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ bản đồ 4 nhóm trên hình: thử tắt nhóm thiên địch hoặc nhóm phân giải để xem chuỗi hậu quả.',
          en: 'Starts from the 4 guilds on Canvas: tests what happens when predators or decomposers are removed.',
        },
        symbolic: 'Hệ sinh thái = Sinh cảnh (Vô sinh) + Quần xã (SX + Tiêu thụ + Phân giải)',
        linkedHitboxes: ['l13_s1_abiotic', 'l13_s1_prod', 'l13_s1_cons', 'l13_s1_decomp'],
        varChips: [
          { symbol: 'Sinh cảnh', label: { vi: 'Ánh sáng, khoáng', en: 'Abiotic' }, hitboxIds: ['l13_s1_abiotic'], color: '#38bdf8' },
          { symbol: 'SV SX', label: { vi: 'Thực vật', en: 'Producers' }, hitboxIds: ['l13_s1_prod'], color: '#22c55e' },
          { symbol: 'Tiêu thụ', label: { vi: 'Kiểm soát bậc', en: 'Consumers' }, hitboxIds: ['l13_s1_cons'], color: '#f59e0b' },
          { symbol: 'Phân giải', label: { vi: 'Trả khoáng', en: 'Decomposers' }, hitboxIds: ['l13_s1_decomp'], color: '#a855f7' },
        ],
        evaluate: (_p, v, lang) => {
          if (v === 'no_predator') {
            return {
              substituted: lang === 'en'
                ? 'Snakes/Owls removed → Rats/Locusts explode → Rice crops collapse!'
                : 'Mất Rắn/Cú (bậc cao) → Chuột/Chấu bùng phát → Lúa bị ăn trụi!',
              result: lang === 'en' ? 'Trophic cascade destabilizes ecosystem' : 'Mất kiểm soát sinh học → Sụp đổ sản xuất',
              steps: lang === 'en'
                ? [
                    'Top predators (Snakes/Owls) normally keep herbivore (Rats/Locusts) density in check.',
                    'Removing them triggers an herbivore explosion that wipes out producers.',
                  ]
                : [
                    'Động vật ăn thịt bậc cao (Rắn, Cú) đóng vai trò "van hãm" giữ số lượng chuột và sâu ở mức vừa phải.',
                    'Khi mất thiên địch, nhóm ăn thực vật tăng vọt vượt sức chứa làm sụp đổ tầng cây lúa.',
                  ],
              bioLink:
                lang === 'en'
                  ? 'Top predators regulate herbivore populations below carrying capacity, protecting producers.'
                  : 'Thiên địch bậc cao khống chế số lượng sinh vật ăn thực vật, bảo vệ sinh vật sản xuất.',
            };
          }
          if (v === 'no_decomposer') {
            return {
              substituted: lang === 'en'
                ? 'No Bacteria/Fungi → Dead organic matter piles up → Mineral ions run out'
                : 'Thiếu Vi khuẩn/Nấm → Xác hữu cơ ứ đọng → Cây thiếu khoáng chất!',
              result: lang === 'en' ? 'Matter cycle stalls completely' : 'Vòng tuần hoàn vật chất bị tắc nghẽn',
              steps: lang === 'en'
                ? [
                    'Without decomposers, fallen leaves and carcasses accumulate without breaking down.',
                    'Mineral ions (NO₃⁻, PO₄³⁻) never return to soil, starving producers.',
                  ]
                : [
                    'Thiếu vi khuẩn và nấm phân giải, xác sinh vật chết không thể phân hủy thành chất vô cơ.',
                    'Đất cạn kiệt muối khoáng (NO₃⁻, PO₄³⁻), làm sinh vật sản xuất chết theo.',
                  ],
              bioLink:
                lang === 'en'
                  ? 'Producers and Decomposers are the two mandatory biotic pillars connecting inorganic nutrients to living biomass.'
                  : 'Sinh vật sản xuất và Sinh vật phân giải là 2 mắt xích bắt buộc để khép kín vòng tuần hoàn vật chất.',
            };
          }
          return {
            substituted: lang === 'en'
              ? 'Producers capture sunlight; Decomposers return NO₃⁻, PO₄³⁻ to soil'
              : 'Lúa tạo sinh khối; Rắn/Cú khống chế Chuột; Nấm/VK trả khoáng cho đất',
            result: lang === 'en' ? 'Self-regulating stable ecosystem' : 'Hệ sinh thái cân bằng & ổn định',
            steps: lang === 'en'
              ? [
                  'Producers convert inorganic CO₂/water/minerals + sunlight into organic biomass.',
                  'Consumers transfer matter along food webs while Decomposers mineralize waste back to soil.',
                ]
              : [
                  'Sinh vật sản xuất (Lúa) thu nhận ánh sáng + chất vô cơ tổng hợp chất hữu cơ nuôi toàn hệ.',
                  'Sinh vật phân giải (Nấm/VK) trả lại chất khoáng về đất giúp vòng tuần hoàn vật chất vận hành liên tục.',
                ],
            bioLink:
              lang === 'en'
                ? 'Producers fix inorganic carbon/energy while decomposers mineralize dead organics back into usable soil nutrients.'
                : 'SV sản xuất đưa vật chất vô cơ vào hữu cơ, còn SV phân giải khép kín chu trình trả chất khoáng về đất.',
          };
        },
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 560,
            y: 44,
            label: lang === 'en' ? '① Ecosystem Balance Check' : '① Đánh giá Cân bằng hệ sinh thái',
            value:
              v === 'no_predator'
                ? lang === 'en'
                  ? 'Rats/Locusts Surge → Crop Loss!'
                  : 'Mất thiên địch → Sâu chuột bùng phát!'
                : v === 'no_decomposer'
                ? lang === 'en'
                  ? 'No Minerals Returned → Stall!'
                  : 'Mất phân giải → Tắc hoàn trả khoáng!'
                : lang === 'en'
                ? 'All Guilds Intact → Balanced'
                : 'Đủ mắt xích → Cân bằng bền vững',
            color: v === 'grassland' ? '#16a34a' : '#ef4444',
            anchorX: 400,
            anchorY: 165,
          },
        ],
      },
      {
        id: 'l13_c2_pyr',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Tháp Sinh thái: Vì sao Tháp Năng lượng KHÔNG bao giờ đảo ngược?', en: 'Why the Energy Pyramid NEVER Inverts' },
        whatItCalculates: {
          vi: 'Phân biệt tháp nào có thể thắt đáy đảo ngược (Số lượng, Sinh khối) và tháp nào luôn đáy rộng (Tháp Năng lượng).',
          en: 'Distinguishes which ecological pyramids can invert (Number, Biomass) vs which always stays upright (Energy).',
        },
        fromPrevious: {
          vi: 'Nối tiếp luồng vật chất – năng lượng ở Công thức ①: so sánh số cá thể/khối lượng tức thời với tổng năng lượng truyền qua mỗi năm.',
          en: 'Builds on trophic flow in Step ①: contrasts instant snapshot counts/mass against annual kcal energy transfer.',
        },
        symbolic: 'Tháp Số lượng & Sinh khối: có thể đảo   |   Tháp Năng lượng: LUÔN đáy rộng – đỉnh hẹp',
        linkedHitboxes: ['l13_s3_pyr_num', 'l13_s3_pyr_bio', 'l13_s3_pyr_ene'],
        varChips: [
          { symbol: 'Tháp SL / SK', label: { vi: 'Có thể đảo ngược', en: 'May Invert' }, hitboxIds: ['l13_s3_pyr_num', 'l13_s3_pyr_bio'], color: '#f59e0b' },
          { symbol: 'Tháp Năng lượng', label: { vi: 'Luôn đáy rộng', en: 'Always Upright' }, hitboxIds: ['l13_s3_pyr_ene'], color: '#10b981' },
        ],
        evaluate: (_p, v, lang) => ({
          substituted:
            v === 'inverted_ecosystems'
              ? lang === 'en'
                ? '1 giant oak tree → 1000 aphids (Inverted Number)  |  Tiny phytoplankton reproduce fast (Inverted Biomass)'
                : '1 cây cổ thụ nuôi 1000 sâu (Tháp số lượng đảo)  |  Tảo sinh sản nhanh hơn giáp xác (Sinh khối đảo)'
              : lang === 'en'
              ? 'Each trophic transfer retains only ~10% energy (Second Law of Thermodynamics)'
              : 'Mỗi bậc truyền nhiệt thất thoát ~90% năng lượng → Bậc sau luôn < Bậc trước',
          result: lang === 'en' ? 'Energy pyramid is ALWAYS upright' : 'Tháp năng lượng: LUÔN THUẬN (100% trường hợp)',
          steps: lang === 'en'
            ? [
                'Number and Biomass pyramids take an instant snapshot, so 1 huge tree or fast-dividing algae can invert them.',
                'Energy pyramid sums total kcal/m²/year; since ~90% is lost as heat per step, higher tiers are always smaller.',
              ]
            : [
                'Tháp số lượng (1 cây cổ thụ nuôi 1.000 sâu) và Tháp sinh khối (tảo biển đẻ rất nhanh dù cân nặng tức thời nhỏ) đều có thể bị thắt đáy đảo ngược.',
                'Riêng Tháp năng lượng đo tổng kcal qua cả năm: bậc sau chỉ nhận được ~10% bậc trước nên LUÔN đáy rộng, đỉnh hẹp.',
              ],
          bioLink:
            lang === 'en'
              ? 'Even when algae biomass looks smaller than zooplankton at one instant, algae produce far more total kcal/m²/year!'
              : 'Dù sinh khối tảo tức thời nhỏ hơn động vật nổi, năng lượng sản xuất tích lũy trong cả năm của tảo vẫn luôn lớn hơn hẳn.',
        }),
        getCallouts: (_p, _v, _sp, lang) => [
          {
            x: 575,
            y: 44,
            label: lang === 'en' ? '② Which Pyramid Never Inverts?' : '② Tháp nào luôn đáy rộng đỉnh hẹp?',
            value: lang === 'en' ? 'Energy Pyramid (100% Upright)' : 'Tháp Năng lượng (Luôn thuận ~10%/bậc)',
            color: '#10b981',
            anchorX: 590,
            anchorY: 185,
          },
        ],
      },
    ],
  },

  // ==================== L4_2: ENERGY FLOW ====================
  energy_flow: {
    simType: 'energy_flow',
    defaultParams: { e1Kcal: 200000, hPct: 10 },
    presets: [
      {
        id: 'e_200k',
        label: { vi: 'Chuẩn: E₁ = 200.000 kcal, H = 10%', en: 'Standard: E₁ = 200k kcal, H = 10%' },
        tag: { vi: 'Chuẩn', en: 'Standard' },
        sceneNote: { vi: 'Bậc 1 có 200.000 kcal; mỗi lần lên bậc cao hơn chỉ giữ lại đúng 10% (chia cho 10).', en: 'Producer starts at 200k kcal; each trophic hop retains 10% (÷10).' },
        variantId: 'e_200k',
        params: { e1Kcal: 200000, hPct: 10 },
        jumpStage: 1,
      },
      {
        id: 'e_1m',
        label: { vi: 'Giàu năng lượng: E₁ = 1.000.000 kcal', en: 'High Input: E₁ = 1M kcal' },
        tag: { vi: 'E₁ = 1M', en: 'E₁ = 1M' },
        sceneNote: { vi: 'Tăng đầu vào Bậc 1 gấp 5 lần lên 1.000.000 kcal → năng lượng các bậc sau tăng theo tỉ lệ.', en: 'Boosts E₁ 5× to 1,000,000 kcal → all higher tiers scale up proportionally.' },
        variantId: 'e_1m',
        params: { e1Kcal: 1000000, hPct: 10 },
        jumpStage: 1,
      },
      {
        id: 'h_15',
        label: { vi: 'Hiệu suất cao H = 15% (Chuỗi ngắn)', en: 'High Efficiency H = 15%' },
        tag: { vi: 'H = 15%', en: 'H = 15%' },
        sceneNote: { vi: 'Nâng hiệu suất truyền lên 15% → chuỗi ăn bậc thấp giảm hẳn thất thoát nhiệt.', en: 'Raises transfer efficiency to 15% → shorter chain saves dramatic energy.' },
        variantId: 'diet_shift',
        params: { e1Kcal: 100000, hPct: 15 },
        jumpStage: 2,
      },
    ],
    sliders: [
      {
        key: 'e1Kcal',
        label: { vi: 'Năng lượng Bậc 1 (E₁)', en: 'Producer Energy (E₁)' },
        unit: { vi: 'kcal', en: 'kcal' },
        min: 100000,
        max: 1000000,
        step: 100000,
        defaultValue: 200000,
      },
      {
        key: 'hPct',
        label: { vi: 'Hiệu suất sinh thái (H)', en: 'Trophic Efficiency (H)' },
        unit: { vi: '%', en: '%' },
        min: 5,
        max: 20,
        step: 1,
        defaultValue: 10,
      },
    ],
    clauses: [
      {
        id: 'l14_c1_e1',
        stageIndex: 0,
        revealAt: 0.2,
        title: { vi: 'Năng lượng đi 1 chiều vào Bậc 1 (E₁)', en: 'One-Way Entry into Producers (E₁)' },
        whatItCalculates: {
          vi: 'Xác định mức năng lượng gốc ban đầu tại Bậc 1 (sinh vật sản xuất, E₁) trước khi truyền lên các bậc động vật phía trên.',
          en: 'Sets the initial energy stored in Producer Biomass (E₁) before transfer to higher consumers.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ Mặt Trời → Cây xanh: đo lượng năng lượng hóa học E₁ cây tích lũy được (phần nhiệt hô hấp thoát hẳn ra ngoài).',
          en: 'Starts at Sun → Plants: records stored plant energy E₁ while respiration heat exits permanently.',
        },
        symbolic: 'Quang năng Mặt Trời → Tích lũy sinh khối Bậc 1 = E₁ (Không quay ngược)',
        linkedHitboxes: ['l14_s1_sun', 'l14_s1_prod'],
        varChips: [
          { symbol: 'Mặt Trời', label: { vi: 'Quang năng đầu vào', en: 'Solar Input' }, hitboxIds: ['l14_s1_sun'], color: '#eab308' },
          { symbol: 'Bậc 1 (E₁)', label: { vi: 'SV Sản xuất', en: 'Producers E₁' }, hitboxIds: ['l14_s1_prod'], color: '#16a34a' },
        ],
        evaluate: (p, _v, lang) => {
          const e1 = num(p, 'e1Kcal', 200000);
          return {
            substituted: `E₁ = ${fmt(e1, lang)} kcal (nhiệt hô hấp thoát ra ngoài, không quay lại cây)`,
            result: `E₁ = ${fmt(e1, lang)} kcal`,
            steps: lang === 'en'
              ? [
                  `Producers absorb sunlight and store ${fmt(e1, lang)} kcal in plant biomass (Trophic Level 1).`,
                  `Unlike minerals (which recycle), heat lost to respiration escapes permanently — energy flows one-way.`,
                ]
              : [
                  `Sinh vật sản xuất (Bậc 1) cố định quang năng thành E₁ = ${fmt(e1, lang)} kcal dự trữ trong chất hữu cơ.`,
                  `Phần năng lượng tỏa nhiệt khi hô hấp thoát ra không gian, không thể quay ngược lại cây → dòng năng lượng chỉ đi 1 chiều.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Unlike matter cycles, heat dissipated by respiration leaves the biosphere permanently — energy flows one-way.'
                : 'Khác với vật chất tuần hoàn, năng lượng mất qua tỏa nhiệt không thể quay lại cây — dòng năng lượng luôn đi 1 chiều.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const e1 = num(p, 'e1Kcal', 200000);
          return [
            {
              x: 390,
              y: 38,
              label: lang === 'en' ? '① Starting Producer Energy (E₁)' : '① Năng lượng gốc ở Bậc 1 (E₁)',
              value: `E₁ = ${fmt(e1, lang)} kcal (đầu vào chuỗi)`,
              color: '#16a34a',
              anchorX: 390,
              anchorY: 110,
            },
          ];
        },
      },
      {
        id: 'l14_c2_eff',
        stageIndex: 1,
        revealAt: 0.2,
        title: { vi: 'Hiệu suất sinh thái H & Năng lượng các bậc', en: 'Trophic Efficiency H & Level Energies' },
        whatItCalculates: {
          vi: 'Tính xem lên mỗi bậc dinh dưỡng cao hơn (Bậc 2, Bậc 3, Bậc 4) thì còn lại bao nhiêu kcal năng lượng sau khi trừ hao hụt.',
          en: 'Calculates remaining energy (kcal) at Trophic Levels 2, 3, and 4 after each step’s heat loss.',
        },
        fromPrevious: {
          vi: 'Lấy E₁ từ Công thức ① làm gốc, cứ nhảy lên 1 bậc lại nhân thêm với hiệu suất truyền H% (= E₂ = E₁×H%, rồi E₃ = E₂×H%...).',
          en: 'Takes E₁ from Formula ① and multiplies by efficiency H% at every upward trophic hop.',
        },
        symbolic: 'H = (E_sau / E_trước) × 100%   |   E_k = E₁ × (H/100)^(k−1)',
        linkedHitboxes: ['l14_s2_tier_*'],
        varChips: [
          { symbol: 'E₁ → E₂', label: { vi: 'Bậc 1 & 2', en: 'Tiers 1 & 2' }, hitboxIds: ['l14_s2_tier_0', 'l14_s2_tier_1'], color: '#22c55e' },
          { symbol: 'E₃ → E₄', label: { vi: 'Bậc 3 & 4', en: 'Tiers 3 & 4' }, hitboxIds: ['l14_s2_tier_2', 'l14_s2_tier_3'], color: '#f97316' },
        ],
        evaluate: (p, _v, lang) => {
          const e1 = num(p, 'e1Kcal', 200000);
          const h = num(p, 'hPct', 10);
          const r = h / 100;
          const e2 = Math.round(e1 * r);
          const e3 = Math.round(e2 * r);
          const e4 = Math.round(e3 * r);
          return {
            substituted: `E₂ = ${fmt(e1, lang)}×${h}% = ${fmt(e2, lang)} → E₃ = ${fmt(e2, lang)}×${h}% = ${fmt(e3, lang)} → E₄ = ${fmt(e4, lang)}`,
            result: `E₂ = ${fmt(e2, lang)} | E₃ = ${fmt(e3, lang)} | E₄ = ${fmt(e4, lang)} kcal`,
            steps: lang === 'en'
              ? [
                  `Start from E₁ = ${fmt(e1, lang)} kcal with efficiency H = ${h}% per step (${100 - h}% is lost as heat & waste).`,
                  `Bậc 2: E₂ = ${fmt(e1, lang)} × ${h}% = ${fmt(e2, lang)} kcal.`,
                  `Bậc 3: E₃ = ${fmt(e2, lang)} × ${h}% = ${fmt(e3, lang)} kcal; Bậc 4: E₄ = ${fmt(e3, lang)} × ${h}% = ${fmt(e4, lang)} kcal.`,
                ]
              : [
                  `Bắt đầu từ E₁ = ${fmt(e1, lang)} kcal, mỗi lần chuyển lên 1 bậc chỉ truyền được H = ${h}% (hao hụt mất ${100 - h}%).`,
                  `Lên Bậc 2: E₂ = ${fmt(e1, lang)} × ${h}% = ${fmt(e2, lang)} kcal.`,
                  `Lên Bậc 3: E₃ = ${fmt(e2, lang)} × ${h}% = ${fmt(e3, lang)} kcal; lên Bậc 4: E₄ = ${fmt(e3, lang)} × ${h}% = ${fmt(e4, lang)} kcal.`,
                ],
            bioLink:
              lang === 'en'
                ? `Each hop loses ${100 - h}% (~70% respiration heat + ~${30 - h}% waste), leaving just ${h}% for the next consumer.`
                : `Mỗi bậc tiêu hao ${100 - h}% qua hô hấp (nhiệt) và rơi rụng — chỉ truyền lên bậc trên đúng ${h}%!`,
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const e1 = num(p, 'e1Kcal', 200000);
          const h = num(p, 'hPct', 10);
          const e3 = Math.round(e1 * Math.pow(h / 100, 2));
          return [
            {
              x: 575,
              y: 38,
              label: lang === 'en' ? `② Energy Remaining at Level 3` : `② Tính Năng lượng còn lại ở Bậc 3`,
              value: `E₃ = E₁×(${h}%)² = ${fmt(e3, lang)} kcal`,
              color: '#f97316',
              anchorX: 480,
              anchorY: 130,
            },
          ];
        },
      },
      {
        id: 'l14_c3_limit',
        stageIndex: 2,
        revealAt: 0.25,
        title: { vi: 'Giới hạn 4–5 bậc & Lợi thế rút ngắn chuỗi', en: '4–5 Tier Limit & Short-Chain Efficiency' },
        whatItCalculates: {
          vi: 'Tính năng lượng còn sót lại ở Bậc 5 (E₅) để thấy vì sao chuỗi không dài hơn được, và tính lợi thế gấp mấy lần khi ăn chuỗi ngắn.',
          en: 'Calculates remaining energy at Level 5 (E₅) explaining chain length limits and the gain from eating shorter chains.',
        },
        fromPrevious: {
          vi: 'Nối tiếp Công thức ②: nhân E₁ qua 4 bước hao hụt liên tiếp (H%)⁴ để ra E₅, và lấy 100%/H% ra hệ số tiết kiệm khi bỏ bớt 1 bậc.',
          en: 'Extends Formula ② to 4 transfers (H%)⁴ for E₅, and computes 100%/H% energy saved per skipped tier.',
        },
        symbolic: 'E_n = E₁ × (H/100)^(n−1)   |   Lợi thế bỏ qua 1 bậc = 100 / H (lần)',
        linkedHitboxes: ['l14_s3_cap', 'l14_s3_diet'],
        varChips: [
          { symbol: 'Giới hạn bậc', label: { vi: 'Suy giảm (H%)⁴', en: '4-5 Tier Cap' }, hitboxIds: ['l14_s3_cap'], color: '#ef4444' },
          { symbol: 'Chuỗi ngắn', label: { vi: 'Tiết kiệm năng lượng', en: 'Short Chain' }, hitboxIds: ['l14_s3_diet'], color: '#10b981' },
        ],
        evaluate: (p, _v, lang) => {
          const e1 = num(p, 'e1Kcal', 200000);
          const h = num(p, 'hPct', 10);
          const e5 = Number((e1 * Math.pow(h / 100, 4)).toFixed(1));
          const gain = Number((100 / h).toFixed(1));
          return {
            substituted: `E₅ = ${fmt(e1, lang)} × (${h}%)⁴ = ${fmt(e5, lang)} kcal  |  100% / ${h}% = ${gain}×`,
            result: `E₅ = ${fmt(e5, lang)} kcal  |  ${lang === 'en' ? 'Plant diet saves' : 'Ăn bậc thấp lợi'} ${gain}×`,
            steps: lang === 'en'
              ? [
                  `Across 4 transfers to Level 5, remaining fraction = (${h}%)⁴ → E₅ = ${fmt(e1, lang)} × (${h}%)⁴ = ${fmt(e5, lang)} kcal (too tiny to sustain Level 6).`,
                  `Eating plants directly instead of herbivores skips 1 loss step, saving 100% / ${h}% = ${gain}× energy.`,
                ]
              : [
                  `Qua 4 bước nhảy tới Bậc 5, năng lượng chỉ còn (${h}%)⁴ → E₅ = ${fmt(e1, lang)} × (${h}%)⁴ = ${fmt(e5, lang)} kcal (quá ít nên chuỗi thức ăn tối đa 4–5 bậc).`,
                  `Ăn trực tiếp thực vật (bậc 2) thay cho thịt bò (bậc 3) giúp tránh mất qua 1 lần tiêu hao, lợi gấp 100% / ${h}% = ${gain} lần.`,
                ],
            bioLink:
              lang === 'en'
                ? `By Level 5, energy drops to ${(Math.pow(h / 100, 4) * 100).toFixed(3)}% of E₁; skipping livestock saves ${gain}× food energy.`
                : `Tới bậc 5 năng lượng chỉ còn ${fmt(e5, lang)} kcal nên chuỗi không dài hơn; ăn thực vật bỏ qua 1 bậc tiết kiệm gấp ${gain}×!`,
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const e1 = num(p, 'e1Kcal', 200000);
          const h = num(p, 'hPct', 10);
          const e5 = Number((e1 * Math.pow(h / 100, 4)).toFixed(1));
          const gain = Number((100 / h).toFixed(1));
          return [
            {
              x: 560,
              y: 328,
              label: lang === 'en' ? '③ Level 5 Limit & Short-Chain Gain' : '③ Năng lượng Bậc 5 & Lợi chuỗi ngắn',
              value: `E₅ = ${fmt(e5, lang)} kcal · Bỏ 1 bậc lợi ${gain}×`,
              color: '#ef4444',
              anchorX: 460,
              anchorY: 245,
            },
          ];
        },
      },
    ],
  },

  // ==================== L4_3: BIOGEOCHEMICAL CYCLES ====================
  biogeochemical: {
    simType: 'biogeochemical',
    defaultParams: { fossilRate: 8 },
    presets: [
      {
        id: 'carbon_balanced',
        label: { vi: 'Carbon Cân bằng (Hút = Thải)', en: 'Balanced Carbon (In = Out)' },
        tag: { vi: 'Ổn định', en: 'Balanced' },
        sceneNote: { vi: 'Khi không đốt hóa thạch, lượng CO₂ cây quang hợp hút vào cân bằng lượng hô hấp trả ra.', en: 'With 0 fossil burning, photosynthesis CO₂ uptake balances respiration release.' },
        variantId: 'carbon_balanced',
        params: { fossilRate: 0 },
        jumpStage: 1,
      },
      {
        id: 'carbon_crisis',
        label: { vi: 'Khủng hoảng CO₂ (Hiệu ứng nhà kính)', en: 'Carbon Crisis (Warming)' },
        tag: { vi: 'Quá tải CO₂', en: 'Surging' },
        sceneNote: { vi: 'Đốt nhiên liệu hóa thạch bơm thêm CO₂ vượt khả năng hút của rừng → gây hiệu ứng nhà kính.', en: 'Fossil burning injects extra CO₂ faster than forests absorb → global warming.' },
        variantId: 'carbon_crisis',
        params: { fossilRate: 10 },
        jumpStage: 2,
      },
      {
        id: 'nitrogen_cycle',
        label: { vi: 'Chu trình Nitrogen (Rhizobium & Phú dưỡng)', en: 'Nitrogen Cycle (Fixation)' },
        tag: { vi: 'Nitrogen', en: 'Nitrogen' },
        sceneNote: { vi: 'Vi khuẩn cố định đạm chuyển N₂ không khí thành NH₄⁺/NO₃⁻ cho rễ cây hấp thụ.', en: 'Nitrogen-fixing bacteria convert atmospheric N₂ into NH₄⁺/NO₃⁻ for plants.' },
        variantId: 'nitrogen_cycle',
        jumpStage: 1,
      },
    ],
    sliders: [
      {
        key: 'fossilRate',
        label: { vi: 'Cường độ phát thải CO₂ hóa thạch', en: 'Fossil CO₂ Emission Rate' },
        unit: { vi: 'GtC/năm', en: 'GtC/yr' },
        min: 0,
        max: 12,
        step: 2,
        defaultValue: 8,
      },
    ],
    clauses: [
      {
        id: 'l15_c1_bal',
        stageIndex: 1,
        revealAt: 0.2,
        title: { vi: 'Phương trình cân bằng Kho khí quyển', en: 'Atmospheric Flux Balance' },
        whatItCalculates: {
          vi: 'Tính độ chênh lệch khí CO₂ tích tụ thêm vào khí quyển mỗi năm (hay luồng chuyển hóa N₂) giữa dòng Trả ra và dòng Hút vào.',
          en: 'Computes net annual CO₂ buildup in the atmosphere (Release minus Uptake) or N₂ fixation flow.',
        },
        fromPrevious: {
          vi: 'Quan sát 2 mũi tên lên/xuống giữa mặt đất và bầu trời trên hình: so sánh dòng cây hấp thụ với dòng hô hấp + đốt hóa thạch.',
          en: 'Compares upward release arrows (respiration + fossil burning) against downward uptake (photosynthesis) on Canvas.',
        },
        symbolic: 'ΔKho khí quyển = Dòng Trả ra (Hô hấp + Đốt hóa thạch) − Dòng Hút vào (Quang hợp)',
        linkedHitboxes: ['l15_atm', 'l15_s2_c_*', 'l15_s2_n_*'],
        varChips: [
          { symbol: 'Khí quyển', label: { vi: 'Kho CO₂ / N₂', en: 'Atmosphere' }, hitboxIds: ['l15_atm'], color: '#0284c7' },
          { symbol: 'Dòng C / N', label: { vi: 'Quang hợp & Đốt', en: 'Carbon / N Flux' }, hitboxIds: ['l15_s2_c_*', 'l15_s2_n_*'], color: '#f97316' },
        ],
        evaluate: (p, v, lang) => {
          const emit = v === 'carbon_balanced' ? 0 : num(p, 'fossilRate', 8);
          if (v === 'nitrogen_cycle') {
            return {
              substituted: 'N₂ (78%) —(Rhizobium)→ NH₄⁺ / NO₃⁻ → Cây & ĐV → (Phản nitrate)→ N₂',
              result: lang === 'en' ? 'Soil bacteria close the loop; excess runoff causes blooms' : '3 nhóm VK đất khép kín chu trình; thừa đạm gây phú dưỡng',
              steps: lang === 'en'
                ? [
                    'Plants cannot absorb atmospheric N₂ directly; Rhizobium bacteria fix N₂ into NH₄⁺ / NO₃⁻.',
                    'Denitrifying bacteria in waterlogged soil convert NO₃⁻ back to N₂ gas, completing the cycle.',
                  ]
                : [
                    'Khí quyển có ~78% N₂ nhưng rễ cây không hút trực tiếp được → nhờ vi khuẩn Rhizobium cố định thành NH₄⁺ / NO₃⁻.',
                    'Vi khuẩn phản nitrate hóa khử NO₃⁻ trả lại N₂ về không khí (bón dư đạm trôi xuống ao hồ gây tảo nở hoa / phú dưỡng).',
                  ],
              bioLink:
                lang === 'en'
                  ? 'Plants cannot absorb triple-bonded N₂ gas directly; Rhizobium fixation converts it to usable ammonium/nitrate.'
                  : 'Cây không tự hút N₂ khí quyển mà phải nhờ vi khuẩn cố định đạm (Rhizobium) chuyển thành NH₄⁺ / NO₃⁻.',
            };
          }
          const delta = emit;
          return {
            substituted:
              delta === 0
                ? 'Hút CO₂ (Quang hợp) = Trả CO₂ (Hô hấp + Phân giải) + 0 hóa thạch'
                : `Quang hợp (Hút) < Hô hấp + Đốt hóa thạch (+${delta} GtC/năm)`,
            result:
              delta === 0
                ? lang === 'en'
                  ? 'ΔCO₂ = 0 (Stable Climate)'
                  : 'ΔCO₂ ≈ 0 (Khí hậu ổn định)'
                : lang === 'en'
                ? `Net Surplus +${delta} GtC/yr → Warming`
                : `Dư +${delta} GtC/năm → Nóng lên toàn cầu`,
            steps: delta === 0
              ? lang === 'en'
                ? [
                    'Photosynthesis removes CO₂ at the same pace that respiration and decomposition release it.',
                    'With 0 fossil emissions, net atmospheric ΔCO₂ stays near 0.',
                  ]
                : [
                    'Cây xanh quang hợp hút CO₂ từ khí quyển đúng bằng lượng sinh vật hô hấp và phân giải trả ra.',
                    'Phát thải hóa thạch = 0 → lượng CO₂ trong không khí giữ ổn định (ΔCO₂ ≈ 0).',
                  ]
              : lang === 'en'
              ? [
                  `Burning fossil coal/oil injects an extra +${delta} GtC/yr from underground reserves.`,
                  `Total release exceeds plant absorption → net +${delta} GtC/yr accumulates, trapping infrared heat.`,
                ]
              : [
                  `Đốt than đá, dầu mỏ giải phóng lượng carbon nằm sâu dưới đất thêm +${delta} GtC/năm vào khí quyển.`,
                  `Tổng dòng thải ra vượt xa khả năng hút của rừng và đại dương → CO₂ tích tụ gây hiệu ứng nhà kính.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Fossil fuels trap carbon underground; burning them adds extra CO₂ faster than forests and oceans can absorb.'
                : 'Nhiên liệu hóa thạch vốn nằm yên dưới đất — đốt ồ ạt cộng với phá rừng làm dòng thải CO₂ vượt xa khả năng hút của rừng.',
          };
        },
        getCallouts: (p, v, _sp, lang) => {
          const emit = v === 'carbon_balanced' ? 0 : num(p, 'fossilRate', 8);
          return [
            {
              x: 565,
              y: 44,
              label:
                v === 'nitrogen_cycle'
                  ? (lang === 'en' ? '① Nitrogen Fixation Flow' : '① Chuỗi cố định Nitrogen cho cây')
                  : (lang === 'en' ? '① Net Atmospheric CO₂ Balance' : '① Tính Chênh lệch CO₂ khí quyển'),
              value:
                v === 'nitrogen_cycle'
                  ? 'N₂ khí quyển → NH₄⁺ → NO₃⁻'
                  : emit === 0
                  ? 'Δ ≈ 0 GtC (Hút = Thải)'
                  : `Dư +${emit} GtC/${lang === 'en' ? 'yr (Warming)' : 'năm (Nóng lên)'}`,
              color: v === 'carbon_crisis' && emit > 0 ? '#ef4444' : '#0284c7',
              anchorX: 430,
              anchorY: 75,
            },
          ];
        },
      },
    ],
  },

  // ==================== L4_4: RESTORATION & CONSERVATION ====================
  restoration_conservation: {
    simType: 'restoration_conservation',
    defaultParams: { harvestRate: 4, regenRate: 6 },
    presets: [
      {
        id: 'mangrove',
        label: { vi: 'Bền vững: Rừng ngập mặn (Khai thác ≤ Phục hồi)', en: 'Sustainable Mangrove' },
        tag: { vi: 'Bền vững', en: 'Sustainable' },
        sceneNote: { vi: 'Khai thác (4) ≤ Phục hồi (6) → rừng tăng trưởng dương (+2 đv/năm), giữ bờ biển.', en: 'Harvest (4) ≤ Regen (6) → positive +2/yr net gain keeps mangroves thriving.' },
        variantId: 'mangrove',
        params: { harvestRate: 4, regenRate: 6 },
        jumpStage: 2,
      },
      {
        id: 'overuse',
        label: { vi: 'Cảnh báo: Khai thác quá mức (Khai thác > Phục hồi)', en: 'Overexploitation Alert' },
        tag: { vi: 'Suy thoái', en: 'Depleting' },
        sceneNote: { vi: 'Khai thác (9) > Phục hồi (4) → hụt −5 đv/năm, tài nguyên cạn kiệt nhanh chóng.', en: 'Harvest (9) > Regen (4) → −5/yr deficit rapidly depletes the ecosystem.' },
        variantId: 'mining_soil',
        params: { harvestRate: 9, regenRate: 4 },
        jumpStage: 0,
      },
      {
        id: 'biodiversity',
        label: { vi: 'Bảo tồn ĐDSH (Nguyên vị + Chuyển vị)', en: 'In-situ + Ex-situ' },
        tag: { vi: 'Đa dạng SH', en: 'Biodiversity' },
        sceneNote: { vi: 'Ưu tiên giữ vườn quốc gia (Nguyên vị) kết hợp ngân hàng hạt/vườn thú (Chuyển vị).', en: 'Prioritizes national parks (In-situ) alongside seed banks & zoos (Ex-situ).' },
        variantId: 'biodiversity',
        params: { harvestRate: 3, regenRate: 7 },
        jumpStage: 1,
      },
    ],
    sliders: [
      {
        key: 'harvestRate',
        label: { vi: 'Tốc độ khai thác tài nguyên (R_kt)', en: 'Harvest Rate (R_use)' },
        unit: { vi: 'đv/năm', en: 'u/yr' },
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 4,
      },
      {
        key: 'regenRate',
        label: { vi: 'Tốc độ tự phục hồi (R_ph)', en: 'Regeneration Rate (R_reg)' },
        unit: { vi: 'đv/năm', en: 'u/yr' },
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 6,
      },
    ],
    clauses: [
      {
        id: 'l16_c1_sust',
        stageIndex: 0,
        revealAt: 0.15,
        title: { vi: 'Nguyên tắc vàng khai thác tài nguyên tái sinh', en: 'Golden Rule of Sustainable Harvest' },
        whatItCalculates: {
          vi: 'Tính chênh lệch (R_ph − R_kt) để kết luận tốc độ khai thác hiện tại là ĐANG BỀN VỮNG hay ĐANG LÀM CẠN KIỆT tài nguyên.',
          en: 'Computes net balance (Regeneration − Harvest) to tell whether usage is sustainable or depleting the ecosystem.',
        },
        fromPrevious: {
          vi: 'Khởi đầu từ thanh Sức khỏe Hệ sinh thái trên hình: lấy tốc độ tự phục hồi trừ đi tốc độ khai thác.',
          en: 'Starts from the top Ecosystem Health gauge: subtracts harvest rate from natural regeneration rate.',
        },
        symbolic: 'Bền vững ⇔  R_khai thác  ≤  R_tự phục hồi',
        linkedHitboxes: ['l16_s1_diag'],
        varChips: [
          { symbol: 'R_kt ≤ R_ph', label: { vi: 'Hiện trạng Hệ sinh thái', en: 'System Status' }, hitboxIds: ['l16_s1_diag'], color: '#16a34a' },
        ],
        evaluate: (p, _v, lang) => {
          const harv = num(p, 'harvestRate', 4);
          const reg = num(p, 'regenRate', 6);
          const ok = harv <= reg;
          const net = reg - harv;
          return {
            substituted: `Cân bằng = R_ph − R_kt = ${reg} − ${harv} = ${net >= 0 ? '+' : ''}${net} đv/năm`,
            result: ok
              ? lang === 'en'
                ? `SUSTAINABLE (+${net}/yr recovery margin)`
                : `✓ BỀN VỮNG (Dư +${net} đv/năm phục hồi)`
              : lang === 'en'
              ? `COLLAPSE RISK (${net}/yr deficit)`
              : `⚠️ SUY THOÁI (Hụt ${net} đv/năm — cạn kiệt!)`,
            steps: ok
              ? lang === 'en'
                ? [
                    `Compare harvest (${harv}) vs natural regeneration (${reg}): ${reg} − ${harv} = +${net} units/year.`,
                    `Because harvest never exceeds recovery, the stock regenerates every year cleanly.`,
                  ]
                : [
                    `So sánh tốc độ khai thác (${harv}) với tốc độ tự phục hồi (${reg}): hiệu số = ${reg} − ${harv} = +${net} đv/năm.`,
                    `Vì khai thác ≤ phục hồi nên rừng/quần thể kịp tái sinh hoàn toàn, không bị suy kiệt.`,
                  ]
              : lang === 'en'
              ? [
                  `Compare harvest (${harv}) vs regeneration (${reg}): ${reg} − ${harv} = ${net} units/year deficit.`,
                  `Extracting faster than nature recovers shrinks the resource pool each year toward collapse.`,
                ]
              : [
                  `So sánh tốc độ khai thác (${harv}) với tốc độ tự phục hồi (${reg}): hiệu số = ${reg} − ${harv} = ${net} đv/năm (âm!).`,
                  `Khai thác nhanh hơn tốc độ tái sinh nên trữ lượng tự nhiên hao hụt dần và có nguy cơ cạn kiệt.`,
                ],
            bioLink:
              lang === 'en'
                ? 'Look at the top Health Gauge: whenever harvest exceeds natural regeneration, ecosystem resilience drops year after year.'
                : 'Quan sát thanh Sức khỏe Hệ sinh thái: khi tốc độ khai thác vượt quá tốc độ tự phục hồi, tài nguyên tái sinh sẽ cạn kiệt dần.',
          };
        },
        getCallouts: (p, _v, _sp, lang) => {
          const harv = num(p, 'harvestRate', 4);
          const reg = num(p, 'regenRate', 6);
          const ok = harv <= reg;
          const net = reg - harv;
          return [
            {
              x: 565,
              y: 66,
              label: lang === 'en' ? '① Resource Balance (Regen − Harvest)' : '① Kiểm tra Cân bằng Khai thác / Phục hồi',
              value: ok ? `${harv} ≤ ${reg} (Dư +${net}/năm · Bền vững)` : `${harv} > ${reg} (Hụt ${net}/năm · Cạn kiệt!)`,
              color: ok ? '#16a34a' : '#ef4444',
              anchorX: 520,
              anchorY: 28,
            },
          ];
        },
      },
      {
        id: 'l16_c2_cons',
        stageIndex: 2,
        revealAt: 0.2,
        title: { vi: 'Chiến lược Bảo tồn & Sinh kế Cộng đồng', en: 'In-Situ / Ex-Situ & Community Livelihoods' },
        whatItCalculates: {
          vi: 'Xác định thứ tự ưu tiên bảo tồn (Nguyên vị tại chỗ vs Chuyển vị cứu hộ) và cách gắn giữ rừng với thu nhập người dân.',
          en: 'Determines conservation priority (In-situ first vs Ex-situ rescue) paired with sustainable local livelihoods.',
        },
        fromPrevious: {
          vi: 'Nối tiếp Công thức ①: để giữ R_khai thác ≤ R_phục hồi lâu dài, cần kết hợp bảo tồn nguyên vị với mô hình sinh kế bền vững.',
          en: 'Follows Rule ①: keeping harvest ≤ regeneration permanently requires pairing in-situ parks with community livelihoods.',
        },
        symbolic: 'Bảo tồn ĐDSH = Nguyên vị (Ưu tiên tại chỗ) + Chuyển vị (Cứu hộ khẩn cấp)',
        linkedHitboxes: ['l16_s3_sust'],
        varChips: [
          { symbol: 'Nguyên vị + Sinh kế', label: { vi: 'Mô hình bền vững', en: 'Sustainable Model' }, hitboxIds: ['l16_s3_sust'], color: '#10b981' },
        ],
        evaluate: (_p, v, lang) => ({
          substituted:
            v === 'mangrove'
              ? lang === 'en'
                ? 'Shrimp-Mangrove forestry links local income to coastal forest protection'
                : 'Mô hình Tôm – Rừng giúp người dân có thu nhập ngay khi giữ rừng ngập mặn'
              : v === 'mining_soil'
              ? lang === 'en'
                ? 'Microbes + Pioneer plants detoxify Pb²⁺/Cd²⁺ before native forest return'
                : 'Xử lý sinh học (Bioremediation) khử kim loại nặng trước khi trồng lại rừng bản địa'
              : lang === 'en'
              ? 'National parks protect natural niches (In-situ) + Seed/Zoo banks rescue endangered species (Ex-situ)'
              : 'Vườn quốc gia giữ nguyên sinh cảnh (Nguyên vị) + Ngân hàng hạt/Vườn thú nhân nuôi cứu loài nguy cấp (Chuyển vị)',
          result: lang === 'en' ? 'Long-term ecological & economic stability' : 'Ổn định sinh thái gắn liền sinh kế bền vững',
          steps: lang === 'en'
            ? [
                'In-situ conservation (national parks) is always priority #1 because it preserves full food webs and evolution.',
                'Ex-situ rescue (seed banks, zoos) protects critically endangered species until restored habitats are ready.',
              ]
            : [
                'Bảo tồn Nguyên vị (lập Vườn quốc gia, khu bảo tồn) luôn được ưu tiên số 1 vì giữ trọn ổ sinh thái tự nhiên.',
                'Bảo tồn Chuyển vị (vườn thú, ngân hàng hạt giống) giúp cứu các loài quá ít cá thể trước khi thả lại tự nhiên, kết hợp sinh kế bền vững cho người dân.',
              ],
          bioLink:
            lang === 'en'
              ? 'Conservation succeeds permanently only when ecological restoration goes hand-in-hand with local livelihoods.'
              : 'Phục hồi sinh thái chỉ bền vững lâu dài khi kết hợp bảo tồn nguyên vị với sinh kế hài hòa cho cộng đồng.',
        }),
        getCallouts: (_p, v, _sp, lang) => [
          {
            x: 560,
            y: 328,
            label: lang === 'en' ? '② Sustainable Conservation Strategy' : '② Chiến lược Bảo tồn bền vững',
            value:
              v === 'mangrove'
                ? lang === 'en'
                  ? 'Shrimp-Mangrove + In-situ Priority'
                  : 'Nguyên vị + Mô hình Tôm – Rừng'
                : lang === 'en'
                ? 'In-situ #1 + Ex-situ Rescue'
                : 'Ưu tiên Nguyên vị + Cứu hộ Chuyển vị',
            color: '#10b981',
            anchorX: 430,
            anchorY: 250,
          },
        ],
      },
    ],
  },
};

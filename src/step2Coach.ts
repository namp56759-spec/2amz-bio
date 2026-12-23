export type Step2Lang = 'vi' | 'en';

export interface BiText {
  vi: string;
  en: string;
}

export interface Step2LessonFormulaHost {
  title: string;
  expr: string;
  note: string;
}

export type Step2LessonKind = 'quant' | 'mech' | 'desc';

export interface Step2HookInfo {
  bridgeLine: string;
  question: string;
}

export interface Step2LessonHost {
  id: string;
  shortTitle: string;
  simType: string;
  kind?: Step2LessonKind;
  formulas: Step2LessonFormulaHost[];
  workedExample: {
    problem: string;
    steps: string[];
  };
}

export interface Step2FormulaTip {
  whenToUse: BiText;
  decodeTip: BiText;
}

export interface Step2ExampleStepMeta {
  title: BiText;
  why: BiText;
}

export interface Step2Pedagogy {
  mentalMap: BiText;
  formulaTips: Step2FormulaTip[];
  given: BiText[];
  ask: BiText;
  strategy: BiText;
  stepMeta: Step2ExampleStepMeta[];
  quickCheck: {
    prompt: BiText;
    options: BiText[];
    answer: number;
    explain: BiText;
  };
}

function bt(item: BiText, lang: Step2Lang): string {
  return lang === 'en' ? item.en : item.vi;
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const STEP2_PEDAGOGY: Record<string, Step2Pedagogy> = {
  l1_1: {
    mentalMap: {
      vi: 'Thấy đề nhắc tới tổng N, chiều dài L, %A hoặc số lần tái bản k → quy hết về A và G trước rồi mới thế vào công thức.',
      en: 'Whenever a problem mentions total N, length L, %A, or replication cycles k, solve for A and G first, then plug into L, H, and 2^k.',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho tổng nu (N) hoặc chiều dài (L), cần tìm số nu từng loại.',
          en: 'Given total nucleotides (N) or length (L) and asked for base counts.',
        },
        decodeTip: {
          vi: 'Nhớ chia đôi N trước khi × 3,4 Å vì DNA có 2 mạch song song. %A + %G luôn bằng 50%.',
          en: 'Always divide N by 2 before multiplying by 3.4 Å because DNA is double-stranded. %A + %G always equals 50%.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi số liên kết Hydrogen (H) hoặc cho biết độ bền nhiệt của gene.',
          en: 'Asked for Hydrogen bonds (H) or comparing DNA thermal stability.',
        },
        decodeTip: {
          vi: 'Cặp A=T có 2 liên kết H, cặp G≡C có 3 liên kết H → Gene càng giàu G-C càng bền nhiệt.',
          en: 'A=T has 2 H-bonds; G≡C has 3 H-bonds → Higher G-C content means higher thermal stability.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề cho 1 phân tử DNA tự nhân đôi (tái bản) k lần liên tiếp.',
          en: 'A DNA molecule replicates k consecutive times.',
        },
        decodeTip: {
          vi: '2 mạch gốc ban đầu vẫn giữ nguyên nên luôn có đúng 2 phân tử chứa mạch cũ (nguyên tắc bán bảo toàn).',
          en: 'The 2 original template strands stay intact, so exactly 2 daughter molecules retain one old strand.',
        },
      },
    ],
    given: [
      { vi: 'Đoạn mô phỏng: N = 16 nu (8 cặp)', en: 'Sim DNA: N = 16 nt (8 pairs)' },
      { vi: 'Tỉ lệ: A = 25% (4 cặp A-T, 4 cặp G-C)', en: 'Ratio: A = 25% (4 A-T, 4 G-C)' },
      { vi: 'Tái bản: k = 3 lần', en: 'Replications: k = 3' },
    ],
    ask: {
      vi: 'Tính chiều dài L (Å), số liên kết H của đoạn DNA mô phỏng và số DNA con sau 3 lần nhân đôi.',
      en: 'Find length L (Å), H-bonds of the simulated DNA, and daughter DNA molecules after k = 3.',
    },
    strategy: {
      vi: 'Tìm số lượng A và G từ N = 16 và %A trước → rồi thay vào công thức L, H và 2^k.',
      en: 'Compute A and G counts from N = 16 and %A first → then plug into L, H, and 2^k.',
    },
    stepMeta: [
      {
        title: { vi: 'Đếm / quy đổi ra số nu A và G', en: 'Count / convert to A and G counts' },
        why: { vi: 'Có được A và G thì các công thức L và H đều thay số được ngay.', en: 'Once A and G are known, L and H follow directly.' },
      },
      {
        title: { vi: 'Tính chiều dài L của đoạn DNA mô phỏng', en: 'Calculate length L of the simulated DNA' },
        why: { vi: '1 cặp nu dài 3,4 Å nên lấy tổng cặp (N / 2 = 8) nhân 3,4 Å.', en: 'Each base pair spans 3.4 Å, so multiply pairs (N / 2 = 8) by 3.4 Å.' },
      },
      {
        title: { vi: 'Tính tổng số liên kết Hydrogen (chốt câu hỏi treo)', en: 'Calculate total Hydrogen bonds (answering the hook)' },
        why: { vi: 'Cộng 2 liên kết cho mỗi cặp A-T và 3 liên kết cho mỗi cặp G-C: 2×4 + 3×4 = 20.', en: 'Sum 2 per A-T pair and 3 per G-C pair: 2×4 + 3×4 = 20.' },
      },
      {
        title: { vi: 'Tính số DNA con sau k = 3 lần nhân đôi', en: 'Count daughter DNA molecules after k = 3' },
        why: { vi: 'Mỗi lần tái bản số phân tử nhân đôi (2¹ → 2² → 2³ = 8).', en: 'Each cycle doubles the count (2¹ → 2² → 2³ = 8).' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Một gene có N = 2000 nu, trong đó A = 400. Số nu loại G và số liên kết H là bao nhiêu?',
        en: 'Quick Check: A gene has N = 2000 bases with A = 400. What are G and H-bonds?',
      },
      options: [
        { vi: 'G = 600; H = 2600', en: 'G = 600; H = 2600' },
        { vi: 'G = 1600; H = 5600', en: 'G = 1600; H = 5600' },
        { vi: 'G = 600; H = 2400', en: 'G = 600; H = 2400' },
      ],
      answer: 0,
      explain: {
        vi: 'Chuẩn! A + G = N/2 = 1000 → G = 1000 - 400 = 600. Suy ra H = 2(400) + 3(600) = 2600.',
        en: 'Spot on! A + G = N/2 = 1000 → G = 600. Thus H = 2(400) + 3(600) = 2600.',
      },
    },
  },

  l1_2: {
    mentalMap: {
      vi: 'Luôn nhớ quy tắc "ngược chiều & thay T bằng U": mạch khuôn 3\'→5\' tạo mRNA 5\'→3\', rồi chia cụm 3 chữ để đọc codon.',
      en: 'Follow "antiparallel + swap T for U": 3\'→5\' template builds 5\'→3\' mRNA, then group into triplets (codons) from 5\'AUG3\'.',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho chiều dài hoặc số nu của gene, hỏi số ribonucleotide (rN) của mRNA.',
          en: 'Given gene length or N, asked for mRNA ribonucleotide count (rN).',
        },
        decodeTip: {
          vi: 'mRNA chỉ là 1 mạch đơn sao chép từ 1 mạch khuôn của DNA nên rN = N / 2.',
          en: 'mRNA is single-stranded, copied from only one DNA template strand, so rN = N / 2.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi số amino acid môi trường cần cung cấp hoặc số amino acid trong chuỗi hoàn chỉnh.',
          en: 'Asked for amino acids supplied or present in the mature polypeptide.',
        },
        decodeTip: {
          vi: 'Phân biệt kỹ: "Môi trường cung cấp" = (rN/3) - 1 (chỉ trừ mã kết thúc). "Chuỗi hoàn chỉnh" = (rN/3) - 2 (trừ thêm aa mở đầu bị cắt).',
          en: '"Supplied by cell" = (rN/3) - 1 (exclude stop codon). "Mature polypeptide" = (rN/3) - 2 (also exclude cleaved start Met).',
        },
      },
      {
        whenToUse: {
          vi: 'Đề cho chuỗi trình tự nucleotide yêu cầu dịch mã ra chuỗi amino acid.',
          en: 'Given a base sequence and asked to translate into amino acids.',
        },
        decodeTip: {
          vi: 'Gặp 5\'UAA3\', 5\'UAG3\' hoặc 5\'UGA3\' là dừng ngay lập tức — chúng không mang amino acid nào.',
          en: 'Stop immediately at 5\'UAA3\', 5\'UAG3\', or 5\'UGA3\' — stop codons add zero amino acids.',
        },
      },
    ],
    given: [
      { vi: 'Mạch khuôn: 3\' TAC-CGA-ATG-ATT 5\'', en: 'Template: 3\' TAC-CGA-ATG-ATT 5\'' },
      { vi: 'Bắt cặp: A→U, T→A, G→C, C→G', en: 'Pairing: A→U, T→A, G→C, C→G' },
    ],
    ask: {
      vi: 'Viết trình tự mRNA 5\'→3\' và đếm số amino acid của chuỗi polypeptide hoàn chỉnh.',
      en: 'Write the 5\'→3\' mRNA sequence and count amino acids in the mature polypeptide.',
    },
    strategy: {
      vi: 'Chuyển từng chữ DNA khuôn sang chữ mRNA → gạch chia 3 chữ/cụm → dừng ở mã kết thúc → trừ 1 mở đầu.',
      en: 'Transcribe base-by-base → group in triplets → stop at stop codon → subtract 1 cleaved start Met.',
    },
    stepMeta: [
      {
        title: { vi: 'Phiên mã mạch khuôn 3\'→5\' thành mRNA 5\'→3\'', en: 'Transcribe 3\'→5\' DNA to 5\'→3\' mRNA' },
        why: { vi: 'Đổi chiều 3\'→5\' thành 5\'→3\' và thay T bằng U theo nguyên tắc bổ sung.', en: 'Flip polarity to 5\'→3\' and use U instead of T opposite DNA A.' },
      },
      {
        title: { vi: 'Khoanh vùng bộ ba mở đầu và bộ ba kết thúc', en: 'Spot the Start and Stop codons' },
        why: { vi: '3 bộ ba đầu mang amino acid, bộ ba thứ 4 (UAA) báo hiệu kết thúc dịch mã.', en: 'The first 3 triplets encode amino acids; the 4th (UAA) terminates translation.' },
      },
      {
        title: { vi: 'Phân biệt số aa cung cấp và aa chuỗi hoàn chỉnh', en: 'Distinguish supplied aa vs mature aa' },
        why: { vi: 'tRNA mang tới 3 aa (Met-Ala-Tyr), nhưng Met mở đầu thường bị cắt bỏ sau dịch mã → còn 2.', en: 'tRNAs bring 3 aa (Met-Ala-Tyr), then Met is cleaved off → 2 aa remain.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Một mRNA vùng mã hóa có 1500 ribonucleotide. Số amino acid trong chuỗi polypeptide HOÀN CHỈNH (đã cắt Met mở đầu) là:',
        en: 'Quick Check: A coding mRNA has 1500 nucleotides. How many amino acids remain in the MATURE polypeptide?',
      },
      options: [
        { vi: '500 amino acid', en: '500 amino acids' },
        { vi: '499 amino acid', en: '499 amino acids' },
        { vi: '498 amino acid', en: '498 amino acids' },
      ],
      answer: 2,
      explain: {
        vi: 'Chính xác! Tổng bộ ba = 1500 / 3 = 500. Trừ 1 mã kết thúc và 1 Met mở đầu bị cắt → 500 - 2 = 498.',
        en: 'Correct! Total codons = 1500 / 3 = 500. Subtract 1 stop codon and 1 cleaved Met → 498.',
      },
    },
  },

  l1_3: {
    mentalMap: {
      vi: 'Mọi câu hỏi về Operon Lac chỉ xoay quanh 1 công tắc duy nhất: "Protein ức chế có bám được vào vùng O hay không?"',
      en: 'Every Operon Lac question boils down to one switch: "Can the repressor protein bind to Operator O?"',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề hỏi thành phần nào thuộc hay KHÔNG thuộc Operon Lac.',
          en: 'Asked which components belong inside vs outside the Lac Operon.',
        },
        decodeTip: {
          vi: 'Bẫy kinh điển: Gene điều hòa R nằm NGOÀI Operon Lac (Operon chỉ gồm P, O và Z, Y, A).',
          en: 'Classic trap: Regulatory gene R sits OUTSIDE the Lac Operon (which only contains P, O, and Z, Y, A).',
        },
      },
      {
        whenToUse: {
          vi: 'Môi trường không có lactose (hoặc chỉ có glucose).',
          en: 'Environment lacks lactose (or contains only glucose).',
        },
        decodeTip: {
          vi: 'Protein ức chế bám chặt vào O như thanh chắn đường → RNA polymerase bị kẹt, Z, Y, A TẮT.',
          en: 'Active repressor blocks O like a roadblock → RNA polymerase stalls, Z, Y, A stay OFF.',
        },
      },
      {
        whenToUse: {
          vi: 'Môi trường có đường lactose (chất cảm ứng).',
          en: 'Lactose (inducer) is present in the medium.',
        },
        decodeTip: {
          vi: 'Lactose làm protein ức chế đổi hình dạng → tuột khỏi O → đường thông, Z, Y, A BẬT.',
          en: 'Lactose changes repressor shape → it detaches from O → road clears, Z, Y, A turn ON.',
        },
      },
    ],
    given: [
      { vi: 'Đột biến: Mất vùng vận hành O', en: 'Mutation: Operator O deleted' },
      { vi: 'Môi trường: KHÔNG có lactose', en: 'Medium: NO lactose' },
    ],
    ask: {
      vi: 'Nhóm gene cấu trúc Z, Y, A có phiên mã hay không?',
      en: 'Will structural genes Z, Y, A be transcribed?',
    },
    strategy: {
      vi: 'Kiểm tra 2 điều kiện cần để phiên mã: (1) Còn vùng P không? (2) Vùng O có bị chặn không?',
      en: 'Check 2 requirements: (1) Is Promoter P intact? (2) Is Operator O blocked by repressor?',
    },
    stepMeta: [
      {
        title: { vi: 'Xác định chức năng của vùng O', en: 'Recall the role of Operator O' },
        why: { vi: 'O là "ổ khóa" duy nhất nơi protein ức chế gắn vào để khóa phiên mã.', en: 'O is the dock where the repressor protein binds to block transcription.' },
      },
      {
        title: { vi: 'Đánh giá tác động khi mất vùng O', en: 'Evaluate loss of Operator O' },
        why: { vi: 'Gene R vẫn tạo protein ức chế bình thường, nhưng mất chỗ bám nên nó trôi lơ lửng vô tác dụng.', en: 'Gene R still makes repressor, but without O it cannot attach anywhere.' },
      },
      {
        title: { vi: 'Kết luận trạng thái hoạt động của Z, Y, A', en: 'Conclude Z, Y, A transcription state' },
        why: { vi: 'Vùng P vẫn nguyên vẹn cho RNA polymerase bám vào → phiên mã diễn ra liên tục dù thiếu lactose.', en: 'Promoter P is intact for RNA polymerase → continuous transcription even without lactose.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Nếu một chủng E. coli bị hỏng hoàn toàn vùng khởi động P (Promoter), Operon Lac sẽ ra sao khi CÓ lactose?',
        en: 'Quick Check: If Promoter P is completely damaged, what happens to the Lac Operon when lactose IS present?',
      },
      options: [
        { vi: 'Luôn phiên mã liên tục dù có hay không có lactose', en: 'Transcribed continuously regardless of lactose' },
        { vi: 'Không thể phiên mã dù có rất nhiều lactose', en: 'Cannot transcribe even with abundant lactose' },
        { vi: 'Chỉ tạo ra enzyme Z, còn Y và A ngừng hoạt động', en: 'Only Z is transcribed; Y and A stop' },
      ],
      answer: 1,
      explain: {
        vi: 'Chuẩn! Vùng P là bến đỗ của RNA polymerase — mất P thì enzyme không thể khởi đầu phiên mã được.',
        en: 'Right! Promoter P is the RNA polymerase binding site — without P, transcription never starts.',
      },
    },
  },

  l1_4: {
    mentalMap: {
      vi: 'Thay thế cặp nu giữ nguyên chiều dài L và tối đa đổi 1 aa; còn Thêm/Mất 1 cặp nu làm dịch toàn bộ khung đọc phía sau.',
      en: 'Base substitution keeps length L constant and alters at most 1 amino acid; insertion/deletion shifts the entire reading frame.',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề nói đột biến THAY THẾ 1 cặp nu (ví dụ A-T thành G-C hoặc ngược lại).',
          en: 'Problem states a 1 base-pair SUBSTITUTION (e.g., A-T to G-C or vice versa).',
        },
        decodeTip: {
          vi: 'A-T có 2 H, G-C có 3 H. Vậy đổi A-T → G-C làm H tăng 1 (+1); đổi G-C → A-T làm H giảm 1 (-1). Chiều dài L luôn = nhau.',
          en: 'A-T has 2 H-bonds, G-C has 3. A-T → G-C gives +1 H-bond; G-C → A-T gives -1 H-bond. Length L never changes.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề nói THÊM hoặc MẤT 1 cặp nucleotide trong vùng mã hóa.',
          en: 'Problem states 1 base-pair INSERTION or DELETION inside the coding region.',
        },
        decodeTip: {
          vi: 'Vì mã di truyền đọc từng bộ 3 liên tiếp, thêm/bớt 1 chữ làm lệch toàn bộ bộ 3 từ điểm đột biến về cuối (đột biến dịch khung).',
          en: 'Since codons are read in non-overlapping triplets, adding/removing 1 base shifts every downstream codon (frameshift).',
        },
      },
    ],
    given: [
      { vi: 'Dạng đột biến: Thay thế 1 cặp G-C → A-T', en: 'Type: Substitution 1 G-C → A-T' },
      { vi: 'Codon đổi: GAG (Glu) → GUG (Val)', en: 'Codon change: GAG (Glu) → GUG (Val)' },
    ],
    ask: {
      vi: 'Nhận xét sự thay đổi chiều dài gene, liên kết H và chuỗi polypeptide.',
      en: 'Determine changes in gene length, H-bonds, and polypeptide.',
    },
    strategy: {
      vi: 'So sánh 3 thông số theo thứ tự: (1) Tổng nu N & chiều dài L → (2) Liên kết H → (3) Số amino acid bị đổi.',
      en: 'Check 3 metrics in order: (1) Total N & length L → (2) H-bonds → (3) Affected amino acids.',
    },
    stepMeta: [
      {
        title: { vi: 'Kiểm tra tổng số nu N và chiều dài L', en: 'Check base count N and length L' },
        why: { vi: 'Thay 1 cặp này bằng 1 cặp khác thì tổng số cặp vẫn giữ nguyên → L không đổi.', en: 'Swapping 1 pair for 1 pair leaves total base pairs unchanged → L is unchanged.' },
      },
      {
        title: { vi: 'Tính độ chênh lệch liên kết Hydrogen (ΔH)', en: 'Compute change in H-bonds (ΔH)' },
        why: { vi: 'Cặp G-C (3 H) mất đi, thay bằng A-T (2 H) → mất 3 - 2 = 1 liên kết H.', en: 'Removing G-C (3 H) and adding A-T (2 H) reduces H-bonds by 3 - 2 = 1.' },
      },
      {
        title: { vi: 'Đánh giá tác động lên protein Hemoglobin', en: 'Evaluate polypeptide impact' },
        why: { vi: 'Chỉ 1 bộ ba đổi nên chỉ sai đúng 1 amino acid, nhưng nằm ở vị trí then chốt nên biến dạng hồng cầu.', en: 'Only 1 codon changes so only 1 amino acid changes, yet at a critical site it distorts hemoglobin.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Hóa chất 5-BU làm thay thế 1 cặp A-T bằng 1 cặp G-C. Chiều dài L và số liên kết H của gene thay đổi thế nào?',
        en: 'Quick Check: Chemical 5-BU replaces one A-T pair with one G-C pair. How do length L and H-bonds change?',
      },
      options: [
        { vi: 'L không đổi; H tăng thêm 1', en: 'L unchanged; H increases by 1' },
        { vi: 'L tăng 3,4 Å; H tăng thêm 1', en: 'L increases 3.4 Å; H increases by 1' },
        { vi: 'L không đổi; H giảm đi 1', en: 'L unchanged; H decreases by 1' },
      ],
      answer: 0,
      explain: {
        vi: 'Chuẩn xác! Thay thế không làm đổi số cặp nu nên L giữ nguyên; còn A-T (2 H) → G-C (3 H) nên H tăng 1.',
        en: 'Exact! Substitution keeps pair count fixed (L unchanged), and A-T (2 H) → G-C (3 H) adds 1 H-bond.',
      },
    },
  },

  l1_5: {
    mentalMap: {
      vi: 'Phân biệt nhanh 2 nhóm: Đổi hình dáng/trình tự trên 1 chiếc là Cấu trúc (mất/lặp/đảo/chuyển); đổi số chiếc là Số lượng (lệch bội 2n±1 vs đa bội 3n,4n).',
      en: 'Separate Structural (delete, duplicate, invert, translocate segments) vs Numerical (aneuploidy 2n±1 affects 1 pair; polyploidy 3n,4n multiplies the entire set).',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề mô tả mất/tăng hàm lượng DNA hoặc đổi thứ tự gene trên 1 cặp NST.',
          en: 'Problem describes segment loss/gain or gene order flip on a chromosome.',
        },
        decodeTip: {
          vi: 'Chỉ ĐẢO ĐOẠN giữ nguyên số lượng gene (chỉ đổi trật tự); Lặp đoạn làm tăng cường độ tính trạng (như amylase đại mạch).',
          en: 'Only INVERSION preserves total gene count (changes order only); Duplication amplifies traits (e.g., barley amylase).',
        },
      },
      {
        whenToUse: {
          vi: 'Đề cho bộ NST dạng 47, 45 hoặc gấp bội cả bộ như 3n, 4n.',
          en: 'Given chromosome counts like 47 (2n+1), 45 (2n-1), or whole-set multiples 3n, 4n.',
        },
        decodeTip: {
          vi: 'Thêm/bớt 1–2 chiếc ở 1 cặp là Lệch bội (2n±1). Nhân cả bộ n lên là Đa bội (3n bất thụ tạo quả không hạt).',
          en: '±1 chromosome in a single pair = Aneuploidy (2n±1). Whole-set multiple = Polyploidy (odd 3n = seedless sterile).',
        },
      },
    ],
    given: [
      { vi: 'Loài 1: Người 2n = 46, Down có 3 chiếc số 21 (47)', en: 'Case 1: Human 2n = 46, Down has 3× chr 21 (47)' },
      { vi: 'Loài 2: Dưa hấu 2n = 22, giống không hạt có 33 NST', en: 'Case 2: Watermelon 2n = 22, seedless has 33' },
    ],
    ask: {
      vi: 'Gọi đúng tên đột biến của 2 trường hợp và giải thích vì sao dưa hấu không có hạt.',
      en: 'Classify both mutations and explain why 3n watermelon is seedless.',
    },
    strategy: {
      vi: 'So sánh số NST đột biến với 2n: chỉ lệch ±1 chiếc → Lệch bội; chia hết cho n (11 × 3 = 33) → Đa bội.',
      en: 'Compare count to 2n: off by ±1 → Aneuploidy; exact multiple of n (11 × 3 = 33) → Polyploidy.',
    },
    stepMeta: [
      {
        title: { vi: 'Phân tích bộ NST người mắc hội chứng Down (47 = 2n + 1)', en: 'Analyze Down syndrome count (47 = 2n + 1)' },
        why: { vi: 'Chỉ dư 1 chiếc ở riêng cặp số 21 chứ không nhân cả bộ → Lệch bội (thể ba).', en: 'Only pair #21 gained one extra copy → Aneuploidy (trisomy).' },
      },
      {
        title: { vi: 'Phân tích bộ NST dưa hấu không hạt (33 = 3 × 11 = 3n)', en: 'Analyze seedless watermelon (33 = 3 × 11 = 3n)' },
        why: { vi: '2n = 22 nên n = 11; 33 chia hết cho 11 đúng 3 lần → Tự đa bội lẻ (tam bội 3n).', en: '2n = 22 gives n = 11; 33 = 3n → Odd autopolyploidy (triploid).' },
      },
      {
        title: { vi: 'Giải thích cơ chế không hạt ở cây 3n', en: 'Explain seedlessness in 3n plants' },
        why: { vi: 'Mỗi loại NST có 3 chiếc (số lẻ) nên khi giảm phân không chia đôi đều được → không tạo giao tử bình thường.', en: 'Three homologs cannot pair and divide evenly during meiosis → sterile gametes → seedless fruit.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Một loài thực vật có 2n = 20. Quan sát thấy tế bào sinh dưỡng có 40 NST. Đây là dạng đột biến nào?',
        en: 'Quick Check: A plant has 2n = 20. Its somatic cells show 40 chromosomes. What mutation is this?',
      },
      options: [
        { vi: 'Thể ba nhiễm (lệch bội 2n + 1)', en: 'Trisomy (aneuploidy 2n + 1)' },
        { vi: 'Thể tứ bội (tự đa bội chẵn 4n)', en: 'Tetraploidy (even autopolyploidy 4n)' },
        { vi: 'Đột biến lặp đoạn NST', en: 'Chromosome duplication' },
      ],
      answer: 1,
      explain: {
        vi: 'Chính xác! n = 10, suy ra 40 = 4 × 10 = 4n → Thể tứ bội (cơ quan sinh dưỡng thường to khỏe và hữu thụ).',
        en: 'Right! n = 10, so 40 = 4 × 10 = 4n → Tetraploid (typically vigorous and fertile).',
      },
    },
  },

  l2_1: {
    mentalMap: {
      vi: 'Khi có từ 2 cặp gene phân li độc lập trở lên, ĐỪNG viết bảng 16 ô vất vả — hãy tách riêng từng cặp rồi NHÂN kết quả lại!',
      en: 'For 2+ independently assorting traits, NEVER draw a giant 16-box Punnett square — solve each gene pair separately and MULTIPLY!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Xét riêng 1 cặp tính trạng (Aa × Aa, Aa × aa).',
          en: 'Single-trait inheritance (Aa × Aa, Aa × aa).',
        },
        decodeTip: {
          vi: 'Nhớ nhanh 2 phép lai vàng: Aa × Aa cho 3/4 Trội : 1/4 Lặn; còn Aa × aa cho 1/2 Trội : 1/2 Lặn.',
          en: 'Memorize 2 golden ratios: Aa × Aa → 3/4 Dom : 1/4 Rec; Aa × aa → 1/2 Dom : 1/2 Rec.',
        },
      },
      {
        whenToUse: {
          vi: 'Phép lai có 2 hoặc 3 cặp gene nằm trên các NST khác nhau.',
          en: 'Cross involves 2 or 3 gene pairs on separate chromosomes.',
        },
        decodeTip: {
          vi: 'Tách thành (Cặp A) × (Cặp B). Ví dụ: (3:1) × (3:1) = 9:3:3:1; còn (3:1) × (1:1) = 3:3:1:1.',
          en: 'Split into (Pair A) × (Pair B). E.g. (3:1)×(3:1) = 9:3:3:1; (3:1)×(1:1) = 3:3:1:1.',
        },
      },
      {
        whenToUse: {
          vi: 'Cần kiểm tra xem một cây/con mang kiểu hình trội có thuần chủng (AA) hay dị hợp (Aa).',
          en: 'Need to test whether a dominant-phenotype individual is AA or Aa.',
        },
        decodeTip: {
          vi: 'Lai với cá thể lặn (aa): nếu con ra 100% trội thì bố/mẹ là AA; chỉ cần xuất hiện 1 con lặn là chắc chắn Aa.',
          en: 'Cross with recessive (aa): 100% dominant offspring = AA; any recessive offspring = Aa.',
        },
      },
    ],
    given: [
      { vi: 'A (Vàng) > a (Xanh); B (Trơn) > b (Nhăn)', en: 'A (Yellow) > a (Green); B (Round) > b (Wrinkled)' },
      { vi: 'Phép lai: P: AaBb × aabb', en: 'Cross: P: AaBb × aabb' },
    ],
    ask: {
      vi: 'Xác định tỉ lệ phân li kiểu hình ở đời con F1.',
      en: 'Determine the F1 phenotypic ratio.',
    },
    strategy: {
      vi: 'Tách phép lai thành 2 phép lai đơn (Aa × aa) và (Bb × bb), tìm tỉ lệ từng cặp rồi nhân chéo với nhau.',
      en: 'Split into (Aa × aa) and (Bb × bb), compute each ratio, then multiply probabilities.',
    },
    stepMeta: [
      {
        title: { vi: 'Tách riêng từng cặp gene để tính tỉ lệ', en: 'Solve each gene pair independently' },
        why: { vi: 'Mỗi cặp đều là lai phân tích (dị hợp × đồng hợp lặn) nên cho tỉ lệ 1:1.', en: 'Both pairs are testcrosses (heterozygote × recessive), each giving 1:1.' },
      },
      {
        title: { vi: 'Nhân xác suất hai cặp tính trạng', en: 'Multiply the two trait ratios' },
        why: { vi: 'Vì hai cặp NST phân li độc lập nên các tính trạng tổ hợp tự do theo quy tắc nhân.', en: 'Independent assortment means trait probabilities multiply directly.' },
      },
      {
        title: { vi: 'Đọc kết quả đầy đủ các kiểu hình', en: 'Read out final phenotype ratio' },
        why: { vi: 'Nhân phân phối ra đúng 4 tổ hợp bằng nhau (1:1:1:1).', en: 'Distributing (1:1)×(1:1) yields four equal classes (1:1:1:1).' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Cho phép lai P: AaBb × Aabb (trội hoàn toàn, phân li độc lập). Tỉ lệ kiểu hình mang cả 2 tính trạng trội (A_B_) là bao nhiêu?',
        en: 'Quick Check: In cross AaBb × Aabb (independent assortment), what fraction shows BOTH dominant traits (A_B_)?',
      },
      options: [
        { vi: '9/16', en: '9/16' },
        { vi: '3/8 (3/4 × 1/2)', en: '3/8 (3/4 × 1/2)' },
        { vi: '1/4 (1/2 × 1/2)', en: '1/4 (1/2 × 1/2)' },
      ],
      answer: 1,
      explain: {
        vi: 'Tuyệt vời! Aa × Aa → 3/4 A_; Bb × bb → 1/2 B_. Nhân lại ta được 3/4 × 1/2 = 3/8.',
        en: 'Great! Aa × Aa → 3/4 A_; Bb × bb → 1/2 B_. Multiplying gives 3/4 × 1/2 = 3/8.',
      },
    },
  },

  l2_2: {
    mentalMap: {
      vi: 'Thấy 1 tính trạng nhưng F2 có tổng tỉ lệ = 16 (như 9:7, 9:6:1, 12:3:1, 13:3) → chắc chắn do 2 cặp gene tương tác, và F1 là AaBb!',
      en: 'Single trait whose F2 ratios add up to 16 (9:7, 9:6:1, 12:3:1, 13:3) → 2 interacting gene pairs and F1 is AaBb!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'F2 phân li 9:7 hoặc 9:6:1.',
          en: 'F2 ratio is 9:7 or 9:6:1.',
        },
        decodeTip: {
          vi: 'Đều xuất phát từ 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb — chỉ là các nhóm sau gộp chung kiểu hình (3+3+1=7 hoặc 3+3=6).',
          en: 'Both come from 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb — later classes merge (3+3+1=7 or 3+3=6).',
        },
      },
      {
        whenToUse: {
          vi: 'F2 phân li 12:3:1 hoặc 13:3.',
          en: 'F2 ratio is 12:3:1 or 13:3.',
        },
        decodeTip: {
          vi: '9+3 = 12 (có allele át chế trội A_ át tất cả); còn 9+3+1 = 13 (chỉ nhóm 3/16 có kiểu hình khác biệt).',
          en: '9+3 = 12 (dominant epistasis); 9+3+1 = 13 (only one 3/16 class escapes suppression).',
        },
      },
      {
        whenToUse: {
          vi: 'Mẹo nhận diện nhanh số cặp gene ngay dòng đầu tiên của đề.',
          en: 'Fast rule to count gene pairs right at the start.',
        },
        decodeTip: {
          vi: 'Tổng tỉ lệ = 16 = 4 × 4 (mỗi bên cho 4 giao tử) → F1 dị hợp 2 cặp AaBb.',
          en: 'Sum = 16 = 4 × 4 gametes → both F1 parents are dihybrid AaBb.',
        },
      },
    ],
    given: [
      { vi: 'P thuần chủng: Trắng (AAbb) × Trắng (aaBB)', en: 'True-breeding P: White (AAbb) × White (aaBB)' },
      { vi: 'F1: 100% Đỏ (AaBb) → F2: 9 Đỏ : 7 Trắng', en: 'F1: 100% Red (AaBb) → F2: 9 Red : 7 White' },
    ],
    ask: {
      vi: 'Giải thích cơ chế di truyền tạo ra tỉ lệ 9:7 ở F2.',
      en: 'Explain the genetic mechanism behind the 9:7 F2 ratio.',
    },
    strategy: {
      vi: 'Cộng tổng số tổ hợp ở F2 (9+7=16) để chứng minh 2 cặp gene → đối chiếu với 9:3:3:1 để tìm nhóm gộp.',
      en: 'Sum F2 parts (9+7=16) to prove 2 gene pairs → map onto 9:3:3:1 to see which classes merged.',
    },
    stepMeta: [
      {
        title: { vi: 'Đếm tổng tổ hợp F2 = 9 + 7 = 16', en: 'Sum F2 combinations = 9 + 7 = 16' },
        why: { vi: '16 tổ hợp chứng tỏ F1 cho 4 loại giao tử → dị hợp 2 cặp gene phân li độc lập.', en: '16 outcomes means F1 makes 4 gametes each → dihybrid AaBb.' },
      },
      {
        title: { vi: 'Gom nhóm từ tỉ lệ chuẩn 9 : 3 : 3 : 1', en: 'Collapse standard 9 : 3 : 3 : 1 groups' },
        why: { vi: 'Chỉ có 9 A_B_ (đủ cả A và B) ra hoa đỏ; 3 A_bb + 3 aaB_ + 1 aabb = 7 đều ra hoa trắng.', en: 'Only 9 A_B_ makes pigment; 3 A_bb + 3 aaB_ + 1 aabb = 7 stay white.' },
      },
      {
        title: { vi: 'Vẽ chuỗi chuyển hóa sinh hóa (Enzyme A → Enzyme B)', en: 'Trace the biochemical enzyme pathway' },
        why: { vi: 'Hai enzyme làm 2 chặng nối tiếp nhau — đứt một trong hai chặng thì sắc tố đỏ không tạo được.', en: 'Two enzymes act in sequence — lacking either enzyme halts red pigment synthesis.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Với quy ước 9:7 trên (A_B_ đỏ, còn lại trắng), nếu cho lai F1 (AaBb) × cây hoa trắng đồng hợp lặn (aabb), tỉ lệ đời con sẽ là:',
        en: 'Quick Check: Using the 9:7 rule (only A_B_ is red), crossing AaBb × aabb yields what offspring ratio?',
      },
      options: [
        { vi: '3 Đỏ : 1 Trắng', en: '3 Red : 1 White' },
        { vi: '1 Đỏ : 3 Trắng', en: '1 Red : 3 White' },
        { vi: '1 Đỏ : 1 Trắng', en: '1 Red : 1 White' },
      ],
      answer: 1,
      explain: {
        vi: 'Chính xác! Con có 4 kiểu gene đều 1/4: AaBb (Đỏ), Aabb (Trắng), aaBb (Trắng), aabb (Trắng) → 1 Đỏ : 3 Trắng.',
        en: 'Spot on! Only AaBb (1/4) is red while Aabb, aaBb, aabb (3/4) are white → 1 Red : 3 White.',
      },
    },
  },

  l2_3: {
    mentalMap: {
      vi: 'Nhóm lớn (>25%) là Giao tử Liên kết = (1 - f)/2; nhóm nhỏ (<25%) là Giao tử Hoán vị = f/2. Còn f tối đa luôn ≤ 50%!',
      en: 'Parental gametes = (1 - f)/2 (>25% each); Recombinant gametes = f/2 (<25% each). Frequency f never exceeds 50%!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho kiểu gene (AB/ab hoặc Ab/aB) và tần số hoán vị f, hỏi tỉ lệ giao tử.',
          en: 'Given linked genotype (AB/ab or Ab/aB) and recombination frequency f.',
        },
        decodeTip: {
          vi: 'Chú ý viết kiểu gene xem là dị hợp đều (AB/ab → liên kết là AB, ab) hay dị hợp chéo (Ab/aB → liên kết là Ab, aB).',
          en: 'Check cis (AB/ab → parental AB, ab) vs trans (Ab/aB → parental Ab, aB) before applying f/2.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề cho số lượng cá thể đời con của phép lai phân tích (với cơ thể đồng hợp lặn ab/ab).',
          en: 'Given offspring counts from a testcross (with ab/ab).',
        },
        decodeTip: {
          vi: 'Cộng 2 nhóm có số lượng NHỎ nhất (chính là nhóm hoán vị), chia tổng toàn bộ con rồi × 100% là ra f ngay!',
          en: 'Add the 2 SMALLEST phenotype groups (recombinants), divide by total offspring × 100% = f!',
        },
      },
    ],
    given: [
      { vi: 'Lai phân tích: ♀ BV/bv × ♂ bv/bv', en: 'Testcross: ♀ BV/bv × ♂ bv/bv' },
      { vi: '415 xám dài, 415 đen cụt (nhóm lớn)', en: '415 grey-long, 415 black-vestigial (large)' },
      { vi: '85 xám cụt, 85 đen dài (nhóm nhỏ)', en: '85 grey-vestigial, 85 black-long (small)' },
    ],
    ask: {
      vi: 'Tính tần số hoán vị gene f (%) và khoảng cách giữa 2 gene B, V.',
      en: 'Calculate recombination frequency f (%) and map distance between B and V.',
    },
    strategy: {
      vi: 'Tổng tất cả con → nhặt 2 nhóm nhỏ (do hoán vị tạo ra) → lấy tổng 2 nhóm nhỏ chia tổng toàn bộ.',
      en: 'Sum all offspring → pick the 2 smallest groups (recombinants) → divide recombinant sum by total.',
    },
    stepMeta: [
      {
        title: { vi: 'Tính tổng số cá thể đời con', en: 'Sum total testcross offspring' },
        why: { vi: 'Cần có mẫu số (1000 con) để chia ra tỉ lệ phần trăm.', en: 'We need the total sample size (1000) as the denominator.' },
      },
      {
        title: { vi: 'Nhận diện 2 nhóm kiểu hình hoán vị', en: 'Identify the 2 recombinant groups' },
        why: { vi: 'Vì f ≤ 50% nên nhóm hoán vị luôn ít hơn nhóm liên kết (85 + 85 = 170).', en: 'Because f ≤ 50%, recombinants are always the smaller pair (85 + 85 = 170).' },
      },
      {
        title: { vi: 'Tính f và quy đổi ra bản đồ cM', en: 'Compute f and convert to map units (cM)' },
        why: { vi: '1% hoán vị tương ứng đúng 1 đơn vị bản đồ cM (centimorgan).', en: '1% recombination equals 1 map unit (cM).' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Cơ thể có kiểu gene dị hợp chéo Ab/aB giảm phân tạo giao tử với tần số hoán vị f = 24%. Tỉ lệ giao tử hoán vị AB là bao nhiêu?',
        en: 'Quick Check: A trans heterozygote Ab/aB undergoes meiosis with f = 24%. What is the proportion of recombinant gamete AB?',
      },
      options: [
        { vi: '24%', en: '24%' },
        { vi: '38%', en: '38%' },
        { vi: '12%', en: '12%' },
      ],
      answer: 2,
      explain: {
        vi: 'Chính xác! Với Ab/aB, AB và ab là 2 giao tử hoán vị → mỗi loại chiếm f/2 = 24%/2 = 12%.',
        en: 'Correct! For Ab/aB, AB and ab are recombinant gametes → each is f/2 = 24%/2 = 12%.',
      },
    },
  },

  l2_4: {
    mentalMap: {
      vi: 'Nam giới (XY) chỉ có 1 chữ X nên mang 1 allele lặn (XᵃY) là mắc bệnh ngay; Nữ (XX) có 2 chiếc nên cần cả đôi XᵃXᵃ mới bệnh!',
      en: 'Males (XY) have only one X, so a single Xᵃ expresses the trait; females (XX) need two copies (XᵃXᵃ)!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Gene nằm trên vùng không tương đồng của NST X (mù màu, máu khó đông).',
          en: 'X-linked recessive trait (color blindness, hemophilia).',
        },
        decodeTip: {
          vi: 'Con trai luôn nhận Y từ bố và X từ mẹ → Bố KHÔNG bao giờ truyền bệnh trên X cho con trai (chỉ truyền cho con gái → di truyền chéo).',
          en: 'Sons get Y from dad and X from mom → Fathers NEVER pass X-linked traits to sons (crisscross via daughters).',
        },
      },
      {
        whenToUse: {
          vi: 'Gene nằm trên vùng không tương đồng của NST Y (tật dính ngón/túm lông tai).',
          en: 'Y-linked gene.',
        },
        decodeTip: {
          vi: '100% con trai giống bố, con gái không bao giờ biểu hiện (di truyền thẳng).',
          en: '100% of sons inherit the trait from father; daughters never inherit Y (holandric inheritance).',
        },
      },
    ],
    given: [
      { vi: 'Mù màu: Xᵃ lặn trên X; Xᴬ bình thường', en: 'Color blindness: recessive Xᵃ on X' },
      { vi: 'Vợ bình thường, bố vợ bị mù màu (XᵃY)', en: 'Wife normal, her father color-blind (XᵃY)' },
      { vi: 'Chồng nhìn màu bình thường (XᴬY)', en: 'Husband normal vision (XᴬY)' },
    ],
    ask: {
      vi: 'Tính xác suất đứa con trai của họ bị mù màu.',
      en: 'Find the probability that their son is color-blind.',
    },
    strategy: {
      vi: 'Suy kiểu gene của vợ từ bố vợ trước → viết sơ đồ lai vợ × chồng → đọc kỹ câu hỏi tính "trong số con trai" hay "trong cả 2 giới".',
      en: 'Deduce wife’s genotype from her father → cross wife × husband → check whether probability asks "among sons" or "all children".',
    },
    stepMeta: [
      {
        title: { vi: 'Xác định kiểu gene người vợ từ bố (XᵃY)', en: 'Deduce the wife’s genotype from her father' },
        why: { vi: 'Bố chỉ có 1 X là Xᵃ và truyền cho tất cả con gái; mẹ vợ cho Xᴬ nên vợ là XᴬXᵃ.', en: 'Her father (XᵃY) always passes Xᵃ to daughters; since she is normal, she is XᴬXᵃ.' },
      },
      {
        title: { vi: 'Lập sơ đồ lai XᴬXᵃ × XᴬY', en: 'Cross XᴬXᵃ × XᴬY' },
        why: { vi: 'Vợ cho 2 loại trứng (1/2 Xᴬ, 1/2 Xᵃ); chồng cho 2 loại tinh trùng (1/2 Xᴬ, 1/2 Y).', en: 'Wife makes 1/2 Xᴬ, 1/2 Xᵃ eggs; husband makes 1/2 Xᴬ, 1/2 Y sperm.' },
      },
      {
        title: { vi: 'Chốt xác suất tránh bẫy "con trai" vs "đứa con"', en: 'Avoid the "son vs child" probability trap' },
        why: { vi: 'Xét riêng con trai (XᴬY, XᵃY): tỉ lệ bệnh là 1/2 = 50%. Nếu hỏi "sinh con trai bị bệnh" chung 2 giới là 1/4 = 25%.', en: 'Among sons (XᴬY, XᵃY): 50% affected. Overall chance of an affected son among all births: 25%.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Phép lai XᴬXᵃ × XᴬY sinh được một bé gái. Xác suất bé gái đó bị mù màu (XᵃXᵃ) là bao nhiêu?',
        en: 'Quick Check: From XᴬXᵃ × XᴬY, if they have a DAUGHTER, what is the chance she is color-blind (XᵃXᵃ)?',
      },
      options: [
        { vi: '0% (100% con gái bình thường)', en: '0% (all daughters see normally)' },
        { vi: '25%', en: '25%' },
        { vi: '50%', en: '50%' },
      ],
      answer: 0,
      explain: {
        vi: 'Chuẩn! Bé gái luôn nhận Xᴬ bình thường từ người bố XᴬY nên kiểu gene chỉ có thể là XᴬXᴬ hoặc XᴬXᵃ — không thể bị bệnh!',
        en: 'Right! Every daughter gets a normal Xᴬ from her father (XᴬY), so she is XᴬXᴬ or XᴬXᵃ — 0% chance of disease!',
      },
    },
  },

  l2_5: {
    mentalMap: {
      vi: 'Lai thuận ≠ Lai nghịch và con luôn 100% giống MẸ (bất kể bố là ai) → Gene nằm ngoài nhân (ty thể / lục lạp trong trứng)!',
      en: 'Reciprocal crosses differ and offspring ALWAYS match the MOTHER (regardless of father) → Cytoplasmic gene (mitochondria/chloroplast)!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho 2 phép lai đảo vai trò Bố và Mẹ (lai thuận nghịch) ra kết quả khác hẳn nhau.',
          en: 'Reciprocal crosses swap male/female parents and yield completely different phenotypes.',
        },
        decodeTip: {
          vi: 'Không cần viết kiểu gene phức tạp: cứ nhìn xem MẸ mang kiểu hình nào thì 100% đời con mang kiểu hình đó!',
          en: 'No Punnett math needed: whatever phenotype the MOTHER has, 100% of offspring share it!',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi tại sao lại di truyền theo dòng mẹ.',
          en: 'Asked for the cellular reason behind maternal inheritance.',
        },
        decodeTip: {
          vi: 'Tinh trùng/hạt phấn gần như chỉ chứa nhân, còn toàn bộ tế bào chất (chứa ty thể, lục lạp) do tế bào trứng của mẹ truyền lại.',
          en: 'Sperm/pollen donate essentially only a nucleus; the egg provides virtually all cytoplasm (mitochondria, plastids).',
        },
      },
    ],
    given: [
      { vi: 'Lai thuận: ♀ Lá xanh × ♂ Lá trắng → 100% Xanh', en: 'Cross 1: ♀ Green × ♂ White → 100% Green' },
      { vi: 'Lai nghịch: ♀ Lá trắng × ♂ Lá xanh → 100% Trắng', en: 'Cross 2: ♀ White × ♂ Green → 100% White' },
    ],
    ask: {
      vi: 'Xác định vị trí của gene quy định màu lá.',
      en: 'Determine the location of the leaf-color gene.',
    },
    strategy: {
      vi: 'Kiểm tra hai dấu hiệu vàng: (1) Lai thuận ≠ Lai nghịch? (2) Con luôn theo mẹ? → Kết luận Di truyền ngoài nhân.',
      en: 'Check 2 hallmarks: (1) Reciprocal crosses differ? (2) Offspring follow mother? → Extranuclear DNA.',
    },
    stepMeta: [
      {
        title: { vi: 'So sánh hai phép lai thuận – nghịch', en: 'Compare the two reciprocal crosses' },
        why: { vi: 'Gene trên NST thường sẽ cho F1 giống hệt nhau ở cả 2 chiều; ở đây lại đảo hoàn toàn theo cây mẹ.', en: 'Nuclear autosomal genes give identical F1 results either way; here F1 flips with the mother.' },
      },
      {
        title: { vi: 'Liên hệ vai trò của tế bào trứng và hạt phấn', en: 'Contrast egg vs pollen cytoplasm contribution' },
        why: { vi: 'Chỉ có tế bào trứng mang theo lục lạp trong tế bào chất cho hợp tử.', en: 'Only the egg delivers chloroplasts in cytoplasm to the zygote.' },
      },
      {
        title: { vi: 'Chốt vị trí gene trong DNA lục lạp', en: 'Conclude gene lies in chloroplast DNA' },
        why: { vi: 'Màu lá xanh do lục lạp quy định → di truyền ngoài nhân theo dòng mẹ.', en: 'Leaf greenness maps to plastids → maternal extranuclear inheritance.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Bệnh động kinh rung giật cơ (MERRF) do đột biến DNA ty thể gây ra. Người BỐ mắc bệnh kết hôn với người MẸ bình thường, tỉ lệ con mắc bệnh là:',
        en: 'Quick Check: MERRF syndrome is caused by mitochondrial DNA mutation. Affected FATHER × healthy MOTHER — what % of children inherit it?',
      },
      options: [
        { vi: '50% con mắc bệnh', en: '50% of children' },
        { vi: '0% (tất cả con đều bình thường)', en: '0% (all children are healthy)' },
        { vi: '100% con trai mắc bệnh', en: '100% of sons' },
      ],
      answer: 1,
      explain: {
        vi: 'Chính xác! Ty thể chỉ truyền qua tế bào trứng của mẹ — tinh trùng của bố không truyền ty thể bệnh cho con.',
        en: 'Exact! Mitochondria pass strictly via the mother’s egg — father’s sperm transmits none.',
      },
    },
  },

  l3_1: {
    mentalMap: {
      vi: 'Công nghệ gene giống như "cắt ghép đoạn phim": dùng 1 chiếc kéo (Restrictase) cắt cả 2 đoạn cho khớp vết cắt, rồi dùng keo (Ligase) dán lại!',
      en: 'Gene engineering works like film splicing: use ONE scissor (Restrictase) to cut matching sticky ends on both DNAs, then ONE glue (Ligase)!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề hỏi vai trò của từng công cụ: Restrictase, Ligase, Plasmid hay CaCl₂.',
          en: 'Asked the exact role of Restrictase, Ligase, Plasmid, or CaCl₂.',
        },
        decodeTip: {
          vi: 'Nhớ bộ 3: Kéo = Restrictase (cắt), Keo = Ligase (nối), Xe chở = Plasmid (thể truyền), Mở cửa = CaCl₂ / Xung điện.',
          en: 'Mnemonic: Scissors = Restrictase, Glue = Ligase, Shuttle = Plasmid, Door-opener = CaCl₂ / Electroporation.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi thứ tự các bước hoặc cách lọc ra vi khuẩn đã nhận đúng gene.',
          en: 'Asked step sequence or how transformed bacteria are screened.',
        },
        decodeTip: {
          vi: 'Tách → Cắt/Nối → Chuyển vào TB → Chọn lọc. Gene đánh dấu (như kháng kháng sinh) giúp giữ lại đúng dòng chứa plasmid.',
          en: 'Isolate → Cut/Ligate → Transform → Screen via selectable marker (e.g., antibiotic resistance).',
        },
      },
    ],
    given: [
      { vi: 'Mục tiêu: Ghép gene insulin người vào plasmid', en: 'Goal: Insert human insulin gene into plasmid' },
      { vi: 'Điều kiện: Cắt cả 2 bằng CÙNG 1 Restrictase', en: 'Condition: Cut both with the SAME Restrictase' },
    ],
    ask: {
      vi: 'Giải thích vì sao bắt buộc phải dùng cùng một loại enzyme cắt giới hạn.',
      en: 'Explain why the exact same restriction enzyme must cut both DNAs.',
    },
    strategy: {
      vi: 'Liên kết 3 ý nối tiếp: Enzyme nhận biết trình tự đặc hiệu → tạo đầu dính (sticky ends) bổ sung → Ligase mới nối khít được.',
      en: 'Connect 3 links: Specific recognition sequence → complementary sticky ends → Ligase seals phosphodiester bonds.',
    },
    stepMeta: [
      {
        title: { vi: 'Tính đặc hiệu của enzyme cắt giới hạn', en: 'Specificity of restriction enzymes' },
        why: { vi: 'Mỗi loại restrictase chỉ cắt tại 1 dãy trình tự chữ cái nhất định.', en: 'Each restrictase recognizes and cuts a unique palindrome sequence.' },
      },
      {
        title: { vi: 'Tạo đầu dính (sticky ends) khớp bổ sung', en: 'Generate matching complementary sticky ends' },
        why: { vi: 'Nếu cắt bằng 2 loại khác nhau, các đầu thò ra sẽ lệch A-T-G-C không bắt cặp được với nhau.', en: 'Different enzymes leave mismatched overhangs that cannot base-pair.' },
      },
      {
        title: { vi: 'Enzyme Ligase khép vòng DNA tái tổ hợp', en: 'DNA Ligase seals the recombinant ring' },
        why: { vi: 'Khi đầu dính đã khớp A-T, G-C, Ligase hàn liền mạch thành plasmid hoàn chỉnh.', en: 'Once overhangs pair, Ligase welds the sugar-phosphate backbone.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Khi đưa DNA tái tổ hợp vào vi khuẩn E. coli, dung dịch muối CaCl₂ hoặc xung điện cao áp có tác dụng gì?',
        en: 'Quick Check: When introducing recombinant DNA into E. coli, what do CaCl₂ or high-voltage electroporation do?',
      },
      options: [
        { vi: 'Cắt đứt plasmid thành nhiều mảnh nhỏ', en: 'Cut the plasmid into small fragments' },
        { vi: 'Làm dãn màng sinh chất để DNA tái tổ hợp dễ chui vào tế bào', en: 'Increase membrane permeability so DNA enters the cell' },
        { vi: 'Tiêu diệt hết các vi khuẩn chứa gene insulin', en: 'Kill bacteria carrying the insulin gene' },
      ],
      answer: 1,
      explain: {
        vi: 'Chuẩn! CaCl₂ / xung điện mở tạm các lỗ nhỏ trên màng tế bào nhận để plasmid tái tổ hợp lọt vào bên trong.',
        en: 'Correct! CaCl₂ / electroporation creates transient membrane pores for plasmid uptake.',
      },
    },
  },

  l3_2: {
    mentalMap: {
      vi: 'Gắn đúng tên "sản phẩm nổi tiếng" với "cách làm": E. coli → Insulin; Lúa → Gạo vàng β-carotene; Bông/Ngô → Protein diệt sâu Bt; Cừu/Bò → Thu sữa.',
      en: 'Match flagship Biotech applications: E. coli → Insulin; Golden Rice → β-carotene; Bt crops → insect toxin; Transgenic mammals → milk harvest.',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Câu hỏi về sản xuất thuốc (insulin, hormone sinh trưởng, vaccine) quy mô lớn.',
          en: 'Questions on mass-producing medical proteins (insulin, growth hormone, vaccines).',
        },
        decodeTip: {
          vi: 'Vi khuẩn E. coli nhân đôi mỗi 20 phút nên sản lượng cực cao, giá rẻ và giống hệt protein người.',
          en: 'E. coli divides every ~20 min, producing huge amounts of identical human protein at low cost.',
        },
      },
      {
        whenToUse: {
          vi: 'Câu hỏi về cây trồng biến đổi gene (Gạo vàng, Ngô Bt) hoặc động vật chuyển gene.',
          en: 'Questions on GM crops (Golden Rice, Bt corn) or transgenic livestock.',
        },
        decodeTip: {
          vi: 'Gạo vàng chữa thiếu vitamin A; cây Bt giúp giảm thuốc trừ sâu; động vật chuyển gene thường tiết thuốc qua tuyến sữa để không phải giết mổ.',
          en: 'Golden Rice prevents vitamin A deficiency; Bt cuts pesticide spray; transgenic cows/goats secrete proteins in milk safely.',
        },
      },
    ],
    given: [
      { vi: 'Trước đây: Chiết insulin từ tụy lợn/bò (đắt, dễ dị ứng)', en: 'Past: Pig/cow pancreas extraction (costly, allergenic)' },
      { vi: 'Hiện nay: Chuyển gene insulin người vào E. coli', en: 'Now: Human insulin gene placed in E. coli' },
    ],
    ask: {
      vi: 'Giải thích vì sao công nghệ gene lại khắc phục được cả giá thành lẫn dị ứng.',
      en: 'Explain how recombinant E. coli solves both cost and allergy problems.',
    },
    strategy: {
      vi: 'Đi từ "mã di truyền phổ biến" (E. coli đọc đúng gene người) → "tốc độ sinh sản 20 phút" → "sản phẩm chuẩn 100% cấu trúc người".',
      en: 'Link "universal genetic code" → "20-min doubling time" → "exact human insulin structure (zero allergy)".',
    },
    stepMeta: [
      {
        title: { vi: 'Đưa gene người vào plasmid của E. coli', en: 'Clone human insulin gene into E. coli' },
        why: { vi: 'Nhờ tính phổ biến của mã di truyền, vi khuẩn đọc hiểu được chính xác trình tự của người.', en: 'Because the genetic code is universal, bacteria read human DNA accurately.' },
      },
      {
        title: { vi: 'Nhân sinh khối trong nồi lên men công nghiệp', en: 'Mass-culture in industrial bioreactors' },
        why: { vi: 'Mỗi 20 phút E. coli phân đôi 1 lần nên nhanh chóng đạt hàng tỉ tế bào sản xuất thuốc.', en: 'E. coli divides every 20 minutes, quickly scaling to billions of bio-factories.' },
      },
      {
        title: { vi: 'Thu insulin tinh khiết, không gây dị ứng', en: 'Harvest pure, non-allergenic human insulin' },
        why: { vi: 'Cấu trúc amino acid giống hệt insulin tự nhiên trong cơ thể người thay vì khác biệt như của lợn/bò.', en: 'Matches native human insulin 100%, eliminating animal-protein immune reactions.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Vì sao các nhà khoa học thiết kế gene tạo protein quý (yếu tố đông máu người) biểu hiện ở TUYẾN SỮA của dê/cừu chuyển gene?',
        en: 'Quick Check: Why target human clotting-factor gene expression to the MAMMARY GLAND of transgenic goats/sheep?',
      },
      options: [
        { vi: 'Vì chỉ tế bào tuyến sữa mới có DNA', en: 'Only mammary cells contain DNA' },
        { vi: 'Dễ dàng vắt sữa thu hồi protein liên tục mà không cần giết mổ vật nuôi', en: 'Easy continuous harvesting from milk without harming the animal' },
        { vi: 'Để protein biến đổi thành đường lactose', en: 'To convert the protein into lactose' },
      ],
      answer: 1,
      explain: {
        vi: 'Chuẩn xác! Thu qua sữa vừa dễ tinh chế, sản lượng lớn, vừa bảo toàn được con vật quý.',
        en: 'Exact! Milk secretion allows continuous, non-lethal harvesting and straightforward purification.',
      },
    },
  },

  l4_1: {
    mentalMap: {
      vi: 'Quy tắc vàng chống nhầm bậc: "Bậc dinh dưỡng = Cấp tiêu thụ + 1"! Sinh vật sản xuất là bậc 1, còn tiêu thụ bậc 1 nằm ở bậc dinh dưỡng cấp 2.',
      en: 'Golden offset rule: "Trophic Level = Consumer Order + 1"! Producer = Level 1; Primary consumer (1°) = Level 2!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho một chuỗi thức ăn và hỏi sinh vật X thuộc bậc dinh dưỡng mấy / SV tiêu thụ bậc mấy.',
          en: 'Given a food chain, asked for trophic level or consumer order of organism X.',
        },
        decodeTip: {
          vi: 'Đếm từ trái sang phải (1, 2, 3...) ra ngay Bậc dinh dưỡng. Muốn ra "Tiêu thụ bậc mấy" thì lấy số đó TRỪ ĐI 1.',
          en: 'Count 1, 2, 3... from left to right = Trophic Level. Subtract 1 to get Consumer Order!',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi về các loại tháp sinh thái (số lượng, sinh khối, năng lượng).',
          en: 'Questions comparing numbers, biomass, and energy pyramids.',
        },
        decodeTip: {
          vi: 'Tháp số lượng & sinh khối có thể bị đảo ngược (vd: 1 cây cổ thụ nuôi hàng nghìn sâu), nhưng Tháp NĂNG LƯỢNG luôn đáy rộng đỉnh hẹp.',
          en: 'Numbers & biomass pyramids can invert, but the ENERGY pyramid is ALWAYS upright (wide base, narrow top).',
        },
      },
    ],
    given: [
      { vi: 'Chuỗi: Cỏ → Châu chấu → Ếch → Rắn → Đại bàng', en: 'Chain: Grass → Locust → Frog → Snake → Eagle' },
    ],
    ask: {
      vi: 'Xác định bậc dinh dưỡng và cấp sinh vật tiêu thụ của Ếch và Đại bàng.',
      en: 'Find both trophic level and consumer order of Frog and Eagle.',
    },
    strategy: {
      vi: 'Đánh số thứ tự 1 → 5 từ trái sang phải để có Bậc dinh dưỡng, sau đó trừ 1 cho các động vật ăn để có Cấp tiêu thụ.',
      en: 'Number organisms 1→5 left-to-right for Trophic Level, then subtract 1 for Consumer Order.',
    },
    stepMeta: [
      {
        title: { vi: 'Đặt Cỏ ở vị trí số 1 (SV sản xuất)', en: 'Assign Grass as Level 1 (Producer)' },
        why: { vi: 'Mọi chuỗi thức ăn mở đầu bằng sinh vật tự dưỡng quang hợp tạo chất hữu cơ.', en: 'Every grazing food chain starts with photosynthetic producers at Trophic Level 1.' },
      },
      {
        title: { vi: 'Đếm bước nhảy qua Châu chấu (Vị trí 2)', en: 'Step through Locust (Position 2)' },
        why: { vi: 'Đứng thứ 2 (Bậc dinh dưỡng cấp 2) và là động vật đầu tiên ăn thực vật (Tiêu thụ bậc 1).', en: 'Second in chain (Trophic Level 2) and first animal consumer (Primary / 1° consumer).' },
      },
      {
        title: { vi: 'Đọc vị trí của Ếch (3) và Đại bàng (5)', en: 'Read Frog (3) and Eagle (5)' },
        why: { vi: 'Ếch đứng thứ 3 → Bậc 3 / Tiêu thụ bậc 2. Đại bàng đứng thứ 5 → Bậc 5 / Tiêu thụ bậc 4.', en: 'Frog = Level 3 (2° consumer); Eagle = Level 5 (4° consumer).' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Trong chuỗi: Tảo → Giáp xác nhỏ → Cá trích → Cá ngừ → Cá mập. "Cá ngừ" là:',
        en: 'Quick Check: In Algae → Copepod → Herring → Tuna → Shark, what is Tuna?',
      },
      options: [
        { vi: 'Bậc dinh dưỡng cấp 4 — SV tiêu thụ bậc 3', en: 'Trophic level 4 — Tertiary (3°) consumer' },
        { vi: 'Bậc dinh dưỡng cấp 3 — SV tiêu thụ bậc 3', en: 'Trophic level 3 — Tertiary (3°) consumer' },
        { vi: 'Bậc dinh dưỡng cấp 4 — SV tiêu thụ bậc 4', en: 'Trophic level 4 — Quaternary (4°) consumer' },
      ],
      answer: 0,
      explain: {
        vi: 'Chuẩn! Đếm từ trái sang: Tảo(1) → Giáp xác(2) → Cá trích(3) → Cá ngừ(4). Trừ 1 đi ra Tiêu thụ bậc 3!',
        en: 'Spot on! Count left-to-right: Algae(1) → Copepod(2) → Herring(3) → Tuna(4). Subtract 1 → 3° consumer!',
      },
    },
  },

  l4_2: {
    mentalMap: {
      vi: 'Cứ lên 1 bậc dinh dưỡng thì ~90% năng lượng bị thất thoát (hô hấp, nhiệt, chất thải), chỉ còn ~10% truyền lên bậc trên!',
      en: 'At each trophic transfer, ~90% of energy dissipates (respiration, heat, waste) and only ~10% passes upward!',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho năng lượng của 2 bậc liền kề và hỏi Hiệu suất sinh thái H (%).',
          en: 'Given energy at two adjacent trophic levels and asked for efficiency H (%).',
        },
        decodeTip: {
          vi: 'Lấy "Bậc nhỏ hơn (bậc sau)" chia "Bậc lớn hơn (bậc trước)" rồi × 100%. Nhớ H luôn < 100% (thường tầm 10%).',
          en: 'Always divide Smaller (upper level) by Larger (lower level) × 100%. H is typically around 10%.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi tại sao chuỗi thức ăn chỉ dài 4–5 bậc hoặc so sánh hiệu quả ăn thực vật vs ăn thịt.',
          en: 'Asked why food chains rarely exceed 4–5 levels or why plant-based diets conserve energy.',
        },
        decodeTip: {
          vi: 'Năng lượng truyền 1 chiều và tụt giảm theo cấp số nhân (10% → 1% → 0,1%), KHÔNG tuần hoàn như vật chất!',
          en: 'Energy flows one-way and drops tenfold per step (10% → 1% → 0.1%), unlike cyclic matter!',
        },
      },
    ],
    given: [
      { vi: 'SV sản xuất: 200.000 kcal', en: 'Producers: 200,000 kcal' },
      { vi: 'Tiêu thụ bậc 1: 24.000 kcal', en: '1° Consumers: 24,000 kcal' },
      { vi: 'Tiêu thụ bậc 2: 2.400 kcal', en: '2° Consumers: 2,400 kcal' },
    ],
    ask: {
      vi: 'Tính hiệu suất sinh thái H₁ (bậc 1/SX) và H₂ (bậc 2/bậc 1).',
      en: 'Calculate ecological efficiency H₁ (1°/Prod) and H₂ (2°/1°).',
    },
    strategy: {
      vi: 'Áp công thức H = (E_sau / E_trước) × 100% đúng cặp bậc liền kề cần tính.',
      en: 'Apply H = (E_upper / E_lower) × 100% to each consecutive pair.',
    },
    stepMeta: [
      {
        title: { vi: 'Tính H₁ giữa SV tiêu thụ bậc 1 và SV sản xuất', en: 'Compute H₁ (1° Consumers / Producers)' },
        why: { vi: 'Lấy 24.000 chia 200.000 rồi × 100% = 12%.', en: 'Divide 24,000 by 200,000 and multiply by 100% = 12%.' },
      },
      {
        title: { vi: 'Tính H₂ giữa SV tiêu thụ bậc 2 và bậc 1', en: 'Compute H₂ (2° Consumers / 1° Consumers)' },
        why: { vi: 'Lấy 2.400 chia 24.000 rồi × 100% = 10%.', en: 'Divide 2,400 by 24,000 and multiply by 100% = 10%.' },
      },
      {
        title: { vi: 'Giải thích phần năng lượng biến mất đi đâu', en: 'Account for the missing ~88–90% energy' },
        why: { vi: 'Phần lớn tiêu hao qua hô hấp tỏa nhiệt, chất thải và lá rụng/xác chết.', en: 'Lost primarily via cellular respiration heat, waste, and unconsumed biomass.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Bậc dinh dưỡng cấp 1 tích lũy 500.000 kcal. Hiệu suất mỗi bậc đều là 10%. Năng lượng còn lại ở bậc dinh dưỡng cấp 3 là:',
        en: 'Quick Check: Trophic level 1 holds 500,000 kcal. With 10% efficiency at each step, how much reaches trophic level 3?',
      },
      options: [
        { vi: '50.000 kcal', en: '50,000 kcal' },
        { vi: '5.000 kcal', en: '5,000 kcal' },
        { vi: '500 kcal', en: '500 kcal' },
      ],
      answer: 1,
      explain: {
        vi: 'Chính xác! Cấp 1 (500.000) → qua 10% lên Cấp 2 (50.000) → qua 10% nữa lên Cấp 3 (5.000 kcal).',
        en: 'Right! Level 1 (500,000) → ×10% = Level 2 (50,000) → ×10% = Level 3 (5,000 kcal).',
      },
    },
  },

  l4_3: {
    mentalMap: {
      vi: 'Hai từ khóa cốt lõi của chu trình sinh địa hóa: Carbon cân bằng nhờ "Quang hợp ⇄ Hô hấp/Đốt"; Nitrogen thực vật dùng được nhờ "Vi khuẩn cố định đạm".',
      en: 'Two core cycle anchors: Carbon balances via "Photosynthesis ⇄ Respiration/Fossil Fuels"; Plants absorb Nitrogen thanks to "Nitrogen-fixing bacteria".',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề hỏi nguyên nhân gây hiệu ứng nhà kính / nóng lên toàn cầu hoặc cách giảm CO₂.',
          en: 'Questions on greenhouse warming, deforestation, or lowering atmospheric CO₂.',
        },
        decodeTip: {
          vi: 'Quang hợp là mũi tên HÚT CO₂ vào; Đốt than/dầu & phá rừng vừa tăng mũi tên ĐẨY ra vừa cắt mất bể hút!',
          en: 'Photosynthesis DRAWS CO₂ in; burning fossil fuels + deforestation both adds emissions and removes the sink!',
        },
      },
      {
        whenToUse: {
          vi: 'Đề nhắc cây họ Đậu, vi khuẩn Rhizobium, hoặc hiện tượng ao hồ bị "phú dưỡng hóa".',
          en: 'Questions about legumes, Rhizobium bacteria, or aquatic eutrophication.',
        },
        decodeTip: {
          vi: 'Cây không tự hít được N₂ khí quyển mà nhờ vi khuẩn chuyển thành NH₄⁺/NO₃⁻. Nhưng bón thừa đạm trôi xuống ao gây tảo nở hoa làm cá chết ngạt!',
          en: 'Plants rely on bacteria to convert N₂ into NH₄⁺/NO₃⁻. Excess fertilizer runoff triggers algal blooms that deplete O₂!',
        },
      },
    ],
    given: [
      { vi: 'Hành động 1: Đốt nhiều nhiên liệu hóa thạch', en: 'Action 1: Burning fossil fuels' },
      { vi: 'Hành động 2: Chặt phá rừng nhiệt đới', en: 'Action 2: Tropical deforestation' },
    ],
    ask: {
      vi: 'Phân tích tác động kép khiến CO₂ khí quyển tăng vọt.',
      en: 'Analyze the double impact driving atmospheric CO₂ surge.',
    },
    strategy: {
      vi: 'Tách rõ 2 vế cân bằng: Đầu VÀO khí quyển (phát thải tăng) và Đầu RA khỏi khí quyển (quang hợp giảm).',
      en: 'Split the balance sheet: Atmospheric INPUT (emissions rise) vs Atmospheric OUTPUT (photosynthetic sink drops).',
    },
    stepMeta: [
      {
        title: { vi: 'Vế tăng phát thải: Giải phóng Carbon hóa thạch', en: 'Input surge: Releasing buried fossil Carbon' },
        why: { vi: 'Than đá, dầu mỏ chứa lượng Carbon bị khóa hàng triệu năm bị đốt tung thành CO₂.', en: 'Coal and oil burn ancient sequestered Carbon directly into CO₂.' },
      },
      {
        title: { vi: 'Vế giảm hấp thụ: Mất "bể chứa" quang hợp', en: 'Sink collapse: Shrinking photosynthetic uptake' },
        why: { vi: 'Rừng nhiệt đới là lá phổi hấp thụ CO₂ mạnh nhất; mất rừng thì CO₂ dư không có chỗ rút.', en: 'Forests are major CO₂ sinks; clearing them eliminates natural uptake.' },
      },
      {
        title: { vi: 'Hệ quả chuỗi lên khí hậu toàn cầu', en: 'Cascading climate consequences' },
        why: { vi: 'CO₂ giữ nhiệt → Trái Đất nóng lên → băng tan, nước biển dâng và thiên tai cực đoan.', en: 'Trapped infrared heat warms the planet → glacial melt, sea rise, extreme weather.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Trồng xen canh cây họ Đậu giúp đất màu mỡ mà đỡ tốn phân đạm vì sao?',
        en: 'Quick Check: Why does intercropping legumes enrich soil naturally without heavy synthetic nitrogen fertilizer?',
      },
      options: [
        { vi: 'Lá đậu quang hợp tạo thẳng nguyên tố Nitrogen', en: 'Legume leaves photosynthesize pure Nitrogen' },
        { vi: 'Vi khuẩn Rhizobium ở nốt sần rễ cố định N₂ không khí thành đạm dễ tiêu NH₄⁺', en: 'Root-nodule Rhizobium fixes atmospheric N₂ into usable NH₄⁺' },
        { vi: 'Rễ đậu ngăn mưa rửa trôi khí CO₂', en: 'Legume roots prevent CO₂ from dissolving in rain' },
      ],
      answer: 1,
      explain: {
        vi: 'Chính xác! Vi khuẩn cộng sinh Rhizobium ở nốt sần rễ biến N₂ trơ thành dạng NH₄⁺ giúp cây hấp thụ được.',
        en: 'Exact! Symbiotic Rhizobium inside legume root nodules converts inert N₂ gas into plant-available NH₄⁺.',
      },
    },
  },

  l4_4: {
    mentalMap: {
      vi: 'Phân biệt nhanh 2 cách bảo tồn: "Nguyên vị (In-situ)" = giữ ngay tại nhà tự nhiên (Vườn quốc gia); "Chuyển vị (Ex-situ)" = dời ra chỗ nuôi cứu hộ (Vườn thú, Ngân hàng hạt).',
      en: 'Quick contrast: "In-situ" = protect right inside natural habitat (National Parks); "Ex-situ" = relocate to safe custody (Zoos, Seed banks).',
    },
    formulaTips: [
      {
        whenToUse: {
          vi: 'Đề cho tên địa điểm (Vườn quốc gia, Khu bảo tồn, Vườn thú, Ngân hàng hạt giống) hỏi thuộc loại bảo tồn nào.',
          en: 'Given a facility/site (National Park, Reserve vs Zoo, Seed bank) and asked to classify.',
        },
        decodeTip: {
          vi: 'Còn giữ nguyên hệ sinh thái rừng/biển tự nhiên → Nguyên vị. Đưa ra khỏi môi trường sống gốc để nhân giống → Chuyển vị.',
          en: 'Kept in its native wild ecosystem → In-situ. Removed to managed care/storage → Ex-situ.',
        },
      },
      {
        whenToUse: {
          vi: 'Đề hỏi giải pháp phục hồi vùng suy thoái hoặc chống sạt lở, loài ngoại lai.',
          en: 'Questions on ecological restoration, coastal erosion, or invasive species.',
        },
        decodeTip: {
          vi: 'Luôn ưu tiên giải pháp dựa vào tự nhiên + sinh kế cộng đồng (như trồng rừng ngập mặn kết hợp nuôi tôm sinh thái).',
          en: 'Prioritize nature-based restoration + local livelihoods (e.g., mangrove-shrimp agroforestry).',
        },
      },
    ],
    given: [
      { vi: 'Hiện trạng: Ven biển ĐBSCL sạt lở & xâm nhập mặn', en: 'Issue: Mekong coast erosion & salinity intrusion' },
    ],
    ask: {
      vi: 'Đề xuất giải pháp sinh thái học phục hồi vừa hiệu quả vừa bền vững.',
      en: 'Propose an effective, sustainable ecological restoration plan.',
    },
    strategy: {
      vi: 'Kết hợp 2 trụ cột: (1) Phục hồi thực vật bản địa chắn sóng giữ đất + (2) Sinh kế bền vững để dân giữ rừng lâu dài.',
      en: 'Combine 2 pillars: (1) Native wave-buffering mangroves + (2) Sustainable community livelihoods.',
    },
    stepMeta: [
      {
        title: { vi: 'Trồng phục hồi đai rừng ngập mặn ven biển', en: 'Restore coastal mangrove belts' },
        why: { vi: 'Bộ rễ chằng chịt của đước/mắm tiêu giảm lực sóng, giữ phù sa bồi đắp bờ tự nhiên.', en: 'Tangled mangrove roots break wave energy and trap sediment naturally.' },
      },
      {
        title: { vi: 'Gắn mô hình sinh kế Tôm – Rừng ngập mặn', en: 'Integrate Mangrove–Shrimp livelihoods' },
        why: { vi: 'Khi người dân có thu nhập ổn định từ tán rừng, họ sẽ chủ động bảo vệ rừng thay vì phá đi.', en: 'When locals earn income under healthy canopy, conservation sustains itself.' },
      },
      {
        title: { vi: 'Lợi ích kép đa dạng sinh học & khí hậu', en: 'Dual biodiversity & climate payoff' },
        why: { vi: 'Vừa tạo vườn ươm cho tôm cá tự nhiên, vừa hấp thụ lượng lớn Carbon xanh.', en: 'Rebuilds fish nurseries while sequestering coastal blue carbon.' },
      },
    ],
    quickCheck: {
      prompt: {
        vi: 'Thử nhanh: Việc lưu giữ hạt giống của các loài lúa bản địa quý hiếm trong Ngân hàng hạt giống quốc gia là hình thức bảo tồn nào?',
        en: 'Quick Check: Preserving rare heirloom rice seeds inside a cold-storage National Seed Bank is which type of conservation?',
      },
      options: [
        { vi: 'Bảo tồn nguyên vị (In-situ)', en: 'In-situ conservation' },
        { vi: 'Bảo tồn chuyển vị (Ex-situ)', en: 'Ex-situ conservation' },
        { vi: 'Khai thác tận thu tài nguyên', en: 'Resource over-exploitation' },
      ],
      answer: 1,
      explain: {
        vi: 'Chuẩn! Đưa hạt giống ra khỏi ruộng/rừng tự nhiên để bảo quản trong ngân hàng lạnh là Bảo tồn chuyển vị (Ex-situ).',
        en: 'Right! Storing seeds outside their natural habitat in a facility is Ex-situ conservation.',
      },
    },
  },
};

function renderInteractiveToolHtml(lessonId: string, lang: Step2Lang): string {
  const isEn = lang === 'en';
  switch (lessonId) {
    case 'l1_1':
      return `
        <div class="space-y-3" data-tool="l1_1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-sky-300">${isEn ? 'Interactive DNA & Replication Calculator' : 'Máy tính thử nhanh DNA & Tái bản'}</span>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" class="s2-preset px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 cursor-pointer" data-n="16" data-a="25" data-k="3">${isEn ? 'Sim DNA (N=16)' : 'Đoạn mô phỏng (N=16)'}</button>
              <button type="button" class="s2-preset px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 cursor-pointer" data-n="2400" data-a="20" data-k="2">N=2400, A=20%</button>
              <button type="button" class="s2-preset px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 cursor-pointer" data-n="3000" data-a="20" data-k="3">N=3000, A=20%</button>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-xs">
            <label class="bg-slate-950/80 border border-white/10 rounded-xl p-2">
              <span class="block text-[10px] font-bold text-slate-400">N (${isEn ? 'bases' : 'tổng nu'})</span>
              <input type="number" id="s2DnaN" min="4" max="20000" step="2" value="16" class="w-full mt-1 bg-transparent font-black text-white tabular-nums outline-none" />
            </label>
            <label class="bg-slate-950/80 border border-white/10 rounded-xl p-2">
              <span class="block text-[10px] font-bold text-slate-400">%A (= %T)</span>
              <input type="number" id="s2DnaPctA" min="5" max="45" step="5" value="25" class="w-full mt-1 bg-transparent font-black text-emerald-300 tabular-nums outline-none" />
            </label>
            <label class="bg-slate-950/80 border border-white/10 rounded-xl p-2">
              <span class="block text-[10px] font-bold text-slate-400">k (${isEn ? 'cycles' : 'lần nhân đôi'})</span>
              <input type="number" id="s2DnaK" min="1" max="6" step="1" value="3" class="w-full mt-1 bg-transparent font-black text-amber-300 tabular-nums outline-none" />
            </label>
          </div>
          <div id="s2DnaOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l1_2':
      return `
        <div class="space-y-3" data-tool="l1_2">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Live Transcription & Codon Slicer' : 'Thử phiên mã & Cắt bộ ba mRNA'}</div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" class="s2-mrna-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-seq="TAC-CGA-ATG-ATT">${isEn ? 'Sample 1 (3 aa)' : 'Mẫu 1 (Bài mẫu)'}</button>
            <button type="button" class="s2-mrna-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-seq="TAC-AAA-GGT-CCG-ACT">${isEn ? 'Sample 2 (4 aa)' : 'Mẫu 2 (Dài hơn)'}</button>
            <button type="button" class="s2-mrna-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-seq="TAC-GGC-ATC-CGA">${isEn ? 'Sample 3 (Early Stop)' : 'Mẫu 3 (Dừng sớm!)'}</button>
          </div>
          <div id="s2MrnaOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-2 tabular-nums"></div>
        </div>
      `;

    case 'l1_3':
      return `
        <div class="space-y-2.5" data-tool="l1_3">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Operon Lac Switch Simulator' : 'Thử bật / tắt công tắc Operon Lac'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-lac-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-case="no_lac">${isEn ? 'No Lactose' : 'Không có Lactose'}</button>
            <button type="button" class="s2-lac-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-case="has_lac">${isEn ? 'Has Lactose' : 'Có Lactose'}</button>
            <button type="button" class="s2-lac-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-case="del_o">${isEn ? 'Mutant: Lost O' : 'Đột biến: Mất vùng O'}</button>
            <button type="button" class="s2-lac-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-case="del_p">${isEn ? 'Mutant: Lost P' : 'Đột biến: Hỏng vùng P'}</button>
          </div>
          <div id="s2LacOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;

    case 'l1_4':
      return `
        <div class="space-y-2.5" data-tool="l1_4">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Compare Point Mutation Effects' : 'Thử so sánh từng dạng đột biến điểm'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-mut-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-mut="gc_at">G-C → A-T</button>
            <button type="button" class="s2-mut-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-mut="at_gc">A-T → G-C</button>
            <button type="button" class="s2-mut-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-mut="del1">${isEn ? 'Delete 1 pair' : 'Mất 1 cặp nu'}</button>
            <button type="button" class="s2-mut-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-mut="silent">${isEn ? 'Silent sub' : 'Thay thế đồng nghĩa'}</button>
          </div>
          <div id="s2MutOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l1_5':
      return `
        <div class="space-y-2.5" data-tool="l1_5">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Quick Chromosome Mutation Decoder' : 'Bảng phân biệt nhanh đột biến NST'}</div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" class="s2-chr-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-chr="del">${isEn ? 'Deletion' : 'Mất đoạn'}</button>
            <button type="button" class="s2-chr-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-chr="dup">${isEn ? 'Duplication' : 'Lặp đoạn'}</button>
            <button type="button" class="s2-chr-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-chr="inv">${isEn ? 'Inversion' : 'Đảo đoạn'}</button>
            <button type="button" class="s2-chr-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-chr="aneu">${isEn ? '2n±1' : 'Lệch bội 2n±1'}</button>
            <button type="button" class="s2-chr-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-chr="poly3">${isEn ? '3n / 4n' : 'Đa bội 3n/4n'}</button>
          </div>
          <div id="s2ChrOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;

    case 'l2_1':
      return `
        <div class="space-y-2.5" data-tool="l2_1">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Split-and-Multiply Cross Tester' : 'Thử tách cặp & nhân xác suất Mendel'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-mendel-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-cross="AaBb_aabb">AaBb × aabb</button>
            <button type="button" class="s2-mendel-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cross="AaBb_AaBb">AaBb × AaBb</button>
            <button type="button" class="s2-mendel-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cross="AaBb_Aabb">AaBb × Aabb</button>
            <button type="button" class="s2-mendel-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cross="AAbb_aaBB">AAbb × aaBB</button>
          </div>
          <div id="s2MendelOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l2_2':
      return `
        <div class="space-y-2.5" data-tool="l2_2">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'See How 9:3:3:1 Folds Into Interaction Ratios' : 'Xem 9:3:3:1 gộp thành từng tỉ lệ tương tác'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-gi-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-gi="9_7">9 : 7 (${isEn ? 'Compl.' : 'Bổ sung'})</button>
            <button type="button" class="s2-gi-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-gi="9_6_1">9 : 6 : 1 (${isEn ? 'Compl.' : 'Bổ sung'})</button>
            <button type="button" class="s2-gi-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-gi="12_3_1">12 : 3 : 1 (${isEn ? 'Epist.' : 'Át chế'})</button>
            <button type="button" class="s2-gi-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-gi="13_3">13 : 3 (${isEn ? 'Epist.' : 'Át chế'})</button>
          </div>
          <div id="s2GiOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-2 tabular-nums"></div>
        </div>
      `;

    case 'l2_3':
      return `
        <div class="space-y-2.5" data-tool="l2_3">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Live Gamete % Calculator (Linkage & Crossing Over)' : 'Thử tính % giao tử theo tần số hoán vị f'}</div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="s2-link-mode px-2.5 py-1 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-mode="cis">${isEn ? 'Cis: AB/ab' : 'Dị hợp đều: AB/ab'}</button>
            <button type="button" class="s2-link-mode px-2.5 py-1 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-mode="trans">${isEn ? 'Trans: Ab/aB' : 'Dị hợp chéo: Ab/aB'}</button>
          </div>
          <label class="block bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-xs">
            <div class="flex justify-between font-bold text-slate-300 mb-1">
              <span>${isEn ? 'Recombination frequency f:' : 'Tần số hoán vị f:'}</span>
              <span id="s2LinkFVal" class="text-amber-300 font-black tabular-nums">20%</span>
            </div>
            <input type="range" id="s2LinkFRange" min="0" max="50" step="2" value="20" class="w-full accent-amber-400 cursor-pointer" />
          </label>
          <div id="s2LinkOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l2_4':
      return `
        <div class="space-y-2.5" data-tool="l2_4">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'X/Y Sex-Linked Cross Explorer' : 'Thử sơ đồ lai giới tính (Tách Con gái vs Con trai)'}</div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" class="s2-sex-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-sex="carrier_norm">XᴬXᵃ × XᴬY</button>
            <button type="button" class="s2-sex-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-sex="carrier_aff">XᴬXᵃ × XᵃY</button>
            <button type="button" class="s2-sex-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-sex="norm_aff">XᴬXᴬ × XᵃY</button>
            <button type="button" class="s2-sex-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-sex="y_linked">${isEn ? 'Y-linked XYᵃ' : 'Trên Y: XYᵃ'}</button>
          </div>
          <div id="s2SexOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l2_5':
      return `
        <div class="space-y-2.5" data-tool="l2_5">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Flip Parents in Reciprocal Crosses' : 'Thử đảo vai Bố ↔ Mẹ trong lai thuận nghịch'}</div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" class="s2-cyto-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-cyto="green_mom">♀ Xanh × ♂ Trắng</button>
            <button type="button" class="s2-cyto-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cyto="white_mom">♀ Trắng × ♂ Xanh</button>
            <button type="button" class="s2-cyto-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cyto="mito_dad">${isEn ? 'Healthy Mom × Sick Dad' : 'Mẹ lành × Bố bệnh ty thể'}</button>
          </div>
          <div id="s2CytoOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;

    case 'l3_1':
      return `
        <div class="space-y-2.5" data-tool="l3_1">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'What Breaks If You Omit 1 Tool?' : 'Thử bỏ thiếu 1 công cụ xem chuyện gì xảy ra?'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-gt-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-gt="same_re">${isEn ? 'Same Restrictase' : 'Dùng đúng 1 Restrictase'}</button>
            <button type="button" class="s2-gt-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-gt="diff_re">${isEn ? '2 Diff. Restrictases' : 'Cắt 2 loại khác nhau'}</button>
            <button type="button" class="s2-gt-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-gt="no_ligase">${isEn ? 'Forgot Ligase' : 'Quên cho Ligase'}</button>
            <button type="button" class="s2-gt-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-gt="no_cacl2">${isEn ? 'No CaCl₂ / Shock' : 'Thiếu CaCl₂ / Xung điện'}</button>
          </div>
          <div id="s2GtOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;

    case 'l3_2':
      return `
        <div class="space-y-2.5" data-tool="l3_2">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Match Famous GMO Case Studies' : 'Tra nhanh ứng dụng thực tế nổi bật'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-ga-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-ga="insulin">💉 Insulin (E. coli)</button>
            <button type="button" class="s2-ga-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-ga="golden">🌾 ${isEn ? 'Golden Rice' : 'Gạo vàng'}</button>
            <button type="button" class="s2-ga-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-ga="bt">🌽 ${isEn ? 'Bt Crops' : 'Cây trồng Bt'}</button>
            <button type="button" class="s2-ga-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-ga="milk">🐑 ${isEn ? 'Milk Pharming' : 'Thu qua sữa'}</button>
          </div>
          <div id="s2GaOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;

    case 'l4_1':
      return `
        <div class="space-y-2.5" data-tool="l4_1">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Tap Any Link to Check Level vs Consumer Order' : 'Bấm chọn mắt xích để hết nhầm Bậc dinh dưỡng & Tiêu thụ'}</div>
          <div class="flex flex-wrap items-center gap-1">
            <button type="button" class="s2-eco-btn px-2 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-idx="0">🌿 ${isEn ? 'Grass' : 'Cỏ'}</button>
            <span class="text-slate-500 font-bold">→</span>
            <button type="button" class="s2-eco-btn px-2 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-idx="1">🦗 ${isEn ? 'Locust' : 'Châu chấu'}</button>
            <span class="text-slate-500 font-bold">→</span>
            <button type="button" class="s2-eco-btn px-2 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-idx="2">🐸 ${isEn ? 'Frog' : 'Ếch'}</button>
            <span class="text-slate-500 font-bold">→</span>
            <button type="button" class="s2-eco-btn px-2 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-idx="3">🐍 ${isEn ? 'Snake' : 'Rắn'}</button>
            <span class="text-slate-500 font-bold">→</span>
            <button type="button" class="s2-eco-btn px-2 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-idx="4">🦅 ${isEn ? 'Eagle' : 'Đại bàng'}</button>
          </div>
          <div id="s2EcoOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l4_2':
      return `
        <div class="space-y-2.5" data-tool="l4_2">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Live Energy Decay Simulator (10% Rule)' : 'Thử tính năng lượng qua từng bậc dinh dưỡng'}</div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <label class="bg-slate-950/80 border border-white/10 rounded-xl p-2">
              <span class="block text-[10px] font-bold text-slate-400">${isEn ? 'Producer E₁ (kcal)' : 'E₁ (SV sản xuất - kcal)'}</span>
              <input type="number" id="s2EnBase" min="10000" max="2000000" step="50000" value="200000" class="w-full mt-1 bg-transparent font-black text-amber-300 tabular-nums outline-none" />
            </label>
            <label class="bg-slate-950/80 border border-white/10 rounded-xl p-2">
              <span class="block text-[10px] font-bold text-slate-400">${isEn ? 'Efficiency H (%)' : 'Hiệu suất mỗi bậc H (%)'}</span>
              <input type="number" id="s2EnPct" min="5" max="25" step="1" value="10" class="w-full mt-1 bg-transparent font-black text-emerald-300 tabular-nums outline-none" />
            </label>
          </div>
          <div id="s2EnOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5 tabular-nums"></div>
        </div>
      `;

    case 'l4_3':
      return `
        <div class="space-y-2.5" data-tool="l4_3">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Trace Imbalance Causes & Effects' : 'Xem nhanh nguyên nhân — hệ quả mất cân bằng'}</div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" class="s2-cyc-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-cyc="carbon">${isEn ? 'CO₂ & Deforestation' : 'Phá rừng & Đốt than'}</button>
            <button type="button" class="s2-cyc-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cyc="legume">${isEn ? 'Legume + Rhizobium' : 'Cây họ Đậu & Đạm'}</button>
            <button type="button" class="s2-cyc-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-cyc="algal">${isEn ? 'Runoff → Eutrophication' : 'Phú dưỡng hóa ao hồ'}</button>
          </div>
          <div id="s2CycOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;

    case 'l4_4':
    default:
      return `
        <div class="space-y-2.5" data-tool="l4_4">
          <div class="text-xs font-extrabold text-sky-300">${isEn ? 'Choose the Right Restoration / Conservation Action' : 'Chọn nhanh biện pháp bảo tồn & phục hồi chuẩn'}</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" class="s2-con-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-[#1cb0f6] text-white" data-con="insitu">${isEn ? 'National Park' : 'Vườn quốc gia'}</button>
            <button type="button" class="s2-con-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-con="exsitu">${isEn ? 'Seed Bank / Zoo' : 'Ngân hàng hạt / Sở thú'}</button>
            <button type="button" class="s2-con-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-con="mangrove">${isEn ? 'Coastal Erosion' : 'Sạt lở ven biển'}</button>
            <button type="button" class="s2-con-btn px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer bg-slate-800 text-slate-200 hover:bg-slate-700" data-con="mining">${isEn ? 'Post-Mining Soil' : 'Đất sau khai khoáng'}</button>
          </div>
          <div id="s2ConOutput" class="bg-slate-950/90 border border-emerald-400/30 rounded-xl p-3 text-xs space-y-1.5"></div>
        </div>
      `;
  }
}

function bindInteractiveTool(root: HTMLElement, lessonId: string, lang: Step2Lang): void {
  const isEn = lang === 'en';
  const setActiveBtn = (selector: string, activeEl: Element) => {
    root.querySelectorAll(selector).forEach((b) => {
      b.className = b.className
        .replace(/bg-\[#1cb0f6\] text-white/g, 'bg-slate-800 text-slate-200 hover:bg-slate-700');
    });
    activeEl.className = activeEl.className
      .replace(/bg-slate-800 text-slate-200 hover:bg-slate-700/g, 'bg-[#1cb0f6] text-white');
  };

  if (lessonId === 'l1_1') {
    const nIn = root.querySelector('#s2DnaN') as HTMLInputElement | null;
    const aIn = root.querySelector('#s2DnaPctA') as HTMLInputElement | null;
    const kIn = root.querySelector('#s2DnaK') as HTMLInputElement | null;
    const out = root.querySelector('#s2DnaOutput') as HTMLElement | null;
    const update = () => {
      if (!nIn || !aIn || !kIn || !out) return;
      const N = Math.max(4, Math.min(20000, Number(nIn.value) || 16));
      const pctA = Math.max(1, Math.min(49, Number(aIn.value) || 25));
      const k = Math.max(1, Math.min(10, Number(kIn.value) || 3));
      const A = Math.round((pctA / 100) * N);
      const G = Math.round(N / 2 - A);
      const L = ((N / 2) * 3.4).toLocaleString(isEn ? 'en-US' : 'vi-VN');
      const H = (2 * A + 3 * G).toLocaleString(isEn ? 'en-US' : 'vi-VN');
      const copies = Math.pow(2, k);
      out.innerHTML = `
        <div class="flex justify-between text-slate-300"><span>1. ${isEn ? 'Base counts' : 'Số nu từng loại'}:</span><strong class="text-emerald-300">A = T = ${A}; G = C = ${G}</strong></div>
        <div class="flex justify-between text-slate-300"><span>2. L = (${N}/2) × 3,4:</span><strong class="text-sky-300">${L} Å</strong></div>
        <div class="flex justify-between text-slate-300"><span>3. H = 2(${A}) + 3(${G}):</span><strong class="text-amber-300">${H} ${isEn ? 'bonds' : 'liên kết'}</strong></div>
        <div class="flex justify-between text-slate-300"><span>4. ${isEn ? 'After' : 'Sau'} ${k} ${isEn ? 'cycles' : 'lần'} (2^${k}):</span><strong class="text-white">${copies} DNA (${isEn ? '2 keep old strands' : '2 giữ mạch cũ'})</strong></div>
      `;
    };
    [nIn, aIn, kIn].forEach((el) => el?.addEventListener('input', update));
    root.querySelectorAll('.s2-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!nIn || !aIn || !kIn) return;
        nIn.value = (btn as HTMLElement).dataset.n || '16';
        aIn.value = (btn as HTMLElement).dataset.a || '25';
        kIn.value = (btn as HTMLElement).dataset.k || '3';
        update();
      });
    });
    update();
  } else if (lessonId === 'l1_2') {
    const out = root.querySelector('#s2MrnaOutput') as HTMLElement | null;
    const CODON_AA: Record<string, string> = {
      AUG: 'Met',
      GCU: 'Ala',
      UAC: 'Tyr',
      UUU: 'Phe',
      CCA: 'Pro',
      GGC: 'Gly',
      CCG: 'Pro',
      UAA: 'STOP',
      UGA: 'STOP',
      UAG: 'STOP',
    };
    const COMP: Record<string, string> = { A: 'U', T: 'A', G: 'C', C: 'G' };
    const renderSeq = (dnaStr: string) => {
      if (!out) return;
      const triplets = dnaStr.split('-');
      const mrnaTriplets = triplets.map((t) =>
        t
          .split('')
          .map((ch) => COMP[ch] || ch)
          .join('')
      );
      let stopped = false;
      const aaList: string[] = [];
      const chips = mrnaTriplets.map((c, idx) => {
        const aa = CODON_AA[c] || 'aa';
        if (stopped) {
          return `<span class="px-2 py-0.5 rounded bg-slate-800 text-slate-500 line-through">${c}</span>`;
        }
        if (aa === 'STOP') {
          stopped = true;
          return `<span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-400/40 font-black">${c} (STOP)</span>`;
        }
        aaList.push(aa);
        return `<span class="px-2 py-0.5 rounded ${
          idx === 0 ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
        } font-black">${c} (${aa})</span>`;
      });
      const matureCount = Math.max(0, aaList.length - 1);
      out.innerHTML = `
        <div class="text-slate-400">${isEn ? 'DNA template 3\'→5\'' : 'Mạch khuôn 3\'→5\''}: <span class="text-white font-mono font-bold">${dnaStr}</span></div>
        <div class="flex flex-wrap items-center gap-1.5 pt-1">${chips.join('<span class="text-slate-500">·</span>')}</div>
        <div class="pt-1 text-slate-200 border-t border-white/10">
          ${isEn ? 'Supplied aa' : 'aa môi trường cung cấp'}: <strong class="text-sky-300">${aaList.length}</strong> ·
          ${isEn ? 'Mature polypeptide (minus start Met)' : 'Chuỗi hoàn chỉnh (đã cắt Met đầu)'}: <strong class="text-emerald-300">${matureCount} aa</strong>
        </div>
      `;
    };
    root.querySelectorAll('.s2-mrna-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-mrna-btn', btn);
        renderSeq((btn as HTMLElement).dataset.seq || 'TAC-CGA-ATG-ATT');
      });
    });
    renderSeq('TAC-CGA-ATG-ATT');
  } else if (lessonId === 'l1_3') {
    const out = root.querySelector('#s2LacOutput') as HTMLElement | null;
    const DATA: Record<string, { state: string; color: string; why: string }> = {
      no_lac: {
        state: isEn ? 'OFF — No transcription' : 'TẮT — Z, Y, A không phiên mã',
        color: 'text-rose-300',
        why: isEn
          ? 'Active repressor binds Operator O → physically blocks RNA polymerase.'
          : 'Không có lactose nên protein ức chế bám chặt vào O → chặn đường RNA polymerase.',
      },
      has_lac: {
        state: isEn ? 'ON — Z, Y, A transcribed' : 'BẬT — Z, Y, A phiên mã mạnh',
        color: 'text-emerald-300',
        why: isEn
          ? 'Lactose binds repressor and changes its shape → detaches from O → transcription runs.'
          : 'Lactose làm protein ức chế đổi hình dạng, rời khỏi O → RNA polymerase trượt qua.',
      },
      del_o: {
        state: isEn ? 'ALWAYS ON (Even without lactose)' : 'LUÔN BẬT (Dù không có lactose)',
        color: 'text-amber-300',
        why: isEn
          ? 'Without O, repressor has nowhere to attach; Promoter P still recruits RNA polymerase.'
          : 'Mất ổ khóa O nên protein ức chế vô dụng; vùng P vẫn còn nên enzyme phiên mã liên tục.',
      },
      del_p: {
        state: isEn ? 'ALWAYS OFF (Broken even with lactose)' : 'LUÔN TẮT (Dù có đầy lactose)',
        color: 'text-rose-300',
        why: isEn
          ? 'Promoter P is where RNA polymerase lands. Without P, transcription never begins.'
          : 'Hỏng vùng khởi động P khiến RNA polymerase không có chỗ bám để bắt đầu phiên mã.',
      },
    };
    const renderLac = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.no_lac;
      out.innerHTML = `<div class="font-black ${d.color}">${d.state}</div><div class="text-slate-300 leading-relaxed">${d.why}</div>`;
    };
    root.querySelectorAll('.s2-lac-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-lac-btn', btn);
        renderLac((btn as HTMLElement).dataset.case || 'no_lac');
      });
    });
    renderLac('no_lac');
  } else if (lessonId === 'l1_4') {
    const out = root.querySelector('#s2MutOutput') as HTMLElement | null;
    const DATA: Record<string, { dl: string; dh: string; aa: string }> = {
      gc_at: {
        dl: isEn ? 'Unchanged (0 Å)' : 'Không đổi (0 Å)',
        dh: isEn ? '-1 H-bond (3 → 2)' : 'Giảm 1 liên kết H (3 → 2)',
        aa: isEn ? 'Changes at most 1 amino acid (e.g. Glu → Val)' : 'Đổi tối đa 1 aa (vd: Hồng cầu hình liềm Glu → Val)',
      },
      at_gc: {
        dl: isEn ? 'Unchanged (0 Å)' : 'Không đổi (0 Å)',
        dh: isEn ? '+1 H-bond (2 → 3)' : 'Tăng 1 liên kết H (2 → 3)',
        aa: isEn ? 'Changes at most 1 amino acid' : 'Đổi tối đa 1 amino acid',
      },
      del1: {
        dl: isEn ? '-3.4 Å (shorter by 1 pair)' : 'Giảm 3,4 Å (ngắn đi 1 cặp)',
        dh: isEn ? '-2 or -3 H-bonds' : 'Giảm 2 hoặc 3 liên kết H',
        aa: isEn ? 'Severe! Shifts EVERY codon after mutation site' : 'Nặng nhất! Dịch khung làm sai toàn bộ aa phía sau',
      },
      silent: {
        dl: isEn ? 'Unchanged (0 Å)' : 'Không đổi (0 Å)',
        dh: isEn ? '±1 (if A-T ↔ G-C) or 0' : '±1 hoặc 0 tùy cặp nu đổi',
        aa: isEn ? '0 amino acids changed (degeneracy of genetic code)' : 'Chuỗi aa GIỮ NGUYÊN (nhờ tính thoái hóa của mã)',
      },
    };
    const renderMut = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.gc_at;
      out.innerHTML = `
        <div class="flex justify-between text-slate-300"><span>${isEn ? 'Length L:' : 'Chiều dài L:'}</span><strong class="text-sky-300">${d.dl}</strong></div>
        <div class="flex justify-between text-slate-300"><span>${isEn ? 'H-bonds:' : 'Liên kết H:'}</span><strong class="text-amber-300">${d.dh}</strong></div>
        <div class="text-emerald-300 font-bold pt-1 border-t border-white/10">${d.aa}</div>
      `;
    };
    root.querySelectorAll('.s2-mut-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-mut-btn', btn);
        renderMut((btn as HTMLElement).dataset.mut || 'gc_at');
      });
    });
    renderMut('gc_at');
  } else if (lessonId === 'l1_5') {
    const out = root.querySelector('#s2ChrOutput') as HTMLElement | null;
    const DATA: Record<string, { title: string; effect: string; ex: string }> = {
      del: {
        title: isEn ? 'Deletion — Loses genes, shrinks NST' : 'Mất đoạn — Giảm số lượng gene',
        effect: isEn ? 'Often lethal or severe syndromes; occasionally trims bad genes.' : 'Thường gây chết hoặc giảm sức sống; dùng loại bỏ gene xấu.',
        ex: isEn ? 'Cri-du-chat syndrome (chr 5 short arm deletion).' : 'Hội chứng tiếng mèo kêu (mất vai ngắn NST số 5).',
      },
      dup: {
        title: isEn ? 'Duplication — Doubles a gene segment' : 'Lặp đoạn — Tăng số bản sao gene',
        effect: isEn ? 'Amplifies or reduces trait expression depending on dose.' : 'Làm tăng hoặc giảm cường độ biểu hiện tính trạng.',
        ex: isEn ? 'Barley amylase activity boost for brewing.' : 'Tăng hoạt tính enzyme amylase ở đại mạch (làm bia).',
      },
      inv: {
        title: isEn ? 'Inversion — Flips segment 180° in place' : 'Đảo đoạn — Giữ nguyên số gene, đổi trật tự',
        effect: isEn ? 'Total gene count stays unchanged; lowers fertility slightly.' : 'Không mất hay thêm vật chất di truyền; ít ảnh hưởng sức sống.',
        ex: isEn ? 'Contributes to mosquito/Drosophila speciation.' : 'Tạo nguồn nguyên liệu tiến hóa hình thành loài mới.',
      },
      aneu: {
        title: isEn ? 'Aneuploidy (2n±1) — 1 extra/missing in ONE pair' : 'Lệch bội — Chỉ thêm/bớt 1–2 chiếc ở 1 cặp',
        effect: isEn ? 'Gene dosage imbalance across the whole organism.' : 'Phá vỡ cân bằng hệ gene (dù chỉ đổi 1 chiếc).',
        ex: isEn ? 'Down syndrome: 3 copies of chr 21 (2n + 1 = 47).' : 'Hội chứng Down (3 chiếc NST số 21 = 47); thể một 2n-1.',
      },
      poly3: {
        title: isEn ? 'Polyploidy (3n, 4n) — Multiplies ALL pairs' : 'Đa bội — Tăng theo bội số nguyên lần cả bộ n',
        effect: isEn ? 'Big cells & vigorous organs; odd 3n cannot pair evenly in meiosis.' : 'Tế bào to, sinh trưởng mạnh; riêng 3n bất thụ nên không hạt.',
        ex: isEn ? 'Seedless watermelon (3n = 33); large 4n crops.' : 'Dưa hấu, nho không hạt (3n); cây trồng tứ bội 4n năng suất cao.',
      },
    };
    const renderChr = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.del;
      out.innerHTML = `<div class="font-black text-sky-300">${d.title}</div><div class="text-slate-200">${d.effect}</div><div class="text-emerald-300 font-bold">★ ${d.ex}</div>`;
    };
    root.querySelectorAll('.s2-chr-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-chr-btn', btn);
        renderChr((btn as HTMLElement).dataset.chr || 'del');
      });
    });
    renderChr('del');
  } else if (lessonId === 'l2_1') {
    const out = root.querySelector('#s2MendelOutput') as HTMLElement | null;
    const DATA: Record<string, { split: string; prod: string }> = {
      AaBb_aabb: {
        split: '(Aa × aa → 1:1) × (Bb × bb → 1:1)',
        prod: isEn ? '1:1:1:1 (25% A_B_ · 25% A_bb · 25% aaB_ · 25% aabb)' : '1 : 1 : 1 : 1 (mỗi kiểu hình đúng 1/4)',
      },
      AaBb_AaBb: {
        split: '(Aa × Aa → 3:1) × (Bb × Bb → 3:1)',
        prod: isEn ? '9 : 3 : 3 : 1 (9/16 A_B_ · 3/16 A_bb · 3/16 aaB_ · 1/16 aabb)' : '9 : 3 : 3 : 1 (A_B_ = 3/4 × 3/4 = 9/16)',
      },
      AaBb_Aabb: {
        split: '(Aa × Aa → 3/4 A_ : 1/4 aa) × (Bb × bb → 1/2 B_ : 1/2 bb)',
        prod: isEn ? '3 : 3 : 1 : 1 (A_B_ = 3/4 × 1/2 = 3/8)' : '3 : 3 : 1 : 1 (A_B_ = 3/4 × 1/2 = 3/8)',
      },
      AAbb_aaBB: {
        split: '(AA × aa → 100% Aa) × (bb × BB → 100% Bb)',
        prod: isEn ? '100% AaBb (uniform F1 dominant)' : '100% AaBb (đồng tính trội cả 2 tính trạng)',
      },
    };
    const renderM = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.AaBb_aabb;
      out.innerHTML = `<div class="text-sky-300 font-bold">${d.split}</div><div class="text-emerald-300 font-black pt-1 border-t border-white/10">→ ${d.prod}</div>`;
    };
    root.querySelectorAll('.s2-mendel-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-mendel-btn', btn);
        renderM((btn as HTMLElement).dataset.cross || 'AaBb_aabb');
      });
    });
    renderM('AaBb_aabb');
  } else if (lessonId === 'l2_2') {
    const out = root.querySelector('#s2GiOutput') as HTMLElement | null;
    const DATA: Record<string, { map: string; desc: string }> = {
      '9_7': {
        map: '<span class="text-rose-300 font-black">9 A_B_</span> : <span class="text-slate-200 font-black">(3 A_bb + 3 aaB_ + 1 aabb) = 7</span>',
        desc: isEn ? 'Need BOTH dominant A and B for pigment; missing either yields the same white phenotype.' : 'Phải có ĐỒNG THỜI cả A và B mới ra màu; thiếu 1 trong 2 hoặc thiếu cả 2 đều cho 1 kiểu hình chung (7).',
      },
      '9_6_1': {
        map: '<span class="text-amber-300 font-black">9 A_B_</span> : <span class="text-sky-300 font-black">(3 A_bb + 3 aaB_) = 6</span> : <span class="text-emerald-300 font-black">1 aabb</span>',
        desc: isEn ? 'Either A alone or B alone gives the intermediate shape (round squash).' : 'Có 1 trong 2 gene trội (A_bb hoặc aaB_) đều cho kiểu hình trung gian giống nhau (quả tròn).',
      },
      '12_3_1': {
        map: '<span class="text-amber-300 font-black">(9 A_B_ + 3 A_bb) = 12</span> : <span class="text-sky-300 font-black">3 aaB_</span> : <span class="text-emerald-300 font-black">1 aabb</span>',
        desc: isEn ? 'Dominant A masks gene B completely (12), leaving B_ visible only when aa (3).' : 'Hễ có allele trội A là át mất tác dụng của B → gom 9+3=12 cùng 1 màu.',
      },
      '13_3': {
        map: '<span class="text-slate-200 font-black">(9 I_C_ + 3 I_cc + 1 iicc) = 13</span> : <span class="text-amber-300 font-black">3 iiC_</span>',
        desc: isEn ? 'Suppressor I blocks color C; only iiC_ (no I, has C) shows color (3/16).' : 'Allele át chế I chặn gene màu C; chỉ khi không có I và có C (iiC_ = 3/16) mới có màu.',
      },
    };
    const renderGi = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA['9_7'];
      out.innerHTML = `<div>${d.map}</div><div class="text-slate-300 pt-1 border-t border-white/10 leading-relaxed">${d.desc}</div>`;
    };
    root.querySelectorAll('.s2-gi-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-gi-btn', btn);
        renderGi((btn as HTMLElement).dataset.gi || '9_7');
      });
    });
    renderGi('9_7');
  } else if (lessonId === 'l2_3') {
    let mode: 'cis' | 'trans' = 'cis';
    const range = root.querySelector('#s2LinkFRange') as HTMLInputElement | null;
    const fVal = root.querySelector('#s2LinkFVal') as HTMLElement | null;
    const out = root.querySelector('#s2LinkOutput') as HTMLElement | null;
    const renderLink = () => {
      if (!range || !fVal || !out) return;
      const f = Number(range.value) || 0;
      fVal.textContent = `${f}%`;
      const pPct = ((100 - f) / 2).toFixed(1).replace(/\.0$/, '');
      const rPct = (f / 2).toFixed(1).replace(/\.0$/, '');
      const par = mode === 'cis' ? 'AB = ab' : 'Ab = aB';
      const rec = mode === 'cis' ? 'Ab = aB' : 'AB = ab';
      out.innerHTML = `
        <div class="flex justify-between text-emerald-300"><span>${isEn ? 'Parental' : 'Giao tử liên kết'} (${par}):</span><strong>${pPct}%</strong></div>
        <div class="flex justify-between text-amber-300"><span>${isEn ? 'Recombinant' : 'Giao tử hoán vị'} (${rec}):</span><strong>${rPct}%</strong></div>
        <div class="text-[11px] text-slate-400 pt-1 border-t border-white/10">${isEn ? 'Sum = 2×Parental + 2×Recombinant = 100%' : 'Tổng 4 loại = 2×Liên kết + 2×Hoán vị = 100%'}</div>
      `;
    };
    root.querySelectorAll('.s2-link-mode').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-link-mode', btn);
        mode = (btn as HTMLElement).dataset.mode === 'trans' ? 'trans' : 'cis';
        renderLink();
      });
    });
    range?.addEventListener('input', renderLink);
    renderLink();
  } else if (lessonId === 'l2_4') {
    const out = root.querySelector('#s2SexOutput') as HTMLElement | null;
    const DATA: Record<string, { girls: string; boys: string; note: string }> = {
      carrier_norm: {
        girls: isEn ? '50% XᴬXᴬ · 50% XᴬXᵃ (0% sick)' : '1 XᴬXᴬ : 1 XᴬXᵃ (0% gái bệnh)',
        boys: isEn ? '50% XᴬY · 50% XᵃY (50% of sons sick)' : '1 XᴬY : 1 XᵃY (50% con trai bệnh)',
        note: isEn ? 'Overall chance of an affected boy among ALL children = 25%.' : 'Tính trên cả 2 giới thì tỉ lệ sinh con trai bệnh là 25% (1/4).',
      },
      carrier_aff: {
        girls: isEn ? '50% XᴬXᵃ · 50% XᵃXᵃ (50% sick)' : '1 XᴬXᵃ : 1 XᵃXᵃ (50% gái bệnh)',
        boys: isEn ? '50% XᴬY · 50% XᵃY (50% sick)' : '1 XᴬY : 1 XᵃY (50% trai bệnh)',
        note: isEn ? 'When father is affected (XᵃY) and mother is carrier, daughters can also be affected.' : 'Bố bệnh (XᵃY) truyền Xᵃ cho con gái nên con gái vẫn có thể mắc bệnh.',
      },
      norm_aff: {
        girls: isEn ? '100% XᴬXᵃ (normal carriers)' : '100% XᴬXᵃ (bình thường, mang gene)',
        boys: isEn ? '100% XᴬY (all healthy — get Xᴬ from mom)' : '100% XᴬY (không bệnh — nhận Xᴬ từ mẹ)',
        note: isEn ? 'Demonstrates crisscross: dad passes Xᵃ to daughters, who pass it to grandsons.' : 'Di truyền chéo: Bố XᵃY truyền Xᵃ qua con gái rồi mới sang cháu trai.',
      },
      y_linked: {
        girls: isEn ? '100% XX (0% inherit Y-gene)' : '100% XX (không bao giờ biểu hiện)',
        boys: isEn ? '100% XYᵃ (all sons affected — direct inheritance)' : '100% XYᵃ (tất cả con trai đều biểu hiện)',
        note: isEn ? 'Direct father-to-son transmission on the non-homologous Y region.' : 'Di truyền thẳng 100% theo dòng bố (chỉ ở giới XY).',
      },
    };
    const renderSex = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.carrier_norm;
      out.innerHTML = `
        <div class="text-sky-300"><strong>♀ ${isEn ? 'Daughters' : 'Con gái'}:</strong> ${d.girls}</div>
        <div class="text-amber-300"><strong>♂ ${isEn ? 'Sons' : 'Con trai'}:</strong> ${d.boys}</div>
        <div class="text-slate-300 pt-1 border-t border-white/10">${d.note}</div>
      `;
    };
    root.querySelectorAll('.s2-sex-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-sex-btn', btn);
        renderSex((btn as HTMLElement).dataset.sex || 'carrier_norm');
      });
    });
    renderSex('carrier_norm');
  } else if (lessonId === 'l2_5') {
    const out = root.querySelector('#s2CytoOutput') as HTMLElement | null;
    const DATA: Record<string, { res: string; why: string }> = {
      green_mom: {
        res: isEn ? '100% Green leaves (matches Mother)' : '100% Lá xanh (theo Mẹ)',
        why: isEn ? 'Egg supplies green chloroplasts; pollen donates essentially only a nucleus.' : 'Tế bào trứng của mẹ mang lục lạp xanh vào hợp tử; hạt phấn gần như chỉ truyền nhân.',
      },
      white_mom: {
        res: isEn ? '100% White leaves (matches Mother)' : '100% Lá trắng (theo Mẹ)',
        why: isEn ? 'Swapping parents flips the outcome 100% — proof of extranuclear inheritance.' : 'Đảo vai mẹ sang lá trắng → con 100% lá trắng (lai thuận ≠ lai nghịch).',
      },
      mito_dad: {
        res: isEn ? '0% affected (100% healthy like Mother)' : '0% con mắc bệnh (100% khỏe theo Mẹ)',
        why: isEn ? 'Sperm mitochondria do not enter/persist in the zygote — only Mother passes mitochondrial DNA.' : 'Tinh trùng không truyền ty thể bệnh cho hợp tử; toàn bộ ty thể nhận từ trứng của mẹ.',
      },
    };
    const renderCyto = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.green_mom;
      out.innerHTML = `<div class="font-black text-emerald-300">→ ${d.res}</div><div class="text-slate-300 leading-relaxed">${d.why}</div>`;
    };
    root.querySelectorAll('.s2-cyto-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-cyto-btn', btn);
        renderCyto((btn as HTMLElement).dataset.cyto || 'green_mom');
      });
    });
    renderCyto('green_mom');
  } else if (lessonId === 'l3_1') {
    const out = root.querySelector('#s2GtOutput') as HTMLElement | null;
    const DATA: Record<string, { ok: boolean; msg: string }> = {
      same_re: {
        ok: true,
        msg: isEn ? 'Success! Both target gene and plasmid get matching sticky ends and pair cleanly.' : 'Thành công! Hai đầu dính khớp bổ sung hoàn toàn để bước tiếp theo dán lại.',
      },
      diff_re: {
        ok: false,
        msg: isEn ? 'Fails! Overhang bases mismatch, so the target gene cannot insert into the plasmid.' : 'Thất bại! Hai đầu dính khác trình tự nên không khớp bổ sung được vào plasmid.',
      },
      no_ligase: {
        ok: false,
        msg: isEn ? 'Fails! Sticky ends pair weakly via H-bonds but cannot seal covalent phosphodiester bonds.' : 'Thất bại! Không tạo được liên kết cộng hóa trị nối kín vòng DNA tái tổ hợp.',
      },
      no_cacl2: {
        ok: false,
        msg: isEn ? 'Fails! Bacterial membrane stays tight so recombinant plasmid struggles to enter E. coli.' : 'Thất bại! Màng tế bào không dãn ra khiến DNA tái tổ hợp khó xâm nhập vào E. coli.',
      },
    };
    const renderGt = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.same_re;
      out.innerHTML = `<div class="font-black ${d.ok ? 'text-emerald-300' : 'text-rose-300'}">${d.ok ? '✓' : '✕'} ${d.msg}</div>`;
    };
    root.querySelectorAll('.s2-gt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-gt-btn', btn);
        renderGt((btn as HTMLElement).dataset.gt || 'same_re');
      });
    });
    renderGt('same_re');
  } else if (lessonId === 'l3_2') {
    const out = root.querySelector('#s2GaOutput') as HTMLElement | null;
    const DATA: Record<string, { what: string; impact: string }> = {
      insulin: {
        what: isEn ? 'Human insulin gene → Plasmid → E. coli' : 'Gene insulin người → Plasmid → E. coli',
        impact: isEn ? 'Divides every 20 min → cheap, pure human insulin with zero allergy.' : 'Nhân đôi mỗi 20 phút → lượng thuốc khổng lồ, giống hệt người, không dị ứng.',
      },
      golden: {
        what: isEn ? 'β-carotene synthesis genes → Rice genome' : 'Gene tổng hợp β-carotene → Cây lúa',
        impact: isEn ? 'Supplies Vitamin A precursor in rice grains to prevent childhood blindness.' : 'Bổ sung tiền chất Vitamin A trong hạt gạo, chống khô mắt mù lòa.',
      },
      bt: {
        what: isEn ? 'Bacillus thuringiensis toxin gene → Corn / Cotton' : 'Gene độc tố Bt từ vi khuẩn → Ngô / Bông',
        impact: isEn ? 'Crops self-defend against caterpillars, slashing chemical pesticide spraying.' : 'Cây tự kháng sâu đục thân, giảm mạnh thuốc trừ sâu hóa học.',
      },
      milk: {
        what: isEn ? 'Human clotting/medical protein gene → Goat/Sheep mammary promoter' : 'Gene protein quý người + Promoter tuyến sữa → Dê / Cừu',
        impact: isEn ? 'Collect protein continuously from milk without sacrificing transgenic livestock.' : 'Vắt sữa thu thuốc liên tục, không cần giết mổ động vật chuyển gene.',
      },
    };
    const renderGa = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.insulin;
      out.innerHTML = `<div class="font-black text-sky-300">${d.what}</div><div class="text-slate-200">${d.impact}</div>`;
    };
    root.querySelectorAll('.s2-ga-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-ga-btn', btn);
        renderGa((btn as HTMLElement).dataset.ga || 'insulin');
      });
    });
    renderGa('insulin');
  } else if (lessonId === 'l4_1') {
    const out = root.querySelector('#s2EcoOutput') as HTMLElement | null;
    const ITEMS = [
      { name: isEn ? 'Grass' : 'Cỏ', level: 1, role: isEn ? 'Producer (Autotroph)' : 'Sinh vật sản xuất (Không phải SV tiêu thụ)' },
      { name: isEn ? 'Locust' : 'Châu chấu', level: 2, role: isEn ? 'Primary Consumer (1°)' : 'SV tiêu thụ bậc 1' },
      { name: isEn ? 'Frog' : 'Ếch', level: 3, role: isEn ? 'Secondary Consumer (2°)' : 'SV tiêu thụ bậc 2' },
      { name: isEn ? 'Snake' : 'Rắn', level: 4, role: isEn ? 'Tertiary Consumer (3°)' : 'SV tiêu thụ bậc 3' },
      { name: isEn ? 'Eagle' : 'Đại bàng', level: 5, role: isEn ? 'Quaternary Consumer (4°)' : 'SV tiêu thụ bậc 4' },
    ];
    const renderEco = (idx: number) => {
      if (!out) return;
      const it = ITEMS[idx] || ITEMS[0];
      out.innerHTML = `
        <div class="flex justify-between text-sky-300"><span>${isEn ? 'Selected' : 'Đang chọn'}: <strong>${it.name}</strong></span><span>${isEn ? 'Trophic Level' : 'Bậc dinh dưỡng'}: <strong>${isEn ? 'Level' : 'Cấp'} ${it.level}</strong></span></div>
        <div class="text-emerald-300 font-black pt-1 border-t border-white/10">→ ${it.role}</div>
      `;
    };
    root.querySelectorAll('.s2-eco-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-eco-btn', btn);
        renderEco(Number((btn as HTMLElement).dataset.idx) || 0);
      });
    });
    renderEco(0);
  } else if (lessonId === 'l4_2') {
    const bIn = root.querySelector('#s2EnBase') as HTMLInputElement | null;
    const pIn = root.querySelector('#s2EnPct') as HTMLInputElement | null;
    const out = root.querySelector('#s2EnOutput') as HTMLElement | null;
    const updateEn = () => {
      if (!bIn || !pIn || !out) return;
      const e1 = Math.max(1000, Number(bIn.value) || 200000);
      const h = Math.max(1, Math.min(50, Number(pIn.value) || 10)) / 100;
      const e2 = Math.round(e1 * h);
      const e3 = Math.round(e2 * h);
      const e4 = Math.round(e3 * h);
      const fmt = (n: number) => n.toLocaleString(isEn ? 'en-US' : 'vi-VN');
      out.innerHTML = `
        <div class="grid grid-cols-2 gap-1.5 text-slate-200">
          <div>${isEn ? 'Level 1 (Prod)' : 'Cấp 1 (SX)'}: <strong class="text-amber-300">${fmt(e1)}</strong></div>
          <div>${isEn ? 'Level 2 (1°)' : 'Cấp 2 (TT1)'}: <strong class="text-sky-300">${fmt(e2)}</strong></div>
          <div>${isEn ? 'Level 3 (2°)' : 'Cấp 3 (TT2)'}: <strong class="text-emerald-300">${fmt(e3)}</strong></div>
          <div>${isEn ? 'Level 4 (3°)' : 'Cấp 4 (TT3)'}: <strong class="text-rose-300">${fmt(e4)}</strong></div>
        </div>
        <div class="text-[11px] text-slate-400 pt-1 border-t border-white/10">${isEn ? `Lost per step: ${Math.round((1 - h) * 100)}% (heat & respiration)` : `Thất thoát mỗi bậc: ${Math.round((1 - h) * 100)}% (qua hô hấp & nhiệt)`}</div>
      `;
    };
    bIn?.addEventListener('input', updateEn);
    pIn?.addEventListener('input', updateEn);
    updateEn();
  } else if (lessonId === 'l4_3') {
    const out = root.querySelector('#s2CycOutput') as HTMLElement | null;
    const DATA: Record<string, { chain: string; fix: string }> = {
      carbon: {
        chain: isEn ? 'Burn coal/oil (+CO₂) + Clear forest (-Uptake) → Greenhouse warming' : 'Đốt than/dầu (+CO₂ phát thải) + Phá rừng (-Quang hợp hút) → Nóng lên toàn cầu',
        fix: isEn ? 'Fix: Renewable energy + Reforestation.' : 'Khắc phục: Năng lượng tái tạo + Trồng & bảo vệ rừng.',
      },
      legume: {
        chain: isEn ? 'Inert N₂ air → Root-nodule Rhizobium → Usable NH₄⁺ for plants' : 'N₂ không khí (cây không hút được) → Vi khuẩn Rhizobium → Đạm NH₄⁺ nuôi cây',
        fix: isEn ? 'Benefit: Cuts synthetic fertilizer cost and enriches soil.' : 'Lợi ích: Cải tạo đất bạc màu, giảm phân đạm hóa học.',
      },
      algal: {
        chain: isEn ? 'Fertilizer runoff → Algal bloom → Bacteria decompose dead algae → Zero O₂ → Fish die' : 'Thừa phân đạm trôi xuống ao → Tảo nở hoa dày đặc → Vi khuẩn phân hủy hết O₂ → Cá chết hàng loạt',
        fix: isEn ? 'Fix: Precision fertilization & wetland buffer zones.' : 'Khắc phục: Bón phân hợp lý, xử lý nước thải trước khi xả.',
      },
    };
    const renderCyc = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.carbon;
      out.innerHTML = `<div class="text-sky-300 font-bold">${d.chain}</div><div class="text-emerald-300 pt-1 border-t border-white/10">${d.fix}</div>`;
    };
    root.querySelectorAll('.s2-cyc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-cyc-btn', btn);
        renderCyc((btn as HTMLElement).dataset.cyc || 'carbon');
      });
    });
    renderCyc('carbon');
  } else {
    const out = root.querySelector('#s2ConOutput') as HTMLElement | null;
    const DATA: Record<string, { type: string; why: string }> = {
      insitu: {
        type: isEn ? 'In-situ Conservation (Native habitat)' : 'Bảo tồn nguyên vị (In-situ)',
        why: isEn ? 'Protects species inside their natural forest/marine ecosystem (e.g., Cuc Phuong, Can Gio).' : 'Giữ loài sống ngay trong sinh cảnh tự nhiên cùng toàn bộ mối quan hệ sinh thái.',
      },
      exsitu: {
        type: isEn ? 'Ex-situ Conservation (Off-site backup)' : 'Bảo tồn chuyển vị (Ex-situ)',
        why: isEn ? 'Emergency rescue, breeding, or seed preservation outside native wild sites.' : 'Đưa ra khỏi tự nhiên để cứu hộ, nhân giống hoặc lưu trữ nguồn gene dài hạn.',
      },
      mangrove: {
        type: isEn ? 'Coastal Restoration + Mangrove–Shrimp Farming' : 'Trồng rừng ngập mặn + Sinh kế Tôm–Rừng',
        why: isEn ? 'Roots block waves & trap silt while local farmers profit from guarding the forest.' : 'Rễ đước/mắm chắn sóng giữ phù sa, còn dân có thu nhập ổn định nên tự giữ rừng.',
      },
      mining: {
        type: isEn ? 'Bioremediation + Pioneer Plants' : 'Cải tạo đất + Xử lý sinh học + Cây tiên phong',
        why: isEn ? 'Detoxify heavy metals first with microbes/plants, then rebuild soil organic cover.' : 'Dùng vi sinh/thực vật khử độc kim loại nặng trước rồi mới phục hồi thảm thực vật.',
      },
    };
    const renderCon = (k: string) => {
      if (!out) return;
      const d = DATA[k] || DATA.insitu;
      out.innerHTML = `<div class="font-black text-emerald-300">${d.type}</div><div class="text-slate-200">${d.why}</div>`;
    };
    root.querySelectorAll('.s2-con-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveBtn('.s2-con-btn', btn);
        renderCon((btn as HTMLElement).dataset.con || 'insitu');
      });
    });
    renderCon('insitu');
  }
}

export interface RenderStep2Params {
  container: HTMLElement;
  lesson: Step2LessonHost;
  lang: Step2Lang;
  kind?: Step2LessonKind;
  hook?: Step2HookInfo | null;
  hookGuess?: string;
  quizBookmarkActive?: boolean;
  onReturnToQuiz?: () => void;
  exampleStepShown: number;
  quickCheckChoice: number | null;
  onChangeExampleStep: (nextStep: number) => void;
  onSelectQuickCheck: (idx: number) => void;
  onPlayClickSfx: () => void;
  onPlayCorrectSfx: () => void;
}

export function renderStep2Coach(params: RenderStep2Params): void {
  const {
    container,
    lesson,
    lang,
    kind,
    hook,
    hookGuess,
    quizBookmarkActive,
    onReturnToQuiz,
    exampleStepShown,
    quickCheckChoice,
    onChangeExampleStep,
    onSelectQuickCheck,
    onPlayClickSfx,
    onPlayCorrectSfx,
  } = params;

  const isEn = lang === 'en';
  const effectiveKind = kind || lesson.kind || 'quant';
  const isConceptLesson = effectiveKind === 'mech' || effectiveKind === 'desc';
  const ped = STEP2_PEDAGOGY[lesson.id];
  const ex = lesson.workedExample;
  const totalSteps = ex.steps.length;
  const shownCount = Math.max(1, Math.min(totalSteps, exampleStepShown || 1));

  const leftSectionTitle = isConceptLesson
    ? isEn
      ? 'Core Knowledge & How to Apply'
      : 'Kiến thức cốt lõi & Mẹo dùng'
    : isEn
    ? 'Core Formulas & When to Use Them'
    : 'Công thức cốt lõi & Mẹo dùng';

  const trimmedGuess = (hookGuess || '').trim();
  const hookBannerHtml = hook
    ? `
      <div class="bg-gradient-to-r from-amber-500/15 via-sky-500/10 to-emerald-500/10 border border-amber-400/45 rounded-2xl px-4 py-3 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-black uppercase tracking-wider text-amber-300">🔗 ${isEn ? 'Bridge from Step 1 Simulation' : 'Nối mạch từ Mô phỏng Bước 1'}</span>
          ${
            trimmedGuess
              ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">${isEn ? 'Your guess:' : 'Bạn đã đoán:'} ${escapeHtml(trimmedGuess)}</span>`
              : ''
          }
        </div>
        <div class="text-xs sm:text-sm font-semibold text-sky-200 leading-relaxed">${escapeHtml(hook.bridgeLine)}</div>
        <div class="text-xs sm:text-sm font-black text-white leading-snug">❓ ${escapeHtml(hook.question)}</div>
      </div>
    `
    : '';

  const formatFormulaLines = (expr: string): string => {
    return expr
      .split(/\s*\|\s*/)
      .map(
        (part) =>
          `<div class="font-mono text-sm sm:text-base font-bold text-emerald-300 tracking-tight tabular-nums">${escapeHtml(part)}</div>`
      )
      .join('');
  };

  const formulaCardsHtml = lesson.formulas
    .map((f, idx) => {
      const tip = ped?.formulaTips?.[idx];
      return `
        <div class="bg-slate-900/90 border border-white/10 rounded-2xl p-4 space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-sky-400">${escapeHtml(f.title)}</div>
          <div class="bg-slate-950/90 border border-white/10 rounded-xl px-3.5 py-2.5 space-y-1">
            ${formatFormulaLines(f.expr)}
          </div>
          ${
            tip
              ? `
            <div class="pt-1 space-y-1 text-xs leading-relaxed">
              <div class="text-slate-200"><strong class="text-amber-300">${isEn ? 'When to use:' : 'Khi nào dùng:'}</strong> ${escapeHtml(bt(tip.whenToUse, lang))}</div>
              <div class="text-slate-300"><strong class="text-emerald-300">${isEn ? 'Avoid traps:' : 'Mẹo tránh nhầm:'}</strong> ${escapeHtml(bt(tip.decodeTip, lang))}</div>
            </div>
          `
              : `<div class="text-xs text-slate-300">${escapeHtml(f.note)}</div>`
          }
        </div>
      `;
    })
    .join('');

  const givenChipsHtml = ped
    ? ped.given
        .map(
          (g) =>
            `<span class="inline-block bg-slate-950/90 border border-sky-400/25 rounded-lg px-2.5 py-1 text-xs font-bold text-sky-200 tabular-nums">${escapeHtml(bt(g, lang))}</span>`
        )
        .join('')
    : '';

  const stepCardsHtml = ex.steps
    .slice(0, shownCount)
    .map((rawStep, idx) => {
      const cleanBody = rawStep.replace(/^(Bước|Step)\s*\d+\s*:\s*/i, '');
      const meta = ped?.stepMeta?.[idx];
      return `
        <div class="bg-slate-950/85 border border-emerald-400/25 rounded-2xl p-3.5 space-y-1.5 animate-slide-up">
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="font-black text-emerald-400 uppercase tracking-wide">${isEn ? 'Step' : 'Bước'} ${idx + 1}${meta ? ` · ${escapeHtml(bt(meta.title, lang))}` : ''}</span>
            <span class="text-[11px] font-bold text-slate-500 tabular-nums">${idx + 1}/${totalSteps}</span>
          </div>
          <div class="text-sm font-bold text-white leading-relaxed tabular-nums">${escapeHtml(cleanBody)}</div>
          ${
            meta
              ? `<div class="text-xs text-slate-300 pt-1 border-t border-white/10"><span class="text-amber-300 font-bold">${isEn ? 'Why:' : 'Vì sao làm vậy:'}</span> ${escapeHtml(bt(meta.why, lang))}</div>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  const qc = ped?.quickCheck;
  const quickCheckHtml = qc
    ? `
      <div class="bg-slate-900/90 border border-sky-400/30 rounded-2xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-black uppercase tracking-wider text-sky-300">⚡ ${isEn ? '10-Second Understanding Check' : 'Kiểm tra hiểu bài trong 10 giây'}</span>
          <span class="text-[11px] font-bold text-slate-400">${isEn ? 'Practice only · 0 ❤️ penalty' : 'Tự thử sức · Không trừ ❤️'}</span>
        </div>
        <p class="text-xs sm:text-sm font-bold text-white leading-relaxed">${escapeHtml(bt(qc.prompt, lang))}</p>
        <div class="grid grid-cols-1 gap-2">
          ${qc.options
            .map((opt, idx) => {
              const isChosen = quickCheckChoice === idx;
              const isRight = idx === qc.answer;
              let cls =
                'bg-slate-950/90 hover:bg-slate-800 border-white/15 text-slate-100';
              if (quickCheckChoice !== null) {
                if (isRight) cls = 'bg-emerald-950/90 border-emerald-400 text-emerald-200';
                else if (isChosen) cls = 'bg-rose-950/90 border-rose-400 text-rose-200';
                else cls = 'bg-slate-950/60 border-white/10 text-slate-400';
              }
              return `
                <button type="button" data-qc-idx="${idx}" class="s2-qc-btn text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-2.5 ${cls}">
                  <span class="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[11px] font-black shrink-0">${String.fromCharCode(65 + idx)}</span>
                  <span>${escapeHtml(bt(opt, lang))}</span>
                </button>
              `;
            })
            .join('')}
        </div>
        ${
          quickCheckChoice !== null
            ? `<div class="text-xs font-bold p-2.5 rounded-xl ${
                quickCheckChoice === qc.answer
                  ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30'
                  : 'bg-amber-500/15 text-amber-200 border border-amber-400/30'
              }">${escapeHtml(bt(qc.explain, lang))}</div>`
            : ''
        }
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="mb-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-xs font-extrabold uppercase tracking-wider text-sky-400">${isEn ? 'Step 2/3 • Explain & Apply' : 'Bước 2/3 • Giải thích & Áp dụng'}</div>
          <h2 class="text-xl sm:text-2xl font-black text-white mt-0.5">${escapeHtml(lesson.shortTitle)}</h2>
        </div>
        ${
          quizBookmarkActive && onReturnToQuiz
            ? `<button type="button" id="step2TopReturnQuizBtn" class="duo-btn duo-btn-blue px-3.5 py-2 rounded-xl font-black text-xs uppercase shrink-0">↩ ${isEn ? 'Return to Quiz Question' : 'Quay lại câu Quiz đang làm'}</button>`
            : ''
        }
      </div>
      ${hookBannerHtml}
      ${
        ped
          ? `
        <div class="bg-slate-900/90 border border-amber-400/35 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-100 leading-relaxed">
          <span class="font-black text-amber-300">🧭 ${isEn ? 'Key Idea:' : 'Tóm gọn tư duy:'}</span>
          <span class="font-semibold">${escapeHtml(bt(ped.mentalMap, lang))}</span>
        </div>
      `
          : ''
      }
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left Column: Decoded Formulas / Core Knowledge + Live Sandbox -->
      <div class="lg:col-span-5 space-y-3.5">
        <div class="text-xs font-black uppercase tracking-wider text-slate-300">
          1. ${escapeHtml(leftSectionTitle)}
        </div>
        ${formulaCardsHtml}
        <div class="bg-slate-900/90 border border-sky-400/35 rounded-2xl p-4">
          ${renderInteractiveToolHtml(lesson.id, lang)}
        </div>
      </div>

      <!-- Right Column: Structured Worked Example + 10s Check -->
      <div class="lg:col-span-7 space-y-4">
        <div class="text-xs font-black uppercase tracking-wider text-slate-300">
          2. ${isEn ? 'Worked Example Breakdown' : 'Phân tích bài tập mẫu (Từ đề bài → Lời giải)'}
        </div>

        <div class="bg-slate-900/90 border border-white/15 rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="space-y-2.5">
            <div class="text-xs font-black uppercase tracking-wider text-amber-300">
              📝 ${isEn ? 'Problem Statement' : 'Đề bài mẫu'}
            </div>
            <p class="text-sm sm:text-base font-extrabold text-white leading-relaxed">${escapeHtml(ex.problem)}</p>
          </div>

          ${
            ped
              ? `
            <div class="bg-slate-950/75 border border-white/10 rounded-xl p-3.5 space-y-2 text-xs">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-black text-sky-300 mr-1">📥 ${isEn ? 'Given:' : 'Đề cho:'}</span>
                ${givenChipsHtml}
              </div>
              <div class="text-slate-200"><span class="font-black text-emerald-300">🎯 ${isEn ? 'Find:' : 'Cần tìm:'}</span> ${escapeHtml(bt(ped.ask, lang))}</div>
              <div class="text-slate-200"><span class="font-black text-amber-300">🗺️ ${isEn ? 'Plan:' : 'Hướng giải:'}</span> ${escapeHtml(bt(ped.strategy, lang))}</div>
            </div>
          `
              : ''
          }

          <div class="space-y-2.5">
            ${stepCardsHtml}
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            ${
              shownCount < totalSteps
                ? `
              <button type="button" id="revealNextStepBtn" class="duo-btn duo-btn-blue px-4 py-2 rounded-xl font-black text-xs uppercase whitespace-nowrap shrink-0">
                ${isEn ? 'Next step' : 'Xem bước tiếp'} (${shownCount}/${totalSteps}) →
              </button>
              <button type="button" id="revealAllStepsBtn" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-xs font-bold text-slate-200 cursor-pointer whitespace-nowrap shrink-0">
                ${isEn ? 'Show all steps' : 'Hiện hết các bước'}
              </button>
            `
                : `
              <div class="flex-1 text-xs font-extrabold text-emerald-400">
                ✓ ${isEn ? 'Full walkthrough revealed!' : 'Đã xem trọn vẹn lộ trình giải!'}
              </div>
              <button type="button" id="resetStepsBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-xs font-bold text-slate-300 cursor-pointer whitespace-nowrap shrink-0">
                ↺ ${isEn ? 'Step from 1' : 'Xem lại từ Bước 1'}
              </button>
            `
            }
          </div>
        </div>

        ${quickCheckHtml}
      </div>
    </div>
  `;

  bindInteractiveTool(container, lesson.id, lang);

  container.querySelector('#revealNextStepBtn')?.addEventListener('click', () => {
    onPlayClickSfx();
    onChangeExampleStep(Math.min(totalSteps, shownCount + 1));
  });
  container.querySelector('#revealAllStepsBtn')?.addEventListener('click', () => {
    onPlayClickSfx();
    onChangeExampleStep(totalSteps);
  });
  container.querySelector('#resetStepsBtn')?.addEventListener('click', () => {
    onPlayClickSfx();
    onChangeExampleStep(1);
  });
  container.querySelectorAll('.s2-qc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number((btn as HTMLElement).dataset.qcIdx);
      if (Number.isNaN(idx)) return;
      if (qc && idx === qc.answer) onPlayCorrectSfx();
      else onPlayClickSfx();
      onSelectQuickCheck(idx);
    });
  });
  if (onReturnToQuiz) {
    container.querySelector('#step2TopReturnQuizBtn')?.addEventListener('click', onReturnToQuiz);
  }
}

declare global {
  interface Window {
    RENDER_STEP2_COACH?: (params: RenderStep2Params) => void;
  }
}

window.RENDER_STEP2_COACH = renderStep2Coach;

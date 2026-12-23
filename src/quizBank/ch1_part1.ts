import type { LessonQuizBankMap } from './types';

export const CH1_PART1_QUIZZES: LessonQuizBankMap = {
  l1_1: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Đơn phân cấu tạo nên phân tử DNA là gì?',
        en: 'What are the building-block monomers of a DNA molecule?',
      },
      options: {
        vi: ['Nucleotide', 'Amino acid', 'Monosaccharide', 'Ribonucleotide'],
        en: ['Nucleotides', 'Amino acids', 'Monosaccharides', 'Ribonucleotides'],
      },
      answer: 0,
      explain: {
        vi: 'DNA là đại phân tử sinh học cấu tạo theo nguyên tắc đa phân, đơn phân là 4 loại nucleotide: A, T, G, C.',
        en: 'DNA is a biological polymer built from 4 types of nucleotide monomers: A, T, G, and C.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Bốn loại base nitrogen cấu tạo nên các nucleotide của phân tử DNA là:',
        en: 'Which four nitrogenous bases make up DNA nucleotides?',
      },
      options: {
        vi: ['A, U, G, C', 'A, T, G, C', 'A, T, U, C', 'T, U, G, C'],
        en: ['A, U, G, C', 'A, T, G, C', 'A, T, U, C', 'T, U, G, C'],
      },
      answer: 1,
      explain: {
        vi: 'DNA chứa 4 loại base là Adenine (A), Thymine (T), Guanine (G) và Cytosine (C); Uracil (U) chỉ có ở RNA.',
        en: 'DNA contains Adenine (A), Thymine (T), Guanine (G), and Cytosine (C); Uracil (U) is found in RNA.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Theo nguyên tắc bổ sung trong phân tử DNA mạch kép, cặp nucleotide nào liên kết với nhau bằng 2 liên kết Hydrogen?',
        en: 'By complementary base pairing in double-stranded DNA, which base pair is joined by 2 Hydrogen bonds?',
      },
      options: {
        vi: ['G và C', 'A và G', 'A và T', 'T và C'],
        en: ['G and C', 'A and G', 'A and T', 'T and C'],
      },
      answer: 2,
      explain: {
        vi: 'A liên kết với T bằng 2 liên kết Hydrogen (A=T), còn G liên kết với C bằng 3 liên kết Hydrogen (G≡C).',
        en: 'A pairs with T via 2 Hydrogen bonds (A=T), whereas G pairs with C via 3 Hydrogen bonds (G≡C).',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Enzyme nào làm nhiệm vụ cắt đứt các liên kết Hydrogen để tháo xoắn và tách hai mạch DNA tại chạc chữ Y?',
        en: 'Which enzyme breaks Hydrogen bonds to unwind and separate the two DNA strands at the replication fork?',
      },
      options: {
        vi: ['DNA ligase', 'Helicase', 'RNA polymerase', 'Restrictase'],
        en: ['DNA ligase', 'Helicase', 'RNA polymerase', 'Restrictase'],
      },
      answer: 1,
      explain: {
        vi: 'Enzyme Helicase trượt dọc DNA, cắt đứt các liên kết Hydrogen giữa hai mạch để tách thành hai mạch khuôn.',
        en: 'Helicase breaks Hydrogen bonds between the two strands to unwind the double helix into template strands.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Enzyme DNA polymerase luôn tổng hợp mạch polynucleotide mới theo chiều nào?',
        en: 'In which direction does DNA polymerase always synthesize a new polynucleotide strand?',
      },
      options: {
        vi: ['Từ 3\' đến 5\'', 'Từ 5\' đến 3\'', 'Theo cả hai chiều 3\'→5\' và 5\'→3\'', 'Ngẫu nhiên tùy loại tế bào'],
        en: ['3\' to 5\'', '5\' to 3\'', 'Both 3\'→5\' and 5\'→3\'', 'Randomly depending on cell type'],
      },
      answer: 1,
      explain: {
        vi: 'DNA polymerase chỉ có thể gắn thêm nucleotide tự do vào đầu 3\'-OH tự do nên luôn tổng hợp mạch mới theo chiều 5\'→3\'.',
        en: 'DNA polymerase can only add nucleotides to a free 3\'-OH end, so synthesis always proceeds 5\'→3\'.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Chiều dài của một cặp nucleotide trong phân tử DNA chuẩn (dạng B) là bao nhiêu?',
        en: 'What is the length (rise) of one base pair along a standard B-form DNA helix?',
      },
      options: {
        vi: ['3,4 Å', '34 Å', '20 Å', '1,7 Å'],
        en: ['3.4 Å', '34 Å', '20 Å', '1.7 Å'],
      },
      answer: 0,
      explain: {
        vi: 'Mỗi bậc (1 cặp nucleotide) dài 3,4 Å; 1 chu kỳ xoắn gồm 10 cặp nucleotide dài 34 Å.',
        en: 'Each base pair rises 3.4 Å along the helix axis; one full turn of 10 base pairs spans 34 Å.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Enzyme nào chịu trách nhiệm nối liền các đoạn Okazaki trên mạch tổng hợp gián đoạn?',
        en: 'Which enzyme seals the gaps between Okazaki fragments on the lagging strand?',
      },
      options: {
        vi: ['Helicase', 'DNA polymerase', 'DNA ligase', 'Amylase'],
        en: ['Helicase', 'DNA polymerase', 'DNA ligase', 'Amylase'],
      },
      answer: 2,
      explain: {
        vi: 'Enzyme DNA ligase tạo liên kết phosphodiester nối các đoạn Okazaki thành một mạch DNA liên tục.',
        en: 'DNA ligase forms phosphodiester bonds to join Okazaki fragments into one continuous strand.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Trên một đoạn DNA có chiều dài 340 Å, tổng số cặp nucleotide có trong đoạn DNA đó là bao nhiêu?',
        en: 'A DNA segment is 340 Å long. How many base pairs does it contain?',
      },
      options: {
        vi: ['50 cặp', '100 cặp', '200 cặp', '340 cặp'],
        en: ['50 pairs', '100 pairs', '200 pairs', '340 pairs'],
      },
      answer: 1,
      explain: {
        vi: 'Số cặp nucleotide = L / 3,4 = 340 / 3,4 = 100 cặp (tương ứng N = 200 nucleotide).',
        en: 'Base pairs = L / 3.4 = 340 / 3.4 = 100 base pairs (N = 200 nucleotides).',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Ý nghĩa của nguyên tắc "bán bảo toàn" trong tái bản DNA là gì?',
        en: 'What does "semi-conservative" DNA replication mean?',
      },
      options: {
        vi: ['Cả hai mạch mới đều được tổng hợp hoàn toàn mới', 'Mỗi DNA con gồm 1 mạch cũ của mẹ và 1 mạch mới tổng hợp', 'Chỉ 1 trong 2 DNA con giữ lại thông tin di truyền', 'DNA chỉ nhân đôi một nửa chiều dài'],
        en: ['Both strands in daughter DNA are brand new', 'Each daughter DNA has 1 parental strand and 1 newly synthesized strand', 'Only one daughter DNA retains genetic info', 'Only half the DNA length is copied'],
      },
      answer: 1,
      explain: {
        vi: 'Bán bảo toàn (giữ lại một nửa): mỗi phân tử DNA con mang 1 mạch gốc ban đầu và 1 mạch mới tổng hợp.',
        en: 'Semi-conservative means each daughter duplex keeps one original template strand paired with one new strand.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Một phân tử DNA mẹ thực hiện tái bản liên tiếp 3 lần sẽ tạo ra bao nhiêu phân tử DNA con?',
        en: 'A single parental DNA molecule replicates 3 consecutive times. How many daughter DNA molecules are formed?',
      },
      options: {
        vi: ['6', '8', '9', '16'],
        en: ['6', '8', '9', '16'],
      },
      answer: 1,
      explain: {
        vi: 'Sau k = 3 lần tái bản, số phân tử DNA con tạo thành là 2ᵏ = 2³ = 8 phân tử.',
        en: 'After k = 3 replications, total daughter DNA molecules = 2ᵏ = 2³ = 8.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Một phân tử DNA mạch kép có tỉ lệ nucleotide loại A chiếm 20% tổng số nucleotide. Tỉ lệ phần trăm nucleotide loại G là:',
        en: 'In a double-stranded DNA molecule, Adenine makes up 20% of all bases. What percentage is Guanine?',
      },
      options: {
        vi: ['20%', '30%', '40%', '80%'],
        en: ['20%', '30%', '40%', '80%'],
      },
      answer: 1,
      explain: {
        vi: 'Theo hệ quả nguyên tắc bổ sung: %A + %G = 50% → %G = 50% - 20% = 30%.',
        en: 'By Chargaff’s rule in dsDNA, %A + %G = 50%, so %G = 50% - 20% = 30%.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Trên một chạc chữ Y tái bản, vì sao có một mạch được tổng hợp liên tục còn mạch kia tổng hợp gián đoạn?',
        en: 'At a replication fork, why is one strand synthesized continuously while the other is made discontinuously?',
      },
      options: {
        vi: ['Vì hai mạch khuôn ngược chiều nhau trong khi DNA polymerase chỉ tổng hợp theo chiều 5\'→3\'', 'Vì DNA polymerase chỉ hoạt động ở sinh vật nhân thực', 'Vì mạch khuôn 3\'→5\' không có liên kết cộng hóa trị', 'Vì enzyme helicase chỉ tách một mạch tại mỗi thời điểm'],
        en: ['Because the two template strands are antiparallel while DNA polymerase only builds 5\'→3\'', 'Because DNA polymerase only works in eukaryotes', 'Because the 3\'→5\' template lacks covalent bonds', 'Because helicase only unwinds one strand at a time'],
      },
      answer: 0,
      explain: {
        vi: 'Hai mạch DNA mẹ đối song song (một mạch 3\'→5\', một mạch 5\'→3\'), còn DNA polymerase chỉ lắp mạch mới theo chiều 5\'→3\'.',
        en: 'The parental strands are antiparallel (3\'→5\' and 5\'→3\'), while DNA polymerase can only extend in the 5\'→3\' direction.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Trong cơ chế tái bản DNA ở sinh vật nhân sơ, enzyme nào tổng hợp các đoạn mồi RNA ngắn trước khi DNA polymerase kéo dài mạch mới?',
        en: 'During prokaryotic DNA replication, which enzyme synthesizes short RNA primers before DNA polymerase extends the strand?',
      },
      options: {
        vi: ['DNA ligase', 'RNA primase (enzyme tổng hợp mồi)', 'Helicase', 'Reverse transcriptase'],
        en: ['DNA ligase', 'RNA primase', 'Helicase', 'Reverse transcriptase'],
      },
      answer: 1,
      explain: {
        vi: 'DNA polymerase không thể tự khởi đầu mạch mới từ con số 0 mà cần đầu 3\'-OH của đoạn mồi RNA do RNA primase tạo ra.',
        en: 'DNA polymerase requires a free 3\'-OH end provided by an RNA primer synthesized by RNA primase.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Vi khuẩn sống ở suối nước nóng nhiệt độ cao (như Thermus aquaticus) thường có tỉ lệ cặp G-C trong DNA cao hơn hẳn vi khuẩn thông thường vì:',
        en: 'Thermophilic bacteria living in hot springs (like Thermus aquaticus) typically have higher G-C content in their DNA because:',
      },
      options: {
        vi: ['Cặp G-C có 3 liên kết Hydrogen nên bền vững nhiệt hơn cặp A-T (2 liên kết H)', 'Nucleotide G và C có khối lượng nhẹ hơn A và T', 'Cặp G-C không cần enzyme helicase để tháo xoắn', 'Cặp G-C giúp vi khuẩn quang hợp tốt hơn ở nhiệt độ cao'],
        en: ['G-C pairs have 3 Hydrogen bonds, making the helix more thermally stable than A-T pairs (2 H-bonds)', 'G and C weigh less than A and T', 'G-C pairs do not need helicase to unwind', 'G-C pairs boost photosynthesis at high temperatures'],
      },
      answer: 0,
      explain: {
        vi: 'Liên kết 3 Hydrogen giữa G và C đòi hỏi nhiều nhiệt năng hơn để tách mạch, giúp DNA không bị biến tính ở nhiệt độ cao.',
        en: 'The triple H-bond between G and C requires higher thermal energy to denature the double helix.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Sự khác biệt nổi bật về số đơn vị tái bản (replicon) giữa DNA vùng nhân của E. coli và DNA trong nhân tế bào người là:',
        en: 'What is a key difference in replication origins (replicons) between E. coli chromosomal DNA and human nuclear DNA?',
      },
      options: {
        vi: ['E. coli có 1 điểm khởi đầu tái bản; tế bào người có rất nhiều điểm khởi đầu trên mỗi NST', 'E. coli có nhiều điểm khởi đầu hơn người', 'Tế bào người không sử dụng DNA polymerase', 'E. coli tái bản theo kiểu bảo toàn hoàn toàn'],
        en: ['E. coli has a single origin of replication; human chromosomes have many origins', 'E. coli has more origins than humans', 'Human cells do not use DNA polymerase', 'E. coli replicates conservatively'],
      },
      answer: 0,
      explain: {
        vi: 'Hệ gene nhân thực rất dài nên cần nhiều điểm khởi đầu tái bản đồng thời để rút ngắn thời gian nhân đôi trong pha S.',
        en: 'Large eukaryotic chromosomes initiate replication at multiple origins simultaneously to complete S-phase quickly.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Trong kỹ thuật PCR (khuếch đại DNA trong ống nghiệm), bước tăng nhiệt độ lên ~95°C có vai trò thay thế cho enzyme nào trong tế bào sống?',
        en: 'In PCR (polymerase chain reaction), heating to ~95°C replaces the function of which cellular enzyme?',
      },
      options: {
        vi: ['DNA ligase', 'Helicase', 'RNA primase', 'DNA polymerase'],
        en: ['DNA ligase', 'Helicase', 'RNA primase', 'DNA polymerase'],
      },
      answer: 1,
      explain: {
        vi: 'Nhiệt độ ~95°C phá vỡ các liên kết Hydrogen giữa hai mạch DNA, thực hiện bước tách mạch tương tự enzyme Helicase.',
        en: 'Heating to ~95°C breaks Hydrogen bonds to denature the duplex, mimicking Helicase.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Một gene có chiều dài 5100 Å. Tổng số nucleotide của gene này là bao nhiêu?',
        en: 'A gene has a length of 5,100 Å. How many total nucleotides does it contain?',
      },
      options: {
        vi: ['1500', '3000', '2400', '1800'],
        en: ['1,500', '3,000', '2,400', '1,800'],
      },
      answer: 1,
      explain: {
        vi: 'N = (L / 3,4) × 2 = (5100 / 3,4) × 2 = 1500 × 2 = 3000 nucleotide.',
        en: 'N = (L / 3.4) × 2 = (5,100 / 3.4) × 2 = 1,500 × 2 = 3,000 nucleotides.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Nếu một phân tử DNA ban đầu có N = 2000 nucleotide tái bản 1 lần, số nucleotide tự do môi trường nội bào cần cung cấp là:',
        en: 'If a DNA molecule with N = 2,000 nucleotides replicates once, how many free nucleotides are required from the cell?',
      },
      options: {
        vi: ['1000', '2000', '4000', '3000'],
        en: ['1,000', '2,000', '4,000', '3,000'],
      },
      answer: 1,
      explain: {
        vi: 'N_mt = N × (2¹ - 1) = 2000 × 1 = 2000 nucleotide tự do (tạo 2 mạch mới có tổng cộng 2000 nu).',
        en: 'Free nucleotides needed = N × (2¹ - 1) = 2,000 × 1 = 2,000 nucleotides.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Trên một mạch đơn của đoạn DNA có trình tự: 5\' ATG-CCA-GGT 3\'. Trình tự của mạch bổ sung tương ứng (từ 3\' đến 5\') là:',
        en: 'One strand of DNA reads: 5\' ATG-CCA-GGT 3\'. What is the complementary strand sequence (3\' to 5\')?',
      },
      options: {
        vi: ['3\' TAC-GGT-CCA 5\'', '3\' UAC-GGU-CCA 5\'', '3\' ATG-CCA-GGT 5\'', '3\' CAT-GGT-CCA 5\''],
        en: ['3\' TAC-GGT-CCA 5\'', '3\' UAC-GGU-CCA 5\'', '3\' ATG-CCA-GGT 5\'', '3\' CAT-GGT-CCA 5\''],
      },
      answer: 0,
      explain: {
        vi: 'Theo nguyên tắc bổ sung của DNA (A-T, G-C), mạch đối diện chiều 3\'→5\' là 3\' TAC-GGT-CCA 5\'.',
        en: 'Using DNA base-pairing (A-T, G-C), the antiparallel complement is 3\' TAC-GGT-CCA 5\'.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Sau 5 lần tái bản liên tiếp từ 1 phân tử DNA ban đầu, có đúng bao nhiêu phân tử DNA con vẫn còn chứa 1 mạch của DNA mẹ ban đầu?',
        en: 'After 5 consecutive replications of 1 parental DNA molecule, how many daughter DNA molecules still contain 1 original parental strand?',
      },
      options: {
        vi: ['32 phân tử', '16 phân tử', '2 phân tử', '1 phân tử'],
        en: ['32 molecules', '16 molecules', '2 molecules', '1 molecule'],
      },
      answer: 2,
      explain: {
        vi: 'Hai mạch đơn ban đầu của DNA mẹ tách ra và đi vào đúng 2 phân tử DNA con riêng biệt, nên dù nhân đôi bao nhiêu lần vẫn luôn có đúng 2 phân tử chứa mạch cũ.',
        en: 'The two original parental strands segregate into 2 separate daughter duplexes, so exactly 2 molecules always retain an old strand.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene có chiều dài 3060 Å và có nucleotide loại A chiếm 30% tổng số nucleotide. Tổng số liên kết Hydrogen của gene này là:',
        en: 'A gene is 3,060 Å long and Adenine makes up 30% of its nucleotides. How many Hydrogen bonds does it contain?',
      },
      options: {
        vi: ['2160', '2340', '1800', '2520'],
        en: ['2,160', '2,340', '1,800', '2,520'],
      },
      answer: 0,
      explain: {
        vi: 'N = (3060 / 3,4) × 2 = 1800 nu. A = 30% × 1800 = 540; G = 900 - 540 = 360. Suy ra H = 2(540) + 3(360) = 1080 + 1080 = 2160.',
        en: 'N = (3,060 / 3.4) × 2 = 1,800. A = 540 (30%), G = 900 - 540 = 360. H = 2(540) + 3(360) = 2,160.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một phân tử DNA có tổng số 3000 nucleotide và tổng số liên kết Hydrogen là 3900. Tỉ lệ phần trăm nucleotide loại A của phân tử DNA này là:',
        en: 'A DNA molecule has 3,000 total nucleotides and 3,900 Hydrogen bonds. What is the percentage of Adenine (A)?',
      },
      options: {
        vi: ['30%', '20%', '25%', '15%'],
        en: ['30%', '20%', '25%', '15%'],
      },
      answer: 1,
      explain: {
        vi: 'Ta có 2A + 2G = 3000 và 2A + 3G = 3900 → G = 3900 - 3000 = 900; A = 1500 - 900 = 600. %A = 600 / 3000 = 20%.',
        en: '2A + 2G = 3,000 and 2A + 3G = 3,900 → G = 900, A = 600. %A = 600 / 3,000 = 20%.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một phân tử DNA có 2000 nucleotide với tỉ lệ A/G = 2/3. Số nucleotide từng loại A và G lần lượt là:',
        en: 'A DNA molecule has 2,000 nucleotides with ratio A/G = 2/3. What are the counts of A and G?',
      },
      options: {
        vi: ['A = 400; G = 600', 'A = 600; G = 400', 'A = 800; G = 1200', 'A = 450; G = 550'],
        en: ['A = 400; G = 600', 'A = 600; G = 400', 'A = 800; G = 1,200', 'A = 450; G = 550'],
      },
      answer: 0,
      explain: {
        vi: 'A + G = N/2 = 1000. Do A/G = 2/3 nên A = 1000 × (2/5) = 400; G = 1000 × (3/5) = 600.',
        en: 'A + G = N/2 = 1,000. With A/G = 2/3, A = 400 and G = 600.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một phân tử DNA chứa toàn N¹⁵ được nuôi trong môi trường chỉ có N¹⁴. Sau 4 thế hệ tái bản liên tiếp, số phân tử DNA hoàn toàn chỉ chứa N¹⁴ (cả 2 mạch đều mới) là:',
        en: 'One N¹⁵-labeled DNA molecule replicates 4 times in N¹⁴ medium. How many daughter DNA molecules contain ONLY N¹⁴ (both strands new)?',
      },
      options: {
        vi: ['16', '14', '30', '12'],
        en: ['16', '14', '30', '12'],
      },
      answer: 1,
      explain: {
        vi: 'Tổng số DNA con = 2⁴ = 16. Trong đó có 2 phân tử lai (1 mạch N¹⁵ + 1 mạch N¹⁴), còn lại 16 - 2 = 14 phân tử hoàn toàn chỉ chứa N¹⁴.',
        en: 'Total daughter DNA = 2⁴ = 16. Exactly 2 are hybrid (N¹⁵/N¹⁴), leaving 16 - 2 = 14 purely N¹⁴ molecules.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Trên mạch 1 của một đoạn gene có A₁ = 150, T₁ = 250, G₁ = 350, C₁ = 250. Số liên kết Hydrogen của cả đoạn gene này là:',
        en: 'On strand 1 of a gene: A₁ = 150, T₁ = 250, G₁ = 350, C₁ = 250. How many Hydrogen bonds are in the double-stranded gene?',
      },
      options: {
        vi: ['2400', '2600', '2800', '2200'],
        en: ['2,400', '2,600', '2,800', '2,200'],
      },
      answer: 1,
      explain: {
        vi: 'A = A₁ + T₁ = 150 + 250 = 400; G = G₁ + C₁ = 350 + 250 = 600. Vậy H = 2(400) + 3(600) = 800 + 1800 = 2600.',
        en: 'A = A₁ + T₁ = 400; G = G₁ + C₁ = 600. Therefore H = 2(400) + 3(600) = 2,600.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene có A = 600 và G = 900 thực hiện tái bản liên tiếp 3 lần. Tổng số nucleotide loại G tự do môi trường nội bào đã cung cấp là:',
        en: 'A gene with A = 600 and G = 900 replicates 3 consecutive times. How many free G nucleotides must the environment supply?',
      },
      options: {
        vi: ['7200', '6300', '5400', '2700'],
        en: ['7,200', '6,300', '5,400', '2,700'],
      },
      answer: 1,
      explain: {
        vi: 'G_mt = G × (2ᵏ - 1) = 900 × (2³ - 1) = 900 × 7 = 6300 nucleotide.',
        en: 'Free G supplied = G × (2ᵏ - 1) = 900 × (2³ - 1) = 900 × 7 = 6,300.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một phân tử DNA có tỉ lệ (A + T) / (G + C) = 1,5. Tỉ lệ phần trăm nucleotide loại G trong phân tử DNA đó là:',
        en: 'A DNA molecule has a base ratio (A + T) / (G + C) = 1.5. What is the percentage of Guanine (G)?',
      },
      options: {
        vi: ['30%', '20%', '40%', '15%'],
        en: ['30%', '20%', '40%', '15%'],
      },
      answer: 1,
      explain: {
        vi: 'Vì A = T và G = C nên A/G = 1,5 = 3/2. Mà %A + %G = 50% → %G = 50% × (2/5) = 20%.',
        en: 'Since A=T and G=C, A/G = 1.5 = 3/2. With %A + %G = 50%, %G = 50% × (2/5) = 20%.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Quá trình tái bản của 1 gene dài 4080 Å diễn ra 2 lần liên tiếp. Tổng số liên kết Hydrogen đã bị phá vỡ trong suốt 2 lần tái bản này là:',
        en: 'A gene 4,080 Å long with 2,800 H-bonds replicates twice. How many total Hydrogen bonds are broken across both replication rounds?',
      },
      options: {
        vi: ['2800 (nếu H = 2800)', '8400 (nếu H = 2800)', '5600 (nếu H = 2800)', '11200 (nếu H = 2800)'],
        en: ['2,800 (if H = 2,800)', '8,400 (if H = 2,800)', '5,600 (if H = 2,800)', '11,200 (if H = 2,800)'],
      },
      answer: 1,
      explain: {
        vi: 'Lần 1 phá vỡ H liên kết (tạo 2 phân tử). Lần 2 cả 2 phân tử cùng tách mạch nên phá vỡ 2H liên kết. Tổng cộng H_phá vỡ = H × (2² - 1) = 3 × 2800 = 8400.',
        en: 'Round 1 breaks H bonds; round 2 breaks 2H bonds. Total H-bonds broken = H × (2² - 1) = 3 × 2,800 = 8,400.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Xét 1 đoạn DNA có 120 chu kỳ xoắn. Nếu trên mạch 1 có A₁ = 200 và T₁ = 400 thì số lượng mỗi loại G và C của đoạn DNA là:',
        en: 'A DNA segment has 120 helical turns. On strand 1, A₁ = 200 and T₁ = 400. How many G and C nucleotides are in the whole DNA segment?',
      },
      options: {
        vi: ['G = C = 600', 'G = C = 1200', 'G = C = 300', 'G = C = 900'],
        en: ['G = C = 600', 'G = C = 1,200', 'G = C = 300', 'G = C = 900'],
      },
      answer: 0,
      explain: {
        vi: '120 chu kỳ × 20 nu/chu kỳ = 2400 nu → N/2 = 1200. A = A₁ + T₁ = 600 → G = C = 1200 - 600 = 600.',
        en: '120 turns × 20 nt/turn = 2,400 nt → N/2 = 1,200. A = A₁ + T₁ = 600 → G = C = 1,200 - 600 = 600.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Thực tiễn • Khó', en: 'Practical • Hard' },
      q: {
        vi: 'Trong mô hình thí nghiệm Meselson & Stahl, sau 2 thế hệ chuyển vi khuẩn từ môi trường N¹⁵ sang môi trường N¹⁴ rồi đem ly tâm, ống nghiệm sẽ xuất hiện các băng DNA nào?',
        en: 'In the Meselson & Stahl experiment, after 2 generations following transfer from N¹⁵ to N¹⁴ medium, which DNA bands appear after centrifugation?',
      },
      options: {
        vi: ['50% băng trung gian (N¹⁵-N¹⁴) và 50% băng nhẹ (N¹⁴-N¹⁴)', '100% băng trung gian (N¹⁵-N¹⁴)', '25% băng nặng, 50% băng trung gian, 25% băng nhẹ', '25% băng trung gian và 75% băng nhẹ'],
        en: ['50% intermediate band (N¹⁵-N¹⁴) and 50% light band (N¹⁴-N¹⁴)', '100% intermediate band (N¹⁵-N¹⁴)', '25% heavy, 50% intermediate, 25% light', '25% intermediate and 75% light'],
      },
      answer: 0,
      explain: {
        vi: 'Sau 2 thế hệ tạo 4 DNA con: 2 phân tử lai N¹⁵-N¹⁴ (50%) và 2 phân tử nhẹ hoàn toàn N¹⁴-N¹⁴ (50%).',
        en: 'After 2 generations there are 4 DNA molecules: 2 hybrid N¹⁵-N¹⁴ (50%) and 2 light N¹⁴-N¹⁴ (50%).',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene có tổng số 2400 nucleotide, trong đó A = 20% tổng số nucleotide. Gene này tái bản liên tiếp 3 lần. Tổng số nucleotide loại G tự do môi trường cần cung cấp là bao nhiêu?',
        en: 'A gene has 2,400 nucleotides with A = 20%. It replicates 3 consecutive times. How many free Guanine (G) nucleotides are needed?',
      },
      accept: ['5040'],
      unitHint: { vi: 'nucleotide G', en: 'G nucleotides' },
      explain: {
        vi: 'A = 20% × 2400 = 480 → G = 2400/2 - 480 = 720. Sau k = 3 lần tái bản, G_mt = 720 × (2³ - 1) = 720 × 7 = 5040.',
        en: 'A = 20% × 2,400 = 480 → G = 1,200 - 480 = 720. After k = 3 cycles, free G = 720 × (2³ - 1) = 5,040.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Có 3 phân tử DNA ban đầu chứa hoàn toàn N¹⁵ cùng thực hiện tái bản liên tiếp 4 lần trong môi trường chỉ chứa N¹⁴. Tổng số phân tử DNA con chứa hoàn toàn N¹⁴ (không còn mạch N¹⁵) thu được là bao nhiêu?',
        en: 'Three N¹⁵-only DNA molecules replicate 4 consecutive times in N¹⁴ medium. How many daughter DNA molecules contain ONLY N¹⁴ strands?',
      },
      accept: ['42'],
      unitHint: { vi: 'phân tử DNA', en: 'DNA molecules' },
      explain: {
        vi: 'Tổng số DNA con = 3 × 2⁴ = 48 phân tử. Mỗi DNA ban đầu giữ 2 mạch N¹⁵ đi vào 2 phân tử lai, nên tổng có 3 × 2 = 6 phân tử lai. Số phân tử thuần N¹⁴ = 48 - 6 = 42.',
        en: 'Total daughter DNA = 3 × 2⁴ = 48. Each original molecule yields 2 hybrid duplexes (6 total), leaving 48 - 6 = 42 purely N¹⁴ molecules.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene có chiều dài 5100 Å và tổng số liên kết Hydrogen là 3600. Số nucleotide loại A của gene này là bao nhiêu?',
        en: 'A gene is 5,100 Å long and has 3,600 Hydrogen bonds. How many Adenine (A) nucleotides does this gene have?',
      },
      accept: ['900'],
      unitHint: { vi: 'nucleotide A', en: 'A nucleotides' },
      explain: {
        vi: 'N = (5100 / 3,4) × 2 = 3000 → 2A + 2G = 3000. Kết hợp 2A + 3G = 3600 → G = 600, suy ra A = 1500 - 600 = 900.',
        en: 'N = 3,000 → 2A + 2G = 3,000. With 2A + 3G = 3,600 → G = 600, so A = 1,500 - 600 = 900.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene thực hiện tái bản k lần liên tiếp tạo ra 16 phân tử DNA con, môi trường đã cung cấp tổng cộng 6000 nucleotide loại A và 9000 nucleotide loại G. Tổng số nucleotide (N) của 1 phân tử gene ban đầu là bao nhiêu?',
        en: 'A gene replicates k times to yield 16 daughter DNA molecules, consuming 6,000 free A and 9,000 free G from the medium. What is the total nucleotide count (N) of the original gene?',
      },
      accept: ['2000'],
      unitHint: { vi: 'nucleotide', en: 'nucleotides' },
      explain: {
        vi: '2ᵏ = 16 → 2ᵏ - 1 = 15. A = 6000 / 15 = 400; G = 9000 / 15 = 600. Tổng N = 2(A + G) = 2(400 + 600) = 2000.',
        en: '2ᵏ = 16 → 2ᵏ - 1 = 15. A = 6,000 / 15 = 400; G = 9,000 / 15 = 600. Total N = 2(400 + 600) = 2,000.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một bạn tính số nucleotide tự do môi trường cần cung cấp cho 1 gene có N = 2000 nu tái bản 4 lần. Hãy chọn 1 BƯỚC SAI trong lời giải sau:',
        en: 'A student calculates the free nucleotides needed when a gene (N = 2,000) replicates 4 times. Spot the ONE FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Tổng số phân tử DNA con tạo thành sau 4 lần tái bản là 2⁴ = 16 phân tử.',
          'Bước 2: Tổng số nucleotide có trong 16 phân tử DNA con là 16 × 2000 = 32.000 nucleotide.',
          'Bước 3: Vì DNA mẹ có 2000 nucleotide nên số nucleotide môi trường cung cấp bằng 2⁴⁻¹ × 2000 = 16.000 nucleotide.',
          'Bước 4: Thực tế nếu trừ đúng 1 phân tử DNA mẹ ban đầu, môi trường phải cung cấp 32.000 - 2000 = 30.000 nucleotide.',
        ],
        en: [
          'Step 1: Total daughter DNA molecules after 4 cycles = 2⁴ = 16.',
          'Step 2: Total nucleotides across all 16 daughter molecules = 16 × 2,000 = 32,000 nt.',
          'Step 3: Because of the parental DNA, free nucleotides supplied equal 2⁴⁻¹ × 2,000 = 16,000 nt.',
          'Step 4: Subtracting the 1 original parental molecule yields 32,000 - 2,000 = 30,000 nt.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai công thức! Số nucleotide môi trường cung cấp phải là N × (2ᵏ - 1) = 2000 × 15 = 30.000, không phải N × 2ᵏ⁻¹.',
        en: 'Step 3 uses the wrong formula! Free nucleotides = N × (2ᵏ - 1) = 2,000 × 15 = 30,000, not N × 2ᵏ⁻¹.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Khi giải thích cơ chế tổng hợp mạch mới tại chạc chữ Y, học sinh nêu 4 nhận định. Chọn bước có NỘI DUNG SAI:',
        en: 'A student wrote 4 statements explaining synthesis at a replication fork. Select the ONE INCORRECT step:',
      },
      steps: {
        vi: [
          'Bước 1: Helicase tách hai mạch khuôn đối song song (một mạch 3\'→5\' và một mạch 5\'→3\').',
          'Bước 2: Trên mạch khuôn 3\'→5\', DNA polymerase tổng hợp liên tục mạch mới theo chiều 5\'→3\'.',
          'Bước 3: Trên mạch khuôn 5\'→3\', DNA polymerase đảo chiều để tổng hợp liên tục mạch mới theo chiều 3\'→5\'.',
          'Bước 4: Các đoạn Okazaki trên mạch gián đoạn được enzyme DNA ligase nối lại thành mạch hoàn chỉnh.',
        ],
        en: [
          'Step 1: Helicase unwinds the two antiparallel template strands (3\'→5\' and 5\'→3\').',
          'Step 2: On the 3\'→5\' template, DNA polymerase synthesizes the leading strand continuously 5\'→3\'.',
          'Step 3: On the 5\'→3\' template, DNA polymerase reverses direction to build continuously 3\'→5\'.',
          'Step 4: Okazaki fragments on the lagging strand are sealed by DNA ligase.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! DNA polymerase KHÔNG bao giờ tổng hợp theo chiều 3\'→5\'; nó vẫn tổng hợp từng đoạn Okazaki theo chiều 5\'→3\' ngược chiều tháo xoắn.',
        en: 'Step 3 is wrong! DNA polymerase NEVER synthesizes 3\'→5\'; it builds short Okazaki fragments 5\'→3\' away from the fork.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Một vi khuẩn E. coli có DNA hoàn toàn chứa N¹⁵ được chuyển sang nuôi trong môi trường N¹⁴ qua 3 thế hệ, sau đó chuyển toàn bộ các tế bào sang môi trường N¹⁵ thêm 2 thế hệ nữa. Kết thúc thí nghiệm, có bao nhiêu phân tử DNA mang cả 1 mạch N¹⁵ và 1 mạch N¹⁴?',
        en: 'An N¹⁵-labeled E. coli DNA replicates for 3 generations in N¹⁴ medium, then all cells are shifted to N¹⁵ medium for 2 more generations. How many hybrid (N¹⁵/N¹⁴) DNA molecules exist at the end?',
      },
      options: {
        vi: ['2 phân tử', '14 phân tử', '16 phân tử', '18 phân tử'],
        en: ['2 molecules', '14 molecules', '16 molecules', '18 molecules'],
      },
      answer: 1,
      explain: {
        vi: 'Sau 3 thế hệ ở N¹⁴: tạo 8 DNA (tổng 16 mạch gồm 2 mạch N¹⁵ cũ và 14 mạch N¹⁴). Khi chuyển sang N¹⁵ thêm 2 thế hệ, mỗi trong 14 mạch N¹⁴ luôn bắt cặp với mạch mới N¹⁵ nên tạo đúng 14 phân tử lai N¹⁵-N¹⁴ (còn 2 mạch N¹⁵ cũ kết hợp N¹⁵ mới thành 2 phân tử nặng).',
        en: 'After 3 gen in N¹⁴: 16 strands total (2 N¹⁵, 14 N¹⁴). In 2 more gen in N¹⁵, all 14 N¹⁴ strands pair with newly made N¹⁵ strands → exactly 14 hybrid (N¹⁵/N¹⁴) molecules.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trên mạch 1 của một phân tử DNA dài 3400 Å có tỉ lệ các nucleotide A₁ : T₁ : G₁ : C₁ = 1 : 2 : 3 : 4. Số liên kết Hydrogen của phân tử DNA này là:',
        en: 'A DNA segment 3,400 Å long has base ratios on strand 1 of A₁ : T₁ : G₁ : C₁ = 1 : 2 : 3 : 4. How many Hydrogen bonds does the duplex have?',
      },
      options: {
        vi: ['2700', '2400', '2600', '2800'],
        en: ['2,700', '2,400', '2,600', '2,800'],
      },
      answer: 0,
      explain: {
        vi: 'N = (3400/3,4)×2 = 2000 → mỗi mạch 1000 nu. Tỉ lệ 1:2:3:4 (tổng 10 phần) → A₁=100, T₁=200, G₁=300, C₁=400. Suy ra A=300, G=700 → H = 2(300) + 3(700) = 2700.',
        en: 'N = 2,000 → 1,000 nt/strand. Ratio 1:2:3:4 gives A₁=100, T₁=200, G₁=300, C₁=400 → A=300, G=700 → H = 2(300) + 3(700) = 2,700.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Một nhiễm sắc thể sinh vật nhân thực có tổng chiều dài DNA chứa 150.000 cặp nucleotide. Nếu tốc độ trượt của mỗi chạc chữ Y là 50 cặp nu/giây và mỗi đơn vị tái bản có 2 chạc chữ Y đi ngược chiều nhau, cần tối thiểu bao nhiêu đơn vị tái bản hoạt động đồng thời để nhân đôi xong NST này trong 10 giây?',
        en: 'A eukaryotic chromosome has 150,000 bp. Each replication fork moves at 50 bp/s (2 forks per replicon). What is the minimum number of simultaneous replicons needed to copy it in 10 seconds?',
      },
      options: {
        vi: ['150 đơn vị tái bản', '300 đơn vị tái bản', '75 đơn vị tái bản', '100 đơn vị tái bản'],
        en: ['150 replicons', '300 replicons', '75 replicons', '100 replicons'],
      },
      answer: 0,
      explain: {
        vi: 'Mỗi đơn vị tái bản có 2 chạc → tổng tốc độ = 2 × 50 = 100 cặp nu/giây. Trong 10 giây, 1 đơn vị sao chép được 100 × 10 = 1000 cặp nu. Số đơn vị tối thiểu = 150.000 / 1000 = 150.',
        en: 'Each replicon has 2 forks → 100 bp/s → 1,000 bp in 10 s. Minimum replicons = 150,000 / 1,000 = 150.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trong cơ chế tái bản DNA ở sinh vật nhân thực, hiện tượng "đầu mút NST bị ngắn dần sau mỗi lần phân bào" ở các tế bào sinh dưỡng xảy ra chủ yếu vì:',
        en: 'In eukaryotic somatic cells, why do chromosome ends (telomeres) shorten slightly after each cell division?',
      },
      options: {
        vi: ['Khi loại bỏ đoạn mồi RNA cuối cùng ở đầu 5\' của mạch tổng hợp gián đoạn, DNA polymerase không thể lấp đầy khoảng trống ở đầu mút nếu thiếu telomerase', 'Enzyme helicase cắt nhầm đoạn telomere', 'Mạch dẫn đầu bị đứt gãy ở đầu 3\'', 'DNA ligase phá hủy các cặp G-C ở hai đầu NST'],
        en: ['When the terminal 5\' RNA primer on the lagging strand is removed, DNA polymerase cannot fill the gap without telomerase', 'Helicase accidentally trims telomeres', 'The leading strand breaks at its 3\' end', 'DNA ligase degrades G-C pairs at chromosome tips'],
      },
      answer: 0,
      explain: {
        vi: 'Vì DNA polymerase chỉ thêm nucleotide vào đầu 3\'-OH, khoảng trống sau khi tháo bỏ đoạn mồi RNA ở đầu 5\' tận cùng của mạch gián đoạn không thể lấp đầy nếu không có enzyme telomerase.',
        en: 'Because DNA polymerase needs an upstream 3\'-OH, removing the final 5\' RNA primer on the lagging strand leaves a gap unless telomerase is active.',
      },
    },
  ],

  l1_2: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Quá trình tổng hợp phân tử RNA dựa trên mạch khuôn DNA được gọi là gì?',
        en: 'What is the process of synthesizing an RNA molecule using a DNA template called?',
      },
      options: {
        vi: ['Tái bản', 'Phiên mã', 'Dịch mã', 'Biến nạp'],
        en: ['Replication', 'Transcription', 'Translation', 'Transformation'],
      },
      answer: 1,
      explain: {
        vi: 'Phiên mã là quá trình truyền thông tin di truyền từ DNA mạch kép sang phân tử RNA mạch đơn.',
        en: 'Transcription is the synthesis of single-stranded RNA from a DNA template strand.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Trong quá trình phiên mã, loại nucleotide nào trên mạch khuôn DNA bắt cặp bổ sung với U (Uracil) của môi trường?',
        en: 'During transcription, which nucleotide on the DNA template strand pairs with Uracil (U) in RNA?',
      },
      options: {
        vi: ['T (Thymine)', 'A (Adenine)', 'G (Guanine)', 'C (Cytosine)'],
        en: ['T (Thymine)', 'A (Adenine)', 'G (Guanine)', 'C (Cytosine)'],
      },
      answer: 1,
      explain: {
        vi: 'Trong phiên mã, nguyên tắc bổ sung là A_gốc → U, T_gốc → A, G_gốc → C, C_gốc → G.',
        en: 'During transcription, DNA A pairs with RNA U (A→U, T→A, G→C, C→G).',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Enzyme chính xúc tác cho quá trình phiên mã tổng hợp mRNA là:',
        en: 'Which enzyme primarily catalyzes mRNA synthesis during transcription?',
      },
      options: {
        vi: ['DNA polymerase', 'RNA polymerase', 'DNA ligase', 'Helicase'],
        en: ['DNA polymerase', 'RNA polymerase', 'DNA ligase', 'Helicase'],
      },
      answer: 1,
      explain: {
        vi: 'RNA polymerase vừa tháo xoắn cục bộ DNA vừa lắp ghép các ribonucleotide tạo mRNA theo chiều 5\'→3\'.',
        en: 'RNA polymerase locally unwinds DNA and polymerizes ribonucleotides 5\'→3\' to form RNA.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Bộ ba mở đầu trên phân tử mRNA (quy định amino acid Methionine ở sinh vật nhân thực) là:',
        en: 'What is the start codon on mRNA (encoding Methionine in eukaryotes)?',
      },
      options: {
        vi: ['5\'UAA3\'', '5\'AUG3\'', '5\'UGA3\'', '5\'UAG3\''],
        en: ['5\'UAA3\'', '5\'AUG3\'', '5\'UGA3\'', '5\'UAG3\''],
      },
      answer: 1,
      explain: {
        vi: '5\'AUG3\' là codon mở đầu dịch mã; ba bộ ba 5\'UAA3\', 5\'UAG3\', 5\'UGA3\' là các bộ ba kết thúc.',
        en: '5\'AUG3\' is the start codon; 5\'UAA3\', 5\'UAG3\', and 5\'UGA3\' are stop codons.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Bộ ba nào sau đây KHÔNG phải là bộ ba kết thúc trên mRNA?',
        en: 'Which of the following is NOT a stop codon on mRNA?',
      },
      options: {
        vi: ['5\'UAA3\'', '5\'UAG3\'', '5\'UGA3\'', '5\'UGG3\''],
        en: ['5\'UAA3\'', '5\'UAG3\'', '5\'UGA3\'', '5\'UGG3\''],
      },
      answer: 3,
      explain: {
        vi: '5\'UGG3\' mã hóa amino acid Tryptophan (Trp); 3 bộ ba kết thúc là UAA, UAG, UGA.',
        en: '5\'UGG3\' encodes Tryptophan (Trp); the three stop codons are UAA, UAG, and UGA.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Phân tử nào đóng vai trò "người phiên dịch" mang amino acid đến ribosome khớp với codon trên mRNA?',
        en: 'Which molecule acts as the adapter bringing specific amino acids to the ribosome to match mRNA codons?',
      },
      options: {
        vi: ['mRNA', 'rRNA', 'tRNA', 'DNA'],
        en: ['mRNA', 'rRNA', 'tRNA', 'DNA'],
      },
      answer: 2,
      explain: {
        vi: 'tRNA (RNA vận chuyển) có bộ ba đối mã (anticodon) khớp bổ sung với codon trên mRNA và mang amino acid tương ứng.',
        en: 'tRNA carries a specific amino acid and uses its anticodon to base-pair with the matching mRNA codon.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Quá trình dịch mã tổng hợp chuỗi polypeptide diễn ra ở vị trí nào trong tế bào nhân thực?',
        en: 'Where in a eukaryotic cell does translation (polypeptide synthesis) take place?',
      },
      options: {
        vi: ['Trong nhân tế bào', 'Tại ribosome trong tế bào chất', 'Bên trong bộ máy Golgi', 'Trong không bào'],
        en: ['Inside the nucleus', 'At ribosomes in the cytoplasm', 'Inside the Golgi apparatus', 'Inside the vacuole'],
      },
      answer: 1,
      explain: {
        vi: 'Phiên mã diễn ra trong nhân, sau đó mRNA ra tế bào chất để ribosome thực hiện dịch mã.',
        en: 'Transcription occurs in the nucleus, and mRNA moves to cytoplasmic ribosomes for translation.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Mã di truyền là mã bộ ba nghĩa là:',
        en: 'Saying the genetic code is a triplet code means:',
      },
      options: {
        vi: ['Cứ 3 nucleotide kế tiếp nhau trên mRNA quy định 1 amino acid (hoặc tín hiệu kết thúc)', 'Có 3 loại nucleotide tham gia dịch mã', 'Mỗi protein chỉ có đúng 3 amino acid', 'Mỗi gene được đọc làm 3 lần'],
        en: ['Every 3 consecutive nucleotides on mRNA specify 1 amino acid (or stop signal)', 'Only 3 nucleotide types participate', 'Each protein has only 3 amino acids', 'Each gene is read three times'],
      },
      answer: 0,
      explain: {
        vi: 'Với 4 loại ribonucleotide, tổ hợp 3 chữ (4³ = 64 bộ ba) mới đủ để mã hóa 20 loại amino acid.',
        en: 'Three-letter combinations of 4 bases yield 4³ = 64 codons, enough to encode all 20 amino acids.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Liên kết nối các amino acid với nhau trong chuỗi polypeptide là liên kết nào?',
        en: 'What chemical bond links amino acids together in a polypeptide chain?',
      },
      options: {
        vi: ['Liên kết Hydrogen', 'Liên kết peptide', 'Liên kết phosphodiester', 'Liên kết ion'],
        en: ['Hydrogen bond', 'Peptide bond', 'Phosphodiester bond', 'Ionic bond'],
      },
      answer: 1,
      explain: {
        vi: 'Các amino acid nối tiếp nhau bằng liên kết cộng hóa trị gọi là liên kết peptide.',
        en: 'Amino acids are covalently linked end-to-end by peptide bonds.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Trong các loại RNA ở tế bào, loại nào đóng vai trò làm khuôn trực tiếp cho quá trình dịch mã?',
        en: 'Among cellular RNAs, which type serves as the direct template for translation?',
      },
      options: {
        vi: ['mRNA (RNA thông tin)', 'tRNA (RNA vận chuyển)', 'rRNA (RNA ribosome)', 'siRNA'],
        en: ['mRNA (messenger RNA)', 'tRNA (transfer RNA)', 'rRNA (ribosomal RNA)', 'siRNA'],
      },
      answer: 0,
      explain: {
        vi: 'mRNA mang bản sao thông tin trình tự các bộ ba trực tiếp đến ribosome để tổng hợp chuỗi polypeptide.',
        en: 'mRNA carries the codon sequence directly from DNA to the ribosome to direct protein synthesis.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Đặc điểm "tính thoái hóa" của mã di truyền được hiểu là:',
        en: 'What does "degeneracy" (redundancy) of the genetic code mean?',
      },
      options: {
        vi: ['Một bộ ba mã hóa nhiều loại amino acid khác nhau', 'Nhiều bộ ba khác nhau có thể cùng mã hóa cho một loại amino acid (trừ AUG và UGG)', 'Mã di truyền bị hỏng theo thời gian', 'Mỗi loài có một bộ mã di truyền riêng biệt'],
        en: ['One codon specifies multiple different amino acids', 'Multiple codons can encode the same amino acid (except AUG and UGG)', 'The genetic code degrades with age', 'Each species has an unrelated code'],
      },
      answer: 1,
      explain: {
        vi: 'Có 61 bộ ba mã hóa nhưng chỉ có 20 loại amino acid, nên nhiều bộ ba đồng nghĩa cùng quy định 1 amino acid.',
        en: '61 sense codons encode 20 amino acids, so several synonymous codons often specify the same amino acid.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Mạch khuôn của một đoạn gene có trình tự: 3\' TAC-GGT-ACC 5\'. Trình tự của đoạn mRNA được phiên mã từ mạch khuôn này là:',
        en: 'A gene template strand reads: 3\' TAC-GGT-ACC 5\'. What mRNA sequence is transcribed from it?',
      },
      options: {
        vi: ['5\' AUG-CCA-UGG 3\'', '5\' TAC-GGT-ACC 3\'', '3\' AUG-CCA-UGG 5\'', '5\' ATG-CCA-TGG 3\''],
        en: ['5\' AUG-CCA-UGG 3\'', '5\' TAC-GGT-ACC 3\'', '3\' AUG-CCA-UGG 5\'', '5\' ATG-CCA-TGG 3\''],
      },
      answer: 0,
      explain: {
        vi: 'Chuyển từ khuôn 3\'→5\' sang mRNA 5\'→3\' theo A→U, T→A, G→C, C→G: TAC→AUG, GGT→CCA, ACC→UGG.',
        en: 'Transcribing 3\'→5\' DNA to 5\'→3\' mRNA (A→U, T→A, G→C, C→G) gives 5\' AUG-CCA-UGG 3\'.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Hiện tượng nhiều ribosome cùng trượt trên một phân tử mRNA (polyribosome / polysome) có ý nghĩa sinh học gì?',
        en: 'What is the biological advantage of polyribosomes (multiple ribosomes translating one mRNA simultaneously)?',
      },
      options: {
        vi: ['Tổng hợp được nhiều loại protein khác nhau từ 1 mRNA', 'Tăng hiệu suất tổng hợp nhanh nhiều chuỗi polypeptide cùng loại trong thời gian ngắn', 'Giúp sửa lỗi đột biến trên DNA', 'Ngăn cản phân tử tRNA gắn vào mRNA'],
        en: ['Produces different protein types from one mRNA', 'Rapidly increases the yield of identical polypeptides in a short time', 'Repairs DNA mutations', 'Prevents tRNA binding'],
      },
      answer: 1,
      explain: {
        vi: 'Polysome giúp tế bào tạo ra hàng loạt bản sao của cùng một loại protein từ duy nhất 1 phân tử mRNA.',
        en: 'Polysomes amplify translation output by producing many copies of the same polypeptide simultaneously from one mRNA.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Ở sinh vật nhân thực, mRNA sơ khai vừa phiên mã xong chưa đi dịch mã ngay mà phải trải qua quá trình chế biến nào trước khi ra tế bào chất?',
        en: 'In eukaryotes, what processing must pre-mRNA undergo before leaving the nucleus for translation?',
      },
      options: {
        vi: ['Cắt bỏ các đoạn intron và nối các đoạn exon lại với nhau', 'Cắt bỏ toàn bộ các đoạn exon và giữ lại intron', 'Gắn thêm các amino acid trực tiếp lên DNA', 'Nhân đôi mRNA thành dạng mạch kép'],
        en: ['Splicing out introns and joining exons together', 'Removing all exons and keeping introns', 'Attaching amino acids directly to DNA', 'Converting mRNA into a double helix'],
      },
      answer: 0,
      explain: {
        vi: 'Gene nhân thực là gene phân mảnh gồm exon (mã hóa) xen kẽ intron (không mã hóa); cắt intron và nối exon tạo mRNA trưởng thành.',
        en: 'Eukaryotic split genes contain coding exons and non-coding introns; splicing removes introns and joins exons.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Một gene có tổng số 3000 nucleotide thực hiện phiên mã 1 lần tạo ra phân tử mRNA trưởng thành (giả sử gene không phân mảnh). Số ribonucleotide của mRNA là:',
        en: 'A non-split gene of 3,000 nucleotides is transcribed once into mRNA. How many ribonucleotides does the mRNA contain?',
      },
      options: {
        vi: ['3000', '1500', '1000', '750'],
        en: ['3,000', '1,500', '1,000', '750'],
      },
      answer: 1,
      explain: {
        vi: 'Vì phiên mã chỉ sử dụng 1 mạch khuôn của DNA mạch kép nên rN = N / 2 = 3000 / 2 = 1500 ribonucleotide.',
        en: 'Transcription copies only one strand of the DNA duplex, so rN = N / 2 = 3,000 / 2 = 1,500 ribonucleotides.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Chất độc α-amanitin từ nấm độc tán trắng ức chế đặc hiệu enzyme RNA polymerase II của tế bào người. Hậu quả trực tiếp nào xảy ra đầu tiên?',
        en: 'The mushroom toxin α-amanitin specifically inhibits human RNA polymerase II. What direct process halts first?',
      },
      options: {
        vi: ['Ngừng tổng hợp mRNA (phiên mã)', 'Ngừng tái bản DNA trong pha S', 'Tế bào không thể tách NST ở kỳ sau', 'Màng sinh chất bị hòa tan ngay lập tức'],
        en: ['mRNA synthesis (transcription) stops', 'DNA replication in S-phase stops', 'Chromosomes cannot separate in anaphase', 'The plasma membrane dissolves instantly'],
      },
      answer: 0,
      explain: {
        vi: 'RNA polymerase II chịu trách nhiệm phiên mã tạo tiền mRNA ở sinh vật nhân thực; khi bị khóa, tế bào mất nguồn mRNA mới.',
        en: 'RNA polymerase II transcribes pre-mRNA in eukaryotes; inhibiting it directly blocks mRNA production.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Ở sinh vật nhân sơ (như vi khuẩn E. coli), quá trình phiên mã và dịch mã có đặc điểm phối hợp nào?',
        en: 'How are transcription and translation coordinated in prokaryotes such as E. coli?',
      },
      options: {
        vi: ['Dịch mã có thể bắt đầu ngay trên đầu 5\' của mRNA khi quá trình phiên mã vẫn đang tiếp tục', 'Phiên mã phải kết thúc hoàn toàn và cắt intron rồi mới dịch mã', 'Phiên mã xảy ra trong nhân còn dịch mã xảy ra trong ty thể', 'Hai quá trình cách nhau ít nhất 24 giờ'],
        en: ['Translation can begin at the 5\' end of mRNA while transcription is still underway', 'Transcription must finish and splice introns before translation starts', 'Transcription happens in the nucleus and translation in mitochondria', 'The two processes are separated by 24 hours'],
      },
      answer: 0,
      explain: {
        vi: 'Do vi khuẩn không có màng nhân ngăn cách và gene không phân mảnh, ribosome bám ngay vào mRNA đang phiên mã dở để dịch mã đồng thời.',
        en: 'Lacking a nuclear envelope, prokaryotic ribosomes attach to nascent mRNA and translate simultaneously with transcription.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Tại sao bộ ba 5\'UGA3\' trên mRNA không cần phân tử tRNA mang amino acid nào tới khớp bổ sung?',
        en: 'Why does the mRNA codon 5\'UGA3\' not recruit an amino acid-carrying tRNA?',
      },
      options: {
        vi: ['Vì UGA là bộ ba kết thúc, thay vào đó yếu tố giải phóng bám vào làm tách rời chuỗi polypeptide', 'Vì UGA không có nucleotide loại C', 'Vì ribosome bỏ qua bộ ba UGA để đọc tiếp bộ ba sau', 'Vì tế bào không đủ năng lượng ATP ở cuối mRNA'],
        en: ['Because UGA is a stop codon recognized by a release factor that terminates translation', 'Because UGA lacks Cytosine', 'Because the ribosome skips UGA and continues translating', 'Because cells run out of ATP at the mRNA end'],
      },
      answer: 0,
      explain: {
        vi: 'Ba bộ ba kết thúc (UAA, UAG, UGA) không mã hóa amino acid; yếu tố kết thúc (release factor) gắn vào làm giải phóng chuỗi polypeptide.',
        en: 'Stop codons (UAA, UAG, UGA) bind release factors instead of tRNA, terminating polypeptide synthesis.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Xét vùng mã hóa của một mRNA có 600 ribonucleotide. Số amino acid trong chuỗi polypeptide HOÀN CHỈNH (đã cắt bỏ amino acid mở đầu) là bao nhiêu?',
        en: 'A coding mRNA region has 600 ribonucleotides. How many amino acids are in the MATURE polypeptide (after initiator Met cleavage)?',
      },
      options: {
        vi: ['200', '199', '198', '197'],
        en: ['200', '199', '198', '197'],
      },
      answer: 2,
      explain: {
        vi: 'Tổng codon = 600 / 3 = 200. Trừ 1 codon kết thúc và 1 amino acid mở đầu bị cắt bỏ → 200 - 2 = 198 amino acid.',
        en: 'Total codons = 600 / 3 = 200. Subtract 1 stop codon and 1 cleaved initiator Met → 200 - 2 = 198 amino acids.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Ý nghĩa của "tính đặc hiệu" ở mã di truyền là gì?',
        en: 'What is meant by the "specificity" (unambiguity) of the genetic code?',
      },
      options: {
        vi: ['Mỗi bộ ba chỉ mã hóa cho một loại amino acid duy nhất (hoặc tín hiệu kết thúc)', 'Chỉ một loài sinh vật sử dụng bộ mã này', 'Các bộ ba được đọc gối đầu lên nhau', 'Chỉ có 20 bộ ba tồn tại trong tự nhiên'],
        en: ['Each codon specifies only one unique amino acid (or stop signal)', 'Only one species uses the code', 'Codons are read overlapping', 'Only 20 codons exist in nature'],
      },
      answer: 0,
      explain: {
        vi: 'Tính đặc hiệu đảm bảo không có sự nhầm lẫn: 1 codon chỉ ứng với tối đa 1 loại amino acid xác định.',
        en: 'Specificity ensures no ambiguity: a given codon always specifies only one particular amino acid.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Mạch khuôn của một đoạn gene có trình tự: 3\' TAC-CCA-GCT-ACT 5\'. Số liên kết peptide được hình thành trong chuỗi polypeptide hoàn chỉnh (sau khi cắt bỏ Met mở đầu) là bao nhiêu?',
        en: 'A template DNA segment reads: 3\' TAC-CCA-GCT-ACT 5\'. How many peptide bonds remain in the mature polypeptide (after cleaving initiator Met)?',
      },
      options: {
        vi: ['3', '2', '1', '4'],
        en: ['3', '2', '1', '4'],
      },
      answer: 2,
      explain: {
        vi: 'mRNA: 5\' AUG-GGU-CGA-UGA 3\'. Có 4 bộ ba, bộ ba cuối UGA là kết thúc → tRNA mang 3 aa (Met-Gly-Arg). Sau cắt Met còn 2 aa → giữa 2 aa chỉ có 2 - 1 = 1 liên kết peptide!',
        en: 'mRNA: 5\' AUG-GGU-CGA-UGA 3\'. Stop at UGA leaves 3 aa (Met-Gly-Arg). After cleaving Met, 2 aa remain → 2 - 1 = 1 peptide bond!',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene có chiều dài 4080 Å thực hiện phiên mã 5 lần. Nếu mạch khuôn của gene có A_khuôn = 200, T_khuôn = 300, G_khuôn = 400, C_khuôn = 300 thì số ribonucleotide loại U môi trường cần cung cấp là:',
        en: 'A gene 4,080 Å long (template strand: A=200, T=300, G=400, C=300) is transcribed 5 times. How many free Uracil (U) ribonucleotides are needed?',
      },
      options: {
        vi: ['1000', '1500', '2000', '3000'],
        en: ['1,000', '1,500', '2,000', '3,000'],
      },
      answer: 0,
      explain: {
        vi: 'Mỗi phân tử mRNA có rU = A_khuôn = 200. Phiên mã 5 lần cần cung cấp: 5 × 200 = 1000 ribonucleotide loại U.',
        en: 'Each mRNA has rU = A_template = 200. Five transcriptions require 5 × 200 = 1,000 free U.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một phân tử mRNA trưởng thành có chiều dài 4590 Å. Có 6 ribosome cùng trượt qua 1 lần để dịch mã trên phân tử mRNA này. Tổng số phân tử amino acid (kể cả Met mở đầu) mà môi trường đã cung cấp cho cả 6 ribosome là:',
        en: 'A mature mRNA is 4,590 Å long. Six ribosomes each translate it once. Total amino acids (including initiator Met) supplied by the cell across all 6 ribosomes is:',
      },
      options: {
        vi: ['2694', '2700', '2688', '449'],
        en: ['2,694', '2,700', '2,688', '449'],
      },
      answer: 0,
      explain: {
        vi: 'rN = 4590 / 3,4 = 1350 → số codon = 1350 / 3 = 450. Mỗi ribosome cần 450 - 1 = 449 aa. Sáu ribosome cần 6 × 449 = 2694 amino acid.',
        en: 'rN = 4,590 / 3.4 = 1,350 → 450 codons → 449 aa per ribosome. Across 6 ribosomes: 6 × 449 = 2,694 amino acids.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene ở vi khuẩn có tỉ lệ (A+T)/(G+C) trên DNA là 1,5; biết mạch 1 có A₁ = 200, T₁ = 400 và mạch 2 làm khuôn phiên mã. Số ribonucleotide loại A và U trên mỗi phân tử mRNA là:',
        en: 'In a bacterial gene, strand 1 has A₁ = 200, T₁ = 400, and strand 2 serves as the transcription template. What are the counts of A and U in each mRNA?',
      },
      options: {
        vi: ['rA = 200; rU = 400', 'rA = 400; rU = 200', 'rA = 300; rU = 300', 'rA = 600; rU = 600'],
        en: ['rA = 200; rU = 400', 'rA = 400; rU = 200', 'rA = 300; rU = 300', 'rA = 600; rU = 600'],
      },
      answer: 0,
      explain: {
        vi: 'Mạch 2 là khuôn nên T₂ = A₁ = 200 và A₂ = T₁ = 400. Khi phiên mã từ mạch 2: rA = T₂ = 200; rU = A₂ = 400.',
        en: 'On template strand 2: T₂ = A₁ = 200 and A₂ = T₁ = 400. Transcription gives rA = T₂ = 200 and rU = A₂ = 400.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Trong một ống nghiệm dịch mã nhân tạo sử dụng trình tự poly(U-C) lặp lại: 5\' UCUCUCUCUC... 3\'. Chuỗi polypeptide tạo thành gồm:',
        en: 'In an in-vitro translation experiment using a repeating copolymer 5\' UCUCUCUCUC... 3\', the synthesized polypeptide consists of:',
      },
      options: {
        vi: ['Một loại amino acid duy nhất lặp lại', 'Hai loại amino acid xen kẽ nhau (Ser - Leu - Ser - Leu...)', 'Ba loại amino acid xen kẽ nhau', 'Không tổng hợp được chuỗi polypeptide nào'],
        en: ['A single repeating amino acid', 'Two alternating amino acids (Ser - Leu - Ser - Leu...)', 'Three alternating amino acids', 'No polypeptide at all'],
      },
      answer: 1,
      explain: {
        vi: 'Đọc từng bộ 3 liên tiếp trên UCUCUCUC... tạo ra hai codon luân phiên: UCU (Ser) và CUC (Leu) → chuỗi xen kẽ 2 amino acid.',
        en: 'Reading triplets continuously on UCUCUCUC... alternates between UCU (Ser) and CUC (Leu), yielding two alternating amino acids.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một phân tử mRNA có tỷ lệ các loại ribonucleotide: rA = 10%, rU = 30%, rG = 25%, rC = 35%. Tỉ lệ phần trăm nucleotide loại A của gene mạch kép đã phiên mã ra mRNA này là:',
        en: 'An mRNA molecule has base composition rA = 10%, rU = 30%, rG = 25%, rC = 35%. What is the percentage of Adenine (A) in the double-stranded gene that encoded it?',
      },
      options: {
        vi: ['20%', '10%', '30%', '40%'],
        en: ['20%', '10%', '30%', '40%'],
      },
      answer: 0,
      explain: {
        vi: 'Trên mạch khuôn DNA: %T_khuôn = %rA = 10%; %A_khuôn = %rU = 30%. Suy ra %A của cả gene mạch kép = (%A_khuôn + %T_khuôn)/2 = (30% + 10%)/2 = 20%.',
        en: 'On the DNA template: %T_tpl = %rA = 10%; %A_tpl = %rU = 30%. For the dsDNA gene, %A = (30% + 10%)/2 = 20%.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Thực tiễn • Khó', en: 'Practical • Hard' },
      q: {
        vi: 'Trong bảng mã di truyền, một số codon mã hóa Phenylalanine là 5\'UUU3\' và 5\'UUC3\'. Bộ ba đối mã (anticodon) trên tRNA tương ứng để đọc được codon 5\'UUC3\' là:',
        en: 'In the genetic code, 5\'UUC3\' encodes Phenylalanine. What is the exact tRNA anticodon that pairs antiparallel with 5\'UUC3\'?',
      },
      options: {
        vi: ['3\'AAG5\'', '5\'AAG3\'', '3\'TTC5\'', '3\'UUC5\''],
        en: ['3\'AAG5\'', '5\'AAG3\'', '3\'TTC5\'', '3\'UUC5\''],
      },
      answer: 0,
      explain: {
        vi: 'Khớp bổ sung và ngược chiều với 5\'UUC3\' (U-A, U-A, C-G) ta thu được anticodon 3\'AAG5\'.',
        en: 'Antiparallel complementary pairing to 5\'UUC3\' yields the anticodon 3\'AAG5\'.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene nhân sơ có tổng số 1800 nucleotide phiên mã 3 lần. Biết hiệu suất dịch mã trung bình là có 4 ribosome trượt qua mỗi mRNA (mỗi ribosome trượt 1 lần). Tổng số phân tử chuỗi polypeptide (tính sơ cấp) được tạo ra là:',
        en: 'A prokaryotic gene is transcribed 3 times, and an average of 4 ribosomes translate each mRNA molecule once. How many total polypeptide chains are synthesized?',
      },
      options: {
        vi: ['7', '12', '4', '3'],
        en: ['7', '12', '4', '3'],
      },
      answer: 1,
      explain: {
        vi: 'Tạo 3 phân tử mRNA, mỗi mRNA được 4 ribosome dịch mã 1 lần → tổng số chuỗi polypeptide = 3 × 4 = 12 chuỗi.',
        en: '3 mRNAs × 4 ribosomes each = 12 polypeptide chains synthesized.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Phân tử mRNA trưởng thành có 301 amino acid trong chuỗi polypeptide vừa hoàn tất dịch mã (tính cả Met mở đầu trước khi bị cắt). Vùng mã hóa của phân tử mRNA này dài bao nhiêu Å?',
        en: 'Translation of a mature mRNA produces 301 amino acids (including initiator Met prior to cleavage). How long is the coding region of this mRNA in Å?',
      },
      options: {
        vi: ['3080,4 Å', '3070,2 Å', '3060,0 Å', '3090,6 Å'],
        en: ['3,080.4 Å', '3,070.2 Å', '3,060.0 Å', '3,090.6 Å'],
      },
      answer: 0,
      explain: {
        vi: 'Số amino acid tRNA mang tới = 301 → số codon (tính cả 1 codon kết thúc) = 301 + 1 = 302 codon → rN = 302 × 3 = 906 ribonucleotide → L = 906 × 3,4 = 3080,4 Å.',
        en: '301 coded aa + 1 stop codon = 302 codons = 906 ribonucleotides → L = 906 × 3.4 = 3,080.4 Å.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Xét đoạn mRNA dài 3060 Å có 10% là ribonucleotide loại A. Khi phân tử mRNA này được tổng hợp, số ribonucleotide tự do loại A cần dùng từ môi trường là:',
        en: 'An mRNA is 3,060 Å long and contains 10% Adenine (rA). How many free rA nucleotides are consumed to synthesize 1 such mRNA?',
      },
      options: {
        vi: ['90', '180', '306', '45'],
        en: ['90', '180', '306', '45'],
      },
      answer: 0,
      explain: {
        vi: 'rN = 3060 / 3,4 = 900 ribonucleotide. Số rA = 10% × 900 = 90.',
        en: 'rN = 3,060 / 3.4 = 900 ribonucleotides. rA = 10% × 900 = 90.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene nhân sơ có tổng số 2400 nucleotide tiến hành phiên mã 2 lần. Trên mỗi phân tử mRNA tạo thành có 5 ribosome cùng trượt qua 1 lần để tổng hợp protein. Tổng số amino acid môi trường đã cung cấp cho toàn bộ quá trình dịch mã trên (tính cả Met mở đầu) là bao nhiêu?',
        en: 'A prokaryotic gene with 2,400 nucleotides is transcribed 2 times. Five ribosomes translate each mRNA once. How many total amino acids (including initiator Met) are supplied by the cell?',
      },
      accept: ['3990'],
      unitHint: { vi: 'amino acid', en: 'amino acids' },
      explain: {
        vi: 'rN = 2400 / 2 = 1200 → số codon = 400. Mỗi ribosome cần 400 - 1 = 399 aa. Tổng số lượt ribosome dịch mã = 2 × 5 = 10 → Tổng aa = 10 × 399 = 3990.',
        en: 'rN = 1,200 → 400 codons → 399 aa per ribosome. Total ribosome passes = 2 × 5 = 10 → 10 × 399 = 3,990 amino acids.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene có tổng số 1800 nucleotide và hiệu số %A - %G = 10%. Biết mạch khuôn có A_khuôn = 240, G_khuôn = 160. Nếu gene phiên mã 4 lần thì môi trường phải cung cấp bao nhiêu ribonucleotide loại C (Cytosine)?',
        en: 'A gene has 1,800 nucleotides with %A - %G = 10%. Its template strand has A_tpl = 240 and G_tpl = 160. If transcribed 4 times, how many free Cytosine (rC) ribonucleotides are required?',
      },
      accept: ['640'],
      unitHint: { vi: 'ribonucleotide C', en: 'rC nucleotides' },
      explain: {
        vi: 'Theo nguyên tắc bổ sung phiên mã: rC trên 1 mRNA = G_khuôn = 160. Sau 4 lần phiên mã: rC_mt = 4 × 160 = 640.',
        en: 'By transcription pairing, rC per mRNA = G_template = 160. Across 4 transcriptions: 4 × 160 = 640.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một phân tử mRNA có chiều dài 1530 Å. Tổng số liên kết peptide được hình thành (tính cho chuỗi hoàn chỉnh sau khi cắt Met mở đầu) trong 1 chuỗi polypeptide dịch mã từ mRNA này là bao nhiêu?',
        en: 'A mature coding mRNA is 1,530 Å long. How many peptide bonds exist in one mature polypeptide (after cleaving initiator Met)?',
      },
      accept: ['147'],
      unitHint: { vi: 'liên kết peptide', en: 'peptide bonds' },
      explain: {
        vi: 'rN = 1530 / 3,4 = 450 → số codon = 450 / 3 = 150. Chuỗi hoàn chỉnh có 150 - 2 = 148 aa → số liên kết peptide = 148 - 1 = 147.',
        en: 'rN = 1,530 / 3.4 = 450 → 150 codons. Mature polypeptide has 150 - 2 = 148 aa → 148 - 1 = 147 peptide bonds.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene nhân thực dài 5100 Å có các đoạn intron chiếm 20% tổng số nucleotide của vùng mã hóa. Tổng số amino acid trong chuỗi polypeptide hoàn chỉnh (đã cắt Met mở đầu) được tổng hợp từ mRNA trưởng thành là bao nhiêu?',
        en: 'A eukaryotic gene is 5,100 Å long, and introns make up 20% of its coding length. How many amino acids are in the mature polypeptide (after cleaving Met)?',
      },
      accept: ['398'],
      unitHint: { vi: 'amino acid', en: 'amino acids' },
      explain: {
        vi: 'Tổng rN sơ khai = 5100 / 3,4 = 1500. Exon chiếm 80% → rN trưởng thành = 80% × 1500 = 1200 → số codon = 400. Số aa chuỗi hoàn chỉnh = 400 - 2 = 398.',
        en: 'Pre-mRNA = 1,500 nt. Exons = 80% → mature mRNA = 1,200 nt = 400 codons → mature aa = 400 - 2 = 398.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một học sinh xác định trình tự và số amino acid từ mạch DNA khuôn: 3\' TAC-AAA-GAT-ATT 5\'. Chọn 1 BƯỚC BỊ SAI trong 4 bước dưới đây:',
        en: 'A student translates template DNA 3\' TAC-AAA-GAT-ATT 5\'. Spot the ONE FLAWED step below:',
      },
      steps: {
        vi: [
          'Bước 1: Chuyển sang mRNA theo nguyên tắc bổ sung (A→U, T→A, G→C, C→G) được 5\' AUG-UUU-CUA-UAA 3\'.',
          'Bước 2: Xác định 5\'AUG3\' là bộ ba mở đầu và 5\'UAA3\' là bộ ba kết thúc.',
          'Bước 3: Vì bộ ba 5\'UAA3\' là bộ ba kết thúc nên nó mã hóa cho amino acid cuối cùng để khóa mạch.',
          'Bước 4: Kết quả dịch mã tạo được 3 amino acid được tRNA vận chuyển tới (trước khi cắt Met).',
        ],
        en: [
          'Step 1: Transcribing DNA template yields mRNA 5\' AUG-UUU-CUA-UAA 3\'.',
          'Step 2: 5\'AUG3\' is the start codon and 5\'UAA3\' is the stop codon.',
          'Step 3: Because 5\'UAA3\' is the stop codon, it encodes a special terminal amino acid to lock the chain.',
          'Step 4: Three amino acids are brought by tRNA before initiator Met cleavage.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Các bộ ba kết thúc (UAA, UAG, UGA) KHÔNG mã hóa bất kỳ amino acid nào mà gắn với yếu tố giải phóng.',
        en: 'Step 3 is wrong! Stop codons (UAA, UAG, UGA) do NOT encode any amino acid; they recruit release factors.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một bạn tính số phân tử nước (H₂O) giải phóng khi tổng hợp 1 chuỗi polypeptide hoàn chỉnh từ mRNA trưởng thành có 300 codon. Tìm bước lập luận SAI:',
        en: 'A student calculates water molecules released while forming a mature polypeptide from a 300-codon mRNA. Find the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Trong 300 codon có 1 codon kết thúc không mã hóa amino acid.',
          'Bước 2: Tổng số amino acid tRNA mang đến ribosome (gồm cả Met mở đầu) là 299.',
          'Bước 3: Sau khi cắt amino acid mở đầu, chuỗi polypeptide hoàn chỉnh còn 298 amino acid.',
          'Bước 4: Vì cứ nối 298 amino acid cần tạo 298 liên kết peptide nên có 298 phân tử nước được giải phóng trong chuỗi hoàn chỉnh.',
        ],
        en: [
          'Step 1: Among 300 codons, 1 is a non-coding stop codon.',
          'Step 2: Ribosome receives 299 amino acids from tRNA (including start Met).',
          'Step 3: After cleaving start Met, the mature polypeptide has 298 amino acids.',
          'Step 4: Joining 298 amino acids requires 298 peptide bonds, releasing 298 water molecules in the mature chain.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Một chuỗi gồm n amino acid chỉ có (n - 1) liên kết peptide, nên chuỗi 298 amino acid có 297 liên kết peptide (tương ứng 297 H₂O trong chuỗi hoàn chỉnh).',
        en: 'Step 4 is wrong! A chain of n amino acids has (n - 1) peptide bonds, so 298 amino acids have 297 peptide bonds.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trên một mạch khuôn DNA dài 3060 Å có số nu loại T = 180, còn trên toàn gene có tỉ lệ A = 20%. Số ribonucleotide loại U của một phân tử mRNA do gene này phiên mã ra là:',
        en: 'A gene 3,060 Å long has 20% Adenine overall, while its template strand has T_tpl = 180. How many Uracil (rU) ribonucleotides are in each transcribed mRNA?',
      },
      options: {
        vi: ['180', '360', '240', '270'],
        en: ['180', '360', '240', '270'],
      },
      answer: 0,
      explain: {
        vi: 'N = (3060/3,4)×2 = 1800 → A = T = 20% × 1800 = 360. Mà A = A_khuôn + T_khuôn → A_khuôn = 360 - 180 = 180. Vậy rU = A_khuôn = 180.',
        en: 'N = 1,800 → total A = 360. Since A = A_tpl + T_tpl, A_tpl = 360 - 180 = 180 → rU = A_tpl = 180.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Nếu 1 phân tử mRNA có chiều dài 5100 Å, biết hiệu số %rA - %rU = 10% và %rG - %rC = 20%, tổng %rA + %rG = 60%. Điều nào sau đây ĐÚNG về mạch khuôn DNA?',
        en: 'If an mRNA has %rA - %rU = 10%, %rG - %rC = 20%, and %rA + %rG = 60%, which statement about the DNA template strand is TRUE?',
      },
      options: {
        vi: ['%T_khuôn + %C_khuôn = 60%', '%A_khuôn = 30%', '%G_khuôn = 35%', '%T_khuôn = 20%'],
        en: ['%T_tpl + %C_tpl = 60%', '%A_tpl = 30%', '%G_tpl = 35%', '%T_tpl = 20%'],
      },
      answer: 0,
      explain: {
        vi: 'Theo nguyên tắc bổ sung phiên mã: %rA = %T_khuôn và %rG = %C_khuôn, nên %T_khuôn + %C_khuôn = %rA + %rG = 60%.',
        en: 'By transcription pairing, %rA = %T_tpl and %rG = %C_tpl, so %T_tpl + %C_tpl = %rA + %rG = 60%.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trong một chuỗi polypeptide đang dịch mã ở tế bào nhân thực, vì sao cùng 1 phân tử tiền mRNA ở tế bào gan và tế bào cơ có thể tạo ra hai loại protein hơi khác nhau?',
        en: 'In eukaryotes, how can the exact same pre-mRNA produce two slightly different protein isoforms in liver cells vs muscle cells?',
      },
      options: {
        vi: ['Nhờ cơ chế cắt nối thay thế (alternative splicing) giữ lại hoặc loại bỏ các tổ hợp exon khác nhau', 'Do tế bào gan và tế bào cơ có bộ mã di truyền khác nhau', 'Do ribosome tế bào cơ đọc theo chiều 3\'→5\'', 'Do tRNA tế bào gan không mang Methionine'],
        en: ['Through alternative splicing that retains or excludes different exon combinations', 'Because liver and muscle use different genetic codes', 'Because muscle ribosomes read 3\'→5\'', 'Because liver tRNAs lack Methionine'],
      },
      answer: 0,
      explain: {
        vi: 'Cắt nối thay thế (alternative splicing) giúp 1 gene tạo ra nhiều mRNA trưởng thành khác nhau, làm tăng đa dạng proteome.',
        en: 'Alternative splicing rearranges exons from one pre-mRNA into distinct mature mRNAs, expanding protein diversity.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Giả sử mRNA có 4 ribosome trượt qua với khoảng cách đều nhau 61,2 Å. Vào thời điểm ribosome thứ nhất vừa chạm mã kết thúc của đoạn mRNA dài 3060 Å, ribosome thứ tư đã dịch mã được bao nhiêu amino acid (giả sử tốc độ trượt đều)?',
        en: 'Four ribosomes move along a 3,060 Å mRNA spaced 61.2 Å apart. When ribosome #1 reaches the end (3,060 Å), how many codons has ribosome #4 traversed?',
      },
      options: {
        vi: ['282 codon', '300 codon', '288 codon', '294 codon'],
        en: ['282 codons', '300 codons', '288 codons', '294 codons'],
      },
      answer: 0,
      explain: {
        vi: 'Khoảng cách giữa ribosome 1 và 4 là 3 × 61,2 = 183,6 Å (tức 183,6 / 10,2 = 18 codon). Tổng codon của mRNA = 3060 / 10,2 = 300 codon → Ribosome 4 đi được 300 - 18 = 282 codon.',
        en: 'Distance between ribosome #1 and #4 = 3 × 61.2 = 183.6 Å (18 codons). Total length = 300 codons → ribosome #4 has covered 300 - 18 = 282 codons.',
      },
    },
  ],
};

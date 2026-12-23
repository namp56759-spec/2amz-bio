import type { LessonQuizBankMap } from './types';

export const CH2_PART1_QUIZ_BANK: LessonQuizBankMap = {
  // =========================================================================
  // L2_1: QUY LUẬT MENDEL (PHÂN LI & PHÂN LI ĐỘC LẬP) — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l2_1: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Đối tượng thí nghiệm chính giúp Gregor Mendel phát hiện ra quy luật phân li và phân li độc lập là loài nào?',
        en: 'Which organism was Gregor Mendel\'s primary experimental model for discovering the laws of segregation and independent assortment?',
      },
      options: {
        vi: ['Ruồi giấm (Drosophila melanogaster)', 'Đậu Hà Lan (Pisum sativum)', 'Chuột bạch phòng thí nghiệm', 'Cây hoa phấn (Mirabilis jalapa)'],
        en: ['Fruit fly (Drosophila melanogaster)', 'Garden pea (Pisum sativum)', 'Laboratory mouse', 'Four o\'clock flower (Mirabilis jalapa)'],
      },
      answer: 1,
      explain: {
        vi: 'Mendel chọn đậu Hà Lan vì dễ trồng, tự thụ phấn nghiêm ngặt, thời gian thế hệ ngắn và có nhiều cặp tính trạng tương phản rõ rệt.',
        en: 'Mendel chose garden peas because they are easy to grow, naturally self-pollinating, fast-maturing, and show clear contrasting traits.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Theo quy luật phân li của Mendel, mỗi tính trạng của cơ thể lưỡng bội do yếu tố nào quy định?',
        en: 'According to Mendel\'s law of segregation, what controls each trait in a diploid organism?',
      },
      options: {
        vi: ['Chỉ duy nhất 1 allele trong tế bào sinh dưỡng', 'Một cặp allele (nhân tố di truyền) — 1 từ bố và 1 từ mẹ', 'Ba allele trên ba NST khác nhau', 'Hoàn toàn do môi trường sống'],
        en: ['Only a single allele in somatic cells', 'A pair of alleles — one inherited from the father and one from the mother', 'Three alleles on three different chromosomes', 'Entirely by environmental conditions'],
      },
      answer: 1,
      explain: {
        vi: 'Mỗi tính trạng do một cặp nhân tố di truyền (cặp allele) quy định; khi tạo giao tử, hai allele trong cặp phân li đồng đều về các giao tử.',
        en: 'Each trait is governed by a pair of alleles that segregate equally into gametes during meiosis.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Trong trường hợp trội hoàn toàn, kiểu gene nào sau đây được gọi là thể dị hợp?',
        en: 'Under complete dominance, which of the following genotypes is called heterozygous?',
      },
      options: {
        vi: ['AA', 'aa', 'Aa', 'AABB'],
        en: ['AA', 'aa', 'Aa', 'AABB'],
      },
      answer: 2,
      explain: {
        vi: 'Thể dị hợp mang hai allele khác nhau của cùng một gene tại một locus tương ứng (Aa). AA và aa là thể đồng hợp.',
        en: 'A heterozygote carries two different alleles for the same gene (Aa), whereas AA and aa are homozygotes.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Khi cho cơ thể dị hợp 1 cặp gene (Aa) tự thụ phấn (Aa × Aa), tỉ lệ kiểu gene ở đời con F1 là bao nhiêu?',
        en: 'When a monohybrid heterozygote (Aa) self-fertilizes (Aa × Aa), what is the genotypic ratio in the offspring?',
      },
      options: {
        vi: ['3 AA : 1 aa', '1 AA : 2 Aa : 1 aa', '1 AA : 1 aa', '1 Aa : 1 aa'],
        en: ['3 AA : 1 aa', '1 AA : 2 Aa : 1 aa', '1 AA : 1 aa', '1 Aa : 1 aa'],
      },
      answer: 1,
      explain: {
        vi: 'Aa tạo 1/2 A và 1/2 a. Tổ hợp ngẫu nhiên cho tỉ lệ kiểu gene 1/4 AA : 2/4 Aa : 1/4 aa (1 : 2 : 1).',
        en: 'Each Aa parent produces 1/2 A and 1/2 a gametes, yielding 1 AA : 2 Aa : 1 aa (1:2:1).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Phép lai nào sau đây được gọi là phép lai phân tích?',
        en: 'Which cross is defined as a test cross?',
      },
      options: {
        vi: ['Lai giữa hai cơ thể thuần chủng cùng mang kiểu hình trội (AA × AA)', 'Lai giữa cơ thể mang kiểu hình trội chưa rõ kiểu gene với cơ thể đồng hợp lặn (aa)', 'Lai giữa hai cơ thể có kiểu gene giống hệt nhau (Aa × Aa)', 'Lai giữa hai loài thực vật khác nhau hoàn toàn'],
        en: ['Crossing two true-breeding dominant individuals (AA × AA)', 'Crossing an individual with a dominant phenotype of unknown genotype with a homozygous recessive (aa)', 'Crossing two identical heterozygotes (Aa × Aa)', 'Crossing two completely different plant species'],
      },
      answer: 1,
      explain: {
        vi: 'Lai phân tích là lai giữa cá thể mang tính trạng trội cần kiểm tra kiểu gene với cá thể mang tính trạng lặn (đồng hợp lặn).',
        en: 'A test cross mates a dominant-phenotype individual with a homozygous recessive tester (aa) to reveal its genotype.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Cho phép lai P: AaBb × AaBb (các gene trội hoàn toàn, phân li độc lập). Tỉ lệ kiểu hình ở F1 là bao nhiêu?',
        en: 'In a dihybrid cross AaBb × AaBb (complete dominance, independent assortment), what is the F1 phenotypic ratio?',
      },
      options: {
        vi: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1'],
        en: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1'],
      },
      answer: 2,
      explain: {
        vi: 'Tích của hai cặp phân li (3:1) × (3:1) cho tỉ lệ kiểu hình đặc trưng 9 : 3 : 3 : 1.',
        en: 'Multiplying (3:1) × (3:1) yields the classic dihybrid phenotypic ratio 9 : 3 : 3 : 1.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Cơ thể có kiểu gene Aabb khi giảm phân bình thường cho bao nhiêu loại giao tử?',
        en: 'How many types of gametes does an individual with genotype Aabb produce under normal meiosis?',
      },
      options: {
        vi: ['1 loại', '2 loại (Ab và ab)', '4 loại', '3 loại'],
        en: ['1 type', '2 types (Ab and ab)', '4 types', '3 types'],
      },
      answer: 1,
      explain: {
        vi: 'Số loại giao tử = 2ⁿ với n là số cặp gene dị hợp. Aabb có n = 1 cặp dị hợp (Aa) → tạo 2¹ = 2 loại giao tử: Ab và ab.',
        en: 'Number of gamete types = 2ⁿ (n = heterozygous pairs). Aabb has n = 1 → 2¹ = 2 types (Ab, ab).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ở đậu Hà Lan, hoa tím (A) trội hoàn toàn so với hoa trắng (a). Phép lai nào cho đời con có cả hoa tím và hoa trắng với tỉ lệ 1 : 1?',
        en: 'In garden peas, purple flower (A) is dominant over white (a). Which cross gives 1 purple : 1 white offspring?',
      },
      options: {
        vi: ['AA × aa', 'Aa × Aa', 'Aa × aa', 'AA × Aa'],
        en: ['AA × aa', 'Aa × Aa', 'Aa × aa', 'AA × Aa'],
      },
      answer: 2,
      explain: {
        vi: 'Aa × aa → 1/2 Aa (hoa tím) : 1/2 aa (hoa trắng), tỉ lệ 1 : 1.',
        en: 'Aa × aa yields 1/2 Aa (purple) : 1/2 aa (white), a 1:1 ratio.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Trong quá trình giảm phân của cơ thể lưỡng bội, sự phân li độc lập của các cặp allele xảy ra nhờ sự phân li độc lập của cấu trúc nào?',
        en: 'During meiosis, independent assortment of allele pairs results from the independent assortment of which structures?',
      },
      options: {
        vi: ['Các phân tử tRNA trong tế bào chất', 'Các cặp NST tương đồng ở kỳ sau giảm phân I', 'Các ribosome trên lưới nội chất', 'Các ty thể trong tế bào trứng'],
        en: ['tRNA molecules in cytoplasm', 'Homologous chromosome pairs at anaphase I of meiosis', 'Ribosomes on the ER', 'Mitochondria in egg cells'],
      },
      answer: 1,
      explain: {
        vi: 'Các cặp NST tương đồng sắp xếp ngẫu nhiên ở mặt phẳng xích đạo kỳ giữa I và phân li độc lập ở kỳ sau I là cơ sở tế bào học của quy luật Mendel.',
        en: 'Random alignment and independent segregation of homologous chromosome pairs in meiosis I underlie Mendel\'s laws.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ý nghĩa của "biến dị tổ hợp" được tạo ra từ quy luật phân li độc lập đối với tiến hóa và chọn giống là gì?',
        en: 'What is the significance of "recombination variation" (new combinations of traits) generated by independent assortment for evolution and breeding?',
      },
      options: {
        vi: ['Làm mất hoàn toàn các tính trạng trội của bố mẹ', 'Tạo ra nguồn biến dị di truyền phong phú giúp sinh vật thích nghi và chọn tạo giống mới', 'Ngăn cản hoàn toàn sự xuất hiện kiểu hình mới', 'Biến mọi cá thể thành đồng hợp lặn'],
        en: ['Completely erases all dominant parental traits', 'Generates rich genetic variation for adaptation and creating new crop/livestock varieties', 'Prevents any new phenotypes from forming', 'Turns all individuals homozygous recessive'],
      },
      answer: 1,
      explain: {
        vi: 'Phân li độc lập sắp xếp lại các allele sẵn có của bố mẹ thành nhiều tổ hợp kiểu gene, kiểu hình mới làm nguyên liệu cho tiến hóa và chọn giống.',
        en: 'Independent assortment reshuffles parental alleles into diverse new combinations, fueling evolution and selective breeding.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Một cơ thể thực vật có kiểu gene AaBbDd tự thụ phấn (các gene phân li độc lập). Nếu không có đột biến, cơ thể này tạo tối đa bao nhiêu loại giao tử?',
        en: 'A plant with genotype AaBbDd (independently assorting genes) undergoes meiosis. Without mutation, how many gamete types can it form?',
      },
      options: {
        vi: ['4 loại', '6 loại', '8 loại', '16 loại'],
        en: ['4 types', '6 types', '8 types', '16 types'],
      },
      answer: 2,
      explain: {
        vi: 'AaBbDd có 3 cặp gene dị hợp phân li độc lập → số loại giao tử = 2³ = 8 loại.',
        en: 'AaBbDd has 3 heterozygous gene pairs → 2³ = 8 gamete types.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Cho phép lai P: AaBb × aaBb (các gene trội hoàn toàn, phân li độc lập). Số loại kiểu gene và số loại kiểu hình tối đa thu được ở F1 lần lượt là:',
        en: 'In the cross AaBb × aaBb (complete dominance, independent assortment), how many distinct genotypes and phenotypes appear in F1?',
      },
      options: {
        vi: ['4 kiểu gene và 4 kiểu hình', '6 kiểu gene và 4 kiểu hình', '9 kiểu gene và 4 kiểu hình', '6 kiểu gene và 2 kiểu hình'],
        en: ['4 genotypes and 4 phenotypes', '6 genotypes and 4 phenotypes', '9 genotypes and 4 phenotypes', '6 genotypes and 2 phenotypes'],
      },
      answer: 1,
      explain: {
        vi: 'Aa × aa → 2 KG (Aa, aa), 2 KH; Bb × Bb → 3 KG (BB, Bb, bb), 2 KH. Tổng số KG = 2 × 3 = 6; tổng số KH = 2 × 2 = 4.',
        en: 'Aa × aa yields 2 genotypes, 2 phenotypes; Bb × Bb yields 3 genotypes, 2 phenotypes → 6 genotypes and 4 phenotypes.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Cho phép lai P: AaBb × AaBb (trội hoàn toàn, phân li độc lập). Nếu F1 thu được 1600 cây, theo lý thuyết có bao nhiêu cây mang kiểu hình lặn cả 2 tính trạng (aabb)?',
        en: 'In the cross AaBb × AaBb (complete dominance, independent assortment), if 1,600 F1 plants are grown, how many are expected to be double recessive (aabb)?',
      },
      accept: ['100'],
      unitHint: { vi: 'cây', en: 'plants' },
      explain: {
        vi: 'Tỉ lệ aabb = 1/4 × 1/4 = 1/16. Số cây aabb = 1600 × (1/16) = 100 cây.',
        en: 'Proportion of aabb = (1/4) × (1/4) = 1/16 → 1,600 / 16 = 100 plants.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Ở người, tính trạng thuận tay phải (A) trội hoàn toàn so với thuận tay trái (a). Một cặp vợ chồng đều thuận tay phải sinh con gái thuận tay trái. Xác suất để đứa con tiếp theo là con trai thuận tay phải là:',
        en: 'In humans, right-handedness (A) is dominant over left-handedness (a). Two right-handed parents have a left-handed daughter. What is the probability their next child is a right-handed boy?',
      },
      options: {
        vi: ['3/4 (75%)', '3/8 (37,5%)', '1/8 (12,5%)', '1/4 (25%)'],
        en: ['3/4 (75%)', '3/8 (37.5%)', '1/8 (12.5%)', '1/4 (25%)'],
      },
      answer: 1,
      explain: {
        vi: 'Bố mẹ đều Aa (vì sinh con aa). Phép lai Aa × Aa cho 3/4 A_ (thuận tay phải); xác suất sinh con trai là 1/2 → 3/4 × 1/2 = 3/8.',
        en: 'Both parents are Aa. Aa × Aa gives 3/4 right-handed (A_); probability of a boy is 1/2 → (3/4) × (1/2) = 3/8.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong trường hợp trội KHÔNG hoàn toàn ở cây hoa mõm chó (AA: đỏ, Aa: hồng, aa: trắng), phép lai giữa hai cây hoa hồng (Aa × Aa) cho tỉ lệ kiểu hình ở F1 là:',
        en: 'In incomplete dominance in snapdragons (AA red, Aa pink, aa white), crossing two pink plants (Aa × Aa) produces what F1 phenotypic ratio?',
      },
      options: {
        vi: ['3 đỏ : 1 trắng', '1 đỏ : 2 hồng : 1 trắng', '100% hoa hồng', '1 đỏ : 1 trắng'],
        en: ['3 red : 1 white', '1 red : 2 pink : 1 white', '100% pink', '1 red : 1 white'],
      },
      answer: 1,
      explain: {
        vi: 'Khi trội không hoàn toàn, mỗi kiểu gene ứng với một kiểu hình riêng: 1 AA (đỏ) : 2 Aa (hồng) : 1 aa (trắng).',
        en: 'With incomplete dominance, the phenotypic ratio matches the genotypic ratio: 1 red (AA) : 2 pink (Aa) : 1 white (aa).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Cà chua thân cao (A) trội hoàn toàn so với thân thấp (a); quả đỏ (B) trội hoàn toàn so với quả vàng (b). Cho lai cây thân cao, quả đỏ (AaBb) với cây thân thấp, quả vàng (aabb). Tỉ lệ cây thân cao, quả vàng (Aabb) ở F1 là:',
        en: 'Tall tomato (A) is dominant over dwarf (a); red fruit (B) over yellow (b). Crossing AaBb × aabb produces what proportion of tall, yellow-fruited offspring?',
      },
      options: {
        vi: ['9/16', '3/8', '1/4', '1/8'],
        en: ['9/16', '3/8', '1/4', '1/8'],
      },
      answer: 2,
      explain: {
        vi: 'Aa × aa → 1/2 Aa (cao); Bb × bb → 1/2 bb (vàng). Tỉ lệ cao, vàng (Aabb) = 1/2 × 1/2 = 1/4 (25%).',
        en: 'Aa × aa gives 1/2 Aa (tall); Bb × bb gives 1/2 bb (yellow) → (1/2) × (1/2) = 1/4.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh giải bài toán: "Cho phép lai P: AaBb × Aabb (trội hoàn toàn, phân li độc lập). Tìm tỉ lệ kiểu gene AaBb ở F1." Bước nào sau đây bị SAI?',
        en: 'A student solves: "Cross P: AaBb × Aabb (complete dominance, independent assortment). Find the F1 proportion of genotype AaBb." Which step is WRONG?',
      },
      steps: {
        vi: [
          'Bước 1: Tách từng cặp gene phân li độc lập: cặp 1 là Aa × Aa; cặp 2 là Bb × bb.',
          'Bước 2: Ở cặp 1 (Aa × Aa), xác suất thu được kiểu gene dị hợp Aa là 1/2 (50%).',
          'Bước 3: Ở cặp 2 (Bb × bb), xác suất thu được kiểu gene dị hợp Bb là 1/4 (25%).',
          'Bước 4: Nhân xác suất hai cặp để tính tỉ lệ kiểu gene AaBb ở đời con.',
        ],
        en: [
          'Step 1: Split into independent gene pairs: Pair 1 is Aa × Aa; Pair 2 is Bb × bb.',
          'Step 2: From Aa × Aa, the probability of heterozygous Aa is 1/2 (50%).',
          'Step 3: From Bb × bb, the probability of heterozygous Bb is 1/4 (25%).',
          'Step 4: Multiply the probabilities of both pairs to obtain the proportion of AaBb.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Phép lai Bb × bb cho 1/2 Bb : 1/2 bb, nên tỉ lệ Bb là 1/2 (50%), không phải 1/4. Kết quả đúng của AaBb là 1/2 × 1/2 = 1/4.',
        en: 'Step 3 is wrong! Bb × bb gives 1/2 Bb and 1/2 bb, so P(Bb) = 1/2, not 1/4. Correct P(AaBb) = 1/2 × 1/2 = 1/4.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Trong thí nghiệm lai 1 cặp tính trạng của Mendel, khi cho F2 tự thụ phấn, vì sao chỉ có 1/3 số cây kiểu hình trội ở F2 cho F3 đồng tính (100% trội), còn 2/3 số cây trội lại phân li ở F3?',
        en: 'In Mendel\'s monohybrid cross, when F2 dominant plants self-pollinate, why do only 1/3 breed true (100% dominant in F3) while 2/3 segregate?',
      },
      options: {
        vi: ['Vì trong nhóm kiểu hình trội F2 (3 phần), có 1 phần AA đồng hợp và 2 phần Aa dị hợp', 'Vì 2/3 số cây F2 bị đột biến thành lặn', 'Vì hạt phấn chỉ sống được ở 1/3 số cây', 'Vì allele trội biến mất sau 2 thế hệ'],
        en: ['Because among the 3 dominant F2 parts, 1 is homozygous AA and 2 are heterozygous Aa', 'Because 2/3 of F2 plants mutate to recessive', 'Because pollen survives in only 1/3 of plants', 'Because dominant alleles vanish after two generations'],
      },
      answer: 0,
      explain: {
        vi: 'Ở F2 có 1 AA : 2 Aa : 1 aa. Trong số 3 phần mang kiểu hình trội (AA + Aa), tỉ lệ đồng hợp AA chiếm 1/3 và dị hợp Aa chiếm 2/3.',
        en: 'In F2 (1 AA : 2 Aa : 1 aa), the dominant group consists of 1/3 AA (true-breeding) and 2/3 Aa (segregating 3:1).',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Cho phép lai AaBbDd × AaBbDd (3 cặp gene phân li độc lập, trội hoàn toàn). Tính số loại kiểu gene tối đa có thể xuất hiện ở đời con F1.',
        en: 'In a trihybrid cross AaBbDd × AaBbDd (3 independently assorting genes), what is the maximum number of distinct genotypes in F1?',
      },
      accept: ['27'],
      unitHint: { vi: 'kiểu gene', en: 'genotypes' },
      explain: {
        vi: 'Mỗi cặp dị hợp tự thụ (Aa × Aa) tạo 3 kiểu gene (AA, Aa, aa). Với 3 cặp độc lập: 3 × 3 × 3 = 3³ = 27 kiểu gene.',
        en: 'Each heterozygous pair yields 3 genotypes; across 3 independent pairs: 3³ = 27 genotypes.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong một phép lai 2 cặp tính trạng phân li độc lập, người ta thu được ở đời con tỉ lệ kiểu hình 3 : 3 : 1 : 1. Kiểu gene của cặp bố mẹ P phù hợp nhất là phép lai nào?',
        en: 'A dihybrid cross with independent assortment yields an F1 phenotypic ratio of 3 : 3 : 1 : 1. Which parental genotypes match this result?',
      },
      options: {
        vi: ['AaBb × AaBb', 'AaBb × aabb', 'AaBb × Aabb', 'AABB × aabb'],
        en: ['AaBb × AaBb', 'AaBb × aabb', 'AaBb × Aabb', 'AABB × aabb'],
      },
      answer: 2,
      explain: {
        vi: '3 : 3 : 1 : 1 = (3 : 1) × (1 : 1), tức là một cặp dị hợp × dị hợp (Aa × Aa) và một cặp lai phân tích (Bb × bb) → AaBb × Aabb (hoặc AaBb × aaBb).',
        en: '3:3:1:1 factors into (3:1) × (1:1), corresponding to Aa × Aa combined with Bb × bb (AaBb × Aabb).',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Cho phép lai P: AaBbdd × aaBbDd (các gene trội hoàn toàn, phân li độc lập). Xác suất thu được cá thể F1 mang kiểu hình trội về CẢ 3 tính trạng (A_B_D_) chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 18.75)?',
        en: 'Cross P: AaBbdd × aaBbDd (complete dominance, independent assortment). What PERCENTAGE (%) of F1 offspring show the dominant phenotype for ALL 3 traits (A_B_D_)?',
      },
      accept: ['18.75', '18,75'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Aa × aa → 1/2 A_; Bb × Bb → 3/4 B_; dd × Dd → 1/2 D_. Tỉ lệ A_B_D_ = 1/2 × 3/4 × 1/2 = 3/16 = 18,75%.',
        en: 'P(A_) = 1/2; P(B_) = 3/4; P(D_) = 1/2 → P(A_B_D_) = (1/2)(3/4)(1/2) = 3/16 = 18.75%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Cho lai giữa hai cây có kiểu gene AaBbDd × AaBbDd (trội hoàn toàn, phân li độc lập). Trong tổng số cá thể F1, tỉ lệ cá thể có kiểu gene ĐỒNG HỢP về ít nhất một cặp gene là bao nhiêu?',
        en: 'In the cross AaBbDd × AaBbDd (independent assortment), what fraction of F1 individuals are HOMOZYGOUS for at least one gene pair?',
      },
      options: {
        vi: ['1/8', '7/8', '27/64', '37/64'],
        en: ['1/8', '7/8', '27/64', '37/64'],
      },
      answer: 1,
      explain: {
        vi: 'Cá thể dị hợp cả 3 cặp (AaBbDd) chiếm tỉ lệ (1/2) × (1/2) × (1/2) = 1/8. Vậy tỉ lệ đồng hợp ít nhất 1 cặp = 1 - 1/8 = 7/8.',
        en: 'Triple heterozygotes (AaBbDd) occur at (1/2)³ = 1/8. Therefore, individuals homozygous at ≥ 1 locus = 1 − 1/8 = 7/8.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Cho phép lai P: AaBbDd × AabbDd (3 cặp gene phân li độc lập, trội hoàn toàn). Xác suất thu được ở F1 một cá thể mang đúng 2 tính trạng trội và 1 tính trạng lặn là bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: 'Cross P: AaBbDd × AabbDd (3 independently assorting genes, complete dominance). What PERCENTAGE (%) of F1 offspring express exactly 2 dominant traits and 1 recessive trait? (Round to 2 decimals)',
      },
      accept: ['46.88', '46,88', '46.875', '46,875'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Cặp A: 3/4 A_, 1/4 aa; cặp B: 1/2 B_, 1/2 bb; cặp D: 3/4 D_, 1/4 dd. Đúng 2 trội 1 lặn = P(A_B_dd) + P(A_bbD_) + P(aaB_D_) = (3/4×1/2×1/4) + (3/4×1/2×3/4) + (1/4×1/2×3/4) = 3/32 + 9/32 + 3/32 = 15/32 = 46,875% ≈ 46,88%.',
        en: 'A: 3/4 A_, 1/4 aa; B: 1/2 B_, 1/2 bb; D: 3/4 D_, 1/4 dd. Exactly 2 dominant = A_B_dd (3/32) + A_bbD_ (9/32) + aaB_D_ (3/32) = 15/32 = 46.88%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở một loài thực vật, A quy định thân cao trội hoàn toàn so với a (thân thấp); B quy định hoa đỏ trội hoàn toàn so với b (hoa trắng). Cho cây thân cao, hoa đỏ (P) tự thụ phấn, F1 thu được 4 loại kiểu hình trong đó thân thấp, hoa trắng chiếm 6,25%. Biết các gene phân li độc lập, tỉ lệ cây thân cao, hoa đỏ thuần chủng ở F1 là bao nhiêu?',
        en: 'Tall (A) > dwarf (a); red flower (B) > white (b), independently assorting. A tall red-flowered plant self-fertilizes; F1 has 4 phenotypes with 6.25% dwarf white. What fraction of ALL F1 plants are true-breeding tall red (AABB)?',
      },
      options: {
        vi: ['1/16 (6,25%)', '9/16 (56,25%)', '1/9 (11,11%)', '3/16 (18,75%)'],
        en: ['1/16 (6.25%)', '9/16 (56.25%)', '1/9 (11.11%)', '3/16 (18.75%)'],
      },
      answer: 0,
      explain: {
        vi: 'aabb = 6,25% = 1/16 → P phải là AaBb tự thụ phấn. Trong tổng số F1, kiểu gene đồng hợp trội AABB chiếm 1/4 × 1/4 = 1/16 (6,25%).',
        en: 'aabb = 6.25% = 1/16 means P is AaBb × AaBb. Across total F1, AABB accounts for (1/4) × (1/4) = 1/16 (6.25%).',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở người, hệ nhóm máu ABO do 3 allele Iᴬ, Iᴮ, Iᴼ quy định (Iᴬ = Iᴮ > Iᴼ). Một cặp vợ chồng đều có nhóm máu A và B sinh được người con đầu lòng có nhóm máu O. Xác suất để họ sinh được 2 người con tiếp theo gồm một bé có nhóm máu A và một bé có nhóm máu B (không phân biệt thứ tự sinh) là bao nhiêu?',
        en: 'Human ABO blood type is controlled by Iᴬ, Iᴮ, Iᴼ (Iᴬ = Iᴮ > Iᴼ). A couple with blood types A and B have a type O child. What is the probability their next two children consist of one type A and one type B (in either birth order)?',
      },
      options: {
        vi: ['1/16', '1/8', '1/4', '3/16'],
        en: ['1/16', '1/8', '1/4', '3/16'],
      },
      answer: 1,
      explain: {
        vi: 'Sinh con O (IᴼIᴼ) → bố mẹ là IᴬIᴼ × IᴮIᴼ. Con có P(A)=1/4, P(B)=1/4. Sinh 2 con gồm 1 A và 1 B (2 thứ tự: AB hoặc BA) = 2 × (1/4 × 1/4) = 2/16 = 1/8.',
        en: 'Parents must be IᴬIᴼ × IᴮIᴼ, giving P(A)=1/4 and P(B)=1/4 per birth. Two children being (A then B) or (B then A) = 2 × (1/4 × 1/4) = 1/8.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một bạn học sinh tính xác suất lấy ngẫu nhiên 1 cây thân cao hoa đỏ (A_B_) ở F1 của phép lai AaBb × AaBb là thuần chủng (AABB). Hãy chỉ ra bước giải SAI:',
        en: 'A student calculates the probability that a randomly picked tall red (A_B_) F1 plant from AaBb × AaBb is homozygous AABB. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Xác định phép lai AaBb × AaBb cho 9/16 tổng số cá thể mang kiểu hình A_B_.',
          'Bước 2: Trong số các cá thể ở F1, kiểu gene đồng hợp trội AABB chiếm tỉ lệ 1/16.',
          'Bước 3: Xác suất một cây A_B_ bất kỳ là thuần chủng AABB bằng 1/16 : 9/16 = 1/9.',
          'Bước 4: Vì vậy, tỉ lệ cây A_B_ không thuần chủng trong nhóm A_B_ chỉ còn 1/3.',
        ],
        en: [
          'Step 1: Determine that AaBb × AaBb yields 9/16 A_B_ phenotypes in F1.',
          'Step 2: Within total F1, the homozygous genotype AABB represents 1/16.',
          'Step 3: The conditional probability that a picked A_B_ plant is AABB equals (1/16) / (9/16) = 1/9.',
          'Step 4: Therefore, non-true-breeding plants among the A_B_ group make up 1/3.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Vì AABB chiếm 1/9 trong nhóm A_B_, nên phần không thuần chủng trong nhóm A_B_ phải là 1 - 1/9 = 8/9, không phải 1/3.',
        en: 'Step 4 is wrong! Since 1/9 of A_B_ plants are AABB, the remaining non-true-breeding fraction within A_B_ is 1 − 1/9 = 8/9, not 1/3.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Cho phép lai P: AaBb × AaBb (các gene phân li độc lập). Biết rằng A trội không hoàn toàn (AA: đỏ, Aa: hồng, aa: trắng), còn B trội hoàn toàn (B_: cao, bb: thấp). Số loại kiểu hình tối đa ở F1 là bao nhiêu?',
        en: 'In cross AaBb × AaBb (independent assortment), A shows incomplete dominance (AA red, Aa pink, aa white) while B shows complete dominance (B_ tall, bb dwarf). How many distinct phenotypes appear in F1?',
      },
      options: {
        vi: ['4 kiểu hình', '6 kiểu hình', '8 kiểu hình', '9 kiểu hình'],
        en: ['4 phenotypes', '6 phenotypes', '8 phenotypes', '9 phenotypes'],
      },
      answer: 1,
      explain: {
        vi: 'Aa × Aa (trội không hoàn toàn) cho 3 kiểu hình (đỏ, hồng, trắng); Bb × Bb (trội hoàn toàn) cho 2 kiểu hình (cao, thấp). Tổng số KH = 3 × 2 = 6 kiểu hình.',
        en: 'Aa × Aa (incomplete dominance) gives 3 phenotypes; Bb × Bb (complete dominance) gives 2 phenotypes → 3 × 2 = 6 phenotypes.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Cho phép lai P: AaBbDdEe × AabbDdEe (4 cặp gene phân li độc lập, trội hoàn toàn). Tính số loại kiểu hình tối đa có thể xuất hiện ở đời con F1.',
        en: 'Cross P: AaBbDdEe × AabbDdEe (4 independently assorting genes, complete dominance). What is the maximum number of distinct F1 phenotypes?',
      },
      accept: ['16'],
      unitHint: { vi: 'kiểu hình', en: 'phenotypes' },
      explain: {
        vi: 'Mỗi cặp lai (Aa×Aa, Bb×bb, Dd×Dd, Ee×Ee) đều cho 2 loại kiểu hình (trội hoặc lặn). Tổng số kiểu hình = 2 × 2 × 2 × 2 = 16.',
        en: 'Each of the 4 crosses yields 2 phenotypes (dominant or recessive) → 2⁴ = 16 phenotypes.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở một loài thực vật, cho cây thuần chủng thân cao, hoa đỏ lai với cây thân thấp, hoa trắng thu được F1 100% thân cao, hoa đỏ. Cho F1 tự thụ phấn thu được F2 gồm 4 kiểu hình, trong đó có 225 cây thân cao, hoa trắng. Tổng số cây thu được ở F2 theo lý thuyết là:',
        en: 'True-breeding tall red crossed with dwarf white gives 100% tall red F1. Selfing F1 yields 4 phenotypes in F2 including 225 tall white plants. How many total F2 plants are expected?',
      },
      options: {
        vi: ['900 cây', '1200 cây', '1600 cây', '3600 cây'],
        en: ['900 plants', '1,200 plants', '1,600 plants', '3,600 plants'],
      },
      answer: 1,
      explain: {
        vi: 'F1 dị hợp 2 cặp (AaBb) tự thụ → F2 phân li 9:3:3:1. Thân cao, hoa trắng (A_bb) chiếm 3/16 tổng số cây = 225 → Tổng số cây F2 = 225 × 16 / 3 = 1200 cây.',
        en: 'Tall white (A_bb) represents 3/16 of F2 = 225 plants → Total F2 = 225 × 16 / 3 = 1,200 plants.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Phép lai P: AaBb × AaBb cho F1. Nếu chọn ngẫu nhiên 1 cây ở F1, xác suất chọn được cây dị hợp về ĐÚNG 1 cặp gene là bao nhiêu?',
        en: 'From AaBb × AaBb, if one F1 plant is picked at random, what is the probability it is heterozygous at EXACTLY 1 gene pair?',
      },
      options: {
        vi: ['1/4 (25%)', '1/2 (50%)', '3/8 (37,5%)', '9/16 (56,25%)'],
        en: ['1/4 (25%)', '1/2 (50%)', '3/8 (37.5%)', '9/16 (56.25%)'],
      },
      answer: 1,
      explain: {
        vi: 'Dị hợp đúng 1 cặp gồm: (Aa + đồng hợp B) hoặc (đồng hợp A + Bb). P = (1/2 × 1/2) + (1/2 × 1/2) = 1/4 + 1/4 = 1/2 (50%).',
        en: 'Heterozygous at 1 locus = P(Aa)P(BB or bb) + P(AA or aa)P(Bb) = (1/2)(1/2) + (1/2)(1/2) = 1/2 (50%).',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Cho 3 cặp gene phân li độc lập, trội hoàn toàn. Thực hiện phép lai P: AaBbDd × AaBbDd. Trong số các cá thể mang kiểu hình trội cả 3 tính trạng (A_B_D_) ở F1, tỉ lệ cá thể có kiểu gene dị hợp 2 cặp gene chiếm bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'Cross P: AaBbDd × AaBbDd (3 independent genes, complete dominance). Among ONLY the F1 offspring with all 3 dominant phenotypes (A_B_D_), what PERCENTAGE (%) are heterozygous for exactly 2 loci? (Round to 2 decimals)',
      },
      accept: ['44.44', '44,44'],
      tolerance: 0.06,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Trong nhóm trội A_ (1 AA : 2 Aa), đồng hợp trội = 1/3, dị hợp = 2/3. Chọn 2 cặp dị hợp và 1 cặp đồng hợp trội trong 3 cặp: C(3,2) × (2/3)² × (1/3)¹ = 3 × (4/9) × (1/3) = 12/27 = 4/9 ≈ 44,44%.',
        en: 'Within A_B_D_, each locus has P(homozygous) = 1/3 and P(heterozygous) = 2/3. Exactly 2 heterozygous = C(3,2) × (2/3)² × (1/3) = 12/27 = 4/9 ≈ 44.44%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phả hệ', en: 'Advanced • Pedigree' },
      q: {
        vi: 'Ở người, bệnh X do allele lặn nằm trên NST thường quy định (aa). Bố và mẹ của người chồng đều bình thường nhưng anh trai của chồng bị bệnh X. Bố của người vợ bị bệnh X, mẹ vợ bình thường (và người vợ cũng bình thường). Nếu cặp vợ chồng này sinh 1 đứa con, xác suất đứa con bị bệnh X là bao nhiêu?',
        en: 'Autosomal recessive disorder X (aa). Both parents of the husband are normal, but the husband has an affected brother. The wife is normal, her father has disorder X, and her mother is normal. What is the probability their child will have disorder X?',
      },
      options: {
        vi: ['1/4 (25%)', '1/6 (16,7%)', '1/8 (12,5%)', '1/12 (8,3%)'],
        en: ['1/4 (25%)', '1/6 (16.7%)', '1/8 (12.5%)', '1/12 (8.3%)'],
      },
      answer: 1,
      explain: {
        vi: 'Người chồng bình thường có bố mẹ Aa × Aa → xác suất chồng mang Aa là 2/3 (giao tử a = 2/3 × 1/2 = 1/3). Người vợ bình thường có bố aa → chắc chắn 100% là Aa (giao tử a = 1/2). Con bị bệnh aa = 1/3 × 1/2 = 1/6.',
        en: 'Husband is normal from Aa × Aa parents → P(Aa) = 2/3 → P(a sperm) = 1/3. Wife has an aa father → definitely Aa → P(a egg) = 1/2. Child aa = 1/3 × 1/2 = 1/6.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Xét 4 cặp gene (A,a; B,b; D,d; E,e) nằm trên 4 cặp NST thường khác nhau, mỗi gene quy định 1 tính trạng, trội hoàn toàn. Cho P tự thụ phấn: AaBbDdEe × AaBbDdEe. Xác suất để một cá thể F1 bất kỳ mang kiểu hình gồm 3 tính trạng trội và 1 tính trạng lặn là bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: '4 independent genes with complete dominance: AaBbDdEe × AaBbDdEe. What PERCENTAGE (%) of F1 offspring display 3 dominant traits and 1 recessive trait? (Round to 2 decimals)',
      },
      accept: ['42.19', '42,19', '42.18', '42,18'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Ở mỗi cặp Aa × Aa: P(trội) = 3/4, P(lặn) = 1/4. 3 trội và 1 lặn trong 4 cặp = C(4,3) × (3/4)³ × (1/4)¹ = 4 × (27/64) × (1/4) = 27/64 = 42,1875% ≈ 42,19%.',
        en: 'Each locus gives P(dom)=3/4, P(rec)=1/4. Probability of 3 dom + 1 rec = C(4,3) × (3/4)³ × (1/4) = 27/64 ≈ 42.19%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Quần thể/Tự thụ', en: 'Advanced • Logic' },
      q: {
        vi: 'Một cây đậu Hà Lan có kiểu gene dị hợp 1 cặp gene (Aa). Cho cây này tự thụ phấn liên tiếp qua 3 thế hệ (tới F3). Tỉ lệ cây mang kiểu hình lặn (aa) ở F3 chiếm bao nhiêu?',
        en: 'A garden pea plant with genotype Aa self-pollinates strictly for 3 generations (up to F3). What fraction of F3 plants show the recessive phenotype (aa)?',
      },
      options: {
        vi: ['1/4 (25%)', '3/8 (37,5%)', '7/16 (43,75%)', '15/32 (46,875%)'],
        en: ['1/4 (25%)', '3/8 (37.5%)', '7/16 (43.75%)', '15/32 (46.875%)'],
      },
      answer: 2,
      explain: {
        vi: 'Sau 3 thế hệ tự thụ phấn từ Aa: Aa còn (1/2)³ = 1/8. AA và aa mỗi loại chiếm (1 - 1/8)/2 = 7/16 = 43,75%.',
        en: 'After 3 selfing generations from Aa: heterozygotes = (1/2)³ = 1/8. Homozygous aa = (1 − 1/8)/2 = 7/16 (43.75%).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Ở một loài thực vật, xét 3 gene A, B, D phân li độc lập, trội hoàn toàn. Cho P: AaBbDd × AabbDd. Một học sinh giải để tìm tỉ lệ kiểu gene có ĐÚNG 2 allele trội trong tổng số F1. Bước nào SAI?',
        en: 'Three independent genes A, B, D (complete dominance): P = AaBbDd × AabbDd. A student calculates the F1 fraction having EXACTLY 2 dominant alleles. Which step is WRONG?',
      },
      steps: {
        vi: [
          'Bước 1: Tổng số allele tối đa của 3 gene trong 1 cá thể lưỡng bội là 6 allele (từ 0 đến 6 allele trội).',
          'Bước 2: Ở cặp B (Bb × bb), chỉ tạo 1/2 Bb (1 allele trội) và 1/2 bb (0 allele trội).',
          'Bước 3: Nếu lấy Bb (1 allele trội), hai cặp A và D còn lại phải cung cấp thêm đúng 1 allele trội (tức 1 từ A + 0 từ D hoặc 0 từ A + 1 từ D).',
          'Bước 4: Vì phép lai Aa × Aa và Dd × Dd đối xứng nhau nên tỉ lệ có đúng 2 allele trội luôn bằng 1/2 tổng số F1.',
        ],
        en: [
          'Step 1: A diploid individual carries 6 alleles across these 3 loci (0 to 6 dominant alleles).',
          'Step 2: From Bb × bb, offspring get either Bb (1 dom allele, prob 1/2) or bb (0 dom alleles, prob 1/2).',
          'Step 3: If Bb is present (1 dom), loci A and D must contribute 1 more dom allele together (1+0 or 0+1).',
          'Step 4: By symmetry of Aa × Aa and Dd × Dd, individuals with exactly 2 dominant alleles always equal 1/2 of F1.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Tính đúng: (1/2 Bb × [P(1 trội từ A,D) = 2×(1/2×1/4)=1/4]) + (1/2 bb × [P(2 trội từ A,D) = 1/4×1/4 + 1/2×1/2 + 1/4×1/4 = 6/16]) = 1/8 + 3/16 = 5/16 (≠ 1/2).',
        en: 'Step 4 is wrong! Exact sum: P(Bb)×P(1 dom in A,D) + P(bb)×P(2 dom in A,D) = (1/2)(4/16) + (1/2)(6/16) = 5/16, not 1/2.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở một loài động vật, cho phép lai giữa các cá thể có kiểu gene AaBbDd × AaBbdd (trội hoàn toàn, phân li độc lập). Nếu chọn ngẫu nhiên 2 cá thể ở F1 có kiểu hình A_B_dd, xác suất để cả 2 cá thể này đều có kiểu gene ĐỒNG HỢP (AABBdd) là bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: 'Cross AaBbDd × AaBbdd (independent assortment, complete dominance). If 2 random F1 individuals with phenotype A_B_dd are picked, what PERCENTAGE (%) probability is there that BOTH have genotype AABBdd? (Round to 2 decimals)',
      },
      accept: ['1.23', '1,23'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Trong nhóm A_B_dd, xác suất 1 cá thể là AABBdd = P(AA|A_) × P(BB|B_) × P(dd|dd) = (1/3) × (1/3) × 1 = 1/9. Xác suất cả 2 cá thể đều là AABBdd = (1/9)² = 1/81 ≈ 1,23%.',
        en: 'Within A_B_dd, P(AABBdd) for 1 individual = (1/3) × (1/3) × 1 = 1/9. For BOTH = (1/9)² = 1/81 ≈ 1.23%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Xét 1 gene có 2 allele A và a (trội hoàn toàn), 1 gene khác có 3 allele b₁, b₂, b₃ (b₁ > b₂ > b₃) nằm trên 2 cặp NST thường khác nhau. Phép lai nào sau đây tạo ra đời con có TỐI ĐA 6 loại kiểu gene và 4 loại kiểu hình?',
        en: 'Gene 1 has 2 alleles (A > a); Gene 2 on another autosome has 3 alleles (b₁ > b₂ > b₃). Which cross can produce AT MOST 6 genotypes and 4 phenotypes?',
      },
      options: {
        vi: ['Aa b₁b₂ × Aa b₂b₃', 'Aa b₁b₃ × aa b₂b₃', 'Aa b₁b₂ × aa b₁b₂', 'AA b₁b₃ × Aa b₁b₂'],
        en: ['Aa b₁b₂ × Aa b₂b₃', 'Aa b₁b₃ × aa b₂b₃', 'Aa b₁b₂ × aa b₁b₂', 'AA b₁b₃ × Aa b₁b₂'],
      },
      answer: 2,
      explain: {
        vi: 'Ở phép lai Aa b₁b₂ × aa b₁b₂: cặp Aa × aa tạo 2 KG (Aa, aa) và 2 KH; cặp b₁b₂ × b₁b₂ tạo 3 KG (b₁b₁, b₁b₂, b₂b₂) và 2 KH (b₁_, b₂b₂). Tổng = 2 × 3 = 6 kiểu gene và 2 × 2 = 4 kiểu hình.',
        en: 'In Aa b₁b₂ × aa b₁b₂: Aa × aa gives 2 genotypes and 2 phenotypes; b₁b₂ × b₁b₂ gives 3 genotypes and 2 phenotypes → 2 × 3 = 6 genotypes and 2 × 2 = 4 phenotypes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Ở một loài thực vật, màu hoa do 1 gene có 2 allele quy định (A: đỏ trội hoàn toàn so với a: trắng). Cho cây hoa đỏ thuần chủng lai với cây hoa trắng thu được F1. Cho F1 tự thụ phấn thu được F2. Nếu loại bỏ toàn bộ cây hoa trắng ở F2, sau đó cho các cây hoa đỏ F2 giao phấn ngẫu nhiên với nhau thu được F3. Tỉ lệ cây hoa trắng ở F3 là bao nhiêu?',
        en: 'Flower color: A (red) > a (white). True-breeding red × white gives F1; selfing F1 yields F2. All white F2 plants are removed, and the remaining red F2 plants interbreed randomly to produce F3. What fraction of F3 are white?',
      },
      options: {
        vi: ['1/4 (25%)', '1/6 (16,7%)', '1/9 (11,1%)', '1/16 (6,25%)'],
        en: ['1/4 (25%)', '1/6 (16.7%)', '1/9 (11.1%)', '1/16 (6.25%)'],
      },
      answer: 2,
      explain: {
        vi: 'Các cây hoa đỏ F2 gồm 1/3 AA : 2/3 Aa. Tần số giao tử tạo ra: A = 2/3, a = 1/3. Khi giao phấn ngẫu nhiên, tỉ lệ cây hoa trắng aa ở F3 = (1/3) × (1/3) = 1/9.',
        en: 'Red F2 plants are 1/3 AA : 2/3 Aa, giving allele frequencies A = 2/3 and a = 1/3. Random mating yields aa = (1/3)² = 1/9.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở một loài thực vật, A (cao) > a (thấp); B (đỏ) > b (trắng), 2 gene phân li độc lập. Lấy các cây thân cao, hoa đỏ (F2 của phép lai AaBb × AaBb) cho TỰ THỤ PHẤN bắt buộc (mỗi cây tự thụ cho số con bằng nhau) thu được F3. Tỉ lệ cây thân thấp, hoa trắng (aabb) thu được ở F3 chiếm bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: 'A (tall) > a (dwarf); B (red) > b (white), independent assortment. Take the tall red (A_B_) F2 plants from AaBb × AaBb and let each SELF-POLLINATE equally to produce F3. What PERCENTAGE (%) of F3 are dwarf white (aabb)? (Round to 2 decimals)',
      },
      accept: ['2.78', '2,78'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Trong nhóm A_B_ ở F2 có: 1/9 AABB, 2/9 AABb, 2/9 AaBB, 4/9 AaBb. Chỉ có AaBb tự thụ phấn mới tạo aabb với tỉ lệ 1/16. Vậy aabb ở F3 = 4/9 × 1/16 = 1/36 ≈ 2,78%.',
        en: 'In F2 A_B_, genotypes are 1/9 AABB, 2/9 AABb, 2/9 AaBB, 4/9 AaBb. Only AaBb yields aabb (1/16) on selfing → 4/9 × 1/16 = 1/36 ≈ 2.78%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phả hệ', en: 'Advanced • Pedigree' },
      q: {
        vi: 'Xét 2 bệnh di truyền phân li độc lập trên 2 NST thường khác nhau ở người: bệnh P (do allele lặn p) và bệnh Q (do allele lặn q). Một cặp vợ chồng đều bình thường; người chồng có bố bị cả 2 bệnh P và Q; người vợ có mẹ bị bệnh P và anh trai bị bệnh Q (bố mẹ vợ bình thường về Q). Xác suất đứa con đầu lòng của họ bình thường cả hai bệnh là:',
        en: 'Two independent autosomal recessive diseases: P (pp) and Q (qq). A normal couple: the husband\'s father has BOTH P and Q; the wife\'s mother has P, and her brother has Q (her parents are normal for Q). What is the probability their first child is healthy for both traits?',
      },
      options: {
        vi: ['1/2 (50%)', '5/8 (62,5%)', '9/16 (56,25%)', '2/3 (66,7%)'],
        en: ['1/2 (50%)', '5/8 (62.5%)', '9/16 (56.25%)', '2/3 (66.7%)'],
      },
      answer: 1,
      explain: {
        vi: 'Bệnh P: Chồng Pp (bố pp), Vợ Pp (mẹ pp) → Con bình thường P_ = 3/4. Bệnh Q: Chồng Qq (bố qq), Vợ bình thường (bố mẹ Qq × Qq) có 1/3 QQ : 2/3 Qq (giao tử q = 1/3) → Con bị Q (qq) = 1/2 × 1/3 = 1/6 → Con bình thường Q_ = 5/6. Chung cả 2 bệnh: 3/4 × 5/6 = 15/24 = 5/8.',
        en: 'For P: Pp × Pp → P(healthy) = 3/4. For Q: husband is Qq, wife is 1/3 QQ : 2/3 Qq (q = 1/3) → P(qq) = 1/6 → P(healthy) = 5/6. Both healthy = (3/4) × (5/6) = 5/8.',
      },
    },
  ],

  // =========================================================================
  // L2_2: MỞ RỘNG HỌC THUYẾT MENDEL (TƯƠNG TÁC GENE) — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l2_2: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Hiện tượng nhiều gene không allele cùng tác động qua lại để quy định sự hình thành một tính trạng chung gọi là gì?',
        en: 'What is the phenomenon in which multiple non-allelic genes act together to determine a single phenotype?',
      },
      options: {
        vi: ['Trội hoàn toàn', 'Tương tác gene (không allele)', 'Hoán vị gene', 'Đột biến đa bội'],
        en: ['Complete dominance', 'Gene interaction (epistasis / complementary interaction)', 'Crossing over', 'Polyploidy'],
      },
      answer: 1,
      explain: {
        vi: 'Tương tác gene là sự tác động qua lại giữa sản phẩm (protein/enzyme) của các gene không allele trong việc hình thành một kiểu hình.',
        en: 'Non-allelic gene interaction occurs when protein/enzyme products of different loci collaborate to shape a single trait.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Tỉ lệ phân li kiểu hình ở F2 nào sau đây là dấu hiệu đặc trưng nhất của tương tác BỔ SUNG khi lai hai dòng thuần chủng (AAbb × aaBB)?',
        en: 'Which F2 phenotypic ratio is a classic hallmark of COMPLEMENTARY gene interaction from crossing AAbb × aaBB?',
      },
      options: {
        vi: ['3 : 1', '9 : 7', '1 : 1 : 1 : 1', '1 : 2 : 1'],
        en: ['3 : 1', '9 : 7', '1 : 1 : 1 : 1', '1 : 2 : 1'],
      },
      answer: 1,
      explain: {
        vi: '9 : 7 (hoặc 9 : 6 : 1, 9 : 3 : 4) là biến dạng của 9 : 3 : 3 : 1 đặc trưng cho tương tác bổ sung giữa 2 cặp gene phân li độc lập.',
        en: '9:7 (along with 9:6:1 and 9:3:4) is a modified 9:3:3:1 ratio characteristic of complementary gene interaction.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Các tỉ lệ kiểu hình như 12 : 3 : 1 hoặc 13 : 3 ở F2 thường đặc trưng cho loại tương tác gene nào?',
        en: 'F2 ratios such as 12 : 3 : 1 or 13 : 3 are characteristic of which type of gene interaction?',
      },
      options: {
        vi: ['Tương tác bổ sung', 'Tương tác át chế (Epistasis)', 'Di truyền liên kết giới tính', 'Di truyền ngoài nhân'],
        en: ['Complementary interaction', 'Epistasis (dominant suppression)', 'Sex-linked inheritance', 'Extranuclear inheritance'],
      },
      answer: 1,
      explain: {
        vi: 'Tương tác át chế xảy ra khi một allele (thường là allele trội của locus này) che lấp hoặc ngăn cản sự biểu hiện kiểu hình của locus khác, tạo tỉ lệ 12:3:1 hoặc 13:3.',
        en: 'In dominant epistasis, an allele at one locus masks expression at another locus, yielding 12:3:1 or 13:3 ratios.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Tương tác CỘNG GỘP (tính trạng đa gene) thường gặp ở những tính trạng nào ở người và vật nuôi, cây trồng?',
        en: 'Polygenic (additive) inheritance is most commonly seen in which types of traits in humans, livestock, and crops?',
      },
      options: {
        vi: ['Nhóm máu ABO', 'Các tính trạng số lượng như chiều cao, cân nặng, màu da, sản lượng sữa', 'Bệnh mù màu đỏ-lục', 'Hình dạng hạt đậu (trơn hay nhăn)'],
        en: ['ABO blood groups', 'Quantitative traits like height, body weight, skin color, and milk yield', 'Red-green color blindness', 'Pea seed shape (round vs wrinkled)'],
      },
      answer: 1,
      explain: {
        vi: 'Các tính trạng số lượng biến thiên liên tục (chiều cao, màu da, năng suất) thường do nhiều gene cùng quy định theo kiểu cộng gộp.',
        en: 'Continuous quantitative traits (height, skin tone, yield) are typically governed by additive polygenic inheritance.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Trong tương tác bổ sung 9 đỏ : 7 trắng (A_B_ quy định hoa đỏ; A_bb, aaB_, aabb quy định hoa trắng), kiểu gene nào sau đây cho hoa ĐỎ?',
        en: 'In a 9 red : 7 white complementary interaction (A_B_ = red; A_bb, aaB_, aabb = white), which genotype produces RED flowers?',
      },
      options: {
        vi: ['AAbb', 'aaBB', 'AaBb', 'aabb'],
        en: ['AAbb', 'aaBB', 'AaBb', 'aabb'],
      },
      answer: 2,
      explain: {
        vi: 'Chỉ khi có mặt đồng thời cả allele trội A và allele trội B (A_B_) thì mới tổng hợp được sắc tố đỏ.',
        en: 'Both dominant alleles A and B (A_B_) are required together to produce the red pigment.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Hiện tượng một gene duy nhất tác động đến sự biểu hiện của nhiều tính trạng khác nhau trên cơ thể (ví dụ bệnh hồng cầu hình liềm ở người) gọi là gì?',
        en: 'What is the phenomenon where a single gene influences multiple distinct phenotypic traits (e.g., sickle-cell allele)?',
      },
      options: {
        vi: ['Tính đa hiệu của gene (Gene đa hiệu)', 'Tương tác cộng gộp', 'Hoán vị gene', 'Đột biến lệch bội'],
        en: ['Pleiotropy', 'Polygenic inheritance', 'Crossing over', 'Aneuploidy'],
      },
      answer: 0,
      explain: {
        vi: 'Gene đa hiệu (pleiotropy) là trường hợp một gene ảnh hưởng đến nhiều tính trạng (ví dụ đột biến HbS gây hồng cầu liềm, thiếu máu, tổn thương tim/thận...).',
        en: 'Pleiotropy occurs when one gene affects multiple traits (e.g., HbS alters RBC shape and causes organ complications).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Khi tổng tỉ lệ các loại kiểu hình ở F2 bằng 16 (ví dụ 9:7 = 16, 12:3:1 = 16, 9:6:1 = 16), ta có thể suy ra F1 dị hợp mấy cặp gene phân li độc lập?',
        en: 'When F2 phenotype ratios sum to 16 (e.g., 9:7, 12:3:1, 9:6:1), how many independently assorting gene pairs was F1 heterozygous for?',
      },
      options: {
        vi: ['1 cặp gene', '2 cặp gene (AaBb)', '3 cặp gene', '4 cặp gene'],
        en: ['1 gene pair', '2 gene pairs (AaBb)', '3 gene pairs', '4 gene pairs'],
      },
      answer: 1,
      explain: {
        vi: '16 tổ hợp = 4 loại giao tử × 4 loại giao tử, chứng tỏ F1 dị hợp 2 cặp gene (AaBb) phân li độc lập.',
        en: '16 combinations = 4 × 4 gametes, indicating F1 was heterozygous for two independent gene pairs (AaBb).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ví dụ nào sau đây thể hiện hiện tượng "đồng trội" (codominance) ở người?',
        en: 'Which example demonstrates codominance in humans?',
      },
      options: {
        vi: ['Nhóm máu AB (kiểu gene IᴬIᴮ biểu hiện cả kháng nguyên A và B trên hồng cầu)', 'Bệnh bạch tạng (aa)', 'Màu mắt nâu trội hoàn toàn so với xanh', 'Bệnh máu khó đông'],
        en: ['AB blood type (IᴬIᴮ expresses both A and B antigens simultaneously)', 'Albinism (aa)', 'Brown eyes dominant over blue', 'Hemophilia'],
      },
      answer: 0,
      explain: {
        vi: 'Ở người nhóm máu AB (IᴬIᴮ), cả hai allele Iᴬ và Iᴮ cùng biểu hiện đầy đủ và độc lập trên bề mặt hồng cầu.',
        en: 'In AB blood type (IᴬIᴮ), both alleles are fully and simultaneously expressed on red blood cells.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Nếu chiều cao cây ngô tuân theo tương tác cộng gộp do 3 cặp gene (A, B, D) quy định, kiểu gene nào sau đây cho cây cao nhất?',
        en: 'If corn height is governed by 3 additive genes (A, B, D), which genotype produces the tallest plant?',
      },
      options: {
        vi: ['aabbdd', 'AaBbDd', 'AABBDD', 'AAbbdd'],
        en: ['aabbdd', 'AaBbDd', 'AABBDD', 'AAbbdd'],
      },
      answer: 2,
      explain: {
        vi: 'Trong tương tác cộng gộp, số lượng allele trội càng nhiều thì biểu hiện tính trạng càng tăng; AABBDD có tối đa 6 allele trội.',
        en: 'In additive polygenic inheritance, more dominant alleles yield greater trait intensity; AABBDD has the maximum 6 dominant alleles.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Khác với giả thuyết thuần túy cổ điển "1 gene — 1 tính trạng", học thuyết Mendel mở rộng chứng minh điều gì?',
        en: 'Beyond the strict classical "1 gene — 1 trait" model, what does extended Mendelian genetics show?',
      },
      options: {
        vi: ['Một gene chỉ tồn tại ở vi khuẩn', 'Nhiều gene có thể tương tác quy định 1 tính trạng, hoặc 1 gene có thể ảnh hưởng nhiều tính trạng và có nhiều hơn 2 allele', 'Các allele không phân li trong giảm phân', 'Kiểu hình không phụ thuộc vào kiểu gene'],
        en: ['Genes exist only in bacteria', 'Multiple genes can interact for one trait, one gene can have multiple alleles, or affect multiple traits (pleiotropy)', 'Alleles never segregate in meiosis', 'Phenotype is independent of genotype'],
      },
      answer: 1,
      explain: {
        vi: 'Mở rộng Mendel bổ sung: đa allele, trội không hoàn toàn, đồng trội, tương tác gene (bổ sung, át chế, cộng gộp) và gene đa hiệu.',
        en: 'Extensions of Mendel include multiple alleles, incomplete dominance, codominance, epistasis/complementary/polygenic interactions, and pleiotropy.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Ở một loài hoa, A_B_ cho hoa đỏ; các kiểu gene còn lại (A_bb, aaB_, aabb) cho hoa trắng. Cho lai phân tích cây hoa đỏ dị hợp 2 cặp gene (AaBb × aabb). Tỉ lệ kiểu hình đời con là:',
        en: 'In a flower, A_B_ gives red; A_bb, aaB_, aabb give white. Test-cross AaBb × aabb. What is the offspring phenotypic ratio?',
      },
      options: {
        vi: ['3 đỏ : 1 trắng', '1 đỏ : 3 trắng', '9 đỏ : 7 trắng', '1 đỏ : 1 trắng'],
        en: ['3 red : 1 white', '1 red : 3 white', '9 red : 7 white', '1 red : 1 white'],
      },
      answer: 1,
      explain: {
        vi: 'AaBb × aabb cho 1 AaBb (đỏ) : 1 Aabb (trắng) : 1 aaBb (trắng) : 1 aabb (trắng) → 1 hoa đỏ : 3 hoa trắng.',
        en: 'AaBb × aabb gives 1 AaBb (red) and 3 white classes (Aabb, aaBb, aabb) → 1 red : 3 white.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Ở bí ngô: A_B_ quả dẹt; A_bb và aaB_ quả tròn; aabb quả dài. Lai cây quả dẹt (AaBb) với cây quả tròn (Aabb) thu được F1 có tỉ lệ kiểu hình là:',
        en: 'In squash: A_B_ disk, A_bb & aaB_ sphere, aabb long. Crossing AaBb × Aabb gives what F1 phenotypic ratio?',
      },
      options: {
        vi: ['3 dẹt : 4 tròn : 1 dài', '9 dẹt : 6 tròn : 1 dài', '3 dẹt : 1 tròn', '1 dẹt : 2 tròn : 1 dài'],
        en: ['3 disk : 4 sphere : 1 long', '9 disk : 6 sphere : 1 long', '3 disk : 1 sphere', '1 disk : 2 sphere : 1 long'],
      },
      answer: 0,
      explain: {
        vi: 'Aa×Aa → 3/4 A_, 1/4 aa; Bb×bb → 1/2 B_, 1/2 bb. Dẹt (A_B_) = 3/8; Dài (aabb) = 1/8; Tròn (A_bb + aaB_) = 3/8 + 1/8 = 4/8 → 3 dẹt : 4 tròn : 1 dài.',
        en: 'Disk A_B_ = (3/4)(1/2) = 3/8; Long aabb = (1/4)(1/2) = 1/8; Sphere = 4/8 → 3 disk : 4 sphere : 1 long.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Ở một loài thực vật, chiều cao cây do 2 cặp gene tương tác cộng gộp (A,a; B,b). Cây thấp nhất (aabb) cao 100 cm, cứ có thêm 1 allele trội thì cây cao thêm 10 cm. Một cây có kiểu gene AaBB cao bao nhiêu cm?',
        en: 'Plant height is controlled by 2 additive genes (A,a; B,b). The shortest plant (aabb) is 100 cm, and each dominant allele adds 10 cm. How tall (in cm) is a plant with genotype AaBB?',
      },
      accept: ['130'],
      unitHint: { vi: 'cm', en: 'cm' },
      explain: {
        vi: 'AaBB có 3 allele trội (1 A và 2 B). Chiều cao = 100 + 3 × 10 = 130 cm.',
        en: 'AaBB carries 3 dominant alleles (one A, two B) → 100 + 3 × 10 = 130 cm.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Ở một loài chuột, allele A quy định lông xám trội so với a (lông đen); gene C quy định khả năng tổng hợp sắc tố, còn đồng hợp lặn cc át chế làm lông bạch tạng (A_cc và aacc đều bạch tạng). Cho lai AaCc × AaCc, tỉ lệ kiểu hình ở F1 là:',
        en: 'In mice, A gives agouti over a (black); CC/Cc allows pigment, whereas cc causes albino regardless of A. Crossing AaCc × AaCc yields what F1 phenotypic ratio?',
      },
      options: {
        vi: ['9 xám : 3 đen : 4 bạch tạng', '12 xám : 3 đen : 1 bạch tạng', '9 xám : 7 bạch tạng', '13 bạch tạng : 3 xám'],
        en: ['9 agouti : 3 black : 4 albino', '12 agouti : 3 black : 1 albino', '9 agouti : 7 albino', '13 albino : 3 agouti'],
      },
      answer: 0,
      explain: {
        vi: '9 A_C_ (xám) : 3 aaC_ (đen) : 4 (3 A_cc + 1 aacc) bạch tạng → tỉ lệ 9 : 3 : 4 (át chế lặn).',
        en: '9 A_C_ (agouti) : 3 aaC_ (black) : 4 (3 A_cc + 1 aacc) albino → 9:3:4 recessive epistasis.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Ở gà, allele I át chế allele C tạo lông trắng (I_C_, I_cc, iicc đều lông trắng; chỉ iiC_ lông màu). Một học sinh giải phép lai IiCc × iiCc. Tìm bước SAI:',
        en: 'In chickens, I masks C (only iiC_ is colored; all others are white). A student analyzes the cross IiCc × iiCc. Which step is WRONG?',
      },
      steps: {
        vi: [
          'Bước 1: Xét cặp Ii × ii → thu được 1/2 Ii và 1/2 ii.',
          'Bước 2: Xét cặp Cc × Cc → thu được 3/4 C_ và 1/4 cc.',
          'Bước 3: Gà lông màu có kiểu gene iiC_ chiếm tỉ lệ 1/2 × 3/4 = 3/8 (37,5%).',
          'Bước 4: Gà lông trắng chiếm phần còn lại nên có tỉ lệ kiểu hình là 13 trắng : 3 màu.',
        ],
        en: [
          'Step 1: For locus I (Ii × ii), offspring are 1/2 Ii and 1/2 ii.',
          'Step 2: For locus C (Cc × Cc), offspring are 3/4 C_ and 1/4 cc.',
          'Step 3: Colored chickens (iiC_) occur at (1/2) × (3/4) = 3/8 (37.5%).',
          'Step 4: Since white chickens make up the remainder, the phenotypic ratio is 13 white : 3 colored.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Tỉ lệ lông màu là 3/8 nên lông trắng là 1 - 3/8 = 5/8. Tỉ lệ kiểu hình của phép lai này là 5 trắng : 3 màu (13:3 chỉ là của phép lai IiCc × IiCc).',
        en: 'Step 4 is wrong! Colored is 3/8 and white is 5/8 → ratio is 5 white : 3 colored (13:3 only occurs in IiCc × IiCc).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Ở ngô, màu sắc hạt do 2 gene tương tác bổ sung (9 đỏ : 7 trắng). Có tối đa bao nhiêu kiểu gene quy định hạt màu TRẮNG?',
        en: 'In corn, seed color follows 9 red : 7 white complementary interaction (A_B_ red). How many distinct genotypes produce WHITE seeds?',
      },
      options: {
        vi: ['4 kiểu gene', '5 kiểu gene', '3 kiểu gene', '7 kiểu gene'],
        en: ['4 genotypes', '5 genotypes', '3 genotypes', '7 genotypes'],
      },
      answer: 1,
      explain: {
        vi: 'Tổng 2 cặp gene có 3 × 3 = 9 kiểu gene. Trong đó nhóm A_B_ (đỏ) có 2 × 2 = 4 kiểu gene (AABB, AABb, AaBB, AaBb). Vậy số kiểu gene hoa trắng = 9 - 4 = 5 (AAbb, Aabb, aaBB, aaBb, aabb).',
        en: 'Out of 9 total two-locus genotypes, 4 are A_B_ (red). The remaining 9 − 4 = 5 genotypes (AAbb, Aabb, aaBB, aaBb, aabb) give white.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một loài thực vật có tính trạng màu hoa di truyền theo kiểu tương tác cộng gộp bởi 3 cặp gene phân li độc lập (A,a; B,b; D,d). Khi lai AaBbDd × AaBbDd, số loại kiểu hình khác nhau về mức độ đậm nhạt của màu hoa tối đa là bao nhiêu?',
        en: 'Flower pigment intensity is controlled by 3 independent additive genes (A,a; B,b; D,d). In AaBbDd × AaBbDd, how many distinct shade phenotypes can appear in F1?',
      },
      accept: ['7'],
      unitHint: { vi: 'kiểu hình', en: 'phenotypes' },
      explain: {
        vi: 'Kiểu hình phụ thuộc số allele trội: từ 0 allele trội (aabbdd) đến 6 allele trội (AABBDD) → có 7 mức (0, 1, 2, 3, 4, 5, 6 allele trội).',
        en: 'Offspring can inherit 0, 1, 2, 3, 4, 5, or 6 dominant alleles → 7 distinct phenotypic classes.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Trong một quần thể người có 3 allele quy định nhóm máu (Iᴬ, Iᴮ, Iᴼ). Có bao nhiêu kiểu gene khác nhau quy định nhóm máu A?',
        en: 'In the human ABO blood group system (Iᴬ, Iᴮ, Iᴼ), how many distinct genotypes produce blood type A?',
      },
      options: {
        vi: ['1 kiểu gene', '2 kiểu gene (IᴬIᴬ và IᴬIᴼ)', '3 kiểu gene', '4 kiểu gene'],
        en: ['1 genotype', '2 genotypes (IᴬIᴬ and IᴬIᴼ)', '3 genotypes', '4 genotypes'],
      },
      answer: 1,
      explain: {
        vi: 'Vì Iᴬ trội hoàn toàn so với Iᴼ nên nhóm máu A gồm 2 kiểu gene là IᴬIᴬ và IᴬIᴼ.',
        en: 'Because Iᴬ is dominant over Iᴼ, blood type A can be either homozygous IᴬIᴬ or heterozygous IᴬIᴼ.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Cho phép lai giữa 2 cây hoa trắng thuần chủng thu được F1 100% hoa đỏ. Cho F1 lai với một cây hoa trắng có kiểu gene đồng hợp lặn (aabb) thu được F2 có tỉ lệ 1 đỏ : 3 trắng. Nếu lấy cây F1 tự thụ phấn, tỉ lệ hoa đỏ ở đời con là bao nhiêu?',
        en: 'Crossing two true-breeding white plants gives 100% red F1. Test-crossing F1 × aabb gives 1 red : 3 white. If F1 self-pollinates instead, what fraction of offspring will be red?',
      },
      options: {
        vi: ['7/16', '9/16', '3/4', '12/16'],
        en: ['7/16', '9/16', '3/4', '12/16'],
      },
      answer: 1,
      explain: {
        vi: 'F1 × aabb cho 1:3 chứng tỏ tương tác bổ sung 9:7 (A_B_ đỏ) và F1 là AaBb. Khi AaBb tự thụ, tỉ lệ A_B_ (đỏ) là 9/16.',
        en: 'A 1:3 test cross identifies 9:7 complementary interaction with F1 = AaBb. Selfing AaBb gives 9/16 A_B_ (red).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Ở bí mùa hè, màu quả tuân theo tương tác át chế trội 12 trắng : 3 vàng : 1 xanh (allele W át chế cả Y và y cho quả trắng; wwY_ quả vàng; wwyy quả xanh). Phép lai giữa cây quả trắng (WwYy) và cây quả xanh (wwyy) cho kết quả:',
        en: 'In summer squash, W is epistatic over Y/y (W_ = white, wwY_ = yellow, wwyy = green). Crossing white (WwYy) × green (wwyy) yields:',
      },
      options: {
        vi: ['1 trắng : 2 vàng : 1 xanh', '2 trắng : 1 vàng : 1 xanh', '3 trắng : 1 xanh', '1 trắng : 1 vàng'],
        en: ['1 white : 2 yellow : 1 green', '2 white : 1 yellow : 1 green', '3 white : 1 green', '1 white : 1 yellow'],
      },
      answer: 1,
      explain: {
        vi: 'WwYy × wwyy → 1 WwYy (trắng) : 1 Wwyy (trắng) : 1 wwYy (vàng) : 1 wwyy (xanh) → 2 trắng : 1 vàng : 1 xanh.',
        en: 'Offspring are 1 WwYy (white) : 1 Wwyy (white) : 1 wwYy (yellow) : 1 wwyy (green) → 2 white : 1 yellow : 1 green.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Chiều dài quả mướp do 3 cặp gene (A,a; B,b; D,d) phân li độc lập tương tác cộng gộp quy định. Cứ có thêm 1 allele trội làm quả dài thêm 5 cm; quả ngắn nhất (aabbdd) dài 20 cm. Cho phép lai AaBbDd × AaBbDd. Hỏi ở F1, tỉ lệ cây cho quả dài 35 cm chiếm bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'Gourd length is controlled by 3 independent additive genes (A, B, D). Shortest (aabbdd) = 20 cm; each dominant allele adds 5 cm. Cross AaBbDd × AaBbDd. What PERCENTAGE (%) of F1 plants bear 35 cm gourds? (Round to 2 decimals)',
      },
      accept: ['31.25', '31,25'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Quả dài 35 cm cần (35 - 20)/5 = 3 allele trội. Tổng 6 allele từ AaBbDd × AaBbDd có số tổ hợp = 4³ = 64. Số tổ hợp có đúng 3 allele trội = C(6,3) = 20. Tỉ lệ = 20/64 = 5/16 = 31,25%.',
        en: '35 cm requires (35 − 20)/5 = 3 dominant alleles out of 6. In AaBbDd × AaBbDd, probability = C(6,3) / 2⁶ = 20/64 = 31.25%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở đậu thơm, màu hoa do 2 cặp gene phân li độc lập tương tác bổ sung (A_B_: hoa đỏ; A_bb, aaB_, aabb: hoa trắng). Cho 2 cây hoa trắng lai với nhau, thu được F1 có 25% hoa đỏ : 75% hoa trắng. Kiểu gene của cặp bố mẹ có thể là phép lai nào?',
        en: 'Sweet pea color: A_B_ = red; others = white. Two WHITE-flowered plants are crossed and yield 25% red : 75% white F1. What are the parental genotypes?',
      },
      options: {
        vi: ['AAbb × aaBB', 'Aabb × aaBb', 'AAbb × aabb', 'aaBb × aabb'],
        en: ['AAbb × aaBB', 'Aabb × aaBb', 'AAbb × aabb', 'aaBb × aabb'],
      },
      answer: 1,
      explain: {
        vi: 'Aabb (trắng) × aaBb (trắng) cho 1/2 Aa × 1/2 Bb = 1/4 AaBb (25% hoa đỏ), còn lại 75% (Aabb, aaBb, aabb) là hoa trắng.',
        en: 'Aabb (white) × aaBb (white) gives (1/2 Aa) × (1/2 Bb) = 1/4 AaBb (25% red) and 75% white.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở một loài thực vật, tính trạng màu hoa có sự tương tác giữa 2 cặp gene (9 đỏ : 6 hồng : 1 trắng). Phép lai giữa cây hoa đỏ với cây hoa hồng nào sau đây cho đời con có tỉ lệ 3 đỏ : 4 hồng : 1 trắng?',
        en: 'Flower color follows 9 red (A_B_) : 6 pink (A_bb, aaB_) : 1 white (aabb). Which cross between a red plant and a pink plant gives 3 red : 4 pink : 1 white?',
      },
      options: {
        vi: ['AABB × AAbb', 'AaBb × Aabb', 'AaBB × aaBb', 'AABb × aaBB'],
        en: ['AABB × AAbb', 'AaBb × Aabb', 'AaBB × aaBb', 'AABb × aaBB'],
      },
      answer: 1,
      explain: {
        vi: 'AaBb (đỏ) × Aabb (hồng) → A_B_ (3/8 đỏ), A_bb + aaB_ (3/8 + 1/8 = 4/8 hồng), aabb (1/8 trắng) → 3 : 4 : 1.',
        en: 'AaBb (red) × Aabb (pink) gives 3/8 A_B_ (red), 4/8 A_bb/aaB_ (pink), and 1/8 aabb (white) → 3:4:1.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một gene có 4 allele (a₁ > a₂ > a₃ > a₄) nằm trên NST thường. Trong quần thể lưỡng bội, có tối đa bao nhiêu kiểu gene khác nhau thuộc gene này?',
        en: 'An autosomal gene has 4 alleles (a₁ > a₂ > a₃ > a₄). What is the maximum number of distinct diploid genotypes for this gene in a population?',
      },
      accept: ['10'],
      unitHint: { vi: 'kiểu gene', en: 'genotypes' },
      explain: {
        vi: 'Số kiểu gene với n allele trên NST thường = n(n+1)/2 = 4 × 5 / 2 = 10 kiểu gene (4 đồng hợp + 6 dị hợp).',
        en: 'Number of autosomal genotypes for n alleles = n(n + 1)/2 = 4(5)/2 = 10 genotypes.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Cho phép lai P: AaBb × AaBb tạo F1 phân li 9 đỏ : 7 trắng (A_B_ đỏ). Nếu lấy tất cả các cây hoa ĐỎ F1 giao phấn ngẫu nhiên với nhau thì ở F2 tỉ lệ cây hoa TRẮNG chiếm bao nhiêu?',
        en: 'Cross P: AaBb × AaBb yields 9 red (A_B_) : 7 white F1. If ALL red F1 plants interbreed randomly, what fraction of F2 will be WHITE?',
      },
      options: {
        vi: ['1/9', '17/81', '64/81', '7/16'],
        en: ['1/9', '17/81', '64/81', '7/16'],
      },
      answer: 1,
      explain: {
        vi: 'Nhóm A_B_ gồm (1/3 AA : 2/3 Aa)(1/3 BB : 2/3 Bb) → giao tử A = 2/3, a = 1/3 và B = 2/3, b = 1/3. F2 ngẫu phối cho A_ = 1 - (1/3)² = 8/9; B_ = 8/9. Đỏ (A_B_) = 8/9 × 8/9 = 64/81 → Trắng = 1 - 64/81 = 17/81.',
        en: 'Red F1 (A_B_) gives allele frequencies A=2/3, a=1/3 and B=2/3, b=1/3. Random mating yields A_ = 8/9 and B_ = 8/9 → P(red) = 64/81, so P(white) = 1 − 64/81 = 17/81.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Ở một loài thực vật, A_B_ quy định hoa tím; các kiểu gene còn lại quy định hoa trắng. Một bạn tìm số phép lai giữa 2 cây hoa TÍM cho đời con đồng tính 100% hoa tím. Chỉ ra bước SAI:',
        en: 'In a plant, A_B_ gives purple flowers; all others are white. A student counts how many crosses between two PURPLE plants yield 100% purple offspring. Find the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Để đời con 100% A_B_, xét riêng từng cặp gene phải cho 100% A_ và 100% B_.',
          'Bước 2: Có 4 kiểu gene hoa tím là AABB, AABb, AaBB và AaBb.',
          'Bước 3: Để cho 100% A_ thì ít nhất 1 trong 2 cây bố mẹ phải là AA; tương tự cho 100% B_ phải có ít nhất 1 cây BB.',
          'Bước 4: Vì vậy chỉ có duy nhất phép lai AABB × AABB mới cho đời con 100% hoa tím.',
        ],
        en: [
          'Step 1: For 100% A_B_ offspring, the cross must yield both 100% A_ and 100% B_.',
          'Step 2: There are 4 purple genotypes: AABB, AABb, AaBB, and AaBb.',
          'Step 3: 100% A_ requires at least one AA parent; 100% B_ requires at least one BB parent.',
          'Step 4: Therefore, ONLY AABB × AABB can produce 100% purple offspring.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Các phép lai như AABB × AaBb, AABb × AaBB, AABB × AABb, AABB × AaBB cũng đều có ít nhất 1 cây AA và 1 cây BB nên vẫn cho 100% A_B_ (tổng cộng 5 phép lai, không tính hoán đổi vai trò bố mẹ).',
        en: 'Step 4 is wrong! Crosses like AABB × AaBb, AABb × AaBB, AABB × AABb, and AABB × AaBB also supply ≥1 AA and ≥1 BB, producing 100% purple offspring.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở một loài thực vật, màu hoa do 2 cặp gene (A,a; B,b) tương tác át chế quy định: A_B_ và A_bb cho hoa đỏ; aaB_ cho hoa vàng; aabb cho hoa trắng. Phép lai nào sau đây tạo đời con có tỉ lệ 2 hoa đỏ : 1 hoa vàng : 1 hoa trắng?',
        en: 'Flower color: A_B_ and A_bb = red; aaB_ = yellow; aabb = white. Which cross gives 2 red : 1 yellow : 1 white?',
      },
      options: {
        vi: ['AaBb × AaBb', 'AaBb × aaBb', 'AaBb × aabb', 'Aabb × aaBb'],
        en: ['AaBb × AaBb', 'AaBb × aaBb', 'AaBb × aabb', 'Aabb × aaBb'],
      },
      answer: 2,
      explain: {
        vi: 'AaBb × aabb → 1 AaBb (đỏ) : 1 Aabb (đỏ) : 1 aaBb (vàng) : 1 aabb (trắng) → 2 đỏ : 1 vàng : 1 trắng!',
        en: 'AaBb × aabb produces 1 AaBb (red) : 1 Aabb (red) : 1 aaBb (yellow) : 1 aabb (white) → 2 red : 1 yellow : 1 white.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Ở loài hoa tương tác bổ sung 9 đỏ (A_B_) : 7 trắng, cho cây F1 (AaBb) tự thụ phấn thu F2. Trong số các cây hoa TRẮNG ở F2, tỉ lệ cây thuần chủng (AAbb, aaBB, aabb) chiếm bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: 'In a 9 red (A_B_) : 7 white complementary interaction, AaBb selfs to produce F2. Among ONLY the WHITE F2 plants, what PERCENTAGE (%) are true-breeding (AAbb, aaBB, or aabb)? (Round to 2 decimals)',
      },
      accept: ['42.86', '42,86'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Tổng F2 có 7/16 hoa trắng, trong đó thuần chủng gồm 1/16 AAbb + 1/16 aaBB + 1/16 aabb = 3/16. Vậy trong nhóm hoa trắng, tỉ lệ thuần chủng = 3/7 ≈ 42,86%.',
        en: 'Total white in F2 = 7/16; true-breeding white = 1/16 AAbb + 1/16 aaBB + 1/16 aabb = 3/16. Within white group: 3/7 ≈ 42.86%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong cơ chế điều hòa tổng hợp sắc tố da ở một loài thú, gene A tổng hợp enzyme 1 chuyển chất không màu X → chất không màu Y; gene B tổng hợp enzyme 2 chuyển chất Y → sắc tố đen; allele đột biến d không tạo enzyme, còn allele D ức chế không cho enzyme 2 hoạt động. Kiểu gene nào sau đây cho lông màu ĐEN?',
        en: 'In a mammal: enzyme A converts precursor X → intermediate Y; enzyme B converts Y → black pigment. At locus D, dominant D inhibits enzyme B, while dd allows it. Which genotype produces BLACK fur?',
      },
      options: {
        vi: ['AaBbDd', 'AABBdd', 'aaBBdd', 'AAbbdd'],
        en: ['AaBbDd', 'AABBdd', 'aaBBdd', 'AAbbdd'],
      },
      answer: 1,
      explain: {
        vi: 'Để có sắc tố đen cần có A_ (tạo Y), có B_ (tạo sắc tố đen từ Y) và không bị ức chế bởi D (phải là dd) → A_B_dd, tức là AABBdd.',
        en: 'Black fur requires A_ (to make Y), B_ (to convert Y to pigment), and dd (absence of inhibitor D) → AABBdd.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một loài thú có tính trạng màu mắt do 1 gene có 4 allele quy định: A₁ (đỏ thẫm) > A₂ (đỏ tươi) > A₃ (vàng) > A₄ (trắng). Phép lai A₁A₃ × A₂A₄ tạo đời con có tỉ lệ kiểu hình như thế nào?',
        en: 'Eye color in an animal has 4 alleles: A₁ (crimson) > A₂ (scarlet) > A₃ (yellow) > A₄ (white). What phenotypic ratio results from A₁A₃ × A₂A₄?',
      },
      options: {
        vi: ['1 đỏ thẫm : 1 đỏ tươi : 1 vàng : 1 trắng', '2 đỏ thẫm : 1 đỏ tươi : 1 vàng', '3 đỏ thẫm : 1 vàng', '2 đỏ thẫm : 1 vàng : 1 trắng'],
        en: ['1 crimson : 1 scarlet : 1 yellow : 1 white', '2 crimson : 1 scarlet : 1 yellow', '3 crimson : 1 yellow', '2 crimson : 1 yellow : 1 white'],
      },
      answer: 1,
      explain: {
        vi: 'A₁A₃ × A₂A₄ cho 1 A₁A₂ (đỏ thẫm) : 1 A₁A₄ (đỏ thẫm) : 1 A₂A₃ (đỏ tươi) : 1 A₃A₄ (vàng) → 2 đỏ thẫm : 1 đỏ tươi : 1 vàng.',
        en: 'Offspring are A₁A₂ (crimson), A₁A₄ (crimson), A₂A₃ (scarlet), A₃A₄ (yellow) → 2 crimson : 1 scarlet : 1 yellow.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở một loài thực vật, chiều cao cây do 4 cặp gene phân li độc lập tương tác cộng gộp (A,a; B,b; D,d; E,e). Cây đồng hợp lặn cao 80 cm, cứ thêm 1 allele trội cây cao thêm 5 cm. Cho lai AaBbDdEe × AaBbddEe. Xác suất thu được cây cao 100 cm ở F1 chiếm bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'Height is controlled by 4 additive genes (aabbdd ee = 80 cm; +5 cm per dominant allele). Cross AaBbDdEe × AaBbddEe. What PERCENTAGE (%) of F1 plants are 100 cm tall? (Round to 2 decimals)',
      },
      accept: ['27.34', '27,34'],
      tolerance: 0.06,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Cây cao 100 cm cần (100 - 80)/5 = 4 allele trội. Xét Dd × dd: cho 1/2 Dd (1 trội) + 1/2 dd (0 trội). 3 cặp còn lại là AaBbEe × AaBbEe (tối đa 6 allele, tổ hợp 2⁶ = 64). Để tổng = 4 trội: nếu có Dd (1 trội) cần 3 trội từ A,B,E → C(6,3)/64 = 20/64; nếu có dd (0 trội) cần 4 trội từ A,B,E → C(6,4)/64 = 15/64. Tổng = 1/2 × (20 + 15)/64 = 35/128 ≈ 27,34%.',
        en: '100 cm needs 4 dominant alleles. Dd × dd gives 1/2 Dd (1 dom) and 1/2 dd (0 dom). For the other 3 loci (6 alleles total): 1/2 × [C(6,3) + C(6,4)] / 64 = (20 + 15) / 128 = 35/128 ≈ 27.34%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Ở bí, A_B_ cho quả dẹt; A_bb và aaB_ cho quả tròn; aabb cho quả dài. Cho cây quả dẹt dị hợp 2 cặp (AaBb) tự thụ phấn được F1. Lấy tất cả các cây quả TRÒN ở F1 cho giao phấn ngẫu nhiên với nhau thu được F2. Tỉ lệ cây quả DÀI (aabb) ở F2 là bao nhiêu?',
        en: 'In squash, A_B_ = disk, A_bb & aaB_ = sphere, aabb = long. Selfing AaBb gives F1. If ALL sphere (round) F1 plants interbreed randomly, what fraction of F2 are LONG (aabb)?',
      },
      options: {
        vi: ['1/9', '1/36', '1/6', '4/9'],
        en: ['1/9', '1/36', '1/6', '4/9'],
      },
      answer: 0,
      explain: {
        vi: 'Cây quả tròn F1 gồm 6 phần: 1 AAbb, 2 Aabb, 1 aaBB, 2 aaBb (tỉ lệ 1/6 AAbb : 2/6 Aabb : 1/6 aaBB : 2/6 aaBb). Giao tử tạo ra: Ab = 1/6 + 2/6×1/2 = 1/3; aB = 1/3; ab = (2/6×1/2) + (2/6×1/2) = 1/3! Vậy khi ngẫu phối, aabb = (1/3) × (1/3) = 1/9.',
        en: 'Sphere F1 plants are 1/6 AAbb : 2/6 Aabb : 1/6 aaBB : 2/6 aaBb. Their gamete frequencies are Ab = 1/3, aB = 1/3, ab = 1/3. Random mating gives aabb = (1/3)² = 1/9.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở một loài thực vật, màu hoa do 2 cặp gene tương tác bổ sung 9 đỏ (A_B_) : 7 trắng quy định. Cho các cây hoa trắng ở F2 (từ phép lai AaBb × AaBb) giao phấn ngẫu nhiên với nhau thu được F3. Tỉ lệ cây hoa ĐỎ ở F3 chiếm bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: 'In a 9 red (A_B_) : 7 white complementary interaction, F1 (AaBb) selfs to give F2. All WHITE F2 plants interbreed randomly to produce F3. What PERCENTAGE (%) of F3 will have RED flowers? (Round to 2 decimals)',
      },
      accept: ['16.33', '16,33'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Hoa trắng F2 gồm: 1/7 AAbb, 2/7 Aabb, 1/7 aaBB, 2/7 aaBb, 1/7 aabb. Tỉ lệ giao tử: Ab = 2/7, aB = 2/7, ab = 3/7. Cây hoa đỏ (A_B_) ở F3 chỉ có thể tạo từ Ab × aB = 2 × (2/7) × (2/7) = 8/49 ≈ 16,33%.',
        en: 'White F2 plants produce gametes Ab = 2/7, aB = 2/7, ab = 3/7. Red F3 (AaBb) only arises from Ab × aB = 2 × (2/7)(2/7) = 8/49 ≈ 16.33%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Ở người, màu da di truyền theo tương tác cộng gộp do 3 cặp gene (A,a; B,b; D,d) quy định. Một cặp vợ chồng đều có kiểu gene dị hợp cả 3 cặp (AaBbDd × AaBbDd). Xác suất để họ sinh được một đứa con có màu da GIỐNG HỆT bố mẹ (chứa đúng 3 allele trội) là:',
        en: 'Human skin color is governed by 3 additive genes (A, B, D). Both parents are heterozygous AaBbDd. What is the probability their child has the EXACT same intermediate shade as the parents (3 dominant alleles)?',
      },
      options: {
        vi: ['1/8 (12,5%)', '5/16 (31,25%)', '15/64 (23,4%)', '3/8 (37,5%)'],
        en: ['1/8 (12.5%)', '5/16 (31.25%)', '15/64 (23.4%)', '3/8 (37.5%)'],
      },
      answer: 1,
      explain: {
        vi: 'Chứa 3 allele trội trong tổng 6 vị trí = C(6,3) / 2⁶ = 20/64 = 5/16 (31,25%).',
        en: 'Probability of inheriting exactly 3 dominant alleles out of 6 = C(6,3) / 2⁶ = 20/64 = 5/16 (31.25%).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Ở một loài thực vật, tính trạng màu hoa do 3 cặp gene A, B, D tương tác bổ sung (A_B_D_ cho hoa đỏ; các kiểu gene còn lại cho hoa trắng). Học sinh xét phép lai P: AaBbDd × AaBbDd. Bước nào SAI?',
        en: 'Flower color requires all 3 loci to be dominant (A_B_D_ = red; all others = white). A student analyzes AaBbDd × AaBbDd. Which step is FLAWED?',
      },
      steps: {
        vi: [
          'Bước 1: Tổng số tổ hợp giao tử ở đời con là 8 × 8 = 64 tổ hợp.',
          'Bước 2: Tỉ lệ cây hoa đỏ (A_B_D_) ở F1 bằng 3/4 × 3/4 × 3/4 = 27/64.',
          'Bước 3: Tỉ lệ cây hoa trắng ở F1 bằng 1 - 27/64 = 37/64, tạo tỉ lệ 27 đỏ : 37 trắng.',
          'Bước 4: Trong số các cây hoa trắng ở F1, số kiểu gene thuần chủng tối đa là 3 kiểu gene (AAbbdd, aaBBdd, aabbdd).',
        ],
        en: [
          'Step 1: Total gamete combinations in F1 = 8 × 8 = 64.',
          'Step 2: Red plants (A_B_D_) occur at (3/4)³ = 27/64.',
          'Step 3: White plants occur at 1 − 27/64 = 37/64, giving a 27 red : 37 white ratio.',
          'Step 4: Among the white F1 plants, there are at most 3 homozygous genotypes (AAbbdd, aaBBdd, aabbdd).',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Với 3 cặp gene có 2³ = 8 kiểu gene thuần chủng tất cả; trừ AABBDD (đỏ) thì còn tới 7 kiểu gene hoa trắng thuần chủng (AABBdd, AAbbDD, aaBBDD, AAbbdd, aaBBdd, aabbDD, aabbdd).',
        en: 'Step 4 is wrong! Out of 2³ = 8 total homozygous genotypes, only AABBDD is red, leaving 7 homozygous white genotypes, not 3.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Với hệ tương tác 3 cặp gene phân li độc lập tạo tỉ lệ 27 đỏ (A_B_D_) : 37 trắng từ phép lai AaBbDd × AaBbDd. Hỏi trong số các cây hoa ĐỎ ở F1, có bao nhiêu kiểu gene khác nhau?',
        en: 'In the 27 red (A_B_D_) : 37 white interaction from AaBbDd × AaBbDd, how many distinct GENOTYPES produce red flowers?',
      },
      accept: ['8'],
      unitHint: { vi: 'kiểu gene', en: 'genotypes' },
      explain: {
        vi: 'Mỗi cặp A_, B_, D_ đều có 2 dạng (đồng hợp trội hoặc dị hợp). Vậy số kiểu gene hoa đỏ = 2 × 2 × 2 = 8 kiểu gene.',
        en: 'Each locus in A_B_D_ has 2 possibilities (homozygous dominant or heterozygous) → 2 × 2 × 2 = 8 genotypes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Tương tác', en: 'Advanced • Interaction' },
      q: {
        vi: 'Ở gà, gene A (mào hạt đậu) và gene B (mào hoa hồng) tương tác bổ sung tạo mào hồ đào (A_B_), còn aabb tạo mào đơn (A_bb: hạt đậu; aaB_: hoa hồng). Cho lai 2 cá thể gà (P) thu được F1 có tỉ lệ 3 mào hồ đào : 3 mào hạt đậu : 1 mào hoa hồng : 1 mào đơn. Kiểu gene của P là:',
        en: 'Chicken comb shape: A_B_ walnut, A_bb pea, aaB_ rose, aabb single. A cross yields 3 walnut : 3 pea : 1 rose : 1 single. What are the parental genotypes?',
      },
      options: {
        vi: ['AaBb × AaBb', 'AaBb × Aabb', 'AAbb × aaBB', 'Aabb × aaBb'],
        en: ['AaBb × AaBb', 'AaBb × Aabb', 'AAbb × aaBB', 'Aabb × aaBb'],
      },
      answer: 1,
      explain: {
        vi: 'AaBb × Aabb cho: 3/8 A_B_ (hồ đào), 3/8 A_bb (hạt đậu), 1/8 aaB_ (hoa hồng), 1/8 aabb (đơn) → tỉ lệ 3 : 3 : 1 : 1.',
        en: 'AaBb × Aabb yields 3/8 A_B_ (walnut), 3/8 A_bb (pea), 1/8 aaB_ (rose), 1/8 aabb (single) → 3:3:1:1.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Ở một loài thực vật, tính trạng chiều cao cây do 2 cặp gene phân li độc lập quy định theo kiểu cộng gộp, còn màu hoa do 1 cặp gene khác (D, d) trội hoàn toàn quy định (D_: đỏ, dd: trắng). Lai AaBbDd × AaBbDd thu được F1. Hỏi F1 có tối đa bao nhiêu loại kiểu hình?',
        en: 'Height is controlled by 2 independent additive genes (A, B), and flower color by a third independent gene (D > d). Cross AaBbDd × AaBbDd. How many distinct phenotypes appear in F1?',
      },
      options: {
        vi: ['6 kiểu hình', '8 kiểu hình', '10 kiểu hình', '12 kiểu hình'],
        en: ['6 phenotypes', '8 phenotypes', '10 phenotypes', '12 phenotypes'],
      },
      answer: 2,
      explain: {
        vi: '2 cặp gene cộng gộp (0, 1, 2, 3, 4 allele trội) cho 5 kiểu hình chiều cao; cặp Dd × Dd cho 2 kiểu hình màu hoa (đỏ, trắng). Tổng số KH = 5 × 2 = 10 kiểu hình.',
        en: 'Two additive genes give 5 height classes (0–4 dominant alleles); Dd × Dd gives 2 colors → 5 × 2 = 10 phenotypes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Từ phép lai AaBbDd × AaBbDd trong câu trên (A, B cộng gộp chiều cao; D > d quy định màu hoa đỏ/trắng), xác suất thu được cây có 2 allele trội ở nhóm chiều cao VÀ hoa đỏ chiếm bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
        en: 'Using the same cross AaBbDd × AaBbDd (A, B additive for height; D > d for red/white flower), what PERCENTAGE (%) of F1 plants have 2 dominant height alleles AND red flowers? (Round to 2 decimals)',
      },
      accept: ['28.13', '28,13', '28.12', '28,12'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: '2 allele trội trong 4 vị trí của A,B = C(4,2)/2⁴ = 6/16 = 3/8. Hoa đỏ (D_) = 3/4. Xác suất chung = 3/8 × 3/4 = 9/32 = 28,125% ≈ 28,13%.',
        en: 'P(2 dom alleles in A,B) = C(4,2)/16 = 6/16 = 3/8; P(D_) = 3/4 → (3/8)(3/4) = 9/32 ≈ 28.13%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh hóa', en: 'Advanced • Biochemistry' },
      q: {
        vi: 'Trong con đường tổng hợp sắc tố hoa: Chất không màu 1 —(Enzyme A)→ Chất không màu 2 —(Enzyme B)→ Sắc tố đỏ. Khi allele đột biến a hoặc b làm mất chức năng enzyme, cây cho hoa trắng. Nếu một phân tử mRNA đột biến vô nghĩa ở gene A xuất hiện trong tế bào cánh hoa, hiện tượng nào xảy ra dù gene B bình thường?',
        en: 'In a pigment pathway: Colorless 1 —(Enzyme A)→ Colorless 2 —(Enzyme B)→ Red pigment. Loss-of-function alleles a or b yield white flowers. If gene A carries a nonsense mutation while gene B is normal (AA replaced by aaBB), what happens?',
      },
      options: {
        vi: ['Cây vẫn cho hoa đỏ vì Enzyme B hoạt động bình thường', 'Không tạo được Chất không màu 2 nên Enzyme B không có cơ chất để chuyển thành sắc tố đỏ → hoa trắng', 'Enzyme B tự chuyển Chất không màu 1 thẳng thành sắc tố tím', 'Cây chết ngay ở giai đoạn phôi'],
        en: ['Flowers are still red because Enzyme B works normally', 'Intermediate 2 is never formed, leaving Enzyme B without substrate → white flowers', 'Enzyme B converts precursor 1 straight into purple pigment', 'Embryo dies immediately'],
      },
      answer: 1,
      explain: {
        vi: 'Trong chuỗi chuyển hóa nối tiếp, thiếu Enzyme A làm đứt gãy ngay bước đầu tiên nên Enzyme B dù có sẵn cũng không có cơ chất đầu vào để tạo sắc tố đỏ.',
        en: 'In a sequential pathway, blocking step 1 deprives Enzyme B of its substrate, resulting in white flowers.',
      },
    },
  ],
};

import type { LessonQuizBankMap } from './types';

export const CH2_PART2_QUIZ_BANK: LessonQuizBankMap = {
  // =========================================================================
  // L2_3: LIÊN KẾT GENE & HOÁN VỊ GENE — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l2_3: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Nhà khoa học nào đã phát hiện ra quy luật liên kết gene và hoán vị gene thông qua thí nghiệm trên ruồi giấm (Drosophila melanogaster)?',
        en: 'Which scientist discovered genetic linkage and crossing over through experiments on fruit flies (Drosophila melanogaster)?',
      },
      options: {
        vi: ['Gregor Mendel', 'Thomas Hunt Morgan', 'Charles Darwin', 'James Watson'],
        en: ['Gregor Mendel', 'Thomas Hunt Morgan', 'Charles Darwin', 'James Watson'],
      },
      answer: 1,
      explain: {
        vi: 'T. H. Morgan phát hiện hiện tượng liên kết gene và hoán vị gene ở ruồi giấm vào đầu thế kỷ XX.',
        en: 'Thomas Hunt Morgan discovered genetic linkage and crossing over in Drosophila melanogaster in the early 20th century.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Các gene nằm trên cùng một nhiễm sắc thể tạo thành một:',
        en: 'Genes located on the same chromosome form a:',
      },
      options: {
        vi: ['Nhóm gene liên kết', 'Cặp allele tương phản', 'Operon điều hòa', 'Chuỗi polypeptide'],
        en: ['Linkage group', 'Contrasting allele pair', 'Regulatory operon', 'Polypeptide chain'],
      },
      answer: 0,
      explain: {
        vi: 'Các gene nằm trên cùng một NST phân li cùng nhau trong giảm phân tạo thành một nhóm gene liên kết; số nhóm gene liên kết thường bằng số NST trong bộ đơn bội n.',
        en: 'Genes on the same chromosome tend to be inherited together as a linkage group; the number of linkage groups equals the haploid chromosome number n.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Hoán vị gene xảy ra vào thời điểm nào của quá trình phân bào?',
        en: 'When does crossing over (genetic recombination) occur during cell division?',
      },
      options: {
        vi: ['Kỳ giữa nguyên phân', 'Kỳ đầu giảm phân I (khi các NST tương đồng tiếp hợp)', 'Kỳ sau giảm phân II', 'Kỳ cuối nguyên phân'],
        en: ['Mitotic metaphase', 'Prophase I of meiosis (during synapsis of homologous chromosomes)', 'Anaphase II of meiosis', 'Mitotic telophase'],
      },
      answer: 1,
      explain: {
        vi: 'Ở kỳ đầu giảm phân I, các cặp NST kép tương đồng tiếp hợp và có thể trao đổi chéo giữa 2 chromatid khác nguồn (không chị em).',
        en: 'During prophase I of meiosis, homologous chromosomes pair (synapse) and non-sister chromatids can exchange segments via crossing over.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Tần số hoán vị gene (f) giữa hai locus trên cùng một NST có giá trị tối đa về mặt lý thuyết là bao nhiêu?',
        en: 'What is the theoretical maximum recombination frequency (f) between two linked loci on the same chromosome?',
      },
      options: {
        vi: ['25%', '50%', '75%', '100%'],
        en: ['25%', '50%', '75%', '100%'],
      },
      answer: 1,
      explain: {
        vi: 'Vì trong 1 tế bào sinh giao tử, trao đổi chéo chỉ xảy ra giữa 2 trong 4 chromatid nên ngay cả khi 100% tế bào xảy ra trao đổi chéo, tỉ lệ giao tử hoán vị tối đa cũng chỉ là 50%.',
        en: 'Because crossing over involves only 2 of 4 chromatids in a meiotic cell, even 100% chiasma frequency yields at most 50% recombinant gametes.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Đơn vị dùng để đo khoảng cách tương đối giữa các gene trên bản đồ di truyền (1% hoán vị gene) là gì?',
        en: 'What unit measures relative distance between genes on a genetic map (corresponding to 1% recombination frequency)?',
      },
      options: {
        vi: ['Nanômét (nm)', 'Centimorgan (cM)', 'Kilobase (kb)', 'Angstrom (Å)'],
        en: ['Nanometer (nm)', 'Centimorgan (cM)', 'Kilobase (kb)', 'Angstrom (Å)'],
      },
      answer: 1,
      explain: {
        vi: 'Để vinh danh T. H. Morgan, 1% tần số hoán vị gene được quy ước bằng 1 centimorgan (1 cM).',
        en: 'Named after T. H. Morgan, 1% recombination frequency is defined as 1 map unit or 1 centimorgan (cM).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Cơ thể có kiểu gene AB/ab (liên kết gene HOÀN TOÀN, không có hoán vị) khi giảm phân bình thường tạo ra những loại giao tử nào?',
        en: 'An individual with genotype AB/ab under COMPLETE linkage (no crossing over) produces which gametes?',
      },
      options: {
        vi: ['AB, Ab, aB, ab với tỉ lệ 1:1:1:1', 'Chỉ 2 loại giao tử AB và ab với tỉ lệ 1:1', 'Chỉ 2 loại giao tử Ab và aB với tỉ lệ 1:1', 'Chỉ 1 loại giao tử AB'],
        en: ['AB, Ab, aB, ab in 1:1:1:1 ratio', 'Only AB and ab in a 1:1 ratio', 'Only Ab and aB in a 1:1 ratio', 'Only AB'],
      },
      answer: 1,
      explain: {
        vi: 'Khi liên kết hoàn toàn, NST không trao đổi chéo nên cơ thể AB/ab chỉ tạo 2 loại giao tử liên kết: 1/2 AB và 1/2 ab.',
        en: 'Under complete linkage, no crossing over occurs, so AB/ab produces only two parental gametes: 1/2 AB and 1/2 ab.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Ở ruồi giấm, một đặc điểm đặc biệt về mặt sinh học là hiện tượng hoán vị gene chỉ xảy ra ở giới nào?',
        en: 'In fruit flies (Drosophila), crossing over occurs naturally in which sex?',
      },
      options: {
        vi: ['Chỉ xảy ra ở ruồi đực', 'Chỉ xảy ra ở ruồi cái (XX)', 'Xảy ra ngang nhau ở cả đực và cái', 'Không bao giờ xảy ra ở cả 2 giới'],
        en: ['Only in males', 'Only in females (XX)', 'Equally in both sexes', 'Never in either sex'],
      },
      answer: 1,
      explain: {
        vi: 'Ở ruồi giấm (Drosophila), quá trình giảm phân ở con đực không xảy ra trao đổi chéo (liên kết hoàn toàn), còn hoán vị gene chỉ diễn ra ở con cái.',
        en: 'In Drosophila melanogaster, males exhibit complete linkage (no crossing over), whereas females undergo crossing over.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Loài thực vật có bộ NST lưỡng bội 2n = 24. Số nhóm gene liên kết của loài này là bao nhiêu?',
        en: 'A plant species has diploid chromosome number 2n = 24. How many linkage groups does it have?',
      },
      options: {
        vi: ['6 nhóm', '12 nhóm', '24 nhóm', '48 nhóm'],
        en: ['6 groups', '12 groups', '24 groups', '48 groups'],
      },
      answer: 1,
      explain: {
        vi: 'Số nhóm gene liên kết ở loài lưỡng bội bằng số NST đơn bội n = 24 / 2 = 12 nhóm.',
        en: 'The number of linkage groups equals the haploid chromosome number n = 24 / 2 = 12.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Trong thí nghiệm lai phân tích của Morgan: ruồi cái thân xám, cánh dài dị hợp (BV/bv) × ruồi đực thân đen, cánh cụt (bv/bv) thu được tỉ lệ đời con khác với tỉ lệ 1:1 và cũng khác 1:1:1:1. Điều đó chứng tỏ điều gì?',
        en: 'In Morgan\'s test cross (female grey long BV/bv × male black vestigial bv/bv), offspring deviated from both 1:1 and 1:1:1:1. What did this prove?',
      },
      options: {
        vi: ['Hai gene nằm trên hai NST khác nhau và phân li độc lập', 'Hai gene nằm trên cùng một NST và đã xảy ra hoán vị gene ở ruồi cái', 'Đột biến đa bội đã xảy ra hàng loạt', 'Tính trạng di truyền ngoài nhân theo dòng mẹ'],
        en: ['The two genes assort independently on separate chromosomes', 'The two genes are on the same chromosome and underwent crossing over in the female', 'Mass polyploidy occurred', 'The traits follow maternal cytoplasmic inheritance'],
      },
      answer: 1,
      explain: {
        vi: 'Hai kiểu hình giống bố mẹ chiếm tỉ lệ lớn (> 50%), hai kiểu hình mới chiếm tỉ lệ nhỏ (< 50%) — dấu hiệu đặc trưng của liên kết không hoàn toàn (có hoán vị gene).',
        en: 'Parental phenotypes (>50%) outnumbering recombinant phenotypes (<50%) is the classic signature of incomplete linkage with crossing over.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Khi hai gene nằm càng XA nhau trên cùng một nhiễm sắc thể thì tần số hoán vị gene giữa chúng có xu hướng như thế nào?',
        en: 'When two genes are located FARTHER apart on the same chromosome, how does the recombination frequency between them change?',
      },
      options: {
        vi: ['Càng giảm về 0%', 'Càng tăng (tiến gần tối đa 50%)', 'Luôn không đổi ở mức 10%', 'Chuyển thành tương tác át chế'],
        en: ['Decreases toward 0%', 'Increases (approaching the 50% limit)', 'Always remains fixed at 10%', 'Switches to epistasis'],
      },
      answer: 1,
      explain: {
        vi: 'Khoảng cách vật lý giữa hai locus càng xa thì xác suất xảy ra điểm trao đổi chéo (chiasma) nằm giữa chúng càng cao, nên tần số hoán vị càng lớn (tối đa 50%).',
        en: 'Greater physical distance increases the chance of a crossover occurring between two loci, raising recombination frequency (up to 50%).',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một cơ thể có kiểu gene AB/ab giảm phân tạo giao tử với tần số hoán vị f = 24%. Tỉ lệ giao tử Ab (tính theo %) do cơ thể này tạo ra là bao nhiêu?',
        en: 'An individual with genotype AB/ab undergoes meiosis with a recombination frequency f = 24%. What PERCENTAGE (%) of its gametes are Ab?',
      },
      accept: ['12'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Với kiểu gene AB/ab, Ab và aB là hai loại giao tử hoán vị, mỗi loại chiếm f/2 = 24% / 2 = 12%.',
        en: 'For AB/ab, Ab and aB are recombinant gametes, each accounting for f/2 = 24% / 2 = 12%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Một cơ thể có kiểu gene Ab/aB giảm phân tạo giao tử với tần số hoán vị f = 30%. Tỉ lệ giao tử liên kết Ab mà cơ thể này tạo ra là bao nhiêu?',
        en: 'An individual with genotype Ab/aB undergoes meiosis with recombination frequency f = 30%. What percentage of its gametes are the parental type Ab?',
      },
      options: {
        vi: ['15%', '30%', '35%', '70%'],
        en: ['15%', '30%', '35%', '70%'],
      },
      answer: 2,
      explain: {
        vi: 'Với kiểu gene dị hợp chéo Ab/aB, Ab là giao tử liên kết nên chiếm tỉ lệ (1 - f)/2 = (100% - 30%)/2 = 35%.',
        en: 'For repulsion heterozygote Ab/aB, Ab is a parental gamete: (1 − f)/2 = (100% − 30%)/2 = 35%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Khi lai phân tích một cây dị hợp 2 cặp gene (Aa, Bb) với cây đồng hợp lặn (ab/ab), đời con thu được: 420 cây thân cao quả đỏ, 420 cây thân thấp quả vàng, 80 cây thân cao quả vàng, 80 cây thân thấp quả đỏ. Tần số hoán vị gene (f, theo %) giữa 2 gene là bao nhiêu?',
        en: 'Test-crossing a doubly heterozygous plant with a double recessive (ab/ab) yields: 420 tall red, 420 dwarf yellow, 80 tall yellow, 80 dwarf red. What is the recombination frequency f (%)?',
      },
      accept: ['16'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Tổng số cá thể = 420 + 420 + 80 + 80 = 1000. Hai lớp ít hơn (80 + 80 = 160) là lớp hoán vị. Vậy f = (160 / 1000) × 100% = 16%.',
        en: 'Total offspring = 1,000; recombinant classes = 80 + 80 = 160 → f = (160 / 1,000) × 100% = 16%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Trong một tế bào sinh tinh có kiểu gene AB/ab, khi giảm phân có xảy ra trao đổi chéo giữa A và a tại 1 điểm duy nhất. Số loại tinh trùng tạo ra từ 1 tế bào này và tỉ lệ của chúng là:',
        en: 'A single primary spermatocyte of genotype AB/ab undergoes crossing over between loci A and B during meiosis. What gametes and ratios result from this ONE cell?',
      },
      options: {
        vi: ['Chỉ 2 loại (AB, ab) tỉ lệ 1:1', '4 loại (AB, Ab, aB, ab) với tỉ lệ 1 : 1 : 1 : 1', '4 loại với tỉ lệ 4 : 4 : 1 : 1', 'Chỉ 1 loại AB'],
        en: ['Only 2 types (AB, ab) at 1:1', '4 types (AB, Ab, aB, ab) at 1 : 1 : 1 : 1', '4 types at 4 : 4 : 1 : 1', 'Only 1 type AB'],
      },
      answer: 1,
      explain: {
        vi: 'Một tế bào sinh tinh tạo 4 tinh trùng. Khi có 1 trao đổi chéo xảy ra ở 2 trong 4 chromatid, 4 chromatid sau giảm phân trở thành 4 tinh trùng khác nhau: 1 AB : 1 Ab : 1 aB : 1 ab.',
        en: 'One spermatocyte yields 4 sperm; a single crossover between 2 of 4 chromatids produces 1 AB : 1 Ab : 1 aB : 1 ab.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Khoảng cách trên bản đồ di truyền của một NST giữa hai gene M và N là 14 cM, giữa N và P là 6 cM, giữa M và P là 20 cM. Trật tự đúng của ba gene trên NST này là:',
        en: 'Genetic map distances are: M–N = 14 cM, N–P = 6 cM, and M–P = 20 cM. What is the correct linear order of the three genes?',
      },
      options: {
        vi: ['N — M — P', 'M — P — N', 'M — N — P (hoặc P — N — M)', 'Không nằm trên cùng một NST'],
        en: ['N — M — P', 'M — P — N', 'M — N — P (or P — N — M)', 'On different chromosomes'],
      },
      answer: 2,
      explain: {
        vi: 'Vì M–P (20 cM) = M–N (14 cM) + N–P (6 cM) nên gene N nằm ở giữa hai gene M và P.',
        en: 'Since M–P (20 cM) = M–N (14 cM) + N–P (6 cM), gene N lies between M and P.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh tính tỉ lệ giao tử của cơ thể AB/ab khi biết có 20% số tế bào sinh dục chín xảy ra hoán vị gene ở cặp gene này. Bước nào sau đây SAI?',
        en: 'A student calculates gamete proportions for AB/ab knowing that crossing over occurs between A and B in 20% of meiocytes. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: 80% số tế bào không có hoán vị tạo ra các giao tử liên kết AB và ab.',
          'Bước 2: 20% số tế bào có hoán vị tạo ra các giao tử AB, Ab, aB, ab với tỉ lệ ngang nhau.',
          'Bước 3: Tần số hoán vị f bằng đúng phân nửa tỉ lệ tế bào có hoán vị = 20% / 2 = 10%.',
          'Bước 4: Mỗi loại giao tử hoán vị (Ab và aB) chiếm tỉ lệ bằng đúng tần số f = 10%.',
        ],
        en: [
          'Step 1: The 80% non-crossover cells produce only parental gametes AB and ab.',
          'Step 2: The 20% crossover cells produce AB, Ab, aB, and ab in equal proportions.',
          'Step 3: Recombination frequency f equals half the crossover cell rate = 20% / 2 = 10%.',
          'Step 4: Each recombinant gamete (Ab and aB) accounts for f = 10%.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Tổng 2 loại giao tử hoán vị Ab + aB = f = 10%, nên MỖI loại giao tử hoán vị chỉ chiếm f/2 = 5% (còn AB = ab = 45%).',
        en: 'Step 4 is wrong! Total recombinants (Ab + aB) = f = 10%, so EACH recombinant type accounts for f/2 = 5% (and AB = ab = 45%).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Cho ruồi giấm đực có kiểu gene BV/bv lai với ruồi giấm cái có kiểu gene BV/bv. Biết liên kết hoàn toàn ở ruồi đực và hoán vị gene xảy ra ở ruồi cái với f = 20%. Tỉ lệ kiểu hình lặn cả 2 tính trạng (bv/bv) ở F1 là:',
        en: 'Male Drosophila BV/bv (complete linkage) × female Drosophila BV/bv (20% crossing over). What percentage of F1 offspring are double recessive (bv/bv)?',
      },
      options: {
        vi: ['10%', '16%', '20%', '25%'],
        en: ['10%', '16%', '20%', '25%'],
      },
      answer: 2,
      explain: {
        vi: 'Ruồi đực BV/bv (liên kết hoàn toàn) cho giao tử bv = 0,5. Ruồi cái BV/bv (f = 20%) cho giao tử bv = (1 - 0,2)/2 = 0,4. Vậy bv/bv = 0,5 × 0,4 = 0,20 = 20%.',
        en: 'Male (no crossing over) makes bv = 0.5; female (f=20%) makes bv = 0.4 → bv/bv = 0.5 × 0.4 = 0.20 = 20%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Phép lai nào sau đây khi giảm phân liên kết hoàn toàn (không hoán vị) cho tỉ lệ kiểu hình ở F1 là 3 : 1?',
        en: 'Under complete linkage (no crossing over), which cross yields a 3 : 1 phenotypic ratio in F1?',
      },
      options: {
        vi: ['Ab/aB × Ab/aB', 'AB/ab × AB/ab', 'AB/ab × ab/ab', 'Ab/ab × aB/ab'],
        en: ['Ab/aB × Ab/aB', 'AB/ab × AB/ab', 'AB/ab × ab/ab', 'Ab/ab × aB/ab'],
      },
      answer: 1,
      explain: {
        vi: 'AB/ab × AB/ab (liên kết hoàn toàn) tạo 1 AB/AB : 2 AB/ab : 1 ab/ab → 3 trội kép (A_B_) : 1 lặn kép (aabb). Trong khi Ab/aB × Ab/aB cho 1:2:1.',
        en: 'AB/ab × AB/ab without crossing over produces 1 AB/AB : 2 AB/ab : 1 ab/ab → 3 double dominant : 1 double recessive.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một cơ thể thực vật có kiểu gene AB/ab tự thụ phấn, hoán vị gene xảy ra ở cả 2 giới với tần số f = 20%. Tỉ lệ kiểu hình đồng hợp lặn (ab/ab) ở đời con F1 chiếm bao nhiêu phần trăm?',
        en: 'A plant of genotype AB/ab self-pollinates, with f = 20% crossing over in both pollen and ovules. What PERCENTAGE (%) of F1 offspring are double recessive (ab/ab)?',
      },
      accept: ['16'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'AB/ab (f=20%) tạo giao tử liên kết ab = (1 - 0,2)/2 = 0,4 ở cả bố và mẹ. Vậy tỉ lệ ab/ab = 0,4 × 0,4 = 0,16 = 16%.',
        en: 'Both pollen and ovules produce ab = (1 − 0.2)/2 = 0.4 → ab/ab = 0.4 × 0.4 = 0.16 = 16%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Phép lai AB/ab × ab/ab với liên kết hoàn toàn cho tối đa mấy kiểu hình, còn nếu có hoán vị gene (f > 0%) sẽ cho tối đa mấy kiểu hình?',
        en: 'How many phenotypes appear from AB/ab × ab/ab under complete linkage versus incomplete linkage (f > 0%)?',
      },
      options: {
        vi: ['Liên kết hoàn toàn: 2 kiểu hình; Hoán vị gene: 4 kiểu hình', 'Liên kết hoàn toàn: 4 kiểu hình; Hoán vị gene: 2 kiểu hình', 'Cả hai trường hợp đều 2 kiểu hình', 'Cả hai trường hợp đều 4 kiểu hình'],
        en: ['Complete linkage: 2 phenotypes; Crossing over: 4 phenotypes', 'Complete linkage: 4 phenotypes; Crossing over: 2 phenotypes', 'Both give 2 phenotypes', 'Both give 4 phenotypes'],
      },
      answer: 0,
      explain: {
        vi: 'Liên kết hoàn toàn chỉ tạo 2 giao tử (AB, ab) → 2 kiểu hình. Hoán vị tạo đủ 4 giao tử (AB, Ab, aB, ab) → 4 kiểu hình.',
        en: 'Complete linkage makes 2 gametes (2 phenotypes); crossing over produces all 4 gametes (4 phenotypes).',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Ở một loài thực vật, A (thân cao) > a (thân thấp); B (hoa đỏ) > b (hoa trắng), cùng nằm trên 1 NST. Cho P: Ab/aB × Ab/aB (tự thụ phấn), hoán vị gene xảy ra ở cả 2 giới với tần số f = 20%. Tỉ lệ cây thân thấp, hoa trắng (ab/ab) ở F1 chiếm bao nhiêu phần trăm?',
        en: 'Two linked loci: A (tall) > a (dwarf), B (red) > b (white). Cross Ab/aB × Ab/aB with f = 20% crossing over in both sexes. What PERCENTAGE (%) of F1 plants are dwarf white (ab/ab)?',
      },
      accept: ['1'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Với kiểu gene Ab/aB, ab là giao tử hoán vị nên có tỉ lệ f/2 = 20%/2 = 10% = 0,1 ở mỗi bên. Tỉ lệ ab/ab = 0,1 × 0,1 = 0,01 = 1%.',
        en: 'In Ab/aB, ab is a recombinant gamete at f/2 = 10% = 0.1 in each parent → ab/ab = 0.1 × 0.1 = 0.01 = 1%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Theo công thức giải nhanh di truyền liên kết (khi 2 gene trội hoàn toàn trên 1 cặp NST thường): nếu tỉ lệ kiểu hình đồng hợp lặn (ab/ab) là x, thì tỉ lệ kiểu hình mang CẢ HAI tính trạng trội (A_B_) ở đời con của phép lai 2 cá thể dị hợp 2 cặp gene luôn bằng bao nhiêu?',
        en: 'In a cross between two dihybrid individuals for linked genes (complete dominance), if the double recessive class (ab/ab) has proportion x, what is the proportion of double dominant phenotypes (A_B_)?',
      },
      options: {
        vi: ['0,25 + x', '0,50 + x', '0,75 - x', '1 - 2x'],
        en: ['0.25 + x', '0.50 + x', '0.75 − x', '1 − 2x'],
      },
      answer: 1,
      explain: {
        vi: 'Hệ thức bất biến khi P dị hợp 2 cặp (Aa, Bb × Aa, Bb) bất kể liên kết hay phân li độc lập: %A_B_ = 0,5 + %ab/ab = 0,5 + x.',
        en: 'Invariant identity for any cross between two AaBb dihybrids (linked or independent): P(A_B_) = 0.50 + P(aabb) = 0.50 + x.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Cho P: Ab/aB × AB/ab, hoán vị gene ở cả 2 giới với tần số f = 40%. Tỉ lệ kiểu hình mang 1 tính trạng trội và 1 tính trạng lặn (A_bb + aaB_) ở đời con F1 chiếm bao nhiêu phần trăm?',
        en: 'Cross Ab/aB × AB/ab with f = 40% crossing over in both sexes. What PERCENTAGE (%) of F1 offspring express ONE dominant trait and ONE recessive trait (A_bb + aaB_)?',
      },
      accept: ['38'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Ab/aB (f=40%) cho ab = 0,2; AB/ab (f=40%) cho ab = 0,3. Vậy %ab/ab = 0,2 × 0,3 = 0,06 (6%). Theo hệ thức: %A_B_ = 0,5 + 0,06 = 0,56 (56%). Tổng 1 trội 1 lặn = 100% - 56% - 6% = 38%.',
        en: 'ab/ab = (0.2) × (0.3) = 0.06 (6%). By invariant P(A_B_) = 0.50 + 0.06 = 56%. Single-dominant classes = 100% − 56% − 6% = 38%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở ruồi giấm, cho lai P: ♀ BV/bv × ♂ Bv/bV. Biết hoán vị gene xảy ra ở ruồi cái với f = 20%, ruồi đực không hoán vị. Tỉ lệ kiểu hình thân xám, cánh dài (B_V_) ở F1 là bao nhiêu?',
        en: 'In Drosophila: ♀ BV/bv (f = 20%) × ♂ Bv/bV (no crossing over). What percentage of F1 show the double dominant phenotype (B_V_)?',
      },
      options: {
        vi: ['50%', '54%', '60%', '70%'],
        en: ['50%', '54%', '60%', '70%'],
      },
      answer: 0,
      explain: {
        vi: 'Ruồi đực Bv/bV không hoán vị chỉ tạo giao tử Bv (0,5) và bV (0,5), KHÔNG có giao tử bv! Do đó %bv/bv = 0 → %B_V_ = 0,5 + 0 = 0,5 (50%).',
        en: 'Male Bv/bV produces only 0.5 Bv and 0.5 bV (zero bv gametes). Thus bv/bv = 0, so P(B_V_) = 0.50 + 0 = 50%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Cho phép lai P: AB/ab × Ab/aB, hoán vị gene xảy ra ở cả hai bên với tần số như nhau f = 20%. Nếu không xét phân biệt giới tính, số loại kiểu gene tối đa thu được ở đời con F1 là:',
        en: 'Cross AB/ab × Ab/aB with f = 20% crossing over in both parents. What is the maximum number of distinct genotypes in F1?',
      },
      options: {
        vi: ['4 kiểu gene', '7 kiểu gene', '9 kiểu gene', '10 kiểu gene'],
        en: ['4 genotypes', '7 genotypes', '9 genotypes', '10 genotypes'],
      },
      answer: 3,
      explain: {
        vi: 'Cả hai bên đều tạo đủ 4 loại giao tử (AB, Ab, aB, ab). Tổ hợp trên 1 cặp NST tạo tối đa 10 kiểu gene (trong đó dị hợp 2 cặp gồm 2 kiểu gene AB/ab và Ab/aB).',
        en: 'Since both parents produce all 4 gamete types (AB, Ab, aB, ab), the cross generates all 10 two-locus linked genotypes (counting AB/ab and Ab/aB separately).',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Cho phép lai cây dị hợp 2 cặp gene tự thụ phấn (P: Aa, Bb × Aa, Bb) thu F1 có 4% cây đồng hợp lặn (aabb). Một học sinh xác định kiểu gene của P và tần số hoán vị f. Tìm bước SAI:',
        en: 'A dihybrid plant self-pollinates and yields 4% double recessive (aabb) offspring in F1. A student deduces P\'s linkage phase and f. Which step is FLAWED?',
      },
      steps: {
        vi: [
          'Bước 1: Vì tỉ lệ aabb = 4% ≠ 6,25% (1/16) nên hai gene liên kết không hoàn toàn trên cùng 1 NST.',
          'Bước 2: Đặt tỉ lệ giao tử ab từ P tự thụ phấn là y → y² = 0,04 → y = 0,2 (20%).',
          'Bước 3: Vì tỉ lệ giao tử ab = 20% < 25% nên ab là giao tử hoán vị, kiểu gene của P là Ab/aB.',
          'Bước 4: Vì ab = f/2 = 20% nên tần số hoán vị gene f = 20%.',
        ],
        en: [
          'Step 1: Since aabb = 4% ≠ 6.25% (1/16), the two genes are linked with crossing over.',
          'Step 2: Let y be the frequency of gamete ab from selfing → y² = 0.04 → y = 0.20 (20%).',
          'Step 3: Since 20% < 25%, ab must be a recombinant gamete, so P has genotype Ab/aB.',
          'Step 4: Since ab = f/2 = 20%, the recombination frequency is f = 20%.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Nếu f/2 = 20% thì f phải bằng 2 × 20% = 40% (chứ không phải 20%).',
        en: 'Step 4 is wrong! If f/2 = 20%, then f = 2 × 20% = 40%, not 20%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Trong một quần thể thực vật, xét 4 gene liên kết trên cùng một NST theo thứ tự A – B – C – D. Biết khoảng cách di truyền A–B = 8 cM, B–C = 14 cM, C–D = 5 cM. Nếu giả sử không có nhiễu (hệ số trùng hợp bằng 1), khoảng cách bản đồ cộng tính giữa A và D là bao nhiêu cM?',
        en: 'Four genes lie in order A – B – C – D on one chromosome with additive map intervals A–B = 8 cM, B–C = 14 cM, and C–D = 5 cM. What is the additive map distance (cM) between A and D?',
      },
      accept: ['27'],
      unitHint: { vi: 'cM', en: 'cM' },
      explain: {
        vi: 'Khoảng cách bản đồ di truyền có tính cộng tính theo trật tự tuyến tính: d(A–D) = 8 + 14 + 5 = 27 cM.',
        en: 'Linear additive map distance between A and D = 8 + 14 + 5 = 27 cM.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Cho 3 cặp gene (A,a; B,b; D,d): cặp A và B nằm trên NST số 1, hoán vị gene f = 20%; cặp D nằm trên NST số 2. Xét phép lai P: AB/ab Dd × ab/ab dd. Tỉ lệ kiểu hình A_bbD_ ở đời con F1 là:',
        en: 'A and B are on chromosome 1 (f = 20%); D is on chromosome 2. Cross P: AB/ab Dd × ab/ab dd. What percentage of F1 show phenotype A_bbD_?',
      },
      options: {
        vi: ['5%', '10%', '20%', '40%'],
        en: ['5%', '10%', '20%', '40%'],
      },
      answer: 0,
      explain: {
        vi: 'AB/ab (f=20%) × ab/ab cho Ab/ab = 0,10 × 1 = 0,10. Dd × dd cho D_ = 0,5. Vậy %A_bbD_ = 0,10 × 0,5 = 0,05 = 5%.',
        en: 'AB/ab (f=20%) × ab/ab yields 10% Ab/ab; Dd × dd yields 50% D_ → 10% × 50% = 5%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong cơ thể có kiểu gene AB/ab, có 400 tế bào sinh tinh đi vào giảm phân tạo tinh trùng. Trong đó có 120 tế bào xảy ra trao đổi chéo giữa hai locus A và B, 280 tế bào còn lại giảm phân không trao đổi chéo. Tần số hoán vị gene f tính được từ quần thể tế bào này là:',
        en: '400 primary spermatocytes of genotype AB/ab undergo meiosis: 120 experience a crossover between A and B, while 280 do not. What is the resulting recombination frequency f?',
      },
      options: {
        vi: ['15%', '20%', '30%', '40%'],
        en: ['15%', '20%', '30%', '40%'],
      },
      answer: 0,
      explain: {
        vi: 'Tỉ lệ tế bào có trao đổi chéo = 120 / 400 = 30%. Tần số hoán vị gene f = 1/2 × tỉ lệ tế bào có trao đổi chéo = 30% / 2 = 15%.',
        en: 'Proportion of crossover cells = 120 / 400 = 30%. Recombination frequency f = half the crossover rate = 30% / 2 = 15%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Xét phép lai giữa hai cây: P: AB/ab × AB/ab, có hoán vị gene ở cả 2 giới với tần số f = 30%. Trong tổng số cá thể mang kiểu hình trội cả 2 tính trạng (A_B_) ở F1, tỉ lệ cá thể ĐỒNG HỢP TRỘI (AB/AB) chiếm bao nhiêu trong tổng số F1?',
        en: 'Cross AB/ab × AB/ab with f = 30% in both sexes. What percentage of the ENTIRE F1 generation is homozygous dominant (AB/AB)?',
      },
      options: {
        vi: ['9%', '12,25%', '25%', '62,25%'],
        en: ['9%', '12.25%', '25%', '62.25%'],
      },
      answer: 1,
      explain: {
        vi: 'AB/ab (f=30%) tạo giao tử liên kết AB = (1 - 0,3)/2 = 0,35. Tỉ lệ AB/AB trong tổng F1 = 0,35 × 0,35 = 0,1225 = 12,25%.',
        en: 'AB/ab (f=30%) makes parental gamete AB = (1 − 0.3)/2 = 0.35 → AB/AB = 0.35 × 0.35 = 0.1225 = 12.25%.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Cho phép lai P: AB/ab × Ab/aB ở một loài thực vật (hoán vị ở cả 2 giới với f = 20%). Ở F1, tỉ lệ cây có kiểu gene dị hợp cả 2 cặp gene (gồm cả AB/ab và Ab/aB) chiếm bao nhiêu phần trăm?',
        en: 'Cross P: AB/ab × Ab/aB (f = 20% in both parents). What PERCENTAGE (%) of F1 plants are doubly heterozygous (AB/ab + Ab/aB combined)?',
      },
      accept: ['16'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'AB/ab cho 0,4 AB, 0,4 ab, 0,1 Ab, 0,1 aB. Ab/aB cho 0,4 Ab, 0,4 aB, 0,1 AB, 0,1 ab. Tỉ lệ AB/ab = (0,4×0,1) + (0,4×0,1) = 0,08; tỉ lệ Ab/aB = (0,1×0,4) + (0,1×0,4) = 0,08. Tổng dị hợp 2 cặp = 0,08 + 0,08 = 0,16 = 16%.',
        en: 'Double heterozygotes: AB/ab = (0.4×0.1) + (0.4×0.1) = 0.08; Ab/aB = (0.1×0.4) + (0.1×0.4) = 0.08. Total = 0.08 + 0.08 = 0.16 = 16%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Ở ruồi giấm, cho lai P: ♀ BV/bv × ♂ BV/bv. Ở F1 thu được tỉ lệ kiểu hình thân đen, cánh cụt (bv/bv) chiếm 18%. Biết mọi diễn biến giảm phân bình thường và ruồi đực không hoán vị. Tần số hoán vị gene f ở ruồi cái là bao nhiêu?',
        en: 'In Drosophila: ♀ BV/bv × ♂ BV/bv yields 18% black vestigial (bv/bv) in F1. Males have no crossing over. What is the female recombination frequency f?',
      },
      options: {
        vi: ['14%', '28%', '36%', '18%'],
        en: ['14%', '28%', '36%', '18%'],
      },
      answer: 1,
      explain: {
        vi: 'Đực BV/bv (không hoán vị) cho bv = 0,5. Vì %bv/bv = 0,5 × (%bv cái) = 0,18 → giao tử bv của ruồi cái = 0,36. Vì 0,36 > 0,25 nên bv là giao tử liên kết = (1 - f)/2 → f = 1 - 2×0,36 = 0,28 = 28%.',
        en: 'Male gives 0.5 bv. Since 0.5 × P(bv female) = 0.18, female bv = 0.36 = (1 − f)/2 → f = 1 − 0.72 = 0.28 = 28%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở một loài thực vật (hoán vị ở cả 2 giới với tần số như nhau), cho P: AB/ab × AB/ab. Tỉ lệ kiểu hình mang 2 tính trạng trội (A_B_) ở F1 là 59%. Tần số hoán vị gene f bằng bao nhiêu phần trăm?',
        en: 'In a plant with equal crossing over in both sexes, AB/ab × AB/ab yields 59% double dominant (A_B_) offspring in F1. What is the recombination frequency f (%)?',
      },
      accept: ['40'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Theo hệ thức %A_B_ = 0,5 + %ab/ab → %ab/ab = 0,59 - 0,50 = 0,09. Giao tử ab = √0,09 = 0,3 > 0,25 (liên kết) = (1 - f)/2 → f = 1 - 2×0,3 = 0,40 = 40%.',
        en: 'P(aabb) = 0.59 − 0.50 = 0.09 → gamete ab = √0.09 = 0.30 = (1 − f)/2 → f = 40%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Có 3 tế bào sinh tinh có kiểu gene AB/ab De/dE tiến hành giảm phân bình thường tạo tinh trùng. Giả sử có 1 tế bào xảy ra trao đổi chéo giữa A và a, còn 2 tế bào kia xảy ra trao đổi chéo giữa D và d (không có tế bào nào trao đổi chéo ở cả 2 cặp NST). Số loại tinh trùng tối đa có thể thu được từ 3 tế bào này là:',
        en: 'Three primary spermatocytes of genotype AB/ab De/dE undergo meiosis: 1 cell has a crossover between A and B, and the other 2 cells have crossovers between D and E only. What is the maximum number of distinct sperm types produced by these 3 cells?',
      },
      options: {
        vi: ['4 loại', '8 loại', '10 loại', '12 loại'],
        en: ['4 types', '8 types', '10 types', '12 types'],
      },
      answer: 2,
      explain: {
        vi: '2 tế bào chỉ trao đổi chéo ở cặp DE có thể tạo tối đa tất cả 8 loại thuộc tập {AB, ab} × {DE, De, dE, de}. Tế bào còn lại trao đổi chéo ở cặp AB tạo thêm tối đa 2 loại tinh trùng mới chứa Ab và aB (còn 2 loại chứa AB/ab đã nằm trong tập 8 loại kia). Vậy tổng số loại tối đa = 8 + 2 = 10 loại.',
        en: 'Cell 1 (crossover only at AB) yields 4 sperm (2 with Ab/aB and 2 with AB/ab). Cells 2 & 3 (crossover only at DE) can cover at most all 8 combinations of {AB, ab} × {DE, De, dE, de}. Since Cell 1 adds at most 2 new types containing Ab and aB, max distinct sperm = 8 + 2 = 10.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Xét phép lai ruồi giấm: P: ♀ BV/bv XᴰXᵈ × ♂ BV/bv XᴰY. Biết F1 có 6% ruồi cái thân đen, cánh cụt, mắt đỏ (bv/bv XᴰX_). Một bạn giải tìm f giữa B và V. Chỉ ra bước SAI:',
        en: 'In Drosophila: ♀ BV/bv XᴰXᵈ × ♂ BV/bv XᴰY produces 6% black-vestigial-red-eyed FEMALES (bv/bv XᴰX_). A student solves for f between B and V. Find the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Hai cặp gene (B, V trên NST thường và D trên X) phân li độc lập nhau.',
          'Bước 2: Từ phép lai XᴰXᵈ × XᴰY, tỉ lệ con cái mắt đỏ (XᴰX_) trong tổng số F1 là 1/2 (50%).',
          'Bước 3: Suy ra tỉ lệ bv/bv trong tổng số F1 = 6% / 50% = 12% = 0,12.',
          'Bước 4: Vì ruồi đực không hoán vị cho bv = 0,5 nên giao tử bv ở ruồi cái = 0,12 / 0,5 = 0,24 → đây là giao tử hoán vị (f/2 = 0,24) nên f = 48%.',
        ],
        en: [
          'Step 1: Autosomal loci (B, V) assort independently from X-linked locus D.',
          'Step 2: From XᴰXᵈ × XᴰY, daughters with red eyes (XᴰX_) make up 1/2 (50%) of total F1.',
          'Step 3: Thus P(bv/bv) in F1 = 6% / 50% = 12% = 0.12.',
          'Step 4: Since male bv = 0.5, female bv = 0.12 / 0.5 = 0.24; thus bv is recombinant (f/2 = 0.24), giving f = 48%.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai ở đoạn xác định kiểu gene ruồi cái! Ruồi cái có kiểu gene BV/bv nên bv là giao tử LIÊN KẾT (chỉ có thể có tỉ lệ ≥ 25%). Giá trị 0,24 < 0,25 mâu thuẫn với BV/bv (phải là Bv/bV mới cho bv = 0,24, hoặc sai đề ở Bv/bV)! Tức là bv = 0,24 không thể là giao tử liên kết của BV/bv.',
        en: 'Step 4 is wrong! Female genotype is BV/bv (coupling phase), in which bv is a PARENTAL gamete and must be ≥ 0.25, never a recombinant gamete f/2 = 0.24!',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Cho phép lai P: ♀ Ab/aB Dd × ♂ AB/ab Dd (tự thụ/giao phối ở thực vật, hoán vị ở cả 2 giới với f = 20%; cặp D phân li độc lập). Tỉ lệ cá thể F1 mang kiểu hình trội cả 3 tính trạng (A_B_D_) chiếm bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'Cross Ab/aB Dd × AB/ab Dd (f = 20% in both sexes for A/B; D assorts independently). What PERCENTAGE (%) of F1 offspring show all 3 dominant traits (A_B_D_)? (Round to 2 decimals)',
      },
      accept: ['40.5', '40,5', '40.50'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Ab/aB (f=20%) cho ab = 0,1; AB/ab (f=20%) cho ab = 0,4 → %ab/ab = 0,1 × 0,4 = 0,04. Vậy %A_B_ = 0,5 + 0,04 = 0,54. Dd × Dd → D_ = 0,75. Vậy %A_B_D_ = 0,54 × 0,75 = 0,405 = 40,5%.',
        en: 'ab/ab = (0.1)(0.4) = 0.04 → P(A_B_) = 0.50 + 0.04 = 0.54. P(D_) = 0.75 → 0.54 × 0.75 = 0.405 = 40.5%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Bản đồ NST', en: 'Advanced • Mapping' },
      q: {
        vi: 'Một cơ thể có 3 gene liên kết theo thứ tự M — N — P với khoảng cách M–N = 10 cM và N–P = 20 cM (giả sử không có nhiễu giao thoa, trao đổi chéo kép xảy ra ngẫu nhiên và độc lập). Xác suất tạo ra giao tử mang TRAO ĐỔI CHÉO KÉP (ở cả 2 đoạn MN và NP cùng lúc) trong tổng số giao tử gần nhất với giá trị nào?',
        en: 'Three linked genes lie in order M — N — P with map distances M–N = 10 cM and N–P = 20 cM (no interference). What is the expected frequency of double-crossover gametes?',
      },
      options: {
        vi: ['0,02 (2%)', '0,01 (1%)', '0,005 (0,5%)', '0,30 (30%)'],
        en: ['0.02 (2%)', '0.01 (1%)', '0.005 (0.5%)', '0.30 (30%)'],
      },
      answer: 0,
      explain: {
        vi: 'Khi không có nhiễu (hệ số trùng hợp = 1), xác suất trao đổi chéo kép = tích tần số trao đổi chéo đơn trên hai đoạn = 0,10 × 0,20 = 0,02 (2%).',
        en: 'With no interference (coefficient of coincidence = 1), double-crossover frequency = r(MN) × r(NP) = 0.10 × 0.20 = 0.02 (2%).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Cho phép lai P: AB/ab × AB/ab (hoán vị f = 40% ở cả 2 giới). Trong số các cá thể mang kiểu hình trội 2 tính trạng (A_B_) ở F1, tỉ lệ cá thể có kiểu gene ĐỒNG HỢP (AB/AB) chiếm bao nhiêu?',
        en: 'Cross AB/ab × AB/ab with f = 40% in both sexes. Among ONLY the double-dominant (A_B_) F1 offspring, what fraction are homozygous AB/AB?',
      },
      options: {
        vi: ['9/59', '9/100', '1/9', '4/59'],
        en: ['9/59', '9/100', '1/9', '4/59'],
      },
      answer: 0,
      explain: {
        vi: 'AB/ab (f=40%) cho AB = ab = 0,3. Tỉ lệ ab/ab = 0,3² = 0,09 → %A_B_ = 0,5 + 0,09 = 0,59. Tỉ lệ AB/AB = 0,3² = 0,09. Trong nhóm A_B_, tỉ lệ AB/AB = 0,09 / 0,59 = 9/59.',
        en: 'AB = ab = 0.3 → P(ab/ab) = 0.09, P(A_B_) = 0.59, and P(AB/AB) = 0.09. Within A_B_: 0.09 / 0.59 = 9/59.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Từ phép lai Ab/aB × Ab/aB với hoán vị gene f = 20% ở cả 2 giới, xác suất thu được cá thể ở F1 có kiểu gene giống hệt bố mẹ (Ab/aB) chiếm bao nhiêu phần trăm?',
        en: 'From Ab/aB × Ab/aB with f = 20% crossing over in both sexes, what PERCENTAGE (%) of F1 offspring have the exact parental genotype Ab/aB?',
      },
      accept: ['32'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Ab/aB (f=20%) tạo 0,4 Ab, 0,4 aB, 0,1 AB, 0,1 ab. Tổ hợp tạo Ab/aB gồm (0,4 Ab × 0,4 aB) + (0,4 aB × 0,4 Ab) = 0,16 + 0,16 = 0,32 = 32%.',
        en: 'Ab/aB makes 0.4 Ab and 0.4 aB → P(Ab/aB) = (0.4×0.4) + (0.4×0.4) = 0.32 = 32%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Một loài thực vật (2n), xét 2 cặp gene (A,a và B,b) liên kết trên cùng một NST. Nếu thực hiện phép lai giữa 2 cây có kiểu gene khác nhau và thu được F1 có 7 loại kiểu gene và 4 loại kiểu hình (biết hoán vị xảy ra ở ít nhất 1 giới). Cặp bố mẹ nào phù hợp?',
        en: 'For two linked genes (A,a and B,b), a cross between two distinct genotypes produces 7 genotypes and 4 phenotypes in F1 (with crossing over in at least one parent). Which parental cross matches?',
      },
      options: {
        vi: ['AB/ab (có hoán vị) × Ab/ab (không hoán vị)', 'AB/ab (không hoán vị) × ab/ab', 'AB/aB × Ab/ab (cả hai không hoán vị)', 'AB/AB × ab/ab'],
        en: ['AB/ab (crossover) × Ab/ab (no crossover)', 'AB/ab (no crossover) × ab/ab', 'AB/aB × Ab/ab (no crossover)', 'AB/AB × ab/ab'],
      },
      answer: 0,
      explain: {
        vi: 'AB/ab (có hoán vị → 4 giao tử: AB, Ab, aB, ab) × Ab/ab (không hoán vị → 2 giao tử: Ab, ab) tạo ra 7 kiểu gene (AB/Ab, AB/ab, Ab/Ab, Ab/ab, Ab/aB, aB/ab, ab/ab) và đủ 4 kiểu hình (A_B_, A_bb, aaB_, aabb).',
        en: 'AB/ab (4 gametes) × Ab/ab (2 gametes: Ab, ab) produces 7 distinct genotypes (AB/Ab, AB/ab, Ab/Ab, Ab/ab, Ab/aB, aB/ab, ab/ab) and all 4 phenotypes (A_B_, A_bb, aaB_, aabb).',
      },
    },
  ],

  // =========================================================================
  // L2_4: DI TRUYỀN LIÊN KẾT VỚI GIỚI TÍNH — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l2_4: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Ở người và đa số động vật có vú (cũng như ruồi giấm), cặp nhiễm sắc thể giới tính của giới cái và giới đực lần lượt là:',
        en: 'In humans, most mammals, and fruit flies, the sex chromosome pairs of females and males are respectively:',
      },
      options: {
        vi: ['Giới cái XY, giới đực XX', 'Giới cái XX, giới đực XY', 'Giới cái ZW, giới đực ZZ', 'Giới cái XO, giới đực XX'],
        en: ['Female XY, Male XX', 'Female XX, Male XY', 'Female ZW, Male ZZ', 'Female XO, Male XX'],
      },
      answer: 1,
      explain: {
        vi: 'Ở người, thú và ruồi giấm: giới cái mang cặp NST giới tính đồng giao tử XX, giới đực mang cặp dị giao tử XY.',
        en: 'In humans, mammals, and Drosophila, females are homogametic (XX) and males are heterogametic (XY).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Ở các loài chim, gà, bướm và một số loài cá, giới nào mang cặp NST giới tính đồng nhất (ZZ) và giới nào mang cặp dị giao tử (ZW)?',
        en: 'In birds, chickens, butterflies, and some fish, which sex is homogametic (ZZ) and which is heterogametic (ZW)?',
      },
      options: {
        vi: ['Con đực ZZ, con cái ZW', 'Con đực ZW, con cái ZZ', 'Con đực XX, con cái XY', 'Cả hai giới đều là ZZ'],
        en: ['Male ZZ, Female ZW', 'Male ZW, Female ZZ', 'Male XX, Female XY', 'Both sexes are ZZ'],
      },
      answer: 0,
      explain: {
        vi: 'Ở chim, gia cầm (gà, vịt) và bướm: giới đực là ZZ (đồng giao tử), giới cái là ZW (dị giao tử).',
        en: 'In birds and Lepidoptera (butterflies/moths), males are ZZ and females are ZW.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Bệnh nào sau đây ở người di truyền liên kết với NST giới tính X (do allele lặn nằm trên vùng không tương đồng của X quy định)?',
        en: 'Which human genetic disorder is X-linked recessive (caused by a recessive allele on the non-homologous region of the X chromosome)?',
      },
      options: {
        vi: ['Bệnh bạch tạng', 'Bệnh máu khó đông (Hemophilia) và mù màu đỏ-lục', 'Bệnh hồng cầu hình liềm', 'Hội chứng Down'],
        en: ['Albinism', 'Hemophilia and red-green color blindness', 'Sickle-cell anemia', 'Down syndrome'],
      },
      answer: 1,
      explain: {
        vi: 'Mù màu đỏ-lục và máu khó đông là hai ví dụ kinh điển về bệnh di truyền lặn liên kết NST X ở người.',
        en: 'Red-green color blindness and hemophilia are classic X-linked recessive human disorders.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Tính trạng do gene lặn nằm trên vùng không tương đồng của NST X thường có kiểu di truyền đặc trưng gọi là gì?',
        en: 'What is the characteristic inheritance pattern of traits controlled by genes on the non-homologous region of the X chromosome?',
      },
      options: {
        vi: ['Di truyền thẳng (từ bố sang 100% con trai)', 'Di truyền chéo (từ bố qua con gái đến cháu trai, hoặc từ mẹ sang con trai)', 'Di truyền theo dòng mẹ qua tế bào chất', 'Di truyền đồng đều 100% ở hai giới'],
        en: ['Holandric (straight father-to-son) inheritance', 'Criss-cross inheritance (father → daughter → grandson; mother → son)', 'Maternal cytoplasmic inheritance', 'Identical expression in both sexes'],
      },
      answer: 1,
      explain: {
        vi: 'Bố truyền NST X cho con gái (chỉ truyền Y cho con trai), con gái lại truyền NST X đó cho cháu trai → hiện tượng di truyền chéo.',
        en: 'Fathers pass X to daughters (never sons), and daughters pass X to grandsons, creating criss-cross inheritance.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Trong cặp NST giới tính XY ở người, gen quy định tính trạng "túm lông ở vành tai" nằm trên vùng không tương đồng của NST Y sẽ di truyền theo kiểu nào?',
        en: 'In humans, a trait controlled by a gene on the non-homologous (MSY) region of the Y chromosome exhibits which pattern?',
      },
      options: {
        vi: ['Di truyền chéo', 'Di truyền thẳng (chỉ truyền từ bố cho 100% con trai)', 'Chỉ biểu hiện ở nữ giới', 'Biểu hiện ngang nhau ở cả nam và nữ'],
        en: ['Criss-cross inheritance', 'Holandric / straight inheritance (passed from father to 100% of sons)', 'Expressed only in females', 'Expressed equally in males and females'],
      },
      answer: 1,
      explain: {
        vi: 'Vì chỉ nam giới có NST Y và nhận trực tiếp từ bố nên mọi gene trên vùng không tương đồng của Y đều truyền thẳng 100% từ bố sang tất cả con trai.',
        en: 'Only males carry a Y chromosome (inherited from their father), so Y-linked traits pass strictly from father to all sons.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Ở ruồi giấm, mắt đỏ (W) trội hoàn toàn so với mắt trắng (w), gene nằm trên NST X không có allele trên Y. Ruồi đực mắt đỏ có kiểu gene nào?',
        en: 'In Drosophila, red eyes (W) are dominant over white (w) on the X chromosome (none on Y). What is the genotype of a red-eyed male?',
      },
      options: {
        vi: ['XᵂXᵂ', 'XᵂY', 'XʷY', 'XᵂYᵂ'],
        en: ['XᵂXᵂ', 'XᵂY', 'XʷY', 'XᵂYᵂ'],
      },
      answer: 1,
      explain: {
        vi: 'Ruồi đực là XY và allele nằm trên vùng không tương đồng của X (Y không mang allele) → kiểu gene đực mắt đỏ là XᵂY.',
        en: 'Male Drosophila are XY with no corresponding locus on Y → a red-eyed male is XᵂY.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Dấu hiệu thí nghiệm nào giúp nhận biết ngay một tính trạng nhiều khả năng do gene nằm trên NST giới tính quy định?',
        en: 'Which experimental result immediately suggests a trait is likely carried on a sex chromosome?',
      },
      options: {
        vi: ['Kết quả phép lai thuận và lai nghịch cho tỉ lệ phân li kiểu hình khác nhau ở hai giới đực – cái', 'F1 luôn đồng tính 100% giống mẹ trong cả hai phép lai', 'F2 luôn có tỉ lệ 9 : 3 : 3 : 1', 'Tính trạng chỉ xuất hiện vào mùa đông'],
        en: ['Reciprocal crosses yield different phenotypic ratios between males and females', 'F1 always resembles the mother in both crosses', 'F2 always shows 9:3:3:1', 'The trait appears only in winter'],
      },
      answer: 0,
      explain: {
        vi: 'Khi lai thuận ≠ lai nghịch và sự phân bố kiểu hình không đồng đều giữa hai giới đực – cái (khác với di truyền dòng mẹ), gene nằm trên NST giới tính.',
        en: 'Different reciprocal cross outcomes accompanied by sex-biased phenotypic ratios indicate sex-linked inheritance.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ở người, gene SRY nằm trên NST Y đóng vai trò gì trong quá trình phát triển phôi thai?',
        en: 'In humans, what is the primary biological role of the SRY gene located on the Y chromosome?',
      },
      options: {
        vi: ['Tổng hợp hemoglobin vận chuyển O₂', 'Khởi phát sự biệt hóa tuyến sinh dục thành tinh hoàn (hình thành giới tính nam)', 'Quy định màu sắc mống mắt', 'Mã hóa enzyme tiêu hóa lactose'],
        en: ['Synthesizes oxygen-carrying hemoglobin', 'Triggers embryonic gonads to differentiate into testes (male sex determination)', 'Controls iris eye color', 'Encodes lactose-digesting enzyme'],
      },
      answer: 1,
      explain: {
        vi: 'Gene SRY (Sex-determining Region Y) trên nhánh ngắn NST Y kích hoạt chuỗi gene biệt hóa tinh hoàn ngay từ tuần thứ 6-7 của phôi.',
        en: 'The SRY gene on the short arm of Y initiates testicular differentiation in the embryo.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Nếu người mẹ mang kiểu gene XᴬXᵃ và người bố là XᴬY (bệnh lặn a trên X), đứa con gái của họ có thể bị bệnh (XᵃXᵃ) không?',
        en: 'If a mother is a carrier (XᴬXᵃ) and the father is healthy (XᴬY) for an X-linked recessive trait, can their daughter be affected (XᵃXᵃ)?',
      },
      options: {
        vi: ['Có, xác suất 25%', 'Có, xác suất 50%', 'Không thể (0%), vì con gái luôn nhận Xᴬ từ bố', 'Chắc chắn 100% bị bệnh'],
        en: ['Yes, 25% chance', 'Yes, 50% chance', 'Impossible (0%), because daughters always inherit Xᴬ from their father', '100% affected'],
      },
      answer: 2,
      explain: {
        vi: 'Người bố XᴬY luôn truyền giao tử Xᴬ cho mọi con gái nên tất cả con gái đều có kiểu gene XᴬXᴬ hoặc XᴬXᵃ (không thể bị XᵃXᵃ).',
        en: 'The father (XᴬY) passes Xᴬ to every daughter, so daughters can only be XᴬXᴬ or XᴬXᵃ (0% affected).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Vì sao ở người bình thường, sự quyết định giới tính (tỉ lệ nam : nữ xấp xỉ 1 : 1) lại ổn định qua các thế hệ?',
        en: 'Why does the human sex ratio remain roughly 1 male : 1 female across generations?',
      },
      options: {
        vi: ['Vì giới nữ tạo 2 loại trứng X và Y ngang nhau', 'Vì giới nam tạo 2 loại tinh trùng X và Y tỉ lệ ngang nhau (1:1), còn nữ chỉ tạo trứng X', 'Vì nhiệt độ môi trường quyết định hoàn toàn giới tính', 'Vì NST Y tự nhân đôi gấp đôi NST X'],
        en: ['Females produce X and Y eggs equally', 'Males produce X and Y sperm in a 1:1 ratio while females produce only X eggs', 'Ambient temperature determines human sex', 'Y chromosomes replicate twice as fast as X'],
      },
      answer: 1,
      explain: {
        vi: 'Phép lai phân tích tự nhiên XX × XY cho 1 XX (nữ) : 1 XY (nam) nhờ bố tạo 1/2 tinh trùng X và 1/2 tinh trùng Y.',
        en: 'XX × XY yields 1 XX (female) : 1 XY (male) because males produce equal numbers of X- and Y-bearing sperm.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Ở ruồi giấm, mắt đỏ (W) trội hoàn toàn so với mắt trắng (w), gene trên vùng không tương đồng của NST X. Cho lai ruồi cái mắt trắng (XʷXʷ) với ruồi đực mắt đỏ (XᵂY). Tỉ lệ kiểu hình ở F1 là:',
        en: 'In Drosophila (W red > w white on X), cross a white-eyed female (XʷXʷ) with a red-eyed male (XᵂY). What is the F1 phenotypic ratio?',
      },
      options: {
        vi: ['100% ruồi mắt đỏ', '1 cái mắt đỏ : 1 đực mắt trắng', '1 cái mắt trắng : 1 đực mắt đỏ', '3 mắt đỏ : 1 mắt trắng ở cả 2 giới'],
        en: ['100% red-eyed', '1 red-eyed female : 1 white-eyed male', '1 white-eyed female : 1 red-eyed male', '3 red : 1 white in both sexes'],
      },
      answer: 1,
      explain: {
        vi: 'XʷXʷ × XᵂY → 1 XᵂXʷ (cái mắt đỏ) : 1 XʷY (đực mắt trắng) — biểu hiện di truyền chéo rõ rệt.',
        en: 'XʷXʷ × XᵂY yields 1 XᵂXʷ (red female) : 1 XʷY (white male), demonstrating criss-cross inheritance.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Bệnh máu khó đông ở người do allele lặn h nằm trên NST X quy định (Xᴴ bình thường). Một người phụ nữ bình thường nhưng có anh trai bị máu khó đông (bố mẹ chị đều bình thường) kết hôn với một người đàn ông bình thường. Xác suất để người con ĐẦU LÒNG của cặp vợ chồng này bị máu khó đông chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 12.5)?',
        en: 'Hemophilia is X-linked recessive (Xʰ). A healthy woman whose parents are healthy but whose brother has hemophilia marries a healthy man. What is the PERCENTAGE (%) probability their FIRST child has hemophilia?',
      },
      accept: ['12.5', '12,5'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Bố mẹ bình thường sinh con trai bị bệnh (XʰY) → mẹ vợ là XᴴXʰ, bố vợ XᴴY → người phụ nữ bình thường có xác suất 1/2 là XᴴXᴴ và 1/2 là XᴴXʰ (giao tử Xʰ = 1/2 × 1/2 = 1/4). Chồng XᴴY cho giao tử Y = 1/2. Xác suất con bị bệnh (XʰY) = 1/4 × 1/2 = 1/8 = 12,5%.',
        en: 'The woman\'s parents must be XᴴXʰ × XᴴY, so she has a 1/2 chance of being carrier XᴴXʰ (producing Xʰ eggs at 1/2 × 1/2 = 1/4). Husband XᴴY makes Y sperm at 1/2 → P(XʰY child) = 1/4 × 1/2 = 1/8 = 12.5%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Ở gà (con trống ZZ, con mái ZW), tính trạng lông vằn (B) trội hoàn toàn so với lông không vằn (b), gene nằm trên NST Z không có trên W. Để phân biệt được gà trống và gà mái ngay từ lúc mới nở dựa vào màu lông, trang trại nên chọn phép lai nào?',
        en: 'In chickens (ZZ male, ZW female), barred plumage (B) is Z-linked dominant over non-barred (b). Which cross lets farmers sex chicks at hatching by plumage color?',
      },
      options: {
        vi: ['Trống ZᴮZᴮ × Mái ZᵇW', 'Trống ZᵇZᵇ × Mái ZᴮW', 'Trống ZᴮZᵇ × Mái ZᴮW', 'Trống ZᵇZᵇ × Mái ZᵇW'],
        en: ['Male ZᴮZᴮ × Female ZᵇW', 'Male ZᵇZᵇ × Female ZᴮW', 'Male ZᴮZᵇ × Female ZᴮW', 'Male ZᵇZᵇ × Female ZᵇW'],
      },
      answer: 1,
      explain: {
        vi: 'Trống lông không vằn (ZᵇZᵇ) × Mái lông vằn (ZᴮW) → 100% con trống ZᴮZᵇ (lông vằn) và 100% con mái ZᵇW (lông không vằn), phân biệt ngay 100% chính xác.',
        en: 'Non-barred male (ZᵇZᵇ) × barred female (ZᴮW) gives 100% barred sons (ZᴮZᵇ) and 100% non-barred daughters (ZᵇW).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Ở một loài động vật (XX cái, XY đực), xét 1 gene nằm trên vùng TƯƠNG ĐỒNG của cả NST X và NST Y (có 2 allele A và a). Có tối đa bao nhiêu kiểu gene khác nhau trong quần thể đối với gene này?',
        en: 'In an XY species, a gene with 2 alleles (A, a) sits on the PAR (homologous region present on both X and Y). How many distinct diploid genotypes exist in the population?',
      },
      options: {
        vi: ['4 kiểu gene', '5 kiểu gene', '6 kiểu gene', '7 kiểu gene'],
        en: ['4 genotypes', '5 genotypes', '6 genotypes', '7 genotypes'],
      },
      answer: 3,
      explain: {
        vi: 'Giới cái (XX) có 3 kiểu gene: XᴬXᴬ, XᴬXᵃ, XᵃXᵃ. Giới đực (XY, có allele trên cả X và Y) có 4 kiểu gene: XᴬYᴬ, XᴬYᵃ, XᵃYᴬ, XᵃYᵃ. Tổng = 3 + 4 = 7 kiểu gene.',
        en: 'Females (XX) have 3 genotypes (XᴬXᴬ, XᴬXᵃ, XᵃXᵃ); males (XY) have 4 genotypes (XᴬYᴬ, XᴬYᵃ, XᵃYᴬ, XᵃYᵃ) → 7 total.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Ở mèo, màu lông do 1 gene trên NST X quy định (Xᴮ: lông đen, Xᵇ: lông vàng; dị hợp XᴮXᵇ biểu hiện lông tam thể/vằn đen vàng). Một bạn giải bài toán tìm mèo tam thể ở đời con của phép lai ♀ XᴮXᵇ × ♂ XᵇY. Tìm bước SAI:',
        en: 'In cats, Xᴮ = black, Xᵇ = orange, and heterozygote XᴮXᵇ = tortoiseshell/calico. A student analyzes ♀ XᴮXᵇ × ♂ XᵇY. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Mèo cái XᴮXᵇ tạo 2 loại trứng với tỉ lệ bằng nhau: 1/2 Xᴮ và 1/2 Xᵇ.',
          'Bước 2: Mèo đực XᵇY tạo 2 loại tinh trùng: 1/2 Xᵇ và 1/2 Y.',
          'Bước 3: Đời con thu được 4 tổ hợp: XᴮXᵇ (tam thể), XᵇXᵇ (vàng), XᴮY (đen), XᵇY (vàng).',
          'Bước 4: Vì vậy ở đời con, mèo đực cũng có thể mang màu lông tam thể chiếm tỉ lệ 25%.',
        ],
        en: [
          'Step 1: Female XᴮXᵇ makes eggs: 1/2 Xᴮ and 1/2 Xᵇ.',
          'Step 2: Male XᵇY makes sperm: 1/2 Xᵇ and 1/2 Y.',
          'Step 3: Offspring are XᴮXᵇ (calico), XᵇXᵇ (orange), XᴮY (black), and XᵇY (orange).',
          'Step 4: Therefore, 25% of the offspring will be calico male cats.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Mèo đực bình thường (XY) chỉ có 1 NST X nên chỉ có thể đen (XᴮY) hoặc vàng (XᵇY), KHÔNG thể có cả hai allele Xᴮ và Xᵇ cùng lúc (trừ mèo đực đột biến XXY rất hiếm). Con tam thể XᴮXᵇ đều là mèo cái (25%).',
        en: 'Step 4 is wrong! Normal males (XY) carry only one X chromosome and cannot be heterozygous XᴮXᵇ; the 25% calico offspring are all females.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Ở người, một bệnh di truyền hiếm gặp do allele trội nằm trên NST X quy định (Xᴬ gây bệnh, Xᵃ bình thường). Nếu một người đàn ông bị bệnh (XᴬY) kết hôn với một người phụ nữ bình thường (XᵃXᵃ), kết luận nào sau đây CHẮC CHẮN ĐÚNG?',
        en: 'A rare human disorder is X-linked dominant (Xᴬ affected, Xᵃ normal). If an affected man (XᴬY) marries an unaffected woman (XᵃXᵃ), which outcome is CERTAIN?',
      },
      options: {
        vi: ['100% con trai của họ bị bệnh và 100% con gái bình thường', '100% con gái của họ bị bệnh và 100% con trai bình thường', '50% con gái bị bệnh và 50% con trai bị bệnh', 'Không đứa con nào bị bệnh'],
        en: ['100% of sons are affected and 100% of daughters are healthy', '100% of daughters are affected and 100% of sons are healthy', '50% of daughters and 50% of sons are affected', 'None of the children are affected'],
      },
      answer: 1,
      explain: {
        vi: 'XᴬY × XᵃXᵃ → mọi con gái đều nhận Xᴬ từ bố và Xᵃ từ mẹ (XᴬXᵃ, 100% bị bệnh); mọi con trai đều nhận Y từ bố và Xᵃ từ mẹ (XᵃY, 100% bình thường).',
        en: 'XᴬY × XᵃXᵃ gives XᴬXᵃ for all daughters (100% affected) and XᵃY for all sons (100% healthy).',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Cho phép lai ở ruồi giấm: P: Aa XᴮXᵇ × Aa XᵇY (A: thân xám > a: thân đen trên NST thường; B: mắt đỏ > b: mắt trắng trên X). Tỉ lệ ruồi F1 mang kiểu hình thân xám, mắt đỏ (A_Xᴮ_) chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 37.5)?',
        en: 'In Drosophila: Aa XᴮXᵇ × Aa XᵇY (autosomal A grey > a black; X-linked B red > b white). What PERCENTAGE (%) of F1 flies have grey bodies and red eyes (A_Xᴮ_)?',
      },
      accept: ['37.5', '37,5'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Aa × Aa → 3/4 A_. XᴮXᵇ × XᵇY → 1/4 XᴮXᵇ + 1/4 XᴮY = 1/2 Xᴮ_. Tổng %A_Xᴮ_ = 3/4 × 1/2 = 3/8 = 37,5%.',
        en: 'P(A_) = 3/4; P(Xᴮ_) = 1/2 (1/4 XᴮXᵇ + 1/4 XᴮY) → (3/4)(1/2) = 3/8 = 37.5%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong cơ thể phụ nữ bình thường (XX), cơ chế "bất hoạt nhiễm sắc thể X" (tạo thể Barr) có ý nghĩa sinh học gì?',
        en: 'In normal mammalian females (XX), what is the biological significance of X-chromosome inactivation (forming a Barr body)?',
      },
      options: {
        vi: ['Giúp phụ nữ tạo ra nhiều tinh trùng hơn', 'Cân bằng liều lượng sản phẩm gene liên kết X giữa giới nữ (XX) và giới nam (XY)', 'Loại bỏ hoàn toàn NST X khỏi tế bào trứng', 'Biến mọi gene lặn thành gene trội'],
        en: ['Enables females to produce sperm', 'Achieves dosage compensation so XX females and XY males express similar levels of X-linked genes', 'Eliminates X chromosomes from eggs', 'Converts all recessive alleles into dominant ones'],
      },
      answer: 1,
      explain: {
        vi: 'Việc bất hoạt ngẫu nhiên 1 trong 2 NST X ở mỗi tế bào sinh dưỡng nữ giới giúp liều lượng biểu hiện các gene trên NST X tương đương với nam giới (chỉ có 1 X).',
        en: 'Random inactivation of one X chromosome per female somatic cell equalizes X-linked gene dosage between XX females and XY males.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Trong một quần thể người giả định, bệnh mù màu đỏ-lục (Xᵃ) có tần số allele lặn a là 0,1 (10%). Giả sử quần thể cân bằng Hardy-Weinberg, tỉ lệ NAM GIỚI mắc bệnh mù màu là bao nhiêu, còn NỮ GIỚI là bao nhiêu?',
        en: 'In a human population at Hardy-Weinberg equilibrium, the frequency of the X-linked color-blindness allele (a) is 0.1. What are the expected frequencies of color blindness in MALES and FEMALES respectively?',
      },
      options: {
        vi: ['Nam: 10% (0,1); Nữ: 1% (0,01)', 'Nam: 1% (0,01); Nữ: 10% (0,1)', 'Nam: 10%; Nữ: 10%', 'Nam: 20%; Nữ: 1%'],
        en: ['Males: 10% (0.1); Females: 1% (0.01)', 'Males: 1% (0.01); Females: 10% (0.1)', 'Males: 10%; Females: 10%', 'Males: 20%; Females: 1%'],
      },
      answer: 0,
      explain: {
        vi: 'Nam XY chỉ có 1 NST X nên tỉ lệ bệnh = q = 0,1 (10%). Nữ XX cần đồng hợp XᵃXᵃ nên tỉ lệ bệnh = q² = (0,1)² = 0,01 (1%) — giải thích vì sao nam mắc bệnh nhiều hơn nữ gấp bội!',
        en: 'Hemizygous males show q = 0.1 (10%), whereas homozygous females show q² = 0.01 (1%).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Cho phép lai P: ♀ XᴬXᵃ × ♂ XᵃY (gene trên vùng không tương đồng của X). Nếu xét RIÊNG trong số các con TRAI ở F1, tỉ lệ con trai mang kiểu hình lặn (XᵃY) là bao nhiêu?',
        en: 'Cross ♀ XᴬXᵃ × ♂ XᵃY (X-linked). Among ONLY the SONS in F1, what percentage show the recessive phenotype (XᵃY)?',
      },
      options: {
        vi: ['25%', '50%', '75%', '100%'],
        en: ['25%', '50%', '75%', '100%'],
      },
      answer: 1,
      explain: {
        vi: 'Các con trai gồm 1/2 XᴬY : 1/2 XᵃY. Vậy tính riêng trong nhóm con trai, tỉ lệ mang kiểu hình lặn là 50% (trong tổng số F1 là 25%).',
        en: 'Sons are 1/2 XᴬY : 1/2 XᵃY, so 50% of sons express the recessive phenotype (25% of total offspring).',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Ở ruồi giấm, A (thân xám) > a (thân đen); B (cánh dài) > b (cánh cụt) nằm trên NST thường; D (mắt đỏ) > d (mắt trắng) nằm trên X. Cho phép lai P: ♀ AB/ab XᴰXᵈ × ♂ AB/ab XᴰY. F1 thu được ruồi cái thân đen, cánh cụt, mắt đỏ chiếm 8%. Biết chỉ ruồi cái hoán vị, tần số hoán vị gene f ở ruồi cái là bao nhiêu phần trăm?',
        en: 'Drosophila cross: ♀ AB/ab XᴰXᵈ × ♂ AB/ab XᴰY. F1 yields 8% black-vestigial-red-eyed FEMALES (ab/ab XᴰX_). Only females cross over. What is f (%)?',
      },
      accept: ['36'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Trong tổng số F1, ruồi cái mắt đỏ (XᴰXᴰ + XᴰXᵈ) chiếm tỉ lệ 1/2 (50%). Do đó tỉ lệ ab/ab = 8% / 0,5 = 16% = 0,16. Ruồi đực không hoán vị cho ab = 0,5 → giao tử liên kết ab của ruồi cái = 0,16 / 0,5 = 0,32 = (1 - f)/2 → f = 1 - 0,64 = 0,36 = 36%.',
        en: 'Red-eyed females (XᴰX_) represent 50% of total F1 → P(ab/ab) = 8% / 0.5 = 16%. Male gives 0.5 ab, so female ab = 0.16 / 0.5 = 0.32 = (1 − f)/2 → f = 36%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở người, xét 2 bệnh: bệnh A (mù màu đỏ-lục) do allele lặn m trên NST X; bệnh B (máu khó đông) do allele lặn h cũng nằm trên NST X (cách m một khoảng 10 cM). Một người phụ nữ bình thường có kiểu gene dị hợp chéo (Xᴹʰ/Xᵐᴴ) kết hôn với người chồng hoàn toàn bình thường (XᴹᴴY). Xác suất để họ sinh được một cậu con trai MẮC CẢ HAI BỆNH trên là bao nhiêu?',
        en: 'Color blindness (m) and hemophilia (h) are both X-linked recessive, 10 cM apart. A healthy carrier woman has genotype Xᴹʰ/Xᵐᴴ and marries a healthy man (XᴹᴴY). What is the probability they have a son with BOTH disorders (XᵐʰY)?',
      },
      options: {
        vi: ['2,5%', '5%', '10%', '22,5%'],
        en: ['2.5%', '5%', '10%', '22.5%'],
      },
      answer: 0,
      explain: {
        vi: 'Người mẹ Xᴹʰ/Xᵐᴴ với f = 10% tạo giao tử hoán vị Xᵐʰ = f/2 = 5% = 0,05. Người bố tạo tinh trùng Y = 0,5. Xác suất sinh con trai XᵐʰY = 0,05 × 0,5 = 0,025 = 2,5%.',
        en: 'The mother (Xᴹʰ/Xᵐᴴ, f = 10%) makes recombinant ovum Xᵐʰ at f/2 = 5%. Father makes Y sperm at 50% → P(XᵐʰY) = 0.05 × 0.50 = 0.025 = 2.5%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở một loài động vật (XX cái, XY đực), màu mắt do gene nằm trên vùng TƯƠNG ĐỒNG của cả X và Y quy định (A: đỏ > a: trắng). Cho phép lai P: ♀ XᵃXᵃ × ♂ XᵃYᴬ. Tỉ lệ kiểu hình ở đời con F1 là:',
        en: 'In an XY species, eye color (A red > a white) sits on the homologous X–Y region. Cross ♀ XᵃXᵃ × ♂ XᵃYᴬ. What is the F1 phenotypic ratio?',
      },
      options: {
        vi: ['100% cái mắt đỏ, 100% đực mắt trắng', '100% cái mắt trắng (XᵃXᵃ), 100% đực mắt đỏ (XᵃYᴬ)', '50% cái đỏ : 50% đực đỏ', '1 đỏ : 1 trắng ở mỗi giới'],
        en: ['100% red females, 100% white males', '100% white females (XᵃXᵃ), 100% red males (XᵃYᴬ)', '50% red females : 50% red males', '1 red : 1 white in each sex'],
      },
      answer: 1,
      explain: {
        vi: 'Mẹ cho 100% Xᵃ. Bố cho 1/2 Xᵃ (tạo con cái XᵃXᵃ mắt trắng) và 1/2 Yᴬ (tạo con đực XᵃYᴬ mắt đỏ). Đây là dấu hiệu phân biệt gene trên vùng tương đồng của X–Y với vùng không tương đồng của X.',
        en: 'Mother gives Xᵃ; father gives Xᵃ (all daughters XᵃXᵃ white) or Yᴬ (all sons XᵃYᴬ red).',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh phân tích phả hệ tìm bệnh di truyền do allele trên NST giới tính. Hãy tìm bước lập luận SAI trong các nhận định sau:',
        en: 'A student evaluates pedigree rules for sex-linked inheritance. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Nếu bệnh do gene lặn trên X thì mẹ bị bệnh (XᵃXᵃ) chắc chắn sinh ra 100% con trai bị bệnh (XᵃY).',
          'Bước 2: Nếu bố bị bệnh do gene lặn trên X (XᵃY) và mẹ bình thường (XᴬXᴬ), con trai sinh ra đều bình thường.',
          'Bước 3: Nếu bệnh do gene trội trên X thì bố bị bệnh (XᴬY) sẽ truyền bệnh cho 100% con gái.',
          'Bước 4: Nếu bố mẹ bình thường sinh ra con gái bị bệnh, bệnh vẫn có thể do gene lặn nằm trên NST X (không có trên Y) quy định.',
        ],
        en: [
          'Step 1: For an X-linked recessive trait, an affected mother (XᵃXᵃ) passes the trait to 100% of her sons.',
          'Step 2: An affected father (XᵃY) and homozygous healthy mother (XᴬXᴬ) have 100% healthy sons.',
          'Step 3: For an X-linked dominant trait, an affected father (XᴬY) passes the trait to 100% of his daughters.',
          'Step 4: If two healthy parents have an affected daughter, the condition can still be X-linked recessive.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Nếu con gái bị bệnh lặn trên X (XᵃXᵃ), cô bé bắt buộc phải nhận 1 Xᵃ từ bố → người bố phải là XᵃY (bị bệnh), không thể bình thường được! (Trừ trường hợp đột biến mới rất hiếm). Vậy bố mẹ bình thường sinh con gái bị bệnh là dấu hiệu loại trừ gene lặn trên X.',
        en: 'Step 4 is wrong! An affected XᵃXᵃ daughter must inherit one Xᵃ from her father, meaning the father (XᵃY) would also be affected, not healthy!',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Ở gà (trống ZZ, mái ZW), tính trạng lông vằn (B) trội hoàn toàn so với lông đen (b) trên NST Z; tính trạng chân cao (A) trội hoàn toàn so với chân thấp (a) trên NST thường. Cho lai ♂ Aa ZᴮZᵇ × ♀ Aa ZᵇW. Tỉ lệ gà mái lông vằn, chân cao (A_ ZᴮW) ở F1 chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 18.75)?',
        en: 'In chickens (ZZ male, ZW female), autosomal A (tall legs) > a (short legs), and Z-linked B (barred) > b (black). Cross ♂ Aa ZᴮZᵇ × ♀ Aa ZᵇW. What PERCENTAGE (%) of F1 chicks are barred, tall-legged HENS (A_ ZᴮW)?',
      },
      accept: ['18.75', '18,75'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Aa × Aa → 3/4 A_. ZᴮZᵇ × ZᵇW → 1/4 ZᴮZᵇ, 1/4 ZᵇZᵇ, 1/4 ZᴮW (mái lông vằn), 1/4 ZᵇW. Vậy %A_ ZᴮW = 3/4 × 1/4 = 3/16 = 18,75%.',
        en: 'P(A_) = 3/4; P(ZᴮW) = 1/4 → (3/4)(1/4) = 3/16 = 18.75%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong cặp NST giới tính XY ở người, người mắc hội chứng Turner (XO, 2n - 1 = 45) và Klinefelter (XXY, 2n + 1 = 47) có liên quan đến sự rối loạn phân li NST. Một cặp vợ chồng đều nhìn màu bình thường (vợ có bố bị mù màu: XᴬXᵃ; chồng XᴬY) sinh ra một người con bị hội chứng Klinefelter VÀ BỊ MÙ MÀU (XᵃXᵃY). Sự rối loạn không phân li NST xảy ra ở ai và ở kỳ nào của giảm phân?',
        en: 'A normal-vision couple (mother is carrier XᴬXᵃ, father is XᴬY) has a child with Klinefelter syndrome who is ALSO color-blind (XᵃXᵃY). In which parent and which meiotic division did nondisjunction occur?',
      },
      options: {
        vi: ['Không phân li giảm phân I ở bố', 'Không phân li giảm phân II ở mẹ (tạo trứng XᵃXᵃ)', 'Không phân li giảm phân I ở mẹ (tạo trứng XᴬXᵃ)', 'Không phân li giảm phân II ở bố'],
        en: ['Meiosis I nondisjunction in the father', 'Meiosis II nondisjunction in the mother (producing XᵃXᵃ egg)', 'Meiosis I nondisjunction in the mother (producing XᴬXᵃ egg)', 'Meiosis II nondisjunction in the father'],
      },
      answer: 1,
      explain: {
        vi: 'Đứa trẻ XᵃXᵃY phải nhận 1 giao tử Y bình thường từ bố và 1 trứng mang 2 NST X giống hệt nhau XᵃXᵃ từ mẹ → mẹ (XᴬXᵃ) đã không phân li ở giảm phân II (tách 2 chromatid Xᵃ không thành công).',
        en: 'The child XᵃXᵃY received Y from the father and XᵃXᵃ from the mother, proving nondisjunction of sister chromatids during Meiosis II in the mother.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một loài thú, xét tính trạng màu lông do 2 cặp gene (A,a trên NST thường; B,b trên NST X) tương tác bổ sung: A_B_ cho lông đen; các kiểu gene còn lại (A_bb, aaB_, aabb) cho lông trắng. Cho lai ♀ Aa XᴮXᵇ × ♂ Aa XᵇY. Tỉ lệ kiểu hình ở F1 là:',
        en: 'Fur color in a mammal requires both A (autosomal) and B (X-linked) for black (A_Xᴮ_); all others are white. Cross ♀ Aa XᴮXᵇ × ♂ Aa XᵇY. What is the F1 phenotypic ratio?',
      },
      options: {
        vi: ['9 đen : 7 trắng', '3 đen : 5 trắng', '3 đen : 1 trắng', '1 đen : 3 trắng'],
        en: ['9 black : 7 white', '3 black : 5 white', '3 black : 1 white', '1 black : 3 white'],
      },
      answer: 1,
      explain: {
        vi: 'Aa × Aa → 3/4 A_; XᴮXᵇ × XᵇY → 1/2 Xᴮ_. Vậy lông đen (A_Xᴮ_) = 3/4 × 1/2 = 3/8. Lông trắng = 1 - 3/8 = 5/8 → tỉ lệ 3 đen : 5 trắng.',
        en: 'P(A_) = 3/4; P(Xᴮ_) = 1/2 → P(black) = 3/8 and P(white) = 5/8 → 3 black : 5 white.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Ở ruồi giấm, mắt đỏ (D) > mắt trắng (d) trên NST X. Cho lai P: ♀ XᴰXᵈ × ♂ XᴰY tạo F1. Nếu cho tất cả các ruồi F1 giao phối ngẫu nhiên với nhau tạo F2, tỉ lệ ruồi ĐỰC mắt trắng (XᵈY) ở F2 chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 12.5)?',
        en: 'In Drosophila (D red > d white on X), P: ♀ XᴰXᵈ × ♂ XᴰY gives F1. If F1 flies mate randomly to produce F2, what PERCENTAGE (%) of total F2 flies are white-eyed MALES (XᵈY)?',
      },
      accept: ['12.5', '12,5'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'F1 gồm cái (1/2 XᴰXᴰ : 1/2 XᴰXᵈ) → giao tử cái: 3/4 Xᴰ, 1/4 Xᵈ. Đực F1 (1/2 XᴰY : 1/2 XᵈY) → giao tử đực: 1/4 Xᴰ, 1/4 Xᵈ, 1/2 Y. Ở F2, tỉ lệ XᵈY = 1/4 (trứng Xᵈ) × 1/2 (tinh trùng Y) = 1/8 = 12,5%.',
        en: 'F1 females (1/2 XᴰXᴰ : 1/2 XᴰXᵈ) produce 3/4 Xᴰ and 1/4 Xᵈ eggs. F1 males produce 1/2 Y sperm. Thus F2 XᵈY = (1/4) × (1/2) = 1/8 = 12.5%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong một quần thể người, gene A (bình thường) trội hoàn toàn so với gene a (bệnh máu khó đông) nằm trên NST X. Một cặp vợ chồng đều bình thường sinh được 1 con trai bị bệnh máu khó đông. Họ dự định sinh thêm 2 đứa con nữa. Xác suất để CẢ 2 đứa con tiếp theo đều là CON TRAI BÌNH THƯỜNG là bao nhiêu?',
        en: 'A healthy couple has a son with X-linked hemophilia (XᵃY). They plan to have 2 more children. What is the probability that BOTH of the next 2 children are HEALTHY BOYS (XᴬY)?',
      },
      options: {
        vi: ['1/4 (25%)', '1/8 (12,5%)', '1/16 (6,25%)', '9/16 (56,25%)'],
        en: ['1/4 (25%)', '1/8 (12.5%)', '1/16 (6.25%)', '9/16 (56.25%)'],
      },
      answer: 2,
      explain: {
        vi: 'Bố mẹ phải là XᴬXᵃ × XᴬY. Mỗi lần sinh, xác suất được con trai bình thường (XᴬY) là 1/4. Sinh 2 lần liên tiếp đều là XᴬY = (1/4) × (1/4) = 1/16 (6,25%).',
        en: 'Parents are XᴬXᵃ × XᴬY, giving P(healthy son XᴬY) = 1/4 per birth. Two consecutive healthy sons = (1/4)² = 1/16 (6.25%).',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở người, một gene trên vùng TƯƠNG ĐỒNG của X và Y có 3 allele (a₁, a₂, a₃), còn một gene khác trên vùng KHÔNG TƯƠNG ĐỒNG của X có 2 allele (B, b). Tính tổng số kiểu gene tối đa có thể xuất hiện ở NAM GIỚI trong quần thể đối với 2 gene này (biết 2 gene trên X không phân li độc lập với nhau):',
        en: 'On human sex chromosomes: Gene 1 on the homologous X–Y region has 3 alleles (a₁, a₂, a₃); Gene 2 on the X-specific region has 2 alleles (B, b). What is the maximum number of distinct genotypes possible in MALES?',
      },
      options: {
        vi: ['6 kiểu gene', '9 kiểu gene', '12 kiểu gene', '18 kiểu gene'],
        en: ['6 genotypes', '9 genotypes', '12 genotypes', '18 genotypes'],
      },
      answer: 3,
      explain: {
        vi: 'Ở nam giới (XY): NST X mang 1 allele của gene 1 (3 cách) và 1 allele của gene 2 (2 cách) → 3 × 2 = 6 loại NST X. NST Y chỉ mang 1 allele của gene 1 (3 loại Y). Tổng số kiểu gene ở nam giới = 6 × 3 = 18 kiểu gene.',
        en: 'In males (XY): X carries (3 choices for Gene 1) × (2 choices for Gene 2) = 6 X types; Y carries 3 choices for Gene 1. Total male genotypes = 6 × 3 = 18.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở ruồi giấm, cho lai P: ♀ BV/bv XᴰXᵈ × ♂ BV/bv XᴰY thu được F1 có 16,5% ruồi ĐỰC thân xám, cánh dài, mắt đỏ (B_V_ XᴰY). Biết chỉ có ruồi cái xảy ra hoán vị gene. Tần số hoán vị gene f ở ruồi cái bằng bao nhiêu phần trăm?',
        en: 'In Drosophila: ♀ BV/bv XᴰXᵈ × ♂ BV/bv XᴰY yields 16.5% grey-long-red-eyed MALES (B_V_ XᴰY) in F1. Only females cross over. Find the female recombination frequency f (%).',
      },
      accept: ['36'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'XᴰXᵈ × XᴰY cho tỉ lệ con đực mắt đỏ XᴰY = 1/4 = 0,25. Vậy tỉ lệ B_V_ trong F1 = 0,165 / 0,25 = 0,66 (66%). Theo hệ thức: %bv/bv = %B_V_ - 0,5 = 0,66 - 0,50 = 0,16. Ruồi đực cho bv = 0,5 nên giao tử liên kết bv của ruồi cái = 0,16 / 0,5 = 0,32 = (1 - f)/2 → f = 1 - 0,64 = 0,36 = 36%.',
        en: 'P(XᴰY) = 0.25 → P(B_V_) = 0.165 / 0.25 = 0.66 → P(bv/bv) = 0.66 − 0.50 = 0.16. Male bv = 0.5, so female bv = 0.32 = (1 − f)/2 → f = 36%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phả hệ', en: 'Advanced • Pedigree' },
      q: {
        vi: 'Ở người, bệnh X (máu khó đông) do allele lặn h trên NST X; nhóm máu ABO do 3 allele Iᴬ, Iᴮ, Iᴼ trên NST thường quy định. Một người vợ bình thường nhóm máu A (có bố bị bệnh máu khó đông và mẹ nhóm máu O) kết hôn với người chồng bình thường nhóm máu B (có em gái nhóm máu O và mẹ nhóm máu O). Xác suất để họ sinh con ĐẦU LÒNG là CON TRAI nhóm máu AB và KHÔNG bị máu khó đông là:',
        en: 'Hemophilia (Xʰ) is X-linked; ABO blood group is autosomal. A healthy type-A woman (father had hemophilia, mother was type O) marries a healthy type-B man (whose mother is type O). What is the probability their first child is a HEALTHY type-AB BOY?',
      },
      options: {
        vi: ['1/16 (6,25%)', '1/8 (12,5%)', '1/32 (3,125%)', '3/16 (18,75%)'],
        en: ['1/16 (6.25%)', '1/8 (12.5%)', '1/32 (3.125%)', '3/16 (18.75%)'],
      },
      answer: 0,
      explain: {
        vi: 'Vợ nhóm A có mẹ O → IᴬIᴼ; bố máu khó đông → XᴴXʰ. Chồng nhóm B có mẹ O → IᴮIᴼ; chồng bình thường → XᴴY. Xác suất con nhóm AB (IᴬIᴮ) = 1/4. Xác suất con trai bình thường (XᴴY) = 1/4. Chung: 1/4 × 1/4 = 1/16.',
        en: 'Wife is IᴬIᴼ XᴴXʰ; husband is IᴮIᴼ XᴴY. P(type AB) = 1/4; P(healthy boy XᴴY) = 1/4 → (1/4)(1/4) = 1/16.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở một loài thực vật (hệ giới tính XX/XY), tính trạng chiều cao thân (A cao > a thấp) nằm trên NST thường; tính trạng màu hoa (B đỏ > b trắng) nằm trên vùng không tương đồng của NST X. Nếu một quần thể đang cân bằng di truyền có tỉ lệ cây thân thấp (aa) là 9%, và tỉ lệ cây đực hoa trắng (XᵇY) là 20% trong nhóm cây đực, thì tỉ lệ cây CÁI mang kiểu hình thân cao, hoa đỏ (A_ XᴮX_) trong nhóm cây cái bằng bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'In an XX/XY dioecious plant at Hardy-Weinberg equilibrium: autosomal tall (A) > dwarf (a) has 9% dwarf (aa); X-linked red (B) > white (b) has 20% white males (XᵇY) among males. Within FEMALES, what PERCENTAGE (%) are tall and red-flowered (A_ XᴮX_)? (Round to 2 decimals)',
      },
      accept: ['87.36', '87,36'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'aa = 0,09 → a = 0,3, A = 0,7 → A_ = 1 - 0,09 = 0,91. Trong nhóm đực, XᵇY = 0,20 → q(b) = 0,2, p(B) = 0,8 → trong nhóm cái, XᵇXᵇ = 0,2² = 0,04 → XᴮX_ = 1 - 0,04 = 0,96. Vậy trong nhóm cái, A_XᴮX_ = 0,91 × 0,96 = 0,8736 = 87,36%.',
        en: 'aa = 0.09 → P(A_) = 0.91. Male XᵇY = 0.20 → q(b) = 0.2 → Female XᵇXᵇ = 0.04, so P(XᴮX_) = 0.96. Within females: 0.91 × 0.96 = 87.36%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phả hệ', en: 'Advanced • Pedigree' },
      q: {
        vi: 'Bệnh mù màu đỏ-lục (Xᵐ) và bệnh loạn dưỡng cơ Duchenne (Xᵈ) đều là gene lặn liên kết NST X (cách nhau 20 cM). Một người mẹ có kiểu gene Xᴹᵈ/Xᵐᴰ kết hôn với người chồng bị mù màu nhưng không bị loạn dưỡng cơ (XᵐᴰY). Xác suất đứa con gái của họ KHÔNG bị cả 2 bệnh trên là bao nhiêu?',
        en: 'Color blindness (m) and Duchenne muscular dystrophy (d) are X-linked recessive, 20 cM apart. A woman (Xᴹᵈ/Xᵐᴰ) marries a color-blind man without dystrophy (XᵐᴰY). What percentage of their DAUGHTERS are free of BOTH diseases?',
      },
      options: {
        vi: ['10%', '40%', '50%', '90%'],
        en: ['10%', '40%', '50%', '90%'],
      },
      answer: 2,
      explain: {
        vi: 'Con gái luôn nhận Xᵐᴰ từ bố (XᵐᴰY). Để con gái không bị mù màu (cần nhận M từ mẹ) VÀ không bị loạn dưỡng cơ (cần có ít nhất 1 D — đã có D từ bố!), mẹ chỉ cần truyền bất kỳ trứng nào mang M (gồm Xᴹᵈ = 0,4 hoặc Xᴹᴰ = 0,1 → tổng = 0,4 + 0,1 = 0,5 = 50%).',
        en: 'Every daughter gets Xᵐᴰ from her father (already protected against dystrophy). To also have normal vision, she just needs an M-bearing egg from her mother: P(Xᴹᵈ) + P(Xᴹᴰ) = 0.4 + 0.1 = 50%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Ở gà (trống ZZ, mái ZW), xét 2 cặp gene cùng nằm trên vùng không tương đồng của NST Z cách nhau 20 cM (A: lông vằn > a: không vằn; B: chân cao > b: chân thấp). Một học sinh tính kết quả phép lai P: ♂ Zᴬᴮ/Zᵃᵇ × ♀ ZᵃᵇW. Chỉ ra bước SAI:',
        en: 'In chickens (ZZ male, ZW female), Z-linked loci A and B are 20 cM apart. A student analyzes ♂ Zᴬᴮ/Zᵃᵇ × ♀ ZᵃᵇW. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Con trống Zᴬᴮ/Zᵃᵇ tạo 4 loại tinh trùng: 0,4 Zᴬᴮ, 0,4 Zᵃᵇ, 0,1 Zᴬᵇ, 0,1 Zᵃᴮ.',
          'Bước 2: Con mái ZᵃᵇW chỉ có 1 NST Z nên không xảy ra hoán vị với W, tạo 0,5 Zᵃᵇ và 0,5 W.',
          'Bước 3: Tỉ lệ gà mái lông vằn, chân cao (ZᴬᴮW) ở đời con chiếm 0,4 × 0,5 = 20%.',
          'Bước 4: Nếu đổi thành phép lai ♀ ZᴬᴮW × ♂ Zᵃᵇ/Zᵃᵇ thì vẫn xảy ra hoán vị giữa Zᴬᴮ và W với tần số 20%.',
        ],
        en: [
          'Step 1: Male Zᴬᴮ/Zᵃᵇ yields sperm: 0.4 Zᴬᴮ, 0.4 Zᵃᵇ, 0.1 Zᴬᵇ, 0.1 Zᵃᴮ.',
          'Step 2: Female ZᵃᵇW has only one Z (cannot cross over with non-homologous W), giving 0.5 Zᵃᵇ and 0.5 W.',
          'Step 3: Barred tall-legged hens (ZᴬᴮW) occur at 0.4 × 0.5 = 20%.',
          'Step 4: In the reciprocal cross ♀ ZᴬᴮW × ♂ Zᵃᵇ/Zᵃᵇ, crossing over between Zᴬᴮ and W still happens at 20%.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Gene nằm trên vùng không tương đồng của Z thì con mái (ZᴬᴮW) chỉ có 1 bản sao, không có NST Z thứ 2 để tiếp hợp trao đổi chéo nên không bao giờ xảy ra hoán vị gene ở giới ZW.',
        en: 'Step 4 is wrong! Heterogametic females (ZW) have only one Z chromosome, so crossing over between Z-specific loci cannot occur in females.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở ruồi giấm, cho phép lai ♀ Bv/bV XᴰXᵈ × ♂ BV/bv XᴰY thu được 2% ruồi ĐỰC thân đen, cánh cụt, mắt đỏ (bv/bv XᴰY). Biết chỉ có ruồi cái xảy ra hoán vị gene, tần số hoán vị f ở ruồi cái bằng bao nhiêu phần trăm?',
        en: 'In Drosophila: ♀ Bv/bV XᴰXᵈ × ♂ BV/bv XᴰY produces 2% black-vestigial-red-eyed MALES (bv/bv XᴰY) in F1. Only females cross over. What is f (%) in the female?',
      },
      accept: ['32'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'XᴰY chiếm 1/4 = 0,25 tổng số F1 → %bv/bv = 2% / 0,25 = 8% = 0,08. Ruồi đực BV/bv không hoán vị cho bv = 0,5 → giao tử hoán vị bv của ruồi cái Bv/bV = 0,08 / 0,5 = 0,16 = f/2 → f = 2 × 0,16 = 0,32 = 32%.',
        en: 'P(XᴰY) = 0.25 → P(bv/bv) = 2% / 0.25 = 8%. Male bv = 0.5, so female recombinant bv = 0.08 / 0.5 = 0.16 = f/2 → f = 32%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Ở một loài động vật, con cái XX, con đực XY. Tính trạng màu mắt do 2 cặp gene tương tác bổ sung quy định: có cả A và B cho mắt đỏ, thiếu 1 trong 2 hoặc cả 2 cho mắt trắng. Cho lai con cái mắt trắng thuần chủng với con đực mắt trắng thuần chủng thu được F1 có 100% cái mắt đỏ và 100% đực mắt trắng. Kiểu gene của cặp bố mẹ P phù hợp nhất là:',
        en: 'In an XX/XY species, red eyes require both A and B (A_B_); all else is white. Crossing a true-breeding white female × true-breeding white male produces 100% red-eyed females and 100% white-eyed males in F1. Which parental genotypes explain this?',
      },
      options: {
        vi: ['♀ AA XᵇXᵇ × ♂ aa XᴮY', '♀ aa XᴮXᴮ × ♂ AA XᵇY', '♀ AAbb × ♂ aaBB (cả 2 trên NST thường)', '♀ aa XᵇXᵇ × ♂ AA XᴮY'],
        en: ['♀ AA XᵇXᵇ × ♂ aa XᴮY', '♀ aa XᴮXᴮ × ♂ AA XᵇY', '♀ AAbb × ♂ aaBB (both autosomal)', '♀ aa XᵇXᵇ × ♂ AA XᴮY'],
      },
      answer: 0,
      explain: {
        vi: '♀ AA XᵇXᵇ (trắng) × ♂ aa XᴮY (trắng) cho con cái Aa XᴮXᵇ (có cả A và B → 100% đỏ) và con đực Aa XᵇY (thiếu B → 100% trắng).',
        en: '♀ AA XᵇXᵇ (white) × ♂ aa XᴮY (white) yields daughters Aa XᴮXᵇ (100% red) and sons Aa XᵇY (100% white).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Di truyền học người', en: 'Advanced • Human Genetics' },
      q: {
        vi: 'Một cặp vợ chồng đều bình thường sinh con trai đầu lòng mắc hội chứng Klinefelter (XXY) và bình thường về bệnh mù màu; biết bố của người vợ bị mù màu (XᵐY), còn người chồng giảm phân bình thường và cả vợ lẫn chồng đều nhìn màu bình thường. Nếu con trai XXY này có kiểu gene XᴹXᴹY, nhận định nào sau đây ĐÚNG?',
        en: 'A normal-vision couple (wife\'s father is color-blind XᵐY; husband is XᴹY with normal meiosis) has a normal-vision Klinefelter son with genotype XᴹXᴹY. Which origin of the extra X chromosome explains XᴹXᴹY?',
      },
      options: {
        vi: ['Không phân li giảm phân II ở mẹ (tạo trứng XᴹXᴹ) hoặc không phân li giảm phân I ở mẹ', 'Chỉ có thể do không phân li giảm phân II ở mẹ tạo trứng XᴹXᴹ, kết hợp với tinh trùng Y của bố', 'Do không phân li giảm phân I ở bố tạo tinh trùng XᴹY kết hợp trứng Xᵐ của mẹ', 'Do đột biến chuyển đoạn ở NST số 21'],
        en: ['Either Meiosis I or Meiosis II nondisjunction in the mother', 'Meiosis II nondisjunction in the mother (XᴹXᴹ egg) fertilized by a Y sperm', 'Meiosis I nondisjunction in the father (XᴹY sperm) + Xᵐ egg', 'Translocation on chromosome 21'],
      },
      answer: 1,
      explain: {
        vi: 'Mẹ có kiểu gene dị hợp XᴹXᵐ (do nhận Xᵐ từ ông ngoại). Vì bố giảm phân bình thường chỉ tạo tinh trùng Xᴹ và Y, nên để tạo XᴹXᴹY, mẹ phải không phân li ở giảm phân II (tạo trứng mang 2 NST X giống hệt nhau XᴹXᴹ) kết hợp với tinh trùng Y của bố.',
        en: 'Given normal paternal meiosis (providing Y), the XᴹXᴹY genotype requires two Xᴹ chromosomes from the carrier mother (XᴹXᵐ), occurring via maternal Meiosis II nondisjunction.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Ở ruồi giấm, cặp A/a trên NST thường (xám > đen), cặp B/b và D/d cùng nằm trên vùng không tương đồng của NST X cách nhau 20 cM. Cho phép lai P: ♀ Aa Xᴮᴰ/Xᵇᵈ × ♂ Aa XᵇᵈY. Tỉ lệ ruồi đực thân xám mang 2 tính trạng trội B và D (A_ XᴮᴰY) ở F1 chiếm bao nhiêu phần trăm?',
        en: 'In Drosophila: autosomal A (grey) > a (black); X-linked B and D are 20 cM apart. Cross ♀ Aa Xᴮᴰ/Xᵇᵈ × ♂ Aa XᵇᵈY. What PERCENTAGE (%) of F1 flies are grey-bodied, B_D_ MALES (A_ XᴮᴰY)?',
      },
      accept: ['15'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Aa × Aa → 3/4 A_. Mẹ Xᴮᴰ/Xᵇᵈ (f = 20%) tạo giao tử liên kết Xᴮᴰ = (1 - 0,2)/2 = 0,4. Bố tạo tinh trùng Y = 0,5. Tỉ lệ XᴮᴰY = 0,4 × 0,5 = 0,20. Chung A_ XᴮᴰY = 0,75 × 0,20 = 0,15 = 15%.',
        en: 'P(A_) = 3/4; mother gives Xᴮᴰ at (1 − 0.2)/2 = 0.40; father gives Y at 0.50 → (0.75)(0.40)(0.50) = 0.15 = 15%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Tiến hóa', en: 'Advanced • Synthesis' },
      q: {
        vi: 'Tại sao tần số các allele lặn có hại nằm trên NST X (như bệnh máu khó đông) thường bị chọn lọc tự nhiên đào thải nhanh hơn so với allele lặn có hại cùng mức độ nằm trên NST thường?',
        en: 'Why does natural selection tend to purge deleterious recessive alleles on the X chromosome more efficiently than equally harmful recessive alleles on autosomes?',
      },
      options: {
        vi: ['Vì NST X tự nhân đôi chậm hơn NST thường', 'Vì ở giới dị giao tử (XY), allele lặn có hại biểu hiện ngay ra kiểu hình (không có allele trội che lấp) nên chịu tác động trực tiếp của chọn lọc tự nhiên', 'Vì phụ nữ không bao giờ mang allele lặn trên X', 'Vì allele trên NST X luôn đột biến ngược lại thành allele trội'],
        en: ['X replicates slower than autosomes', 'In heterogametic males (XY), recessive alleles are hemizygous and immediately exposed to natural selection without dominant masking', 'Females never carry recessive X alleles', 'X-linked alleles automatically revert to dominant'],
      },
      answer: 1,
      explain: {
        vi: 'Trong khi allele lặn trên NST thường được "che giấu" trong kiểu gene dị hợp Aa ở cả 2 giới, thì allele lặn trên X ở nam giới (XᵃY) luôn biểu hiện ngay ra kiểu hình và bị chọn lọc trực tiếp.',
        en: 'Unlike autosomal recessives masked in heterozygotes of both sexes, X-linked recessives in XY males are directly expressed and exposed to selection.',
      },
    },
  ],

  // =========================================================================
  // L2_5: DI TRUYỀN GENE NGOÀI NHÂN — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l2_5: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Nhà khoa học nào đã phát hiện hiện tượng di truyền ngoài nhân (di truyền tế bào chất) qua thí nghiệm lai thuận nghịch màu lá ở cây hoa phấn (Mirabilis jalapa)?',
        en: 'Who discovered extranuclear (cytoplasmic) inheritance through reciprocal crosses of variegated four o\'clock plants (Mirabilis jalapa)?',
      },
      options: {
        vi: ['Gregor Mendel', 'Carl Correns', 'Thomas Morgan', 'Watson & Crick'],
        en: ['Gregor Mendel', 'Carl Correns', 'Thomas Morgan', 'Watson & Crick'],
      },
      answer: 1,
      explain: {
        vi: 'Carl Correns (năm 1909) công bố thí nghiệm trên cây hoa phấn, chứng minh màu sắc lá di truyền theo dòng mẹ qua tế bào chất.',
        en: 'Carl Correns (1909) demonstrated maternal cytoplasmic inheritance of leaf color in Mirabilis jalapa.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Ở sinh vật nhân thực, DNA ngoài nhân phân bố chủ yếu ở hai bào quan nào sau đây?',
        en: 'In eukaryotic cells, extranuclear DNA is primarily housed inside which two organelles?',
      },
      options: {
        vi: ['Ribosome và lưới nội chất', 'Ty thể (ở hầu hết SV nhân thực) và lục lạp (ở thực vật, tảo)', 'Bộ máy Golgi và lysosome', 'Trung thể và không bào'],
        en: ['Ribosomes and ER', 'Mitochondria (most eukaryotes) and chloroplasts (plants, algae)', 'Golgi apparatus and lysosomes', 'Centrosomes and vacuoles'],
      },
      answer: 1,
      explain: {
        vi: 'Ty thể và lục lạp có hệ DNA vòng kép trần riêng (nguồn gốc nội cộng sinh), thực hiện tái bản, phiên mã và dịch mã độc lập tương đối với nhân.',
        en: 'Mitochondria and chloroplasts possess their own circular DNA genomes capable of autonomous replication and gene expression.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Đặc điểm nổi bật nhất của di truyền ngoài nhân khi thực hiện phép lai thuận và phép lai nghịch là gì?',
        en: 'What is the defining experimental hallmark of extranuclear inheritance in reciprocal crosses?',
      },
      options: {
        vi: ['Kết quả lai thuận và lai nghịch giống hệt nhau theo tỉ lệ 3:1', 'Kết quả lai thuận và lai nghịch khác nhau, kiểu hình đời con luôn biểu hiện giống mẹ (di truyền theo dòng mẹ)', 'Chỉ biểu hiện ở con đực mà không có ở con cái', 'Tuân theo quy luật phân li độc lập 9:3:3:1'],
        en: ['Reciprocal crosses yield identical 3:1 ratios', 'Reciprocal crosses yield different outcomes, with offspring always matching the maternal phenotype', 'Expressed only in males', 'Follows Mendel\'s 9:3:3:1 independent assortment'],
      },
      answer: 1,
      explain: {
        vi: 'Trong lai thuận nghịch, vai trò của bố và mẹ đổi cho nhau; đời con luôn mang kiểu hình của cơ thể làm mẹ.',
        en: 'Swapping maternal and paternal parents reverses the offspring phenotype to match whichever parent served as the mother.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Vì sao ở đa số loài sinh sản hữu tính, tính trạng do gene ngoài nhân quy định lại di truyền theo dòng mẹ?',
        en: 'Why are extranuclear traits inherited strictly along the maternal line in most sexually reproducing eukaryotes?',
      },
      options: {
        vi: ['Vì tế bào trứng có kích thước lớn chứa hầu hết tế bào chất (ty thể, lục lạp) truyền cho hợp tử, còn giao tử đực hầu như chỉ truyền nhân', 'Vì tinh trùng tiêu diệt toàn bộ NST của trứng', 'Vì gene ty thể chỉ phiên mã trong cơ thể nữ giới', 'Vì hợp tử chỉ giữ lại NST trong nhân của mẹ'],
        en: ['The large egg supplies nearly all cytoplasm and organelles to the zygote, while sperm/pollen contribute virtually only a nucleus', 'Sperm destroy all egg chromosomes', 'Mitochondrial genes transcribe only in females', 'The zygote retains only maternal nuclear DNA'],
      },
      answer: 0,
      explain: {
        vi: 'Giao tử cái (trứng) đóng góp gần như toàn bộ tế bào chất chứa ty thể và lục lạp vào hợp tử, trong khi giao tử đực rất nhỏ hầu như không truyền bào quan tế bào chất.',
        en: 'Egg cells contribute virtually all cytoplasmic organelles (mitochondria/plastids) to the zygote.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Cấu trúc của phân tử DNA nằm trong ty thể và lục lạp giống với sinh vật nào nhất?',
        en: 'The structural organization of mitochondrial and chloroplast DNA most closely resembles the genome of:',
      },
      options: {
        vi: ['NST thẳng có protein histone của nhân tế bào người', 'DNA dạng vòng kép, không liên kết với histone của vi khuẩn (sinh vật nhân sơ)', 'RNA mạch đơn của virus cúm', 'Chuỗi polypeptide xoắn alpha'],
        en: ['Linear histone-bound eukaryotic nuclear chromosomes', 'Circular double-stranded DNA lacking histones, like prokaryotes/bacteria', 'Single-stranded influenza RNA', 'Alpha-helical polypeptides'],
      },
      answer: 1,
      explain: {
        vi: 'Theo thuyết nội cộng sinh, ty thể và lục lạp tiến hóa từ vi khuẩn cộng sinh cổ đại nên mang DNA vòng trần và ribosome 70S.',
        en: 'Supporting endosymbiotic theory, mitochondria and chloroplasts retain circular histone-free DNA and 70S ribosomes.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ở cây hoa phấn (Mirabilis jalapa), khi lấy hạt phấn của cây lá trắng thụ phấn cho hoa của cây lá xanh (♀ lá xanh × ♂ lá trắng), đời con F1 có kiểu hình như thế nào?',
        en: 'In four o\'clock plants (Mirabilis jalapa), crossing ♀ green leaf × ♂ white leaf produces what F1 leaf phenotype?',
      },
      options: {
        vi: ['100% lá trắng', '100% lá xanh', '3 lá xanh : 1 lá trắng', '100% lá đốm'],
        en: ['100% white leaves', '100% green leaves', '3 green : 1 white', '100% variegated leaves'],
      },
      answer: 1,
      explain: {
        vi: 'Cây mẹ là lá xanh → tế bào trứng chứa lục lạp bình thường màu xanh → 100% cây con F1 có lá xanh.',
        en: 'Because the maternal plant has green leaves, eggs pass normal green chloroplasts to 100% of F1 offspring.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ở người, một bệnh di truyền hiếm gặp do đột biến trên DNA ty thể. Nếu người mẹ bị bệnh (100% ty thể đột biến) và người bố bình thường, khả năng con cái của họ (cả trai và gái) mắc bệnh là bao nhiêu?',
        en: 'A rare human disorder is caused by a homoplasmic mitochondrial DNA mutation (100% mutant mtDNA). If the mother is affected and the father is healthy, what percentage of their sons and daughters will inherit the disease?',
      },
      options: {
        vi: ['0%', '50% con trai và 0% con gái', '100% cả con trai và con gái', 'Chỉ truyền cho con gái'],
        en: ['0%', '50% of sons and 0% of daughters', '100% of both sons and daughters', 'Daughters only'],
      },
      answer: 2,
      explain: {
        vi: 'Mọi đứa con (cả trai lẫn gái) đều nhận tế bào chất và ty thể từ tế bào trứng của người mẹ nên 100% đều nhận gene bệnh từ mẹ.',
        en: 'Both sons and daughters inherit all their cytoplasm and mitochondria from their mother\'s egg.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Ý nào sau đây phân biệt ĐÚNG giữa di truyền gene trong nhân và di truyền gene ngoài nhân?',
        en: 'Which statement accurately contrasts nuclear vs. extranuclear inheritance?',
      },
      options: {
        vi: ['Gene ngoài nhân phân li chính xác nhờ thoi phân bào còn gene trong nhân phân bố ngẫu nhiên', 'Gene trong nhân có vai trò di truyền ngang nhau từ bố và mẹ (trên NST thường); gene ngoài nhân di truyền theo dòng mẹ và phân chia không đều theo tế bào chất', 'Gene ngoài nhân có số lượng bản sao cố định là 2 bản sao mỗi tế bào', 'Gene ngoài nhân không bao giờ bị đột biến'],
        en: ['Extranuclear genes use the mitotic spindle; nuclear genes assort randomly', 'Autosomal nuclear genes inherit equally from both parents; extranuclear genes follow maternal inheritance and unequal cytoplasmic partitioning', 'Extranuclear genes always exist in exactly 2 copies per cell', 'Extranuclear DNA never mutates'],
      },
      answer: 1,
      explain: {
        vi: 'Mỗi tế bào chứa rất nhiều ty thể/lục lạp và chúng phân chia ngẫu nhiên theo tế bào chất, không chịu sự điều phối của thoi vô sắc như NST nhân.',
        en: 'Nuclear chromosomes segregate precisely via the mitotic spindle, whereas abundant organelle genomes partition randomly with cytoplasm.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Trong nghiên cứu tiến hóa loài người và truy tìm nguồn gốc mẫu hệ, các nhà khoa học thường phân tích loại DNA nào vì nó chỉ truyền nguyên vẹn từ mẹ sang con và không tái tổ hợp qua giảm phân?',
        en: 'Which type of DNA is widely used in human evolutionary studies to trace maternal lineages without meiotic recombination?',
      },
      options: {
        vi: ['DNA trên NST số 1', 'DNA ty thể (mtDNA)', 'DNA trên NST Y', 'mRNA trong tế bào hồng cầu'],
        en: ['Chromosome 1 DNA', 'Mitochondrial DNA (mtDNA)', 'Y-chromosome DNA', 'Red blood cell mRNA'],
      },
      answer: 1,
      explain: {
        vi: 'mtDNA chỉ truyền theo dòng mẹ và không trao đổi chéo tái tổ hợp như DNA nhân, giúp lần ngược lịch sử tiến hóa mẫu hệ chính xác ("Eva ty thể").',
        en: 'mtDNA is maternally inherited and free of meiotic recombination, enabling clear maternal lineage reconstruction.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Khi cành cây hoa phấn có lá đốm (tế bào mang đồng thời cả lục lạp xanh bình thường và lục lạp đột biến trắng) tự thụ phấn, hạt trên cành lá đốm có thể mọc thành những cây con như thế nào?',
        en: 'When flowers on a variegated (green-and-white spotted) branch of Mirabilis jalapa are pollinated, what leaf types can appear in the offspring?',
      },
      options: {
        vi: ['Chỉ 100% lá đốm giống hệt cành mẹ', 'Có thể xuất hiện cả 3 loại: cây lá xanh, cây lá trắng và cây lá đốm (không theo tỉ lệ cố định)', 'Luôn phân li đúng tỉ lệ 3 xanh : 1 trắng', '100% cây lá xanh'],
        en: ['Only 100% variegated leaves', 'Green, white, and variegated plants in unpredictable/non-Mendelian proportions', 'Always exactly 3 green : 1 white', '100% green plants'],
      },
      answer: 1,
      explain: {
        vi: 'Vì các lục lạp xanh và trắng phân bố ngẫu nhiên trong các lần nguyên phân tạo noãn, tế bào trứng có thể nhận chỉ lục lạp xanh, chỉ lục lạp trắng, hoặc cả hai → F1 có cả 3 dạng nhưng tỉ lệ không cố định.',
        en: 'Random sorting of green and white plastids during ovule formation produces eggs with only green, only white, or mixed plastids in non-Mendelian ratios.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Phân biệt chính xác giữa "Di truyền liên kết giới tính trên X" và "Di truyền ngoài nhân theo dòng mẹ": điểm khác biệt nào sau đây ĐÚNG?',
        en: 'How can you reliably distinguish X-linked inheritance from maternal extranuclear inheritance?',
      },
      options: {
        vi: ['Di truyền ngoài nhân biểu hiện theo dòng mẹ cho cả con trai và con gái như nhau; còn gene trên X thường phân li khác nhau giữa 2 giới và di truyền chéo (bố truyền X cho con gái)', 'Di truyền ngoài nhân chỉ truyền cho con gái', 'Gene trên X luôn cho tỉ lệ 100% giống mẹ trong mọi phép lai', 'Cả hai đều có kết quả lai thuận giống hệt lai nghịch'],
        en: ['Extranuclear traits pass strictly from mother to both sons and daughters equally; X-linked traits show sex-biased ratios and father-to-daughter transmission', 'Extranuclear traits pass only to daughters', 'X-linked traits always match the mother 100%', 'Both give identical reciprocal cross outcomes'],
      },
      answer: 0,
      explain: {
        vi: 'Bố bị bệnh liên kết X truyền allele cho con gái nhưng bố bị bệnh ty thể hoàn toàn KHÔNG truyền ty thể cho cả con trai lẫn con gái; mặt khác gene ngoài nhân không bao giờ có tỉ lệ phân li kiểu Mendel giữa 2 giới.',
        en: 'Fathers pass X-linked alleles to daughters, whereas fathers never pass mitochondrial traits to any child; maternal mtDNA affects sons and daughters alike.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong nông nghiệp trồng ngô lai, người ta phát hiện tính trạng "bất thụ đực tế bào chất" (CMS — cây không tạo được hạt phấn hữu thụ) do gene nằm trong ty thể quy định. Tính trạng này được ứng dụng hữu ích nhất vào việc gì?',
        en: 'Cytoplasmic male sterility (CMS) in corn is governed by mitochondrial genes. How is CMS beneficially applied in hybrid seed production?',
      },
      options: {
        vi: ['Giúp cây ngô tự thụ phấn mạnh hơn', 'Làm cây mẹ bất thụ đực giúp tránh tự thụ phấn khi sản xuất hạt lai F1 mà không phải tốn công khử đực (cắt cờ ngô) thủ công', 'Tăng gấp đôi kích thước hạt phấn', 'Giúp cây sống được mà không cần quang hợp'],
        en: ['Forces stronger self-pollination', 'Prevents self-pollination in maternal lines during hybrid F1 seed production without expensive manual detasseling', 'Doubles pollen grain size', 'Eliminates the need for photosynthesis'],
      },
      answer: 1,
      explain: {
        vi: 'Dùng dòng mẹ mang gene bất thụ đực tế bào chất (không tạo phấn) sẽ tự động thụ phấn chéo từ dòng bố mong muốn và truyền nguyên trạng cho đời con nếu không khôi phục, tiết kiệm hàng triệu công khử đực.',
        en: 'CMS maternal lines produce no viable pollen, ensuring pure cross-pollination from desired paternal lines without labor-intensive detasseling.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh kết luận về cơ chế tế bào chất sau khi quan sát một tính trạng ở thực vật. Chỉ ra nhận định SAI:',
        en: 'A student lists four statements about cytoplasmic (extranuclear) inheritance in plants. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Đột biến gene trong lục lạp làm lá có đốm trắng không ảnh hưởng đến mọi tế bào nếu lục lạp bình thường vẫn phân bố vào các tế bào khác.',
          'Bước 2: Nếu thay nhân của tế bào trứng loài A bằng nhân của loài B, các tính trạng do gene lục lạp quy định ở cây tái sinh sẽ mang đặc điểm của loài A.',
          'Bước 3: Kết quả phép lai thuận và phép lai nghịch khác nhau, đời con luôn có kiểu hình giống cây làm mẹ.',
          'Bước 4: Nếu cho các cây F1 tự thụ phấn, F2 sẽ phân li lại đúng tỉ lệ 3 : 1 giống quy luật phân li của Mendel.',
        ],
        en: [
          'Step 1: A chloroplast mutation causing white patches does not affect cells that inherit only normal green chloroplasts.',
          'Step 2: Replacing the nucleus of species A egg cytoplasm with species B nucleus leaves chloroplast traits resembling species A.',
          'Step 3: Reciprocal crosses differ, with progeny always matching the maternal plant.',
          'Step 4: Self-pollinating F1 plants restores a strict Mendelian 3 : 1 phenotypic ratio in F2.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Di truyền ngoài nhân KHÔNG tuân theo các tỉ lệ phân li 3:1 hay 9:3:3:1 của Mendel vì các bào quan phân chia ngẫu nhiên và không đồng đều theo tế bào chất.',
        en: 'Step 4 is wrong! Extranuclear inheritance does not follow Mendel\'s 3:1 ratios because organelles partition randomly with cytoplasm.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Một người phụ nữ mang hỗn hợp cả ty thể bình thường và ty thể đột biến (dị nguyên chất / heteroplasmy) trong tế bào chất sinh ra hai người con: một con bị bệnh nặng và một con hoàn toàn khỏe mạnh. Giải thích hợp lý nhất cho hiện tượng này là:',
        en: 'A mother who carries a mixture of normal and mutant mitochondria (heteroplasmy) has two children: one severely affected and one completely healthy. What best explains this?',
      },
      options: {
        vi: ['Trong quá trình tạo trứng, các ty thể bình thường và đột biến được phân chia ngẫu nhiên không đều vào từng noãn (nút thắt di truyền ty thể)', 'Đứa con khỏe mạnh chỉ nhận ty thể từ người bố', 'Gene ty thể bị hoán vị với NST Y', 'Đứa con bị bệnh đã mất hoàn toàn nhân tế bào'],
        en: ['Random unequal segregation of normal and mutant mitochondria into different eggs during oogenesis (mitochondrial bottleneck)', 'The healthy child inherited mitochondria exclusively from the father', 'Mitochondrial DNA crossed over with the Y chromosome', 'The affected child lacks a nucleus'],
      },
      answer: 0,
      explain: {
        vi: 'Ở người mẹ dị nguyên chất, tỉ lệ ty thể đột biến so với bình thường phân chia ngẫu nhiên vào từng tế bào trứng có thể chênh lệch rất lớn, quyết định mức độ biểu hiện bệnh ở từng con.',
        en: 'Random mitotic/meiotic partitioning of mixed mitochondria produces eggs with widely varying proportions of mutant mtDNA.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Kháng sinh Streptomycin gắn vào ribosome 70S của vi khuẩn làm ngừng tổng hợp protein. Nếu xử lý tế bào thực vật ở nồng độ thích hợp, cấu trúc nào của tế bào thực vật bị ức chế tổng hợp protein tương tự vi khuẩn?',
        en: 'Streptomycin binds bacterial 70S ribosomes and halts translation. When applied to plant cells, which plant structures suffer similar translation inhibition?',
      },
      options: {
        vi: ['Ribosome 80S tự do trong bào tương', 'Ribosome 70S bên trong ty thể và lục lạp', 'Màng nhân và nhân con', 'Thành tế bào cellulose'],
        en: ['Cytosolic 80S ribosomes', '70S ribosomes inside mitochondria and chloroplasts', 'Nuclear envelope and nucleolus', 'Cellulose cell wall'],
      },
      answer: 1,
      explain: {
        vi: 'Do nguồn gốc nội cộng sinh từ vi khuẩn, ty thể và lục lạp sở hữu ribosome 70S nên nhạy cảm với các kháng sinh ức chế 70S như streptomycin hay chloramphenicol.',
        en: 'Due to their bacterial endosymbiotic origin, mitochondria and chloroplasts contain 70S ribosomes sensitive to 70S-targeting antibiotics.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Ở cây ngô, tính trạng kháng thuốc diệt cỏ atrazine do gene nằm trên DNA lục lạp quy định; còn tính trạng thân cao (A) trội hoàn toàn so với thân thấp (a) nằm trên NST thường. Thực hiện phép lai: ♀ cây thân thấp kháng thuốc (aa, [Kháng]) × ♂ cây thân cao mẫn cảm thuốc (AA, [Mẫn cảm]). Ở F1, tỉ lệ cây thân cao, kháng thuốc chiếm bao nhiêu phần trăm?',
        en: 'In corn, atrazine resistance is chloroplast-encoded, while autosomal tall (A) > dwarf (a). Cross ♀ dwarf resistant (aa, [Res]) × ♂ tall sensitive (AA, [Sens]). What PERCENTAGE (%) of F1 plants are tall and atrazine-resistant?',
      },
      accept: ['100'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Nhân: aa × AA → 100% Aa (thân cao). Tế bào chất (lục lạp): di truyền theo dòng mẹ [Kháng] → 100% kháng thuốc. Chung: 100% thân cao, kháng thuốc!',
        en: 'Nuclear: aa × AA → 100% Aa (tall). Chloroplast: maternal [Res] → 100% resistant. Combined: 100% tall and resistant.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Từ phép lai của câu trên (♀ thân thấp kháng thuốc × ♂ thân cao mẫn cảm → F1 100% thân cao, kháng thuốc), nếu thực hiện phép LAI NGHỊCH (♀ thân cao mẫn cảm AA [Mẫn cảm] × ♂ thân thấp kháng thuốc aa [Kháng]), kết quả F1 thu được sẽ là:',
        en: 'Using the reciprocal cross of the previous problem (♀ AA [Sens] × ♂ aa [Res]), what is the F1 outcome?',
      },
      options: {
        vi: ['100% thân cao, kháng thuốc', '100% thân cao, mẫn cảm thuốc', '100% thân thấp, kháng thuốc', '50% thân cao kháng thuốc : 50% thân thấp mẫn cảm'],
        en: ['100% tall, resistant', '100% tall, sensitive', '100% dwarf, resistant', '50% tall resistant : 50% dwarf sensitive'],
      },
      answer: 1,
      explain: {
        vi: 'Nhân vẫn 100% Aa (thân cao). Còn lục lạp nhận từ mẹ [Mẫn cảm] → 100% F1 thân cao, mẫn cảm thuốc.',
        en: 'Nuclear Aa still yields 100% tall, while maternal chloroplasts give 100% sensitive.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong kỹ thuật "sinh con 3 cha mẹ" (thay thế ty thể / MRT) nhằm phòng tránh bệnh ty thể cho bé, tế bào hợp tử sau thụ tinh mang DNA của những nguồn nào?',
        en: 'In Mitochondrial Replacement Therapy ("three-parent baby"), the resulting embryo carries DNA from which sources?',
      },
      options: {
        vi: ['Nhân từ bố và mẹ ruột + DNA ty thể khỏe mạnh từ tế bào chất trứng của người phụ nữ hiến tặng', '100% nhân và ty thể của người hiến tặng', 'Nhân từ 2 người bố + ty thể từ người mẹ', 'Chỉ có DNA ty thể, không có DNA trong nhân'],
        en: ['Nuclear DNA from biological mother and father + healthy mitochondrial DNA from a donor egg', '100% nuclear and mtDNA from the donor', 'Nuclear DNA from two fathers + maternal mtDNA', 'Only mtDNA without nuclear DNA'],
      },
      answer: 0,
      explain: {
        vi: 'Nhân (chiếm > 99,9% thông tin di truyền) vẫn hoàn toàn là của bố và mẹ; chỉ có bộ ty thể (< 0,1% DNA) trong tế bào chất là lấy từ trứng hiến tặng khỏe mạnh.',
        en: 'Over 99.9% of DNA (nuclear) comes from the mother and father; only healthy mtDNA (<0.1%) comes from the donor cytoplasm.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Nhận định nào sau đây ĐÚNG về hệ gene ty thể ở người (mtDNA)?',
        en: 'Which statement is TRUE regarding human mitochondrial DNA (mtDNA)?',
      },
      options: {
        vi: ['Mã hóa toàn bộ tất cả hàng nghìn loại protein cấu tạo nên ty thể', 'Chứa một số gene mã hóa tRNA, rRNA ty thể và 13 tiểu đơn vị protein hô hấp tế bào, phần lớn protein ty thể còn lại do DNA trong nhân mã hóa', 'Có cấu trúc thẳng giống hệt 46 NST trong nhân', 'Chỉ nhân đôi duy nhất vào kỳ đầu giảm phân'],
        en: ['Encodes every single one of the thousands of mitochondrial proteins', 'Encodes mitochondrial rRNAs, tRNAs, and 13 respiratory chain subunits, while most mitochondrial proteins are encoded by nuclear DNA', 'Is linear just like the 46 nuclear chromosomes', 'Replicates only during meiotic prophase I'],
      },
      answer: 1,
      explain: {
        vi: 'DNA ty thể người (~16,5 kb, 37 gene) chỉ mã hóa phần nhỏ (13 chuỗi polypeptide chuỗi chuyền electron và rRNA, tRNA ty thể); hơn 1000 protein ty thể khác do gene nhân tổng hợp rồi vận chuyển vào.',
        en: 'Human mtDNA encodes 37 genes (13 OXPHOS subunits plus mito rRNAs/tRNAs); >1,000 other mitochondrial proteins are nuclear-encoded and imported.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Vì sao tốc độ tích lũy đột biến ở DNA ty thể (mtDNA) thường cao hơn nhiều so với DNA trong nhân tế bào động vật?',
        en: 'Why does mitochondrial DNA (mtDNA) generally accumulate mutations at a much higher rate than nuclear DNA?',
      },
      options: {
        vi: ['Vì mtDNA không có protein histone bảo vệ, nằm sát nguồn gốc sinh ra gốc tự do oxy hóa (ROS) của chuỗi hô hấp và hệ thống sửa sai DNA kém hơn trong nhân', 'Vì mtDNA chứa toàn uracil thay cho thymine', 'Vì ty thể phân chia bằng thoi phân bào quá nhanh', 'Vì tế bào không có enzyme DNA polymerase trong ty thể'],
        en: ['mtDNA lacks protective histones, sits right beside reactive oxygen species (ROS) from the electron transport chain, and has limited DNA repair', 'mtDNA contains uracil instead of thymine', 'Mitochondria divide too rapidly via the mitotic spindle', 'Mitochondria lack DNA polymerase'],
      },
      answer: 0,
      explain: {
        vi: 'mtDNA trần (không có histone), thường xuyên tiếp xúc với ROS sinh ra tại màng trong ty thể và thiếu nhiều cơ chế sửa sai phức tạp như trong nhân.',
        en: 'Naked mtDNA sits near respiratory-chain ROS and has fewer DNA repair pathways than the nucleus.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một bệnh lý cơ tim nặng chỉ biểu hiện ở các mô tiêu thụ nhiều ATP như cơ tim, não và cơ xương khi tế bào chứa tỉ lệ ty thể đột biến vượt quá "ngưỡng sinh hóa" (ví dụ > 70% mtDNA đột biến). Một người mẹ có 40% mtDNA đột biến (hoàn toàn khỏe mạnh) lại sinh con bị bệnh nặng. Điều này xảy ra do:',
        en: 'A mitochondrial cardiomyopathy appears only when mutant mtDNA exceeds a 70% biochemical threshold. A healthy mother with 40% mutant mtDNA has a severely affected child. Why?',
      },
      options: {
        vi: ['Hiện tượng "nút thắt cổ chai" khi tạo noãn đã ngẫu nhiên dồn > 70% ty thể đột biến vào tế bào trứng thụ tinh ra đứa trẻ đó', 'Người bố truyền thêm 50% ty thể đột biến vào trứng', 'Do đột biến chuyển đoạn trên NST số 1', 'Do ty thể đột biến tự nhân bản lây lan qua máu người mẹ sang nhau thai'],
        en: ['The oogenesis mitochondrial bottleneck randomly concentrated >70% mutant mtDNA into the specific egg forming that child', 'The father contributed another 50% mutant mtDNA', 'Translocation on chromosome 1', 'Mutant mitochondria migrated across the placenta'],
      },
      answer: 0,
      explain: {
        vi: 'Hiệu ứng thắt cổ chai (bottleneck) làm số lượng mtDNA giảm mạnh trong quá trình hình thành tế bào trứng sơ khai rồi nhân lên lại, khiến tỉ lệ đột biến ở từng trứng dao động rất rộng so với mẹ.',
        en: 'During early oogenesis, a copy-number bottleneck followed by amplification causes random drift so an egg can inherit >70% mutant mtDNA from a 40% mother.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong thực nghiệm chuyển nhân tế bào sinh dưỡng (nhân bản vô tính cừu Dolly), người ta lấy nhân tế bào tuyến vú của cừu cái A (mặt trắng) cấy vào tế bào trứng đã bỏ nhân của cừu cái B (mặt đen), rồi chuyển phôi vào tử cung cừu cái mang thai hộ C (mặt đen). Cừu con Dolly sinh ra có đặc điểm di truyền như thế nào?',
        en: 'In Dolly\'s cloning: a mammary nucleus from Sheep A (white-faced) was placed into an enucleated egg from Sheep B (black-faced) and gestated in surrogate Sheep C. Whose nuclear traits and mtDNA did Dolly inherit?',
      },
      options: {
        vi: ['Tính trạng do gene nhân (mặt trắng...) giống cừu A; DNA ty thể giống cừu B; không nhận di truyền từ cừu C', 'Cả nhân và ty thể đều giống cừu A', 'Nhân giống cừu C, ty thể giống cừu B', 'Nhân giống cừu B, ty thể giống cừu A'],
        en: ['Nuclear traits (white face) match Sheep A; mtDNA matches Sheep B; no genetic contribution from surrogate C', 'Both nuclear and mtDNA match Sheep A', 'Nuclear matches C, mtDNA matches B', 'Nuclear matches B, mtDNA matches A'],
      },
      answer: 0,
      explain: {
        vi: 'Cừu A cung cấp toàn bộ DNA nhân; cừu B cung cấp tế bào chất trứng (chứa ty thể); cừu C chỉ cung cấp môi trường nuôi dưỡng phôi trong tử cung.',
        en: 'Dolly received her nuclear genome from Sheep A and her egg cytoplasm (mitochondria) from Sheep B; surrogate C contributed no DNA.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Phân biệt hai khái niệm dễ nhầm lẫn: "Hiệu ứng dòng mẹ" (maternal effect — do gene TRONG NHÂN của mẹ tạo mRNA/protein dự trữ sẵn trong trứng) và "Di truyền ngoài nhân" (gene ty thể/lục lạp). Bước nào mô tả SAI?',
        en: 'Distinguishing "Maternal Effect" (nuclear genes of the mother depositing mRNA/protein in the egg) from "Extranuclear Inheritance" (organelle DNA). Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Trong di truyền ngoài nhân (như màu lá hoa phấn), tính trạng do DNA của lục lạp/ty thể trong tế bào chất quy định.',
          'Bước 2: Trong hiệu ứng dòng mẹ (như chiều xoắn vỏ ốc Lymnaea), kiểu hình của con F1 phụ thuộc vào kiểu gene TRONG NHÂN của mẹ chứ không phải kiểu gene của chính con F1.',
          'Bước 3: Nếu cho F1 tự thụ phấn trong hiệu ứng dòng mẹ, tỉ lệ phân li kiểu hình ở F3 vẫn sẽ phản ánh tỉ lệ kiểu gene Mendel của F2.',
          'Bước 4: Cả hai hiện tượng trên đều có đặc điểm chung là con F1 không bao giờ chịu ảnh hưởng kiểu gene nhân của bố ở đời F2 hay F3.',
        ],
        en: [
          'Step 1: In extranuclear inheritance (e.g., Mirabilis leaf color), traits are encoded by organelle DNA (chloroplasts/mitochondria).',
          'Step 2: In maternal effect (e.g., snail shell coiling), the offspring\'s phenotype is determined by the mother\'s NUCLEAR genotype, not its own.',
          'Step 3: In maternal effect, F3 phenotypes reveal the Mendelian F2 genotypic ratios.',
          'Step 4: In BOTH phenomena, the father\'s nuclear alleles can never influence phenotypes in F2 or F3.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Trong "hiệu ứng dòng mẹ", allele nhân của bố truyền cho con gái F1 (dị hợp) và đến đời F2 sẽ quyết định kiểu hình của F2/F3 (ví dụ: ở F3 xuất hiện tỉ lệ 3:1)! Còn di truyền ngoài nhân mới thực sự tách biệt khỏi allele nhân của bố ở mọi thế hệ.',
        en: 'Step 4 is wrong! In nuclear maternal effect, paternal nuclear alleles inherited by F1 daughters control the phenotypes of F2/F3 offspring (yielding a delayed 3:1 ratio in F3), whereas paternal alleles never enter extranuclear mtDNA/cpDNA.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Ở một loài thực vật lưỡng bội: A (quả tròn) > a (quả dài) trên NST thường; B (lá xanh) > b (lá vàng) trên NST thường khác; còn khả năng kháng sâu K (kháng) và mẫn cảm M do DNA lục lạp quy định. Thực hiện phép lai P: ♀ AaBb [K] × ♂ Aabb [M]. Tỉ lệ cây F1 mang kiểu hình quả tròn, lá xanh và kháng sâu chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 37.5)?',
        en: 'Autosomal A (round) > a (long), independent B (green leaf) > b (yellow); pest resistance [K] vs sensitivity [M] is chloroplast-encoded. Cross ♀ AaBb [K] × ♂ Aabb [M]. What PERCENTAGE (%) of F1 plants have round fruit, green leaves, and pest resistance?',
      },
      accept: ['37.5', '37,5'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Aa × Aa → 3/4 A_ (tròn); Bb × bb → 1/2 B_ (lá xanh); lục lạp di truyền theo mẹ [K] → 100% kháng sâu. Chung = 3/4 × 1/2 × 1 = 3/8 = 37,5%.',
        en: 'P(A_) = 3/4; P(B_) = 1/2; maternal chloroplast gives 100% [K] → (3/4)(1/2)(1) = 3/8 = 37.5%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở cây hoa loa kèn, màu hoa do 1 gene nhân quy định (D đỏ > d trắng); còn tính trạng bất thụ đực tế bào chất (CMS) do ty thể quy định. Tuy nhiên, trong nhân lại có một "gene khôi phục hữu thụ" R trội hoàn toàn so với r (R_ khôi phục khả năng tạo hạt phấn bình thường ngay cả khi mang ty thể CMS). Nếu cho cây mẹ ♀ dd rr [CMS] (bất thụ đực) lai với cây bố ♂ DD RR [Bình thường], đời con F1 có đặc điểm gì?',
        en: 'Flower color is nuclear (D red > d white). Cytoplasmic male sterility (CMS) is mitochondrial, EXCEPT a nuclear restorer allele R (R > r) restores pollen fertility even in CMS cytoplasm. Cross ♀ dd rr [CMS] × ♂ DD RR [Normal]. What is the F1 phenotype?',
      },
      options: {
        vi: ['100% hoa đỏ, hữu thụ đực (tạo phấn bình thường nhờ có R)', '100% hoa đỏ, bất thụ đực (vì mang tế bào chất CMS)', '100% hoa trắng, hữu thụ đực', '50% hữu thụ : 50% bất thụ'],
        en: ['100% red flowers, male-fertile (restored by nuclear R)', '100% red flowers, male-sterile (due to CMS cytoplasm)', '100% white flowers, male-fertile', '50% fertile : 50% sterile'],
      },
      answer: 0,
      explain: {
        vi: 'F1 mang kiểu gene nhân Dd Rr trong tế bào chất [CMS]. Vì có allele trội khôi phục R nên F1 biểu hiện hoa đỏ (Dd) và HỮU THỤ đực trở lại! Đây là cơ chế hệ 3 dòng lai ngô/lúa thực tế.',
        en: 'F1 has genotype Dd Rr in [CMS] cytoplasm. Nuclear restorer R overrides CMS, giving 100% red, male-fertile F1 plants.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Các nhà khoa học theo dõi một dòng nấm men (Saccharomyces cerevisiae) bị đột biến nhỏ khuẩn lạc ("petite") mất một đoạn lớn trên DNA ty thể nên không hô hấp hiếu khí được. Khi cho tế bào nấm men bình thường (ρ⁺) dung hợp tế bào chất với tế bào đột biến "petite" trung tính mất hẳn mtDNA (ρ⁰), thể lưỡng bội tạo thành rồi giảm phân tạo 4 bào tử đều bình thường (ρ⁺). Giải thích nào ĐÚNG?',
        en: 'In yeast, neutral "petite" mutants (ρ⁰) lack mtDNA completely and cannot respire aerobically. When a normal yeast (ρ⁺) fuses with a neutral petite (ρ⁰), all resulting diploid cells and all 4 meiotic spores are normal (ρ⁺). Why?',
      },
      options: {
        vi: ['Các ty thể khỏe mạnh (ρ⁺) từ bố/mẹ bình thường tự nhân bản và bổ sung vào toàn bộ tế bào chất hợp tử, truyền cho cả 4 bào tử khi giảm phân', 'Gene nhân đã tự biến đổi thành mtDNA mới', 'Các bào tử petite đã chết hết', 'Vi khuẩn ngoài môi trường xâm nhập làm ty thể'],
        en: ['Healthy mtDNA from the ρ⁺ parent replicates and populates the shared cytoplasm, distributing functional mitochondria to all 4 meiotic spores', 'Nuclear DNA transforms into new mtDNA', 'Petite spores died off', 'Environmental bacteria colonized the spores'],
      },
      answer: 0,
      explain: {
        vi: 'Ở nấm men, cả 2 giao tử có kích thước tương đương nên đều góp tế bào chất; mtDNA khỏe mạnh của chủng ρ⁺ tự sao chép nhanh chóng chiếm lĩnh toàn bộ tế bào con và 4 bào tử sau giảm phân (tỉ lệ 4:0 thay vì 2:2 của gene nhân).',
        en: 'Equal cytoplasmic fusion shares ρ⁺ mitochondria, which populate all 4 meiotic spores (4:0 ratio rather than Mendelian 2:2).',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Bệnh thần kinh thị giác di truyền Leber (LHON) gây suy giảm thị lực ở người trưởng thành do đột biến điểm trên gen ND4 của mtDNA. Một phả hệ có bà ngoại bị bệnh LHON; mẹ bình thường (mang mtDNA đột biến dưới ngưỡng), bố bình thường; cô con gái có nguy cơ truyền bệnh cho con của mình không, và người con trai bị bệnh có truyền bệnh cho cháu ngoại không?',
        en: 'LHON is caused by a mitochondrial ND4 mutation. In a pedigree, the maternal grandmother has LHON, the mother is an asymptomatic carrier, and the father is healthy. Can the daughter pass LHON to her children, and can an affected son pass it to his children?',
      },
      options: {
        vi: ['Con gái CÓ THỂ truyền cho con mình; con trai KHÔNG truyền cho con của mình', 'Con trai truyền cho con mình, con gái thì không', 'Cả con trai và con gái đều không thể truyền', 'Cả con trai và con gái đều truyền ngang nhau'],
        en: ['The daughter CAN pass it to her children; the son CANNOT pass it to his children', 'The son passes it, the daughter does not', 'Neither can pass it on', 'Both pass it equally'],
      },
      answer: 0,
      explain: {
        vi: 'Di truyền ty thể chỉ đi qua tế bào trứng của người nữ. Người con gái có thể truyền mtDNA đột biến cho con mình, còn người con trai (dù bị bệnh) đóng vai trò "ngõ cụt" không truyền mtDNA sang thế hệ sau.',
        en: 'mtDNA passes strictly via oocytes: the daughter can transmit the mutation to her children, whereas an affected son is a dead end for mtDNA transmission.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Xét 1 loài cây có gene quy định tính trạng lá có đốm trắng nằm trên DNA lục lạp. Người ta lai cây ♀ lá xanh (thuần) × ♂ lá đốm, thu được F1 100% lá xanh. Tiếp tục cho F1 giao phấn với cây ♂ lá trắng, kết quả F2 là:',
        en: 'Leaf variegation is chloroplast-encoded. Crossing ♀ pure green × ♂ variegated yields 100% green F1. Next, crossing F1 females × ♂ white-leaf pollen gives what F2 result?',
      },
      options: {
        vi: ['100% lá xanh', '100% lá trắng', '50% lá xanh : 50% lá trắng', '3 lá xanh : 1 lá đốm'],
        en: ['100% green leaves', '100% white leaves', '50% green : 50% white', '3 green : 1 variegated'],
      },
      answer: 0,
      explain: {
        vi: 'F1 nhận toàn bộ lục lạp xanh từ mẹ nên 100% tế bào F1 chỉ chứa lục lạp xanh. Khi lấy F1 làm mẹ lai với bất kỳ cây bố nào (kể cả lá trắng), F2 vẫn nhận lục lạp xanh từ mẹ F1 → 100% lá xanh.',
        en: 'F1 inherited pure green chloroplasts maternally. When used as maternal parents in F1 × ♂ white, F2 still receives only green chloroplasts → 100% green.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Phân tử DNA vòng của ty thể người dài khoảng 16.569 cặp nucleotide (bp). Biết tổng số nucleotide loại A trên 2 mạch của một đoạn gen trong mtDNA là 30% tổng số nucleotide của đoạn dài 2000 bp. Số liên kết hydrogengen trong đoạn DNA 2000 bp đó là bao nhiêu?',
        en: 'Human mtDNA is circular. A 2,000 bp (4,000-nucleotide) segment of this double-stranded DNA contains 30% Adenine (A). How many total hydrogen bonds hold this 2,000 bp segment together?',
      },
      accept: ['4800'],
      unitHint: { vi: 'liên kết H', en: 'H-bonds' },
      explain: {
        vi: 'Đoạn dài 2000 bp có N = 4000 nucleotide. %A = 30% → %G = 50% - 30% = 20%. Số A = 4000 × 30% = 1200; Số G = 4000 × 20% = 800. Số liên kết H = 2A + 3G = 2(1200) + 3(800) = 2400 + 2400 = 4800 liên kết.',
        en: 'N = 4,000 nt. A = 30% = 1,200; G = 20% = 800. H-bonds = 2A + 3G = 2,400 + 2,400 = 4,800.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Tại sao những loài thực vật có hoa lưỡng tính tự thụ phấn nghiêm ngặt nhưng hạt phấn vẫn mang một lượng nhỏ lục lạp/ty thể? Ở số ít loài thực vật hạt trần (như thông), lục lạp lại di truyền theo dòng BỐ vì lý do nào?',
        en: 'Unlike most angiosperms where plastids are maternally inherited, in some gymnosperms (like pine trees) chloroplasts are paternally inherited. Why?',
      },
      options: {
        vi: ['Trong quá trình thụ tinh của loài đó, lục lạp trong trứng bị thoái hóa hoặc loại bỏ, còn ống phấn lại đưa lục lạp vào hợp tử', 'Vì cây thông không có tế bào trứng', 'Vì cây thông có NST giới tính XY ở lục lạp', 'Vì hạt phấn cây thông lớn gấp 100 lần noãn'],
        en: ['During fertilization in pines, maternal egg plastids degenerate while paternal plastids from the pollen tube enter the zygote', 'Pine trees have no egg cells', 'Pines have XY chromosomes inside chloroplasts', 'Pine pollen is 100 times larger than the egg'],
      },
      answer: 0,
      explain: {
        vi: 'Cơ chế loại bỏ bào quan của bố hay mẹ quyết định hướng di truyền ngoài nhân: ở đa số thực vật hạt kín (hoa phấn, ngô, lúa), bào quan đến từ mẹ; còn ở một số loài thông (hạt trần), bào quan lục lạp từ ống phấn được giữ lại trong tiền phôi.',
        en: 'In pine conifers, maternal plastids are excluded/degraded around the egg nucleus while paternal plastids from the pollen tube populate the proembryo.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Một bệnh di truyền ở người biểu hiện các triệu chứng suy giảm hô hấp tế bào và tổng hợp ATP. Nghiên cứu phát hiện phức hợp Enzyme chuỗi chuyền electron ở màng trong ty thể gồm 45 tiểu đơn vị, trong đó 7 tiểu đơn vị do mtDNA mã hóa và 38 tiểu đơn vị do DNA nhân mã hóa. Phát biểu nào sau đây ĐÚNG về di truyền bệnh này?',
        en: 'Complex I of the mitochondrial electron transport chain has 45 subunits: 7 encoded by mtDNA and 38 by nuclear DNA. Which statement about disorders of Complex I is TRUE?',
      },
      options: {
        vi: ['Mọi bệnh nhân thiếu hụt phức hợp này đều chỉ di truyền theo dòng mẹ', 'Bệnh có thể di truyền theo dòng mẹ (nếu đột biến trên 7 tiểu đơn vị của mtDNA) HOẶC di truyền theo quy luật Mendel trên NST thường/NST X (nếu đột biến trên 38 tiểu đơn vị của DNA nhân)', 'Bệnh chỉ xuất hiện ở nam giới', 'Bệnh luôn tuân theo tỉ lệ 9:3:3:1'],
        en: ['All Complex I diseases are strictly maternally inherited', 'Complex I disorders can follow EITHER maternal inheritance (if in the 7 mtDNA subunits) OR Mendelian autosomal/X-linked inheritance (if in the 38 nuclear subunits)', 'Only males are affected', 'All cases follow 9:3:3:1'],
      },
      answer: 1,
      explain: {
        vi: 'Do các phức hợp ty thể được lắp ghép từ sản phẩm của cả hai hệ gene (nhân và ty thể), đột biến ở tiểu đơn vị nào sẽ tuân theo quy luật di truyền của hệ gene chứa tiểu đơn vị đó!',
        en: 'Because mitochondrial respiratory complexes combine nuclear- and mtDNA-encoded subunits, mutations follow either Mendelian or maternal inheritance depending on which genome carries the defect.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Một nhà nghiên cứu theo dõi hệ sinh hóa và di truyền của một dòng cây lai giữa 2 loài thực vật gần gũi (Loài X làm mẹ × Loài Y làm bố) và ngược lại. Hãy chỉ ra nhận định SAI:',
        en: 'A researcher performs reciprocal crosses between closely related plant species X and Y and examines chloroplast/nuclear interactions. Which statement is FLAWED?',
      },
      steps: {
        vi: [
          'Bước 1: Cây lai F1(♀X × ♂Y) và F1(♀Y × ♂X) mang bộ NST nhân giống nhau (1 bộ X + 1 bộ Y), nhưng khác nhau về hệ DNA lục lạp và ty thể.',
          'Bước 2: Nếu F1(♀X × ♂Y) xanh tốt bình thường còn F1(♀Y × ♂X) lại bị vàng lá, nguyên nhân có thể là sự không tương thích giữa nhân X và lục lạp Y (tương tác nhân – tế bào chất).',
          'Bước 3: Các tính trạng do DNA lục lạp quy định truyền ổn định theo dòng mẹ ngay cả khi hồi giao nhiều thế hệ bằng hạt phấn loài bố.',
          'Bước 4: Sau 5 thế hệ dùng hạt phấn của loài Y hồi giao liên tục vào dòng mẹ loài X (♀X × ♂Y → ...), cả bộ NST nhân lẫn DNA lục lạp đều bị thay thế hoàn toàn 100% thành của loài Y.',
        ],
        en: [
          'Step 1: Reciprocal hybrids (♀X × ♂Y) and (♀Y × ♂X) carry identical nuclear genomes (X+Y) but differ in chloroplast and mitochondrial DNA.',
          'Step 2: If only (♀Y × ♂X) suffers chlorosis, nuclear-cytoplasmic incompatibility between X nuclear genes and Y plastids is likely.',
          'Step 3: Chloroplast traits remain maternally conserved even after repeated backcrossing with paternal pollen.',
          'Step 4: After 5 generations of backcrossing maternal X lines with paternal Y pollen, BOTH nuclear DNA and chloroplast DNA are replaced 100% by species Y.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Qua nhiều thế hệ hồi giao dùng hạt phấn loài Y, bộ gene trong nhân dần tiến gần tới 100% của loài Y, NHƯNG DNA lục lạp và ty thể trong tế bào chất VẪN GIỮ NGUYÊN của dòng mẹ X ban đầu!',
        en: 'Step 4 is wrong! Repeated paternal backcrossing replaces the nuclear genome with Y, but cytoplasmic cpDNA/mtDNA remains strictly from the original maternal line X.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Trong một tế bào động vật, giả sử có 500 ty thể, mỗi ty thể chứa trung bình 4 bản sao phân tử DNA vòng (mtDNA) dài 16.500 cặp nucleotide (bp). Tổng số lượng nucleotide của toàn bộ mtDNA trong 1 tế bào này bằng bao nhiêu triệu nucleotide (nhập số thập phân, ví dụ 66)?',
        en: 'Suppose an animal cell has 500 mitochondria, each averaging 4 copies of a 16,500 bp circular mtDNA molecule. What is the TOTAL number of nucleotides across all mtDNA in this cell, in MILLIONS (e.g., enter 66)?',
      },
      accept: ['66'],
      tolerance: 0.1,
      unitHint: { vi: 'triệu nu', en: 'million nt' },
      explain: {
        vi: 'Mỗi phân tử mtDNA mạch kép dài 16.500 bp = 33.000 nucleotide. Tổng số phân tử mtDNA = 500 × 4 = 2000 phân tử. Tổng số nu = 2000 × 33.000 = 66.000.000 nu = 66 triệu nucleotide.',
        en: 'Each dsDNA copy = 16,500 × 2 = 33,000 nt. Total copies = 500 × 4 = 2,000 → 2,000 × 33,000 = 66,000,000 nt = 66 million.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Chọn giống', en: 'Advanced • Breeding' },
      q: {
        vi: 'Trong sản xuất giống lúa lai 3 dòng sử dụng bất thụ đực tế bào chất (CMS): Dòng A bất thụ đực có kiểu gene rr [CMS]; Dòng B duy trì bất thụ có kiểu gene rr [Bình thường]; Dòng R phục hồi hữu thụ có kiểu gene RR [Bình thường]. Để NHÂN GIỐNG duy trì chính Dòng A bất thụ đực (thu được 100% con giống hệt Dòng A), nhà chọn giống phải thực hiện phép lai nào?',
        en: 'Three-line hybrid rice uses CMS: Line A is sterile (rr [CMS]); Line B is maintainer (rr [Normal]); Line R is restorer (RR [Normal]). To propagate and maintain pure sterile Line A (100% rr [CMS] offspring), which cross must breeders perform?',
      },
      options: {
        vi: ['♀ Dòng A (rr [CMS]) × ♂ Dòng R (RR [Bình thường])', '♀ Dòng A (rr [CMS]) × ♂ Dòng B (rr [Bình thường])', '♀ Dòng B (rr [Bình thường]) × ♂ Dòng R (RR [Bình thường])', 'Cho Dòng A tự thụ phấn'],
        en: ['♀ Line A (rr [CMS]) × ♂ Line R (RR [Normal])', '♀ Line A (rr [CMS]) × ♂ Line B (rr [Normal])', '♀ Line B (rr [Normal]) × ♂ Line R (RR [Normal])', 'Self-pollinate Line A'],
      },
      answer: 1,
      explain: {
        vi: 'Dòng A tự bất thụ nên không tự thụ phấn được. Lai ♀ A (rr [CMS]) × ♂ B (rr [Bình thường]): con nhận nhân rr từ cả bố mẹ và tế bào chất [CMS] từ mẹ A → thu được 100% hạt giống vẫn là Dòng A (rr [CMS])! (Còn lai A × R tạo hạt lai F1 thương phẩm Rr [CMS] hữu thụ cho nông dân trồng).',
        en: 'Crossing ♀ Line A (rr [CMS]) × ♂ Line B (rr [Normal]) keeps the nuclear rr genotype while retaining maternal [CMS] cytoplasm, yielding 100% Line A (rr [CMS]).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phả hệ', en: 'Advanced • Pedigree' },
      q: {
        vi: 'Một phả hệ gồm 4 thế hệ nghiên cứu một hội chứng điếc di truyền: Ở thế hệ I, bà ngoại bị điếc, ông ngoại bình thường → sinh 3 người con (2 gái, 1 trai) đều bị điếc. Hai người con gái thế hệ II lấy chồng bình thường sinh toàn bộ các cháu thế hệ III (cả trai lẫn gái) đều bị điếc; trong khi người con trai thế hệ II lấy vợ bình thường sinh 4 người con thế hệ III (2 trai, 2 gái) đều hoàn toàn bình thường. Cơ chế di truyền phù hợp nhất là:',
        en: 'In a 4-generation pedigree for hereditary deafness: an affected grandmother and normal grandfather have 3 affected children (2 daughters, 1 son). Both daughters marry normal men and all their children (sons & daughters) are affected; the affected son marries a normal woman and all 4 of his children are healthy. What is the inheritance mode?',
      },
      options: {
        vi: ['Di truyền trội trên NST thường', 'Di truyền lặn liên kết NST X', 'Di truyền ngoài nhân theo dòng mẹ (đột biến DNA ty thể)', 'Di truyền thẳng trên NST Y'],
        en: ['Autosomal dominant', 'X-linked recessive', 'Maternal extranuclear inheritance (mitochondrial DNA mutation)', 'Y-linked holandric'],
      },
      answer: 2,
      explain: {
        vi: 'Phụ nữ bị bệnh truyền cho 100% con (cả trai lẫn gái), còn nam giới bị bệnh không truyền cho bất kỳ con nào (kể cả con gái!) → loại trừ gene trội NST thường và gene trên X → chuẩn mực di truyền ty thể theo dòng mẹ.',
        en: 'Affected mothers transmit to 100% of sons and daughters, while affected fathers transmit to 0% of children (not even daughters) — diagnostic of mitochondrial maternal inheritance.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Trong phép lai ở một loài thực vật: A (hoa đỏ) > a (hoa trắng) trên NST thường; tính trạng màu lá (xanh hay vàng) do DNA lục lạp quy định. Cho lai ♀ Aa [Lá xanh] × ♂ aa [Lá vàng] thu được F1. Cho tất cả các cây F1 GIAO PHẤN NGẪU NHIÊN với nhau thu được F2. Tỉ lệ cây F2 mang kiểu hình hoa trắng, lá xanh (aa [Lá xanh]) chiếm bao nhiêu phần trăm (nhập số thập phân, ví dụ 56.25)?',
        en: 'Autosomal A (red flower) > a (white); leaf color (green vs yellow) is chloroplast-encoded. Cross ♀ Aa [Green] × ♂ aa [Yellow] to get F1, then allow all F1 plants to interbreed randomly to produce F2. What PERCENTAGE (%) of F2 plants have white flowers and green leaves?',
      },
      accept: ['56.25', '56,25'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'F1 gồm: 1/2 Aa : 1/2 aa về nhân (giao tử a = 3/4, A = 1/4), và 100% mang lục lạp [Lá xanh] từ mẹ P. Khi F1 giao phấn ngẫu nhiên: %aa ở F2 = (3/4)² = 9/16 = 56,25%. Mọi cây F1 đều [Lá xanh] nên 100% F2 đều [Lá xanh]. Tổng = 56,25%.',
        en: 'F1 is 1/2 Aa : 1/2 aa (allele a = 3/4) and 100% [Green] cytoplasm. Random F1 mating yields aa = (3/4)² = 9/16 = 56.25%, all with green leaves.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tử', en: 'Advanced • Molecular' },
      q: {
        vi: 'Ở một số loài sinh vật nhân thực, mã di truyền trong ty thể có vài điểm sai khác nhỏ so với mã di truyền chuẩn trong nhân (ví dụ: ở ty thể người, bộ ba UGA không phải mã kết thúc mà mã hóa Tryptophan; AUA mã hóa Methionine thay vì Isoleucine). Điều này chứng minh điều gì?',
        en: 'In human mitochondria, UGA encodes Tryptophan (instead of Stop) and AUA encodes Methionine (instead of Isoleucine). What does this exception illustrate?',
      },
      options: {
        vi: ['Mã di truyền không có tính phổ biến tuyệt đối — ty thể là hệ gene nhỏ tự chủ tiến hóa riêng với bộ tRNA riêng nên có vài ngoại lệ nhẹ của mã di truyền', 'DNA ty thể không dùng mRNA để dịch mã', 'Mã di truyền trong nhân người cũng đổi UGA thành Tryptophan', 'Các loài thực vật không có mã kết thúc'],
        en: ['The genetic code is nearly universal with minor organelle-specific variations because mitochondria possess their own compact, independently evolving tRNA/translation system', 'mtDNA does not use mRNA', 'Human nuclear translation also reads UGA as Trp', 'Plants lack stop codons'],
      },
      answer: 0,
      explain: {
        vi: 'Tính phổ biến của mã di truyền vẫn đúng cho đại đa số sinh giới, ngoại trừ vài biến thể nhỏ ở ty thể và một số đơn bào do ty thể dùng bộ 22 tRNA tối giản riêng.',
        en: 'The genetic code is nearly universal; mitochondria exhibit minor variant codons due to their minimal autonomous set of tRNAs.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Nếu một hợp tử người nhận bất thường cả ty thể từ tinh trùng của bố (tỉ lệ khoảng 0,1% tổng ty thể) và ty thể từ trứng của mẹ (99,9%), vì sao ty thể của bố gần như bị loại bỏ hoàn toàn trong phôi sớm ở động vật có vú?',
        en: 'During mammalian fertilization, a tiny number of sperm mitochondria actually enter the oocyte. Why is paternal mtDNA still normally eliminated in the early embryo?',
      },
      options: {
        vi: ['Hệ thống gắn thẻ ubiquitin và tự thực (mitophagy) trong bào tương trứng nhận diện và phân hủy chọn lọc các ty thể tinh trùng ngay sau thụ tinh', 'Ty thể tinh trùng tự nổ tung trước khi gặp trứng', 'Ty thể tinh trùng không chứa DNA', 'Nhân tế bào hợp tử tiêu hóa toàn bộ tế bào chất của trứng'],
        en: ['Maternal oocyte machinery tags paternal sperm mitochondria with ubiquitin for selective degradation (mitophagy) shortly after fertilization', 'Sperm mitochondria explode before fertilization', 'Sperm mitochondria lack DNA', 'The zygote nucleus digests egg cytoplasm'],
      },
      answer: 0,
      explain: {
        vi: 'Ở động vật có vú, các ty thể ở cổ tinh trùng đi vào trứng sẽ bị đánh dấu ubiquitin và tiêu hủy chủ động bởi cơ chế tự thực bào (mitophagy), đảm bảo di truyền ty thể đơn dòng từ mẹ.',
        en: 'Sperm mitochondria are actively ubiquitinated and destroyed via selective mitophagy in the fertilized mammalian oocyte, enforcing maternal inheritance.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Tổng hợp', en: 'Advanced • Synthesis' },
      q: {
        vi: 'Xét 3 tính trạng ở một loài thực vật: (1) Chiều cao thân do gene trên NST thường; (2) Màu sắc hoa do gene trên vùng không tương đồng của NST X; (3) Khả năng kháng nấm rễ do DNA ty thể quy định. Nếu đổi vai trò bố và mẹ trong phép lai giữa 2 dòng thuần chủng tương phản (lai thuận và lai nghịch), tính trạng nào có kết quả lai thuận GIỐNG lai nghịch, và những tính trạng nào có kết quả lai thuận KHÁC lai nghịch?',
        en: 'In a dioecious XX/XY plant: Trait 1 is autosomal; Trait 2 is X-linked; Trait 3 is mitochondrial. In reciprocal crosses between contrasting true-breeding lines, which traits match vs. differ between the reciprocal crosses?',
      },
      options: {
        vi: ['Tính trạng (1) giống nhau; tính trạng (2) và (3) khác nhau', 'Tính trạng (1) và (2) giống nhau; chỉ (3) khác nhau', 'Tính trạng (2) và (3) giống nhau; (1) khác nhau', 'Cả 3 tính trạng đều khác nhau'],
        en: ['Trait 1 matches; Traits 2 and 3 differ between reciprocal crosses', 'Traits 1 and 2 match; only 3 differs', 'Traits 2 and 3 match; 1 differs', 'All 3 differ'],
      },
      answer: 0,
      explain: {
        vi: 'Gene trên NST thường (1) phân bố ngang nhau ở 2 giới → lai thuận = lai nghịch. Gene liên kết giới tính (2) và gene ngoài nhân (3) đều cho kết quả lai thuận ≠ lai nghịch (nhưng với cơ chế phân biệt ở F1 và F2).',
        en: 'Autosomal traits yield identical reciprocal results, whereas both sex-linked (Trait 2) and extranuclear traits (Trait 3) show reciprocal differences.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Để tái tạo lại dòng thuần chủng có nhân của loài B nhưng mang tế bào chất (ty thể/lục lạp) của loài A, nhà khoa học lai ♀ Loài A × ♂ Loài B để thu F1, sau đó lấy cây F1 làm MẸ tiếp tục lai hồi giao liên tiếp với hạt phấn của ♂ Loài B qua nhiều thế hệ (BC1, BC2, BC3...). Giả sử một locus nhân đơn lẻ ở trạng thái dị hợp (AB) sau lai F1: đến thế hệ hồi giao thứ 4 (BC4 = 4 lần lai trở lại với ♂ Loài B), tỉ lệ phần trăm kiểu gene đồng hợp giống hoàn toàn loài B (BB) tại locus đơn lẻ đó đạt bao nhiêu phần trăm (nhập số thập phân, ví dụ 93.75)?',
        en: 'To combine Species A cytoplasm with Species B nuclear genes, ♀ A × ♂ B yields F1 (AB), which is then maternally backcrossed to ♂ B repeatedly (BC1, BC2, BC3, BC4). At a single nuclear locus, after 4 backcross generations (BC4), what PERCENTAGE (%) of individuals are homozygous BB?',
      },
      accept: ['93.75', '93,75'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Mỗi thế hệ hồi giao với BB làm tỉ lệ dị hợp AB giảm đi một nửa: F1 = 100% AB; BC1 = 50% AB : 50% BB; BC2 = 25% AB : 75% BB; BC3 = 12,5% AB : 87,5% BB; BC4 = (1/2)⁴ = 6,25% AB và 93,75% BB (trong khi tế bào chất 100% vẫn của Loài A!).',
        en: 'Each backcross to BB halves heterozygosity: BC1=50% BB, BC2=75% BB, BC3=87.5% BB, BC4 = 1 − (1/2)⁴ = 93.75% BB (with 100% Species A cytoplasm!).',
      },
    },
  ],
};

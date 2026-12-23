import type { LessonQuizBankMap } from './types';

export const CH3_QUIZ_BANK: LessonQuizBankMap = {
  // =========================================================================
  // L3_1: QUY TRÌNH CÔNG NGHỆ GENE (DNA TÁI TỔ HỢP) — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l3_1: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Công nghệ gene (kỹ thuật di truyền) là quy trình tạo ra những tế bào hoặc sinh vật có:',
        en: 'Genetic engineering (recombinant DNA technology) is a process that produces cells or organisms with:',
      },
      options: {
        vi: ['Hệ gene hoàn toàn giống tự nhiên không thay đổi', 'Hệ gene bị biến đổi hoặc có thêm gene mới từ loài khác (DNA tái tổ hợp)', 'Số lượng ty thể tăng gấp 10 lần', 'Mất hoàn toàn nhân tế bào'],
        en: ['An unchanged native genome', 'A modified genome or newly introduced foreign genes (recombinant DNA)', 'Ten times more mitochondria', 'A completely removed nucleus'],
      },
      answer: 1,
      explain: {
        vi: 'Công nghệ gene cho phép chỉnh sửa, cắt ghép và chuyển gene từ loài này sang loài khác nhờ tạo phân tử DNA tái tổ hợp.',
        en: 'Genetic engineering manipulates and transfers genes across species by constructing recombinant DNA molecules.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Phân tử "DNA tái tổ hợp" (recombinant DNA) được tạo ra bằng cách nối trực tiếp hai thành phần nào với nhau?',
        en: 'A recombinant DNA molecule is constructed by joining which two components together?',
      },
      options: {
        vi: ['mRNA và chuỗi polypeptide', 'Thể truyền (vector như plasmid) và đoạn DNA chứa gene cần chuyển', 'Ribosome và phân tử tRNA', 'Lipid màng và tinh bột'],
        en: ['mRNA and a polypeptide chain', 'A vector (such as a plasmid) and the target gene DNA fragment', 'A ribosome and tRNA', 'Membrane lipids and starch'],
      },
      answer: 1,
      explain: {
        vi: 'DNA tái tổ hợp gồm phân tử DNA làm thể truyền (plasmid hoặc DNA virus) gắn kết với đoạn DNA chứa gene cần chuyển của tế bào cho.',
        en: 'Recombinant DNA combines a cloning vector (e.g., plasmid or viral DNA) with a target DNA insert.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Loại enzyme nào có vai trò như "chiếc kéo sinh học" nhận biết trình tự đặc hiệu để cắt mở vòng plasmid và cắt đoạn gene cần chuyển?',
        en: 'Which enzyme acts as "molecular scissors," recognizing specific sequences to cut both the plasmid vector and the target gene?',
      },
      options: {
        vi: ['DNA polymerase', 'Enzyme cắt giới hạn (Restrictase)', 'DNA ligase', 'RNA polymerase'],
        en: ['DNA polymerase', 'Restriction endonuclease (Restrictase)', 'DNA ligase', 'RNA polymerase'],
      },
      answer: 1,
      explain: {
        vi: 'Enzyme cắt giới hạn (restrictase, như EcoRI, BamHI) cắt đứt liên kết phosphodiester tại trình tự nhận biết đặc hiệu, tạo đầu dính bổ sung.',
        en: 'Restriction enzymes (restrictases) cleave phosphodiester bonds at specific recognition sites, generating matching sticky or blunt ends.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Loại enzyme nào đóng vai trò như "keo dán sinh học" nối đoạn gene cần chuyển vào thể truyền plasmid tạo DNA tái tổ hợp bền vững?',
        en: 'Which enzyme acts as "molecular glue" to seal the target gene into the cut plasmid vector?',
      },
      options: {
        vi: ['Helicase', 'DNA ligase', 'Restrictase', 'Amylase'],
        en: ['Helicase', 'DNA ligase', 'Restrictase', 'Amylase'],
      },
      answer: 1,
      explain: {
        vi: 'DNA ligase xúc tác hình thành liên kết cộng hóa trị phosphodiester khép kín khung đường-phosphate giữa gene cần chuyển và plasmid.',
        en: 'DNA ligase catalyzes phosphodiester bond formation to covalently seal the sugar-phosphate backbone.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Thể truyền (vector) plasmid phổ biến nhất trong công nghệ gene được tách chiết từ đâu?',
        en: 'Where are the most commonly used plasmid vectors naturally isolated from?',
      },
      options: {
        vi: ['Từ lục lạp của cây lúa', 'Từ tế bào chất của vi khuẩn (dạng phân tử DNA vòng nhỏ)', 'Từ nhân tế bào hồng cầu người', 'Từ bào tử nấm mốc'],
        en: ['Plant chloroplasts', 'Bacterial cytoplasm (small circular extrachromosomal DNA)', 'Human red blood cell nuclei', 'Mold spores'],
      },
      answer: 1,
      explain: {
        vi: 'Plasmid là những phân tử DNA vòng nhỏ nằm trong tế bào chất của vi khuẩn, có khả năng tự nhân đôi độc lập với DNA vùng nhân.',
        en: 'Plasmids are small circular DNA molecules in bacterial cytoplasm that replicate independently of the bacterial chromosome.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Trong quy trình công nghệ gene, tế bào nhận phổ biến nhất thường được dùng để nhân dòng DNA tái tổ hợp là:',
        en: 'Which host cell is most widely used to clone recombinant DNA plasmids rapidly?',
      },
      options: {
        vi: ['Tế bào thần kinh người', 'Vi khuẩn E. coli', 'Tế bào trứng gà', 'Tế bào cơ tim chuột'],
        en: ['Human neurons', 'E. coli bacteria', 'Chicken egg cells', 'Mouse heart muscle cells'],
      },
      answer: 1,
      explain: {
        vi: 'Vi khuẩn E. coli dễ nuôi cấy, giá rẻ, sinh sản rất nhanh (~20 phút/lần), giúp tạo hàng tỉ bản sao DNA tái tổ hợp nhanh chóng.',
        en: 'E. coli grows cheaply and divides every ~20 minutes, rapidly amplifying recombinant plasmids.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Ngoài plasmid vi khuẩn, loại cấu trúc sinh học nào dưới đây cũng thường được sử dụng làm thể truyền (vector) trong kỹ thuật chuyển gene?',
        en: 'Besides bacterial plasmids, which biological entity is also commonly engineered as a gene-transfer vector?',
      },
      options: {
        vi: ['Thể thực khuẩn / Virus (đã loại bỏ gene gây hại)', 'Phân tử tinh bột glycogen', 'Màng lipid kép nhân tạo rỗng', 'Hạt diệp lục chết'],
        en: ['Bacteriophages / engineered viruses', 'Glycogen starch molecules', 'Empty lipid droplets', 'Dead chlorophyll granules'],
      },
      answer: 0,
      explain: {
        vi: 'Các vector phổ biến gồm plasmid vi khuẩn, virus (thể thực khuẩn λ, retrovirus/adenovirus bất hoạt) và nhiễm sắc thể nhân tạo (YAC, BAC).',
        en: 'Common vectors include plasmids, modified viruses/bacteriophages, and artificial chromosomes (BACs/YACs).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Muốn tạo DNA tái tổ hợp từ plasmid và gene cần chuyển có hai đầu dính khớp bổ sung nhau, ta bắt buộc phải:',
        en: 'To create complementary sticky ends on both the plasmid and target gene insert, what must be done?',
      },
      options: {
        vi: ['Cắt cả hai bằng CÙNG MỘT LOẠI enzyme cắt giới hạn (restrictase)', 'Cắt plasmid bằng ligase và cắt gene bằng helicase', 'Đun sôi cả hai ở 100°C rồi trộn lẫn', 'Cắt bằng hai loại restrictase tạo đầu khác hẳn nhau'],
        en: ['Cut both with the SAME restriction enzyme', 'Cut plasmid with ligase and gene with helicase', 'Boil both at 100°C', 'Cut with two unrelated restriction enzymes leaving incompatible ends'],
      },
      answer: 0,
      explain: {
        vi: 'Cắt cùng một loại enzyme giới hạn tạo các đầu dính (sticky ends) có trình tự nucleotide đơn mạch bổ sung khớp nhau theo nguyên tắc A-T, G-C.',
        en: 'Using the same restriction enzyme creates identical overhanging sticky ends that base-pair cleanly.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Bước cuối cùng (Bước 4) sau khi đưa DNA tái tổ hợp vào tế bào nhận trong quy trình công nghệ gene là gì?',
        en: 'What is the final step (Step 4) after introducing recombinant DNA into host cells?',
      },
      options: {
        vi: ['Tiêu hủy toàn bộ vi khuẩn nhận', 'Phân lập (chọn lọc) dòng tế bào đã nhận đúng DNA tái tổ hợp và cho nhân dòng / biểu hiện sản phẩm', 'Cắt nát plasmid thành nucleotide tự do', 'Đưa tế bào ra phơi tia X'],
        en: ['Destroy all host bacteria', 'Screen/select host cells carrying the recombinant DNA and clone/express them', 'Digest plasmids into free nucleotides', 'Irradiate the culture with X-rays'],
      },
      answer: 1,
      explain: {
        vi: 'Không phải tế bào nào cũng nhận thành công DNA tái tổ hợp, nên cần bước chọn lọc (nhờ gene đánh dấu) và nuôi nhân dòng thu sản phẩm.',
        en: 'Because transformation efficiency is <100%, cells must be selected using marker genes and then expanded.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Nhờ tính chất nào của mã di truyền mà gene mã hóa insulin của người vẫn có thể dịch mã tạo chuỗi polypeptide insulin đúng trình tự amino acid khi chuyển vào vi khuẩn E. coli?',
        en: 'Which property of the genetic code allows a human insulin cDNA gene to be translated into the correct amino acid sequence inside E. coli?',
      },
      options: {
        vi: ['Mã di truyền có tính phổ biến (dùng chung cho hầu hết các loài sinh vật)', 'Mã di truyền chỉ dùng ở động vật có vú', 'Vi khuẩn E. coli tự nghĩ ra mã di truyền mới', 'Insulin là phân tử lipid không cần mã di truyền'],
        en: ['Universality of the genetic code across bacteria and eukaryotes', 'The code works only in mammals', 'E. coli invents new codons', 'Insulin is a lipid needing no genetic code'],
      },
      answer: 0,
      explain: {
        vi: 'Tính phổ biến của mã di truyền đảm bảo bộ máy ribosome của vi khuẩn đọc đúng các codon từ gene của người (với điều kiện đã loại bỏ intron).',
        en: 'Because the genetic code is universal, bacterial ribosomes translate human coding sequences accurately (once introns are removed).',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Một vector plasmid đạt chuẩn dùng trong công nghệ gene cần có tối thiểu 3 thành phần thiết yếu nào?',
        en: 'What are the 3 essential functional elements required in a standard cloning plasmid vector?',
      },
      options: {
        vi: ['Điểm khởi đầu sao chép (ori), vị trí nhận biết cắt giới hạn (MCS) và gene đánh dấu (selectable marker)', 'Lục lạp, ty thể và trung thể', 'Intron, telomere và tâm động', 'Protein histone, RNA polymerase và ATP'],
        en: ['Origin of replication (ori), restriction cloning site(s), and a selectable marker gene', 'Chloroplast, mitochondrion, and centrosome', 'Introns, telomeres, and centromeres', 'Histones, RNA polymerase, and ATP'],
      },
      answer: 0,
      explain: {
        vi: 'Ori giúp plasmid tự nhân đôi; vị trí cắt giới hạn giúp chèn gene ngoại lai; gene đánh dấu (như kháng kháng sinh) giúp chọn lọc tế bào biến nạp thành công.',
        en: 'Ori drives replication; restriction sites accept inserts; selectable markers (e.g., ampᴿ) identify transformed colonies.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Để đưa gene của động vật hoặc người (vốn chứa các đoạn intron không mã hóa) vào vi khuẩn E. coli mà vi khuẩn vẫn tổng hợp được protein đúng chuẩn, các nhà khoa học phải làm thế nào?',
        en: 'Eukaryotic genes contain non-coding introns that E. coli cannot splice out. How do scientists prepare a human gene for expression in E. coli?',
      },
      options: {
        vi: ['Dùng trực tiếp DNA nguyên bản từ nhân tế bào người có cả intron', 'Phân lập mRNA trưởng thành (đã cắt intron) rồi dùng enzyme phiên mã ngược tổng hợp cDNA để chuyển vào E. coli', 'Gắn thêm 10 đoạn intron nữa vào plasmid', 'Dùng tia UV cắt bỏ toàn bộ exon'],
        en: ['Insert raw human genomic DNA introns and all', 'Isolate mature spliced mRNA and use reverse transcriptase to make intron-free cDNA for cloning', 'Add 10 extra introns to the plasmid', 'Use UV light to delete exons'],
      },
      answer: 1,
      explain: {
        vi: 'Vi khuẩn nhân sơ thiếu bộ máy cắt intron (spliceosome). Do đó phải dùng cDNA tổng hợp từ mRNA trưởng thành (đã loại bỏ hoàn toàn intron) kết hợp promoter vi khuẩn.',
        en: 'Prokaryotes lack spliceosomes, so scientists reverse-transcribe mature mRNA into intronless cDNA before inserting it into bacterial expression vectors.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một kỹ thuật viên thực hiện quy trình chuyển gene tạo vi khuẩn E. coli sản xuất hormone sinh trưởng người (GH). Phát hiện bước làm SAI gây hỏng thí nghiệm:',
        en: 'A technician designs an experiment to engineer E. coli to produce human growth hormone (GH). Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Tổng hợp cDNA mã hóa hormone GH (không chứa intron) và tách chiết plasmid mang gene kháng ampicillin.',
          'Bước 2: Cắt cả đoạn cDNA GH và plasmid bằng cùng một enzyme cắt giới hạn BamHI để tạo đầu dính khớp nhau.',
          'Bước 3: Trộn hai đoạn DNA đã cắt với enzyme DNA ligase để tạo phân tử DNA tái tổ hợp hoàn chỉnh.',
          'Bước 4: Đưa trực tiếp DNA tái tổ hợp vào hỗn hợp E. coli ở 0°C mà không dùng CaCl₂ hay sốc nhiệt/xung điện, sau đó nuôi trên đĩa thạch không có kháng sinh.',
        ],
        en: [
          'Step 1: Synthesize intron-free GH cDNA and isolate a plasmid bearing an ampicillin-resistance marker.',
          'Step 2: Digest both GH cDNA and the plasmid with BamHI to generate complementary sticky ends.',
          'Step 3: Incubate digested DNA with DNA ligase to form recombinant plasmids.',
          'Step 4: Mix DNA with untreated E. coli at 0°C without CaCl₂/heat shock/electroporation, then plate on antibiotic-free agar.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai kép! Không xử lý CaCl₂ + sốc nhiệt (hoặc xung điện) thì DNA tái tổ hợp rất khó qua thành/màng tế bào vi khuẩn; hơn nữa nếu nuôi trên môi trường không có kháng sinh thì không thể chọn lọc dòng E. coli mang plasmid.',
        en: 'Step 4 fails twice: transformation requires CaCl₂/heat shock or electroporation, and selection requires ampicillin-containing agar.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong kỹ thuật chuyển gene vào tế bào THỰC VẬT hai lá mầm (như bông, thuốc lá, đậu tương), công cụ sinh học tự nhiên nào thường được tận dụng làm "người đưa thư" để chuyển gene vào hệ gene cây trồng?',
        en: 'Which natural bacterium is widely harnessed as a biological "gene shuttle" to transform dicotyledonous plants?',
      },
      options: {
        vi: ['Vi khuẩn Agrobacterium tumefaciens (mang plasmid Ti)', 'Vi khuẩn lactic Lactobacillus', 'Nấm men bia Saccharomyces cerevisiae', 'Khuẩn lam Anabaena'],
        en: ['Agrobacterium tumefaciens (carrying the Ti plasmid)', 'Lactobacillus', 'Baker\'s yeast (Saccharomyces cerevisiae)', 'Cyanobacterium Anabaena'],
      },
      answer: 0,
      explain: {
        vi: 'Agrobacterium tumefaciens có khả năng tự nhiên chuyển đoạn T-DNA của Ti-plasmid vào nhiễm sắc thể tế bào thực vật. Các nhà khoa học thay thế gene gây u bằng gene mong muốn để tạo cây chuyển gene.',
        en: 'Agrobacterium tumefaciens naturally integrates T-DNA from its Ti plasmid into plant nuclear chromosomes; scientists replace tumor genes with desired genes.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Kỹ thuật "súng bắn gene" (gene gun / bắn hạt vi đạn bọc DNA) thường được dùng ưu tiên cho đối tượng nào?',
        en: 'The "gene gun" (biolistic particle bombardment) method is especially useful for transforming which target?',
      },
      options: {
        vi: ['Tế bào vi khuẩn E. coli không có thành dày', 'Tế bào thực vật (đặc biệt cây một lá mầm như lúa, ngô có thành cellulose dày, khó nhiễm Agrobacterium)', 'Hồng cầu trưởng thành của người (không nhân)', 'Các phân tử plasmid tự do'],
        en: ['E. coli bacteria', 'Plant cells (especially monocots like corn/rice with thick cell walls that resist Agrobacterium)', 'Mature human red blood cells (anucleate)', 'Free plasmids in solution'],
      },
      answer: 1,
      explain: {
        vi: 'Súng bắn gene dùng các hạt vàng/vonfram siêu nhỏ phủ DNA bắn xuyên trực tiếp qua thành tế bào cellulose dày của mô thực vật (như phôi ngô, lúa).',
        en: 'Biolistics shoots DNA-coated gold/tungsten microparticles directly through thick plant cell walls, ideal for monocots like rice and maize.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một phân tử plasmid dạng vòng có kích thước 4500 bp. Trên plasmid có 3 vị trí nhận biết duy nhất dành cho 3 enzyme cắt giới hạn khác nhau, trong đó enzyme EcoRI có đúng 1 điểm cắt, còn enzyme HindIII có đúng 2 điểm cắt. Nếu chỉ cắt hoàn toàn plasmid này bằng enzyme HindIII thì thu được bao nhiêu đoạn DNA mạch thẳng?',
        en: 'A circular 4,500 bp plasmid has 1 EcoRI site and 2 HindIII sites. If digested completely with HindIII alone, how many linear DNA fragments are produced?',
      },
      accept: ['2'],
      unitHint: { vi: 'đoạn DNA', en: 'fragments' },
      explain: {
        vi: 'Một phân tử DNA DẠNG VÒNG khi bị cắt bởi n điểm cắt sẽ tạo ra đúng n đoạn thẳng (khác với DNA mạch thẳng tạo n+1 đoạn). Có 2 điểm cắt HindIII → thu được 2 đoạn DNA.',
        en: 'Cutting a circular plasmid at n sites produces n linear fragments. Two HindIII cuts yield 2 fragments.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Kỹ thuật PCR (Polymerase Chain Reaction — phản ứng chuỗi trùng hợp) dùng để khuếch đại nhanh một đoạn DNA mục tiêu. Thành phần enzyme DNA polymerase đặc biệt dùng trong máy luân nhiệt PCR là loại nào và vì sao?',
        en: 'Which special DNA polymerase is used in PCR (Polymerase Chain Reaction), and why?',
      },
      options: {
        vi: ['DNA polymerase của E. coli vì nó bị biến tính ngay ở 95°C', 'Taq polymerase (từ vi khuẩn suối nước nóng Thermus aquaticus) vì chịu được nhiệt độ cao ~95°C ở bước biến tính DNA', 'Enzyme restrictase vì có thể cắt ở 37°C', 'DNA ligase vì nối mạch ở 4°C'],
        en: ['E. coli DNA polymerase because it denatures at 95°C', 'Thermostable Taq polymerase (from hot-spring bacterium Thermus aquaticus) because it survives 95°C denaturation cycles', 'Restriction endonuclease at 37°C', 'DNA ligase at 4°C'],
      },
      answer: 1,
      explain: {
        vi: 'Trong mỗi chu kỳ PCR cần đun nóng lên ~94–95°C để tách 2 mạch DNA; Taq polymerase bền nhiệt nên không bị hỏng qua hàng chục chu kỳ nhiệt.',
        en: 'PCR cycles repeatedly heat to ~95°C to denature DNA strands; thermostable Taq polymerase remains active without needing replacement each cycle.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Khi tạo động vật chuyển gene (như chuột khổng lồ mang gene hormone sinh trưởng người, hay dê chuyển gene tiết thuốc trong sữa), phương pháp phổ biến để đưa gene cần chuyển vào phôi động vật là gì?',
        en: 'What is the classic method for introducing a transgene directly into fertilized animal eggs to create transgenic mammals?',
      },
      options: {
        vi: ['Vi tiêm (microinjection) DNA tái tổ hợp vào tiền nhân của hợp tử vừa thụ tinh', 'Ngâm con vật trưởng thành trong dung dịch plasmid', 'Bón phân hóa học chứa DNA vào thức ăn', 'Chiếu tia tử ngoại lên lông động vật'],
        en: ['Microinjection of the transgene DNA directly into the pronucleus of a fertilized zygote', 'Soaking adult animals in plasmid solution', 'Mixing DNA into animal feed', 'Exposing fur to UV light'],
      },
      answer: 0,
      explain: {
        vi: 'Dùng kim thủy tinh siêu nhỏ tiêm trực tiếp hàng trăm bản sao gene đích vào nhân của tế bào trứng mới thụ tinh, sau đó cấy phôi vào tử cung thú mẹ mang thai hộ.',
        en: 'Fine glass needles microinject transgene DNA directly into a zygote pronucleus before implanting the embryo into a surrogate mother.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong thí nghiệm sàng lọc "xanh – trắng" (blue-white screening) với plasmid mang gene lacZ (mã hóa β-galactosidase tạo màu xanh khi có X-gal), nếu đoạn gene cần chuyển ĐÃ CHÈN THÀNH CÔNG vào giữa vùng cắt đa điểm nằm ngay trong gene lacZ, khuẩn lạc vi khuẩn chứa plasmid tái tổ hợp có màu gì?',
        en: 'In blue-white screening using a lacZ plasmid on X-gal agar, if a foreign gene successfully inserts into the cloning site INSIDE lacZ (inactivating it), what color are colonies carrying the recombinant plasmid?',
      },
      options: {
        vi: ['Màu xanh lam đậm', 'Màu trắng (do gene lacZ bị gián đoạn mất chức năng)', 'Màu đỏ rực', 'Phát sáng màu tím'],
        en: ['Dark blue', 'White (because insertional inactivation disrupts lacZ)', 'Bright red', 'Violet glow'],
      },
      answer: 1,
      explain: {
        vi: 'Gene ngoại lai chèn vào giữa làm hỏng gene lacZ ("bất hoạt do chèn đoạn"), vi khuẩn không tạo được β-galactosidase nên khuẩn lạc giữ nguyên màu TRẮNG, giúp chọn lọc dễ dàng so với khuẩn lạc xanh chứa plasmid rỗng.',
        en: 'Insertion disrupts lacZ (insertional inactivation), preventing β-galactosidase production so recombinant colonies stay WHITE while empty plasmids turn blue.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong công nghệ gene, trình tự nhận biết của các enzyme cắt giới hạn (như EcoRI: 5\'-GAATTC-3\' / 3\'-CTTAAG-5\') có đặc điểm cấu trúc đặc biệt nào?',
        en: 'Restriction enzyme recognition sites (such as EcoRI: 5\'-GAATTC-3\' / 3\'-CTTAAG-5\') share which structural feature?',
      },
      options: {
        vi: ['Trình tự đối xứng xuôi – ngược (Palindrome): đọc theo chiều 5\'→3\' trên cả 2 mạch đều giống hệt nhau', 'Chỉ chứa toàn bộ nucleotide loại A và T', 'Nằm ở ngoài màng tế bào', 'Thay đổi ngẫu nhiên sau mỗi lần cắt'],
        en: ['Palindromic symmetry: both strands read identically in the 5\'→3\' direction', 'Composed exclusively of A and T', 'Located outside the cell membrane', 'Changes randomly after each cut'],
      },
      answer: 0,
      explain: {
        vi: 'Đa số vị trí cắt giới hạn loại II là trình tự palindrome dài 4–8 bp (ví dụ 5\'-GAATTC-3\' đọc ngược trên mạch bổ sung theo chiều 5\'→3\' cũng là 5\'-GAATTC-3\').',
        en: 'Most Type II restriction sites are 4–8 bp inverted repeats (palindromes) reading identically 5\'→3\' on both strands.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một plasmid vòng ban đầu dài 5200 bp có đúng 1 điểm cắt BamHI và 1 điểm cắt EcoRI cách nhau 800 bp. Khi cắt plasmid bằng CẢ HAI enzyme trên, ta lấy đoạn lớn nối với một đoạn gene insulin dài 1400 bp có đầu dính tương thích BamHI–EcoRI. Phân tử DNA tái tổ hợp hoàn chỉnh thu được dài bao nhiêu cặp nucleotide (bp)?',
        en: 'A 5,200 bp circular plasmid has one BamHI site and one EcoRI site separated by 800 bp. Double digestion removes the 800 bp stuffer, and the larger backbone is ligated to a 1,400 bp insulin insert with matching BamHI–EcoRI ends. How long (in bp) is the resulting recombinant plasmid?',
      },
      accept: ['5800'],
      unitHint: { vi: 'bp', en: 'bp' },
      explain: {
        vi: 'Khung plasmid lớn còn lại sau khi loại đoạn 800 bp = 5200 - 800 = 4400 bp. Nối thêm đoạn gene insulin 1400 bp → tổng kích thước plasmid tái tổ hợp = 4400 + 1400 = 5800 bp.',
        en: 'Vector backbone = 5,200 − 800 = 4,400 bp. Adding the 1,400 bp insert gives 4,400 + 1,400 = 5,800 bp.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong thí nghiệm điện di trên gel agarose để kiểm tra kết quả cắt một đoạn DNA mạch thẳng dài 6000 bp bằng enzyme cắt giới hạn, người ta thu được 3 băng DNA có kích thước 2500 bp, 2000 bp và 1500 bp khi cắt bằng enzyme X; và thu được 2 băng kích thước 4500 bp và 1500 bp khi cắt bằng enzyme Y. Nếu cắt đồng thời bằng CẢ HAI enzyme X và Y, biết điểm cắt của Y trùng vào đoạn 2500 bp hay 2000 bp? Giả sử Y cắt nằm ở vị trí 1500 bp tính từ đầu bên trái (và X cắt ở vị trí 2500 bp và 4500 bp tính từ đầu bên trái). Kết quả điện di khi cắt đồng thời X + Y cho các băng nào?',
        en: 'A 6,000 bp linear DNA fragment has Enzyme X sites at 2,500 bp and 4,500 bp (from the left end), and an Enzyme Y site at 1,500 bp (from the left end). Complete double digestion with X + Y produces which fragment sizes?',
      },
      options: {
        vi: ['1500 bp, 1000 bp, 2000 bp, 1500 bp (tức 3 băng rõ trên gel: 2000, 1500 [gấp đôi], 1000 bp)', '4500 bp và 1500 bp', '2500 bp và 3500 bp', '6000 bp nguyên vẹn'],
        en: ['1,500 bp, 1,000 bp, 2,000 bp, 1,500 bp (showing bands at 2,000, 1,500, and 1,000 bp)', '4,500 bp and 1,500 bp', '2,500 bp and 3,500 bp', 'Intact 6,000 bp'],
      },
      answer: 0,
      explain: {
        vi: 'Sắp xếp tọa độ điểm cắt từ trái sang phải trên đoạn 6000 bp: 0 —(1500: Y)— 1500 —(1000)— 2500(: X) —(2000)— 4500(: X) —(1500)— 6000. Các đoạn thu được là 1500, 1000, 2000, 1500 bp!',
        en: 'Cut coordinates along 0–6,000 bp are 1,500 (Y), 2,500 (X), and 4,500 (X), yielding fragments of 1,500, 1,000, 2,000, and 1,500 bp.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Để chỉ tạo ĐÚNG MỘT chiều lắp ghép của gene đích vào plasmid (tránh việc gene lắp ngược chiều không phiên mã được mRNA đúng nghĩa), một nghiên cứu sinh thiết kế thí nghiệm cắt nối như sau. Bước nào SAI?',
        en: 'To ensure directional cloning (inserting the gene in only the correct orientation), a researcher designs the cloning strategy below. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Thiết kế plasmid mang hai vị trí cắt khác nhau nằm cạnh promoter là EcoRI (phía 5\') và HindIII (phía 3\').',
          'Bước 2: Gắn trình tự EcoRI vào đầu 5\' của gene đích và trình tự HindIII vào đầu 3\' của gene đích.',
          'Bước 3: Cắt cả plasmid và gene đích bằng đồng thời cả hai enzyme EcoRI và HindIII.',
          'Bước 4: Nếu cắt bằng một enzyme duy nhất EcoRI ở cả hai đầu thì gene vẫn tự động chỉ lắp vào plasmid theo đúng một chiều duy nhất.',
        ],
        en: [
          'Step 1: Choose a plasmid with two distinct restriction sites downstream of the promoter: EcoRI (5\') and HindIII (3\').',
          'Step 2: Engineer an EcoRI site at the 5\' end of the insert and a HindIII site at its 3\' end.',
          'Step 3: Double-digest both plasmid and insert with EcoRI + HindIII.',
          'Step 4: Even if only a single enzyme (EcoRI) cuts both ends, the insert still ligates into the plasmid in only one fixed orientation.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Cắt bằng 1 enzyme tạo 2 đầu dính giống hệt nhau ở hai đầu nên gene đích có thể xoay 180° lắp ngược chiều (50% thuận, 50% ngược), hơn nữa plasmid rỗng cũng rất dễ tự khép vòng lại.',
        en: 'Step 4 is wrong! Single-enzyme digestion leaves identical sticky ends on both sides, allowing bidirectional insertion (50% backward) and high plasmid self-ligation.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Tại sao khi chuyển một gene từ động vật (sinh vật nhân thực) vào vi khuẩn E. coli, ngoài việc phải dùng cDNA (loại bỏ intron), ta còn phải ghép gene đó nằm ngay sau một PROMOTER CỦA VI KHUẨN (như promoter Lac hoặc T7) thay vì giữ nguyên promoter gốc của người?',
        en: 'When expressing a human cDNA gene in E. coli, why must the coding region be placed downstream of a BACTERIAL promoter (e.g., lac or T7) rather than keeping the native human promoter?',
      },
      options: {
        vi: ['Vì RNA polymerase của vi khuẩn không nhận diện được các trình tự promoter và yếu tố phiên mã của sinh vật nhân thực', 'Vì promoter của người quá ngắn', 'Vì promoter của người chứa toàn uracil', 'Vì vi khuẩn chỉ phiên mã theo chiều 3\'→5\''],
        en: ['Bacterial RNA polymerase does not recognize eukaryotic promoters or eukaryotic transcription factors', 'Human promoters are too short', 'Human promoters contain uracil', 'Bacteria transcribe 3\'→5\''],
      },
      answer: 0,
      explain: {
        vi: 'Cơ chế khởi đầu phiên mã giữa nhân sơ và nhân thực khác nhau: RNA polymerase của E. coli nhận diện hộp -10/-35 (nhờ nhân tố sigma), không đọc được hộp TATA và phức hợp phiên mã người.',
        en: 'E. coli RNA polymerase (via sigma factor) recognizes bacterial -10/-35 promoter boxes and cannot initiate transcription from eukaryotic TATA/enhancer promoters.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một mẫu DNA ban đầu chứa 200 bản sao của đoạn gene mục tiêu. Khi đưa vào máy PCR chạy liên tiếp 6 chu kỳ nhiệt với hiệu suất khuếch đại đạt 100%, tổng số bản sao đoạn gene thu được sau 6 chu kỳ là bao nhiêu?',
        en: 'A PCR reaction starts with 200 copies of target DNA and runs for 6 full cycles at 100% amplification efficiency. How many total copies are produced after 6 cycles?',
      },
      accept: ['12800'],
      unitHint: { vi: 'bản sao', en: 'copies' },
      explain: {
        vi: 'Số bản sao sau n chu kỳ PCR = N₀ × 2ⁿ = 200 × 2⁶ = 200 × 64 = 12.800 bản sao.',
        en: 'Total copies = N₀ × 2ⁿ = 200 × 2⁶ = 200 × 64 = 12,800 copies.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong thí nghiệm tạo DNA tái tổ hợp dùng plasmid mang 2 gene kháng kháng sinh: ampᴿ (kháng ampicillin) và tetᴿ (kháng tetracycline). Biết vị trí cắt của enzyme BamHI nằm NGAY GIỮA gene tetᴿ, còn gene ampᴿ nguyên vẹn. Sau khi cắt bằng BamHI, ghép gene đích vào vị trí này rồi biến nạp vào vi khuẩn E. coli nhạy cảm với cả 2 kháng sinh. Để tìm đúng khuẩn lạc mang PLASMID TÁI TỔ HỢP (có mang gene đích), khuẩn lạc đó phải có đặc điểm mọc nào?',
        en: 'A plasmid carries two resistance markers: ampᴿ (ampicillin) and tetᴿ (tetracycline). A BamHI site lies INSIDE tetᴿ. After cloning a foreign gene at BamHI and transforming sensitive E. coli, which phenotype identifies colonies carrying the RECOMBINANT plasmid (with insert)?',
      },
      options: {
        vi: ['Sống được trên môi trường có ampicillin VÀ sống được trên môi trường có tetracycline', 'Sống được trên môi trường có ampicillin NHƯNG CHẾT trên môi trường có tetracycline (ampᴿ, tetˢ)', 'Chết trên ampicillin nhưng sống trên tetracycline', 'Chết trên cả hai loại kháng sinh'],
        en: ['Resistant to both ampicillin and tetracycline', 'Resistant to ampicillin BUT sensitive to tetracycline (ampᴿ, tetˢ)', 'Sensitive to ampicillin, resistant to tetracycline', 'Sensitive to both antibiotics'],
      },
      answer: 1,
      explain: {
        vi: 'Vi khuẩn mang plasmid (dù tái tổ hợp hay tự đóng vòng) đều kháng được ampicillin (ampᴿ giúp loại bỏ vi khuẩn chưa nhận plasmid). Nhưng nếu plasmid ĐÃ nhận đoạn gene đích chèn vào BamHI thì gene tetᴿ bị đứt gãy mất chức năng → vi khuẩn trở nên mẫn cảm (chết) khi cấy sang môi trường tetracycline!',
        en: 'Ampicillin survival selects bacteria that took up any plasmid; loss of tetracycline resistance proves an insert disrupted tetᴿ.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trên thang kích thước của máy điện di gel agarose (chạy từ cực âm sang cực dương), các đoạn DNA tách thành các băng riêng biệt dựa vào nguyên tắc vật lý nào?',
        en: 'During agarose gel electrophoresis (migrating from cathode to anode), how are DNA fragments separated into distinct bands?',
      },
      options: {
        vi: ['DNA tích điện dương nên chạy về cực âm, đoạn lớn chạy nhanh hơn', 'DNA tích điện âm (do nhóm phosphate) nên chạy về cực dương; đoạn DNA có kích thước càng NHỎ luồn qua lỗ gel càng NHANH và đi xa hơn', 'Các đoạn giàu A-T chạy ngược chiều với đoạn giàu G-C', 'Tất cả các đoạn DNA cùng tốc độ bất kể chiều dài'],
        en: ['Positively charged DNA moves to the cathode; larger fragments move faster', 'Negatively charged DNA (phosphate backbone) migrates toward the anode; SMALLER fragments weave through gel pores faster and travel farther', 'AT-rich fragments move opposite to GC-rich fragments', 'All DNA fragments migrate at identical speed'],
      },
      answer: 1,
      explain: {
        vi: 'Khung đường-phosphate làm DNA mang điện tích âm đồng đều theo chiều dài → lực điện kéo về cực dương (+), còn mạng lưới sợi agarose đóng vai trò sàng lọc kích thước giữ các đoạn dài chạy chậm lại.',
        en: 'DNA\'s negatively charged phosphate backbone drives migration toward the positive anode, while the agarose matrix sieves fragments so smaller pieces travel farther.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Hệ thống chỉnh sửa gene chính xác CRISPR-Cas9 hoạt động dựa trên sự phối hợp giữa 2 thành phần chính nào để cắt đứt sợi kép DNA tại đúng 1 vị trí xác định trong hệ gene?',
        en: 'The CRISPR-Cas9 genome-editing system relies on which two core components to cleave double-stranded DNA at a precise target sequence?',
      },
      options: {
        vi: ['Enzyme cắt Cas9 và một đoạn RNA dẫn đường (gRNA) có trình tự bổ sung với vùng DNA đích', 'Enzyme ligase và ribosome 80S', 'Plasmid Ti và muối CaCl₂', 'Enzyme telomerase và histone H1'],
        en: ['Cas9 endonuclease protein and a guide RNA (gRNA) complementary to the target DNA sequence', 'DNA ligase and 80S ribosomes', 'Ti plasmid and CaCl₂', 'Telomerase and histone H1'],
      },
      answer: 0,
      explain: {
        vi: 'RNA dẫn đường (sgRNA) bắt cặp bổ sung dẫn enzyme Cas9 đến đúng vị trí DNA mục tiêu (cạnh trình tự PAM) để thực hiện vết cắt chính xác.',
        en: 'A single guide RNA (sgRNA) base-pairs with the target locus (next to a PAM motif) and directs Cas9 to cut both DNA strands.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một loại vi khuẩn E. coli mang plasmid tái tổ hợp tổng hợp insulin người có thời gian thế hệ (chu kỳ phân đôi) là 20 phút ở điều kiện tối ưu. Nếu bắt đầu nuôi cấy từ 1000 tế bào vi khuẩn đã chọn lọc, sau 2 giờ nuôi cấy liên tục sẽ tạo thành bao nhiêu nghìn tế bào vi khuẩn (ví dụ 64000 tế bào thì nhập 64)?',
        en: 'Recombinant E. coli divides every 20 minutes under optimal fermentation. Starting from 1,000 selected cells, how many THOUSAND cells exist after 2 hours of exponential growth (e.g., enter 64 for 64,000)?',
      },
      accept: ['64'],
      unitHint: { vi: 'nghìn tế bào', en: 'thousand cells' },
      explain: {
        vi: '2 giờ = 120 phút → số lần phân chia n = 120 / 20 = 6 lần. Số tế bào = 1000 × 2⁶ = 1000 × 64 = 64.000 tế bào (tức 64 nghìn tế bào).',
        en: '2 hours = 120 min → 120 / 20 = 6 divisions → 1,000 × 2⁶ = 64,000 cells (64 thousand).',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một phân tử DNA tái tổ hợp chứa cDNA của gene insulin người được biểu hiện trong E. coli. Nếu trong vùng mã hóa của cDNA này chỉ có 1 đoạn ngắn (153 cặp nucleotide tính cả mã mở đầu và 1 mã kết thúc), số amino acid có trong chuỗi polypeptide hoàn chỉnh do E. coli tổng hợp (sau khi cắt bỏ amino acid mở đầu) là bao nhiêu?',
        en: 'A recombinant cDNA coding sequence in E. coli is 153 base pairs long (including one start codon and one stop codon). After removing the initiating fMet, how many amino acids remain in the polypeptide?',
      },
      options: {
        vi: ['50 amino acid', '49 amino acid', '51 amino acid', '150 amino acid'],
        en: ['50 amino acids', '49 amino acids', '51 amino acids', '150 amino acids'],
      },
      answer: 1,
      explain: {
        vi: '153 bp tương ứng 153 ribonucleotide trên mRNA = 153/3 = 51 bộ ba. Trừ 1 mã kết thúc (không mã hóa aa) và 1 aa mở đầu (fMet bị cắt bỏ) → còn 51 - 2 = 49 amino acid.',
        en: '153 bp → 51 codons. Minus 1 stop codon (non-coding) and 1 cleaved initiator fMet = 51 − 2 = 49 amino acids.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Thiết kế thí nghiệm', en: 'Advanced • Experimental Design' },
      q: {
        vi: 'Một nhà sinh học phân tử cắt plasmid vector có đầu bằng (blunt ends) và nối với đoạn gene đích cũng có đầu bằng, sau đó ủ với DNA ligase. Hiện tượng nào sau đây là nhược điểm lớn nhất của phương pháp nối đầu bằng so với nối đầu dính (sticky ends)?',
        en: 'A researcher digests both plasmid and insert with a blunt-end restriction enzyme before ligation. What is the major disadvantage of blunt-end ligation compared to sticky-end ligation?',
      },
      options: {
        vi: ['DNA ligase hoàn toàn không nối được đầu bằng', 'Hiệu suất nối rất thấp vì không có liên kết hydrogengen bổ sung tạm thời giữ hai đầu gần nhau, đồng thời plasmid dễ tự đóng vòng và gene dễ lắp ngược chiều', 'Đầu bằng làm thay đổi mã di truyền thành mã bộ tư', 'Vi khuẩn E. coli không hấp thu được plasmid tạo từ đầu bằng'],
        en: ['DNA ligase cannot join blunt ends at all', 'Much lower ligation efficiency (no transient H-bonding between overhangs), plus high plasmid self-circularization and random insert orientation', 'Blunt ends convert triplet codons to quadruplets', 'E. coli cannot uptake blunt-ligated plasmids'],
      },
      answer: 1,
      explain: {
        vi: 'Đầu dính tự bắt cặp bổ sung bằng liên kết H tạm thời giúp giữ đúng vị trí cho ligase nối hiệu quả gấp hàng chục lần, còn đầu bằng vừa thiếu lực giữ tạm vừa dễ đóng vòng rỗng và lắp đảo chiều.',
        en: 'Sticky ends transiently anneal via H-bonds, boosting ligase efficiency dramatically, whereas blunt ends ligate inefficiently and allow random orientation and self-ligation.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một trình tự cắt giới hạn đặc hiệu của enzyme NotI dài 8 cặp nucleotide (5\'-GCGGCCGC-3\'). Giả sử một hệ gene vi khuẩn có phân bố 4 loại nucleotide A, T, G, C hoàn toàn ngẫu nhiên và bằng nhau (mỗi loại chiếm xác suất 1/4 = 0,25). Theo xác suất lý thuyết, trung bình cứ khoảng bao nhiêu nghìn cặp nucleotide (kb, làm tròn đến 1 chữ số thập phân) thì bắt gặp một vị trí cắt của NotI?',
        en: 'The restriction enzyme NotI recognizes an 8-bp sequence (5\'-GCGGCCGC-3\'). Assuming a random genome with equal nucleotide frequencies (0.25 each), on average how many kilobase pairs (kb, rounded to 1 decimal) occur between consecutive NotI sites?',
      },
      accept: ['65.5', '65,5', '65.54'],
      tolerance: 0.2,
      unitHint: { vi: 'kb', en: 'kb' },
      explain: {
        vi: 'Xác suất gặp đúng 1 trình tự dài 8 bp ngẫu nhiên = (1/4)⁸ = 1 / 4⁸ = 1 / 65.536. Vậy trung bình cứ 65.536 bp ≈ 65,5 kb sẽ xuất hiện 1 điểm cắt NotI (rất hiếm nên dùng tách các mảnh DNA cực lớn!).',
        en: 'Probability of a specific 8-bp motif = (1/4)⁸ = 1 / 65,536 → average spacing = 65,536 bp ≈ 65.5 kb.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Một phòng thí nghiệm dùng kỹ thuật PCR khuếch đại một đoạn gene 800 bp từ DNA khuôn mẫu dài 10.000 bp (bắt đầu từ 1 phân tử DNA mạch kép ban đầu). Phân tích số lượng bản sao sau 3 chu kỳ PCR đầu tiên — bước nào SAI?',
        en: 'PCR amplifies an 800 bp target from a single 10,000 bp dsDNA template molecule. Analyze the products over the first 3 cycles. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Sau chu kỳ 1, tạo 2 phân tử DNA lai mới (gồm 1 mạch khuôn dài gốc và 1 mạch tổng hợp mới kết thúc ở đầu mồi bên kia).',
          'Bước 2: Sau chu kỳ 2, có 4 phân tử mạch kép; trong đó vẫn CHƯA có phân tử nào dài đúng 800 bp ở cả 2 mạch (chỉ mới có 2 mạch đơn dài đúng 800 bp).',
          'Bước 3: Từ sau chu kỳ 3 mới bắt đầu xuất hiện 2 phân tử DNA mạch kép có chiều dài chính xác đúng bằng 800 bp.',
          'Bước 4: Sau 5 chu kỳ, tất cả 32 phân tử DNA mạch kép đều là các phân tử dài chuẩn xác đúng 800 bp.',
        ],
        en: [
          'Step 1: After Cycle 1, 2 hybrid dsDNA molecules exist (one original long template strand + one primer-initiated overhang strand).',
          'Step 2: After Cycle 2, among 4 dsDNA molecules, NONE has both strands exactly 800 bp yet (only 2 single strands are 800 nt).',
          'Step 3: Cycle 3 is the first cycle to produce 2 exact-length 800 bp dsDNA target molecules.',
          'Step 4: After 5 cycles, all 32 dsDNA molecules are exact-length 800 bp fragments.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Hai mạch khuôn dài 10.000 bp gốc vẫn tồn tại mãi và qua mỗi chu kỳ vẫn sinh ra thêm 2 phân tử "lệch đầu dài" (sau n chu kỳ luôn có 2n phân tử dài quá khổ và 2 phân tử gốc lai). Sau 5 chu kỳ có 32 phân tử thì chỉ có 32 - 2×5 = 22 phân tử dài đúng chuẩn 800 bp!',
        en: 'Step 4 is wrong! Original long templates persist and generate 2 new overhang hybrids every cycle (total 2n long molecules after n cycles). After 5 cycles: 32 − 2(5) = 22 exact 800 bp dsDNA molecules.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh học phân tử', en: 'Advanced • Molecular Biology' },
      q: {
        vi: 'Khi sản xuất protein có cấu trúc phức tạp của người (ví dụ các kháng thể đơn dòng hoặc yếu tố đông máu VIII cần gắn thêm chuỗi đường — glycosyl hóa — và tạo nhiều cầu nối disulfide để gấp cuộn chuẩn 3D), vì sao vi khuẩn E. coli KHÔNG phù hợp bằng tế bào nấm men hoặc tế bào động vật có vú (như tế bào CHO)?',
        en: 'For complex human therapeutic proteins (like monoclonal antibodies or clotting Factor VIII requiring N-glycosylation and intricate disulfide folding), why are CHO mammalian cells preferred over E. coli?',
      },
      options: {
        vi: ['Vì E. coli không có lưới nội chất và bộ máy Golgi để thực hiện biến đổi sau dịch mã (glycosyl hóa, gấp cuộn cầu disulfide đặc hiệu của SV nhân thực)', 'Vì E. coli không có ribosome', 'Vì E. coli chỉ có 1 NST vòng nên không dịch mã được protein lớn hơn 10 kDa', 'Vì E. coli tiêu diệt tất cả kháng thể bằng enzyme restrictase'],
        en: ['E. coli lacks the ER and Golgi machinery needed for eukaryotic post-translational modifications like proper glycosylation and disulfide-assisted folding', 'E. coli lacks ribosomes', 'E. coli cannot translate proteins larger than 10 kDa', 'E. coli digests all antibodies with restriction enzymes'],
      },
      answer: 0,
      explain: {
        vi: 'Vi khuẩn nhân sơ không có hệ nội màng (lưới nội chất hạt, bộ máy Golgi) nên thiếu khả năng glycosyl hóa và gấp cuộn phức tạp; protein người thường kết tụ thành thể vùi không hoạt tính trong E. coli.',
        en: 'Prokaryotes lack ER/Golgi secretory organelles for mammalian glycosylation and complex chaperone/disulfide folding, often forming insoluble inclusion bodies instead.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Để phân biệt một đoạn plasmid rỗng tự đóng vòng (không mang gene chèn) với plasmid tái tổ hợp có mang đoạn gene chèn dài 1200 bp khi chạy điện di (chưa cắt lại bằng enzyme), nhà khoa học thường xử lý enzyme phosphatase kiềm (alkaline phosphatase — loại bỏ nhóm phosphate đầu 5\') lên plasmid vector ĐÃ CẮT trước khi nối với gene chèn. Tác dụng của bước này là gì?',
        en: 'Before ligating a phosphorylated PCR insert into a single-enzyme-cut plasmid, researchers often treat the cut vector with alkaline phosphatase (removing 5\'-phosphates). Why?',
      },
      options: {
        vi: ['Ngăn plasmid vector tự đóng vòng lại với chính nó (vì DNA ligase cần ít nhất 1 đầu 5\'-phosphate do đoạn gene chèn cung cấp mới nối được)', 'Tăng tốc độ phiên mã của RNA polymerase gấp 10 lần', 'Giúp phá hủy toàn bộ đoạn gene chèn 1200 bp', 'Đổi vị trí cắt EcoRI thành BamHI'],
        en: ['Prevents vector self-circularization, since DNA ligase requires the 5\'-phosphates supplied by the insert to seal each nick', 'Speeds up transcription 10-fold', 'Destroys the 1,200 bp insert', 'Converts EcoRI sites into BamHI sites'],
      },
      answer: 0,
      explain: {
        vi: 'DNA ligase chỉ nối được khi một đầu có nhóm 3\'-OH và đầu kia có 5\'-phosphate. Khi vector bị khử phosphate ở cả hai đầu 5\', hai đầu của vector không thể tự nối lại với nhau mà BẮT BUỘC phải nối với đoạn insert mang 5\'-phosphate!',
        en: 'Dephosphorylating the vector removes 5\'-phosphates so the vector cannot self-ligate; it can only ligate to an insert that supplies 5\'-phosphates.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một mẫu DNA chứa ban đầu 10 phân tử DNA mạch kép dài 5000 bp, chứa đoạn gene đích 600 bp ở giữa. Thực hiện phản ứng PCR đúng 8 chu kỳ với hiệu suất 100%. Biết sau n chu kỳ, số phân tử DNA mạch kép có chiều dài CHUẨN ĐÚNG 600 bp (không tính các phân tử dài quá khổ) bằng N₀ × (2ⁿ - 2n). Tính số phân tử DNA chuẩn 600 bp thu được sau 8 chu kỳ?',
        en: 'Starting with 10 dsDNA template molecules, 8 cycles of 100%-efficient PCR amplify an internal 600 bp target. Using the exact formula N₀ × (2ⁿ − 2n), how many EXACT-LENGTH 600 bp dsDNA molecules exist after 8 cycles?',
      },
      accept: ['2400'],
      unitHint: { vi: 'phân tử', en: 'molecules' },
      explain: {
        vi: 'Với N₀ = 10 và n = 8: 2⁸ = 256; 2n = 16. Số phân tử chuẩn xác 600 bp = 10 × (256 - 16) = 10 × 240 = 2400 phân tử.',
        en: 'For N₀ = 10 and n = 8: 10 × (2⁸ − 2×8) = 10 × (256 − 16) = 2,400 exact target dsDNA molecules.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sàng lọc', en: 'Advanced • Screening' },
      q: {
        vi: 'Một gene tái tổ hợp (được chuyển từ cây chịu mặn vào cây lúa qua Agrobacterium) đã hợp nhất thành công vào NST tế bào lúa, nhưng khi kiểm tra cây lúa chuyển gene T0 lại KHÔNG thấy protein chịu mặn được tổng hợp dù trình tự mã hóa của gene nguyên vẹn không đột biến. Giả thuyết hợp lý nhất giải thích hiện tượng này là:',
        en: 'A salt-tolerance transgene integrated intact into rice chromosomes without sequence mutations, yet no protein is detected in the transgenic plant. What is the most plausible molecular explanation?',
      },
      options: {
        vi: ['Gene chèn bị tích hợp vào vùng dị nhiễm sắc (heterochromatin) đóng xoắn chặt hoặc bị methyl hóa promoter gây "câm lặng gene" (gene silencing)', 'Vì cây lúa không có ribosome để dịch mã', 'Vì DNA của cây lúa chứa uracil', 'Vì gene bị mất trong quá trình quang hợp'],
        en: ['Position effect / epigenetic gene silencing: the transgene integrated into tightly condensed heterochromatin or underwent promoter DNA methylation', 'Rice lacks ribosomes', 'Rice DNA uses uracil', 'Photosynthesis digested the gene'],
      },
      answer: 0,
      explain: {
        vi: 'Trong chuyển gene thực vật ngẫu nhiên, vị trí gắn vào NST (position effect) rất quan trọng: nếu rơi vào vùng dị nhiễm sắc cô đặc hoặc bị kích hoạt methyl hóa DNA/siRNA, gene vẫn nguyên vẹn nhưng bị khóa phiên mã hoàn toàn.',
        en: 'Random T-DNA integration into condensed heterochromatin or trigger of promoter methylation/RNAi often silences intact transgenes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Y học chính xác', en: 'Advanced • Gene Therapy' },
      q: {
        vi: 'Trong liệu pháp gene (gene therapy) điều trị bệnh suy giảm miễn dịch kết hợp trầm trọng (SCID) cho trẻ em, các bác sĩ rút tế bào gốc tủy xương của chính bệnh nhân, dùng vector retrovirus mang bản sao bình thường của gene ADA đưa vào tế bào gốc trong ống nghiệm rồi truyền ngược trở lại cơ thể trẻ. Phương pháp này gọi là gì và có ưu điểm cốt lõi nào?',
        en: 'To treat ADA-SCID, doctors harvest a patient\'s bone marrow stem cells, transduce a functional ADA gene ex vivo using a vector, and reinfuse the corrected cells. What is the key immunological advantage of this autologous ex vivo approach?',
      },
      options: {
        vi: ['Liệu pháp gene ngoài cơ thể (ex vivo) tự thân — tránh hoàn toàn nguy cơ thải ghép miễn dịch so với ghép tủy từ người hiến lạ', 'Chỉnh sửa thẳng giao tử để thay đổi cả thế hệ tương lai', 'Biến tế bào tủy xương thành vi khuẩn E. coli', 'Không cần bất kỳ thể truyền nào để đưa gene vào nhân'],
        en: ['Autologous ex vivo gene therapy — eliminates graft-versus-host immune rejection associated with allogeneic donor transplants', 'Edits germline gametes for future generations', 'Turns marrow cells into E. coli', 'Requires no vector to enter the nucleus'],
      },
      answer: 0,
      explain: {
        vi: 'Dùng chính tế bào gốc tự thân của bệnh nhân sửa gene bên ngoài cơ thể (ex vivo) rồi truyền lại giúp hệ miễn dịch nhận diện là tế bào của bản thân, không bị đào thải.',
        en: 'Correcting the patient\'s own stem cells ex vivo avoids donor-matching delays and immune rejection.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Chuyển gene', en: 'Advanced • Transgenics' },
      q: {
        vi: 'Khi tạo cây chuyển gene bằng vector Ti-plasmid của Agrobacterium tumefaciens, ngoài gene cần chuyển và gene chọn lọc, các nhà khoa học BẮT BUỘC phải cắt bỏ những gene nào trên vùng T-DNA tự nhiên của plasmid Ti?',
        en: 'When disarming a wild-type Agrobacterium Ti plasmid for plant engineering, which native T-DNA genes MUST be deleted?',
      },
      options: {
        vi: ['Các gene tổng hợp auxin/cytokinin quá mức (oncogenes gây khối u rễ/thân cây) và gene tổng hợp opine không cần thiết', 'Trình tự biên trái (LB) và biên phải (RB) của vùng T-DNA', 'Các gene vir trên plasmid hỗ trợ chuyển T-DNA', 'Điểm khởi đầu nhân đôi ori trong vi khuẩn'],
        en: ['Tumor-inducing oncogenes (auxin/cytokinin overproduction) and opine-synthesis genes', 'Left Border (LB) and Right Border (RB) repeats flanking T-DNA', 'virulence (vir) genes assisting DNA transfer', 'Bacterial origin of replication (ori)'],
      },
      answer: 0,
      explain: {
        vi: 'Phải giữ nguyên 2 đầu biên LB/RB và vùng vir để còn chuyển được T-DNA, đồng thời xóa bỏ các gene gây khối u (oncogenes) để tế bào thực vật chuyển gene có thể tái sinh thành cây bình thường khỏe mạnh.',
        en: 'LB/RB borders and vir genes are essential for T-DNA transfer, whereas tumor-inducing hormone genes must be removed ("disarmed") so transformed cells regenerate into normal plants.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Nếu thiết kế đoạn gene đích ghép vào giữa Operon Lac của vi khuẩn E. coli (thay thế vị trí của các gene Z, Y, A) mà vẫn giữ nguyên gene điều hòa R, vùng P và vùng O, muốn vi khuẩn chỉ bắt đầu tổng hợp protein tái tổ hợp khi đạt mật độ tế bào cực cao (để tránh protein lạ gây độc làm chậm sinh trưởng ở pha đầu), kỹ thuật viên chỉ cần thao tác đơn giản nào trong nồi lên men?',
        en: 'When a target gene replaces lacZYA under control of the lac Promoter/Operator and lacI repressor, how can engineers delay protein synthesis until bacteria reach high culture density?',
      },
      options: {
        vi: ['Nuôi lớn vi khuẩn trong môi trường không có lactose (gene bị khóa bởi repressor), sau đó khi đạt mật độ cao mới bổ sung chất cảm ứng IPTG hoặc lactose để bật phiên mã đồng loạt', 'Tăng nhiệt độ lên 95°C ngay từ đầu', 'Bổ sung kháng sinh diệt hết vi khuẩn trước khi nuôi', 'Cắt bỏ vùng P (Promoter)'],
        en: ['Grow cells to high density without inducer (repressed), then add IPTG or lactose to turn on transcription synchronously', 'Heat the fermenter to 95°C from the start', 'Add bacteriocidal antibiotics at inoculation', 'Delete the Promoter region P'],
      },
      answer: 0,
      explain: {
        vi: 'Lợi dụng cơ chế cảm ứng của Operon Lac: giữ trạng thái TẮT bằng chất ức chế cho tới khi sinh khối vi khuẩn thật đông rồi mới thêm IPTG (chất tương đồng lactose không bị phân hủy) để BẬT sản xuất ồ ạt.',
        en: 'Using inducible lac control keeps expression OFF during biomass buildup and switches it ON simultaneously by adding IPTG (a non-metabolizable lactose analog).',
      },
    },
  ],

  // =========================================================================
  // L3_2: ỨNG DỤNG CÔNG NGHỆ GENE (Y DƯỢC, NÔNG NGHIỆP, CÔNG NGHIỆP) — 40 CÂU
  // =========================================================================
  l3_2: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Nhận biết', en: 'Practical • Recall' },
      q: {
        vi: 'Thành tựu y dược đầu tiên và nổi tiếng nhất ứng dụng công nghệ DNA tái tổ hợp trên vi khuẩn E. coli để điều trị bệnh đái tháo đường (tiểu đường) là sản xuất chất nào?',
        en: 'What was the first famous human therapeutic produced by recombinant E. coli to treat diabetes?',
      },
      options: {
        vi: ['Kháng sinh Penicillin', 'Insulin người tái tổ hợp', 'Vitamin C tổng hợp', 'Hemoglobin động vật'],
        en: ['Penicillin', 'Recombinant human insulin', 'Synthetic vitamin C', 'Animal hemoglobin'],
      },
      answer: 1,
      explain: {
        vi: 'Insulin người tái tổ hợp (Humulin) được thương mại hóa năm 1982, thay thế insulin chiết từ tụy lợn/bò vốn đắt đỏ và dễ gây dị ứng.',
        en: 'Recombinant human insulin (approved 1982) replaced costly, allergenic pig/cow pancreas extracts.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Nhận biết', en: 'Practical • Recall' },
      q: {
        vi: 'Giống "Gạo vàng" (Golden Rice) mang gene chuyển tổng hợp β-carotene nhằm giúp cơ thể người chuyển hóa thành loại vitamin thiết yếu nào?',
        en: 'Golden Rice is engineered to synthesize β-carotene in the grain endosperm as a precursor for which essential vitamin?',
      },
      options: {
        vi: ['Vitamin C', 'Vitamin A (phòng chống bệnh khô mắt, mù lòa)', 'Vitamin D', 'Vitamin B12'],
        en: ['Vitamin C', 'Vitamin A (preventing xerophthalmia and childhood blindness)', 'Vitamin D', 'Vitamin B12'],
      },
      answer: 1,
      explain: {
        vi: 'β-carotene (tiền chất vitamin A) tạo màu vàng đặc trưng cho hạt gạo và giúp phòng chống thiếu vitamin A gây khô mắt, suy giảm miễn dịch ở trẻ em.',
        en: 'β-carotene is converted by the human body into Vitamin A, combating childhood blindness and immune deficiency.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Nhận biết', en: 'Practical • Recall' },
      q: {
        vi: 'Cây bông Bt và ngô Bt mang gene lấy từ loài sinh vật nào giúp cây tự tạo protein độc tiêu diệt sâu đục thân?',
        en: 'Bt cotton and Bt corn carry an insecticidal crystal-protein gene originally isolated from which organism?',
      },
      options: {
        vi: ['Nấm men bia', 'Vi khuẩn đất Bacillus thuringiensis', 'Tảo lục đơn bào', 'Cây thông đỏ'],
        en: ['Baker\'s yeast', 'Soil bacterium Bacillus thuringiensis', 'Unicellular green algae', 'Pacific yew tree'],
      },
      answer: 1,
      explain: {
        vi: 'Gene Cry từ vi khuẩn Bacillus thuringiensis mã hóa protein tinh thể độc chỉ tác động đặc hiệu lên ruột kiềm của sâu non bộ Cánh vảy, an toàn cho người và gia súc.',
        en: 'Cry genes from Bacillus thuringiensis encode proteins toxic specifically to target insect larvae while harmless to humans.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Nhận biết', en: 'Practical • Recall' },
      q: {
        vi: 'Việc tạo ra các giống cừu, dê hoặc bò chuyển gene tiết các loại protein dược phẩm quý của người vào bộ phận nào giúp thu hoạch sản phẩm liên tục mà không cần giết mổ con vật?',
        en: 'In "pharming" with transgenic goats, sheep, or cows, where are human therapeutic proteins targeted to be secreted for continuous, non-lethal harvesting?',
      },
      options: {
        vi: ['Trong tế bào sừng và móng', 'Trong tuyến sữa (thu qua sữa vắt hàng ngày)', 'Trong tủy xương đùi', 'Trong men răng'],
        en: ['Horns and hooves', 'Mammary glands (harvested continuously in milk)', 'Bone marrow', 'Tooth enamel'],
      },
      answer: 1,
      explain: {
        vi: 'Gắn gene người sau promoter đặc hiệu tuyến sữa (như promoter β-casein) giúp protein quý được tiết thẳng ra sữa với số lượng lớn và dễ tinh chế.',
        en: 'Driving transgenes with mammary-specific promoters secretes complex human proteins directly into milk for easy purification.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Vaccine tái tổ hợp thế hệ mới (ví dụ vaccine phòng viêm gan B sản xuất bằng nấm men chuyển gene) có ưu điểm an toàn vượt trội nào so với vaccine truyền thống dùng virus sống giảm độc lực?',
        en: 'Why are recombinant subunit vaccines (like the Hepatitis B vaccine grown in engineered yeast) notably safer than live-attenuated whole-pathogen vaccines?',
      },
      options: {
        vi: ['Chứa toàn bộ virus sống khỏe mạnh', 'Chỉ chứa một đoạn protein kháng nguyên bề mặt tinh khiết nên KHÔNG bao giờ có nguy cơ virus phục hồi độc lực gây bệnh', 'Không kích thích hệ miễn dịch tạo kháng thể', 'Phải tiêm mỗi ngày một lần'],
        en: ['They contain live virulent virus', 'They contain only purified harmless surface antigen proteins, eliminating any risk of pathogen reversion to virulence', 'They trigger no antibodies', 'They require daily injections'],
      },
      answer: 1,
      explain: {
        vi: 'Vaccine tái tổ hợp chỉ biểu hiện protein vỏ ngoài (kháng nguyên kích thích miễn dịch) mà không chứa vật chất di truyền gây nhiễm của mầm bệnh.',
        en: 'Subunit vaccines present only non-infectious viral surface antigens without viral genetic material, so they cannot cause infection.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Trong lĩnh vực bảo vệ môi trường công nghiệp, các nhà khoa học đã chuyển gene tạo ra chủng vi khuẩn Pseudomonas biến đổi gene có khả năng hữu ích gì?',
        en: 'In environmental bioremediation, genetically engineered Pseudomonas strains have been developed primarily to:',
      },
      options: {
        vi: ['Phát sáng ban đêm thay đèn đường', 'Phân hủy nhanh các hydrocacbon trong dầu mỏ để xử lý sự cố tràn dầu trên biển và đất ô nhiễm', 'Tạo ra nhựa tổng hợp', 'Biến nước ngọt thành nước biển mặn'],
        en: ['Replace street lights with bioluminescence', 'Rapidly degrade petroleum hydrocarbons to clean up marine oil spills and contaminated soil', 'Synthesize plastic bags', 'Turn freshwater into seawater'],
      },
      answer: 1,
      explain: {
        vi: 'Chủng vi khuẩn mang các plasmid phân hủy đa thành phần dầu thô (chủ yếu do Ananda Chakrabarty nghiên cứu) giúp làm sạch sinh học (bioremediation) hiệu quả.',
        en: 'Engineered oil-eating Pseudomonas strains carry multi-plasmid pathways that break down crude oil hydrocarbons during spill cleanup.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Thuật ngữ "Sinh vật biến đổi gene" (GMO — Genetically Modified Organism) dùng để chỉ sinh vật nào?',
        en: 'What does the term GMO (Genetically Modified Organism) refer to?',
      },
      options: {
        vi: ['Sinh vật có hệ gene đã được biến đổi phù hợp với lợi ích con người bằng công nghệ gene', 'Bất kỳ sinh vật nào bị cháy nắng ngoài trời', 'Sinh vật được tạo ra bằng cách ghép cành cây ăn quả thông thường', 'Sinh vật hóa thạch hàng triệu năm'],
        en: ['An organism whose genetic material has been deliberately altered using genetic engineering techniques', 'Any sunburned organism', 'Conventional grafted fruit trees', 'Million-year-old fossils'],
      },
      answer: 0,
      explain: {
        vi: 'GMO là sinh vật có hệ gene đã bị biến đổi nhân tạo (thêm gene mới từ loài khác, làm bất hoạt hoặc chỉnh sửa gene có sẵn) bằng công nghệ sinh học phân tử.',
        en: 'A GMO is an organism whose genome has been modified via recombinant DNA or genome-editing technologies.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Cá hồi biến đổi gene (chuyển gene hormone sinh trưởng từ cá hồi Chinook kết hợp promoter nhạy cảm lạnh từ cá bơn) có lợi thế kinh tế nào trong nuôi trồng thủy sản?',
        en: 'AquAdvantage transgenic Atlantic salmon (carrying a Chinook salmon growth hormone gene under an antifreeze-protein promoter) offers what aquaculture advantage?',
      },
      options: {
        vi: ['Phát triển nhanh gấp đôi, đạt kích thước thương phẩm trong thời gian ngắn hơn và tiêu tốn ít thức ăn hơn', 'Sống được hoàn toàn trên cạn không cần nước', 'Có màu lông trắng giống cừu', 'Không có xương sống'],
        en: ['Grows roughly twice as fast to market size while consuming less feed overall', 'Lives completely on dry land', 'Grows white sheep wool', 'Lacks a backbone'],
      },
      answer: 0,
      explain: {
        vi: 'Gene hormone sinh trưởng hoạt động liên tục quanh năm (kể cả mùa lạnh) giúp cá lớn nhanh gấp đôi, rút ngắn chu kỳ nuôi thương phẩm.',
        en: 'Year-round expression of growth hormone halves the time needed for salmon to reach market weight.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Tại sao việc trồng cây bông Bt kháng sâu giúp bảo vệ sức khỏe nông dân và đa dạng sinh học côn trùng có ích xung quanh ruộng?',
        en: 'How can Bt crops help protect farmworker health and beneficial insects in surrounding ecosystems?',
      },
      options: {
        vi: ['Vì cây Bt tiêu diệt toàn bộ chim và ếch nhái', 'Vì giảm mạnh số lần phun thuốc trừ sâu hóa học độc hại phổ rộng ra môi trường', 'Vì cây Bt không cần quang hợp', 'Vì sâu hại tự động biến thành ong mật'],
        en: ['Bt crops kill all birds and frogs', 'By drastically reducing broad-spectrum chemical insecticide spraying', 'Bt crops need no photosynthesis', 'Pests turn into honeybees'],
      },
      answer: 1,
      explain: {
        vi: 'Thuốc trừ sâu hóa học phổ rộng giết chết cả thiên địch và gây ngộ độc cho nông dân; cây Bt nhắm trúng đích sâu ăn lá/đục thân nên giảm hẳn thuốc hóa học.',
        en: 'Broad-spectrum chemical sprays harm farmworkers and non-target pollinators/predators, whereas Bt crops curb chemical pesticide usage.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Trong công nghệ thực phẩm (như sản xuất phô mai), enzyme chymosin (rennin) trước đây phải lấy từ dạ dày bê non, nay được sản xuất hàng loạt bằng vi sinh vật chuyển gene nhằm mục đích gì?',
        en: 'In cheese manufacturing, chymosin (rennet) was historically extracted from calf stomachs; today it is produced via genetically engineered microbes. Why?',
      },
      options: {
        vi: ['Đạt độ tinh khiết cao, ổn định nguồn cung, giá rẻ và thân thiện với đạo đức/ăn chay hơn so với giết mổ bê con', 'Làm phô mai có màu xanh dương phát sáng', 'Để thay thế hoàn toàn sữa bò bằng nước lã', 'Làm cho phô mai không thể tiêu hóa được'],
        en: ['Higher purity, consistent low-cost supply, and avoiding slaughter of young calves', 'Turns cheese neon blue', 'Replaces milk with plain water', 'Makes cheese indigestible'],
      },
      answer: 0,
      explain: {
        vi: 'Chymosin tái tổ hợp sản xuất từ nấm men/nấm sợi chuyển gene hiện chiếm phần lớn sản lượng sản xuất phô mai toàn cầu nhờ sạch, đồng nhất và nhân đạo.',
        en: 'Microbial fermentation-produced chymosin provides pure, consistent curdling enzyme without relying on calf slaughter.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong việc tạo giống cây trồng biến đổi gene chịu hạn, chịu mặn tốt (như lúa chuyển gene chịu mặn), các nhà khoa học thường chuyển những loại gene nào vào cây?',
        en: 'To engineer crops with improved drought and salinity tolerance, scientists typically introduce genes encoding:',
      },
      options: {
        vi: ['Các gene điều hòa áp suất thẩm thấu (tổng hợp proline, trehalose, bơm ion Na⁺/H⁺ vào không bào) và yếu tố phiên mã đáp ứng stress', 'Gene mã hóa hemoglobin của máu người', 'Gene kích thích rụng toàn bộ lá ngay khi nảy mầm', 'Gene ức chế hoàn toàn sự hút nước của rễ'],
        en: ['Osmoprotectant pathways (proline/trehalose synthesis), vacuolar Na⁺/H⁺ antiporters, and stress-response transcription factors', 'Human blood hemoglobin', 'Genes causing immediate leaf drop at germination', 'Genes blocking root water uptake'],
      },
      answer: 0,
      explain: {
        vi: 'Các bơm ion Na⁺/H⁺ cô lập muối vào không bào và chất thẩm thấu proline giúp tế bào thực vật giữ nước, bảo vệ protein khỏi bị mất nước khi gặp hạn mặn.',
        en: 'Vacuolar Na⁺/H⁺ antiporters sequester toxic sodium away from cytoplasm while osmoprotectants stabilize proteins and water retention.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trước khi công nghệ gene ra đời, hormone tăng trưởng người (hGH) dùng trị bệnh lùn tuyến yên ở trẻ em phải chiết từ tuyến yên người đã mất, vừa cực kỳ khan hiếm vừa có nguy cơ lây bệnh thoái hóa não Creutzfeldt-Jakob. Việc chuyển gene hGH vào E. coli giải quyết triệt để vấn đề gì?',
        en: 'Before recombinant DNA, human growth hormone (hGH) for treating pituitary dwarfism had to be extracted from human cadaver pituitaries, risking fatal Creutzfeldt-Jakob prion transmission. How did recombinant hGH solve this?',
      },
      options: {
        vi: ['Cung cấp nguồn hGH tinh khiết tuyệt đối, vô tận, giá hạ và loại bỏ 100% nguy cơ lây nhiễm mầm bệnh từ mô người hiến', 'Làm cho trẻ em không cần ngủ vẫn lớn', 'Giúp tuyến yên tự mọc lại bên ngoài cơ thể', 'Thay thế hormone tăng trưởng bằng đường glucose'],
        en: ['Provided an abundant, pure, affordable supply completely free of cadaver-derived infectious prions or viruses', 'Eliminated the need for sleep', 'Regrew pituitaries externally', 'Replaced hGH with glucose'],
      },
      answer: 0,
      explain: {
        vi: 'Sản xuất trong nồi lên men vi khuẩn cô lập hoàn toàn khỏi nguy cơ lây nhiễm virus/prion từ xác người, đồng thời hạ giá thành điều trị.',
        en: 'Fermentation-derived hGH eliminates biological contamination risks from human tissue while scaling supply.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một bài thuyết trình về ứng dụng và an toàn sinh học của cây trồng biến đổi gene (GMO) nêu ra 4 luận điểm sau. Tìm luận điểm SAI khoa học:',
        en: 'A student presentation lists 4 claims about GMO applications and biosafety. Identify the scientifically FLAWED claim:',
      },
      steps: {
        vi: [
          'Bước 1: Cây ngô Bt sản xuất protein độc tố tinh thể Cry chỉ hoạt hóa trong môi trường ruột kiềm (pH cao) của một số loài sâu hại.',
          'Bước 2: Môi trường dạ dày của người có tính acid mạnh (pH ~2) và enzyme tiêu hóa phân giải protein Bt giống như protein thịt/đậu thông thường.',
          'Bước 3: Việc trồng độc canh 100% cây Bt liên tục không có "vùng đệm cây không Bt" có thể làm sâu hại tiến hóa tính kháng Bt nhanh hơn.',
          'Bước 4: Khi con người ăn hạt ngô hoặc đậu tương biến đổi gene, các gene chuyển từ thực phẩm sẽ tự động chui vào nhân tế bào người làm biến đổi bộ NST của người.',
        ],
        en: [
          'Step 1: Bt Cry toxins activate only in the alkaline gut (high pH) of susceptible insect larvae.',
          'Step 2: Human stomach acid (pH ~2) and digestive proteases break down Bt proteins just like ordinary dietary proteins.',
          'Step 3: Planting 100% Bt monocultures without non-Bt "refuge" strips accelerates evolution of Bt-resistant pests.',
          'Step 4: Eating GMO corn or soy causes foreign transgenes in food to automatically integrate into human chromosomes and alter our genome.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai hoàn toàn! Mọi DNA trong thức ăn tự nhiên hay GMO đều bị enzyme tiêu hóa (nuclease) cắt thành nucleotide đơn lẻ hấp thụ bình thường, không bao giờ tự nhập vào NST người.',
        en: 'Step 4 is a myth! Digestive nucleases break down all dietary DNA (GMO or non-GMO) into nucleotides; food genes do not integrate into human chromosomes.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Chiến lược trồng "dải cây trú ẩn không Bt" (refuge strategy — chừa lại khoảng 10–20% diện tích trồng cây thường xen kẽ cạnh ruộng cây Bt) có vai trò sinh thái tiến hóa gì?',
        en: 'Why do agricultural regulators mandate planting non-Bt "refuge" strips alongside Bt crop fields?',
      },
      options: {
        vi: ['Duy trì quần thể sâu nhạy cảm với Bt để chúng giao phối với những cá thể sâu kháng đột biến hiếm gặp, làm loãng kiểu gene đồng hợp kháng và kéo dài hiệu lực cây Bt', 'Để dụ chim ăn sâu tới làm tổ', 'Để cây thường tự biến thành cây Bt qua gió', 'Để tăng sản lượng cỏ dại trên đồng'],
        en: ['Maintains a pool of Bt-susceptible insects to mate with rare resistant mutants, keeping resistance recessive alleles diluted in heterozygotes', 'Attracts birds to build nests', 'Converts conventional plants into Bt via wind', 'Boosts weed growth'],
      },
      answer: 0,
      explain: {
        vi: 'Nếu chỉ còn toàn sâu đột biến kháng (rr) giao phối với nhau, cả quần thể sẽ kháng Bt nhanh chóng. Dải cây trú ẩn cung cấp sâu nhạy cảm (RR) giao phối với rr tạo con dị hợp Rr (vẫn bị tiêu diệt bởi liều Bt cao).',
        en: 'Susceptible pests (RR) from refuges mate with rare resistant mutants (rr) to yield heterozygous Rr larvae that are still killed by high-dose Bt plants.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Vì sao khi sản xuất Gạo vàng (Golden Rice) thế hệ 1 và 2, người ta phải gắn gene tổng hợp tiền chất β-carotene (từ hoa thủy tiên/ngô và vi khuẩn Erwinia) dưới sự kiểm soát của promoter đặc hiệu NỘI NHŨ HẠT (glutelin) thay vì promoter hoạt động ở lá?',
        en: 'In engineering Golden Rice, why are the β-carotene pathway transgenes placed under an ENDOSPERM-specific promoter (like rice glutelin) rather than a leaf promoter?',
      },
      options: {
        vi: ['Vì lá lúa vốn đã tự tổng hợp rất nhiều β-carotene rồi; người dân chỉ ăn phần hạt gạo trắng (nội nhũ) sau xay xát vốn bình thường không biểu hiện con đường tạo carotenoid', 'Vì lá lúa không chứa DNA', 'Vì rễ lúa sẽ phát nổ nếu có β-carotene', 'Vì hạt gạo không có tế bào sống'],
        en: ['Rice leaves already make abundant β-carotene for photosynthesis; humans eat the milled white endosperm where the carotenoid pathway is normally turned off', 'Rice leaves lack DNA', 'Roots burst if β-carotene is present', 'Rice grains contain no cells'],
      },
      answer: 0,
      explain: {
        vi: 'Ở cây lúa bình thường, gene tạo β-carotene bật ở lá xanh nhưng tắt hoàn toàn ở nội nhũ hạt. Promoter đặc hiệu nội nhũ bật con đường này ngay trong phần hạt gạo ăn được.',
        en: 'Normal rice already makes carotenoids in green leaves; an endosperm-specific promoter switches the pathway on inside the edible milled grain.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong công nghiệp sản xuất nhiên liệu sinh học (bioethanol) từ phụ phẩm nông nghiệp (rơm rạ, bã mía giàu cellulose), công nghệ gene đóng góp trực tiếp bằng cách nào?',
        en: 'How does genetic engineering boost bioethanol production from agricultural waste like corn stover and rice straw?',
      },
      options: {
        vi: ['Chuyển gene tạo các chủng vi sinh vật (nấm men, vi khuẩn) biểu hiện hiệu quả enzyme cellulase bền nhiệt phân giải cellulose thành đường lên men thành cồn ethanol', 'Biến trực tiếp nước biển thành xăng dầu', 'Làm cây lúa không còn tạo rơm rạ', 'Thay thế ethanol bằng khí nitrogen'],
        en: ['Engineering microbes to overproduce thermostable cellulase enzymes and ferment both 5- and 6-carbon sugars from lignocellulose into ethanol', 'Converting seawater directly into gasoline', 'Eliminating straw from rice plants', 'Replacing ethanol with nitrogen gas'],
      },
      answer: 0,
      explain: {
        vi: 'Các enzyme cellulase/hemicellulase tái tổ hợp giá rẻ và nấm men cải biến di truyền lên men được cả đường pentose lẫn hexose giúp chuyển hóa phế phẩm thực vật thành nhiên liệu sạch.',
        en: 'Engineered cellulases and pentose-fermenting yeasts efficiently break down tough plant cell walls into fermentable sugars for bioethanol.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một giống bò sữa chuyển gene cho sản lượng 30 lít sữa mỗi ngày, trong sữa chứa hàm lượng protein dược phẩm tái tổ hợp (ví dụ antithrombin người) đạt 2 gam/lít. Nếu hiệu suất tinh chế thu hồi đạt 80%, sau 10 ngày vắt sữa từ 1 con bò này sẽ thu được bao nhiêu gam protein tinh khiết?',
        en: 'A transgenic dairy cow produces 30 liters of milk per day containing 2 g/L of recombinant human antithrombin. At 80% purification recovery, how many GRAMS of pure protein are harvested from this single cow over 10 days?',
      },
      accept: ['480'],
      unitHint: { vi: 'gam', en: 'g' },
      explain: {
        vi: 'Lượng protein thô trong 10 ngày = 30 lít/ngày × 10 ngày × 2 g/lít = 600 gam. Thu hồi với hiệu suất 80% = 600 × 0,8 = 480 gam protein tinh khiết.',
        en: 'Crude protein in 10 days = 30 × 10 × 2 = 600 g. At 80% recovery: 600 × 0.80 = 480 g pure protein.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong sản xuất insulin người tái tổ hợp ban đầu ở E. coli (phương pháp chuỗi A và chuỗi B riêng biệt), vì sao người ta không chuyển thẳng 1 gene mã hóa chuỗi proinsulin rồi tự gập như ở tế bào β tuyến tụy?',
        en: 'In the original Genentech recombinant insulin process in E. coli, why were the insulin A-chain and B-chain engineered in two separate E. coli cultures and chemically joined afterward?',
      },
      options: {
        vi: ['Vì E. coli không có hệ enzyme cắt bỏ đoạn C-peptide từ proinsulin và gặp khó khăn khi tạo cầu nối disulfide nội phân tử trực tiếp trong bào tương khử của vi khuẩn', 'Vì insulin chỉ có 1 chuỗi polypeptide không có cầu disulfide', 'Vì E. coli không thể dịch mã chuỗi ngắn hơn 50 aa', 'Vì chuỗi A và B làm E. coli hóa thành nấm men'],
        en: ['E. coli lacks mammalian proinsulin-cleaving proteases and struggles to form proper disulfide bonds in its reducing cytosol, so separate A/B chains were refolded in vitro', 'Insulin has no disulfide bonds', 'E. coli cannot translate short chains', 'A and B chains turn E. coli into yeast'],
      },
      answer: 0,
      explain: {
        vi: 'Tách riêng 2 chủng E. coli sản xuất chuỗi A (21 aa) và chuỗi B (30 aa) ở dạng protein dung hợp, rồi tinh chế và ghép cầu nối disulfide trong ống nghiệm cho hiệu suất insulin hoạt tính cao hơn.',
        en: 'Producing A (21 aa) and B (30 aa) chains separately as fusion proteins bypassed bacterial proteolytic cleavage issues before oxidative disulfide assembly in vitro.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Cây đu đủ chuyển gene kháng virus đốm vòng (PRSV — Papaya Ringspot Virus) ở Hawaii được tạo ra theo nguyên lý "kháng có nguồn gốc từ chính mầm bệnh" bằng cách chuyển đoạn gene nào vào cây đu đủ?',
        en: 'Transgenic Rainbow papaya resistant to Papaya Ringspot Virus (PRSV) was engineered using pathogen-derived resistance by inserting which viral sequence into the papaya genome?',
      },
      options: {
        vi: ['Gene mã hóa protein vỏ (coat protein) của chính virus PRSV để kích hoạt cơ chế câm lặng RNA (RNAi) ngăn chặn virus xâm nhiễm', 'Gene tổng hợp độc tố rắn hổ mang', 'Gene tạo sắc tố đỏ của cà chua', 'Gene làm quả đu đủ không có nước'],
        en: ['The viral coat-protein gene from PRSV, priming sequence-specific RNA silencing (RNAi) against invading virus', 'Cobra venom gene', 'Tomato red pigment gene', 'Gene blocking fruit water content'],
      },
      answer: 0,
      explain: {
        vi: 'Biểu hiện đoạn gene vỏ virus kích hoạt hệ thống bảo vệ RNAi của cây, nhận diện và phân hủy nhanh chóng hệ gene RNA của virus PRSV khi nó vừa xâm nhập, cứu sống toàn bộ ngành đu đủ Hawaii.',
        en: 'The viral coat-protein transgene primes plant RNA interference (RNAi) to slice incoming PRSV viral RNA upon infection, saving Hawaii\'s papaya industry.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Yếu tố đạo đức và pháp lý sinh học nào được đặt ra hàng đầu khi thương mại hóa thực phẩm biến đổi gene (GMO)?',
        en: 'Which biosafety and regulatory standards are prioritized when commercializing GMO foods?',
      },
      options: {
        vi: ['Đánh giá nghiêm ngặt khả năng gây dị ứng, độc tính, tác động lên sinh vật không phải mục tiêu, nguy cơ phát tán gene qua phấn hoa và ghi nhãn minh bạch cho người tiêu dùng', 'Cấm hoàn toàn mọi nghiên cứu khoa học về DNA', 'Bắt buộc GMO phải có giá đắt gấp 10 lần thực phẩm thường', 'Không cần kiểm tra an toàn trước khi bán'],
        en: ['Rigorous testing for allergenicity, toxicity, non-target ecological impacts, gene flow via pollen, plus transparent consumer labeling', 'Banning all DNA research', 'Pricing GMOs 10x higher by law', 'Releasing without any safety testing'],
      },
      answer: 0,
      explain: {
        vi: 'Các cơ quan quản lý (FDA, EFSA, Bộ NN&PTNT) yêu cầu đánh giá an toàn thực phẩm (dị ứng, độc chất, dinh dưỡng) và an toàn môi trường (gen trôi dạt, tác động sinh thái) chặt chẽ.',
        en: 'Regulatory bodies evaluate allergenicity, toxicity, nutritional equivalence, and environmental gene flow prior to approval and labeling.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Vì sao khi tạo thực vật chuyển gene kháng thuốc diệt cỏ glyphosate (như đậu tương Roundup Ready), các nhà khoa học chuyển phiên bản đột biến của gene EPSPS từ vi khuẩn Agrobacterium chủng CP4 thay vì chỉ tăng số bản sao gene EPSPS gốc của cây?',
        en: 'Why do Roundup Ready glyphosate-resistant crops use a bacterial CP4-EPSPS enzyme gene rather than simply overexpressing the plant\'s native EPSPS gene?',
      },
      options: {
        vi: ['Vì enzyme EPSPS của vi khuẩn CP4 có cấu trúc không gian thay đổi nhẹ khiến thuốc diệt cỏ glyphosate KHÔNG thể bám ức chế vào trung tâm hoạt động nhưng vẫn xúc tác tổng hợp amino acid thơm bình thường', 'Vì enzyme CP4 giúp cây ăn trực tiếp glyphosate làm đường glucose', 'Vì cây đậu tương không có gene tổng hợp amino acid', 'Vì thuốc diệt cỏ glyphosate làm hỏng DNA của vi khuẩn E. coli'],
        en: ['Bacterial CP4-EPSPS naturally resists glyphosate binding at its active site while still catalyzing aromatic amino acid synthesis normally', 'CP4 converts glyphosate into glucose', 'Soybeans lack amino acid genes', 'Glyphosate only damages E. coli DNA'],
      },
      answer: 0,
      explain: {
        vi: 'Glyphosate diệt cỏ bằng cách khóa enzyme EPSPS của thực vật (ngăn tổng hợp Trp, Tyr, Phe). Biến thể EPSPS từ chủng Agrobacterium CP4 "miễn nhiễm" với sự ức chế của glyphosate nên cây trồng vẫn sống khỏe khi phun thuốc diệt cỏ dại.',
        en: 'Glyphosate kills weeds by inhibiting plant EPSPS; the bacterial CP4-EPSPS variant is insensitive to glyphosate inhibition, keeping aromatic amino acid biosynthesis intact.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Giống Gạo vàng thế hệ 2 (Golden Rice 2) tích lũy được tối đa khoảng 37 µg carotenoid (chủ yếu β-carotene) trong mỗi gam gạo khô. Biết cơ thể người chuyển hóa β-carotene thành vitamin A với hệ số quy đổi khoảng 12 µg β-carotene = 1 µg RAE (hoạt tính vitamin A), và nhu cầu vitamin A khuyến nghị mỗi ngày của trẻ nhỏ là khoảng 300 µg RAE. Để đáp ứng 50% nhu cầu vitamin A mỗi ngày (150 µg RAE) chỉ từ Gạo vàng 2, một đứa trẻ cần ăn khoảng bao nhiêu gam gạo vàng khô mỗi ngày (làm tròn đến số nguyên gần nhất)?',
        en: 'Golden Rice 2 accumulates ~37 µg β-carotene per gram of dry rice. With a 12:1 bioconversion ratio (12 µg β-carotene = 1 µg RAE vitamin A), how many GRAMS of dry Golden Rice 2 provide 150 µg RAE (50% of a child\'s 300 µg RAE daily need)? (Round to nearest whole gram)',
      },
      accept: ['49', '48', '50'],
      tolerance: 1,
      unitHint: { vi: 'gam gạo', en: 'g rice' },
      explain: {
        vi: 'Để có 150 µg RAE cần lượng β-carotene = 150 × 12 = 1800 µg. Số gam Gạo vàng 2 cần ăn = 1800 / 37 ≈ 48,65 ≈ 49 gam gạo mỗi ngày (chỉ khoảng nửa bát cơm!).',
        en: '150 µg RAE × 12 = 1,800 µg β-carotene → 1,800 / 37 ≈ 48.65 ≈ 49 g dry rice per day.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Trong liệu pháp miễn dịch CAR-T điều trị một số bệnh ung thư máu (bạch cầu cấp), người ta ứng dụng kỹ thuật chuyển gene để nâng cấp tế bào lympho T của chính bệnh nhân. Phát hiện nhận định SAI:',
        en: 'In CAR-T cell cancer immunotherapy, a patient\'s own T lymphocytes are genetically engineered to recognize tumor antigens. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Thu nhận tế bào T từ máu ngoại vi của chính bệnh nhân ung thư.',
          'Bước 2: Dùng vector virus (lentivirus/retrovirus) chuyển gene mã hóa thụ thể kháng nguyên khảm (CAR) đặc hiệu nhận diện tế bào ung thư (như CD19) vào tế bào T.',
          'Bước 3: Nhân dòng hàng triệu tế bào CAR-T trong phòng thí nghiệm rồi truyền lại vào máu bệnh nhân để tiêu diệt chọn lọc tế bào ung thư.',
          'Bước 4: Các tế bào CAR-T sau khi truyền vào cơ thể sẽ đồng thời sửa đổi toàn bộ DNA trong tế bào tinh trùng/trứng của bệnh nhân để di truyền khả năng miễn dịch ung thư cho thế hệ con cái.',
        ],
        en: [
          'Step 1: Collect T cells from the cancer patient\'s peripheral blood.',
          'Step 2: Use a viral vector to deliver a gene encoding a Chimeric Antigen Receptor (CAR) targeting tumor markers (e.g., CD19).',
          'Step 3: Expand CAR-T cells ex vivo and reinfuse them into the patient to destroy cancer cells.',
          'Step 4: Reinfused CAR-T cells automatically rewrite the DNA of the patient\'s sperm or egg cells so children inherit tumor immunity.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! CAR-T là liệu pháp chỉnh sửa tế bào SINH DƯỠNG (somatic gene therapy) trên riêng dòng bạch cầu T, KHÔNG làm thay đổi DNA tế bào mầm sinh dục (giao tử) nên không di truyền sang con cái.',
        en: 'Step 4 is wrong! CAR-T is strictly somatic cell engineering on blood T lymphocytes and does not alter germline DNA or pass to offspring.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Vaccine mRNA phòng COVID-19 (Pfizer/Moderna) hoạt động theo cơ chế nào khác biệt so với vaccine protein tái tổ hợp truyền thống?',
        en: 'How does an mRNA vaccine (like Pfizer-BioNTech / Moderna COVID-19 vaccines) differ fundamentally from a traditional recombinant protein subunit vaccine?',
      },
      options: {
        vi: ['Đưa trực tiếp phân tử mRNA (bọc trong hạt nano lipid) mã hóa protein gai vào tế bào người để ribosome của chính tế bào người dịch mã tạo kháng nguyên kích thích miễn dịch', 'Chèn trực tiếp mRNA vào giữa NST số 1 trong nhân người vĩnh viễn', 'Tiêm trực tiếp hàng triệu con vi khuẩn E. coli sống vào máu', 'Dùng mRNA để tiêu diệt toàn bộ ribosome của người'],
        en: ['Delivers lipid-nanoparticle-encapsulated mRNA encoding the viral spike antigen so human ribosomes translate the antigen transiently in the cytoplasm', 'Permanently inserts mRNA into human chromosome 1', 'Injects live E. coli directly into blood', 'Destroys all host ribosomes'],
      },
      answer: 0,
      explain: {
        vi: 'mRNA vaccine chỉ vào bào tương để ribosome người tự sản xuất protein gai tạm thời rồi mRNA tự phân hủy sau vài ngày, hoàn toàn không đi vào nhân tế bào và không làm biến đổi DNA của người.',
        en: 'Vaccine mRNA stays in the cytoplasm where host ribosomes briefly translate the spike protein before the mRNA degrades; it never enters the nucleus or alters DNA.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong kỹ thuật tạo giống lúa mạch hoặc cà chua "chỉnh sửa gene" bằng CRISPR-Cas9 không mang DNA ngoại lai (SDN-1: chỉ gây đột biến mất vài bp làm bất hoạt một gene gây chín nhũn quả như gene PG), vì sao nhiều quốc gia không xếp loại sản phẩm cuối cùng này là "cây chuyển gene ngoại lai (GMO)"?',
        en: 'When CRISPR-Cas9 (SDN-1) introduces a tiny targeted deletion to knock out a native tomato softening gene and the Cas9/gRNA cassette is subsequently bred out, why do several countries exempt the final crop from strict foreign-transgene GMO regulation?',
      },
      options: {
        vi: ['Vì cây cuối cùng không chứa bất kỳ đoạn DNA nào từ loài khác (tương tự đột biến tự nhiên hoặc gây đột biến phóng xạ nhưng chính xác gấp bội)', 'Vì cà chua không có DNA trong quả', 'Vì enzyme Cas9 biến thành tinh bột ăn được', 'Vì CRISPR chỉ hoạt động trên vi khuẩn'],
        en: ['The final plant retains zero foreign DNA from another species, making the small edit indistinguishable from natural or induced point mutations', 'Tomatoes contain no DNA', 'Cas9 converts into edible starch', 'CRISPR works only in bacteria'],
      },
      answer: 0,
      explain: {
        vi: 'Sau khi Cas9 tạo đột biến mất đoạn nhỏ đúng 1 locus nội sinh, người ta lai tách bỏ hoàn toàn plasmid chứa Cas9 ở thế hệ sau → cây cuối cùng không mang bất kỳ gene ngoại lai nào.',
        en: 'Once CRISPR creates the targeted knockout and the Cas9 transgene is segregated away in progeny, no foreign genetic sequence remains in the cultivar.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một vấn đề sinh thái được các nhà khoa học quan tâm là "dòng chảy gene" (gene flow) — khi hạt phấn của cây trồng biến đổi gene (ví dụ cải dầu kháng thuốc diệt cỏ) bay sang thụ phấn cho loài cỏ dại họ hàng gần mọc cạnh ruộng. Hậu quả tiềm tàng đáng ngại nhất là gì?',
        en: 'What is the primary ecological concern regarding pollen-mediated gene flow from herbicide-resistant transgenic crops (e.g., canola) to closely related wild weeds?',
      },
      options: {
        vi: ['Cỏ dại họ hàng có thể thừa hưởng gene kháng thuốc diệt cỏ tạo thành "siêu cỏ dại" khó kiểm soát hơn bằng loại thuốc đó', 'Cỏ dại sẽ biến thành cây lúa mì', 'Đất ruộng bị biến mất hoàn toàn', 'Côn trùng thụ phấn sẽ bị mất cánh'],
        en: ['Wild relatives may acquire the herbicide-resistance transgene, creating hard-to-control "superweeds"', 'Weeds transform into wheat', 'Soil vanishes', 'Pollinators lose their wings'],
      },
      answer: 0,
      explain: {
        vi: 'Nếu giao phấn chéo giữa cây trồng và cỏ dại cùng chi thành công, con lai hữu thụ mang gene kháng thuốc diệt cỏ có thể phát triển mạnh gây khó khăn cho quản lý nông nghiệp.',
        en: 'Cross-pollination with interfertile wild relatives can transfer herbicide resistance into weed populations.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Để NGĂN CHẶN triệt để nguy cơ phát tán gene chuyển qua hạt phấn từ cây trồng biến đổi gene sang cây trồng thông thường hoặc cỏ dại xung quanh, một giải pháp kỹ thuật sinh học thông minh là chuyển gene đích vào đâu trong tế bào thực vật?',
        en: 'To virtually eliminate the risk of transgene escape via pollen in angiosperm crops, scientists engineer the transgene into which cellular genome?',
      },
      options: {
        vi: ['Chuyển gene vào DNA LỤC LẠP (transplastomic plant), vì đa số thực vật hạt kín không truyền lục lạp qua hạt phấn', 'Chuyển gene vào bề mặt vỏ hạt phấn', 'Chuyển gene vào không bào trung tâm', 'Chuyển gene vào lông hút ở rễ'],
        en: ['Chloroplast DNA (transplastomic plants), because plastids are maternally inherited and excluded from pollen in most angiosperms', 'Outer pollen coat', 'Central vacuole', 'Root hairs'],
      },
      answer: 0,
      explain: {
        vi: 'Chuyển gene vào hệ gene lục lạp (plastid transformation) vừa cho năng suất protein cực cao (nhờ hàng nghìn bản sao lục lạp mỗi tế bào), vừa khóa gene chuyển không đi theo hạt phấn ra ngoài môi trường!',
        en: 'Chloroplast transformation achieves high copy-number expression while ensuring maternal containment since pollen rarely transmits plastids.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một nồi lên men công nghiệp 5000 lít nuôi cấy vi khuẩn E. coli tái tổ hợp sản xuất insulin. Ở thời điểm thu hoạch, mật độ đạt 10¹⁰ tế bào/ml, và trung bình mỗi tế bào tích lũy được 2 × 10⁻¹³ gam tiền chất insulin. Tổng lượng tiền chất insulin thu được trong toàn bộ nồi lên men 5000 lít này bằng bao nhiêu kilôgam (kg)?',
        en: 'A 5,000-liter fermenter grows recombinant E. coli to 10¹⁰ cells/mL, with each cell accumulating 2 × 10⁻¹³ g of insulin precursor. How many KILOGRAMS (kg) of insulin precursor are produced in the entire 5,000 L batch?',
      },
      accept: ['10'],
      unitHint: { vi: 'kg', en: 'kg' },
      explain: {
        vi: '5000 lít = 5000 × 1000 ml = 5 × 10⁶ ml. Tổng số tế bào = (5 × 10⁶ ml) × (10¹⁰ tế bào/ml) = 5 × 10¹⁶ tế bào. Tổng khối lượng = (5 × 10¹⁶) × (2 × 10⁻¹³ g) = 10 × 10³ g = 10.000 g = 10 kg!',
        en: '5,000 L = 5 × 10⁶ mL → Total cells = 5 × 10¹⁶ → Mass = (5 × 10¹⁶) × (2 × 10⁻¹³ g) = 10⁴ g = 10 kg.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Chuột "knock-out" (chuột bị làm bất hoạt chọn lọc hoàn toàn một gene cụ thể trong hệ gene) có vai trò cực kỳ to lớn trong nghiên cứu y sinh học hiện đại để làm gì?',
        en: 'What is the primary scientific purpose of generating "knockout" mice (with a specific endogenous gene selectively inactivated)?',
      },
      options: {
        vi: ['Quan sát sự thay đổi hình thái, sinh lý, bệnh lý khi mất gene đó nhằm suy ra CHỨC NĂNG thực sự của gene ở động vật có vú và làm mô hình thử thuốc trị bệnh người', 'Để tạo chuột làm thú cưng có lông phát sáng', 'Để thay thế hoàn toàn nông nghiệp trồng lúa', 'Để tăng kích thước chuột lớn bằng con bò'],
        en: ['To deduce a gene\'s physiological role by observing loss-of-function phenotypes and to build mammalian disease models for drug testing', 'To breed glowing pets', 'To replace rice farming', 'To grow cow-sized mice'],
      },
      answer: 0,
      explain: {
        vi: 'Vì hệ gene chuột chia sẻ gần ~99% gene tương đồng với người, việc "tắt" (knock-out) từng gene ở chuột giúp giải mã chức năng gene bệnh lý (ung thư, tiểu đường, Alzheimer...) và kiểm nghiệm thuốc mới.',
        en: 'Because mice share most protein-coding orthologs with humans, targeted gene knockouts reveal gene functions and establish preclinical models for human diseases.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong chiến dịch phòng chống bệnh sốt xuất huyết Dengue ở nhiều quốc gia (trong đó có thử nghiệm tại Việt Nam), bên cạnh muỗi mang vi khuẩn nội cộng sinh Wolbachia, kỹ thuật chuyển gene "muỗi đực mang gene tự hủy" (OX513A) hoạt động như thế nào?',
        en: 'How does the genetically engineered "self-limiting male mosquito" (OX513A) strategy suppress Aedes aegypti vector populations?',
      },
      options: {
        vi: ['Thả hàng triệu muỗi đực chuyển gene (không đốt người) giao phối với muỗi cái hoang dã; tất cả ấu trùng đời con mang gene gây chết trội sẽ CHẾT trước tuổi trưởng thành khi thiếu kháng sinh tetracycline ngoài tự nhiên', 'Muỗi đực chuyển gene trực tiếp ăn thịt muỗi cái', 'Muỗi cái chuyển gene trở nên bất tử và đốt mạnh hơn', 'Muỗi tự chuyển sang hút mật hoa hồng'],
        en: ['Releasing non-biting transgenic males to mate with wild females; all offspring inherit a dominant lethal gene and die before adulthood in the absence of tetracycline', 'Engineered males eat wild females', 'Females become immortal', 'Mosquitoes switch to pollinating roses'],
      },
      answer: 0,
      explain: {
        vi: 'Con đực không hút máu; chúng truyền gene gây chết phụ thuộc tetracycline (trong phòng thí nghiệm cho ăn tetracycline để nuôi đực trưởng thành, nhưng ngoài tự nhiên không có tetracycline nên ấu trùng F1 chết sạch), kéo sụp quần thể muỗi truyền bệnh.',
        en: 'Released males mate with wild females; lacking tetracycline in wild breeding sites, heterozygous F1 larvae die before reaching adulthood, crashing vector numbers without chemical sprays.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Y học / CRISPR', en: 'Advanced • Medicine / CRISPR' },
      q: {
        vi: 'Liệu pháp chỉnh sửa gene CRISPR-Cas9 đầu tiên trên thế giới được phê duyệt lâm sàng (Casgevy) điều trị bệnh hồng cầu hình liềm (HbS) và β-thalassemia hoạt động theo chiến lược sinh học tinh vi nào trong tế bào gốc tạo máu của bệnh nhân?',
        en: 'Casgevy, the first approved CRISPR-Cas9 gene therapy for sickle-cell disease and β-thalassemia, uses which molecular strategy in patient hematopoietic stem cells?',
      },
      options: {
        vi: ['Cắt bất hoạt chất ức chế BCL11A (vốn khóa gene hemoglobin thai nhi sau sinh) → kích hoạt trở lại sản xuất Hemoglobin F (HbF) khỏe mạnh thay thế cho chuỗi β-globin bị đột biến', 'Biến toàn bộ hồng cầu thành bạch cầu trung tính', 'Cấy thêm gene lục lạp vào tủy xương', 'Loại bỏ hoàn toàn nguyên tố iron khỏi máu'],
        en: ['Disrupts the erythroid enhancer of BCL11A (a repressor that shuts off fetal hemoglobin after birth), reactivating healthy fetal Hemoglobin (HbF) production', 'Converts RBCs into neutrophils', 'Inserts chloroplast genes into marrow', 'Removes all iron from blood'],
      },
      answer: 0,
      explain: {
        vi: 'Thay vì cố sửa hàng trăm đột biến β-globin khác nhau, CRISPR tắt công tắc BCL11A để đánh thức gene γ-globin tạo HbF (hemoglobin bào thai vốn không bị đột biến hồng cầu liềm), mang lại hiệu quả trị khỏi chức năng lâu dài!',
        en: 'Knocking down BCL11A expression releases repression of γ-globin, restoring functional fetal hemoglobin (HbF) to prevent sickling.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một loài thực vật tự thụ phấn bắt buộc có kiểu hình hoa màu đỏ. Các nhà khoa học chuyển THÀNH CÔNG 1 bản sao duy nhất của gene X (kháng sâu, trội hoàn toàn) vào đúng 1 nhiễm sắc thể thường của một tế bào sinh dưỡng rồi tái sinh thành cây chuyển gene T₀ (mang kiểu gene dị hợp X⁻/⁻, hay ký hiệu Xo). Cho cây T₀ tự thụ phấn thu được hạt T₁. Trong số các cây T₁, tỉ lệ phần trăm số cây KHÔNG mang gene chuyển (đồng hợp lặn oo) chiếm bao nhiêu phần trăm?',
        en: 'A single copy of a dominant pest-resistance transgene (X) is integrated into one autosome of a regenerated T₀ self-pollinating plant (hemizygous Xo). When T₀ self-fertilizes to produce T₁ seed, what PERCENTAGE (%) of T₁ progeny lack the transgene entirely (oo)?',
      },
      accept: ['25'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Cây T₀ mang 1 bản sao gene X ở trạng thái dị hợp (hemizygous Xo) nên khi giảm phân tạo 1/2 giao tử X và 1/2 giao tử o. Tự thụ phấn Xo × Xo cho 1 XX : 2 Xo : 1 oo → 25% cây T₁ không mang gene chuyển.',
        en: 'Hemizygous T₀ (Xo) segregates 1:1 into gametes. Selfing Xo × Xo yields 1 XX : 2 Xo : 1 oo → 25% non-transgenic (oo) offspring.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Một nhóm sinh viên phân tích bài toán chọn dòng cây lúa chuyển gene T₀ (vừa mang 2 bản sao độc lập của gene kháng mặn M nằm trên 2 cặp NST tương đồng KHÁC NHAU: M₁m₁ M₂m₂). Cho cây T₀ này tự thụ phấn thu T₁. Chỉ ra bước tính SAI:',
        en: 'A T₀ rice plant carries two unlinked copies of a dominant salt-tolerance transgene on different chromosomes (M₁m₁ M₂m₂). It self-pollinates to give T₁. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Do 2 locus M₁ và M₂ nằm trên 2 cặp NST khác nhau nên phân li độc lập theo quy luật Mendel.',
          'Bước 2: Cây dị hợp M₁m₁ cho 1/2 m₁; cây M₂m₂ cho 1/2 m₂ → giao tử không mang gene chuyển nào (m₁m₂) chiếm tỉ lệ 1/4.',
          'Bước 3: Ở đời T₁, tỉ lệ cây hoàn toàn mất gene chuyển (m₁m₁m₂m₂) là (1/4) × (1/4) = 1/16 (6,25%).',
          'Bước 4: Nếu muốn thu được dòng cây T₁ ĐỒNG HỢP CHẮC CHẮN cả 2 locus (M₁M₁M₂M₂) để làm giống thuần chủng, tỉ lệ này chiếm 9/16 (56,25%) trong tổng số T₁.',
        ],
        en: [
          'Step 1: Because M₁ and M₂ sit on different chromosomes, they assort independently.',
          'Step 2: Hemizygous M₁m₁ M₂m₂ produces double-null gametes (m₁m₂) at (1/2)(1/2) = 1/4.',
          'Step 3: Null T₁ progeny lacking any transgene (m₁m₁m₂m₂) occur at (1/4)² = 1/16 (6.25%).',
          'Step 4: True-breeding double-homozygous T₁ plants (M₁M₁M₂M₂) account for 9/16 (56.25%) of total T₁.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! 9/16 là tổng tỉ lệ KIỂU HÌNH có cả hai tính trạng (M₁_M₂_, bao gồm cả các cây dị hợp tử). Còn kiểu gene đồng hợp kép M₁M₁M₂M₂ thuần chủng chỉ chiếm 1/4 × 1/4 = 1/16 (6,25%), không phải 9/16.',
        en: 'Step 4 is wrong! 9/16 represents M₁_M₂_ phenotypes (including heterozygotes), whereas double-homozygous M₁M₁M₂M₂ plants represent only (1/4) × (1/4) = 1/16 (6.25%).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Y dược', en: 'Advanced • Pharmacology' },
      q: {
        vi: 'Tại sao hệ thống "Gene Drive" (điều hướng gene bằng CRISPR-Cas9 đưa vào muỗi Anopheles truyền bệnh sốt rét) có thể lan truyền một đặc điểm mong muốn (ví dụ vô sinh muỗi cái) ra toàn bộ quần thể nhanh hơn hẳn quy luật di truyền Mendel 50% thông thường?',
        en: 'How does a CRISPR-based "Gene Drive" spread an engineered allele (e.g., female sterility in malaria mosquitoes) through a wild population far faster than standard Mendelian 50% inheritance?',
      },
      options: {
        vi: ['Trong tế bào sinh dục của cá thể dị hợp (Drive/Wild-type), bản sao CRISPR-Cas9 tự cắt NST hoang dã tương đồng và dùng cơ chế sửa chữa tương đồng để TỰ SAO CHÉP chính nó sang NST kia, nâng tỉ lệ truyền cho đời con lên tới ~95–100%', 'Vì muỗi mang gene drive sinh sản vô tính gấp 1000 lần', 'Vì gene drive tiêu diệt toàn bộ NST của con đực', 'Vì gene drive nằm trên ty thể của muỗi đực'],
        en: ['In germline cells of heterozygotes, the Cas9+gRNA cassette cuts the wild-type homologous chromosome and copies itself into the break via homology-directed repair ("homing"), achieving ~95–100% inheritance', 'Gene drive mosquitoes reproduce 1,000x asexually', 'Gene drive destroys all male chromosomes', 'Gene drive rides inside male mitochondria'],
      },
      answer: 0,
      explain: {
        vi: 'Cơ chế "homing" biến cá thể dị hợp (1 bản sao) thành đồng hợp (2 bản sao) ngay trong tế bào mầm sinh giao tử, phá vỡ giới hạn phân li 50:50 của Mendel.',
        en: 'By converting heterozygotes into homozygotes inside germline cells via Cas9 cleavage and HDR homing, a gene drive biases transmission close to 100%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một cây đậu tương chuyển gene T₀ mang 1 bản sao gene kháng thuốc diệt cỏ trên NST số 3 (Aa) và đồng thời có 1 gene màu hoa đỏ trên NST số 7 (Bb — A và B phân li độc lập). Khi cho cây T₀ tự thụ phấn thu được 3200 hạt T₁. Theo lý thuyết có bao nhiêu hạt T₁ đồng thời THUẦN CHỦNG kháng thuốc diệt cỏ (AA) VÀ có hoa đỏ (B_)?',
        en: 'A self-pollinated T₀ soybean plant carries 1 hemizygous copy of a dominant herbicide-resistance transgene on chr 3 (Aa) and is heterozygous for red flower color on chr 7 (Bb; independent assortment). Out of 3,200 T₁ seeds, how many are expected to be BOTH homozygous resistant (AA) AND red-flowered (B_)?',
      },
      accept: ['600'],
      unitHint: { vi: 'hạt', en: 'seeds' },
      explain: {
        vi: 'Aa × Aa → 1/4 AA. Bb × Bb → 3/4 B_. Tỉ lệ AA B_ = 1/4 × 3/4 = 3/16. Số hạt = 3200 × (3/16) = 600 hạt.',
        en: 'P(AA) = 1/4; P(B_) = 3/4 → P(AA B_) = 3/16. Out of 3,200 seeds: 3,200 × 3/16 = 600 seeds.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Chuyển gene thực vật', en: 'Advanced • Plant Biotech' },
      q: {
        vi: 'Trong công nghệ "cấy ghép mô dị loài" (xenotransplantation — như ghép tim hoặc thận lợn chỉnh sửa gene sang cứu bệnh nhân suy tạng người), tại sao các nhà khoa học phải dùng CRISPR loại bỏ gene GGTA1 (tạo đường α-Gal trên bề mặt tế bào lợn) VÀ bất hoạt các retrovirus nội sinh lợn (PERVs)?',
        en: 'In clinical pig-to-human xenotransplantation (heart/kidney), why must CRISPR knock out the pig GGTA1 gene (α-Gal sugar) and inactivate porcine endogenous retroviruses (PERVs)?',
      },
      options: {
        vi: ['Ngăn chặn phản ứng thải ghép tối cấp tức thì do kháng thể người tấn công đường α-Gal của lợn, đồng thời loại bỏ nguy cơ truyền virus ngủ ẩn từ hệ gene lợn sang người', 'Để làm thịt lợn thơm ngon hơn', 'Để quả tim lợn chuyển sang màu xanh lá cây', 'Để lợn không cần thở oxygen'],
        en: ['To prevent hyperacute immune rejection triggered by anti-α-Gal human antibodies and eliminate the risk of activating latent porcine retroviruses inside human recipients', 'To improve pork flavor', 'To turn the heart green', 'So pigs no longer need oxygen'],
      },
      answer: 0,
      explain: {
        vi: 'Hệ miễn dịch người có sẵn lượng lớn kháng thể chống α-Gal gây đông máu phá hủy tạng lợn chỉ trong vài phút nếu không xóa gene GGTA1; đồng thời bất hoạt ~60 bản sao PERV đảm bảo an toàn dịch tễ cho bệnh nhân.',
        en: 'Knocking out GGTA1 prevents immediate antibody-mediated hyperacute rejection, while inactivating PERV proviruses ensures recipient viral safety.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Công nghệ gene', en: 'Advanced • Biotechnology' },
      q: {
        vi: 'Trong nghiên cứu bảo quản rau quả sau thu hoạch (ví dụ cà chua Flavr Savr — sản phẩm thực phẩm biến đổi gene thương mại đầu tiên trên thế giới năm 1994), các nhà khoa học đã dùng công nghệ "RNA đối nghĩa" (antisense RNA) để làm gì?',
        en: 'How did the world\'s first commercial GMO food (the 1994 Flavr Savr tomato) delay fruit softening using antisense RNA technology?',
      },
      options: {
        vi: ['Tạo phân tử RNA bổ sung bắt cặp với mRNA của gene polygalacturonase (enzyme phân hủy vách pectin làm mềm quả) khiến ribosome không dịch mã được → quả chín đỏ thơm mà vẫn cứng lâu hơn', 'Bơm thêm chất bảo quản hóa học vào cuống cà chua', 'Xóa bỏ toàn bộ gene tổng hợp sắc tố lycopene', 'Biến cà chua thành quả dưa hấu'],
        en: ['Expressed an antisense RNA complementary to polygalacturonase (PG) mRNA, forming duplexes that blocked translation of the pectin-degrading enzyme so vine-ripened fruit stayed firm longer', 'Injected chemical preservatives into stems', 'Deleted lycopene pigment genes', 'Turned tomatoes into watermelons'],
      },
      answer: 0,
      explain: {
        vi: 'RNA đối nghĩa (antisense) bắt cặp đặc hiệu với mRNA đích của enzyme polygalacturonase (PG), ngăn chặn dịch mã và làm giảm mạnh lượng enzyme gây mềm vỏ quả.',
        en: 'Antisense RNA hybridized with native PG mRNA, suppressing translation of the cell-wall-softening pectinase enzyme.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phục hồi môi trường', en: 'Advanced • Bioremediation' },
      q: {
        vi: 'Công nghệ "Thực vật xử lý môi trường" (Phytoremediation) bằng cây dương hoặc cây mù tạt biến đổi gene mang gene từ vi khuẩn (như gene merA và merB) có khả năng làm sạch đất nhiễm nặng kim loại độc hại nào?',
        en: 'Transgenic poplar and mustard plants engineered with bacterial merA and merB genes are deployed in phytoremediation specifically to detoxify soils contaminated with:',
      },
      options: {
        vi: ['Mercury hữu cơ (methylmercury cực độc) — chuyển hóa thành hơi mercury kim loại ít độc hơn nhiều hoặc cô lập an toàn', 'Khí oxygen nguyên chất', 'Đường sucrose và tinh bột', 'Vitamin B1 và B6'],
        en: ['Toxic organic mercury (methylmercury), converting it into much less toxic elemental mercury', 'Pure oxygen gas', 'Sucrose and starch', 'Vitamins B1 and B6'],
      },
      answer: 0,
      explain: {
        vi: 'Enzyme MerB phân cắt liên kết carbon–mercury trong methylmercury, sau đó MerA khử Hg²⁺ thành dạng Hg⁰ ít độc hơn gấp hàng trăm lần.',
        en: 'Bacterial MerB cleaves methylmercury into Hg²⁺, and MerA reduces it to far less toxic elemental Hg⁰.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Chẩn đoán', en: 'Advanced • Diagnostics' },
      q: {
        vi: 'So sánh kỹ thuật "nhân bản vô tính động vật bằng chuyển nhân" (như cừu Dolly) và "công nghệ tạo động vật chuyển gene": điểm khác biệt bản chất nhất là gì?',
        en: 'What is the fundamental biological difference between somatic cell nuclear transfer (cloning, like Dolly) and creating transgenic animals?',
      },
      options: {
        vi: ['Nhân bản vô tính tạo ra bản sao có bộ gene nhân GIỐNG HỆT cá thể cho nhân (không nhất thiết thêm gene loài khác); còn động vật chuyển gene có hệ gene ĐƯỢC BỔ SUNG gene ngoại lai mới từ loài khác hoặc tổng hợp nhân tạo', 'Nhân bản vô tính luôn tạo ra động vật hai đầu', 'Động vật chuyển gene không có nhân tế bào', 'Hai thuật ngữ này hoàn toàn giống hệt nhau 100%'],
        en: ['Cloning copies an existing individual\'s nuclear genome intact without necessarily adding foreign genes, whereas transgenic engineering introduces novel exogenous DNA into the genome', 'Cloning always makes two-headed animals', 'Transgenic animals lack nuclei', 'The two terms are 100% identical'],
      },
      answer: 0,
      explain: {
        vi: 'Tuy có thể kết hợp hai kỹ thuật (chuyển gene vào tế bào cho nhân rồi nhân bản vô tính để tạo đàn vật chuyển gene đồng nhất), về bản chất: nhân bản là sao chép nguyên vẹn bộ NST nhân, còn chuyển gene là bổ sung/biến đổi DNA tái tổ hợp.',
        en: 'Although often combined (editing donor fibroblasts prior to nuclear transfer), cloning duplicates an existing genome while transgenesis adds recombinant DNA.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Khi sản xuất giống cây trồng kháng sâu Bt bằng kỹ thuật chuyển gene, trên một mảnh ruộng rộng 10 ha (héc-ta), theo quy định quản lý tính kháng sâu, nông dân phải dành tối thiểu 20% diện tích làm vùng trú ẩn trồng giống thường không Bt. Nếu năng suất dự kiến trên phần ruộng Bt đạt 8 tấn/ha, còn phần ruộng thường (bị sâu hại nhẹ) đạt 6 tấn/ha, thì tổng sản lượng thu hoạch trên cả 10 ha đạt bao nhiêu tấn?',
        en: 'On a 10-hectare farm, growers plant 80% Bt corn (yielding 8 tons/ha) and dedicate the required 20% refuge to non-Bt corn (yielding 6 tons/ha). What is the TOTAL harvest (in metric tons) across all 10 hectares?',
      },
      accept: ['76'],
      unitHint: { vi: 'tấn', en: 'tons' },
      explain: {
        vi: 'Diện tích Bt = 80% × 10 = 8 ha → sản lượng = 8 × 8 = 64 tấn. Diện tích vùng trú ẩn không Bt = 20% × 10 = 2 ha → sản lượng = 2 × 6 = 12 tấn. Tổng sản lượng = 64 + 12 = 76 tấn.',
        en: 'Bt area: 8 ha × 8 t/ha = 64 tons; Refuge area: 2 ha × 6 t/ha = 12 tons → Total = 76 tons.',
      },
    },
  ],
};

import type { MockExamPaper } from './types';

export const MOCK_EXAMS_1_3: MockExamPaper[] = [
  // ==================== ĐỀ SỐ 1 ====================
  {
    id: 'exam_1',
    number: 1,
    title: {
      vi: 'Đề luyện thi số 1 • Tổng hợp Chuẩn Hành tinh Mẹ',
      en: 'Mock Exam 1 • Core Mother Planet Synthesis',
    },
    subtitle: {
      vi: 'Bao phủ đủ 4 Chương: Di truyền phân tử, Quy luật di truyền, Công nghệ gene & Sinh thái học.',
      en: 'Full 4-unit coverage: Molecular Genetics, Inheritance Laws, Gene Tech & Ecology.',
    },
    durationMinutes: 50,
    part1: [
      {
        id: 'e1_p1_1',
        chapter: 'ch1',
        q: {
          vi: 'Trong quá trình tái bản DNA ở sinh vật nhân sơ, enzyme nào trực tiếp xúc tác lắp ráp các nucleotide tự do theo chiều 5\'→3\' để kéo dài mạch polynucleotide mới?',
          en: 'During prokaryotic DNA replication, which enzyme directly catalyzes the 5\'→3\' addition of free nucleotides to elongate the new polynucleotide strand?',
        },
        options: {
          vi: ['DNA polymerase', 'Helicase', 'DNA ligase', 'RNA polymerase'],
          en: ['DNA polymerase', 'Helicase', 'DNA ligase', 'RNA polymerase'],
        },
        answer: 0,
        explain: {
          vi: 'DNA polymerase gắn nucleotide tự do vào đầu 3\'-OH tự do, tổng hợp mạch mới theo chiều 5\'→3\'. Helicase tháo xoắn, còn Ligase nối các đoạn Okazaki.',
          en: 'DNA polymerase adds free nucleotides to the 3\'-OH end in the 5\'→3\' direction. Helicase unwinds the helix and Ligase seals Okazaki fragments.',
        },
      },
      {
        id: 'e1_p1_2',
        chapter: 'ch1',
        q: {
          vi: 'Theo mô hình Operon Lac ở vi khuẩn E. coli, vùng vận hành (Operator - O) có vai trò nào sau đây?',
          en: 'In the E. coli Lac Operon model, what is the role of the Operator (O) region?',
        },
        options: {
          vi: [
            'Nơi enzyme RNA polymerase bám vào để khởi đầu phiên mã',
            'Nơi protein ức chế bám vào để ngăn cản quá trình phiên mã nhóm gene cấu trúc',
            'Mang thông tin mã hóa cho protein ức chế điều hòa hoạt động operon',
            'Chứa trình tự mã hóa trực tiếp các enzyme phân giải lactose',
          ],
          en: [
            'Binding site for RNA polymerase to initiate transcription',
            'Binding site for the repressor protein to block transcription of structural genes',
            'Encodes the regulatory repressor protein itself',
            'Directly encodes lactose-digesting enzymes',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Vùng vận hành O là trình tự nucleotide đặc biệt nơi protein ức chế bám vào để khóa hoạt động phiên mã của RNA polymerase khi môi trường không có lactose.',
          en: 'The Operator (O) is the DNA sequence where the repressor protein binds to block RNA polymerase transcription when lactose is absent.',
        },
      },
      {
        id: 'e1_p1_3',
        chapter: 'ch1',
        q: {
          vi: 'Dạng đột biến cấu trúc NST nào sau đây làm tăng cường độ biểu hiện của tính trạng nhờ làm tăng số lượng bản sao của một gene trên NST?',
          en: 'Which chromosomal structural mutation can intensify trait expression by increasing the copy number of a gene on a chromosome?',
        },
        options: {
          vi: ['Mất đoạn', 'Lặp đoạn', 'Đảo đoạn', 'Chuyển đoạn trên cùng 1 NST'],
          en: ['Deletion', 'Duplication', 'Inversion', 'Intrachromosomal translocation'],
        },
        answer: 1,
        explain: {
          vi: 'Đột biến lặp đoạn tạo thêm bản sao của một đoạn NST, ví dụ lặp đoạn ở đại mạch làm tăng hoạt tính enzyme amylase rất có lợi trong công nghiệp sản xuất bia.',
          en: 'Duplication adds an extra copy of a chromosomal segment (e.g., increasing amylase activity in barley).',
        },
      },
      {
        id: 'e1_p1_4',
        chapter: 'ch2',
        q: {
          vi: 'Theo quy luật phân li của Mendel, điều kiện nghiệm đúng quan trọng nhất giúp tỉ lệ kiểu hình F2 xấp xỉ 3 trội : 1 lặn khi lai P thuần chủng tương phản là gì?',
          en: 'Under Mendel\'s Law of Segregation, which condition is essential for a 3 dominant : 1 recessive F2 phenotypic ratio from contrasting purebred parents?',
        },
        options: {
          vi: [
            'Số lượng cá thể ở F2 phải nhỏ để hạn chế sai số',
            'Tính trạng trội phải trội không hoàn toàn so với tính trạng lặn',
            'Các giao tử và hợp tử phải có sức sống ngang nhau, allele trội lấn át hoàn toàn allele lặn',
            'Các cặp gene phải nằm trên các cặp NST tương đồng khác nhau và hoán vị hoàn toàn',
          ],
          en: [
            'F2 population size must be very small',
            'Dominance must be incomplete',
            'Gametes and zygotes have equal viability, and the dominant allele shows complete dominance',
            'Genes must be linked with 50% crossing over',
          ],
        },
        answer: 2,
        explain: {
          vi: 'Quy luật phân li cho F2 tỉ lệ 3:1 đòi hỏi trội hoàn toàn, quá trình giảm phân tạo giao tử bình thường, sức sống các loại giao tử/hợp tử ngang nhau và số lượng cá thể đủ lớn.',
          en: 'A 3:1 F2 ratio requires complete dominance, normal meiosis, equal viability of gametes/zygotes, and a large sample size.',
        },
      },
      {
        id: 'e1_p1_5',
        chapter: 'ch2',
        q: {
          vi: 'Ở người, tính trạng nhóm máu ABO do 3 allele Iᴬ, Iᴮ, Iᴼ quy định. Kiểu gene nào sau đây quy định người có nhóm máu AB?',
          en: 'In humans, the ABO blood group is controlled by alleles Iᴬ, Iᴮ, and Iᴼ. Which genotype determines blood type AB?',
        },
        options: {
          vi: ['IᴬIᴼ', 'IᴮIᴼ', 'IᴬIᴮ', 'IᴼIᴼ'],
          en: ['IᴬIᴼ', 'IᴮIᴼ', 'IᴬIᴮ', 'IᴼIᴼ'],
        },
        answer: 2,
        explain: {
          vi: 'Iᴬ và Iᴮ đồng trội với nhau và cùng trội hoàn toàn so với Iᴼ, nên kiểu gene dị hợp IᴬIᴮ biểu hiện đồng thời cả kháng nguyên A và B (nhóm máu AB).',
          en: 'Iᴬ and Iᴮ are codominant and both dominate over Iᴼ, so IᴬIᴮ produces both A and B antigens (type AB).',
        },
      },
      {
        id: 'e1_p1_6',
        chapter: 'ch2',
        q: {
          vi: 'Hiện tượng con lai có kiểu hình luôn giống mẹ trong cả phép lai thuận và phép lai nghịch được giải thích bằng cơ chế di truyền nào?',
          en: 'Offspring consistently matching the maternal phenotype in both reciprocal crosses is explained by which inheritance mechanism?',
        },
        options: {
          vi: [
            'Di truyền liên kết với NST giới tính X',
            'Di truyền ngoài nhân (gene nằm ở ty thể hoặc lục lạp)',
            'Tương tác cộng gộp giữa các gene không allele',
            'Hoán vị gene giữa hai NST tương đồng',
          ],
          en: [
            'X-linked inheritance',
            'Extranuclear inheritance (genes in mitochondria or chloroplasts)',
            'Polygenic additive interaction',
            'Genetic recombination between homologous chromosomes',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Khi thụ tinh, giao tử đực hầu như chỉ truyền nhân, còn tế bào trứng truyền toàn bộ tế bào chất chứa ty thể/lục lạp cho hợp tử nên đời con giống kiểu hình mẹ.',
          en: 'During fertilization, the egg contributes virtually all cytoplasm containing mitochondria and chloroplasts, causing maternal inheritance.',
        },
      },
      {
        id: 'e1_p1_7',
        chapter: 'ch2',
        q: {
          vi: 'Ở ruồi giấm, Morgan phát hiện hai cặp tính trạng màu thân và chiều dài cánh di truyền cùng nhau nhưng vẫn xuất hiện tỉ lệ nhỏ kiểu hình tái tổ hợp ở đời con lai phân tích con cái F1. Cơ sở tế bào học của hiện tượng này là gì?',
          en: 'In Drosophila, Morgan found body color and wing length mostly inherited together with a small percentage of recombinants in testcrosses of F1 females. What is its cytological basis?',
        },
        options: {
          vi: [
            'Hai cặp gene nằm trên hai cặp NST khác nhau',
            'Trao đổi chéo giữa hai chromatid khác nguồn trong cặp NST tương đồng ở kì đầu giảm phân I',
            'Đột biến mất đoạn NST xảy ra ngẫu nhiên trong nguyên phân',
            'Phân li độc lập của các NST ở kì sau giảm phân I',
          ],
          en: [
            'Genes are on different pairs of chromosomes',
            'Crossing over between non-sister chromatids of homologous chromosomes during prophase I',
            'Random chromosomal deletion during mitosis',
            'Independent assortment of chromosomes at anaphase I',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Hoán vị gene xảy ra do sự tiếp hợp và trao đổi chéo giữa các chromatid không chị em trong cặp NST kép tương đồng ở kì đầu giảm phân I.',
          en: 'Genetic recombination results from synapsis and crossing over between non-sister chromatids in prophase I of meiosis.',
        },
      },
      {
        id: 'e1_p1_8',
        chapter: 'ch3',
        q: {
          vi: 'Trong quy trình tạo DNA tái tổ hợp, cặp enzyme nào lần lượt thực hiện chức năng "cắt" phân tử DNA ở vị trí nhận biết đặc hiệu và "nối" đoạn gene cần chuyển vào vector plasmid?',
          en: 'In recombinant DNA technology, which pair of enzymes cuts DNA at specific recognition sequences and joins the target gene into a plasmid vector, respectively?',
        },
        options: {
          vi: [
            'Restrictase và DNA ligase',
            'Helicase và RNA polymerase',
            'Amylase và DNA polymerase',
            'DNA polymerase và Restrictase',
          ],
          en: [
            'Restrictase and DNA ligase',
            'Helicase and RNA polymerase',
            'Amylase and DNA polymerase',
            'DNA polymerase and Restrictase',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Enzyme cắt giới hạn (Restrictase) cắt tạo đầu dính bổ sung ở cả plasmid và gene đích; DNA ligase xúc tác nối liên kết phosphodiester để tạo DNA tái tổ hợp.',
          en: 'Restriction enzymes (restrictases) cleave DNA into compatible sticky ends, and DNA ligase forms phosphodiester bonds to seal recombinant DNA.',
        },
      },
      {
        id: 'e1_p1_9',
        chapter: 'ch3',
        q: {
          vi: 'Thành tựu nào sau đây là ứng dụng tiêu biểu của công nghệ DNA tái tổ hợp trong y học hiện đại?',
          en: 'Which achievement is a classic application of recombinant DNA technology in modern medicine?',
        },
        options: {
          vi: [
            'Tạo giống dưa hấu tam bội không hạt bằng hóa chất colchicine',
            'Chuyển gene tổng hợp hormone Insulin người vào vi khuẩn E. coli để sản xuất đại trà',
            'Lai xa giữa cải bắp và cải củ tạo thể song nhị bội',
            'Chiếu tia gamma gây đột biến tạo giống lúa chịu mặn',
          ],
          en: [
            'Inducing seedless triploid watermelon using colchicine',
            'Transferring the human insulin gene into E. coli for mass production',
            'Distant hybridization of cabbage and radish',
            'Gamma-ray mutagenesis for salt-tolerant rice',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Chuyển gene Insulin người vào E. coli giúp sản xuất hormone trị tiểu đường an toàn, giá thành thấp và số lượng lớn — thành tựu kinh điển của công nghệ gene.',
          en: 'Expressing human insulin in E. coli via recombinant plasmids is a landmark medical application of genetic engineering.',
        },
      },
      {
        id: 'e1_p1_10',
        chapter: 'ch4',
        q: {
          vi: 'Trong một chuỗi thức ăn trên cạn: Cỏ → Châu chấu → Ếch đồng → Rắn hổ mang → Diều hâu. Sinh vật nào thuộc bậc dinh dưỡng cấp 3?',
          en: 'In the terrestrial food chain: Grass → Grasshopper → Frog → Cobra → Hawk, which organism occupies trophic level 3?',
        },
        options: {
          vi: ['Châu chấu', 'Ếch đồng', 'Rắn hổ mang', 'Diều hâu'],
          en: ['Grasshopper', 'Frog', 'Cobra', 'Hawk'],
        },
        answer: 1,
        explain: {
          vi: 'Bậc 1: Cỏ (SX); Bậc 2: Châu chấu (SVTT bậc 1); Bậc 3: Ếch đồng (SVTT bậc 2); Bậc 4: Rắn; Bậc 5: Diều hâu.',
          en: 'Level 1: Grass (producer); Level 2: Grasshopper; Level 3: Frog (secondary consumer).',
        },
      },
      {
        id: 'e1_p1_11',
        chapter: 'ch4',
        q: {
          vi: 'Trong chu trình Carbon toàn cầu, quá trình nào trực tiếp đưa khí CO₂ từ khí quyển đi vào hợp chất hữu cơ của quần xã sinh vật?',
          en: 'In the global carbon cycle, which process directly incorporates atmospheric CO₂ into organic compounds of a biological community?',
        },
        options: {
          vi: [
            'Hô hấp tế bào của động vật',
            'Hoạt động phân giải của nấm và vi khuẩn đất',
            'Quá trình quang hợp của sinh vật sản xuất',
            'Sự đốt cháy nhiên liệu hóa thạch',
          ],
          en: [
            'Cellular respiration in animals',
            'Decomposition by soil fungi and bacteria',
            'Photosynthesis by primary producers',
            'Combustion of fossil fuels',
          ],
        },
        answer: 2,
        explain: {
          vi: 'Sinh vật sản xuất (thực vật, tảo, vi khuẩn lam) hấp thụ CO₂ qua quang hợp để tổng hợp đường và chất hữu cơ.',
          en: 'Primary producers assimilate atmospheric CO₂ via photosynthesis into organic molecules.',
        },
      },
      {
        id: 'e1_p1_12',
        chapter: 'ch4',
        q: {
          vi: 'Biện pháp nào sau đây vừa góp phần bảo tồn đa dạng sinh học ven biển vừa tăng cường hấp thụ Carbon ("carbon xanh") hiệu quả nhất?',
          en: 'Which measure best protects coastal biodiversity while maximizing "blue carbon" sequestration?',
        },
        options: {
          vi: [
            'Xây dựng đê bê tông thay thế hoàn toàn dải thực vật ven bờ',
            'Phục hồi và bảo vệ hệ sinh thái rừng ngập mặn ven biển',
            'Khai thác cạn kiệt thủy sản tầng đáy để tạo không gian nước thoáng',
            'Xả thải nước ngọt công nghiệp trực tiếp ra vùng cửa sông',
          ],
          en: [
            'Replacing all coastal vegetation with concrete seawalls',
            'Restoring and protecting coastal mangrove ecosystems',
            'Overharvesting benthic species to clear water space',
            'Discharging untreated industrial wastewater into estuaries',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Rừng ngập mặn ven biển là bể chứa carbon xanh cực lớn trong sinh khối và trầm tích bùn, đồng thời là vườn ươm sinh vật biển và lá chắn chống xói lở.',
          en: 'Coastal mangroves store vast blue carbon in biomass and sediment while serving as marine nurseries and storm buffers.',
        },
      },
    ],
    part2: [
      {
        id: 'e1_p2_1',
        chapter: 'ch1',
        stem: {
          vi: 'Một đoạn phân tử DNA mạch kép (gene X) ở sinh vật nhân sơ có trình tự một đoạn mạch khuôn 3\'→5\' là: 3\'-TAC-GGA-TTC-ATT-5\'. Các nhà nghiên cứu tiến hành phiên mã và dịch mã đoạn gene này trong ống nghiệm.',
          en: 'A prokaryotic double-stranded DNA segment (gene X) has the template strand sequence 3\'-TAC-GGA-TTC-ATT-5\'. Researchers transcribe and translate this segment in vitro.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Phân tử mRNA được phiên mã từ mạch khuôn trên có trình tự là 5\'-AUG-CCU-AAG-UAA-3\'.',
              en: 'The mRNA transcribed from this template strand has the sequence 5\'-AUG-CCU-AAG-UAA-3\'.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Theo nguyên tắc bổ sung phiên mã (A→U, T→A, G→C, C→G): 3\'-TAC-GGA-TTC-ATT-5\' tạo mRNA 5\'-AUG-CCU-AAG-UAA-3\'.',
              en: 'TRUE. Using transcription base pairing (A→U, T→A, G→C, C→G), 3\'-TAC-GGA-TTC-ATT-5\' yields 5\'-AUG-CCU-AAG-UAA-3\'.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Mạch bổ sung (mạch mã hóa) của đoạn gene X có trình tự 5\'-ATG-CCT-AAG-TAA-3\'.',
              en: 'The complementary (coding) DNA strand has the sequence 5\'-ATG-CCT-AAG-TAA-3\'.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Mạch bổ sung DNA giống trình tự mRNA nhưng thay U bằng T: 5\'-ATG-CCT-AAG-TAA-3\'.',
              en: 'TRUE. The DNA coding strand matches mRNA with T instead of U: 5\'-ATG-CCT-AAG-TAA-3\'.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Trong dịch mã đoạn mRNA trên, tRNA mang amino acid khớp với cả 4 bộ ba kể cả bộ ba cuối 5\'-UAA-3\'.',
              en: 'During translation, tRNAs deliver amino acids to all 4 codons including the final 5\'-UAA-3\'.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Bộ ba 5\'-UAA-3\' là mã kết thúc, không mã hóa amino acid và không có tRNA bình thường mang amino acid khớp vào.',
              en: 'FALSE. 5\'-UAA-3\' is a stop codon; no aminoacyl-tRNA binds to it.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nếu xảy ra đột biến thay cặp G-C ở vị trí nucleotide số 10 của mạch khuôn (trong bộ ba ATT → ATC) thì mRNA vẫn có mã kết thúc là 5\'-UAG-3\', chuỗi polypeptide không đổi.',
              en: 'If a mutation changes the 10th base on the template (ATT → ATC), the resulting mRNA codon becomes 5\'-UAG-3\', leaving the polypeptide unchanged.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Nếu 3\'-ATT-5\' biến thành 3\'-ATC-5\', mRNA chuyển từ 5\'-UAA-3\' sang 5\'-UAG-3\', đều là mã kết thúc nên chiều dài và trình tự polypeptide không thay đổi.',
              en: 'TRUE. Changing 3\'-ATT-5\' to 3\'-ATC-5\' changes 5\'-UAA-3\' to 5\'-UAG-3\', which is also a stop codon.',
            },
          },
        ],
      },
      {
        id: 'e1_p2_2',
        chapter: 'ch2',
        stem: {
          vi: 'Ở một loài thực vật lưỡng bội, xét 2 cặp gene (A,a và B,b) nằm trên cùng một cặp NST tương đồng, trong đó A quy định thân cao trội hoàn toàn so với a quy định thân thấp; B quy định hoa đỏ trội hoàn toàn so với b quy định hoa trắng. Cho cây dị hợp 2 cặp gene có kiểu gene AB/ab tự thụ phấn thu được đời F1.',
          en: 'In a diploid plant, two linked genes (A,a and B,b) reside on the same homologous chromosome pair: A (tall) is completely dominant over a (dwarf), and B (red flower) over b (white). A doubly heterozygous plant AB/ab self-pollinates to produce F1.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Nếu các gene liên kết hoàn toàn (không có hoán vị), cây AB/ab chỉ tạo 2 loại giao tử AB và ab với tỉ lệ bằng nhau.',
              en: 'With complete linkage (no crossing over), the AB/ab plant produces only two gamete types, AB and ab, in equal proportions.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Khi liên kết hoàn toàn, AB/ab giảm phân cho 50% AB và 50% ab.',
              en: 'TRUE. Under complete linkage, AB/ab yields 50% AB and 50% ab gametes.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Nếu liên kết hoàn toàn, đời F1 thu được tỉ lệ kiểu hình là 9 cao, đỏ : 3 cao, trắng : 3 thấp, đỏ : 1 thấp, trắng.',
              en: 'With complete linkage, F1 shows a 9:3:3:1 phenotypic ratio.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Tỉ lệ 9:3:3:1 chỉ có khi phân li độc lập. Khi AB/ab tự thụ phấn liên kết hoàn toàn, F1 cho 1 AB/AB : 2 AB/ab : 1 ab/ab → tỉ lệ kiểu hình là 3 cao, đỏ : 1 thấp, trắng.',
              en: 'FALSE. Complete linkage in AB/ab × AB/ab gives 3 tall red : 1 dwarf white, not 9:3:3:1.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Nếu có hoán vị gene xảy ra ở cả 2 giới với tần số f = 20%, giao tử hoán vị Ab và aB mỗi loại chiếm tỉ lệ 10%.',
              en: 'If crossing over occurs in both sexes at frequency f = 20%, recombinant gametes Ab and aB each account for 10%.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Với AB/ab và f = 20%, giao tử hoán vị Ab = aB = f/2 = 10%, giao tử liên kết AB = ab = (1-f)/2 = 40%.',
              en: 'TRUE. Recombinant gametes Ab and aB each equal f/2 = 10%.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Khi tần số hoán vị càng lớn (tiến tới 50%), tỉ lệ cây thân thấp, hoa trắng (ab/ab) ở đời F1 sẽ tăng lên so với trường hợp liên kết hoàn toàn.',
              en: 'As recombination frequency increases toward 50%, the proportion of double-recessive (ab/ab) F1 offspring increases compared to complete linkage.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Ở cây AB/ab, liên kết hoàn toàn cho ab = 0,5 → ab/ab = 0,25 (25%). Khi f tăng lên 50%, ab giảm xuống 0,25 → ab/ab giảm xuống 0,0625 (6,25%).',
              en: 'FALSE. In AB/ab selfing, ab/ab drops from 25% (complete linkage) down toward 6.25% as f approaches 50%.',
            },
          },
        ],
      },
      {
        id: 'e1_p2_3',
        chapter: 'ch3',
        stem: {
          vi: 'Các nhà công nghệ sinh học sử dụng vector plasmid pBR322 (có gene kháng kháng sinh Ampicillin - ampᴿ và gene kháng Tetracycline - tetᴿ) để chuyển gene mã hóa hormone sinh trưởng người (GH) vào vi khuẩn E. coli. Vị trí cắt của enzyme giới hạn BamHI nằm ngay giữa vùng mã hóa của gene tetᴿ, còn gene ampᴿ vẫn nguyên vẹn.',
          en: 'Biotechnologists use plasmid pBR322 (carrying ampicillin-resistance ampᴿ and tetracycline-resistance tetᴿ genes) to clone the human growth hormone (GH) gene into E. coli. The BamHI restriction site lies inside the coding region of tetᴿ, leaving ampᴿ intact.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Khi chèn thành công đoạn gene GH vào vị trí cắt BamHI, gene tetᴿ của plasmid tái tổ hợp bị bất hoạt.',
              en: 'Inserting the GH gene at the BamHI site inactivates the tetᴿ gene in the recombinant plasmid.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Chèn đoạn gene lạ vào giữa vùng mã hóa của tetᴿ làm đứt gãy khung đọc của gene này (bất hoạt do chèn xen).',
              en: 'TRUE. Insertional inactivation disrupts the tetᴿ coding sequence.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Vi khuẩn E. coli nhận được plasmid tái tổ hợp (có chứa gene GH) sẽ sống được trên môi trường chứa Ampicillin nhưng chết trên môi trường chứa Tetracycline.',
              en: 'E. coli cells carrying the recombinant plasmid survive on ampicillin media but die on tetracycline media.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì ampᴿ còn nguyên vẹn nên vi khuẩn kháng được Ampicillin; còn tetᴿ đã bị hỏng nên nhạy cảm (chết) với Tetracycline.',
              en: 'TRUE. Intact ampᴿ confers ampicillin resistance while disrupted tetᴿ renders cells tetracycline-sensitive.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Vi khuẩn E. coli nhận nhầm plasmid pBR322 tự đóng vòng (không mang gene GH) cũng sẽ chết trên môi trường chứa Tetracycline.',
              en: 'E. coli cells taking up self-ligated pBR322 (without GH) will also die on tetracycline media.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Plasmid tự đóng vòng vẫn giữ nguyên vẹn cả ampᴿ và tetᴿ nên vi khuẩn nhận plasmid này sống được trên cả hai loại kháng sinh.',
              en: 'FALSE. Self-ligated pBR322 retains an intact tetᴿ gene and confers resistance to both antibiotics.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Cặp gene ampᴿ và tetᴿ đóng vai trò là gene đánh dấu giúp phân biệt tế bào nhận plasmid tái tổ hợp với tế bào không nhận hoặc nhận plasmid không mang gene đích.',
              en: 'The ampᴿ and tetᴿ genes serve as selectable markers to distinguish cells with recombinant plasmids from untransformed or non-recombinant cells.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Sàng lọc qua hai môi trường kháng sinh giúp chọn đúng dòng tế bào chứa DNA tái tổ hợp.',
              en: 'TRUE. Antibiotic screening distinguishes transformants with recombinant DNA from empty vectors or untransformed cells.',
            },
          },
        ],
      },
      {
        id: 'e1_p2_4',
        chapter: 'ch4',
        stem: {
          vi: 'Khảo sát lưới thức ăn tại một hồ nước ngọt gồm: Thực vật phù du (Tảo) → Giáp xác nhỏ → Cá rô → Chim bói cá; ngoài ra Ốc bươu cũng ăn Tảo và bị Cá rô ăn thịt. Gần đây, nông dân quanh hồ lạm dụng phân bón NPK hóa học gây rửa trôi mạnh xuống hồ.',
          en: 'A freshwater lake food web includes Phytoplankton (Algae) → Small crustaceans → Perch → Kingfisher; additionally, snails eat Algae and are preyed upon by Perch. Recently, heavy NPK fertilizer runoff entered the lake.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Trong lưới thức ăn trên, Cá rô đồng thời thuộc bậc dinh dưỡng cấp 3 (qua chuỗi có Ốc bươu hoặc Giáp xác).',
              en: 'In this food web, Perch occupies trophic level 3 via both the snail and crustacean pathways.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cả hai chuỗi đều có dạng: Tảo (bậc 1) → Giáp xác/Ốc (bậc 2) → Cá rô (bậc 3).',
              en: 'TRUE. Both pathways place Perch at trophic level 3 (Algae → Crustacean/Snail → Perch).',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Rửa trôi phân bón giàu Nitrogen và Phosphorus có thể gây hiện tượng phú dưỡng, làm tảo bùng phát mạnh ban đầu nhưng sau đó làm giảm O₂ hòa tan do vi khuẩn phân hủy xác tảo.',
              en: 'Excess N and P runoff can cause eutrophication, triggering an initial algal bloom followed by oxygen depletion as bacteria decompose dead algae.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Phú dưỡng làm tảo nở hoa, che ánh sáng tầng đáy và khi tảo chết hàng loạt, vi sinh vật hiếu khí phân hủy tiêu thụ cạn O₂ gây chết cá.',
              en: 'TRUE. Eutrophication drives algal blooms; subsequent bacterial decomposition consumes dissolved O₂, causing hypoxia.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Nếu một loại hóa chất khó phân hủy (như mercury hữu cơ) bị tích tụ trong tảo, nồng độ chất độc trên một đơn vị khối lượng ở Chim bói cá sẽ thấp hơn ở Giáp xác nhỏ.',
              en: 'If a persistent toxin (such as methylmercury) accumulates in algae, its concentration per unit biomass in Kingfisher will be lower than in small crustaceans.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Theo hiện tượng khuếch đại sinh học, chất độc khó phân hủy tăng dần nồng độ qua các bậc dinh dưỡng, nên Chim bói cá (bậc cao nhất) tích tụ nồng độ cao nhất.',
              en: 'FALSE. Due to biomagnification, persistent toxins concentrate at higher trophic levels, peaking in the Kingfisher.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Trồng dải cây thủy sinh ngập nước và thiết lập vùng đệm thực vật quanh bờ hồ là biện pháp sinh học giúp hấp thụ bớt N, P dư thừa để phục hồi hồ.',
              en: 'Planting submerged aquatic vegetation and riparian buffer strips helps absorb excess N and P to restore the lake.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Thảm thực vật vùng đệm giữ đất và hấp thụ N, P rửa trôi trước khi dòng chảy đổ vào hồ.',
              en: 'TRUE. Riparian plant buffers intercept and assimilate excess N and P runoff.',
            },
          },
        ],
      },
    ],
    part3: [
      {
        id: 'e1_p3_1',
        chapter: 'ch1',
        q: {
          vi: 'Một gene có chiều dài 5100 Å, trong đó nucleotide loại A chiếm 20% tổng số nucleotide của gene. Tính số liên kết Hydrogen của gene này.',
          en: 'A gene has a length of 5100 Å, with Adenine (A) accounting for 20% of total nucleotides. Calculate the total number of hydrogen bonds in this gene.',
        },
        accept: ['3900'],
        tolerance: 0,
        unitHint: { vi: 'liên kết H', en: 'H-bonds' },
        explain: {
          vi: 'Tổng số nucleotide N = (5100 / 3,4) × 2 = 3000 nu. A = T = 20% × 3000 = 600; G = C = 1500 - 600 = 900. Số liên kết H = 2A + 3G = 2×600 + 3×900 = 3900.',
          en: 'N = (5100 / 3.4) × 2 = 3000 nt. A = 600, G = 900. H = 2(600) + 3(900) = 3900.',
        },
      },
      {
        id: 'e1_p3_2',
        chapter: 'ch1',
        q: {
          vi: 'Một phân tử DNA ban đầu chứa hoàn toàn N¹⁵ thực hiện tái bản liên tiếp 4 lần trong môi trường chỉ chứa N¹⁴. Sau 4 lần tái bản, có bao nhiêu phân tử DNA con chỉ chứa hoàn toàn N¹⁴ (không còn mạch N¹⁵ gốc)?',
          en: 'One DNA molecule composed entirely of N¹⁵ replicates 4 consecutive times in an N¹⁴-only medium. How many daughter DNA molecules consist purely of N¹⁴?',
        },
        accept: ['14'],
        tolerance: 0,
        unitHint: { vi: 'phân tử DNA', en: 'DNA molecules' },
        explain: {
          vi: 'Sau 4 lần tái bản có 2⁴ = 16 phân tử DNA con. Luôn có 2 phân tử mang 1 mạch N¹⁵ cũ + 1 mạch N¹⁴ mới; nên số phân tử hoàn toàn N¹⁴ = 16 - 2 = 14.',
          en: 'After 4 replications there are 2⁴ = 16 molecules; 2 retain one original N¹⁵ strand, leaving 16 - 2 = 14 purely N¹⁴ molecules.',
        },
      },
      {
        id: 'e1_p3_3',
        chapter: 'ch2',
        q: {
          vi: 'Ở đậu Hà Lan, các cặp gene quy định màu hạt và hình dạng hạt phân li độc lập, trội hoàn toàn. Cho cây dị hợp 2 cặp gene (AaBb) tự thụ phấn. Theo lí thuyết, tỉ lệ phần trăm (%) cây F1 mang cả 2 tính trạng trội (A-B-) là bao nhiêu?',
          en: 'In pea plants, two independently assorting genes show complete dominance. If an AaBb plant self-pollinates, what percentage (%) of F1 offspring show both dominant traits (A-B-)?',
        },
        accept: ['56.25', '56,25'],
        tolerance: 0.05,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'AaBb × AaBb tạo 9/16 A-B-. Tỉ lệ phần trăm = (9 / 16) × 100% = 56,25%.',
          en: 'AaBb × AaBb yields 9/16 A-B-, which equals 56.25%.',
        },
      },
      {
        id: 'e1_p3_4',
        chapter: 'ch2',
        q: {
          vi: 'Một cá thể có kiểu gene AB/ab thực hiện giảm phân tạo giao tử, biết hoán vị gene xảy ra với tần số f = 24%. Tỉ lệ phần trăm (%) giao tử Ab được tạo ra là bao nhiêu?',
          en: 'An individual of genotype AB/ab undergoes meiosis with a recombination frequency of f = 24%. What percentage (%) of gametes are Ab?',
        },
        accept: ['12'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'Ở kiểu gene AB/ab, Ab là giao tử hoán vị nên chiếm tỉ lệ f / 2 = 24% / 2 = 12%.',
          en: 'In AB/ab, Ab is a recombinant gamete, so its frequency is f / 2 = 24% / 2 = 12%.',
        },
      },
      {
        id: 'e1_p3_5',
        chapter: 'ch3',
        q: {
          vi: 'Một vector plasmid dạng vòng kép có đúng 3 vị trí cắt đặc hiệu của enzyme giới hạn EcoRI. Khi xử lý hoàn toàn plasmid này bằng EcoRI thì thu được bao nhiêu đoạn DNA mạch thẳng?',
          en: 'A circular plasmid has 3 specific recognition sites for EcoRI. Complete digestion with EcoRI produces how many linear DNA fragments?',
        },
        accept: ['3'],
        tolerance: 0,
        unitHint: { vi: 'đoạn DNA', en: 'fragments' },
        explain: {
          vi: 'Trên phân tử DNA dạng vòng, n vị trí cắt tạo ra đúng n đoạn thẳng. Với 3 vị trí cắt sẽ thu được 3 đoạn.',
          en: 'A circular DNA molecule cut at n restriction sites yields n linear fragments (3 fragments here).',
        },
      },
      {
        id: 'e1_p3_6',
        chapter: 'ch4',
        q: {
          vi: 'Trong một hệ sinh thái, sinh vật sản xuất tích lũy được 450.000 kcal năng lượng. Biết hiệu suất sinh thái chuyển hóa giữa các bậc dinh dưỡng kế tiếp đều là 10%. Năng lượng tích lũy được ở sinh vật tiêu thụ bậc 2 là bao nhiêu kcal?',
          en: 'In an ecosystem, primary producers store 450,000 kcal. Assuming 10% ecological efficiency between each consecutive trophic level, how many kcal are stored in secondary consumers?',
        },
        accept: ['4500', '4.500'],
        tolerance: 0,
        unitHint: { vi: 'kcal', en: 'kcal' },
        explain: {
          vi: 'Sinh vật tiêu thụ bậc 1 nhận 10% × 450.000 = 45.000 kcal. Sinh vật tiêu thụ bậc 2 nhận 10% × 45.000 = 4500 kcal.',
          en: 'Primary consumers receive 45,000 kcal (10%), and secondary consumers receive 4500 kcal (10% of 45,000).',
        },
      },
    ],
  },

  // ==================== ĐỀ SỐ 2 ====================
  {
    id: 'exam_2',
    number: 2,
    title: {
      vi: 'Đề luyện thi số 2 • Thực nghiệm & Tình huống Y-Sinh',
      en: 'Mock Exam 2 • Experimental & Biomedical Scenarios',
    },
    subtitle: {
      vi: 'Tập trung vận dụng thí nghiệm kinh điển, đột biến, di truyền y học và chu trình sinh địa hóa.',
      en: 'Focuses on classic experiments, mutations, medical genetics, and biogeochemical cycles.',
    },
    durationMinutes: 50,
    part1: [
      {
        id: 'e2_p1_1',
        chapter: 'ch1',
        q: {
          vi: 'Đặc điểm nào của mã di truyền cho phép sử dụng vi khuẩn E. coli để tổng hợp chính xác chuỗi polypeptide insulin của người?',
          en: 'Which property of the genetic code allows E. coli to accurately synthesize human insulin polypeptide from a human gene?',
        },
        options: {
          vi: [
            'Tính thoái hóa của mã di truyền',
            'Tính phổ biến của mã di truyền',
            'Tính đặc hiệu của bộ ba mở đầu',
            'Mã di truyền được đọc theo từng cụm 4 nucleotide',
          ],
          en: [
            'Degeneracy of the genetic code',
            'Universality of the genetic code',
            'Specificity of the start codon',
            'Four-nucleotide reading frame',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Tính phổ biến nghĩa là hầu hết các loài sinh vật (từ vi khuẩn đến người) đều dùng chung một bảng mã di truyền, làm cơ sở cho công nghệ chuyển gene.',
          en: 'The universality of the genetic code means nearly all organisms use the same codon dictionary, enabling cross-species gene expression.',
        },
      },
      {
        id: 'e2_p1_2',
        chapter: 'ch1',
        q: {
          vi: 'Hội chứng Down ở người là hậu quả của dạng đột biến số lượng NST nào sau đây?',
          en: 'Down syndrome in humans results from which numerical chromosomal mutation?',
        },
        options: {
          vi: [
            'Thể một (2n - 1) ở cặp NST số 21',
            'Thể ba (2n + 1) ở cặp NST số 21',
            'Thể tam bội (3n) toàn bộ bộ NST',
            'Thể ba ở cặp NST giới tính (XXY)',
          ],
          en: [
            'Monosomy (2n - 1) for chromosome 21',
            'Trisomy (2n + 1) for chromosome 21',
            'Triploidy (3n) across the entire genome',
            'Sex chromosome trisomy (XXY)',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Người mắc hội chứng Down có 3 chiếc NST số 21 (2n + 1 = 47), thường do không phân li cặp NST 21 trong giảm phân tạo giao tử.',
          en: 'Down syndrome is caused by trisomy 21 (2n + 1 = 47 chromosomes).',
        },
      },
      {
        id: 'e2_p1_3',
        chapter: 'ch1',
        q: {
          vi: 'Một đột biến điểm làm thay đổi 1 cặp nucleotide trên gene khiến codon mã hóa amino acid đột ngột biến thành codon kết thúc (UAA). Chuỗi polypeptide tạo ra sẽ bị ảnh hưởng như thế nào?',
          en: 'A point mutation converts an internal amino acid codon into a stop codon (UAA). How is the resulting polypeptide affected?',
        },
        options: {
          vi: [
            'Chuỗi polypeptide dài hơn bình thường',
            'Chỉ thay đổi duy nhất 1 amino acid mà giữ nguyên chiều dài',
            'Chuỗi polypeptide bị ngắn lại (kết thúc sớm) và thường mất chức năng',
            'Toàn bộ các amino acid từ vị trí đột biến về sau bị dịch khung nhưng vẫn tổng hợp tới mã kết thúc cũ',
          ],
          en: [
            'The polypeptide becomes longer than normal',
            'Only a single amino acid changes while length stays identical',
            'The polypeptide is truncated early and usually non-functional',
            'All downstream amino acids frameshift to the original stop codon',
          ],
        },
        answer: 2,
        explain: {
          vi: 'Đây là đột biến vô nghĩa (nonsense mutation), khiến ribosome dừng dịch mã sớm tại bộ ba kết thúc mới, tạo chuỗi polypeptide ngắn hơn bình thường.',
          en: 'A nonsense mutation introduces a premature stop codon, producing a truncated polypeptide.',
        },
      },
      {
        id: 'e2_p1_4',
        chapter: 'ch2',
        q: {
          vi: 'Ở người, bệnh máu khó đông do allele lặn (h) nằm trên vùng không tương đồng của NST giới tính X quy định, allele H quy định máu đông bình thường. Một cặp vợ chồng đều bình thường sinh được một con trai bị máu khó đông. Kiểu gene của cặp vợ chồng này là gì?',
          en: 'In humans, hemophilia is caused by an X-linked recessive allele (h). A phenotypically normal couple has a son with hemophilia. What are the parents\' genotypes?',
        },
        options: {
          vi: ['XᴴXᴴ × XᴴY', 'XᴴXʰ × XᴴY', 'XᴴXʰ × XʰY', 'XʰXʰ × XᴴY'],
          en: ['XᴴXᴴ × XᴴY', 'XᴴXʰ × XᴴY', 'XᴴXʰ × XʰY', 'XʰXʰ × XᴴY'],
        },
        answer: 1,
        explain: {
          vi: 'Bố bình thường phải có kiểu gene XᴴY. Con trai bệnh (XʰY) nhận Y từ bố và nhận Xʰ từ mẹ; mẹ bình thường nên mẹ phải dị hợp XᴴXʰ.',
          en: 'The normal father is XᴴY. The affected son (XʰY) receives Y from his father and Xʰ from his carrier mother (XᴴXʰ).',
        },
      },
      {
        id: 'e2_p1_5',
        chapter: 'ch2',
        q: {
          vi: 'Hiện tượng nhiều cặp gene không allele cùng tác động cộng gộp lên sự biểu hiện một tính trạng số lượng (như màu da người, chiều cao cây, khối lượng hạt) dẫn đến điều gì?',
          en: 'Additive polygenic inheritance (such as human skin pigmentation or grain weight) typically results in what pattern?',
        },
        options: {
          vi: [
            'Chỉ có 2 kiểu hình đối lập rõ rệt ở đời con',
            'Tạo dải biến dị kiểu hình liên tục với nhiều mức độ trung gian',
            'Tuân theo tỉ lệ kiểu hình cố định 3:1 ở mọi thế hệ',
            'Mọi cá thể đời con đều giống hệt kiểu hình của mẹ',
          ],
          en: [
            'Only two sharply contrasting phenotypes',
            'A continuous range of phenotypic variation across intermediate levels',
            'A fixed 3:1 ratio in every generation',
            'All offspring strictly matching the maternal phenotype',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Trong tương tác cộng gộp, mỗi allele trội góp một phần nhỏ như nhau vào mức độ biểu hiện tính trạng, tạo nên phổ biến dị liên tục (hình chuông).',
          en: 'In polygenic additive traits, each dominant allele contributes incrementally, producing continuous phenotypic variation.',
        },
      },
      {
        id: 'e2_p1_6',
        chapter: 'ch2',
        q: {
          vi: 'Loại biến dị nào sau đây KHÔNG di truyền cho thế hệ sau qua sinh sản hữu tính?',
          en: 'Which type of variation is NOT inherited by offspring through sexual reproduction?',
        },
        options: {
          vi: [
            'Biến dị tổ hợp do phân li độc lập',
            'Đột biến điểm phát sinh trong tế bào sinh dục tạo giao tử',
            'Thường biến (sự mềm dẻo kiểu hình) do cây hoa cẩm tú cầu đổi màu theo pH đất',
            'Đột biến lặp đoạn NST có trong hợp tử',
          ],
          en: [
            'Combinatorial variation from independent assortment',
            'Point mutations in germ cells',
            'Phenotypic plasticity (modifications), such as hydrangea flower color changing with soil pH',
            'Chromosomal duplication present in the zygote',
          ],
        },
        answer: 2,
        explain: {
          vi: 'Thường biến chỉ là sự thay đổi kiểu hình của cùng một kiểu gene trước môi trường khác nhau, không làm biến đổi vật chất di truyền nên không di truyền.',
          en: 'Phenotypic plasticity modifies phenotype in response to environment without altering DNA sequence, so it is not inherited.',
        },
      },
      {
        id: 'e2_p1_7',
        chapter: 'ch2',
        q: {
          vi: 'Ở ruồi giấm, khi lai phân tích con đực dị hợp 2 cặp gene liên kết (BV/bv × bv/bv), đời con chỉ thu được 50% BV/bv và 50% bv/bv. Kết quả này chứng minh điều gì?',
          en: 'In Drosophila, a testcross of a doubly heterozygous male (BV/bv × bv/bv) yields strictly 50% BV/bv and 50% bv/bv. What does this demonstrate?',
        },
        options: {
          vi: [
            'Hai cặp gene phân li độc lập nhau',
            'Ở ruồi giấm đực không xảy ra hoán vị gene (liên kết hoàn toàn)',
            'Tần số hoán vị gene ở ruồi giấm đực là 50%',
            'Gene B gây chết ở trạng thái đồng hợp',
          ],
          en: [
            'The two genes assort independently',
            'Crossing over does not occur in male Drosophila (complete linkage)',
            'Male Drosophila has a 50% recombination frequency',
            'Allele B is homozygous lethal',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Ruồi giấm đực không xảy ra trao đổi chéo trong giảm phân nên chỉ tạo 2 loại giao tử liên kết BV và bv, cho tỉ lệ 1:1 khi lai phân tích.',
          en: 'Male Drosophila exhibits complete linkage (no crossing over in meiosis), producing only parental gametes.',
        },
      },
      {
        id: 'e2_p1_8',
        chapter: 'ch3',
        q: {
          vi: 'Trong kĩ thuật chuyển gene vào tế bào động vật hoặc thực vật, vì sao cần sử dụng vector plasmid hoặc virus đã được làm suy yếu?',
          en: 'In gene transfer into animal or plant cells, why must a plasmid or disarmed viral vector be used?',
        },
        options: {
          vi: [
            'Để tiêu diệt hoàn toàn bộ NST gốc của tế bào nhận',
            'Để đưa gene ngoại lai xâm nhập vào tế bào nhận và tự nhân đôi/biểu hiện ổn định',
            'Để phân giải màng cellulose của tế bào thực vật',
            'Để ngăn chặn quá trình phiên mã của tất cả các gene nội sinh',
          ],
          en: [
            'To destroy the host cell\'s native chromosomes',
            'To deliver the foreign gene into host cells and enable replication/expression',
            'To digest plant cell walls directly',
            'To shut down transcription of all host genes',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Vector đóng vai trò "phương tiện" vận chuyển DNA tái tổ hợp vào tế bào chủ và mang trình tự khởi đầu sao chép (ori) giúp gene đích tồn tại, nhân dòng.',
          en: 'Vectors carry recombinant DNA into host cells and provide origins of replication or integration for stable maintenance.',
        },
      },
      {
        id: 'e2_p1_9',
        chapter: 'ch3',
        q: {
          vi: 'Giống "Gạo Vàng" (Golden Rice) được tạo ra bằng công nghệ gene mang lại giá trị dinh dưỡng nổi bật nào cho sức khỏe cộng đồng?',
          en: 'What key nutritional benefit does genetically engineered Golden Rice provide to public health?',
        },
        options: {
          vi: [
            'Tổng hợp β-carotene (tiền chất Vitamin A) trong nội nhũ hạt gạo giúp phòng chống mù lòa',
            'Tạo hàm lượng Insulin cao thay thế thuốc tiêm cho người tiểu đường',
            'Chứa kháng sinh tự nhiên tiêu diệt toàn bộ vi khuẩn đường ruột',
            'Không cần nước và ánh sáng vẫn có thể quang hợp tạo tinh bột',
          ],
          en: [
            'Synthesizes β-carotene (provitamin A) in the grain endosperm to prevent blindness',
            'Produces high levels of insulin for diabetic patients',
            'Contains natural antibiotics that sterilize gut bacteria',
            'Performs photosynthesis without light or water',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Gạo Vàng được chuyển các gene tổng hợp β-carotene (tiền vitamin A) vào nội nhũ hạt, giúp phòng ngừa thiếu hụt Vitamin A.',
          en: 'Golden Rice expresses β-carotene biosynthesis genes in endosperm to combat Vitamin A deficiency.',
        },
      },
      {
        id: 'e2_p1_10',
        chapter: 'ch4',
        q: {
          vi: 'Trong chu trình Nitrogen, nhóm sinh vật nào thực hiện quá trình cố định đạm (chuyển hóa khí N₂ tự do trong không khí thành NH₃/NH₄⁺ cho cây trồng)?',
          en: 'In the nitrogen cycle, which group of organisms performs nitrogen fixation (converting atmospheric N₂ into NH₃/NH₄⁺)?',
        },
        options: {
          vi: [
            'Vi khuẩn phản nitrate hóa trong đất yếm khí',
            'Vi khuẩn cố định đạm (như Rhizobium sống cộng sinh trong nốt sần cây họ Đậu)',
            'Động vật ăn cỏ và côn trùng thụ phấn',
            'Thực vật hạt kín bậc cao tự cố định trực tiếp không cần vi sinh vật',
          ],
          en: [
            'Denitrifying bacteria in anaerobic soil',
            'Nitrogen-fixing bacteria (such as Rhizobium in legume root nodules)',
            'Herbivores and pollinating insects',
            'Higher angiosperms independently fixing N₂ without microbes',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Vi khuẩn cố định đạm sở hữu hệ enzyme nitrogenase có khả năng khử N₂ thành NH₃/NH₄⁺ mà thực vật hấp thụ được.',
          en: 'Nitrogen-fixing bacteria possess nitrogenase enzymes that convert N₂ gas into plant-usable ammonia.',
        },
      },
      {
        id: 'e2_p1_11',
        chapter: 'ch4',
        q: {
          vi: 'Một loài ngoại lai xâm lấn được đưa vào hệ sinh thái mới không có thiên địch kiểm soát sẽ gây ra hệ lụy nào phổ biến nhất?',
          en: 'Introducing an invasive alien species into a new ecosystem lacking natural predators most commonly causes which outcome?',
        },
        options: {
          vi: [
            'Làm tăng ngay độ bền vững và đa dạng loài bản địa',
            'Phát triển bùng phát, cạnh tranh lấn át và đẩy các loài bản địa đến nguy cơ suy giảm hoặc tuyệt chủng',
            'Tự động biến mất sau 1 thế hệ vì thiếu đột biến',
            'Giảm hoàn toàn tốc độ sinh sản của chính loài ngoại lai đó',
          ],
          en: [
            'Immediately increases stability and native species richness',
            'Explosive growth that outcompetes native species toward decline or extinction',
            'Disappears automatically after one generation',
            'Completely halts its own reproduction rate',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Do thoát khỏi sự khống chế của thiên địch và dịch bệnh tự nhiên, sinh vật ngoại lai xâm lấn thường chiếm lĩnh ổ sinh thái và làm suy giảm đa dạng sinh học bản địa.',
          en: 'Freed from natural predators, invasive species often outcompete native organisms and reduce biodiversity.',
        },
      },
      {
        id: 'e2_p1_12',
        chapter: 'ch4',
        q: {
          vi: 'Trong tháp sinh thái, loại tháp nào LUÔN có dạng chuẩn (đáy rộng, đỉnh hẹp) ở mọi hệ sinh thái bền vững trên Trái Đất?',
          en: 'Among ecological pyramids, which type ALWAYS has an upright shape (broad base, narrow apex) in any stable ecosystem?',
        },
        options: {
          vi: ['Tháp số lượng', 'Tháp sinh khối', 'Tháp năng lượng', 'Tháp mật độ'],
          en: ['Pyramid of numbers', 'Pyramid of biomass', 'Pyramid of energy', 'Pyramid of density'],
        },
        answer: 2,
        explain: {
          vi: 'Do năng lượng bị thất thoát khoảng 90% qua hô hấp và chất thải ở mỗi bậc dinh dưỡng, dòng năng lượng luôn giảm dần từ đáy lên đỉnh nên tháp năng lượng không bao giờ bị đảo ngược.',
          en: 'Because ~90% of energy is lost at each trophic transfer, energy always decreases upward, so the pyramid of energy is never inverted.',
        },
      },
    ],
    part2: [
      {
        id: 'e2_p2_1',
        chapter: 'ch1',
        stem: {
          vi: 'Các nhà khoa học theo dõi quá trình điều hòa Operon Lac ở ba chủng vi khuẩn E. coli đột biến khác nhau trong điều kiện môi trường có hoặc không có đường Lactose.',
          en: 'Scientists monitor Lac Operon regulation in three mutant E. coli strains under media with or without lactose.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Ở chủng bình thường, khi bổ sung Lactose vào môi trường, một lượng nhỏ dẫn xuất allolactose gắn vào protein ức chế làm mất khả năng bám vào vùng vận hành O.',
              en: 'In wild-type E. coli, adding lactose produces allolactose, which binds the repressor protein and prevents it from binding the operator O.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Lactose (dưới dạng allolactose) đóng vai trò chất cảm ứng làm biến đổi cấu hình không gian của protein ức chế, mở khóa vùng O.',
              en: 'TRUE. Allolactose acts as an inducer, changing repressor conformation so it releases from operator O.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Nếu chủng đột biến 1 bị hỏng hoàn toàn vùng khởi động (Promoter - P) làm RNA polymerase không bám được thì ngay cả khi có Lactose, các gene Z, Y, A vẫn không phiên mã.',
              en: 'If Mutant 1 has a non-functional Promoter (P) preventing RNA polymerase binding, Z, Y, and A fail to transcribe even with lactose present.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vùng P là nơi RNA polymerase bám vào để khởi động phiên mã; nếu hỏng P thì operon tắt vĩnh viễn.',
              en: 'TRUE. Without a functional Promoter for RNA polymerase attachment, transcription cannot initiate regardless of lactose.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Nếu chủng đột biến 2 bị mất đoạn vùng vận hành O (protein ức chế không thể bám vào O) thì operon chỉ hoạt động khi có Lactose và tự tắt khi hết Lactose.',
              en: 'If Mutant 2 lacks a functional Operator O (repressor cannot bind), the operon turns on only when lactose is added and turns off without lactose.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Khi vùng O bị hỏng không cho protein ức chế bám vào, RNA polymerase sẽ phiên mã liên tục nhóm gene cấu trúc Z, Y, A kể cả khi không có Lactose.',
              en: 'FALSE. An operator mutation blocking repressor binding leads to constitutive (always-on) transcription even without lactose.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nếu gene điều hòa R bị đột biến làm mất chức năng tổng hợp protein ức chế, tế bào E. coli cũng sẽ tổng hợp enzyme phân giải lactose liên tục.',
              en: 'If regulatory gene R mutates to produce no functional repressor, E. coli continuously synthesizes lactose-metabolizing enzymes.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Không có protein ức chế hoạt động để khóa vùng O thì Operon Lac luôn ở trạng thái BẬT.',
              en: 'TRUE. Without an active repressor protein to block O, transcription stays continuously active.',
            },
          },
        ],
      },
      {
        id: 'e2_p2_2',
        chapter: 'ch2',
        stem: {
          vi: 'Phân tích một phả hệ gia đình theo dõi bệnh di truyền hiếm gặp (mất sắc tố mống mắt) do 1 cặp allele A/a quy định: Bố (I-1) và mẹ (I-2) đều bình thường sinh ra người con gái (II-2) bị bệnh và người con trai (II-3) bình thường. Người con trai (II-3) kết hôn với một phụ nữ bình thường (II-4) có em trai bị bệnh này.',
          en: 'A pedigree tracks a rare disorder controlled by one gene (A/a): Normal parents I-1 and I-2 have an affected daughter II-2 and a normal son II-3. Son II-3 marries a normal woman II-4 whose brother has the same disorder (from normal parents).',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Bệnh do allele lặn nằm trên NST thường quy định.',
              en: 'The disorder is caused by an autosomal recessive allele.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Bố mẹ bình thường sinh con gái bị bệnh → bệnh do allele lặn quy định và không thể nằm trên X (vì nếu nằm trên X thì bố I-1 phải bị bệnh).',
              en: 'TRUE. Two unaffected parents having an affected daughter rules out X-linked recessive and confirms autosomal recessive inheritance.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Kiểu gene của bố (I-1) và mẹ (I-2) chắc chắn đều là dị hợp tử Aa.',
              en: 'Both parents I-1 and I-2 must have the heterozygous genotype Aa.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Để sinh con gái bệnh (aa) trong khi cả 2 bố mẹ đều bình thường, cả I-1 và I-2 đều phải mang 1 allele lặn a (Aa × Aa).',
              en: 'TRUE. Normal parents of an aa child must both carry the recessive allele (Aa × Aa).',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Xác suất người con trai II-3 mang kiểu gene dị hợp tử (Aa) là 1/2.',
              en: 'The probability that unaffected son II-3 is heterozygous (Aa) is 1/2.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Từ Aa × Aa, các kiểu gene bình thường là 1 AA : 2 Aa. Vì II-3 đã biết là bình thường, xác suất II-3 có kiểu gene Aa là 2/3.',
              en: 'FALSE. Among unaffected offspring (1 AA : 2 Aa) from Aa × Aa, the probability of being Aa is 2/3.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Xác suất để cặp vợ chồng II-3 và II-4 sinh được đứa con đầu lòng bị bệnh là 1/9.',
              en: 'The probability that couple II-3 and II-4 have an affected first child (aa) is 1/9.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cả II-3 và II-4 đều có xác suất mang kiểu gene Aa là 2/3. Xác suất sinh con aa = (2/3) × (2/3) × (1/4) = 1/9.',
              en: 'TRUE. Both II-3 and II-4 have a 2/3 chance of being Aa, so P(aa) = (2/3) × (2/3) × (1/4) = 1/9.',
            },
          },
        ],
      },
      {
        id: 'e2_p2_3',
        chapter: 'ch3',
        stem: {
          vi: 'Nhằm bảo tồn giống cừu sữa quý hiếm, nhóm nghiên cứu thực hiện quy trình nhân bản vô tính động vật: lấy nhân từ tế bào tuyến vú của cừu cái A (kiểu gene X), chuyển vào tế bào trứng đã loại bỏ nhân của cừu cái B (kiểu gene Y), kích thích phát triển thành phôi rồi cấy vào tử cung cừu cái C mang thai hộ sinh ra cừu con D.',
          en: 'To clone a rare dairy sheep, researchers transfer a nucleus from a mammary cell of ewe A into an enucleated egg from ewe B, stimulate embryonic development, and implant the embryo into surrogate ewe C to give birth to lamb D.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Cừu con D có kiểu gene nhân và ngoại hình giống hệt cừu cho nhân A.',
              en: 'Lamb D possesses the nuclear genome and physical traits identical to nuclear donor ewe A.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Toàn bộ hệ gene trong nhân của cừu con D có nguồn gốc từ tế bào tuyến vú của cừu A.',
              en: 'TRUE. Lamb D\'s nuclear DNA originates entirely from ewe A\'s mammary cell.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'DNA ty thể trong tế bào chất của cừu con D chủ yếu được thừa hưởng từ cừu cái cho trứng B.',
              en: 'Mitochondrial DNA in lamb D is primarily inherited from egg donor ewe B.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Trứng đã loại bỏ nhân của cừu B vẫn giữ nguyên tế bào chất chứa ty thể.',
              en: 'TRUE. The enucleated egg from B retains its cytoplasmic mitochondria.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Cừu mang thai hộ C truyền một nửa số NST trong nhân cho cừu con D qua nhau thai.',
              en: 'Surrogate ewe C contributes half of the nuclear chromosomes to lamb D across the placenta.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Cừu C chỉ đóng vai trò nuôi dưỡng phôi phát triển trong tử cung, không đóng góp vật chất di truyền cho cừu D.',
              en: 'FALSE. Surrogate C only nourishes the developing fetus and contributes no genetic material.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nhân bản vô tính có thể giúp nhân nhanh số lượng cá thể có kiểu gene quý hiếm hoặc tạo động vật chuyển gene đồng nhất trong dược phẩm sinh học.',
              en: 'Reproductive cloning helps rapidly propagate elite genotypes or identical transgenic animals for biopharmaceuticals.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Nhân bản bảo tồn nguyên vẹn kiểu gene ưu tú từ tế bào soma.',
              en: 'TRUE. Cloning preserves and multiplies valuable nuclear genotypes directly.',
            },
          },
        ],
      },
      {
        id: 'e2_p2_4',
        chapter: 'ch4',
        stem: {
          vi: 'Nghiên cứu sự biến động số lượng cá thể của quần thể cá trích ở vùng biển ôn đới qua 10 năm ghi nhận các đặc trưng cấu trúc và yếu tố giới hạn.',
          en: 'A 10-year study tracks population size fluctuations and limiting factors in a temperate-sea herring population.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Tỉ lệ nhóm tuổi trước sinh sản lớn hơn nhóm tuổi sinh sản cho thấy quần thể đang ở trạng thái phát triển (tăng trưởng).',
              en: 'A pre-reproductive age group larger than the reproductive group indicates an expanding population.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Tháp tuổi đáy rộng (nhiều cá thể non) đặc trưng cho quần thể đang phát triển.',
              en: 'TRUE. A broad-based age pyramid signals a growing population.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Tỉ lệ giới tính đực : cái xấp xỉ 1:1 là đặc trưng phổ biến giúp tối đa hóa hiệu quả thụ tinh ở phần lớn loài giao phối ngẫu nhiên.',
              en: 'An approximate 1:1 sex ratio is common and supports reproductive efficiency in most sexually reproducing populations.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Ở đa số loài, tỉ lệ giới tính xấp xỉ 1:1 đảm bảo tiềm năng sinh sản ổn định.',
              en: 'TRUE. Most species maintain roughly a 1:1 sex ratio.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Biến động số lượng cá hàng năm do mùa đông băng giá bất thường kéo dài là kiểu biến động phụ thuộc mật độ.',
              en: 'Sharp annual declines caused by an unusually severe freezing winter represent density-dependent regulation.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Thời tiết khắc nghiệt (băng giá, bão lũ, hạn hán) là nhân tố vô sinh, gây biến động KHÔNG phụ thuộc mật độ.',
              en: 'FALSE. Severe weather is an abiotic, density-independent limiting factor.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Khi kích thước quần thể vượt quá sức chứa môi trường, sự cạnh tranh thức ăn và dịch bệnh tăng mạnh (nhân tố phụ thuộc mật độ) kéo kích thước quần thể về mức cân bằng.',
              en: 'When population size exceeds carrying capacity, intensified food competition and disease (density-dependent factors) pull it back toward equilibrium.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cạnh tranh cùng loài, vật ăn thịt và dịch bệnh là các cơ chế điều chỉnh mật độ phụ thuộc mật độ.',
              en: 'TRUE. Competition, predation, and disease intensify with density to stabilize population size.',
            },
          },
        ],
      },
    ],
    part3: [
      {
        id: 'e2_p3_1',
        chapter: 'ch1',
        q: {
          vi: 'Một phân tử mRNA trưởng thành dùng làm khuôn dịch mã dài 4080 Å (tính từ mã mở đầu đến hết 1 mã kết thúc ở cuối). Chuỗi polypeptide hoàn chỉnh (sau khi cắt amino acid mở đầu Met) gồm bao nhiêu amino acid?',
          en: 'A mature mRNA template (from start codon through one terminal stop codon) is 4080 Å long. How many amino acids remain in the finished polypeptide after removing the initiator Met?',
        },
        accept: ['398'],
        tolerance: 0,
        unitHint: { vi: 'amino acid', en: 'amino acids' },
        explain: {
          vi: 'Số ribonucleotide rN = 4080 / 3,4 = 1200. Số bộ ba = 1200 / 3 = 400. Trừ 1 bộ ba kết thúc (không mã hóa aa) và 1 Met mở đầu bị cắt bỏ = 400 - 2 = 398 amino acid.',
          en: 'rN = 4080 / 3.4 = 1200 nt → 400 codons. Subtracting 1 stop codon and 1 excised Met leaves 398 amino acids.',
        },
      },
      {
        id: 'e2_p3_2',
        chapter: 'ch1',
        q: {
          vi: 'Một đột biến điểm làm thay thế đúng 1 cặp G-C trong gene bằng 1 cặp A-T. Tổng số liên kết Hydrogen của gene đột biến giảm đi bao nhiêu liên kết so với gene ban đầu?',
          en: 'A point mutation replaces one G-C base pair with an A-T base pair. By how many hydrogen bonds does the mutant gene decrease?',
        },
        accept: ['1'],
        tolerance: 0,
        unitHint: { vi: 'liên kết H', en: 'H-bond' },
        explain: {
          vi: 'Cặp G-C có 3 liên kết H, còn cặp A-T có 2 liên kết H. Do đó thay 1 cặp G-C bằng 1 cặp A-T làm giảm 3 - 2 = 1 liên kết H.',
          en: 'G-C has 3 H-bonds while A-T has 2, so replacing G-C with A-T reduces H-bonds by 1.',
        },
      },
      {
        id: 'e2_p3_3',
        chapter: 'ch2',
        q: {
          vi: 'Ở ruồi giấm, allele M quy định mắt đỏ trội hoàn toàn so với allele m quy định mắt trắng; gene nằm trên vùng không tương đồng của NST giới tính X. Thực hiện phép lai XᴹXᵐ × XᴹY. Theo lí thuyết, ruồi đực mắt trắng chiếm tỉ lệ bao nhiêu phần trăm (%) trong tổng số cá thể F1?',
          en: 'In Drosophila, X-linked allele M (red eyes) is dominant over m (white eyes). In the cross XᴹXᵐ × XᴹY, what percentage (%) of total F1 offspring are white-eyed males?',
        },
        accept: ['25'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'XᴹXᵐ × XᴹY tạo 4 tổ hợp bằng nhau: 1 XᴹXᴹ : 1 XᴹXᵐ : 1 XᴹY : 1 XᵐY. Ruồi đực mắt trắng (XᵐY) chiếm 1/4 = 25%.',
          en: 'The cross yields 1/4 XᵐY white-eyed males = 25%.',
        },
      },
      {
        id: 'e2_p3_4',
        chapter: 'ch2',
        q: {
          vi: 'Xét phép lai P: AaBbDd × AabbDd (biết các cặp gene phân li độc lập nhau). Theo lí thuyết, số loại kiểu gene tối đa có thể xuất hiện ở đời con F1 là bao nhiêu?',
          en: 'Consider the cross AaBbDd × AabbDd with independently assorting genes. What is the maximum number of distinct genotypes in F1?',
        },
        accept: ['18'],
        tolerance: 0,
        unitHint: { vi: 'kiểu gene', en: 'genotypes' },
        explain: {
          vi: 'Aa × Aa cho 3 kiểu gene (AA, Aa, aa); Bb × bb cho 2 kiểu gene (Bb, bb); Dd × Dd cho 3 kiểu gene (DD, Dd, dd). Tổng số kiểu gene = 3 × 2 × 3 = 18.',
          en: 'Aa×Aa gives 3 genotypes; Bb×bb gives 2; Dd×Dd gives 3. Total = 3 × 2 × 3 = 18.',
        },
      },
      {
        id: 'e2_p3_5',
        chapter: 'ch3',
        q: {
          vi: 'Một tế bào vi khuẩn E. coli mang plasmid tái tổ hợp được nuôi trong điều kiện tối ưu với thời gian thế hệ (1 lần phân chia) là 20 phút. Từ 1 tế bào ban đầu, sau 2 giờ nuôi cấy sẽ tạo ra tổng cộng bao nhiêu tế bào vi khuẩn?',
          en: 'An E. coli cell carrying a recombinant plasmid divides every 20 minutes under optimal conditions. Starting from 1 cell, how many bacterial cells exist after 2 hours?',
        },
        accept: ['64'],
        tolerance: 0,
        unitHint: { vi: 'tế bào', en: 'cells' },
        explain: {
          vi: '2 giờ = 120 phút, ứng với k = 120 / 20 = 6 lần phân chia. Số tế bào thu được = 2⁶ = 64 tế bào.',
          en: '2 hours = 120 min = 6 generations (120/20). Number of cells = 2⁶ = 64.',
        },
      },
      {
        id: 'e2_p3_6',
        chapter: 'ch4',
        q: {
          vi: 'Một khu bảo tồn thiên nhiên có diện tích 60 km² ghi nhận được quần thể nai gồm 480 cá thể. Mật độ cá thể của quần thể nai trong khu bảo tồn này là bao nhiêu cá thể/km²?',
          en: 'A 60 km² nature reserve hosts a deer population of 480 individuals. What is the population density (individuals/km²)?',
        },
        accept: ['8'],
        tolerance: 0,
        unitHint: { vi: 'cá thể/km²', en: 'ind./km²' },
        explain: {
          vi: 'Mật độ quần thể = Số lượng cá thể / Diện tích phân bố = 480 / 60 = 8 cá thể/km².',
          en: 'Population density = 480 / 60 = 8 individuals/km².',
        },
      },
    ],
  },

  // ==================== ĐỀ SỐ 3 ====================
  {
    id: 'exam_3',
    number: 3,
    title: {
      vi: 'Đề luyện thi số 3 • Phân tích Số liệu & Phả hệ',
      en: 'Mock Exam 3 • Quantitative Data & Pedigree Analysis',
    },
    subtitle: {
      vi: 'Rèn kỹ năng tính toán phân tử, giải mã tương tác gene, đột biến NST và diễn thế sinh thái.',
      en: 'Builds skill in molecular calculations, gene interactions, chromosomal mutations, and ecological succession.',
    },
    durationMinutes: 50,
    part1: [
      {
        id: 'e3_p1_1',
        chapter: 'ch1',
        q: {
          vi: 'Trong cơ chế dịch mã tổng hợp chuỗi polypeptide, phân tử nào đóng vai trò "người phiên dịch" mang amino acid khớp mã đối mã (anticodon) với codon trên mRNA?',
          en: 'During translation, which molecule acts as the adapter carrying an amino acid and matching its anticodon to an mRNA codon?',
        },
        options: {
          vi: ['mRNA', 'rRNA', 'tRNA', 'DNA khuôn'],
          en: ['mRNA', 'rRNA', 'tRNA', 'Template DNA'],
        },
        answer: 2,
        explain: {
          vi: 'tRNA có đầu 3\' gắn đặc hiệu một amino acid và thùy đối mã mang bộ ba anticodon khớp bổ sung với codon trên mRNA.',
          en: 'tRNA carries a specific amino acid and matches its anticodon to the mRNA codon.',
        },
      },
      {
        id: 'e3_p1_2',
        chapter: 'ch1',
        q: {
          vi: 'Ở một loài thực vật (2n = 14), dạng thể đột biến nào sau đây có bộ NST chứa 21 chiếc trong mỗi tế bào sinh dưỡng nhưng thường bất thụ (không tạo được hạt)?',
          en: 'In a plant species with 2n = 14, which mutant type has 21 chromosomes per somatic cell and is typically sterile (seedless)?',
        },
        options: {
          vi: [
            'Thể ba (2n + 1)',
            'Thể tam bội (3n)',
            'Thể tứ bội (4n)',
            'Thể một (2n - 1)',
          ],
          en: [
            'Trisomic (2n + 1)',
            'Triploid (3n)',
            'Tetraploid (4n)',
            'Monosomic (2n - 1)',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Với 2n = 14 → n = 7, nên 3n = 21. Thể tam bội lẻ (3n) gặp trở ngại khi tiếp hợp phân li tạo giao tử cân bằng nên thường bất thụ (cho quả không hạt).',
          en: 'With n = 7, 3n = 21. Odd-numbered triploids cannot pair chromosomes evenly in meiosis, causing sterility (seedless fruit).',
        },
      },
      {
        id: 'e3_p1_3',
        chapter: 'ch1',
        q: {
          vi: 'Khi đột biến cấu trúc NST làm một đoạn NST đứt ra, quay ngược 180° rồi gắn trở lại vào vị trí cũ trên NST đó, tổng lượng vật chất di truyền trên NST sẽ như thế nào?',
          en: 'When a chromosomal inversion detaches a segment, flips it 180°, and reattaches it at the same chromosome, what happens to the total amount of genetic material?',
        },
        options: {
          vi: [
            'Tăng lên gấp đôi',
            'Giảm đi một phần đáng kể',
            'Không thay đổi về số lượng gene, chỉ thay đổi trật tự sắp xếp các gene',
            'Chuyển toàn bộ gene sang NST không tương đồng khác',
          ],
          en: [
            'Doubles in amount',
            'Decreases significantly',
            'Total gene content remains unchanged; only gene order is altered',
            'Moves all genes to a non-homologous chromosome',
          ],
        },
        answer: 2,
        explain: {
          vi: 'Đột biến đảo đoạn không làm mất hay thêm vật chất di truyền mà chỉ làm đảo ngược trình tự phân bố các gene, ít ảnh hưởng đến sức sống.',
          en: 'Inversions rearrange gene order without gaining or losing DNA.',
        },
      },
      {
        id: 'e3_p1_4',
        chapter: 'ch2',
        q: {
          vi: 'Khi cho cây hoa đỏ thuần chủng lai với cây hoa trắng thuần chủng thu được F1 toàn hoa đỏ. Cho F1 tự thụ phấn thu được F2 có tỉ lệ 9 hoa đỏ : 7 hoa trắng. Quy luật di truyền nào chi phối tính trạng màu hoa này?',
          en: 'Crossing purebred red-flowered and white-flowered plants gives all red F1, and F1 selfing yields 9 red : 7 white in F2. Which genetic interaction governs flower color?',
        },
        options: {
          vi: [
            'Trội hoàn toàn 1 cặp gene',
            'Tương tác bổ sung giữa 2 cặp gene không allele',
            'Liên kết hoàn toàn trên cùng 1 NST',
            'Di truyền tế bào chất theo dòng mẹ',
          ],
          en: [
            'Single-gene complete dominance',
            'Complementary gene interaction between two non-allelic pairs',
            'Complete linkage on one chromosome',
            'Maternal cytoplasmic inheritance',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Tỉ lệ F2 9:7 là biến dạng kinh điển của tỉ lệ 9:3:3:1 (9 A-B- hoa đỏ : 7 [3 A-bb + 3 aaB- + 1 aabb] hoa trắng) trong tương tác bổ sung.',
          en: 'A 9:7 F2 ratio is the classic signature of two-gene complementary interaction (9 A-B- : 7 others).',
        },
      },
      {
        id: 'e3_p1_5',
        chapter: 'ch2',
        q: {
          vi: 'Tần số hoán vị gene (f) giữa hai gene nằm trên cùng một cặp NST không bao giờ vượt quá 50% là do nguyên nhân nào?',
          en: 'Why does the recombination frequency (f) between two linked genes never exceed 50%?',
        },
        options: {
          vi: [
            'Mỗi tế bào giảm phân chỉ tạo ra tối đa 2 giao tử',
            'Trong mỗi tế bào xảy ra trao đổi chéo giữa 2 trong 4 chromatid, tạo tối đa 50% giao tử hoán vị',
            'Trao đổi chéo luôn xảy ra đồng thời ở cả 4 chromatid',
            'Các giao tử hoán vị luôn bị chết ngay sau giảm phân',
          ],
          en: [
            'Each meiotic cell produces only 2 gametes',
            'Crossing over involves only 2 of the 4 chromatids in a bivalent, yielding at most 50% recombinant gametes even if it occurs in every meiosis',
            'Crossing over always involves all 4 chromatids simultaneously',
            'Recombinant gametes always die immediately',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Mỗi sự kiện trao đổi chéo chỉ diễn ra giữa 2 trong 4 chromatid nên tạo ra 2 giao tử liên kết và 2 giao tử hoán vị. Ngay cả khi 100% tế bào có trao đổi chéo, f tối đa chỉ đạt 50%.',
          en: 'A crossover involves only 2 of 4 chromatids, yielding 50% parental and 50% recombinant gametes per event, capping f at 50%.',
        },
      },
      {
        id: 'e3_p1_6',
        chapter: 'ch2',
        q: {
          vi: 'Tính trạng túm lông ở vành tai của người chỉ xuất hiện ở nam giới, bố mắc bệnh truyền trực tiếp cho 100% con trai mà không truyền cho con gái. Gene quy định tính trạng này nằm ở đâu?',
          en: 'A human trait (hairy pinna) appears exclusively in males and is transmitted from an affected father to 100% of his sons and none of his daughters. Where is this gene located?',
        },
        options: {
          vi: [
            'Trên NST thường',
            'Trên vùng không tương đồng của NST giới tính X',
            'Trên vùng không tương đồng của NST giới tính Y',
            'Trong DNA ty thể của tinh trùng',
          ],
          en: [
            'On an autosome',
            'On the non-homologous region of the X chromosome',
            'On the non-homologous region of the Y chromosome',
            'In sperm mitochondrial DNA',
          ],
        },
        answer: 2,
        explain: {
          vi: 'Di truyền thẳng (bố truyền trực tiếp cho toàn bộ con trai) là đặc điểm nhận biết của gene nằm trên vùng không tương đồng của NST giới tính Y.',
          en: 'Holandric (father-to-all-sons) transmission indicates a gene on the non-homologous region of the Y chromosome.',
        },
      },
      {
        id: 'e3_p1_7',
        chapter: 'ch2',
        q: {
          vi: 'Trong thí nghiệm của Correns trên cây hoa phấn (Mirabilis jalapa), khi lấy hạt phấn từ cành lá xanh thụ phấn cho noãn của cành lá khảm (đốm xanh-trắng), đời con thu được kiểu hình như thế nào?',
          en: 'In Correns\' four o\'clock (Mirabilis jalapa) experiment, pollinating ovules from a variegated branch with pollen from a green branch yields what offspring?',
        },
        options: {
          vi: [
            '100% cây con có lá màu xanh lục',
            'Gồm cả cây lá xanh, lá trắng và lá khảm không theo tỉ lệ cố định của Mendel',
            'Tỉ lệ chính xác 3 lá xanh : 1 lá trắng',
            '100% cây con có lá trắng chết sớm',
          ],
          en: [
            '100% green-leaved plants',
            'A non-Mendelian mix of green, white, and variegated plants',
            'An exact 3 green : 1 white ratio',
            '100% white-leaved plants',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Cành lá khảm tạo ra các tế bào trứng mang lục lạp xanh, lục lạp trắng hoặc cả hai loại nên đời con xuất hiện cả 3 kiểu hình xanh, trắng, khảm phụ thuộc vào dòng mẹ.',
          en: 'Ovules from variegated branches contain green, white, or mixed plastids, giving green, white, and variegated progeny regardless of pollen.',
        },
      },
      {
        id: 'e3_p1_8',
        chapter: 'ch3',
        q: {
          vi: 'Vì sao cừu chuyển gene tổng hợp protein huyết thanh người α-1-antitrypsin tiết vào sữa được đánh giá là bước tiến lớn của công nghệ sinh học?',
          en: 'Why are transgenic sheep secreting human α-1-antitrypsin in their milk considered a major biotechnology advance?',
        },
        options: {
          vi: [
            'Protein động vật có vú tổng hợp được các biến đổi sau dịch mã đúng chuẩn sinh học và dễ thu nhận từ sữa',
            'Cừu có chu kỳ sinh sản ngắn hơn vi khuẩn E. coli nhiều lần',
            'Không cần sử dụng bất kỳ promoter đặc hiệu nào vẫn tiết vào sữa',
            'Sữa cừu không cần tinh sạch mà uống trực tiếp thay thuốc tiêm tĩnh mạch',
          ],
          en: [
            'Mammalian cells perform proper post-translational modifications and milk allows easy harvesting',
            'Sheep reproduce faster than E. coli',
            'No tissue-specific promoter is needed',
            'Raw milk requires no purification before clinical use',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Tế bào tuyến vú động vật có vú có bộ máy Golgi/lưới nội chất thực hiện gấp cuộn và gắn đường chính xác cho protein người, đồng thời thu hoạch sữa không làm hại vật nuôi.',
          en: 'Mammalian mammary glands properly fold and glycosylate complex human proteins, and harvesting via milk is non-invasive.',
        },
      },
      {
        id: 'e3_p1_9',
        chapter: 'ch3',
        q: {
          vi: 'Trong kĩ thuật tạo giống cây trồng biến đổi gene bằng vi khuẩn Agrobacterium tumefaciens, bộ phận nào của vi khuẩn được dùng làm vector chuyển gene tự nhiên vào tế bào thực vật?',
          en: 'In plant genetic engineering using Agrobacterium tumefaciens, which bacterial structure serves as the natural gene transfer vector?',
        },
        options: {
          vi: ['Plasmid Ti (đoạn T-DNA)', 'Ribosome 70S', 'Thành tế bào peptidoglycan', 'Lông roi chuyển động'],
          en: ['Ti plasmid (T-DNA)', '70S ribosome', 'Peptidoglycan cell wall', 'Flagella'],
        },
        answer: 0,
        explain: {
          vi: 'Agrobacterium tumefaciens chứa plasmid Ti có khả năng tự nhiên chèn đoạn T-DNA vào hệ gene tế bào thực vật hai lá mầm.',
          en: 'Agrobacterium tumefaciens naturally transfers the T-DNA region of its Ti plasmid into plant host genomes.',
        },
      },
      {
        id: 'e3_p1_10',
        chapter: 'ch4',
        q: {
          vi: 'Diễn thế nguyên sinh khác với diễn thế thứ sinh ở điểm cơ bản nào sau đây?',
          en: 'How does primary ecological succession fundamentally differ from secondary succession?',
        },
        options: {
          vi: [
            'Diễn thế nguyên sinh khởi đầu từ môi trường trống trơn chưa từng có sinh vật và đất mùn, mất thời gian rất dài',
            'Diễn thế nguyên sinh luôn kết thúc bằng hoang mạc khô cằn',
            'Diễn thế thứ sinh không bao giờ hình thành lại quần xã ổn định',
            'Diễn thế thứ sinh xảy ra trên dung nham núi lửa mới đông cứng chưa có sinh vật',
          ],
          en: [
            'Primary succession begins on lifeless bare substrates lacking soil and takes much longer',
            'Primary succession always ends as a barren desert',
            'Secondary succession never leads to a stable community',
            'Secondary succession begins on freshly cooled volcanic lava',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Diễn thế nguyên sinh bắt đầu từ nơi chưa có sinh vật/đất (như đá trần, tro núi lửa), còn diễn thế thứ sinh bắt đầu trên đất đã từng có quần xã nhưng bị hủy hoại (cháy rừng, khai hoang).',
          en: 'Primary succession starts on barren rock/lava without soil, whereas secondary succession starts where soil and seed banks remain after disturbance.',
        },
      },
      {
        id: 'e3_p1_11',
        chapter: 'ch4',
        q: {
          vi: 'Hiện tượng phân tầng thẳng đứng trong rừng mưa nhiệt đới (tầng vượt tán, tầng tán rừng, tầng dưới tán, tầng thảm tươi) mang lại ý nghĩa sinh thái nào?',
          en: 'What is the primary ecological significance of vertical stratification in a tropical rainforest?',
        },
        options: {
          vi: [
            'Loại bỏ hoàn toàn mọi sinh vật tiêu thụ bậc 1',
            'Giảm cạnh tranh gay gắt về ánh sáng và không gian, tận dụng tối đa nguồn sống',
            'Ngăn chặn toàn bộ lượng nước mưa thấm xuống đất',
            'Giảm đa dạng loài xuống mức tối thiểu',
          ],
          en: [
            'Eliminates all primary consumers',
            'Reduces interspecific competition for light/space and maximizes resource utilization',
            'Prevents rainwater from reaching the soil',
            'Minimizes species biodiversity',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Phân tầng là kết quả của sự phân hóa ổ sinh thái, giúp các loài thực vật và động vật khai thác hiệu quả ánh sáng, độ ẩm và thức ăn ở từng độ cao khác nhau.',
          en: 'Vertical stratification partitions ecological niches, minimizing competition and maximizing light and habitat utilization.',
        },
      },
      {
        id: 'e3_p1_12',
        chapter: 'ch4',
        q: {
          vi: 'Trong tương tác giữa hai loài, mối quan hệ nào mà CẢ HAI loài cùng có lợi và phụ thuộc chặt chẽ vào nhau đến mức tách rời sẽ khó tồn tại (ví dụ: nấm và tảo tạo thành địa y)?',
          en: 'Which interspecific interaction benefits BOTH species obligately such that neither survives well alone (e.g., fungi and algae forming lichens)?',
        },
        options: {
          vi: ['Hội sinh', 'Cộng sinh', 'Hợp tác (không bắt buộc)', 'Ức chế - cảm nhiễm'],
          en: ['Commensalism', 'Mutualism (obligate symbiosis)', 'Protocooperation', 'Amensalism'],
        },
        answer: 1,
        explain: {
          vi: 'Trong cộng sinh (như địa y gồm nấm và tảo/vi khuẩn lam), cả hai loài cùng có lợi và gắn bó bắt buộc.',
          en: 'Obligate mutualism (e.g., lichens) benefits both partners and is essential for their survival.',
        },
      },
    ],
    part2: [
      {
        id: 'e3_p2_1',
        chapter: 'ch1',
        stem: {
          vi: 'Một loài thực vật lưỡng bội có bộ NST 2n = 24. Trên một cặp NST tương đồng số 3 có chứa 4 gene sắp xếp theo trình tự: A - B - C - D - (tâm động) - E - F. Các nhà chọn giống xử lý hạt bằng hóa chất và phát hiện một cây con có đoạn A-B bị mất, đồng thời một cá thể khác có bộ NST đếm được 25 chiếc.',
          en: 'A diploid plant has 2n = 24. Chromosome 3 carries genes in the order A - B - C - D - (centromere) - E - F. Chemical mutagenesis produced one seedling missing segment A-B and another individual with 25 chromosomes.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Cây con bị mất đoạn A-B thuộc dạng đột biến cấu trúc NST mất đoạn ngoài tâm động.',
              en: 'The seedling missing segment A-B exhibits a terminal chromosomal deletion outside the centromere.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Đoạn A-B nằm ở đầu mút ngoài tâm động bị đứt mất tạo đột biến mất đoạn NST.',
              en: 'TRUE. Losing the terminal A-B segment is a structural deletion.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Mất đoạn lớn A-B thường gây hại cho cây như giảm sức sống hoặc chết, trừ khi đoạn mất cực nhỏ có thể ứng dụng loại bỏ gene xấu.',
              en: 'Large A-B deletions typically reduce viability or are lethal, whereas tiny deletions may help remove undesirable genes.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Mất đoạn làm mất nhiều gene nên thường gây hại; mất đoạn nhỏ đôi khi được dùng trong chọn giống để loại bỏ gene có hại.',
              en: 'TRUE. Large deletions harm viability, while microdeletions can eliminate unwanted alleles.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Cá thể có 25 NST chắc chắn là thể tam bội (3n) do thụ tinh giữa giao tử 2n và giao tử n.',
              en: 'The individual with 25 chromosomes must be a triploid (3n) formed by 2n + n fertilization.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Với 2n = 24, thể tam bội 3n phải có 36 NST. Cá thể có 25 NST (= 2n + 1) là thể ba (dị bội ở 1 cặp NST).',
              en: 'FALSE. For 2n = 24, 3n would be 36. Having 25 chromosomes (2n + 1) indicates trisomy (aneuploidy).',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nguyên nhân trực tiếp phát sinh cá thể 25 NST thường do sự không phân li của 1 cặp NST tương đồng trong giảm phân tạo giao tử (n + 1) kết hợp với giao tử bình thường (n).',
              en: 'The 25-chromosome plant typically arises from nondisjunction of one homologous pair in meiosis producing an (n + 1) gamete that fuses with a normal (n) gamete.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Giao tử (n + 1 = 13) kết hợp giao tử (n = 12) tạo hợp tử thể ba (2n + 1 = 25).',
              en: 'TRUE. Fusion of (n + 1 = 13) and (n = 12) gametes yields a 2n + 1 = 25 zygote.',
            },
          },
        ],
      },
      {
        id: 'e3_p2_2',
        chapter: 'ch2',
        stem: {
          vi: 'Ở một loài thực vật, tính trạng chiều cao cây do 3 cặp gene không allele (A,a; B,b; D,d) tương tác cộng gộp quy định. Cứ mỗi allele trội có mặt trong kiểu gene làm cây cao thêm 5 cm. Cây đồng hợp lặn (aabbdd) cao 100 cm. Tiến hành cho cây dị hợp 3 cặp gene (AaBbDd) tự thụ phấn thu được đời F1.',
          en: 'In a plant species, height is governed by three additive gene pairs (A,a; B,b; D,d). Each dominant allele adds 5 cm to the baseline height of 100 cm (aabbdd). A triply heterozygous plant (AaBbDd) self-pollinates to give F1.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Cây cao nhất có thể xuất hiện ở đời F1 (kiểu gene AABBDD) có chiều cao 130 cm.',
              en: 'The tallest possible F1 plant (AABBDD) reaches 130 cm.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. AABBDD có 6 allele trội nên cao = 100 + 6 × 5 = 130 cm.',
              en: 'TRUE. AABBDD has 6 dominant alleles: 100 + 6 × 5 = 130 cm.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Ở đời F1 có tổng cộng 7 mức chiều cao (kiểu hình) khác nhau tương ứng từ 0 đến 6 allele trội.',
              en: 'F1 displays 7 distinct height phenotypes corresponding to 0 through 6 dominant alleles.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Số allele trội trong tổ hợp từ AaBbDd × AaBbDd có thể là 0, 1, 2, 3, 4, 5 hoặc 6 → 7 kiểu hình.',
              en: 'TRUE. Offspring can possess 0, 1, 2, 3, 4, 5, or 6 dominant alleles, giving 7 height classes.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Kiểu hình cây cao 115 cm ở F1 tương ứng với các cá thể mang đúng 2 allele trội trong kiểu gene.',
              en: 'Plants measuring 115 cm in F1 carry exactly 2 dominant alleles.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Chiều cao 115 cm = 100 + 15 cm, tức cần 15 / 5 = 3 allele trội (không phải 2 allele trội).',
              en: 'FALSE. 115 cm is 15 cm above baseline, requiring 15 / 5 = 3 dominant alleles.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nhóm cây cao 115 cm (mang 3 allele trội) chiếm tỉ lệ lớn nhất trong các lớp kiểu hình ở đời F1 (20/64).',
              en: 'The 115 cm class (3 dominant alleles) is the most frequent phenotype in F1 (20/64).',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Số tổ hợp mang 3 allele trội trong 6 vị trí là C(6,3) = 20 trong tổng số 2⁶ = 64 tổ hợp → tỉ lệ 20/64 (31,25%).',
              en: 'TRUE. C(6,3) / 64 = 20/64, the peak of the binomial distribution.',
            },
          },
        ],
      },
      {
        id: 'e3_p2_3',
        chapter: 'ch3',
        stem: {
          vi: 'Một giống lúa thơm truyền thống cho năng suất thấp nhưng hạt thơm ngon. Các nhà khoa học đã ứng dụng kết hợp gây đột biến nhân tạo, nuôi cấy hạt phấn và công nghệ chuyển gene để phát triển hai dòng lúa mới: Dòng 1 chịu hạn (nhận gene tổng hợp prolin ngoại lai) và Dòng 2 thuần chủng bất biến từ nuôi cấy hạt phấn rồi lưỡng bội hóa bằng colchicine.',
          en: 'Researchers developed two new rice lines from an aromatic variety: Line 1 (drought-tolerant via foreign proline-synthesis gene transfer) and Line 2 (completely homozygous via anther/pollen culture followed by colchicine doubling).',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Dòng 2 tạo ra từ nuôi cấy hạt phấn (n) rồi gây lưỡng bội hóa (2n) có kiểu gene đồng hợp tử về tất cả các cặp gene.',
              en: 'Line 2, generated by pollen culture (n) and colchicine doubling (2n), is homozygous at all gene loci.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Lưỡng bội hóa tế bào đơn bội (n) bằng colchicine nhân đôi toàn bộ các NST đơn bội thành các cặp đồng hợp tử 100%.',
              en: 'TRUE. Doubling a haploid (n) genome creates 100% homozygous diploid lines in a single generation.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Hóa chất colchicine có tác dụng ngăn cản sự hình thành thoi phân bào khiến NST đã nhân đôi không phân li về 2 cực.',
              en: 'Colchicine inhibits spindle fiber formation, preventing duplicated chromosomes from separating to opposite poles.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Colchicine ức chế trùng hợp vi ống tạo thoi vô sắc, nhờ đó tạo tế bào lưỡng bội hoặc đa bội.',
              en: 'TRUE. Colchicine blocks microtubule spindle assembly, doubling chromosome sets.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Dòng 1 mang gene chuyển từ loài khác không thể truyền gene chịu hạn này cho thế hệ hạt giống sau qua tự thụ phấn.',
              en: 'Line 1 carrying the foreign drought-tolerance gene cannot transmit it to progeny through self-pollination.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Khi gene chuyển đã tích hợp ổn định vào NST nhân của cây lúa chuyển gene, nó di truyền bình thường qua giảm phân và thụ tinh.',
              en: 'FALSE. Once stably integrated into nuclear chromosomes, a transgene is inherited normally across generations.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Ưu điểm lớn của phương pháp nuôi cấy hạt phấn kết hợp lưỡng bội hóa là rút ngắn nhiều năm thời gian tạo dòng thuần chủng so với tự thụ phấn liên tiếp.',
              en: 'Anther culture combined with chromosome doubling saves many generations compared to repeated self-pollination for obtaining purebred lines.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Thay vì mất 6–8 thế hệ tự thụ phấn, nuôi cấy hạt phấn cho dòng thuần ngay ở thế hệ đầu tiên.',
              en: 'TRUE. It yields completely homozygous lines immediately instead of requiring 6–8 generations of selfing.',
            },
          },
        ],
      },
      {
        id: 'e3_p2_4',
        chapter: 'ch4',
        stem: {
          vi: 'Một cánh rừng thông bị cháy rụi hoàn toàn thảm cây gỗ và cỏ dại vào năm thứ 0, nhưng lớp đất mặt vẫn còn giàu chất hữu cơ và hạt giống ngủ nghỉ. Các nhà sinh thái học ghi nhận quá trình phục hồi tự nhiên của khu vực này trong 60 năm tiếp theo.',
          en: 'A pine forest experiences a severe wildfire that clears all trees and herbs at year 0, leaving fertile topsoil and dormant seeds intact. Ecologists monitor natural recovery over the next 60 years.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Quá trình phục hồi khu rừng sau cháy thuộc kiểu diễn thế thứ sinh.',
              en: 'Forest recovery after this wildfire represents secondary ecological succession.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì lớp đất mặt và ngân hàng hạt giống vẫn còn tồn tại sau đám cháy nên đây là diễn thế thứ sinh.',
              en: 'TRUE. Because soil and dormant seed banks remain after the fire, it is secondary succession.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Trong giai đoạn đầu (1–3 năm), các loài cỏ và cây bụi ưa sáng mọc nhanh sẽ chiếm ưu thế trước khi cây gỗ lớn phát triển.',
              en: 'During years 1–3, fast-growing sun-loving grasses and pioneer herbs dominate before tall trees establish.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Trình tự diễn thế thường bắt đầu từ trảng cỏ ưa sáng → cây bụi → cây gỗ ưa sáng → rừng hỗn giao/đỉnh cực.',
              en: 'TRUE. Pioneer grasses and herbs colonize open sunlit ground first, followed by shrubs and trees.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Càng tiến gần đến giai đoạn quần xã đỉnh cực (năm 50–60), độ đa dạng loài và lưới thức ăn của khu rừng càng đơn giản hơn so với năm thứ 1.',
              en: 'Approaching the climax community (years 50–60), species diversity and food web complexity become simpler than in year 1.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Khi tiến tới đỉnh cực, sinh khối, độ đa dạng loài, sự phân tầng và độ phức tạp của lưới thức ăn đều tăng lên rõ rệt.',
              en: 'FALSE. Toward climax, biomass, biodiversity, stratification, and food web complexity all increase.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Con người có thể rút ngắn thời gian phục hồi bằng cách trồng bổ sung các loài cây gỗ bản địa đa tầng và phòng chống cháy rừng tái diễn.',
              en: 'Human restoration planting native multi-story trees and preventing repeat fires can accelerate ecosystem recovery.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Trồng rừng bản địa đa loài giúp nhanh chóng tái tạo cấu trúc tán và nơi ở cho động vật.',
              en: 'TRUE. Active restoration with native species speeds up canopy and habitat recovery.',
            },
          },
        ],
      },
    ],
    part3: [
      {
        id: 'e3_p3_1',
        chapter: 'ch1',
        q: {
          vi: 'Một phân tử DNA mạch kép dài 3400 Å có tỉ lệ số nucleotide loại A / G = 2 / 3. Tính số nucleotide loại G của phân tử DNA này.',
          en: 'A double-stranded DNA molecule is 3400 Å long and has a base ratio A / G = 2 / 3. Calculate the number of Guanine (G) nucleotides.',
        },
        accept: ['600'],
        tolerance: 0,
        unitHint: { vi: 'nucleotide', en: 'nucleotides' },
        explain: {
          vi: 'Tổng N = (3400 / 3,4) × 2 = 2000 nu → A + G = 1000. Vì A / G = 2 / 3 nên G = 1000 × (3 / 5) = 600 nucleotide.',
          en: 'N = (3400 / 3.4) × 2 = 2000 → A + G = 1000. With A:G = 2:3, G = 1000 × 3/5 = 600.',
        },
      },
      {
        id: 'e3_p3_2',
        chapter: 'ch1',
        q: {
          vi: 'Một loài thực vật có bộ NST lưỡng bội 2n = 24. Trong tế bào sinh dưỡng của thể tam bội (3n) thuộc loài này có tổng cộng bao nhiêu nhiễm sắc thể?',
          en: 'A plant species has a diploid chromosome number 2n = 24. How many chromosomes are present in a somatic cell of a triploid (3n) individual?',
        },
        accept: ['36'],
        tolerance: 0,
        unitHint: { vi: 'NST', en: 'chromosomes' },
        explain: {
          vi: '2n = 24 nên bộ đơn bội n = 12. Thể tam bội 3n có 3 × 12 = 36 NST.',
          en: 'Since 2n = 24, n = 12; thus 3n = 3 × 12 = 36 chromosomes.',
        },
      },
      {
        id: 'e3_p3_3',
        chapter: 'ch2',
        q: {
          vi: 'Ở một loài thực vật, màu hoa do 2 cặp gene A,a và B,b tương tác bổ sung: kiểu gene có mặt đồng thời A và B (A-B-) cho hoa đỏ, các kiểu gene còn lại cho hoa trắng. Cho cây AaBb tự thụ phấn, tỉ lệ cây hoa trắng ở đời F1 chiếm bao nhiêu phần trăm (%)?',
          en: 'In a plant, complementary genes A,a and B,b produce red flowers when both A and B are present (A-B-), and white otherwise. In AaBb selfing, what percentage (%) of F1 plants have white flowers?',
        },
        accept: ['43.75', '43,75'],
        tolerance: 0.05,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'AaBb × AaBb cho 9/16 hoa đỏ (A-B-) và 7/16 hoa trắng. Tỉ lệ hoa trắng = (7 / 16) × 100% = 43,75%.',
          en: 'AaBb × AaBb produces 7/16 white flowers = 43.75%.',
        },
      },
      {
        id: 'e3_p3_4',
        chapter: 'ch2',
        q: {
          vi: 'Ở một loài động vật, thực hiện phép lai Ab/aB × Ab/aB, biết hoán vị gene xảy ra ở cả 2 giới với tần số f = 20%. Theo lí thuyết, kiểu gene đồng hợp lặn ab/ab ở đời con chiếm tỉ lệ bao nhiêu phần trăm (%)?',
          en: 'In an animal cross Ab/aB × Ab/aB, crossing over occurs in both sexes at frequency f = 20%. What percentage (%) of offspring have the homozygous recessive genotype ab/ab?',
        },
        accept: ['1'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'Ở kiểu gene Ab/aB, ab là giao tử hoán vị nên mỗi bên tạo ab = f / 2 = 20% / 2 = 10% (0,1). Vậy ab/ab = 0,1 × 0,1 = 0,01 = 1%.',
          en: 'In Ab/aB, recombinant gamete ab = f/2 = 10% (0.1) in both parents. Thus ab/ab = 0.1 × 0.1 = 1%.',
        },
      },
      {
        id: 'e3_p3_5',
        chapter: 'ch3',
        q: {
          vi: 'Một đoạn DNA mạch thẳng được tách chiết từ mô thực vật có chứa 4 vị trí cắt đặc hiệu của enzyme HindIII. Khi cắt hoàn toàn đoạn DNA thẳng này bằng HindIII sẽ tạo ra bao nhiêu đoạn DNA nhỏ hơn?',
          en: 'A linear DNA fragment has 4 specific HindIII cleavage sites. Complete digestion of this linear DNA with HindIII yields how many smaller DNA fragments?',
        },
        accept: ['5'],
        tolerance: 0,
        unitHint: { vi: 'đoạn DNA', en: 'fragments' },
        explain: {
          vi: 'Đối với phân tử DNA mạch thẳng, k vị trí cắt tạo ra (k + 1) đoạn. Với 4 vị trí cắt sẽ thu được 4 + 1 = 5 đoạn.',
          en: 'A linear DNA molecule cut at k sites yields k + 1 fragments (4 + 1 = 5 fragments).',
        },
      },
      {
        id: 'e3_p3_6',
        chapter: 'ch4',
        q: {
          vi: 'Một đồng cỏ nhận được năng lượng bức xạ mặt trời 2.000.000 kcal/m²/ngày, nhưng thực vật sản xuất chỉ quang hợp cố định được 1,5% nguồn năng lượng đó. Năng lượng tích lũy trong sinh vật sản xuất là bao nhiêu kcal/m²/ngày?',
          en: 'A grassland receives 2,000,000 kcal/m²/day of solar radiation, of which primary producers fix 1.5% via photosynthesis. How many kcal/m²/day do producers store?',
        },
        accept: ['30000', '30.000'],
        tolerance: 0,
        unitHint: { vi: 'kcal/m²/ngày', en: 'kcal/m²/day' },
        explain: {
          vi: 'Năng lượng cố định = 2.000.000 × 1,5% = 2.000.000 × 0,015 = 30.000 kcal/m²/ngày.',
          en: 'Fixed energy = 2,000,000 × 0.015 = 30,000 kcal/m²/day.',
        },
      },
    ],
  },
];

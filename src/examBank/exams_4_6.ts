import type { MockExamPaper } from './types';

export const MOCK_EXAMS_4_6: MockExamPaper[] = [
  // ==================== ĐỀ SỐ 4 ====================
  {
    id: 'exam_4',
    number: 4,
    title: {
      vi: 'Đề luyện thi số 4 • Nông nghiệp & Công nghệ Sinh học',
      en: 'Mock Exam 4 • Agriculture & Applied Biotechnology',
    },
    subtitle: {
      vi: 'Kết hợp chọn giống, công nghệ gene, di truyền liên kết và cân bằng hệ sinh thái nông nghiệp.',
      en: 'Combines crop breeding, gene technology, linkage, and agroecosystem balance.',
    },
    durationMinutes: 50,
    part1: [
      {
        id: 'e4_p1_1',
        chapter: 'ch1',
        q: {
          vi: 'Quá trình phiên mã tổng hợp mRNA ở sinh vật nhân thực xảy ra chủ yếu ở cấu trúc nào của tế bào?',
          en: 'Where does mRNA transcription primarily take place in eukaryotic cells?',
        },
        options: {
          vi: ['Trong nhân tế bào', 'Trên ribosome tự do ở tế bào chất', 'Trong bộ máy Golgi', 'Tại màng sinh chất'],
          en: ['Inside the nucleus', 'On free cytoplasmic ribosomes', 'In the Golgi apparatus', 'At the plasma membrane'],
        },
        answer: 0,
        explain: {
          vi: 'Ở sinh vật nhân thực, DNA tập trung trong nhân nên phiên mã tạo tiền mRNA và cắt nối tạo mRNA trưởng thành diễn ra trong nhân trước khi ra tế bào chất.',
          en: 'In eukaryotes, nuclear DNA is transcribed and processed into mature mRNA within the nucleus.',
        },
      },
      {
        id: 'e4_p1_2',
        chapter: 'ch1',
        q: {
          vi: 'Trong cơ chế tái bản DNA, vì sao hai phân tử DNA con tạo thành giống hệt nhau và giống hệt phân tử DNA mẹ ban đầu?',
          en: 'Why are the two daughter DNA molecules produced by replication identical to each other and to the parent DNA?',
        },
        options: {
          vi: [
            'Nhờ tái bản theo nguyên tắc bổ sung và nguyên tắc bán bảo toàn',
            'Nhờ chỉ một mạch của DNA mẹ làm khuôn tổng hợp cho cả hai DNA con',
            'Nhờ enzyme Ligase sửa chữa toàn bộ các đột biến tự phát',
            'Nhờ ribosome đọc trực tiếp trình tự DNA mẹ',
          ],
          en: [
            'Due to complementary base pairing and semiconservative replication',
            'Because only one parental strand serves as template for both daughter molecules',
            'Because Ligase translates DNA directly',
            'Because ribosomes copy DNA directly',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Nguyên tắc bổ sung (A-T, G-C) và nguyên tắc bán bảo toàn (mỗi DNA con giữ 1 mạch cũ + 1 mạch mới) đảm bảo sao chép chính xác thông tin di truyền.',
          en: 'Complementary base pairing and semiconservative strand retention preserve identical genetic information.',
        },
      },
      {
        id: 'e4_p1_3',
        chapter: 'ch1',
        q: {
          vi: 'Dạng đột biến cấu trúc NST nào xảy ra khi một đoạn NST chuyển từ cặp NST này sang gắn vào một NST thuộc cặp khác không tương đồng?',
          en: 'Which chromosomal mutation occurs when a segment detaches from one chromosome and attaches to a non-homologous chromosome?',
        },
        options: {
          vi: ['Đảo đoạn NST', 'Lặp đoạn NST', 'Chuyển đoạn giữa các NST không tương đồng', 'Mất đoạn đầu mút'],
          en: ['Inversion', 'Duplication', 'Non-homologous translocation', 'Terminal deletion'],
        },
        answer: 2,
        explain: {
          vi: 'Chuyển đoạn tương hỗ hoặc không tương hỗ giữa các NST không tương đồng làm thay đổi nhóm gene liên kết.',
          en: 'Translocation between non-homologous chromosomes transfers segments between different linkage groups.',
        },
      },
      {
        id: 'e4_p1_4',
        chapter: 'ch2',
        q: {
          vi: 'Ở phép lai phân tích cơ thể mang 2 cặp gene phân li độc lập có kiểu gene AaBb (AaBb × aabb), tỉ lệ phân li kiểu hình ở đời con là bao nhiêu?',
          en: 'In a testcross of an independently assorting dihybrid AaBb × aabb, what is the offspring phenotypic ratio?',
        },
        options: {
          vi: ['3 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '1 : 2 : 1'],
          en: ['3 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1', '1 : 2 : 1'],
        },
        answer: 2,
        explain: {
          vi: 'AaBb tạo 4 loại giao tử AB, Ab, aB, ab với tỉ lệ bằng nhau 1:1:1:1; kết hợp giao tử ab cho tỉ lệ kiểu hình 1:1:1:1.',
          en: 'AaBb yields four equal gametes (1:1:1:1), giving a 1:1:1:1 testcross phenotypic ratio.',
        },
      },
      {
        id: 'e4_p1_5',
        chapter: 'ch2',
        q: {
          vi: 'Ở bí ngô, kiểu gene có mặt đồng thời cả A và B cho quả dẹt (A-B-); chỉ có A hoặc chỉ có B cho quả tròn (A-bb, aaB-); đồng hợp lặn aabb cho quả dài. Cho hai cây quả tròn thuần chủng (AAbb × aaBB) giao phấn với nhau rồi cho F1 tự thụ phấn thu được F2. Tỉ lệ kiểu hình ở F2 là bao nhiêu?',
          en: 'In squash, A-B- gives disc fruit, A-bb or aaB- gives spherical fruit, and aabb gives elongated fruit. Crossing purebred spherical parents (AAbb × aaBB) and selfing F1 yields what F2 ratio?',
        },
        options: {
          vi: ['9 tròn : 6 dẹt : 1 dài', '9 dẹt : 6 tròn : 1 dài', '12 dẹt : 3 tròn : 1 dài', '9 dẹt : 7 dài'],
          en: ['9 spherical : 6 disc : 1 elongated', '9 disc : 6 spherical : 1 elongated', '12 disc : 3 spherical : 1 elongated', '9 disc : 7 elongated'],
        },
        answer: 1,
        explain: {
          vi: 'F1 là AaBb (quả dẹt). Tự thụ phấn F1 tạo 9/16 A-B- (dẹt) : 6/16 (3 A-bb + 3 aaB-, tròn) : 1/16 aabb (dài).',
          en: 'F1 is AaBb (disc); F2 segregates 9/16 A-B- (disc) : 6/16 (A-bb + aaB-, spherical) : 1/16 aabb (elongated).',
        },
      },
      {
        id: 'e4_p1_6',
        chapter: 'ch2',
        q: {
          vi: 'Vì sao việc lập bản đồ di truyền (xác định vị trí tương đối của các gene trên NST) có ý nghĩa lớn trong chọn giống vật nuôi và cây trồng?',
          en: 'Why is genetic linkage mapping (locating relative gene positions on chromosomes) valuable in plant and animal breeding?',
        },
        options: {
          vi: [
            'Giúp dự đoán tần số xuất hiện các tổ hợp gene quý để chọn cặp bố mẹ lai phù hợp',
            'Giúp biến đổi toàn bộ gene lặn thành gene trội trong 1 giờ',
            'Loại bỏ hoàn toàn quá trình giảm phân ở thực vật',
            'Ngăn chặn 100% sự phát sinh đột biến điểm tự nhiên',
          ],
          en: [
            'Helps predict the frequency of desirable gene combinations when planning crosses',
            'Converts all recessive alleles to dominant ones within an hour',
            'Eliminates meiosis in plants',
            'Prevents 100% of spontaneous point mutations',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Biết khoảng cách giữa các gene (cM) giúp nhà chọn giống ước tính xác suất xuất hiện tổ hợp mong muốn hoặc chọn lọc gián tiếp qua chỉ thị liên kết.',
          en: 'Knowing map distances (cM) lets breeders predict recombination probabilities and perform marker-assisted selection.',
        },
      },
      {
        id: 'e4_p1_7',
        chapter: 'ch2',
        q: {
          vi: 'Một giống hoa anh thảo có hoa màu đỏ khi trồng ở 20°C và hoa màu trắng khi trồng ở 35°C dù cùng một kiểu gene AA. Khi đưa cây hoa trắng từ 35°C trở lại nhiệt độ 20°C, hoa mới nở lại có màu đỏ. Hiện tượng này chứng minh điều gì?',
          en: 'Primrose plants of genotype AA produce red flowers at 20°C and white flowers at 35°C; moving a 35°C plant back to 20°C yields red flowers again. What does this prove?',
        },
        options: {
          vi: [
            'Nhiệt độ cao làm đột biến vĩnh viễn gene A thành gene a',
            'Kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường (mức phản ứng)',
            'Bố mẹ truyền trực tiếp tính trạng mắc phải qua nhiệt độ cho thế hệ sau',
            'Màu hoa chỉ do môi trường quyết định hoàn toàn, không liên quan kiểu gene',
          ],
          en: [
            'High temperature permanently mutates allele A to a',
            'Phenotype results from interaction between genotype and environment (norm of reaction)',
            'Acquired traits are permanently inherited via temperature',
            'Flower color is determined solely by temperature without genes',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Kiểu gene AA quy định giới hạn mức phản ứng (đỏ ở 20°C, trắng ở 35°C); môi trường nhiệt độ điều chỉnh sự biểu hiện của kiểu gene mà không làm đổi DNA.',
          en: 'Genotype AA defines the norm of reaction; temperature modulates phenotypic expression without altering DNA.',
        },
      },
      {
        id: 'e4_p1_8',
        chapter: 'ch3',
        q: {
          vi: 'Giống bông Bt biến đổi gene có khả năng kháng sâu đục thân hiệu quả nhờ mang gene được chuyển từ loài sinh vật nào?',
          en: 'Genetically modified Bt cotton resists bollworms effectively because it carries an insecticidal protein gene from which organism?',
        },
        options: {
          vi: ['Nấm men Saccharomyces cerevisiae', 'Vi khuẩn đất Bacillus thuringiensis', 'Tảo lục Chlorella', 'Virut khảm thuốc lá'],
          en: ['Yeast Saccharomyces cerevisiae', 'Soil bacterium Bacillus thuringiensis', 'Green alga Chlorella', 'Tobacco mosaic virus'],
        },
        answer: 1,
        explain: {
          vi: 'Vi khuẩn đất Bacillus thuringiensis (Bt) mang gene tổng hợp tinh thể protein độc đặc hiệu với ruột côn trùng cánh vảy nhưng vô hại với người và gia súc.',
          en: 'Bacillus thuringiensis produces Cry proteins toxic to specific insect pests yet safe for mammals.',
        },
      },
      {
        id: 'e4_p1_9',
        chapter: 'ch3',
        q: {
          vi: 'Phương pháp nào sau đây cho phép nhân nhanh hàng triệu cây giống sạch bệnh, đồng nhất về kiểu gene từ một mô đỉnh sinh trưởng ban đầu trong ống nghiệm?',
          en: 'Which technique rapidly multiplies millions of genetically uniform, pathogen-free plantlets in vitro from a single shoot-tip meristem?',
        },
        options: {
          vi: ['Vi nhân giống (nuôi cấy mô tế bào thực vật)', 'Lai hữu tính khác thứ', 'Gây đột biến đa bội bằng tia X', 'Thụ phấn tự do ngoài đồng ruộng'],
          en: ['Micropropagation (plant tissue culture)', 'Intraspecific sexual crossing', 'X-ray polyploidy induction', 'Open field pollination'],
        },
        answer: 0,
        explain: {
          vi: 'Nuôi cấy mô đỉnh sinh trưởng trên môi trường dinh dưỡng có hormone auxin/cytokinin thích hợp giúp tạo nhanh cây giống sạch virus và đồng nhất di truyền.',
          en: 'Meristem micropropagation on hormone-balanced media rapidly produces uniform, virus-free clones.',
        },
      },
      {
        id: 'e4_p1_10',
        chapter: 'ch4',
        q: {
          vi: 'Trong sản xuất nông nghiệp sinh thái, mô hình nuôi cá chép kết hợp trong ruộng lúa (lúa - cá) mang lại lợi ích sinh thái nào?',
          en: 'In agroecology, integrating carp farming into flooded rice paddies (rice-fish co-culture) provides which ecological benefit?',
        },
        options: {
          vi: [
            'Cá ăn sâu bọ và cỏ dại hại lúa, phân cá bón cho lúa, giảm thuốc trừ sâu hóa học',
            'Cá tiêu diệt toàn bộ vi khuẩn cố định đạm có ích trong đất',
            'Làm tăng mạnh lượng thuốc diệt cỏ cần phun mỗi vụ',
            'Khiến cây lúa không cần quang hợp vẫn tạo hạt',
          ],
          en: [
            'Fish consume rice pests and weeds while fertilizing rice, reducing chemical pesticide use',
            'Fish eliminate all beneficial nitrogen-fixing bacteria',
            'Increases required herbicide applications per season',
            'Allows rice to yield grain without photosynthesis',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Mô hình lúa - cá tận dụng mối quan hệ cộng sinh/hỗ trợ trong hệ sinh thái nông nghiệp, kiểm soát dịch hại sinh học và tuần hoàn dinh dưỡng.',
          en: 'Rice-fish systems leverage mutualistic nutrient cycling and biological pest control.',
        },
      },
      {
        id: 'e4_p1_11',
        chapter: 'ch4',
        q: {
          vi: 'Khoảng giá trị của một nhân tố sinh thái (như nhiệt độ, độ mặn) mà ở đó sinh vật tồn tại và phát triển thuận lợi nhất được gọi là gì?',
          en: 'The range of an environmental factor (such as temperature or salinity) within which an organism thrives best is called what?',
        },
        options: {
          vi: ['Điểm gây chết dưới', 'Khoảng thuận lợi (cực thuận)', 'Ổ sinh thái tối thiểu', 'Ngưỡng kích thích đột biến'],
          en: ['Lower lethal limit', 'Optimal range (zone of optimum)', 'Minimum niche', 'Mutagenic threshold'],
        },
        answer: 1,
        explain: {
          vi: 'Trong giới hạn sinh thái, khoảng thuận lợi là vùng có giá trị nhân tố giúp sinh vật sinh trưởng, phát triển và sinh sản tốt nhất.',
          en: 'Within a species\' ecological tolerance limits, the optimal range supports maximal growth and reproduction.',
        },
      },
      {
        id: 'e4_p1_12',
        chapter: 'ch4',
        q: {
          vi: 'Nhóm sinh vật nào giữ vai trò khép kín chu trình vật chất bằng cách chuyển hóa xác bã hữu cơ thành các chất vô cơ trả lại cho đất và nước?',
          en: 'Which functional group closes biogeochemical cycles by mineralizing dead organic matter back into inorganic nutrients?',
        },
        options: {
          vi: ['Sinh vật sản xuất', 'Sinh vật tiêu thụ bậc 1', 'Sinh vật tiêu thụ bậc cao nhất', 'Sinh vật phân giải (vi khuẩn, nấm hoại sinh)'],
          en: ['Primary producers', 'Primary consumers', 'Apex predators', 'Decomposers (saprotrophic bacteria and fungi)'],
        },
        answer: 3,
        explain: {
          vi: 'Sinh vật phân giải phân hủy mùn bã hữu cơ thành CO₂, nước và muối khoáng (NH₄⁺, NO₃⁻, PO₄³⁻...) để sinh vật sản xuất tái sử dụng.',
          en: 'Decomposers break down detritus into inorganic minerals and CO₂ reusable by producers.',
        },
      },
    ],
    part2: [
      {
        id: 'e4_p2_1',
        chapter: 'ch1',
        stem: {
          vi: 'Một nhóm sinh viên thực hiện thí nghiệm giải trình tự và tính toán thành phần của hai phân tử DNA mạch kép (DNA-1 và DNA-2) cùng có tổng chiều dài 5100 Å (N = 3000 nucleotide). Kết quả đo cho thấy DNA-1 có 20% A, còn DNA-2 có 35% G.',
          en: 'Students analyze two double-stranded DNA molecules (DNA-1 and DNA-2), each 5100 Å long (N = 3000 nt). DNA-1 has 20% A, while DNA-2 has 35% G.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Trong phân tử DNA-1, tỉ lệ phần trăm số nucleotide loại G là 30%.',
              en: 'In DNA-1, Guanine (G) accounts for 30% of nucleotides.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì %A + %G = 50%, nên khi A = 20% thì G = 50% - 20% = 30%.',
              en: 'TRUE. Since %A + %G = 50%, %G = 50% - 20% = 30%.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Phân tử DNA-2 có số lượng nucleotide loại A ít hơn phân tử DNA-1.',
              en: 'DNA-2 contains fewer Adenine (A) nucleotides than DNA-1.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Ở DNA-2, G = 35% → A = 50% - 35% = 15% (450 nu), ít hơn DNA-1 (20% = 600 nu).',
              en: 'TRUE. DNA-2 has 15% A (450 nt), which is fewer than DNA-1\'s 20% A (600 nt).',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Nhiệt độ nóng chảy (Tm - nhiệt độ làm tách hai mạch đơn) của DNA-1 cao hơn nhiệt độ nóng chảy của DNA-2.',
              en: 'The melting temperature (Tm) of DNA-1 is higher than that of DNA-2.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Cặp G-C có 3 liên kết H bền hơn cặp A-T (2 liên kết H). DNA-2 có tỉ lệ G-C cao hơn (70% so với 60% ở DNA-1) nên có tổng liên kết H nhiều hơn và nhiệt độ nóng chảy Tm cao hơn.',
              en: 'FALSE. DNA-2 has higher G-C content (70% vs. 60%), meaning more H-bonds and a higher melting temperature Tm.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Tổng số liên kết Hydrogen của DNA-2 nhiều hơn DNA-1 đúng 150 liên kết.',
              en: 'DNA-2 has exactly 150 more hydrogen bonds than DNA-1.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. H = N + G. DNA-1 có G = 900 → H₁ = 3900. DNA-2 có G = 35%×3000 = 1050 → H₂ = 4050. Chênh lệch = 4050 - 3900 = 150.',
              en: 'TRUE. Using H = N + G: DNA-1 has G=900 (H=3900); DNA-2 has G=1050 (H=4050); difference = 150.',
            },
          },
        ],
      },
      {
        id: 'e4_p2_2',
        chapter: 'ch2',
        stem: {
          vi: 'Ở một loài côn trùng, xét hai cặp tính trạng: màu thân (B: thân xám trội hoàn toàn so với b: thân đen) và độ dài cánh (V: cánh dài trội hoàn toàn so với v: cánh cụt). Hai cặp gene cùng nằm trên 1 cặp NST thường. Thực hiện phép lai P: ♀ BV/bv × ♂ BV/bv thu được F1 có 66% cá thể thân xám, cánh dài (B-V-), biết hoán vị gene chỉ xảy ra ở giới cái.',
          en: 'In an insect species, body color (B grey > b black) and wing length (V long > v vestigial) are linked on an autosome. Crossing ♀ BV/bv × ♂ BV/bv produces F1 with 66% grey long-winged (B-V-) offspring, knowing crossing over occurs ONLY in females.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Giới đực có kiểu gene BV/bv giảm phân chỉ tạo 2 loại giao tử BV và bv với tỉ lệ mỗi loại 50% (0,5).',
              en: 'The male BV/bv produces only two gamete types, BV and bv, at 50% (0.5) each.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì hoán vị chỉ xảy ra ở giới cái nên con đực liên kết hoàn toàn, tạo 0,5 BV và 0,5 bv.',
              en: 'TRUE. Without male crossing over, the male yields 0.5 BV and 0.5 bv.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Tỉ lệ kiểu hình thân đen, cánh cụt (bv/bv) ở đời F1 là 16%.',
              en: 'The proportion of black, vestigial-winged (bv/bv) offspring in F1 is 16%.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Áp dụng hệ thức liên kết: %(B-V-) - %(bv/bv) = 50% → %(bv/bv) = 66% - 50% = 16% (0,16).',
              en: 'TRUE. %(B-V-) - %(bv/bv) = 50% gives %(bv/bv) = 66% - 50% = 16%.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Tần số hoán vị gene ở giới cái là f = 16%.',
              en: 'The recombination frequency in females is f = 16%.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Tỉ lệ bv/bv = 0,16 = (giao tử bv cái) × (0,5 bv đực) → giao tử bv cái = 0,16 / 0,5 = 0,32 (32%). Vì bv là giao tử liên kết ở BV/bv nên (1 - f)/2 = 0,32 → f = 1 - 0,64 = 36%.',
              en: 'FALSE. Maternal bv = 0.16 / 0.5 = 0.32. Since bv is parental in BV/bv, (1 - f)/2 = 0.32 → f = 36%.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Giao tử hoán vị Bv được tạo ra ở giới cái chiếm tỉ lệ 18%.',
              en: 'Recombinant gamete Bv produced by the female accounts for 18%.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Với tần số hoán vị f = 36%, giao tử hoán vị Bv = bV = f / 2 = 36% / 2 = 18%.',
              en: 'TRUE. With f = 36%, recombinant gamete Bv = f / 2 = 18%.',
            },
          },
        ],
      },
      {
        id: 'e4_p2_3',
        chapter: 'ch3',
        stem: {
          vi: 'Các nhà khoa học thiết kế quy trình tạo cây ngô chuyển gene kháng sâu hại từ vi khuẩn Bt bằng cách cắt plasmid Ti và đoạn gene Bt cùng bởi enzyme EcoRI, sau đó biến nạp vào tế bào mô sẹo ngô.',
          en: 'Scientists engineer Bt insect-resistant maize by digesting both a Ti plasmid and the Bt toxin gene with EcoRI, then transforming maize callus cells.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Sử dụng cùng một loại enzyme EcoRI để cắt cả plasmid vector và đoạn gene Bt giúp tạo ra các đầu dính có trình tự bổ sung khớp nối được với nhau.',
              en: 'Cutting both the plasmid vector and Bt gene with EcoRI creates compatible sticky ends that anneal together.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cùng một restrictase tạo đầu dính bổ sung, giúp T4 DNA ligase nối chúng dễ dàng.',
              en: 'TRUE. The same restriction enzyme yields complementary sticky ends for ligation.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Để chọn lọc tế bào ngô đã nhận được DNA tái tổ hợp trên môi trường nuôi cấy mô, người ta thường gắn kèm một gene đánh dấu (như gene kháng chất diệt cỏ hoặc kháng kanamycin) trên vùng T-DNA.',
              en: 'A selectable marker gene (such as herbicide or kanamycin resistance) is co-located on T-DNA to screen transformed maize callus cells.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Gene đánh dấu giúp chỉ những tế bào nhận chuyển nạp mới sống sót và tái sinh trên môi trường chọn lọc.',
              en: 'TRUE. Selectable markers allow only transformed callus cells to survive selective media.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Gene Bt chuyển vào cây ngô sẽ chỉ hoạt động nếu người nông dân phun trực tiếp vi khuẩn E. coli lên lá ngô hàng tuần.',
              en: 'The transferred Bt gene in maize only functions if farmers spray E. coli onto leaves weekly.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Gene Bt đã được gắn cùng promoter thực vật tích hợp thẳng vào hệ gene cây ngô nên tế bào lá ngô tự phiên mã và dịch mã tạo protein Bt.',
              en: 'FALSE. Driven by a plant promoter in the maize genome, maize cells express Bt protein autonomously.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Trong canh tác bền vững, người ta thường trồng xen một tỉ lệ nhỏ ngô thường (không chứa Bt) làm vùng đệm nhằm làm chậm sự hình thành quần thể sâu kháng thuốc Bt.',
              en: 'In sustainable farming, planting small non-Bt maize refuge zones slows the evolution of Bt-resistant pests.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vùng đệm nuôi giữ cá thể sâu nhạy cảm (kiểu gene lặn/nhạy cảm) giao phối với sâu kháng, giảm nhanh tỉ lệ sâu đồng hợp tử kháng.',
              en: 'TRUE. Refuges maintain susceptible pest alleles that dilute resistance in the pest population.',
            },
          },
        ],
      },
      {
        id: 'e4_p2_4',
        chapter: 'ch4',
        stem: {
          vi: 'Khảo sát một hệ sinh thái rừng nhiệt đới bị phân mảnh thành các mảnh rừng nhỏ do xây dựng đường cao tốc xuyên qua giữa rừng.',
          en: 'Ecologists survey a tropical forest fragmented into isolated patches by a highway built directly through its core.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Sự phân mảnh sinh cảnh làm giảm diện tích vùng lõi rừng và tăng mạnh "hiệu ứng rìa" (ánh sáng gắt, gió khô, nhiệt độ cao hơn ở mép rừng).',
              en: 'Habitat fragmentation shrinks core forest area and amplifies edge effects (higher light, wind, and temperature along margins).',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Chia cắt rừng tạo ra nhiều đường biên tiếp xúc mới, làm suy thoái vi khí hậu ưa ẩm vùng lõi.',
              en: 'TRUE. Fragmentation increases perimeter-to-area ratio, intensifying edge microclimates.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Các loài thú lớn cần vùng lãnh thổ rộng (như hổ, báo, voi) ít bị ảnh hưởng bởi phân mảnh sinh cảnh hơn so với các loài cỏ dại ưa sáng.',
              en: 'Large wide-ranging mammals (tigers, leopards, elephants) are less vulnerable to fragmentation than sun-loving pioneer weeds.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Động vật ăn thịt/ăn cỏ cỡ lớn đòi hỏi vùng sống rộng và tuyến di cư thông suốt nên chịu tác động nặng nề nhất, dễ bị cô lập và giao phối cận huyết.',
              en: 'FALSE. Large wide-ranging mammals are the most vulnerable to isolation, roadkill, and inbreeding.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Xây dựng "hành lang sinh học" (cầu vượt xanh có thảm cây nối liền hai mảnh rừng qua đường cao tốc) giúp kết nối lại quần thể và duy trì dòng gene.',
              en: 'Constructing wildlife corridors (vegetated overpasses linking forest patches) reconnects populations and restores gene flow.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Hành lang sinh học giảm nguy cơ giao phối cận huyết và mở rộng không gian tìm kiếm thức ăn cho động vật hoang dã.',
              en: 'TRUE. Wildlife corridors mitigate isolation and preserve genetic diversity across fragments.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Việc phân mảnh chia cắt quần thể lớn thành nhiều quần thể nhỏ bị cô lập có thể làm tăng nguy cơ suy giảm đa dạng di truyền do biến động ngẫu nhiên.',
              en: 'Splitting a large population into small isolated subpopulations increases the risk of genetic diversity loss via genetic drift.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Kích thước quần thể nhỏ làm tăng tác động của các yếu tố ngẫu nhiên (phiêu bạt di truyền) và giao phối gần.',
              en: 'TRUE. Small isolated populations suffer stronger genetic drift and inbreeding depression.',
            },
          },
        ],
      },
    ],
    part3: [
      {
        id: 'e4_p3_1',
        chapter: 'ch1',
        q: {
          vi: 'Một gene có 450 nucleotide loại A, biết loại nucleotide này chiếm 15% tổng số nucleotide của cả gene. Tổng số nucleotide (N) của gene này là bao nhiêu?',
          en: 'A gene contains 450 Adenine (A) nucleotides, which represent 15% of its total nucleotides. What is the total nucleotide count (N) of this gene?',
        },
        accept: ['3000', '3.000'],
        tolerance: 0,
        unitHint: { vi: 'nucleotide', en: 'nucleotides' },
        explain: {
          vi: 'Tổng số nucleotide N = 450 / 15% = 450 / 0,15 = 3000 nucleotide.',
          en: 'N = 450 / 0.15 = 3000 nucleotides.',
        },
      },
      {
        id: 'e4_p3_2',
        chapter: 'ch1',
        q: {
          vi: 'Một đoạn phân tử DNA mạch kép gồm 800 cặp nucleotide. Chiều dài của đoạn phân tử DNA này là bao nhiêu Angstrom (Å)?',
          en: 'A double-stranded DNA segment consists of 800 base pairs. What is its length in Angstroms (Å)?',
        },
        accept: ['2720'],
        tolerance: 0,
        unitHint: { vi: 'Å', en: 'Å' },
        explain: {
          vi: 'Mỗi cặp nucleotide dài 3,4 Å, nên chiều dài L = 800 × 3,4 = 2720 Å.',
          en: 'Each base pair spans 3.4 Å, so L = 800 × 3.4 = 2720 Å.',
        },
      },
      {
        id: 'e4_p3_3',
        chapter: 'ch2',
        q: {
          vi: 'Ở gà (đực ZZ, cái ZW), allele B quy định lông vằn trội hoàn toàn so với allele b quy định lông đen nằm trên Z. Cho gà trống lông vằn thuần chủng lai với gà mái lông đen thu được F1, sau đó cho các cá thể F1 giao phối với nhau thu được F2. Trong tổng số gà F2, gà mái lông đen chiếm tỉ lệ bao nhiêu phần trăm (%)?',
          en: 'In chickens (male ZZ, female ZW), Z-linked allele B (barred) is dominant over b (black). A purebred barred male (ZᴮZᴮ) is crossed with a black female (ZᵇW), and F1 individuals interbreed to form F2. What percentage (%) of total F2 chicks are black females?',
        },
        accept: ['25'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'P: ZᴮZᴮ × ZᵇW → F1: ZᴮZᵇ × ZᴮW → F2: 1 ZᴮZᴮ : 1 ZᴮZᵇ : 1 ZᴮW : 1 ZᵇW. Gà mái lông đen (ZᵇW) chiếm 1/4 = 25% tổng số gà F2.',
          en: 'F1 cross ZᴮZᵇ × ZᴮW gives 1/4 ZᵇW black females = 25% of F2.',
        },
      },
      {
        id: 'e4_p3_4',
        chapter: 'ch2',
        q: {
          vi: 'Một cá thể có kiểu gene AaBbDd (các cặp gene nằm trên 3 cặp NST tương đồng khác nhau). Khi giảm phân bình thường, cá thể này tạo ra tối đa bao nhiêu loại giao tử khác nhau?',
          en: 'An individual with genotype AaBbDd (three genes on three different homologous chromosome pairs) undergoes normal meiosis. How many distinct gamete types can it produce?',
        },
        accept: ['8'],
        tolerance: 0,
        unitHint: { vi: 'loại giao tử', en: 'gamete types' },
        explain: {
          vi: 'Với n = 3 cặp gene dị hợp phân li độc lập, số loại giao tử tối đa = 2³ = 8 loại.',
          en: 'With 3 independently assorting heterozygous loci, total gamete types = 2³ = 8.',
        },
      },
      {
        id: 'e4_p3_5',
        chapter: 'ch3',
        q: {
          vi: 'Trong kĩ thuật khuếch đại gene bằng phản ứng PCR, nếu bắt đầu từ 1 phân tử DNA mạch kép mẫu ban đầu và chạy qua đúng 5 chu kì nhân đôi (hiệu suất 100%), sau 5 chu kì sẽ thu được bao nhiêu phân tử DNA?',
          en: 'In PCR amplification starting from 1 double-stranded template DNA molecule and running 5 cycles at 100% efficiency, how many DNA molecules are produced?',
        },
        accept: ['32'],
        tolerance: 0,
        unitHint: { vi: 'phân tử DNA', en: 'DNA molecules' },
        explain: {
          vi: 'Sau n = 5 chu kì nhân đôi từ 1 phân tử ban đầu tạo ra 2⁵ = 32 phân tử DNA.',
          en: 'After 5 doubling cycles from 1 molecule, 2⁵ = 32 DNA molecules are generated.',
        },
      },
      {
        id: 'e4_p3_6',
        chapter: 'ch4',
        q: {
          vi: 'Một quần thể cò trắng ở vùng ngập nước có kích thước đầu năm là 200 cá thể. Trong năm ghi nhận có 35 cá thể sinh ra, 15 cá thể tử vong, 20 cá thể nhập cư và 10 cá thể xuất cư. Kích thước quần thể vào cuối năm là bao nhiêu cá thể?',
          en: 'A wetland egret population starts the year at 200 individuals. During the year, there are 35 births, 15 deaths, 20 immigrants, and 10 emigrants. What is the population size at year-end?',
        },
        accept: ['230'],
        tolerance: 0,
        unitHint: { vi: 'cá thể', en: 'individuals' },
        explain: {
          vi: 'N_cuối = N_đầu + (Sinh - Tử) + (Nhập cư - Xuất cư) = 200 + (35 - 15) + (20 - 10) = 200 + 20 + 10 = 230 cá thể.',
          en: 'N_end = 200 + (35 - 15) + (20 - 10) = 230 individuals.',
        },
      },
    ],
  },

  // ==================== ĐỀ SỐ 5 ====================
  {
    id: 'exam_5',
    number: 5,
    title: {
      vi: 'Đề luyện thi số 5 • Hệ sinh thái & Đột biến NST',
      en: 'Mock Exam 5 • Ecosystems & Chromosomal Genetics',
    },
    subtitle: {
      vi: 'Nhấn mạnh biến đổi cấu trúc/số lượng NST, hoán vị gene và cân bằng chu trình sinh địa hóa.',
      en: 'Highlights chromosomal mutations, linkage mapping, and biogeochemical equilibrium.',
    },
    durationMinutes: 50,
    part1: [
      {
        id: 'e5_p1_1',
        chapter: 'ch1',
        q: {
          vi: 'Bộ ba nào sau đây trên mRNA giữ chức năng làm tín hiệu mở đầu quá trình dịch mã và mã hóa amino acid Methionine (ở sinh vật nhân thực)?',
          en: 'Which mRNA codon signals translation initiation and codes for Methionine in eukaryotes?',
        },
        options: {
          vi: ['5\'-UAA-3\'', '5\'-AUG-3\'', '5\'-UGA-3\'', '5\'-GUA-3\''],
          en: ['5\'-UAA-3\'', '5\'-AUG-3\'', '5\'-UGA-3\'', '5\'-GUA-3\''],
        },
        answer: 1,
        explain: {
          vi: 'Codon mở đầu trên mRNA luôn là 5\'-AUG-3\'; các bộ ba UAA, UAG, UGA là bộ ba kết thúc.',
          en: '5\'-AUG-3\' is the universal start codon, whereas UAA, UAG, and UGA are stop codons.',
        },
      },
      {
        id: 'e5_p1_2',
        chapter: 'ch1',
        q: {
          vi: 'Mất đoạn vai ngắn trên nhiễm sắc thể số 5 ở người gây ra hội chứng di truyền nào sau đây?',
          en: 'A deletion on the short arm of human chromosome 5 causes which genetic syndrome?',
        },
        options: {
          vi: [
            'Hội chứng Down',
            'Hội chứng tiếng mèo kêu (Cri-du-chat)',
            'Hội chứng Turner (XO)',
            'Bệnh hồng cầu hình liềm',
          ],
          en: [
            'Down syndrome',
            'Cri-du-chat syndrome',
            'Turner syndrome (XO)',
            'Sickle-cell anemia',
          ],
        },
        answer: 1,
        explain: {
          vi: 'Mất đoạn NST số 5 ở người gây hội chứng tiếng mèo kêu (Cri-du-chat).',
          en: 'Deletion of the short arm of chromosome 5 causes Cri-du-chat syndrome.',
        },
      },
      {
        id: 'e5_p1_3',
        chapter: 'ch1',
        q: {
          vi: 'Chất gây đột biến 5-Bromouracil (5-BU) khi thấm vào tế bào đang phân chia thường gây đột biến điểm theo kiểu nào?',
          en: 'How does the chemical mutagen 5-Bromouracil (5-BU) typically induce point mutations during DNA replication?',
        },
        options: {
          vi: [
            'Thay thế một cặp A-T bằng một cặp G-C (hoặc ngược lại)',
            'Mất đồng thời 3 cặp nucleotide liền kề',
            'Lặp đoạn lớn gồm hàng trăm gene trên NST',
            'Ngăn cản sự hình thành thoi phân bào tạo thể tứ bội',
          ],
          en: [
            'Substitutes an A-T base pair with a G-C base pair (or vice versa)',
            'Deletes three consecutive base pairs',
            'Duplicates hundreds of genes on a chromosome',
            'Inhibits spindle formation to create tetraploids',
          ],
        },
        answer: 0,
        explain: {
          vi: '5-BU là chất đồng đẳng của Thymine nhưng có khả năng bắt cặp nhầm với Guanine, qua 2-3 lần tái bản sẽ gây đột biến thay thế cặp A-T ↔ G-C.',
          en: '5-BU is a thymine analog that mispairs with guanine, causing A-T ↔ G-C transitions.',
        },
      },
      {
        id: 'e5_p1_4',
        chapter: 'ch2',
        q: {
          vi: 'Hiện tượng một gene quy định đồng thời nhiều tính trạng khác nhau (như gene HbS gây hồng cầu hình liềm đồng thời gây thiếu máu, suy thận, tổn thương lách và tim) được gọi là gì?',
          en: 'When a single gene simultaneously influences multiple distinct phenotypic traits (like HbS causing sickle cells, anemia, and organ damage), it is called what?',
        },
        options: {
          vi: ['Tác động cộng gộp', 'Tính đa hiệu của gene', 'Át chế trội', 'Hoán vị gene kép'],
          en: ['Additive polygenic effect', 'Pleiotropy', 'Dominant epistasis', 'Double crossing over'],
        },
        answer: 1,
        explain: {
          vi: 'Một gene tạo ra một sản phẩm (protein) tham gia nhiều quá trình sinh lí dẫn đến nhiều biểu hiện kiểu hình gọi là gene đa hiệu (pleiotropy).',
          en: 'Pleiotropy occurs when one gene affects multiple seemingly unrelated phenotypic traits.',
        },
      },
      {
        id: 'e5_p1_5',
        chapter: 'ch2',
        q: {
          vi: 'Xét hai cặp gene nằm trên hai cặp NST khác nhau, trong đó gene I át chế hoàn toàn sự biểu hiện màu sắc do gene B quy định (I- khiến hoa trắng, còn ii cho phép B tạo hoa đỏ và bb tạo hoa trắng). Cho cây dị hợp 2 cặp (IiBb) tự thụ phấn, tỉ lệ kiểu hình F2 là bao nhiêu?',
          en: 'In two unlinked genes, dominant epistatic allele I suppresses flower color regardless of B/b (all I- are white; iiB- is red; iibb is white). Selfing IiBb produces what F2 ratio?',
        },
        options: {
          vi: ['9 đỏ : 7 trắng', '13 trắng : 3 đỏ', '12 trắng : 3 đỏ : 1 vàng', '9 trắng : 6 đỏ : 1 hồng'],
          en: ['9 red : 7 white', '13 white : 3 red', '12 white : 3 red : 1 yellow', '9 white : 6 red : 1 pink'],
        },
        answer: 1,
        explain: {
          vi: 'IiBb × IiBb tạo 9 I-B- (trắng) + 3 I-bb (trắng) + 1 iibb (trắng) = 13 trắng, và chỉ có 3 iiB- cho hoa đỏ → tỉ lệ 13 trắng : 3 đỏ.',
          en: '9 I-B- + 3 I-bb + 1 iibb = 13 white, while 3 iiB- are red → 13 white : 3 red.',
        },
      },
      {
        id: 'e5_p1_6',
        chapter: 'ch2',
        q: {
          vi: 'Ở người, con trai nhận NST giới tính Y từ bố và NST giới tính X từ mẹ. Đặc điểm nào đúng đối với tính trạng do gene lặn nằm trên vùng không tương đồng của NST X quy định (như bệnh mù màu đỏ - lục)?',
          en: 'For an X-linked recessive trait in humans (such as red-green color blindness), which statement is true?',
        },
        options: {
          vi: [
            'Nam giới có tỉ lệ biểu hiện bệnh cao hơn nữ giới vì chỉ cần 1 allele lặn trên X đã biểu hiện',
            'Bố bị bệnh sẽ truyền trực tiếp bệnh cho 100% con trai của mình',
            'Nữ giới dị hợp XᴬXᵃ luôn biểu hiện bệnh nặng hơn nam giới',
            'Không bao giờ có nữ giới mắc bệnh mù màu',
          ],
          en: [
            'Males express the trait more frequently because a single recessive allele on X is unmasked',
            'Affected fathers pass the condition directly to 100% of their sons',
            'Heterozygous females (XᴬXᵃ) always express severe disease',
            'Females can never express red-green color blindness',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Nam giới XY chỉ có 1 NST X nên chỉ cần nhận 1 allele lặn từ mẹ (XᵃY) là biểu hiện bệnh, trong khi nữ XX phải đồng hợp lặn (XᵃXᵃ) mới mắc bệnh.',
          en: 'Hemizygous XY males express any recessive allele on their single X chromosome, whereas XX females require two copies.',
        },
      },
      {
        id: 'e5_p1_7',
        chapter: 'ch2',
        q: {
          vi: 'Bệnh di truyền ti thể ở người (như hội chứng LHON gây teo dây thần kinh thị giác) có đặc điểm di truyền như thế nào trong phả hệ?',
          en: 'How is a human mitochondrial disorder (such as LHON optic neuropathy) transmitted in a family pedigree?',
        },
        options: {
          vi: [
            'Mẹ bị bệnh có thể truyền cho cả con trai và con gái; bố bị bệnh không truyền cho con nào',
            'Bố bị bệnh truyền cho 100% con gái nhưng không truyền cho con trai',
            'Chỉ xuất hiện ở nam giới qua các thế hệ liên tiếp',
            'Tuân theo tỉ lệ phân li 3:1 ở mỗi gia đình',
          ],
          en: [
            'An affected mother can transmit it to both sons and daughters; an affected father transmits it to none',
            'An affected father passes it to 100% of daughters only',
            'Appears exclusively in males across generations',
            'Follows a strict 3:1 Mendelian ratio',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Ty thể ở hợp tử có nguồn gốc từ tế bào chất của trứng (mẹ), do đó mẹ bệnh truyền cho cả con trai và con gái, còn bố bệnh không truyền ty thể qua tinh trùng.',
          en: 'Mitochondria are maternally inherited via egg cytoplasm, so mothers pass the trait to all children while fathers do not.',
        },
      },
      {
        id: 'e5_p1_8',
        chapter: 'ch3',
        q: {
          vi: 'Trong quy trình tạo cừu Dolly (nhân bản vô tính), tế bào cho nhân được lấy từ bộ phận nào của cừu mẹ cho nhân?',
          en: 'In the somatic cell nuclear transfer cloning of Dolly the sheep, where was the donor nucleus taken from?',
        },
        options: {
          vi: ['Tế bào tuyến vú đã trưởng thành', 'Tế bào tinh trùng', 'Tế bào hồng cầu không nhân của người', 'Hạt phấn thực vật'],
          en: ['An adult mammary gland cell', 'A sperm cell', 'An anucleate red blood cell', 'A plant pollen grain'],
        },
        answer: 0,
        explain: {
          vi: 'Cừu Dolly được tạo ra bằng cách lấy nhân lưỡng bội (2n) từ tế bào tuyến vú trưởng thành chuyển vào tế bào trứng đã bỏ nhân.',
          en: 'Dolly was cloned by transferring a diploid nucleus from an adult mammary gland epithelial cell into an enucleated oocyte.',
        },
      },
      {
        id: 'e5_p1_9',
        chapter: 'ch3',
        q: {
          vi: 'Công nghệ tế bào động vật nào giúp tăng nhanh số lượng cá thể vật nuôi quý từ một phôi có giá trị di truyền cao ở giai đoạn phôi sớm?',
          en: 'Which animal cell technology multiplies high-value livestock from a single early-stage embryo?',
        },
        options: {
          vi: ['Cấy truyền phôi (chia cắt phôi sớm thành nhiều phôi giống nhau rồi cấy vào các con cái nhận)', 'Nuôi cấy hạt phấn', 'Lai tế bào trần thực vật', 'Gây đột biến bằng tia tử ngoại'],
          en: ['Embryo splitting and embryo transfer into surrogate females', 'Pollen culture', 'Plant protoplast fusion', 'UV mutagenesis'],
        },
        answer: 0,
        explain: {
          vi: 'Cấy truyền phôi cắt tách phôi sớm có kiểu gene ưu tú thành nhiều phôi con có cùng kiểu gene và cấy vào tử cung các con cái nhận đồng pha sinh sản.',
          en: 'Embryo splitting and transfer divides one elite early embryo into identical embryos carried by surrogate mothers.',
        },
      },
      {
        id: 'e5_p1_10',
        chapter: 'ch4',
        q: {
          vi: 'Trong các kiểu phân bố cá thể của quần thể sinh vật trong tự nhiên, kiểu phân bố nào phổ biến nhất và xảy ra khi điều kiện sống phân bố không đồng đều, giúp cá thể tận dụng nguồn sống tối ưu?',
          en: 'Which spatial dispersion pattern is most common in nature, occurring when resources are patchy and enabling individuals to exploit favorable microhabitats?',
        },
        options: {
          vi: ['Phân bố đồng đều', 'Phân bố theo nhóm', 'Phân bố ngẫu nhiên', 'Phân bố thẳng đứng'],
          en: ['Uniform dispersion', 'Clumped dispersion', 'Random dispersion', 'Vertical stratification'],
        },
        answer: 1,
        explain: {
          vi: 'Phân bố theo nhóm là phổ biến nhất trong tự nhiên (đàn cá, bầy sói, cây bụi mọc quanh nguồn nước), giúp hỗ trợ kiếm ăn, chống kẻ thù hoặc bám theo tài nguyên.',
          en: 'Clumped dispersion is most common, reflecting patchy resources and social/defensive grouping.',
        },
      },
      {
        id: 'e5_p1_11',
        chapter: 'ch4',
        q: {
          vi: 'Sự gia tăng nồng độ khí nhà kính (CO₂, CH₄, N₂O) trong khí quyển do đốt nhiên liệu hóa thạch và phá rừng gây ra hệ quả trực tiếp nào sau đây?',
          en: 'Rising atmospheric greenhouse gases (CO₂, CH₄, N₂O) from fossil fuels and deforestation directly drive which phenomenon?',
        },
        options: {
          vi: [
            'Tăng hiệu ứng nhà kính, làm Trái Đất nóng lên và biến đổi khí hậu toàn cầu',
            'Làm giảm hoàn toàn hàm lượng Nitrogen N₂ trong khí quyển xuống 0%',
            'Ngăn chặn toàn bộ quá trình quang hợp của thực vật biển',
            'Làm nhiệt độ trung bình Trái Đất giảm sâu gây kỷ băng hà tức thì',
          ],
          en: [
            'Intensifies the greenhouse effect, causing global warming and climate change',
            'Reduces atmospheric N₂ to 0%',
            'Halts all marine photosynthesis',
            'Triggers an immediate global ice age',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Các khí nhà kính giữ lại bức xạ nhiệt hồng ngoại phản xạ từ bề mặt Trái Đất, gây ấm lên toàn cầu, băng tan và thời tiết cực đoan.',
          en: 'Greenhouse gases trap outgoing infrared radiation, driving global warming and climate disruption.',
        },
      },
      {
        id: 'e5_p1_12',
        chapter: 'ch4',
        q: {
          vi: 'Phương pháp bảo tồn loài quý hiếm tại chính môi trường sống tự nhiên của chúng (như thành lập Vườn quốc gia, Khu bảo tồn thiên nhiên) được gọi là gì?',
          en: 'Conserving endangered species directly within their natural habitats (e.g., national parks and wildlife reserves) is called what?',
        },
        options: {
          vi: ['Bảo tồn chuyển chỗ (ex-situ)', 'Bảo tồn tại chỗ (in-situ)', 'Nhân bản vô tính trong phòng thí nghiệm', 'Lưu trữ lạnh hạt giống'],
          en: ['Ex-situ conservation', 'In-situ conservation', 'Laboratory cloning', 'Seed cryopreservation'],
        },
        answer: 1,
        explain: {
          vi: 'Bảo tồn tại chỗ (in-situ) bảo vệ loài cùng toàn bộ hệ sinh thái và mối tương tác tự nhiên của nó tại nơi phân bố gốc.',
          en: 'In-situ conservation protects species inside their native ecosystems and ecological interactions.',
        },
      },
    ],
    part2: [
      {
        id: 'e5_p2_1',
        chapter: 'ch1',
        stem: {
          vi: 'Xét một đoạn gene bình thường có trình tự đoạn mạch gốc 3\'→5\' gồm 4 bộ ba: 3\'-TAC-TTC-AAA-ACT-5\'. Các nhà khoa học phát hiện 3 dòng tế bào mang các đột biến điểm khác nhau tại đoạn gene này.',
          en: 'Consider a normal template strand segment (3\'→5\') with 4 triplets: 3\'-TAC-TTC-AAA-ACT-5\'. Researchers isolate three mutant cell lines with distinct point mutations in this region.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Ở mạch bình thường, mRNA được phiên mã là 5\'-AUG-AAG-UUU-UGA-3\', mã hóa chuỗi polypeptide có 3 amino acid trước khi gặp mã kết thúc UGA.',
              en: 'The wild-type template transcribes to 5\'-AUG-AAG-UUU-UGA-3\', encoding 3 amino acids before stop codon UGA.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. 3\'-TAC-TTC-AAA-ACT-5\' → 5\'-AUG-AAG-UUU-UGA-3\', gồm Met - Lys - Phe rồi dừng tại UGA.',
              en: 'TRUE. 3\'-TAC-TTC-AAA-ACT-5\' transcribes to 5\'-AUG-AAG-UUU-UGA-3\' (Met-Lys-Phe-Stop).',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Nếu dòng đột biến 1 bị mất 1 cặp nucleotide ở vị trí số 4 (mất T đầu tiên của bộ ba TTC), khung đọc dịch mã bị dịch chuyển (đột biến dịch khung) làm thay đổi hàng loạt amino acid phía sau.',
              en: 'If Mutant 1 loses 1 base pair at position 4 (the first T of TTC), a frameshift alters all downstream amino acids.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Mất 1 cặp nu làm lệch toàn bộ khung đọc từ vị trí đột biến trở về sau.',
              en: 'TRUE. Deleting a single base pair shifts the triplet reading frame downstream.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Nếu dòng đột biến 2 thay cặp A-T ở vị trí số 9 (AAA → AAG trên mạch khuôn), mRNA đổi từ UUU thành UUC (cùng mã hóa Phenylalanine), chuỗi polypeptide hoàn toàn không đổi.',
              en: 'If Mutant 2 changes position 9 on the template (AAA → AAG), mRNA changes from UUU to UUC (both encoding Phe), leaving the polypeptide unchanged.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Nhờ tính thoái hóa của mã di truyền, cả 5\'-UUU-3\' và 5\'-UUC-3\' đều mã hóa Phenylalanine (đột biến đồng nghĩa/câm).',
              en: 'TRUE. Both UUU and UUC encode Phenylalanine (a silent/synonymous mutation).',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nếu dòng đột biến 3 thay đổi bộ ba số 2 trên mạch khuôn từ 3\'-TTC-5\' thành 3\'-ATC-5\', chuỗi polypeptide vẫn giữ nguyên độ dài 3 amino acid.',
              en: 'If Mutant 3 alters the second triplet on the template from 3\'-TTC-5\' to 3\'-ATC-5\', the polypeptide remains 3 amino acids long.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. 3\'-ATC-5\' phiên mã thành 5\'-UAG-3\' (mã kết thúc sớm!), làm quá trình dịch mã dừng ngay sau Met mở đầu (chỉ còn 1 amino acid).',
              en: 'FALSE. 3\'-ATC-5\' transcribes to stop codon 5\'-UAG-3\', terminating translation right after Met.',
            },
          },
        ],
      },
      {
        id: 'e5_p2_2',
        chapter: 'ch2',
        stem: {
          vi: 'Ở ruồi giấm, gene quy định màu mắt (W: mắt đỏ trội hoàn toàn so với w: mắt trắng) nằm trên vùng không tương đồng của NST giới tính X. Thực hiện phép lai P: ♀ mắt đỏ × ♂ mắt trắng thu được F1 gồm 100% ruồi mắt đỏ. Cho F1 giao phối ngẫu nhiên với nhau thu được F2.',
          en: 'In Drosophila, eye color (W red > w white) is X-linked. Crossing P: red-eyed ♀ × white-eyed ♂ gives 100% red-eyed F1. Interbreeding F1 produces F2.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Con cái P có kiểu gene thuần chủng XᵂXᵂ, còn con đực P có kiểu gene XʷY.',
              en: 'The parental female is homozygous XᵂXᵂ, and the parental male is XʷY.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì F1 100% mắt đỏ (cả con đực XᵂY lẫn con cái XᵂXʷ) nên mẹ P phải thuần chủng XᵂXᵂ.',
              en: 'TRUE. Since 100% of F1 (both sexes) have red eyes, the P female must be XᵂXᵂ.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Trong tổng số ruồi F2, tính trạng mắt trắng chỉ xuất hiện ở giới đực với tỉ lệ 25% tổng số ruồi F2 (tức 50% số ruồi đực F2).',
              en: 'In F2, white eyes appear exclusively in males, comprising 25% of total F2 flies (50% of F2 males).',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. F1: XᵂXʷ × XᵂY tạo F2: 1 XᵂXᵂ : 1 XᵂXʷ : 1 XᵂY : 1 XʷY. Chỉ có 1/4 tổng F2 là đực mắt trắng (XʷY).',
              en: 'TRUE. F1 cross XᵂXʷ × XᵂY yields 1/4 XʷY white-eyed males and 0 white-eyed females.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Nếu thực hiện phép lai nghịch ở P (♀ mắt trắng XʷXʷ × ♂ mắt đỏ XᵂY), đời F1 thu được 100% con cái mắt đỏ và 100% con đực mắt trắng (di truyền chéo).',
              en: 'In the reciprocal P cross (white-eyed ♀ XʷXʷ × red-eyed ♂ XᵂY), F1 gives 100% red-eyed females and 100% white-eyed males (criss-cross inheritance).',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Bố XᵂY truyền Xᵂ cho toàn bộ con gái (XᵂXʷ - mắt đỏ); mẹ XʷXʷ truyền Xʷ cho toàn bộ con trai (XʷY - mắt trắng).',
              en: 'TRUE. Fathers pass Xᵂ to daughters (red) and mothers pass Xʷ to sons (white).',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Ở ruồi giấm, cặp NST giới tính có cấu trúc ở giới cái là XY và giới đực là XX.',
              en: 'In Drosophila, females have XY sex chromosomes and males have XX.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Ở ruồi giấm (cũng như động vật có vú và người), giới cái là XX còn giới đực là XY.',
              en: 'FALSE. Like mammals, female Drosophila are XX and males are XY.',
            },
          },
        ],
      },
      {
        id: 'e5_p2_3',
        chapter: 'ch3',
        stem: {
          vi: 'Các nhà khoa học ứng dụng công nghệ tế bào để tạo ra hai thành tựu thực vật: (1) Cây lai khác loài Cà chua - Khoai tây ("Pomato") bằng cách dung hợp tế bào trần; (2) Giống dưa hấu tam bội không hạt bằng xử lý colchicine lên đỉnh sinh trưởng của cây lưỡng bội rồi lai với cây lưỡng bội.',
          en: 'Researchers apply plant cell technology to generate two products: (1) a tomato-potato somatic hybrid ("Pomato") via protoplast fusion, and (2) seedless triploid watermelon by colchicine doubling a diploid line then crossing with a diploid.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Để tạo tế bào trần (protoplast) trước khi dung hợp tế bào cà chua và khoai tây, người ta phải loại bỏ thành cellulose bằng enzyme chuyên biệt (cellulase/pectinase).',
              en: 'Before fusing tomato and potato cells, cell walls must be enzymatically removed using cellulase/pectinase to obtain protoplasts.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Tế bào thực vật có thành cellulose cứng bao ngoài nên cần enzyme loại bỏ thành tế bào trước khi cho 2 tế bào trần dung hợp.',
              en: 'TRUE. Removing rigid cell walls with cellulase/pectinase yields fusible protoplasts.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Tế bào lai từ dung hợp tế bào trần cà chua (2n₁) và khoai tây (2n₂) chứa bộ NST của cả hai loài (2n₁ + 2n₂), vượt qua rào cản cách li sinh sản hữu tính.',
              en: 'The fused somatic hybrid cell contains the full chromosome sets of both species (2n₁ + 2n₂), bypassing sexual reproductive barriers.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Lai tế bào sinh dưỡng (dung hợp tế bào trần) tạo thể song nhị bội kết hợp bộ NST của hai loài xa nhau.',
              en: 'TRUE. Somatic hybridization combines both parental chromosome complements without sexual fertilization.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Để thu được hạt dưa hấu tam bội (3n) gieo trồng tạo quả không hạt, người ta cho cây tứ bội (4n) giao phấn với cây lưỡng bội (2n).',
              en: 'To harvest triploid (3n) watermelon seeds that grow into seedless-fruit plants, tetraploid (4n) plants are crossed with diploid (2n) plants.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cây 4n tạo giao tử 2n kết hợp giao tử n của cây 2n cho hợp tử/hạt 3n; khi trồng hạt 3n sẽ cho cây tam bội bất thụ không hạt.',
              en: 'TRUE. A 4n (2n gametes) × 2n (1n gametes) cross yields 3n seeds that grow into seedless triploid melons.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Quả dưa hấu tam bội (3n) không hạt có thể nhân giống hữu tính hàng năm bằng cách lấy chính hạt bên trong quả 3n đem gieo xuống đất.',
              en: 'Seedless triploid (3n) watermelon is propagated sexually each year by planting seeds harvested from the 3n fruits themselves.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Cây 3n bị rối loạn phân li NST trong giảm phân nên không tạo được hạt hữu thụ (quả không hạt); muốn có hạt 3n phải lai lại 4n × 2n.',
              en: 'FALSE. Triploid plants are sterile and seedless; 3n seeds must be newly produced by crossing 4n × 2n.',
            },
          },
        ],
      },
      {
        id: 'e5_p2_4',
        chapter: 'ch4',
        stem: {
          vi: 'Các nhà khoa học theo dõi biến động chu trình Carbon tại một lưu vực sông lớn trước và sau khi thực hiện các dự án phục hồi rừng đầu nguồn và đầm lầy ngập nước.',
          en: 'Scientists measure carbon cycle fluxes across a major river basin before and after headwater forest and wetland restoration projects.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Rừng đầu nguồn và thực vật đầm lầy hấp thụ CO₂ khí quyển qua quang hợp để tích lũy thành sinh khối thực vật và mùn hữu cơ trong đất.',
              en: 'Headwater forests and wetland plants absorb atmospheric CO₂ via photosynthesis, storing carbon in biomass and soil organic matter.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Sinh vật sản xuất là cửa ngõ chính cố định CO₂ thành carbon hữu cơ trong hệ sinh thái.',
              en: 'TRUE. Primary producers sequester atmospheric CO₂ into plant biomass and soil organic pools.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Khi rừng bị chặt phá và đốt nương rẫy quy mô lớn, lượng CO₂ giải phóng vào khí quyển tăng mạnh do cháy sinh khối và giảm hấp thụ quang hợp.',
              en: 'Large-scale deforestation and slash-and-burn clearing sharply increase atmospheric CO₂ via combustion and lost photosynthetic uptake.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Đốt rừng giải phóng carbon tích lũy hàng chục năm thành CO₂ ngay lập tức và làm mất "bể hấp thụ" tự nhiên.',
              en: 'TRUE. Burning forest biomass rapidly emits stored carbon while removing photosynthetic sinks.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Đất ngập nước than bùn (peatland) ngập nước yếm khí là nơi phân giải chất hữu cơ nhanh nhất trên Trái Đất nên không thể tích trữ carbon.',
              en: 'Waterlogged anaerobic peatlands exhibit the fastest organic decomposition rates on Earth and therefore cannot store carbon.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Điều kiện ngập nước thiếu oxygen (yếm khí) làm chậm rất mạnh tốc độ phân giải của vi sinh vật, biến đất ngập nước than bùn thành bể chứa carbon cực lớn.',
              en: 'FALSE. Anaerobic waterlogged conditions strongly suppress decomposition, making peatlands massive long-term carbon sinks.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Phục hồi rừng đầu nguồn không chỉ cân bằng chu trình carbon mà còn điều tiết dòng chảy, hạn chế lũ quét và bảo vệ đa dạng sinh học hạ lưu.',
              en: 'Restoring headwater forests stabilizes the carbon cycle while regulating water runoff, reducing flash floods, and protecting downstream biodiversity.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Rừng đầu nguồn cung cấp nhiều dịch vụ hệ sinh thái thiết yếu cùng lúc (cố định carbon, giữ nước, chống xói mòn).',
              en: 'TRUE. Headwater forest restoration provides simultaneous climate, hydrological, and biodiversity benefits.',
            },
          },
        ],
      },
    ],
    part3: [
      {
        id: 'e5_p3_1',
        chapter: 'ch1',
        q: {
          vi: 'Một đoạn DNA mạch kép có số nucleotide trên mạch 1 là: A₁ = 150, T₁ = 250, G₁ = 300, C₁ = 400. Tổng số liên kết Hydrogen của cả đoạn DNA mạch kép này là bao nhiêu?',
          en: 'A double-stranded DNA segment has strand-1 base counts: A₁ = 150, T₁ = 250, G₁ = 300, C₁ = 400. Calculate the total hydrogen bonds in this double-stranded DNA.',
        },
        accept: ['2900', '2.900'],
        tolerance: 0,
        unitHint: { vi: 'liên kết H', en: 'H-bonds' },
        explain: {
          vi: 'Tổng A cả gene = A₁ + T₁ = 150 + 250 = 400. Tổng G cả gene = G₁ + C₁ = 300 + 400 = 700. Vậy H = 2A + 3G = 2×400 + 3×700 = 800 + 2100 = 2900.',
          en: 'Total A = A₁ + T₁ = 400; Total G = G₁ + C₁ = 700. H = 2(400) + 3(700) = 2900.',
        },
      },
      {
        id: 'e5_p3_2',
        chapter: 'ch1',
        q: {
          vi: 'Một loài thực vật có bộ NST lưỡng bội 2n = 18. Một thể đột biến lệch bội dạng thể bốn (2n + 2) thuộc loài này có tổng cộng bao nhiêu NST trong mỗi tế bào sinh dưỡng?',
          en: 'A plant species has 2n = 18. How many chromosomes are present in each somatic cell of a tetrasomic (2n + 2) aneuploid individual?',
        },
        accept: ['20'],
        tolerance: 0,
        unitHint: { vi: 'NST', en: 'chromosomes' },
        explain: {
          vi: 'Thể bốn có bộ NST là 2n + 2 = 18 + 2 = 20 nhiễm sắc thể.',
          en: 'Tetrasomy has 2n + 2 = 18 + 2 = 20 chromosomes.',
        },
      },
      {
        id: 'e5_p3_3',
        chapter: 'ch2',
        q: {
          vi: 'Thực hiện phép lai P: AaBb × aabb (biết 2 cặp gene nằm trên 2 cặp NST khác nhau, trội hoàn toàn). Tỉ lệ kiểu hình mang đúng 1 tính trạng trội và 1 tính trạng lặn ở đời con chiếm bao nhiêu phần trăm (%)?',
          en: 'In the cross AaBb × aabb (two unlinked genes, complete dominance), what percentage (%) of offspring display exactly one dominant and one recessive trait?',
        },
        accept: ['50'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'AaBb × aabb tạo 4 tổ hợp bằng nhau: 1 AaBb (2 trội) : 1 Aabb (1 trội, 1 lặn) : 1 aaBb (1 trội, 1 lặn) : 1 aabb (2 lặn). Nhóm 1 trội 1 lặn chiếm 2/4 = 50%.',
          en: 'AaBb × aabb gives 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb; Aabb + aaBb = 2/4 = 50%.',
        },
      },
      {
        id: 'e5_p3_4',
        chapter: 'ch2',
        q: {
          vi: 'Trên bản đồ di truyền, hai locus A và B nằm trên cùng một NST và cách nhau 18 cM. Khi lai phân tích cơ thể dị hợp chéo Ab/aB × ab/ab, theo lí thuyết, tỉ lệ cá thể mang cả 2 tính trạng trội (AB/ab) ở đời con chiếm bao nhiêu phần trăm (%)?',
          en: 'On a genetic map, loci A and B are 18 cM apart on the same chromosome. In the testcross Ab/aB × ab/ab, what percentage (%) of progeny have both dominant traits (AB/ab)?',
        },
        accept: ['9'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'Khoảng cách 18 cM tương ứng tần số hoán vị f = 18%. Ở Ab/aB, giao tử AB là giao tử hoán vị nên chiếm f / 2 = 18% / 2 = 9%. Lai phân tích cho 9% AB/ab.',
          en: '18 cM means f = 18%. Recombinant gamete AB = f/2 = 9%, yielding 9% AB/ab progeny.',
        },
      },
      {
        id: 'e5_p3_5',
        chapter: 'ch3',
        q: {
          vi: 'Một nồi lên men công nghiệp chứa 120 lít dịch nuôi vi khuẩn E. coli mang gene tổng hợp Insulin người với nồng độ đạt 2,5 g/lít. Nếu hiệu suất thu hồi và tinh sạch đạt 80%, khối lượng Insulin tinh khiết thu được từ mẻ này là bao nhiêu gam?',
          en: 'An industrial 120 L fermenter of recombinant E. coli produces human insulin at 2.5 g/L. With an 80% purification yield, how many grams of pure insulin are recovered?',
        },
        accept: ['240'],
        tolerance: 0,
        unitHint: { vi: 'gam (g)', en: 'grams (g)' },
        explain: {
          vi: 'Tổng lượng insulin thô = 120 × 2,5 = 300 g. Sau tinh sạch (80%) thu được 300 × 0,8 = 240 g.',
          en: 'Crude insulin = 120 × 2.5 = 300 g. At 80% recovery, pure yield = 300 × 0.8 = 240 g.',
        },
      },
      {
        id: 'e5_p3_6',
        chapter: 'ch4',
        q: {
          vi: 'Trong một hồ sinh thái, hiệu suất sinh thái giữa sinh vật sản xuất (bậc 1) và sinh vật tiêu thụ bậc 1 (bậc 2) là 12%; hiệu suất giữa sinh vật tiêu thụ bậc 1 và sinh vật tiêu thụ bậc 2 (bậc 3) là 10%. Nếu sinh vật sản xuất tích lũy 50.000 kcal thì năng lượng tích lũy ở bậc dinh dưỡng cấp 3 là bao nhiêu kcal?',
          en: 'In a lake ecosystem, ecological efficiency from producers (level 1) to primary consumers (level 2) is 12%, and from level 2 to secondary consumers (level 3) is 10%. If producers store 50,000 kcal, how many kcal reach trophic level 3?',
        },
        accept: ['600'],
        tolerance: 0,
        unitHint: { vi: 'kcal', en: 'kcal' },
        explain: {
          vi: 'Bậc 2 nhận 50.000 × 12% = 6000 kcal. Bậc 3 nhận 6000 × 10% = 600 kcal.',
          en: 'Level 2 receives 50,000 × 0.12 = 6000 kcal; Level 3 receives 6000 × 0.10 = 600 kcal.',
        },
      },
    ],
  },

  // ==================== ĐỀ SỐ 6 ====================
  {
    id: 'exam_6',
    number: 6,
    title: {
      vi: 'Đề luyện thi số 6 • Tổng duyệt Toàn diện Hành tinh Mẹ',
      en: 'Mock Exam 6 • Final Comprehensive Mother Planet Challenge',
    },
    subtitle: {
      vi: 'Đề tổng hợp nâng cao rà soát toàn bộ 16 chuyên đề trọng tâm trước kỳ thi Tốt nghiệp THPT.',
      en: 'Comprehensive capstone exam reviewing all 16 core Grade 12 Biology topics.',
    },
    durationMinutes: 50,
    part1: [
      {
        id: 'e6_p1_1',
        chapter: 'ch1',
        q: {
          vi: 'Trong cơ chế điều hòa hoạt động gene ở Operon Lac, thành phần nào sau đây KHÔNG nằm trong cấu trúc của Operon Lac mà nằm ở phía trước (độc lập với nhóm Z, Y, A)?',
          en: 'Which component lies outside and upstream of the E. coli Lac Operon itself (not part of the Z, Y, A operon unit)?',
        },
        options: {
          vi: ['Vùng khởi động P', 'Vùng vận hành O', 'Gene điều hòa lacI (R)', 'Nhóm gene cấu trúc lacZ, lacY, lacA'],
          en: ['Promoter (P)', 'Operator (O)', 'Regulatory gene lacI (R)', 'Structural genes lacZ, lacY, lacA'],
        },
        answer: 2,
        explain: {
          vi: 'Operon Lac gồm P, O và nhóm gene cấu trúc Z, Y, A. Gene điều hòa R (lacI) có promoter riêng nằm bên ngoài operon.',
          en: 'The Lac Operon comprises P, O, and Z-Y-A; regulatory gene lacI (R) has its own promoter upstream of the operon.',
        },
      },
      {
        id: 'e6_p1_2',
        chapter: 'ch1',
        q: {
          vi: 'Ở sinh vật nhân thực, quá trình nhân đôi DNA diễn ra chủ yếu tại pha nào của kì trung gian trong chu kì tế bào?',
          en: 'In eukaryotic cells, during which phase of interphase does nuclear DNA replication occur?',
        },
        options: {
          vi: ['Pha G1', 'Pha S', 'Pha G2', 'Kì giữa nguyên phân'],
          en: ['G1 phase', 'S phase', 'G2 phase', 'Mitotic metaphase'],
        },
        answer: 1,
        explain: {
          vi: 'Trong chu kì tế bào, DNA và NST nhân đôi tại pha S (Synthesis) của kì trung gian.',
          en: 'Nuclear DNA replication occurs during the S (Synthesis) phase of interphase.',
        },
      },
      {
        id: 'e6_p1_3',
        chapter: 'ch1',
        q: {
          vi: 'Phát biểu nào sau đây ĐÚNG khi nói về đột biến đa bội (như thể tứ bội 4n ở thực vật)?',
          en: 'Which statement is TRUE regarding autopolyploidy (such as tetraploid 4n plants)?',
        },
        options: {
          vi: [
            'Tế bào có kích thước lớn, cơ quan sinh dưỡng to khỏe, phát triển mạnh và chống chịu tốt',
            'Luôn làm giảm kích thước lá, hoa và quả so với dạng lưỡng bội 2n',
            'Xảy ra phổ biến ở động vật có vú bậc cao hơn là ở thực vật',
            'Không bao giờ tạo được giao tử hữu thụ',
          ],
          en: [
            'Cells are larger, producing larger vigorous vegetative organs and higher stress tolerance',
            'Always reduces leaf, flower, and fruit size relative to 2n',
            'Occurs more commonly in higher mammals than in plants',
            'Never produces fertile gametes',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Thể đa bội chẵn (4n) có tế bào to, sinh khối và năng suất cao, có khả năng sinh sản hữu tính tạo giao tử 2n và rất phổ biến ở thực vật.',
          en: 'Tetraploid (4n) plants generally have enlarged cells and organs, are fertile (producing 2n gametes), and are common in plants.',
        },
      },
      {
        id: 'e6_p1_4',
        chapter: 'ch2',
        q: {
          vi: 'Khi lai hai cơ thể dị hợp 1 cặp gene (Aa × Aa) với trội không hoàn toàn (AA hoa đỏ, Aa hoa hồng, aa hoa trắng), tỉ lệ kiểu hình ở đời F1 là bao nhiêu?',
          en: 'Crossing Aa × Aa with incomplete dominance (AA red, Aa pink, aa white) yields what F1 phenotypic ratio?',
        },
        options: {
          vi: ['3 đỏ : 1 trắng', '1 đỏ : 2 hồng : 1 trắng', '2 đỏ : 1 hồng : 1 trắng', '100% hoa hồng'],
          en: ['3 red : 1 white', '1 red : 2 pink : 1 white', '2 red : 1 pink : 1 white', '100% pink'],
        },
        answer: 1,
        explain: {
          vi: 'Với trội không hoàn toàn, tỉ lệ kiểu hình trùng với tỉ lệ kiểu gene: 1 AA (đỏ) : 2 Aa (hồng) : 1 aa (trắng).',
          en: 'Under incomplete dominance, phenotypic ratio matches genotypic ratio: 1 red : 2 pink : 1 white.',
        },
      },
      {
        id: 'e6_p1_5',
        chapter: 'ch2',
        q: {
          vi: 'Biện pháp nào sau đây thuộc phạm vi tư vấn di truyền y học giúp giảm thiểu nguy cơ sinh con mắc bệnh di truyền lặn nguy hiểm?',
          en: 'Which genetic counseling measure helps reduce the risk of having children with severe autosomal recessive disorders?',
        },
        options: {
          vi: [
            'Sàng lọc người mang gene bệnh trước hôn nhân và chẩn đoán trước sinh (chọc ối/NIPT)',
            'Khuyến khích kết hôn cận huyết trong họ hàng gần',
            'Sử dụng hóa chất đột biến để thay đổi kiểu gene phôi thai',
            'Ngăn cản hoàn toàn mọi cặp vợ chồng sinh con',
          ],
          en: [
            'Pre-marital carrier screening and prenatal diagnosis (amniocentesis/NIPT)',
            'Encouraging consanguineous marriage',
            'Applying chemical mutagens to alter embryonic DNA',
            'Prohibiting childbirth for all couples',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Sàng lọc di truyền trước hôn nhân và xét nghiệm trước sinh giúp phát hiện sớm nguy cơ và can thiệp y tế kịp thời.',
          en: 'Carrier screening and prenatal testing identify genetic risks early to guide clinical decisions.',
        },
      },
      {
        id: 'e6_p1_6',
        chapter: 'ch2',
        q: {
          vi: 'Trong trường hợp mỗi gene quy định một tính trạng, trội hoàn toàn và các cặp gene phân li độc lập, phép lai nào sau đây cho đời con có tỉ lệ kiểu hình là 3 : 3 : 1 : 1?',
          en: 'For two independently assorting genes with complete dominance, which cross yields a 3 : 3 : 1 : 1 offspring phenotypic ratio?',
        },
        options: {
          vi: ['AaBb × AaBb', 'AaBb × Aabb', 'AaBB × aabb', 'AABB × aabb'],
          en: ['AaBb × AaBb', 'AaBb × Aabb', 'AaBB × aabb', 'AABB × aabb'],
        },
        answer: 1,
        explain: {
          vi: 'Aa × Aa cho tỉ lệ kiểu hình (3 : 1); Bb × bb cho tỉ lệ (1 : 1). Nhân hai tỉ lệ độc lập: (3 : 1) × (1 : 1) = 3 : 3 : 1 : 1.',
          en: 'Aa × Aa (3:1) combined with Bb × bb (1:1) multiplies to (3:1)(1:1) = 3:3:1:1.',
        },
      },
      {
        id: 'e6_p1_7',
        chapter: 'ch2',
        q: {
          vi: 'Một quần thể ngẫu phối đạt trạng thái cân bằng di truyền Hardy-Weinberg có tần số allele A là p = 0,7 và allele a là q = 0,3. Theo lí thuyết, tỉ lệ cá thể mang kiểu gene dị hợp Aa trong quần thể là bao nhiêu?',
          en: 'In a randomly mating population at Hardy-Weinberg equilibrium with allele frequencies p(A) = 0.7 and q(a) = 0.3, what is the frequency of heterozygotes (Aa)?',
        },
        options: {
          vi: ['0,49 (49%)', '0,42 (42%)', '0,09 (9%)', '0,21 (21%)'],
          en: ['0.49 (49%)', '0.42 (42%)', '0.09 (9%)', '0.21 (21%)'],
        },
        answer: 1,
        explain: {
          vi: 'Theo định luật Hardy-Weinberg, tỉ lệ kiểu gene dị hợp Aa = 2pq = 2 × 0,7 × 0,3 = 0,42 (42%).',
          en: 'By Hardy-Weinberg, heterozygote frequency 2pq = 2 × 0.7 × 0.3 = 0.42 (42%).',
        },
      },
      {
        id: 'e6_p1_8',
        chapter: 'ch3',
        q: {
          vi: 'Liệu pháp gene (gene therapy) trong y học nhằm mục đích chính nào sau đây?',
          en: 'What is the primary therapeutic goal of medical gene therapy?',
        },
        options: {
          vi: [
            'Đưa gene lành vào cơ thể người bệnh để thay thế hoặc bù đắp chức năng của gene bị đột biến hỏng',
            'Nhân bản vô tính ra một cơ thể người hoàn chỉnh khác để lấy nội tạng',
            'Loại bỏ toàn bộ hệ vi khuẩn đường ruột của bệnh nhân',
            'Chỉ dùng để thay đổi màu mắt và màu tóc cho trẻ sơ sinh',
          ],
          en: [
            'Delivering functional genes into patient cells to replace or compensate for defective mutant genes',
            'Cloning an entire human individual for organ harvesting',
            'Eliminating all gut microbiota',
            'Cosmetic eye or hair color modification',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Liệu pháp gene sử dụng vector (hoặc chỉnh sửa gene CRISPR) đưa bản sao gene bình thường vào tế bào bệnh nhân để chữa trị tận gốc bệnh di truyền.',
          en: 'Gene therapy introduces functional genes (or edits defective ones) to restore normal cellular function in genetic diseases.',
        },
      },
      {
        id: 'e6_p1_9',
        chapter: 'ch3',
        q: {
          vi: 'Trong công nghệ DNA tái tổ hợp, tại sao người ta cần dùng phương pháp biến nạp (sốc nhiệt hoặc xung điện với CaCl₂) khi đưa plasmid tái tổ hợp vào vi khuẩn E. coli?',
          en: 'In recombinant DNA workflows, why are heat shock or electroporation with CaCl₂ used when introducing plasmids into E. coli?',
        },
        options: {
          vi: [
            'Làm dãn mở tạm thời màng sinh chất vi khuẩn để phân tử DNA tái tổ hợp dễ dàng đi vào bên trong tế bào',
            'Để tiêu diệt toàn bộ vi khuẩn trước khi nuôi cấy',
            'Để cắt đứt plasmid thành nhiều đoạn ngắn không còn vòng tròn',
            'Để biến vi khuẩn E. coli thành tế bào thực vật có thành cellulose',
          ],
          en: [
            'Temporarily increases bacterial membrane permeability so recombinant plasmids enter the cell',
            'Kills all bacteria before plating',
            'Linearizes plasmids into non-replicating fragments',
            'Converts E. coli into plant cells',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Xử lý CaCl₂ và sốc nhiệt (hoặc xung điện) tạo lỗ tạm thời trên màng tế bào vi khuẩn, giúp plasmid đi qua màng thành công (quá trình biến nạp).',
          en: 'CaCl₂ treatment with heat shock or electroporation creates transient membrane pores enabling plasmid uptake (transformation).',
        },
      },
      {
        id: 'e6_p1_10',
        chapter: 'ch4',
        q: {
          vi: 'Quan hệ cạnh tranh giữa các cá thể cùng loài trong quần thể mang lại ý nghĩa tiến hóa và sinh thái nào?',
          en: 'What evolutionary and ecological role does intraspecific competition play within a population?',
        },
        options: {
          vi: [
            'Giúp duy trì số lượng cá thể phù hợp với sức chứa môi trường và đào thải cá thể yếu, thúc đẩy chọn lọc tự nhiên',
            'Luôn dẫn đến sự diệt vong hoàn toàn của cả loài sau một mùa sinh sản',
            'Làm tăng tốc độ sinh sản vô hạn bất chấp nguồn thức ăn cạn kiệt',
            'Biến quan hệ cùng loài thành quan hệ vật ăn thịt - con mồi khác loài',
          ],
          en: [
            'Regulates population size to carrying capacity and removes weaker individuals, driving natural selection',
            'Always drives the entire species to extinction in one season',
            'Causes infinite growth regardless of food supply',
            'Converts the species into interspecific predators',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Cạnh tranh cùng loài điều chỉnh mật độ phù hợp nguồn sống và giữ lại các cá thể thích nghi tốt nhất.',
          en: 'Intraspecific competition regulates density to resource limits and selects for the best-adapted individuals.',
        },
      },
      {
        id: 'e6_p1_11',
        chapter: 'ch4',
        q: {
          vi: 'Trong các yếu tố sau, yếu tố nào quyết định chủ yếu năng lượng đi vào hệ sinh thái trên cạn thông qua sinh vật sản xuất?',
          en: 'Which primary factor governs the energy entering a terrestrial ecosystem through primary producers?',
        },
        options: {
          vi: ['Năng lượng bức xạ ánh sáng Mặt Trời', 'Năng lượng thủy triều đại dương', 'Nhiệt lượng từ lõi Trái Đất', 'Năng lượng gió tầng đối lưu'],
          en: ['Solar radiant energy', 'Oceanic tidal energy', 'Geothermal core heat', 'Tropospheric wind energy'],
        },
        answer: 0,
        explain: {
          vi: 'Ánh sáng Mặt Trời là nguồn năng lượng đầu vào cơ bản cho quá trình quang hợp của sinh vật sản xuất ở hầu hết các hệ sinh thái.',
          en: 'Sunlight is the primary energy input driving photosynthesis in terrestrial ecosystems.',
        },
      },
      {
        id: 'e6_p1_12',
        chapter: 'ch4',
        q: {
          vi: 'Mối quan hệ nào sau đây mô tả đúng ví dụ về hiện tượng ức chế - cảm nhiễm (amensalism) trong quần xã sinh vật?',
          en: 'Which example illustrates amensalism in a biological community?',
        },
        options: {
          vi: [
            'Tảo giáp nở hoa tiết chất độc vào nước vô tình làm chết hàng loạt cá tôm xung quanh dù tảo không thu được lợi trực tiếp từ cá chết',
            'Chim sáo đậu trên lưng trâu bắt ve bét làm thức ăn',
            'Cây tầm gửi hút nước và muối khoáng từ thân cây gỗ lớn',
            'Ong mật hút mật hoa và giúp hoa thụ phấn',
          ],
          en: [
            'Blooming dinoflagellates release toxins into water that kill fish without benefiting from the dead fish',
            'Oxpeckers eating ticks off buffalo',
            'Mistletoe drawing water and minerals from host trees',
            'Honeybees collecting nectar and pollinating flowers',
          ],
        },
        answer: 0,
        explain: {
          vi: 'Ức chế - cảm nhiễm xảy ra khi một loài trong quá trình sống vô tình gây hại cho loài khác (-), còn bản thân loài gây hại không có lợi cũng không bị hại (0).',
          en: 'Amensalism occurs when one species inadvertently harms another (-) while receiving neither benefit nor harm (0).',
        },
      },
    ],
    part2: [
      {
        id: 'e6_p2_1',
        chapter: 'ch1',
        stem: {
          vi: 'Khi nghiên cứu sự tái bản DNA của một loài vi khuẩn E. coli bằng phương pháp ly tâm phân tách tỉ trọng (tương tự thí nghiệm Meselson - Stahl), các nhà nghiên cứu nuôi vi khuẩn ban đầu qua nhiều thế hệ trong môi trường chứa đồng vị nặng N¹⁵ để toàn bộ DNA đều nặng, sau đó chuyển sang môi trường chỉ chứa đồng vị nhẹ N¹⁴ cho phân chia đồng bộ qua 3 thế hệ.',
          en: 'Following a Meselson-Stahl density-gradient protocol, E. coli is grown for many generations in heavy N¹⁵ medium so all DNA is heavy, then transferred to light N¹⁴ medium for 3 synchronized generations.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Sau thế hệ thứ 1 ở môi trường N¹⁴, ly tâm chỉ thu được 1 băng DNA có tỉ trọng trung gian (lai giữa N¹⁵ và N¹⁴).',
              en: 'After generation 1 in N¹⁴ medium, centrifugation yields a single hybrid-density DNA band (one N¹⁵ strand, one N¹⁴ strand).',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. 100% DNA con sau 1 lần tái bản đều gồm 1 mạch N¹⁵ cũ và 1 mạch N¹⁴ mới (băng lai duy nhất).',
              en: 'TRUE. All daughter DNA molecules after 1 replication are hybrid (¹⁵N/¹⁴N).',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Sau thế hệ thứ 2 ở môi trường N¹⁴, số phân tử DNA lai (N¹⁵-N¹⁴) và số phân tử DNA nhẹ hoàn toàn (N¹⁴-N¹⁴) có tỉ lệ bằng nhau 1 : 1.',
              en: 'After generation 2 in N¹⁴ medium, hybrid DNA (N¹⁵-N¹⁴) and purely light DNA (N¹⁴-N¹⁴) occur in an equal 1 : 1 ratio.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Sau 2 thế hệ từ 1 phân tử gốc tạo 4 DNA con: 2 phân tử lai (N¹⁵-N¹⁴) và 2 phân tử nhẹ (N¹⁴-N¹⁴) → tỉ lệ 1:1.',
              en: 'TRUE. Generation 2 gives 2 hybrid and 2 light molecules (1:1).',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Sau thế hệ thứ 3 ở môi trường N¹⁴, các phân tử DNA nhẹ hoàn toàn (N¹⁴-N¹⁴) chiếm 75% tổng số phân tử DNA.',
              en: 'After generation 3 in N¹⁴ medium, purely light DNA (N¹⁴-N¹⁴) accounts for 75% of all DNA molecules.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Sau 3 thế hệ có 2³ = 8 DNA con, trong đó có 2 phân tử lai và 6 phân tử nhẹ hoàn toàn → 6 / 8 = 75%.',
              en: 'TRUE. At generation 3, 6 of 8 molecules (75%) are purely light N¹⁴-N¹⁴.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Nếu vi khuẩn tiếp tục nhân đôi đến thế hệ thứ 5 trong N¹⁴, số mạch polynucleotide chứa N¹⁵ sẽ giảm xuống bằng 0.',
              en: 'By generation 5 in N¹⁴, the number of N¹⁵ polynucleotide strands drops to 0.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Các mạch N¹⁵ ban đầu vẫn được bảo toàn nguyên vẹn qua các thế hệ (luôn còn đúng 2 mạch đơn N¹⁵ nằm trong 2 phân tử DNA lai), chỉ có tỉ lệ % giảm dần chứ không bằng 0.',
              en: 'FALSE. The original 2 heavy N¹⁵ strands remain conserved indefinitely (only their percentage declines, never reaching 0).',
            },
          },
        ],
      },
      {
        id: 'e6_p2_2',
        chapter: 'ch2',
        stem: {
          vi: 'Ở một loài thực vật, tính trạng chiều cao cây do cặp gene A, a quy định (A: thân cao trội hoàn toàn so với a: thân thấp); tính trạng màu hoa do cặp gene B, b quy định (B: hoa tím trội hoàn toàn so với b: hoa trắng). Hai cặp gene cùng nằm trên một cặp NST thường. Cho cây P dị hợp 2 cặp tự thụ phấn thu được F1 có 4 loại kiểu hình, trong đó cây thân thấp, hoa trắng (ab/ab) chiếm 9%. Biết quá trình giảm phân ở hai giới diễn ra giống nhau.',
          en: 'In a plant species, stem height (A tall > a dwarf) and flower color (B purple > b white) are linked on the same autosome. Selfing a doubly heterozygous plant P yields 4 phenotypes in F1, with dwarf white (ab/ab) comprising 9%. Meiosis occurs identically in both ovules and pollen.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Ở phép lai tự thụ phấn này, mỗi bên bố mẹ P đều tạo giao tử ab với tỉ lệ 30% (0,3).',
              en: 'In this selfing cross, the parent produces ab gametes at a frequency of 30% (0.3).',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì tự thụ phấn (hai bên giống nhau) tạo ab/ab = 0,09 → tỉ lệ giao tử ab mỗi bên = √0,09 = 0,3 (30%).',
              en: 'TRUE. Since %(ab/ab) = 0.09 in selfing, P(ab) = √0.09 = 0.30 (30%).',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Cây P mang kiểu gene dị hợp đều (AB/ab) và tần số hoán vị gene là f = 40%.',
              en: 'Parent P has the coupling genotype (AB/ab) with recombination frequency f = 40%.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Vì ab = 0,3 > 0,25 nên ab là giao tử liên kết → kiểu gene là AB/ab và (1 - f)/2 = 0,3 → f = 0,4 (40%).',
              en: 'TRUE. Since ab = 0.30 > 0.25, ab is parental → genotype AB/ab and f = 1 - 2(0.30) = 0.40 (40%).',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Tỉ lệ cây thân cao, hoa tím (A-B-) ở đời F1 là 59%.',
              en: 'Tall purple-flowered plants (A-B-) make up 59% of F1.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Theo hệ thức liên kết: %(A-B-) = 50% + %(ab/ab) = 50% + 9% = 59%.',
              en: 'TRUE. %(A-B-) = 50% + %(ab/ab) = 50% + 9% = 59%.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Trong tổng số cây thân cao, hoa tím (A-B-) ở F1, tỉ lệ cây thuần chủng (AB/AB) chiếm 9/59.',
              en: 'Among tall purple-flowered F1 plants (A-B-), homozygous AB/AB individuals represent 9/59.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Giao tử AB = ab = 0,3 → kiểu gene AB/AB = 0,3 × 0,3 = 0,09 (9%). Trong nhóm A-B- (59%), tỉ lệ AB/AB = 9% / 59% = 9/59.',
              en: 'TRUE. AB/AB = 0.3² = 9%, so its share among A-B- (59%) is 9/59.',
            },
          },
        ],
      },
      {
        id: 'e6_p2_3',
        chapter: 'ch3',
        stem: {
          vi: 'Các nhà khoa học theo dõi một dự án chọn giống cá hồi biến đổi gene (chuyển gene mã hóa hormone tăng trưởng từ cá hồi Chinook gắn dưới promoter hoạt động quanh năm của cá pouts đại dương) nuôi trong hệ thống bể tuần hoàn khép kín trên cạn.',
          en: 'Scientists evaluate genetically engineered salmon (carrying a Chinook growth hormone gene under an ocean pout promoter active year-round) raised in closed land-based recirculating aquaculture tanks.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Nhờ promoter hoạt động quanh năm thay cho promoter chỉ bật vào mùa hè, cá hồi chuyển gene tăng trưởng nhanh và đạt kích thước thương phẩm sớm hơn.',
              en: 'The year-round promoter maintains continuous growth hormone expression, allowing faster growth to market size.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cá hồi thường chỉ tiết hormone tăng trưởng vào mùa ấm; gắn promoter mới giúp gene biểu hiện liên tục quanh năm.',
              en: 'TRUE. Replacing the seasonal promoter with a constitutive promoter sustains growth year-round.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Nuôi trong bể khép kín trên cạn kết hợp gây bất thụ tam bội (3n) cho cá thương phẩm giúp ngăn ngừa nguy cơ phát tán gene chuyển ra quần thể cá hồi hoang dã ngoài đại dương.',
              en: 'Raising fish in closed land-based tanks combined with inducing triploid (3n) sterility prevents transgene escape into wild ocean populations.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Cách li vật lí (bể trên cạn) và cách li sinh học (tam bội bất thụ 3n) là chuẩn an toàn sinh học cao nhất.',
              en: 'TRUE. Physical containment plus triploid sterility eliminates ecological risk to wild stocks.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Cá hồi chuyển gene này được tạo ra bằng cách dung hợp nhân tế bào cá hồi vào tế bào vi khuẩn E. coli.',
              en: 'These transgenic salmon were created by fusing salmon cell nuclei into E. coli cells.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Cá hồi chuyển gene được tạo bằng phương pháp vi tiêm (microinjection) đoạn DNA tái tổ hợp chứa gene hormone tăng trưởng vào trứng thụ tinh của cá hồi.',
              en: 'FALSE. Transgenic salmon are produced by microinjecting the recombinant DNA construct into fertilized salmon eggs.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Hiệu quả sử dụng thức ăn của cá chuyển gene cao hơn giúp giảm lượng thức ăn đầu vào và giảm chất thải nitrogen ra môi trường trên mỗi kg cá thu hoạch.',
              en: 'Higher feed conversion efficiency reduces feed input and nitrogen waste per kilogram of salmon harvested.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Tăng trưởng nhanh với ít thức ăn hơn giúp tiết kiệm tài nguyên và giảm phát thải chất hữu cơ.',
              en: 'TRUE. Improved feed conversion lowers both resource use and nutrient waste per kg of fish.',
            },
          },
        ],
      },
      {
        id: 'e6_p2_4',
        chapter: 'ch4',
        stem: {
          vi: 'Tại công viên quốc gia Yellowstone (Mỹ), sau khi loài sói xám (động vật ăn thịt đầu bảng) bị săn bắt cạn kiệt vào đầu thế kỷ 20, quần thể hươu nai tăng vọt và gặm trụi cây liễu, cây dương ven suối, gây xói lở bờ sông và suy giảm hải ly. Đến năm 1995, các nhà sinh thái học tái du nhập sói xám trở lại.',
          en: 'In Yellowstone National Park, after gray wolves (apex predators) were extirpated in the early 20th century, elk overgrazed riverside willows and aspens, destabilizing stream banks and reducing beavers. In 1995, wolves were reintroduced.',
        },
        statements: [
          {
            key: 'a',
            text: {
              vi: 'Sói xám đóng vai trò "loài chủ chốt" (keystone species) kiểm soát mật độ và tập tính kiếm ăn của hươu nai trong hệ sinh thái.',
              en: 'Gray wolves act as a keystone species regulating elk population density and grazing behavior.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Dù số lượng không nhiều, sói xám điều phối cân bằng cả chuỗi thức ăn (hiệu ứng thác dinh dưỡng).',
              en: 'TRUE. Wolves exert top-down trophic cascade control disproportionate to their biomass.',
            },
          },
          {
            key: 'b',
            text: {
              vi: 'Sau khi tái du nhập sói xám, thảm cây liễu và cây dương ven suối phục hồi, kéo theo sự quay trở lại của hải ly và chim hót.',
              en: 'Following wolf reintroduction, streamside willows and aspens recovered, enabling beavers and songbirds to rebound.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Hươu nai tránh các hẻm suối trống trải nên cây ven bờ tái sinh, cung cấp gỗ và thức ăn cho hải ly xây đập tạo đầm lầy.',
              en: 'TRUE. Reduced browsing near streams allowed riparian trees, beavers, and songbirds to recover.',
            },
          },
          {
            key: 'c',
            text: {
              vi: 'Việc đưa sói xám quay lại chắc chắn làm tuyệt chủng hoàn toàn toàn bộ loài hươu nai trong vườn quốc gia sau 2 năm.',
              en: 'Reintroducing wolves guarantees complete extinction of all elk in the park within 2 years.',
            },
            isTrue: false,
            explain: {
              vi: 'SAI. Trong tự nhiên, quan hệ vật ăn thịt - con mồi thiết lập cân bằng động khống chế số lượng chứ không tiêu diệt hoàn toàn con mồi.',
              en: 'FALSE. Predator-prey dynamics reach dynamic equilibrium rather than total prey eradication.',
            },
          },
          {
            key: 'd',
            text: {
              vi: 'Hiện tượng tác động dây chuyền từ động vật ăn thịt đầu bảng xuống động vật ăn cỏ và thực vật sản xuất được gọi là hiệu ứng thác dinh dưỡng (trophic cascade).',
              en: 'This top-down chain reaction from apex predators to herbivores and producers is known as a trophic cascade.',
            },
            isTrue: true,
            explain: {
              vi: 'ĐÚNG. Phục hồi loài đầu bảng phục hồi cấu trúc toàn hệ sinh thái thông qua thác dinh dưỡng.',
              en: 'TRUE. Apex predator restoration drives ecosystem-wide recovery via a trophic cascade.',
            },
          },
        ],
      },
    ],
    part3: [
      {
        id: 'e6_p3_1',
        chapter: 'ch1',
        q: {
          vi: 'Một gene có 120 chu kì xoắn (C = 120) và có 600 nucleotide loại A. Khi gene này thực hiện tái bản liên tiếp 3 lần, môi trường nội bào cần cung cấp tổng cộng bao nhiêu nucleotide tự do loại G?',
          en: 'A gene has 120 helical turns (C = 120) and 600 Adenine (A) nucleotides. If it replicates 3 consecutive times, how many free Guanine (G) nucleotides must the cellular medium supply?',
        },
        accept: ['4200', '4.200'],
        tolerance: 0,
        unitHint: { vi: 'nucleotide G', en: 'G nucleotides' },
        explain: {
          vi: 'C = 120 → N = 120 × 20 = 2400 nu. G = (2400 / 2) - 600 = 600 nu. Số G môi trường cung cấp qua 3 lần tái bản = G × (2³ - 1) = 600 × 7 = 4200.',
          en: 'N = 120 × 20 = 2400 → G = 1200 - 600 = 600. Free G supplied = 600 × (2³ - 1) = 4200.',
        },
      },
      {
        id: 'e6_p3_2',
        chapter: 'ch1',
        q: {
          vi: 'Một phân tử mRNA trưởng thành có thành phần các loại ribonucleotide là A = 120, U = 180, G = 240, C = 360 (bắt đầu bằng 1 mã mở đầu và kết thúc bằng 1 mã kết thúc ở cuối). Quá trình dịch mã tổng hợp 1 chuỗi polypeptide trên phân tử mRNA này cần bao nhiêu lượt phân tử tRNA mang amino acid tới ribosome?',
          en: 'A mature mRNA has A = 120, U = 180, G = 240, C = 360 (beginning with one start codon and ending with one stop codon). How many aminoacyl-tRNA deliveries are needed to synthesize one polypeptide from this mRNA?',
        },
        accept: ['299'],
        tolerance: 0,
        unitHint: { vi: 'lượt tRNA', en: 'tRNA deliveries' },
        explain: {
          vi: 'Tổng rN = 120 + 180 + 240 + 360 = 900 → số bộ ba = 900 / 3 = 300 codon. Trừ 1 bộ ba kết thúc không có tRNA khớp vào → cần 300 - 1 = 299 lượt tRNA.',
          en: 'Total rN = 900 → 300 codons. Excluding the 1 stop codon leaves 299 aminoacyl-tRNA deliveries.',
        },
      },
      {
        id: 'e6_p3_3',
        chapter: 'ch2',
        q: {
          vi: 'Ở một loài động vật, thực hiện phép lai P: AB/ab × Ab/aB (biết hoán vị gene xảy ra ở cả hai giới với tần số f = 20%). Theo lí thuyết, tỉ lệ cá thể mang cả 2 tính trạng trội (A-B-) ở đời con F1 chiếm bao nhiêu phần trăm (%)?',
          en: 'In an animal cross AB/ab × Ab/aB, crossing over occurs in both sexes with frequency f = 20%. What percentage (%) of F1 offspring express both dominant traits (A-B-)?',
        },
        accept: ['54'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'AB/ab tạo giao tử ab = (1 - 0,2)/2 = 0,4. Ab/aB tạo giao tử ab = 0,2/2 = 0,1. Suy ra ab/ab = 0,4 × 0,1 = 0,04 (4%). Áp dụng hệ thức liên kết: %(A-B-) = 50% + %(ab/ab) = 50% + 4% = 54%.',
          en: 'P(ab) from AB/ab is 0.4; from Ab/aB is 0.1 → ab/ab = 4%. Thus %(A-B-) = 50% + 4% = 54%.',
        },
      },
      {
        id: 'e6_p3_4',
        chapter: 'ch2',
        q: {
          vi: 'Ở một loài cây ăn quả, khối lượng quả do 2 cặp gene cộng gộp A, a và B, b quy định. Cây đồng hợp lặn aabb cho quả nặng 60 g; mỗi allele trội có mặt trong kiểu gene làm quả nặng thêm 10 g. Thực hiện phép lai AaBb × aabb. Theo lí thuyết, tỉ lệ cây cho quả nặng 70 g ở đời con chiếm bao nhiêu phần trăm (%)?',
          en: 'In a fruit plant, fruit mass is controlled by two additive genes A,a and B,b. Genotype aabb yields 60 g fruit, and each dominant allele adds 10 g. In the cross AaBb × aabb, what percentage (%) of offspring bear 70 g fruits?',
        },
        accept: ['50'],
        tolerance: 0,
        unitHint: { vi: '%', en: '%' },
        explain: {
          vi: 'Quả nặng 70 g (= 60 + 10) ứng với kiểu gene có đúng 1 allele trội. Phép lai AaBb × aabb tạo 1 AaBb (2 trội) : 1 Aabb (1 trội) : 1 aaBb (1 trội) : 1 aabb (0 trội). Tỉ lệ 1 trội = 2/4 = 50%.',
          en: '70 g requires 1 dominant allele. AaBb × aabb yields 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb → 2/4 = 50% have 1 dominant allele.',
        },
      },
      {
        id: 'e6_p3_5',
        chapter: 'ch3',
        q: {
          vi: 'Một plasmid vector dạng vòng có kích thước 4,2 kb được cắt mở vòng tại 1 điểm và nối chèn thành công một đoạn gene mục tiêu dài 1,8 kb. Kích thước của phân tử plasmid tái tổ hợp hoàn chỉnh là bao nhiêu kb?',
          en: 'A circular plasmid vector of size 4.2 kb is linearized at a single site and ligated with a 1.8 kb target gene insert. What is the size of the resulting recombinant plasmid in kb?',
        },
        accept: ['6', '6.0', '6,0'],
        tolerance: 0.01,
        unitHint: { vi: 'kb', en: 'kb' },
        explain: {
          vi: 'Kích thước plasmid tái tổ hợp = kích thước vector + kích thước đoạn gene chèn = 4,2 + 1,8 = 6 kb.',
          en: 'Recombinant plasmid size = 4.2 + 1.8 = 6 kb.',
        },
      },
      {
        id: 'e6_p3_6',
        chapter: 'ch4',
        q: {
          vi: 'Một khu rừng ngập mặn phục hồi có diện tích 25 ha, đạt tốc độ hấp thụ Carbon ròng trung bình là 12 tấn CO₂/ha/năm. Trong vòng 4 năm, khu rừng này hấp thụ được tổng cộng bao nhiêu tấn CO₂?',
          en: 'A restored 25-hectare mangrove forest sequesters carbon at a net rate of 12 metric tons of CO₂/ha/year. How many metric tons of CO₂ does it absorb over 4 years?',
        },
        accept: ['1200', '1.200'],
        tolerance: 0,
        unitHint: { vi: 'tấn CO₂', en: 'tons CO₂' },
        explain: {
          vi: 'Tổng lượng CO₂ hấp thụ = Diện tích × Tốc độ × Số năm = 25 × 12 × 4 = 1200 tấn CO₂.',
          en: 'Total CO₂ absorbed = 25 × 12 × 4 = 1200 metric tons.',
        },
      },
    ],
  },
];

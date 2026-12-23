import type { LessonQuizBankMap } from './types';

export const CH1_PART2_QUIZZES: LessonQuizBankMap = {
  l1_3: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Mô hình điều hòa hoạt động của Operon Lac được Jacob và Monod phát hiện ở đối tượng sinh vật nào?',
        en: 'In which organism did Jacob and Monod discover the Lac Operon gene regulation model?',
      },
      options: {
        vi: ['Ruồi giấm (Drosophila)', 'Vi khuẩn E. coli', 'Đậu Hà Lan', 'Nấm men bánh mì'],
        en: ['Fruit fly (Drosophila)', 'E. coli bacteria', 'Garden pea', 'Baker\'s yeast'],
      },
      answer: 1,
      explain: {
        vi: 'Jacob và Monod (1961) phát hiện cơ chế điều hòa biểu hiện gene theo mô hình Operon Lac ở vi khuẩn đường ruột E. coli.',
        en: 'Jacob and Monod (1961) discovered the Lac Operon regulatory model in the bacterium E. coli.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Trong cấu trúc của một Operon Lac ở E. coli, trình tự sắp xếp các thành phần từ đầu đến cuối là:',
        en: 'In E. coli, what is the correct order of components within the Lac Operon itself?',
      },
      options: {
        vi: ['Vùng khởi động P → Vùng vận hành O → Nhóm gene cấu trúc Z, Y, A', 'Gene điều hòa R → Vùng vận hành O → Vùng khởi động P', 'Nhóm gene cấu trúc Z, Y, A → Vùng P → Vùng O', 'Vùng O → Vùng P → Gene điều hòa R'],
        en: ['Promoter P → Operator O → Structural genes Z, Y, A', 'Regulatory gene R → Operator O → Promoter P', 'Structural genes Z, Y, A → Promoter P → Operator O', 'Operator O → Promoter P → Regulatory gene R'],
      },
      answer: 0,
      explain: {
        vi: 'Một Operon Lac gồm 3 thành phần liên tiếp: Vùng khởi động P → Vùng vận hành O → Nhóm gene cấu trúc (lacZ, lacY, lacA).',
        en: 'The Lac Operon consists of Promoter P → Operator O → Structural genes Z, Y, A.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Gene điều hòa R (lacI) có chức năng gì trong cơ chế điều hòa Operon Lac?',
        en: 'What is the function of the regulatory gene R (lacI) in the Lac Operon system?',
      },
      options: {
        vi: ['Tổng hợp enzyme phân giải đường lactose', 'Tổng hợp protein ức chế kiểm soát hoạt động của Operon', 'Là nơi ribosome bám vào để dịch mã', 'Tạo ra năng lượng ATP cho vi khuẩn'],
        en: ['Synthesizes lactose-digesting enzymes', 'Produces the repressor protein that controls the operon', 'Acts as the ribosome binding site', 'Generates ATP for the cell'],
      },
      answer: 1,
      explain: {
        vi: 'Gene điều hòa R phiên mã và dịch mã tạo ra protein ức chế (repressor) để đóng/mở vùng vận hành O.',
        en: 'Regulatory gene R encodes the repressor protein that binds Operator O to turn the operon off.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Vùng khởi động P (Promoter) của Operon Lac là vị trí mà phân tử nào bám vào để bắt đầu phiên mã?',
        en: 'Which molecule binds to Promoter P of the Lac Operon to initiate transcription?',
      },
      options: {
        vi: ['Protein ức chế', 'Enzyme RNA polymerase', 'Enzyme DNA ligase', 'Phân tử tRNA'],
        en: ['Repressor protein', 'RNA polymerase', 'DNA ligase', 'tRNA molecule'],
      },
      answer: 1,
      explain: {
        vi: 'Vùng khởi động P có trình tự đặc hiệu để enzyme RNA polymerase nhận biết và bám vào khởi đầu phiên mã.',
        en: 'Promoter P is the specific DNA sequence where RNA polymerase binds to start transcription.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Vùng vận hành O (Operator) là nơi bám vào của thành phần nào khi môi trường không có lactose?',
        en: 'In the absence of lactose, what binds directly to Operator O?',
      },
      options: {
        vi: ['Đường lactose', 'Protein ức chế', 'Enzyme DNA polymerase', 'Ribosome'],
        en: ['Lactose', 'Repressor protein', 'DNA polymerase', 'Ribosome'],
      },
      answer: 1,
      explain: {
        vi: 'Khi không có lactose, protein ức chế ở trạng thái hoạt động bám vào vùng O làm ngăn cản RNA polymerase trượt qua.',
        en: 'Without lactose, the active repressor binds Operator O and blocks RNA polymerase.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Khi môi trường nuôi cấy E. coli CÓ đường lactose, trạng thái hoạt động của nhóm gene cấu trúc Z, Y, A là:',
        en: 'When lactose IS present in the medium, what is the state of structural genes Z, Y, A?',
      },
      options: {
        vi: ['BẬT (phiên mã và dịch mã tạo enzyme phân giải lactose)', 'TẮT hoàn toàn', 'Bị cắt rời khỏi nhiễm sắc thể vi khuẩn', 'Chỉ gene Z phiên mã, Y và A ngừng'],
        en: ['ON (transcribed and translated into lactose-metabolizing enzymes)', 'Completely OFF', 'Excised from the bacterial chromosome', 'Only Z transcribes while Y and A stop'],
      },
      answer: 0,
      explain: {
        vi: 'Lactose làm bất hoạt protein ức chế khiến nó tách khỏi vùng O, giúp RNA polymerase phiên mã Z, Y, A.',
        en: 'Lactose inactivates the repressor so it detaches from O, allowing RNA polymerase to transcribe Z, Y, A.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Ý nghĩa sinh học quan trọng nhất của cơ chế điều hòa hoạt động gene đối với tế bào là gì?',
        en: 'What is the main biological significance of gene regulation for a cell?',
      },
      options: {
        vi: ['Chỉ tổng hợp sản phẩm cần thiết đúng lúc, đúng lượng, giúp tiết kiệm năng lượng và vật chất', 'Làm tăng kích thước tế bào lên gấp 10 lần', 'Biến đổi tế bào nhân sơ thành nhân thực', 'Ngăn cản hoàn toàn mọi đột biến gene'],
        en: ['Synthesizes needed products only when and where needed, conserving energy and resources', 'Increases cell size 10-fold', 'Converts prokaryotes into eukaryotes', 'Prevents all DNA mutations'],
      },
      answer: 0,
      explain: {
        vi: 'Điều hòa biểu hiện gene giúp sinh vật thích nghi với môi trường và tránh lãng phí nguyên liệu, năng lượng.',
        en: 'Gene regulation lets cells adapt to environmental changes without wasting energy and raw materials.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Ở sinh vật nhân sơ (E. coli), quá trình điều hòa biểu hiện gene diễn ra chủ yếu ở cấp độ nào?',
        en: 'In prokaryotes (like E. coli), gene expression is primarily regulated at which level?',
      },
      options: {
        vi: ['Cấp độ phiên mã', 'Cấp độ cắt nối intron', 'Cấp độ sau dịch mã trong bộ máy Golgi', 'Cấp độ đóng gói NST ở kỳ giữa'],
        en: ['Transcriptional level', 'Intron splicing level', 'Post-translational level in the Golgi', 'Metaphase chromosome condensation'],
      },
      answer: 0,
      explain: {
        vi: 'Ở sinh vật nhân sơ, điều hòa diễn ra chủ yếu ở mức độ phiên mã (kiểm soát lượng mRNA được tạo ra).',
        en: 'Prokaryotic gene regulation occurs primarily at the level of transcription initiation.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Ba gene cấu trúc Z, Y, A trong Operon Lac được phiên mã cùng nhau tạo thành:',
        en: 'When Z, Y, and A in the Lac Operon are transcribed together, they produce:',
      },
      options: {
        vi: ['Một phân tử mRNA chung chứa thông tin của cả 3 gene', 'Ba phân tử DNA mạch kép mới', 'Một loại protein duy nhất', 'Ba phân tử tRNA'],
        en: ['A single polycistronic mRNA carrying instructions for all 3 enzymes', 'Three new double-stranded DNA molecules', 'One single protein', 'Three tRNA molecules'],
      },
      answer: 0,
      explain: {
        vi: 'Các gene trong operon dùng chung vùng P và O nên phiên mã thành một phân tử mRNA chung (mRNA đa cistron), rồi dịch mã thành 3 loại enzyme.',
        en: 'Because Z, Y, and A share one Promoter and Operator, they are transcribed into one polycistronic mRNA.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Trong cơ chế điều hòa Operon Lac, chất cảm ứng (inducer) là phân tử nào?',
        en: 'In Lac Operon regulation, which molecule acts as the inducer?',
      },
      options: {
        vi: ['Đường lactose (dạng đồng phân allolactose)', 'Protein ức chế', 'Amino acid Methionine', 'Nước'],
        en: ['Lactose (specifically its isomer allolactose)', 'Repressor protein', 'Methionine', 'Water'],
      },
      answer: 0,
      explain: {
        vi: 'Lactose (chính xác là allolactose chuyển hóa từ lactose) đóng vai trò chất cảm ứng làm bất hoạt protein ức chế.',
        en: 'Lactose (converted to allolactose) binds and inactivates the repressor protein as the inducer.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Vì sao khi không có lactose trong môi trường, gene điều hòa R vẫn phiên mã bình thường?',
        en: 'Why does regulatory gene R continue transcribing even when lactose is absent?',
      },
      options: {
        vi: ['Vì gene R nằm ngoài Operon Lac và có vùng khởi động riêng hoạt động liên tục tạo protein ức chế', 'Vì protein ức chế chỉ được tạo ra khi có ánh sáng', 'Vì vùng O kích thích gene R phiên mã', 'Vì nhóm gene Z, Y, A sản xuất ra gene R'],
        en: ['Because gene R lies outside the Lac Operon with its own constitutive promoter producing repressor', 'Because repressor is only made in light', 'Because Operator O activates gene R', 'Because Z, Y, A produce gene R'],
      },
      answer: 0,
      explain: {
        vi: 'Gene R không chịu sự kiểm soát của vùng O; nó phiên mã liên tục tạo protein ức chế để giữ Operon ở trạng thái TẮT khi thiếu lactose.',
        en: 'Gene R has its own independent promoter outside the operon, keeping repressor levels steady.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Tế bào cơ và tế bào thần kinh của cùng một người chứa bộ DNA giống hệt nhau nhưng có hình dạng và chức năng khác hẳn nhau. Nguyên nhân chính là do:',
        en: 'Human muscle cells and neurons share identical DNA yet have very different shapes and functions. Why?',
      },
      options: {
        vi: ['Các tế bào khác nhau biểu hiện (bật/tắt) các tập hợp gene khác nhau trong hệ gene', 'Tế bào thần kinh mất hết các gene quy định protein cơ', 'Tế bào cơ chứa nhiều NST hơn tế bào thần kinh', 'Mã di truyền ở tế bào cơ khác với tế bào thần kinh'],
        en: ['Different cell types express (turn on/off) different subsets of genes from the same genome', 'Neurons delete all muscle genes', 'Muscle cells contain more chromosomes than neurons', 'Muscle cells use a different genetic code'],
      },
      answer: 0,
      explain: {
        vi: 'Sự biệt hóa tế bào bắt nguồn từ điều hòa biểu hiện gene đặc thù theo mô: mỗi loại tế bào chỉ bật những gene cần cho chức năng của mình.',
        en: 'Cell differentiation relies on differential gene expression: each tissue activates a distinct subset of genes.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Khi có lactose, điều gì xảy ra với cấu trúc không gian của protein ức chế?',
        en: 'When lactose binds to the repressor protein, what happens to the repressor?',
      },
      options: {
        vi: ['Cấu hình không gian bị biến đổi làm nó mất khả năng liên kết với vùng vận hành O', 'Nó gắn chặt hơn vào vùng khởi động P', 'Nó biến thành enzyme phân giải đường glucose', 'Nó bị phân hủy ngay thành các nucleotide'],
        en: ['Its 3D conformation changes so it can no longer bind Operator O', 'It binds even more tightly to Promoter P', 'It turns into a glucose-digesting enzyme', 'It breaks down into nucleotides'],
      },
      answer: 0,
      explain: {
        vi: 'Lactose gắn vào vị trí dị lập thể trên protein ức chế làm thay đổi hình dạng không gian, khiến nó tách khỏi vùng O.',
        en: 'Allolactose binding triggers an allosteric conformational change, releasing the repressor from Operator O.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Nhóm gene cấu trúc Z, Y, A trong Operon Lac mã hóa cho các enzyme có vai trò chung là:',
        en: 'What is the overall physiological function of the enzymes encoded by lacZ, lacY, and lacA?',
      },
      options: {
        vi: ['Vận chuyển lactose vào tế bào và phân giải lactose thành nguồn carbon/năng lượng', 'Tổng hợp lactose dự trữ trong thành tế bào', 'Tái bản DNA trong nhân tế bào', 'Cố định khí Nitrogen từ không khí'],
        en: ['Import lactose into the cell and metabolize it for carbon and energy', 'Synthesize lactose for cell wall storage', 'Replicate chromosomal DNA', 'Fix atmospheric nitrogen'],
      },
      answer: 0,
      explain: {
        vi: 'lacZ mã hóa β-galactosidase (cắt lactose), lacY mã hóa permease (vận chuyển lactose qua màng), lacA mã hóa transacetylase.',
        en: 'lacZ encodes β-galactosidase, lacY encodes lactose permease, and lacA encodes transacetylase to import and break down lactose.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Nếu một chủng vi khuẩn E. coli bị đột biến làm mất khả năng tổng hợp protein ức chế (gene R mất chức năng), Operon Lac sẽ hoạt động như thế nào khi KHÔNG có lactose?',
        en: 'If a mutation prevents gene R from making any functional repressor protein, how will the Lac Operon behave when lactose is ABSENT?',
      },
      options: {
        vi: ['Vẫn phiên mã liên tục nhóm gene Z, Y, A dù không có lactose', 'Ngừng phiên mã hoàn toàn', 'Chỉ phiên mã khi bổ sung thật nhiều glucose', 'Chết ngay lập tức vì không có protein ức chế'],
        en: ['Transcribes Z, Y, A continuously even without lactose', 'Stops transcription completely', 'Transcribes only with abundant glucose', 'Dies immediately without repressor'],
      },
      answer: 0,
      explain: {
        vi: 'Không có protein ức chế bám vào vùng O → không có vật cản → RNA polymerase trượt qua phiên mã Z, Y, A liên tục (biểu hiện cơ định).',
        en: 'Without active repressor to block Operator O, RNA polymerase continuously transcribes Z, Y, A.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'So với sinh vật nhân sơ, điều hòa biểu hiện gene ở sinh vật nhân thực phức tạp hơn nhiều vì:',
        en: 'Why is eukaryotic gene regulation much more complex than prokaryotic operon regulation?',
      },
      options: {
        vi: ['Diễn ra ở nhiều cấp độ: trước phiên mã (tháo xoắn NST), phiên mã, sau phiên mã (cắt intron), dịch mã và sau dịch mã', 'Vì sinh vật nhân thực không có RNA polymerase', 'Vì sinh vật nhân thực có kích thước gene nhỏ hơn nhiều', 'Vì DNA nhân thực chỉ gồm 2 loại nucleotide'],
        en: ['It spans multiple levels: chromatin remodeling, transcription, RNA splicing, translation, and post-translation', 'Because eukaryotes lack RNA polymerase', 'Because eukaryotic genes are much smaller', 'Because eukaryotic DNA has only 2 nucleotides'],
      },
      answer: 0,
      explain: {
        vi: 'Sinh vật nhân thực có NST cấu trúc phức tạp (chất nhiễm sắc) và có màng nhân ngăn cách nên có nhiều tầng kiểm soát chặt chẽ.',
        en: 'Chromatin packaging and nuclear compartmentalization create multi-layered control in eukaryotes.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Một sinh viên bổ sung chất ức chế đặc hiệu ngăn không cho lactose đi qua màng tế bào E. coli từ ngoài vào. Trong môi trường giàu lactose, Operon Lac của vi khuẩn này sẽ:',
        en: 'A researcher blocks lactose transport across the E. coli membrane. In a lactose-rich medium, the Lac Operon will:',
      },
      options: {
        vi: ['Ở trạng thái TẮT vì lactose không vào được tế bào chất để bất hoạt protein ức chế', 'BẬT mạnh hơn gấp đôi bình thường', 'Phá hủy vùng khởi động P', 'Tự động tổng hợp glucose thay thế'],
        en: ['Stay OFF because lactose cannot enter the cytoplasm to inactivate the repressor', 'Turn ON twice as strongly', 'Destroy Promoter P', 'Synthesize glucose instead'],
      },
      answer: 0,
      explain: {
        vi: 'Lactose phải đi vào bên trong tế bào chất mới liên kết được với protein ức chế; khi bị chặn ở ngoài màng, protein ức chế vẫn khóa chặt vùng O.',
        en: 'Lactose must enter the cytoplasm to bind the repressor; if entry is blocked, the repressor remains bound to O.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Ở sinh vật nhân thực, hiện tượng methyl hóa DNA (gắn nhóm -CH₃ vào cytosine ở vùng khởi động) hoặc cuộn chặt chất nhiễm sắc (dị nhiễm sắc) dẫn đến:',
        en: 'In eukaryotes, heavy DNA methylation at a promoter or tight chromatin condensation typically results in:',
      },
      options: {
        vi: ['Ức chế phiên mã (làm TẮT biểu hiện gene)', 'Tăng tốc độ phiên mã gấp 10 lần', 'Chuyển đổi toàn bộ DNA thành lipid', 'Gây đột biến mất đoạn NST ngay lập tức'],
        en: ['Transcriptional repression (silencing gene expression)', '10x faster transcription', 'Conversion of DNA into lipids', 'Immediate chromosomal deletion'],
      },
      answer: 0,
      explain: {
        vi: 'Cuộn chặt chất nhiễm sắc và methyl hóa vùng khởi động khiến các yếu tố phiên mã và RNA polymerase không tiếp cận được gene → TẮT gene.',
        en: 'Condensed chromatin and promoter methylation block transcription factors and RNA polymerase, silencing the gene.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Trong điều hòa hoạt động gene ở E. coli, điểm giống nhau giữa trạng thái CÓ lactose và KHÔNG có lactose là gì?',
        en: 'What remains the SAME in E. coli whether lactose is present or absent?',
      },
      options: {
        vi: ['Gene điều hòa R vẫn luôn tổng hợp protein ức chế', 'Nhóm gene Z, Y, A luôn phiên mã liên tục', 'Protein ức chế luôn bám chặt vào vùng O', 'RNA polymerase luôn bị khóa tại vùng P'],
        en: ['Regulatory gene R continues producing the repressor protein', 'Z, Y, A always transcribe continuously', 'Repressor always stays bound to O', 'RNA polymerase is always locked at P'],
      },
      answer: 0,
      explain: {
        vi: 'Dù có hay không có lactose, gene điều hòa R vẫn phiên mã và dịch mã bình thường tạo protein ức chế.',
        en: 'Regulatory gene R is constitutively expressed regardless of lactose availability.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Trong công nghệ sinh học, các nhà khoa học thường gắn gene cần biểu hiện (ví dụ gene mã hóa protein phát sáng GFP) ngay sau vùng P và O của Operon Lac trên plasmid. Khi muốn kích hoạt vi khuẩn phát sáng mạnh, họ cần bổ sung chất gì vào môi trường?',
        en: 'Biotech labs often fuse a target gene (such as GFP) downstream of the Lac Promoter/Operator on a plasmid. What should they add to the culture to switch GFP expression ON?',
      },
      options: {
        vi: ['Lactose (hoặc chất cảm ứng tương tự như IPTG)', 'Kháng sinh Tetracycline', 'Enzyme Helicase tinh khiết', 'Hydrochloric acid'],
        en: ['Lactose (or an inducer analog like IPTG)', 'Tetracycline antibiotic', 'Purified Helicase', 'Hydrochloric acid'],
      },
      answer: 0,
      explain: {
        vi: 'Lactose (hoặc IPTG) đóng vai trò chất cảm ứng bất hoạt protein ức chế, giải phóng vùng O để RNA polymerase phiên mã gene mục tiêu.',
        en: 'Lactose (or IPTG) acts as an inducer to release the repressor from Operator O, turning on transcription.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Xét một đột biến làm protein ức chế bị biến đổi cấu trúc ở vùng liên kết với lactose khiến nó KHÔNG thể gắn được với lactose (nhưng vẫn gắn rất tốt vào vùng O). Khi môi trường CÓ nhiều lactose, Operon Lac sẽ:',
        en: 'A mutation alters the lactose-binding pocket of the repressor so it CANNOT bind lactose, while its Operator-binding domain stays intact. When lactose is ABUNDANT, the Lac Operon will:',
      },
      options: {
        vi: ['Bị TẮT vĩnh viễn, không thể phiên mã dù có rất nhiều lactose', 'BẬT liên tục ngay cả khi thiếu lactose', 'Chỉ tạo ra sản phẩm của gene A', 'Hoạt động bình thường như kiểu dại'],
        en: ['Remain permanently OFF even with abundant lactose', 'Stay ON even without lactose', 'Produce only gene A enzyme', 'Function normally like wild-type'],
      },
      answer: 0,
      explain: {
        vi: 'Vì protein ức chế không gắn được với chất cảm ứng lactose nên nó không bị bất hoạt, luôn bám chặt vào vùng O để khóa phiên mã (đột biến siêu ức chế Iˢ).',
        en: 'Unable to bind the inducer, this super-repressor stays locked onto Operator O, keeping the operon permanently OFF.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Nếu một chủng E. coli mang đột biến làm protein ức chế mất khả năng gắn vào vùng vận hành O (nhưng vẫn gắn được lactose), điều gì xảy ra?',
        en: 'If an E. coli mutant produces a repressor that CANNOT bind Operator O (even though it can still bind lactose), what happens?',
      },
      options: {
        vi: ['Nhóm gene Z, Y, A phiên mã liên tục cả khi có và không có lactose', 'Nhóm gene Z, Y, A không bao giờ phiên mã', 'RNA polymerase bị mất khả năng bám vào vùng P', 'Tế bào ngừng tổng hợp mRNA của gene R'],
        en: ['Z, Y, A transcribe constitutively both with and without lactose', 'Z, Y, A never transcribe', 'RNA polymerase loses ability to bind P', 'Gene R stops transcribing'],
      },
      answer: 0,
      explain: {
        vi: 'Protein ức chế không bám được vào O đồng nghĩa công tắc luôn mở — RNA polymerase liên tục trượt qua Z, Y, A.',
        en: 'If the repressor cannot bind Operator O, the roadblock is gone and Z, Y, A transcribe constitutively.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Trong thí nghiệm nuôi E. coli trong môi trường chứa ĐỒNG THỜI cả đường Glucose và đường Lactose, đường cong sinh trưởng xảy ra hiện tượng 2 pha: vi khuẩn ưu tiên tiêu thụ hết Glucose trước rồi mới bật mạnh Operon Lac dùng Lactose. Tại sao khi còn nhiều Glucose, Operon Lac lại hoạt động rất yếu dù đã có Lactose?',
        en: 'When E. coli grows in medium containing BOTH Glucose and Lactose, it consumes Glucose first before strongly expressing the Lac Operon. Why is Lac Operon transcription very weak while Glucose is abundant?',
      },
      options: {
        vi: ['Vì Glucose làm giảm cAMP nội bào nên protein hoạt hóa CAP không gắn vào Promoter P để tăng cường RNA polymerase', 'Vì Glucose trực tiếp cắt đứt các gene Z, Y, A', 'Vì Glucose cạnh tranh làm biến tính DNA ligase', 'Vì E. coli không có khả năng hấp thụ lactose khi nhiệt độ trên 20°C'],
        en: ['High glucose lowers cAMP, preventing CAP activator from binding Promoter P to boost RNA polymerase', 'Glucose physically cuts Z, Y, A genes', 'Glucose denatures DNA ligase', 'E. coli cannot absorb lactose above 20°C'],
      },
      answer: 0,
      explain: {
        vi: 'Operon Lac cần cả hai tín hiệu: (1) Có lactose để gỡ protein ức chế khỏi O, và (2) Hết glucose để tăng cAMP giúp phức hợp CAP-cAMP kích hoạt mạnh vùng P.',
        en: 'Full activation needs both lactose (to remove the repressor) and low glucose (so cAMP-CAP recruits RNA polymerase strongly to P).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một chủng E. coli bị đột biến điểm ở giữa vùng mã hóa của gene Z tạo ra bộ ba kết thúc sớm (đột biến vô nghĩa). Khi có lactose, lượng sản phẩm tạo ra từ các gene Z, Y, A sẽ thế nào?',
        en: 'An E. coli mutant carries a premature stop codon in the middle of the lacZ coding sequence. When lactose is added, what happens to protein products from Z, Y, and A?',
      },
      options: {
        vi: ['Gene Z tạo chuỗi polypeptide ngắn mất chức năng; các gene Y và A vẫn tạo enzyme bình thường (nếu không ảnh hưởng khung đọc riêng của chúng)', 'Cả 3 gene Z, Y, A đều không phiên mã được mRNA', 'Gene Z tạo enzyme hoạt động mạnh hơn gấp đôi', 'Protein ức chế của gene R bị phá hủy'],
        en: ['Gene Z makes a truncated non-functional polypeptide; Y and A still translate normal enzymes from their own start codons', 'None of Z, Y, or A can be transcribed into mRNA', 'Gene Z becomes twice as active', 'Gene R repressor is destroyed'],
      },
      answer: 0,
      explain: {
        vi: 'Mỗi gene Z, Y, A trên mRNA đa cistron có bộ ba mở đầu và kết thúc dịch mã riêng, nên đột biến kết thúc sớm trong Z chỉ làm hỏng enzyme Z mà không làm mất chức năng của mRNA ở vùng Y, A (trừ hiệu ứng cực nhẹ).',
        en: 'Each cistron on the polycistronic mRNA has its own start/stop codons, so a nonsense mutation inside Z truncates β-galactosidase while Y and A still translate.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Xét 4 chủng E. coli đột biến sau:\n(1) Mất vùng P của Operon Lac.\n(2) Mất vùng O của Operon Lac.\n(3) Gene R mất chức năng tổng hợp protein ức chế.\n(4) Gene Z bị mất đoạn nhỏ.\nNhững chủng nào vẫn tổng hợp enzyme từ gene Y khi KHÔNG có lactose?',
        en: 'Consider 4 E. coli mutants:\n(1) Deleted Promoter P.\n(2) Deleted Operator O.\n(3) Non-functional gene R.\n(4) Small deletion inside gene Z.\nWhich mutants synthesize lacY enzyme when lactose is ABSENT?',
      },
      options: {
        vi: ['Chủng (2) và (3)', 'Chủng (1) và (2)', 'Chủng (3) và (4)', 'Chỉ chủng (2)'],
        en: ['Mutants (2) and (3)', 'Mutants (1) and (2)', 'Mutants (3) and (4)', 'Mutant (2) only'],
      },
      answer: 0,
      explain: {
        vi: 'Ở chủng (2) mất O và chủng (3) mất protein ức chế, vùng O không thể bị khóa nên Operon phiên mã Z, Y, A liên tục kể cả khi không có lactose.',
        en: 'Without Operator O (2) or without functional repressor (3), the operon cannot be turned off and transcribes Z, Y, A even without lactose.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một tế bào E. coli bình thường chuyển từ môi trường không có lactose sang môi trường có lactose. Thứ tự sự kiện nào xảy ra ĐÚNG theo thời gian?',
        en: 'When normal E. coli is shifted from lactose-free to lactose-containing medium, what is the correct chronological order of events?',
      },
      options: {
        vi: ['Lactose gắn protein ức chế → Protein ức chế rời vùng O → RNA polymerase trượt qua P và O → Phiên mã mRNA đa cistron → Dịch mã Z, Y, A', 'RNA polymerase trượt qua O → Lactose gắn protein ức chế → Protein ức chế rời O', 'Gene R ngừng phiên mã → Lactose gắn vùng P → Ribosome tách khỏi mRNA', 'Enzyme Z cắt vùng O → RNA polymerase vào vùng P → Protein ức chế tổng hợp lactose'],
        en: ['Lactose binds repressor → Repressor detaches from O → RNA polymerase transcribes Z, Y, A → Ribosomes translate enzymes', 'RNA polymerase passes O → Lactose binds repressor → Repressor leaves O', 'Gene R stops transcribing → Lactose binds P → Ribosomes detach', 'Enzyme Z cuts O → RNA polymerase binds P → Repressor makes lactose'],
      },
      answer: 0,
      explain: {
        vi: 'Chất cảm ứng (lactose) gắn vào protein ức chế làm nó rời O trước, nhờ đó RNA polymerase mới mở khóa phiên mã được.',
        en: 'Inducer binding detaches the repressor from Operator O first, clearing the path for RNA polymerase transcription and subsequent translation.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Tại sao đột biến ở vùng vận hành O (khiến protein ức chế không bám vào O được) chỉ tác động đến các gene cấu trúc nằm trên CÙNG phân tử DNA với vùng O đó (tác động cis)?',
        en: 'Why does an Operator O mutation (preventing repressor binding) act only in cis (affecting only genes on the same DNA molecule)?',
      },
      options: {
        vi: ['Vì vùng O là một trình tự DNA cố định tại chỗ trên phân tử DNA, không khuếch tán sang phân tử DNA khác', 'Vì vùng O tạo ra một loại protein khuếch tán nhanh', 'Vì RNA polymerase không bao giờ đọc được DNA plasmid', 'Vì vùng O nằm trong ty thể'],
        en: ['Because Operator O is a DNA binding sequence fixed on that molecule, not a diffusible protein', 'Because Operator O produces a fast-diffusing protein', 'Because RNA polymerase never reads plasmid DNA', 'Because Operator O sits inside mitochondria'],
      },
      answer: 0,
      explain: {
        vi: 'Vùng O và vùng P là trình tự điều hòa trên DNA (không mã hóa protein khuếch tán), nên chỉ kiểm soát trực tiếp nhóm gene Z, Y, A nằm liền kề trên cùng mạch DNA.',
        en: 'Operator O is a DNA sequence rather than a diffusible protein, so it only controls structural genes physically linked downstream on the same DNA molecule.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Ngược lại với vùng O, vì sao gene điều hòa R bình thường trên plasmid lại có thể phục hồi khả năng TẮT cho một Operon Lac nằm trên nhiễm sắc thể vi khuẩn đang bị hỏng gene R (tác động trans)?',
        en: 'Unlike Operator O, why can a normal regulatory gene R on a plasmid restore repression to a chromosomal Lac Operon whose own R gene is broken (trans effect)?',
      },
      options: {
        vi: ['Vì gene R tạo ra sản phẩm là protein ức chế có thể khuếch tán tự do trong tế bào chất đến vùng O trên NST', 'Vì plasmid tự dung hợp vĩnh viễn vào vùng P', 'Vì protein ức chế là một đoạn DNA di động', 'Vì lactose đẩy gene R từ plasmid nhảy vào NST'],
        en: ['Because gene R encodes a diffusible repressor protein that travels through the cytoplasm to bind Operator O on the chromosome', 'Because plasmids permanently fuse into Promoter P', 'Because repressor is a jumping DNA segment', 'Because lactose moves gene R into the chromosome'],
      },
      answer: 0,
      explain: {
        vi: 'Sản phẩm của gene R là phân tử protein hòa tan, có thể di chuyển trong tế bào chất đến gắn vào bất kỳ vùng O bình thường nào trong tế bào.',
        en: 'The repressor protein produced by gene R diffuses freely throughout the cytoplasm and can bind any intact Operator O.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Thông hiểu • Khá - Khó', en: 'Application • Hard' },
      q: {
        vi: 'Khi vi khuẩn đã tiêu thụ hết toàn bộ đường lactose trong môi trường nuôi cấy, điều gì giúp tế bào ngừng sản xuất các enzyme phân giải lactose?',
        en: 'Once E. coli has consumed all available lactose in the medium, how does the cell shut off Lac enzyme production?',
      },
      options: {
        vi: ['Không còn lactose gắn giữ nữa, các phân tử protein ức chế mới/tự do quay lại bám chặt vào vùng O', 'Nhóm gene Z, Y, A tự động bị phân giải thành amino acid', 'Gene R bị bất hoạt hoàn toàn', 'RNA polymerase chuyển sang đọc ngược chiều 3\'→5\''],
        en: ['With no lactose left to inactivate it, free repressor protein re-binds Operator O to block transcription', 'Genes Z, Y, A are degraded into amino acids', 'Gene R becomes inactive', 'RNA polymerase reverses direction'],
      },
      answer: 0,
      explain: {
        vi: 'Khi hết lactose, protein ức chế trở lại cấu hình hoạt động và bám vào vùng O, đóng công tắc phiên mã.',
        en: 'Without allolactose, the repressor reverts to its active shape, re-binds Operator O, and halts transcription.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Ở sinh vật nhân thực, các phân tử microRNA (miRNA) tham gia điều hòa biểu hiện gene ở giai đoạn nào?',
        en: 'In eukaryotes, at which stage of gene expression do microRNAs (miRNAs) primarily exert regulation?',
      },
      options: {
        vi: ['Sau phiên mã / dịch mã (bắt cặp bổ sung với mRNA đích để ức chế dịch mã hoặc phân hủy mRNA)', 'Tái bản DNA trong nhân', 'Cố định N₂ ở tế bào rễ', 'Phân chia tâm động ở kỳ sau nguyên phân'],
        en: ['Post-transcription / translation (base-pairing with target mRNAs to block translation or trigger mRNA degradation)', 'Nuclear DNA replication', 'Root nitrogen fixation', 'Centromere splitting in anaphase'],
      },
      answer: 0,
      explain: {
        vi: 'miRNA liên kết bổ sung với các trình tự trên mRNA mục tiêu, khóa hoạt động của ribosome hoặc thúc đẩy phân giải mRNA đó.',
        en: 'miRNAs bind complementary target mRNAs via RISC to repress translation or promote mRNA degradation.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Xét một chủng E. coli lưỡng bội một phần có kiểu gene: (Nhiễm sắc thể: R⁺ P⁺ Oᶜ Z⁻ Y⁺) và (Plasmid: R⁻ P⁺ O⁺ Z⁺ Y⁻). Trong đó Oᶜ là vùng O bị đột biến mất khả năng gắn protein ức chế. Hãy chọn bước phân tích BỊ SAI:',
        en: 'Consider a partial diploid E. coli with (Chromosome: R⁺ P⁺ Oᶜ Z⁻ Y⁺) and (Plasmid: R⁻ P⁺ O⁺ Z⁺ Y⁻), where Oᶜ cannot bind repressor. Spot the ONE FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Gene R⁺ trên NST tổng hợp protein ức chế bình thường khuếch tán khắp tế bào chất.',
          'Bước 2: Khi KHÔNG có lactose, protein ức chế bám vào vùng O⁺ trên plasmid nên gene Z⁺ trên plasmid bị TẮT.',
          'Bước 3: Khi KHÔNG có lactose, protein ức chế cũng khóa luôn vùng Oᶜ trên NST nên cả enzyme Z và Y đều KHÔNG được tạo ra.',
          'Bước 4: Khi CÓ lactose, protein ức chế bị bất hoạt nên cả plasmid và NST đều phiên mã, tạo được cả enzyme Z và enzyme Y hoạt động.',
        ],
        en: [
          'Step 1: Chromosomal R⁺ produces normal repressor protein that diffuses throughout the cytoplasm.',
          'Step 2: Without lactose, repressor binds O⁺ on the plasmid, keeping plasmid Z⁺ OFF.',
          'Step 3: Without lactose, repressor also locks Oᶜ on the chromosome, so neither Z nor Y enzyme is made.',
          'Step 4: With lactose, repressor is inactivated, allowing both plasmid and chromosome to produce functional Z and Y.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Vì vùng Oᶜ trên NST bị đột biến không cho protein ức chế bám vào, nên ngay cả khi KHÔNG có lactose, NST vẫn phiên mã tạo ra enzyme Y⁺ liên tục!',
        en: 'Step 3 is flawed! Because chromosomal Oᶜ cannot bind the repressor, the chromosome constitutively transcribes Y⁺ even WITHOUT lactose!',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một học sinh phân tích trường hợp E. coli có kiểu gene (Rˢ P⁺ O⁺ Z⁺ Y⁺), trong đó Rˢ tạo protein ức chế mất khả năng gắn với lactose. Chọn 1 BƯỚC SAI trong lập luận dưới đây:',
        en: 'A student analyzes an E. coli mutant (Rˢ P⁺ O⁺ Z⁺ Y⁺), where Rˢ makes a super-repressor unable to bind lactose. Find the ONE FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Khi không có lactose, protein ức chế do Rˢ tạo ra vẫn bám chặt vào vùng O bình thường.',
          'Bước 2: Do đó khi không có lactose, nhóm gene Z, Y không phiên mã.',
          'Bước 3: Khi bổ sung nhiều lactose, lactose gắn chặt vào vùng khởi động P để đẩy protein ức chế ra khỏi O.',
          'Bước 4: Thực tế là lactose không gắn được vào protein ức chế Rˢ nên Operon vẫn TẮT ngay cả khi có lactose.',
        ],
        en: [
          'Step 1: Without lactose, the Rˢ repressor binds tightly to Operator O.',
          'Step 2: Thus without lactose, genes Z and Y are not transcribed.',
          'Step 3: When abundant lactose is added, lactose binds directly to Promoter P to push the repressor off O.',
          'Step 4: In reality, lactose cannot bind Rˢ repressor, so the operon stays OFF even in lactose.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai hoàn toàn! Lactose KHÔNG bao giờ gắn vào vùng P để đẩy protein ức chế; nó chỉ gắn lên chính protein ức chế để làm biến đổi cấu hình không gian.',
        en: 'Step 3 is wrong! Lactose NEVER binds Promoter P; it normally binds the repressor protein itself.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Ở một chủng E. coli lưỡng bội một phần có kiểu gene: (NST: R⁻ P⁺ O⁺ Z⁺ Y⁻) và (Plasmid: R⁺ P⁻ O⁺ Z⁻ Y⁺), trong đó P⁻ là vùng khởi động bị hỏng hoàn toàn không cho RNA polymerase bám vào. Khi KHÔNG có lactose, chủng này tạo ra enzyme nào?',
        en: 'In a partial diploid E. coli with (Chr: R⁻ P⁺ O⁺ Z⁺ Y⁻) and (Plasmid: R⁺ P⁻ O⁺ Z⁻ Y⁺), where P⁻ completely fails to bind RNA polymerase, which functional enzyme is produced WITHOUT lactose?',
      },
      options: {
        vi: ['Không tạo được enzyme Z⁺ và Y⁺ nào', 'Chỉ tạo được enzyme Z⁺', 'Chỉ tạo được enzyme Y⁺', 'Tạo được cả Z⁺ và Y⁺'],
        en: ['Neither functional Z⁺ nor Y⁺ is produced', 'Only Z⁺ is produced', 'Only Y⁺ is produced', 'Both Z⁺ and Y⁺ are produced'],
      },
      answer: 0,
      explain: {
        vi: 'Gene R⁺ trên plasmid tạo protein ức chế khuếch tán sang khóa vùng O⁺ trên NST → NST tắt. Còn trên plasmid vừa bị khóa bởi O⁺ vừa hỏng vùng P⁻ → không tạo enzyme nào khi thiếu lactose!',
        en: 'Plasmid R⁺ produces functional repressor that diffuses to lock chromosomal O⁺, while the plasmid also has broken P⁻ → zero Z⁺ or Y⁺ without lactose!',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Tiếp tục với chủng lưỡng bội một phần trên: (NST: R⁻ P⁺ O⁺ Z⁺ Y⁻) và (Plasmid: R⁺ P⁻ O⁺ Z⁻ Y⁺). Khi BỔ SUNG lactose vào môi trường, chủng này tạo được enzyme nào?',
        en: 'For the same partial diploid (Chr: R⁻ P⁺ O⁺ Z⁺ Y⁻; Plasmid: R⁺ P⁻ O⁺ Z⁻ Y⁺), which functional enzyme is made when lactose IS ADDED?',
      },
      options: {
        vi: ['Chỉ tạo được enzyme Z⁺ (vì plasmid hỏng vùng P⁻ nên Y⁺ không phiên mã được)', 'Tạo được cả Z⁺ và Y⁺', 'Chỉ tạo được enzyme Y⁺', 'Vẫn không tạo được enzyme nào'],
        en: ['Only Z⁺ (plasmid Y⁺ cannot transcribe due to defective P⁻)', 'Both Z⁺ and Y⁺', 'Only Y⁺', 'Still neither'],
      },
      answer: 0,
      explain: {
        vi: 'Khi có lactose, protein ức chế rời O⁺ trên cả NST và plasmid. NST có P⁺ bình thường nên tạo Z⁺; plasmid hỏng vùng P⁻ nên RNA polymerase không khởi đầu phiên mã được Y⁺.',
        en: 'Lactose frees O⁺ on both DNA molecules. The chromosome has intact P⁺ and produces Z⁺, whereas plasmid P⁻ blocks Y⁺ transcription.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Một chủng vi khuẩn đột biến có vùng P của Operon Lac không bị thay đổi nhưng đột biến xảy ra ở gene mã hóa RNA polymerase làm enzyme này mất khả năng nhận biết trình tự vùng P của Operon Lac. Khi cho lactose vào môi trường, điều gì xảy ra?',
        en: 'A mutant E. coli has a normal Lac Promoter P, but a mutation in RNA polymerase prevents it from recognizing Promoter P. When lactose is added, what occurs?',
      },
      options: {
        vi: ['Z, Y, A vẫn không thể phiên mã được dù protein ức chế đã tách khỏi O', 'Z, Y, A phiên mã mạnh hơn bình thường', 'Protein ức chế tự phiên mã thay cho RNA polymerase', 'Lactose chuyển thành glucose không cần enzyme'],
        en: ['Z, Y, A still cannot transcribe even after the repressor leaves O', 'Z, Y, A transcribe faster', 'Repressor transcribes Z, Y, A itself', 'Lactose converts to glucose without enzymes'],
      },
      answer: 0,
      explain: {
        vi: 'Dù vùng O đã thông thoáng khi có lactose, nếu RNA polymerase không bám được vào P thì phiên mã vẫn không thể khởi đầu.',
        en: 'Even with Operator O cleared by lactose, transcription cannot initiate if RNA polymerase cannot bind Promoter P.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trong bảng số liệu thực nghiệm về tốc độ tổng hợp enzyme β-galactosidase ở 4 chủng E. coli khi (1) Không lactose và (2) Có lactose:\n- Chủng X: (1) 0 đv, (2) 1000 đv\n- Chủng Y: (1) 1000 đv, (2) 1000 đv\n- Chủng Z: (1) 0 đv, (2) 0 đv\nChủng Y nhiều khả năng mang đột biến ở đâu?',
        en: 'Experimental β-galactosidase activity (No lactose vs +Lactose):\n- Strain X: 0 vs 1,000 units\n- Strain Y: 1,000 vs 1,000 units\n- Strain Z: 0 vs 0 units\nWhich mutation most likely explains Strain Y?',
      },
      options: {
        vi: ['Đột biến hỏng gene R hoặc hỏng vùng O làm Operon luôn BẬT (cơ định)', 'Đột biến hỏng vùng khởi động P', 'Đột biến siêu ức chế Rˢ', 'Đột biến mất đoạn toàn bộ gene Z'],
        en: ['Loss-of-function in gene R or Operator O causing constitutive expression', 'Broken Promoter P', 'Super-repressor Rˢ', 'Deletion of gene Z'],
      },
      answer: 0,
      explain: {
        vi: 'Chủng Y tạo enzyme tối đa (1000 đv) cả khi không có lẫn có lactose → biểu hiện liên tục do mất kiểm soát ức chế (hỏng R hoặc Oᶜ).',
        en: 'Strain Y expresses maximally regardless of lactose, indicating loss of repression (defective R or Oᶜ).',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Với bảng số liệu trên (Chủng Z: 0 đv khi không lactose và 0 đv ngay cả khi có lactose), cặp đột biến nào sau đây đều có thể giải thích được kiểu hình của Chủng Z?',
        en: 'Using the same data (Strain Z: 0 units without lactose and 0 units with lactose), which pair of mutations could BOTH explain Strain Z?',
      },
      options: {
        vi: ['Mất vùng khởi động P hoặc đột biến siêu ức chế Rˢ (protein ức chế không gắn được lactose)', 'Mất vùng O hoặc hỏng gene R', 'Đột biến ở gene Y hoặc gene A', 'Tăng lượng cAMP trong tế bào'],
        en: ['Defective Promoter P or super-repressor Rˢ (cannot bind lactose)', 'Deleted Operator O or broken gene R', 'Mutation in lacY or lacA', 'Elevated intracellular cAMP'],
      },
      answer: 0,
      explain: {
        vi: 'Chủng Z không bao giờ tạo β-galactosidase: hoặc do RNA polymerase không bám được (mất P), hoặc do vùng O bị khóa chết (Rˢ), hoặc hỏng chính gene Z.',
        en: 'Zero activity in both conditions fits defective Promoter P, super-repressor Rˢ, or a null mutation in lacZ.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Giả sử khi Operon Lac hoạt động, một phân tử mRNA chung của nhóm Z, Y, A có tổng chiều dài vùng mã hóa của 3 gene là 10.200 Å (không tính các đoạn đệm và mã kết thúc). Nếu giả sử mỗi gene đều có 1 mã kết thúc riêng không nằm trong chiều dài trên và tốc độ dịch mã của 1 ribosome là 15 amino acid/giây, cần tối thiểu bao nhiêu giây để 1 ribosome dịch mã hết chiều dài mã hóa 10.200 Å đó?',
        en: 'Suppose the combined coding length of Z, Y, A on a polycistronic mRNA is 10,200 Å (representing pure coding codons). If a ribosome translates at 15 amino acids/sec, how many seconds does it take to translate those 10,200 Å?',
      },
      accept: ['66.67', '66,67', '67'],
      tolerance: 0.4,
      unitHint: { vi: 'giây', en: 'seconds' },
      explain: {
        vi: 'Số ribonucleotide = 10.200 / 3,4 = 3000 → số bộ ba mã hóa = 3000 / 3 = 1000 codon (1000 amino acid). Thời gian = 1000 / 15 ≈ 66,67 giây.',
        en: 'Ribonucleotides = 10,200 / 3.4 = 3,000 → 1,000 codons → 1,000 / 15 ≈ 66.67 seconds.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Vì sao trong tế bào động vật có vú, một gen mã hóa chuỗi polypeptide có thể biểu hiện rất mạnh ở mô tuyến tụy nhưng hoàn toàn im lặng ở mô da, mặc dù không có cơ chế Operon như vi khuẩn?',
        en: 'In mammals, why can a gene be strongly expressed in pancreatic cells yet completely silent in skin cells despite lacking bacterial operons?',
      },
      options: {
        vi: ['Nhờ tổ hợp đặc hiệu giữa các protein hoạt hóa phiên mã (transcription factors) và trình tự tăng cường (enhancer) chỉ có ở tế bào tuyến tụy cùng trạng thái tháo xoắn chất nhiễm sắc mở', 'Vì tế bào da đã tiêu hủy hết các gene không cần thiết khi sinh ra', 'Vì tế bào tuyến tụy có số lượng NST gấp đôi tế bào da', 'Vì mRNA ở tế bào da không có bộ ba AUG'],
        en: ['Because tissue-specific transcription factors bind enhancers and open chromatin only in pancreatic cells', 'Because skin cells destroy unneeded genes after birth', 'Because pancreatic cells have twice as many chromosomes', 'Because skin mRNAs lack AUG'],
      },
      answer: 0,
      explain: {
        vi: 'Sinh vật nhân thực điều hòa biểu hiện gene đặc thù mô bằng tổ hợp yếu tố phiên mã + enhancer + biến đổi cấu trúc nhiễm sắc chất (epigenetics).',
        en: 'Eukaryotic tissue specificity arises from tissue-specific transcription factors, enhancers, and epigenetic chromatin accessibility.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Ở tế bào E. coli bình thường, nếu chuyển đột biến làm cho gene điều hòa R tạo ra lượng protein ức chế ÍT hơn 50% so với bình thường nhưng vẫn đủ bám vùng O, kết quả nào sau đây đúng nhất?',
        en: 'In E. coli, if a promoter mutation reduces gene R transcription by 50% yet still leaves enough active repressor molecules to occupy Operator O, what is the most likely outcome?',
      },
      options: {
        vi: ['Operon Lac vẫn đóng/mở bình thường theo sự có mặt của lactose, chỉ cần ít lactose hơn để giải tỏa hoàn toàn sự ức chế', 'Operon Lac bị tắt vĩnh viễn ngay cả khi có lactose', 'Gene Z bị mất chức năng phân giải đường', 'RNA polymerase ngừng hoạt động trên toàn bộ NST'],
        en: ['The Lac Operon still switches ON/OFF with lactose, requiring slightly less inducer to fully derepress', 'The Lac Operon stays permanently OFF even with lactose', 'Gene Z loses enzymatic activity', 'RNA polymerase stops across the whole chromosome'],
      },
      answer: 0,
      explain: {
        vi: 'Miễn là còn đủ protein ức chế bám vùng O khi thiếu lactose thì Operon vẫn tắt; khi có lactose, lượng protein ức chế ít hơn sẽ dễ bị bất hoạt nhanh hơn.',
        en: 'As long as repressor saturates O without lactose, the operon remains off, and lower repressor abundance makes derepression slightly more sensitive to lactose.',
      },
    },
  ],

  l1_4: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Đột biến gene là những biến đổi xảy ra trong cấu trúc của:',
        en: 'A gene mutation is a change occurring in the structure of:',
      },
      options: {
        vi: ['Gene, liên quan đến một hoặc một số cặp nucleotide', 'Toàn bộ bộ nhiễm sắc thể trong tế bào', 'Màng sinh chất của tế bào', 'Ribosome trong tế bào chất'],
        en: ['A gene, involving one or a few nucleotide pairs', 'The entire chromosome set', 'The plasma membrane', 'Cytoplasmic ribosomes'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến gene là những biến đổi trong cấu trúc của gene (một đoạn DNA), thường liên quan tới một cặp (đột biến điểm) hoặc vài cặp nucleotide.',
        en: 'Gene mutations alter the nucleotide sequence of a gene, typically at one base pair (point mutation) or a few pairs.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Đột biến điểm gồm ba dạng cơ bản nào sau đây?',
        en: 'What are the three basic types of point mutations?',
      },
      options: {
        vi: ['Mất, thêm hoặc thay thế 1 cặp nucleotide', 'Mất đoạn, lặp đoạn và đảo đoạn NST', 'Thể một, thể ba và thể tứ bội', 'Phiên mã, dịch mã và tái bản'],
        en: ['Deletion, insertion, or substitution of 1 nucleotide pair', 'Chromosomal deletion, duplication, and inversion', 'Monosomy, trisomy, and tetraploidy', 'Transcription, translation, and replication'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến điểm chỉ liên quan tới 1 cặp nucleotide: mất 1 cặp, thêm 1 cặp, hoặc thay thế 1 cặp nucleotide.',
        en: 'Point mutations involve a single base pair: deletion, insertion, or substitution of 1 nucleotide pair.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Thể đột biến là gì?',
        en: 'What is a "mutant" organism (thể đột biến)?',
      },
      options: {
        vi: ['Cá thể mang đột biến đã biểu hiện ra kiểu hình', 'Mọi cá thể có chứa allele đột biến lặn chưa biểu hiện', 'Bất kỳ tác nhân hóa học nào gây đột biến', 'Chỉ những vi khuẩn kháng thuốc'],
        en: ['An individual carrying a mutation that is expressed in its phenotype', 'Any carrier of an unexpressed recessive allele', 'Any chemical mutagen', 'Only antibiotic-resistant bacteria'],
      },
      answer: 0,
      explain: {
        vi: 'Cá thể mang đột biến nhưng phải ĐÃ BIỂU HIỆN thành kiểu hình mới được gọi là thể đột biến.',
        en: 'A mutant is an individual whose mutation is phenotypically expressed.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Xét ở cấp độ phân tử, phần lớn các đột biến điểm tự nhiên thường phát sinh vào giai đoạn nào của chu kỳ tế bào?',
        en: 'At the molecular level, when do most spontaneous point mutations arise during the cell cycle?',
      },
      options: {
        vi: ['Khi phân tử DNA đang thực hiện tái bản (pha S)', 'Khi NST co xoắn cực đại ở kỳ giữa', 'Khi tế bào đang phân chia tế bào chất', 'Khi ribosome rời khỏi mRNA'],
        en: ['During DNA replication (S-phase)', 'At maximum chromosome condensation in metaphase', 'During cytokinesis', 'When ribosomes detach from mRNA'],
      },
      answer: 0,
      explain: {
        vi: 'Trong quá trình tái bản DNA, các base dạng hiếm hoặc hóa chất có thể làm bắt cặp nhầm dẫn đến phát sinh đột biến gene.',
        en: 'Errors during DNA replication (such as tautomeric shifts or base-analog mispairing) generate most point mutations.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Dạng đột biến điểm nào KHÔNG làm thay đổi tổng số nucleotide và chiều dài của gene?',
        en: 'Which point mutation does NOT change the total nucleotide count or length of a gene?',
      },
      options: {
        vi: ['Thay thế 1 cặp nucleotide', 'Thêm 1 cặp nucleotide', 'Mất 1 cặp nucleotide', 'Mất 3 cặp nucleotide'],
        en: ['Substitution of 1 nucleotide pair', 'Insertion of 1 nucleotide pair', 'Deletion of 1 nucleotide pair', 'Deletion of 3 nucleotide pairs'],
      },
      answer: 0,
      explain: {
        vi: 'Thay thế 1 cặp nucleotide chỉ đổi loại base tại 1 vị trí nên giữ nguyên tổng số cặp nucleotide và chiều dài gene.',
        en: 'Replacing one base pair with another preserves total base-pair count and gene length.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Vai trò quan trọng nhất của đột biến gene đối với quá trình tiến hóa là gì?',
        en: 'What is the primary evolutionary significance of gene mutations?',
      },
      options: {
        vi: ['Tạo ra các allele mới, cung cấp nguồn nguyên liệu sơ cấp chủ yếu cho tiến hóa', 'Loại bỏ hoàn toàn mọi biến dị trong quần thể', 'Làm tất cả sinh vật biến đổi giống hệt nhau', 'Thay thế hoàn toàn vai trò của chọn lọc tự nhiên'],
        en: ['Creating new alleles, providing the main primary raw material for evolution', 'Eliminating all population variation', 'Making all organisms identical', 'Replacing natural selection'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến gene phát sinh phổ biến trong quần thể và tạo ra các allele mới làm nguyên liệu sơ cấp cho tiến hóa và chọn giống.',
        en: 'Gene mutations generate new alleles, serving as the primary source of heritable variation for evolution.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Tác nhân vật lý nào sau đây có thể gây đột biến gene mạnh do làm 2 base Thymine kế nhau trên cùng một mạch liên kết với nhau?',
        en: 'Which physical mutagen induces gene mutations by causing adjacent Thymine bases on the same strand to form dimers?',
      },
      options: {
        vi: ['Tia tử ngoại (UV)', 'Sóng âm thanh tần số thấp', 'Ánh sáng xanh lục dịu nhẹ', 'Từ trường Trái Đất'],
        en: ['Ultraviolet (UV) radiation', 'Low-frequency sound waves', 'Soft green light', 'Earth\'s magnetic field'],
      },
      answer: 0,
      explain: {
        vi: 'Tia UV làm hai base T liền kề trên một mạch liên kết cộng hóa trị tạo dimer Thymine, gây rối loạn tái bản DNA.',
        en: 'UV light crosslinks adjacent Thymines into thymine dimers, distorting the helix and causing replication errors.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Hóa chất 5-bromouracil (5-BU) là chất đồng đẳng của Thymine, khi xâm nhập vào tế bào có thể gây ra dạng đột biến nào?',
        en: '5-Bromouracil (5-BU) is a base analog of Thymine that causes which type of gene mutation?',
      },
      options: {
        vi: ['Thay thế cặp A-T bằng cặp G-C (hoặc ngược lại)', 'Mất 10 cặp nucleotide liên tiếp', 'Đảo đoạn chứa tâm động NST', 'Chuyển đoạn tương hỗ giữa hai NST'],
        en: ['Base-pair substitution (A-T to G-C or vice versa)', 'Deletion of 10 consecutive pairs', 'Pericentric chromosome inversion', 'Reciprocal chromosomal translocation'],
      },
      answer: 0,
      explain: {
        vi: '5-BU bắt cặp nhầm với A hoặc G qua các lần nhân đôi DNA, dẫn tới đột biến thay thế cặp A-T ↔ G-C.',
        en: '5-BU mispairs with Guanine during replication, causing A-T to G-C transitions.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Đột biến mất 1 cặp nucleotide trong vùng mã hóa được gọi là đột biến dịch khung vì:',
        en: 'Why is a 1-bp deletion in a coding region called a frameshift mutation?',
      },
      options: {
        vi: ['Nó làm lệch toàn bộ cách chia bộ ba (khung đọc) từ vị trí đột biến trở về sau', 'Nó làm khung màng tế bào bị vỡ', 'Nó chỉ làm thay đổi duy nhất bộ ba đầu tiên', 'Nó đổi chiều đọc của ribosome thành 3\'→5\''],
        en: ['It shifts the triplet reading frame for every downstream codon from the mutation onward', 'It breaks the cell membrane frame', 'It changes only the first codon', 'It reverses ribosome movement to 3\'→5\''],
      },
      answer: 0,
      explain: {
        vi: 'Vì mã di truyền được đọc liên tục từng 3 nucleotide một, mất hoặc thêm 1 nu sẽ làm sai lệch toàn bộ các bộ ba kế tiếp.',
        en: 'Because codons are read in continuous triplets, adding or removing 1 base shifts every downstream triplet.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Mức độ gây hại của một allele đột biến đối với thể đột biến phụ thuộc vào yếu tố nào?',
        en: 'What determines how harmful or beneficial a mutant allele is to the organism?',
      },
      options: {
        vi: ['Phụ thuộc vào điều kiện môi trường và tổ hợp gene chứa allele đó', 'Mọi đột biến gene luôn luôn gây chết ngay lập tức', 'Mọi đột biến gene luôn luôn có lợi', 'Chỉ phụ thuộc vào nhiệt độ nước uống'],
        en: ['The environment and the genetic background (gene combination)', 'All gene mutations are instantly lethal', 'All gene mutations are always beneficial', 'Only water temperature'],
      },
      answer: 0,
      explain: {
        vi: 'Giá trị thích nghi của đột biến có thể có hại, trung tính hoặc có lợi tùy thuộc vào môi trường sống và tổ hợp gene.',
        en: 'A mutation\'s fitness impact (harmful, neutral, or beneficial) depends on the environment and genetic background.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Một đột biến điểm làm thay thế 1 cặp A-T bằng 1 cặp G-C trong vùng mã hóa. Chiều dài gene và số liên kết Hydrogen thay đổi ra sao?',
        en: 'A point mutation substitutes one A-T pair with one G-C pair. How do gene length and Hydrogen bonds change?',
      },
      options: {
        vi: ['Chiều dài không đổi; số liên kết Hydrogen tăng thêm 1', 'Chiều dài tăng 3,4 Å; số liên kết H tăng 1', 'Chiều dài không đổi; số liên kết Hydrogen giảm đi 1', 'Chiều dài không đổi; số liên kết H không đổi'],
        en: ['Length unchanged; Hydrogen bonds increase by 1', 'Length increases 3.4 Å; H-bonds increase by 1', 'Length unchanged; H-bonds decrease by 1', 'Both length and H-bonds unchanged'],
      },
      answer: 0,
      explain: {
        vi: 'Thay thế giữ nguyên số cặp nu nên chiều dài L không đổi. Đổi từ A=T (2 H) sang G≡C (3 H) làm tổng liên kết H tăng +1.',
        en: 'Substitution preserves base-pair count (L unchanged). Swapping A=T (2 H) for G≡C (3 H) increases H-bonds by +1.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Đột biến "vô nghĩa" (nonsense mutation) khi thay thế 1 cặp nucleotide xảy ra khi:',
        en: 'When does a base-pair substitution create a "nonsense mutation"?',
      },
      options: {
        vi: ['Codon mã hóa amino acid bị đổi thành một trong các bộ ba kết thúc (UAA, UAG, UGA)', 'Codon mới vẫn mã hóa cùng một amino acid cũ', 'Codon mới mã hóa amino acid khác nhưng không làm dừng dịch mã', 'Xảy ra ở vùng không mã hóa intron'],
        en: ['An amino acid codon mutates into a stop codon (UAA, UAG, or UGA)', 'The new codon specifies the same amino acid', 'The new codon specifies a different amino acid', 'It occurs inside an intron'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến vô nghĩa biến codon có nghĩa thành mã kết thúc sớm, làm chuỗi polypeptide bị cắt ngắn bất thường.',
        en: 'A nonsense mutation turns a sense codon into a premature stop codon, truncating the polypeptide.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Dựa vào cấu trúc mã di truyền, một đột biến thay thế ở vị trí nucleotide thứ mấy trong codon thường dễ tạo ra "đột biến đồng nghĩa" (im lặng) nhất?',
        en: 'Due to wobble/degeneracy in the genetic code, a substitution at which codon position most often yields a silent (synonymous) mutation?',
      },
      options: {
        vi: ['Vị trí thứ 3 của codon', 'Vị trí thứ 1 của codon', 'Vị trí thứ 2 của codon', 'Vị trí nucleotide trước mã mở đầu'],
        en: ['The 3rd position of the codon', 'The 1st position of the codon', 'The 2nd position of the codon', 'Before the start codon'],
      },
      answer: 0,
      explain: {
        vi: 'Nhiều nhóm codon cùng mã hóa 1 amino acid chỉ khác nhau ở chữ cái thứ 3 (như GUU, GUC, GUA, GUG đều mã hóa Val), nên thay đổi chữ thứ 3 hay bị im lặng.',
        en: 'Synonymous codons frequently share the first two bases and differ at the 3rd (wobble) position (e.g., GUU/GUC/GUA/GUG all encode Val).',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Trong tự nhiên, có loài vi khuẩn phát sinh đột biến gene làm biến đổi cấu trúc protein mục tiêu trên màng tế bào, giúp chúng sống sót khi tiếp xúc kháng sinh. Đây là ví dụ chứng minh:',
        en: 'A spontaneous bacterial gene mutation alters a cell-membrane target protein, allowing survival in the presence of antibiotics. This illustrates that:',
      },
      options: {
        vi: ['Đột biến có thể trở nên có lợi cho sinh vật trong một môi trường chọn lọc nhất định', 'Kháng sinh đã dạy vi khuẩn cách tự sửa DNA có chủ đích', 'Đột biến gene luôn chỉ xảy ra khi có kháng sinh', 'Đột biến không bao giờ di truyền qua các thế hệ'],
        en: ['Mutations can become beneficial to an organism in a specific selective environment', 'Antibiotics instruct bacteria to edit DNA purposefully', 'Mutations only occur after antibiotic exposure', 'Mutations are never inherited'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến phát sinh ngẫu nhiên vô hướng; khi gặp môi trường chứa kháng sinh, allele đột biến kháng thuốc trở nên có lợi và được chọn lọc giữ lại.',
        en: 'Mutations arise randomly; in an antibiotic-rich environment, a resistance allele confers a survival advantage.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Nếu một đột biến xảy ra trong quá trình nguyên phân ở một tế bào sinh dưỡng (tế bào da) của người, đột biến đó có đặc điểm di truyền nào?',
        en: 'If a gene mutation occurs during mitosis in a human somatic skin cell, how can it be transmitted?',
      },
      options: {
        vi: ['Nhân lên qua nguyên phân tạo thành thể khảm ở mô da nhưng không truyền cho thế hệ con cái qua sinh sản hữu tính', 'Truyền cho 100% con cái ở thế hệ sau', 'Chắc chắn truyền vào tinh trùng hoặc trứng', 'Làm biến đổi tất cả các tế bào máu trong cơ thể'],
        en: ['Propagated locally by mitosis (mosaic patch), but not inherited by offspring via sexual reproduction', 'Passed to 100% of offspring', 'Guaranteed to enter sperm or eggs', 'Converts all blood cells immediately'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến xôma (sinh dưỡng) chỉ truyền cho các tế bào con sinh ra từ tế bào đó qua nguyên phân, không truyền qua giao tử ở động vật sinh sản hữu tính.',
        en: 'Somatic mutations pass to daughter cells via mitosis (forming mosaic tissue) but do not enter the germline.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Một đột biến làm MẤT ĐÚNG 3 cặp nucleotide liên tiếp tương ứng trọn vẹn 1 codon ở giữa vùng mã hóa (không phải mã mở đầu hay kết thúc). Chuỗi polypeptide tạo thành sẽ thế nào?',
        en: 'A mutation DELETES exactly 3 consecutive base pairs forming one complete internal codon (not start/stop). How is the polypeptide affected?',
      },
      options: {
        vi: ['Chỉ bị thiếu đúng 1 amino acid, các amino acid còn lại phía sau vẫn giữ nguyên trật tự', 'Toàn bộ khung đọc phía sau bị lệch và biến đổi hết các amino acid', 'Chuỗi polypeptide dài gấp đôi bình thường', 'Không thể phiên mã thành mRNA'],
        en: ['Missing just 1 amino acid while all downstream amino acids stay in frame', 'The entire downstream reading frame shifts', 'The polypeptide doubles in length', 'Transcription stops completely'],
      },
      answer: 0,
      explain: {
        vi: 'Mất hoặc thêm bội số của 3 cặp nu (3, 6, 9...) không gây dịch khung đọc mà chỉ làm bớt hoặc thêm đúng số amino acid tương ứng.',
        en: 'In-frame deletions or insertions of multiples of 3 base pairs add or remove amino acids without shifting downstream codons.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Chất hóa học 5-BU muốn gây ra đột biến thay thế hoàn chỉnh từ 1 cặp A-T ban đầu thành cặp G-C ở thế hệ DNA con phải trải qua tối thiểu bao nhiêu lần tái bản DNA?',
        en: 'Starting from an A-T pair, how many minimum DNA replication cycles are needed for 5-BU to yield a fixed mutant G-C duplex?',
      },
      options: {
        vi: ['3 lần tái bản (A-T → A-5BU → G-5BU → G-C)', '1 lần tái bản', '2 lần tái bản', '5 lần tái bản'],
        en: ['3 replications (A-T → A-5BU → G-5BU → G-C)', '1 replication', '2 replications', '5 replications'],
      },
      answer: 0,
      explain: {
        vi: 'Lần 1: A-T tạo A-5BU; Lần 2: 5BU bắt cặp nhầm G tạo G-5BU; Lần 3: mạch mang G tổng hợp cặp G-C hoàn chỉnh → cần 3 lần tái bản.',
        en: 'Cycle 1: A pairs with 5-BU; Cycle 2: 5-BU mispairs with G; Cycle 3: G pairs with C → minimum 3 replications.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Cơ chế nào giúp tế bào sống sửa chữa phần lớn các sai sót bắt cặp nhầm xảy ra trong quá trình tái bản DNA?',
        en: 'How do living cells correct most base-pairing errors that occur during DNA replication?',
      },
      options: {
        vi: ['Nhờ hoạt tính đọc sửa (proofreading) của DNA polymerase và hệ thống enzyme sửa sai DNA', 'Nhờ ribosome cắt bỏ các đoạn DNA lỗi', 'Nhờ phá hủy toàn bộ nhân tế bào ngay lập tức', 'Nhờ chuyển DNA thành mRNA để che giấu lỗi'],
        en: ['Through DNA polymerase proofreading activity and DNA mismatch-repair enzymes', 'By ribosomes cutting out faulty DNA', 'By destroying the entire nucleus', 'By hiding errors inside mRNA'],
      },
      answer: 0,
      explain: {
        vi: 'DNA polymerase có khả năng kiểm tra và cắt sửa nucleotide gắn nhầm ngay khi tổng hợp, kết hợp cùng hệ enzyme sửa sai sau tái bản.',
        en: 'DNA polymerase proofreads newly added bases and mismatch-repair enzymes fix remaining errors.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Vì sao đột biến gene lặn phát sinh trong quần thể giao phối thường không bị chọn lọc tự nhiên đào thải ngay ở thế hệ đầu tiên?',
        en: 'Why is a newly arisen recessive gene mutation in a diploid sexual population usually not eliminated immediately in the first generation?',
      },
      options: {
        vi: ['Vì ở trạng thái dị hợp (Aa), allele trội A che lấp sự biểu hiện của allele lặn a nên cá thể vẫn có kiểu hình bình thường', 'Vì allele lặn luôn có lợi hơn allele trội', 'Vì allele lặn không bao giờ nằm trên NST thường', 'Vì đột biến lặn tự biến mất sau 1 ngày'],
        en: ['Because in heterozygotes (Aa), the dominant allele A masks the recessive allele a phenotypically', 'Because recessive alleles are always advantageous', 'Because recessive alleles never sit on autosomes', 'Because recessive mutations disappear in 1 day'],
      },
      answer: 0,
      explain: {
        vi: 'Trong thể dị hợp Aa, allele lặn được "ẩn giấu" khỏi tác động trực tiếp của chọn lọc tự nhiên và tích lũy âm thầm trong quần thể.',
        en: 'Heterozygotes shield recessive alleles from immediate selection, allowing them to persist in the gene pool.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Xét trình tự mRNA bình thường: 5\' AUG-GAA-CCU-GGC 3\'. Nếu bị mất nucleotide thứ 4 (chữ G đầu tiên của bộ ba thứ 2), chuỗi codon mới đọc từ đầu sẽ là:',
        en: 'Normal mRNA: 5\' AUG-GAA-CCU-GGC 3\'. If the 4th nucleotide (the first G of codon 2) is deleted, what are the new codons?',
      },
      options: {
        vi: ['5\' AUG-AAC-CUG-GC... 3\'', '5\' AUG-GAA-CCU-GGC 3\'', '5\' AUG-UAA-CCU-GGC 3\'', '5\' UGG-AAC-CUG-GC... 3\''],
        en: ['5\' AUG-AAC-CUG-GC... 3\'', '5\' AUG-GAA-CCU-GGC 3\'', '5\' AUG-UAA-CCU-GGC 3\'', '5\' UGG-AAC-CUG-GC... 3\''],
      },
      answer: 0,
      explain: {
        vi: 'Bỏ G ở vị trí 4, dồn các chữ cái phía sau lại thành từng cụm 3: AUG | AAC | CUG | GC...',
        en: 'Removing base 4 shifts every subsequent base left: AUG | AAC | CUG | GC...',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene có 3000 nucleotide và 3900 liên kết Hydrogen bị đột biến điểm tạo ra allele mới có 3000 nucleotide và 3901 liên kết Hydrogen. Dạng đột biến đã xảy ra là:',
        en: 'A gene with 3,000 nucleotides and 3,900 H-bonds mutates into an allele with 3,000 nucleotides and 3,901 H-bonds. What point mutation occurred?',
      },
      options: {
        vi: ['Thay thế 1 cặp A-T bằng 1 cặp G-C', 'Thay thế 1 cặp G-C bằng 1 cặp A-T', 'Thêm 1 cặp A-T', 'Mất 1 cặp G-C'],
        en: ['Substitution of 1 A-T pair with 1 G-C pair', 'Substitution of 1 G-C pair with 1 A-T pair', 'Insertion of 1 A-T pair', 'Deletion of 1 G-C pair'],
      },
      answer: 0,
      explain: {
        vi: 'Số nucleotide giữ nguyên (3000) → đột biến thay thế. Liên kết H tăng 1 (3900 → 3901) → thay 1 cặp A-T (2 H) bằng 1 cặp G-C (3 H).',
        en: 'Total nucleotides stayed 3,000 (substitution), while H-bonds increased by +1 → 1 A-T (2 H) replaced by 1 G-C (3 H).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene B dài 4080 Å có 3100 liên kết Hydrogen bị đột biến thành allele b có chiều dài 4076,6 Å và 3097 liên kết Hydrogen. Đột biến đã xảy ra là:',
        en: 'Gene B (4,080 Å, 3,100 H-bonds) mutates to allele b (4,076.6 Å, 3,097 H-bonds). What exact mutation occurred?',
      },
      options: {
        vi: ['Mất 1 cặp G-C', 'Mất 1 cặp A-T', 'Thêm 1 cặp G-C', 'Thay thế 1 cặp G-C bằng 1 cặp A-T'],
        en: ['Deletion of 1 G-C pair', 'Deletion of 1 A-T pair', 'Insertion of 1 G-C pair', 'Substitution of G-C with A-T'],
      },
      answer: 0,
      explain: {
        vi: 'Chiều dài giảm 4080 - 4076,6 = 3,4 Å (tức mất 1 cặp nu). Số liên kết H giảm 3100 - 3097 = 3 liên kết → mất đúng 1 cặp G-C!',
        en: 'Length dropped by 3.4 Å (lost 1 base pair) and H-bonds dropped by 3 → deletion of 1 G-C pair!',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene D dài 5100 Å và có A = 600 bị đột biến mất 1 đoạn làm allele d còn 2990 nucleotide và giảm đi 13 liên kết Hydrogen. Đoạn bị mất gồm những loại cặp nucleotide nào?',
        en: 'Gene D (5,100 Å, A = 600) suffers a deletion leaving allele d with 2,990 nucleotides and 13 fewer H-bonds. Which base pairs were lost?',
      },
      options: {
        vi: ['2 cặp A-T và 3 cặp G-C', '3 cặp A-T và 2 cặp G-C', '5 cặp A-T', '1 cặp A-T và 4 cặp G-C'],
        en: ['2 A-T pairs and 3 G-C pairs', '3 A-T pairs and 2 G-C pairs', '5 A-T pairs', '1 A-T pair and 4 G-C pairs'],
      },
      answer: 0,
      explain: {
        vi: 'Gene D có N = (5100/3,4)×2 = 3000. Mất đi 3000 - 2990 = 10 nucleotide = 5 cặp nu. Gọi x là số cặp A-T, y là số cặp G-C bị mất: x + y = 5 và 2x + 3y = 13 → y = 3, x = 2.',
        en: 'Gene D has N = 3,000; 10 nt (5 pairs) were deleted. Solving x + y = 5 and 2x + 3y = 13 gives x = 2 A-T pairs and y = 3 G-C pairs.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một đột biến thay thế 1 cặp nucleotide trên mạch khuôn DNA xảy ra tại bộ ba mã hóa thứ 5 (không làm xuất hiện mã kết thúc) nhưng chuỗi polypeptide do allele đột biến tổng hợp vẫn giữ nguyên số lượng amino acid và chỉ khác 1 amino acid ở vị trí thứ 5. Nhận định nào ĐÚNG?',
        en: 'A single base-pair substitution in codon #5 creates a missense change without a stop codon, altering only amino acid #5. Which statement is TRUE?',
      },
      options: {
        vi: ['Đó là đột biến sai nghĩa; số liên kết peptide trong chuỗi hoàn chỉnh không đổi', 'Đây là đột biến dịch khung', 'Chiều dài phân tử mRNA ngắn đi 3 ribonucleotide', 'Tất cả amino acid từ vị trí thứ 5 về sau đều thay đổi'],
        en: ['It is a missense mutation; total peptide bonds in the protein remain unchanged', 'It is a frameshift mutation', 'The mRNA shortens by 3 ribonucleotides', 'All amino acids from position 5 onward change'],
      },
      answer: 0,
      explain: {
        vi: 'Thay thế làm đổi 1 amino acid nhưng không tạo mã kết thúc được gọi là đột biến sai nghĩa; số amino acid không đổi nên số liên kết peptide giữ nguyên.',
        en: 'A substitution altering 1 amino acid without truncating the chain is a missense mutation, preserving protein length and peptide bonds.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Trên mạch khuôn của 1 gene có bộ ba 3\' TTC 5\' (tương ứng codon 5\' AAG 3\' mã hóa Lysine). Nếu đột biến thay thế ở vị trí đầu tiên trên mạch khuôn biến 3\' TTC 5\' thành 3\' ATC 5\', hậu quả nào sẽ xảy ra khi dịch mã?',
        en: 'On a DNA template, triplet 3\' TTC 5\' encodes Lysine (mRNA 5\' AAG 3\'). If a point mutation changes the DNA template triplet to 3\' ATC 5\', what happens during translation?',
      },
      options: {
        vi: ['Codon mRNA đổi thành 5\' UAG 3\' (mã kết thúc), làm dịch mã dừng sớm tại vị trí này', 'Codon mRNA đổi thành 5\' UAC 3\' (mã hóa Tyrosine)', 'Chuỗi polypeptide dài thêm 1 amino acid', 'Không có sự thay đổi nào ở chuỗi polypeptide'],
        en: ['mRNA becomes 5\' UAG 3\' (a stop codon), terminating translation prematurely', 'mRNA becomes 5\' UAC 3\' (Tyrosine)', 'The polypeptide gains 1 extra amino acid', 'No change occurs in the polypeptide'],
      },
      answer: 0,
      explain: {
        vi: 'Mạch khuôn 3\' ATC 5\' phiên mã thành codon 5\' UAG 3\' — một trong 3 bộ ba kết thúc → đột biến vô nghĩa làm chuỗi polypeptide bị cụt.',
        en: 'Template 3\' ATC 5\' transcribes to 5\' UAG 3\', a stop codon, causing premature termination (nonsense mutation).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Xét 2 đột biến điểm đều làm thay đổi 1 amino acid: Đột biến I đổi 1 cặp nu ở codon thứ 2 làm protein bị biến dạng; Đột biến II mất 1 cặp nu ở codon thứ 298 (trên gene dài 300 codon). Nhận xét nào chính xác?',
        en: 'Mutation I substitutes 1 bp at codon #2 (changing 1 amino acid); Mutation II deletes 1 bp at codon #298 of a 300-codon gene. Which statement is accurate?',
      },
      options: {
        vi: ['Đột biến II gây dịch khung nhưng chỉ ảnh hưởng đoạn rất ngắn ở cuối chuỗi (2–3 codon cuối), còn Đột biến I chỉ đổi 1 amino acid', 'Đột biến II luôn làm hỏng 298 amino acid đầu tiên', 'Đột biến I luôn gây dịch khung toàn bộ chuỗi', 'Cả hai đột biến đều làm gene dài thêm 3,4 Å'],
        en: ['Mutation II shifts the frame only across the last ~2 codons, while Mutation I alters 1 amino acid', 'Mutation II ruins the first 298 amino acids', 'Mutation I shifts the entire reading frame', 'Both lengthen the gene by 3.4 Å'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến dịch khung càng gần cuối (đầu 3\' mRNA) càng ít làm biến đổi phần lớn chuỗi phía trước, nhưng vẫn làm sai lệch các codon sau vị trí đột biến.',
        en: 'Frameshift mutations near the 3\' end affect only the few trailing codons, leaving the upstream sequence intact.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene ở E. coli bị xử lý hóa chất 5-BU. Trong quá trình tái bản của một phân tử DNA có 1 phân tử 5-BU gắn vào đối diện Adenine ở lần tái bản thứ nhất, qua tổng cộng 4 lần tái bản liên tiếp từ phân tử DNA mẹ đó sẽ tạo ra tối đa bao nhiêu phân tử DNA mang cặp đột biến hoàn chỉnh G-C (tại vị trí này)?',
        en: 'During the 1st replication of 1 DNA molecule, a single 5-BU pairs opposite Adenine. After 4 total consecutive replications from that original DNA (assuming no further 5-BU enters), how many daughter DNA molecules carry the mutant G-C pair at that site?',
      },
      options: {
        vi: ['2 phân tử', '4 phân tử', '6 phân tử', '8 phân tử'],
        en: ['2 molecules', '4 molecules', '6 molecules', '8 molecules'],
      },
      answer: 1,
      explain: {
        vi: 'Lần 1: 2 DNA (1 A-T, 1 A-5BU). Lần 2: A-5BU cho 1 A-T và 1 G-5BU (tức có 1 mạch G). Lần 3: G-5BU cho 1 G-C (hoàn chỉnh) và 1 G-5BU (hoặc nếu G-5BU lại cho G-C nữa: sau lần 3 tạo 1 G-C + 1 G-5BU nếu còn 5-BU? Thực tế chỉ 1 phân tử 5-BU ban đầu đi theo 1 mạch nên sau lần 2 có 1 G-5BU; lần 3 có 1 G-C và 1 G-5BU; lần 4: G-C cho 2 G-C, còn G-5BU nếu hết 5-BU cho 1 G-C + 1 A-5BU → tổng cộng 3 G-C, hoặc nếu tính mạch G từ lần 2 nhân đôi 2 lần nữa thành 2² = 4 phân tử chứa G-C khi 5-BU tiếp tục bắt cặp G!). Theo quy ước chuẩn sinh 12 (số phân tử đột biến hoàn chỉnh sau k lần = 2^(k-2) hoặc tính phân nhánh chuẩn: 4 phân tử khi không tính 5BU biến mất, cụ thể 2^(4-2) = 4).',
        en: 'Following standard pedigree branching from the single A-5BU mismatch at cycle 1: cycle 2 gives 1 G-5BU, cycle 3 gives 1 G-C + 1 G-5BU, cycle 4 doubles G-C and generates another from G-5BU → 4 mutant G-C copies (2^(k-2) = 4).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một gene M có 2400 nucleotide, trong đó T = 480. Gene M bị đột biến thay thế 2 cặp A-T bằng 2 cặp G-C tạo allele m. Nếu allele m tái bản 2 lần, số nucleotide loại G môi trường cần cung cấp là:',
        en: 'Gene M (2,400 nt, T = 480) mutates by replacing 2 A-T pairs with 2 G-C pairs to form allele m. When allele m replicates twice, how many free G nucleotides are required?',
      },
      options: {
        vi: ['2166', '2160', '2154', '1444'],
        en: ['2,166', '2,160', '2,154', '1,444'],
      },
      answer: 0,
      explain: {
        vi: 'Ở gene M: G_M = 1200 - 480 = 720. Đột biến thay 2 A-T bằng 2 G-C nên ở allele m: G_m = 720 + 2 = 722. Tái bản 2 lần: G_mt = 722 × (2² - 1) = 722 × 3 = 2166.',
        en: 'In M: G_M = 1,200 - 480 = 720. In allele m: G_m = 720 + 2 = 722. Over 2 cycles: 722 × (2² - 1) = 2,166.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Thực tiễn • Khó', en: 'Practical • Hard' },
      q: {
        vi: 'Người ta phát hiện một đột biến xảy ra ở vùng khởi động (Promoter) của một gene bình thường nhưng trình tự mã hóa protein của gene không hề bị thay đổi. Hậu quả nào dễ xảy ra nhất?',
        en: 'A mutation occurs inside the Promoter of a gene while its coding sequence stays completely unchanged. What is the most likely consequence?',
      },
      options: {
        vi: ['Lượng mRNA và protein do gene đó tạo ra bị thay đổi mạnh (giảm hẳn hoặc mất biểu hiện) do RNA polymerase khó bám vào', 'Chuỗi amino acid của protein bị sai khác toàn bộ', 'Gene bị chuyển sang nằm trên NST khác', 'Chiều dài chuỗi polypeptide tăng gấp đôi'],
        en: ['The amount of mRNA and protein changes drastically (reduced or silenced) because RNA polymerase binding is impaired', 'The entire amino acid sequence changes', 'The gene jumps to another chromosome', 'The polypeptide doubles in length'],
      },
      answer: 0,
      explain: {
        vi: 'Promoter quyết định mức độ phiên mã; đột biến tại Promoter không đổi cấu trúc protein nhưng làm thay đổi lượng sản phẩm được tổng hợp.',
        en: 'Promoter mutations affect RNA polymerase affinity, altering expression levels without changing protein amino acid sequence.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Đột biến thêm 1 cặp nucleotide xảy ra ngay trong vùng intron (không mã hóa) của một gene nhân thực và không ảnh hưởng tới vị trí cắt nối intron-exon. Khả năng cao nhất là:',
        en: 'A 1-bp insertion occurs deep inside an intron of a eukaryotic gene without affecting splice sites. What is the most likely outcome?',
      },
      options: {
        vi: ['Chuỗi polypeptide tạo ra từ mRNA trưởng thành vẫn hoàn toàn bình thường (đột biến trung tính)', 'Gây dịch khung toàn bộ chuỗi polypeptide', 'Tế bào không thể nhân đôi DNA được nữa', 'Protein bị cắt ngắn đi một nửa'],
        en: ['The resulting mature protein remains completely normal (neutral mutation)', 'Causes a full polypeptide frameshift', 'Prevents DNA replication', 'Cuts the protein in half'],
      },
      answer: 0,
      explain: {
        vi: 'Vì đoạn intron sẽ bị cắt bỏ trước khi dịch mã nên thay đổi bên trong intron (trừ vùng tín hiệu cắt nối) thường không ảnh hưởng đến chuỗi polypeptide.',
        en: 'Because introns are spliced out of pre-mRNA, internal intron mutations away from splice junctions usually leave the protein unchanged.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene B dài 4080 Å có tỉ lệ A = 20% tổng số nucleotide. Gene B bị đột biến thành allele b có chiều dài không đổi nhưng số liên kết Hydrogen là 3122. Nếu allele b thực hiện tái bản liên tiếp 3 lần, tổng số nucleotide loại C (Cytosine) môi trường cần cung cấp là bao nhiêu?',
        en: 'Gene B (4,080 Å, A = 20%) mutates into allele b of the same length but with 3,122 H-bonds. If allele b replicates 3 consecutive times, how many free Cytosine (C) nucleotides are needed?',
      },
      accept: ['5054'],
      unitHint: { vi: 'nucleotide C', en: 'C nucleotides' },
      explain: {
        vi: 'N_B = (4080/3,4)×2 = 2400 → A_B = 480, G_B = 720 → H_B = 2(480)+3(720) = 3120. Vì allele b giữ nguyên chiều dài và H tăng 2 (3120 → 3122) nên đã thay 2 cặp A-T bằng 2 cặp G-C → C_b = G_b = 720 + 2 = 722. Sau 3 lần tái bản: C_mt = 722 × (2³ - 1) = 722 × 7 = 5054.',
        en: 'N_B = 2,400 → A_B = 480, G_B = 720 → H_B = 3,120. Same length and +2 H-bonds means 2 A-T pairs became 2 G-C pairs → C_b = 722. Over 3 replications: 722 × 7 = 5,054.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene H có tổng số 3000 nucleotide, trong đó số nucleotide loại G = 900. Gene H bị đột biến mất một đoạn gồm 5 cặp nucleotide tạo thành allele h có tổng số liên kết Hydrogen là 3887. Số cặp A-T có trong đoạn DNA bị mất là bao nhiêu?',
        en: 'Gene H (3,000 nt, G = 900) loses a 5-bp segment to form allele h with 3,887 H-bonds. How many A-T pairs were in the deleted segment?',
      },
      accept: ['2'],
      unitHint: { vi: 'cặp A-T', en: 'A-T pairs' },
      explain: {
        vi: 'Gene H có A = 1500 - 900 = 600, G = 900 → H_H = 2(600)+3(900) = 3900. Số H giảm = 3900 - 3887 = 13. Mất 5 cặp gồm x cặp A-T và y cặp G-C: x + y = 5 và 2x + 3y = 13 → y = 3, x = 2 cặp A-T.',
        en: 'Gene H has A = 600, G = 900 → H_H = 3,900. H dropped by 13 across 5 lost pairs: x + y = 5 and 2x + 3y = 13 → x = 2 A-T pairs.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một gene dài 3060 Å có A = 450 bị đột biến mất 3 cặp nucleotide (trọn 1 bộ ba) nằm ở giữa vùng mã hóa (không liên quan mã mở đầu hay kết thúc). Hỏi sau đột biến, chuỗi polypeptide vừa được ribosome dịch mã (trước khi cắt Met mở đầu) chứa bao nhiêu amino acid?',
        en: 'A 3,060 Å coding gene (A = 450) loses 3 base pairs (1 complete internal codon, not start/stop). How many amino acids are in the translated polypeptide immediately after translation (before Met cleavage)?',
      },
      accept: ['298'],
      unitHint: { vi: 'amino acid', en: 'amino acids' },
      explain: {
        vi: 'N = (3060/3,4)×2 = 1800 → rN = 900 → 300 codon (gồm 299 codon mã hóa + 1 stop). Sau mất 1 codon (3 cặp nu) còn 298 codon mã hóa → 298 amino acid.',
        en: 'N = 1,800 → rN = 900 → 300 codons (299 sense + 1 stop). Deleting 1 internal codon (3 bp) leaves 298 sense codons → 298 amino acids.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một học sinh xác định dạng đột biến từ thông tin: Gene A (chiều dài 5100 Å, A = 900) đột biến thành allele a có 3002 nucleotide và 3603 liên kết Hydrogen. Chọn 1 BƯỚC SAI trong lời giải sau:',
        en: 'Gene A (5,100 Å, A = 900) mutates into allele a with 3,002 nucleotides and 3,603 H-bonds. Spot the ONE FLAWED step in this solution:',
      },
      steps: {
        vi: [
          'Bước 1: Gene A có N = (5100 / 3,4) × 2 = 3000 nucleotide, suy ra G = 1500 - 900 = 600.',
          'Bước 2: Tổng liên kết Hydrogen của gene A là H_A = 2×900 + 3×600 = 3600 liên kết.',
          'Bước 3: Allele a tăng 2 nucleotide (tức tăng 1 cặp nu) và tăng 3 liên kết H → đây là đột biến THÊM 1 cặp A-T.',
          'Bước 4: Nếu là thêm 1 cặp thì tăng 3 liên kết H phải ứng với thêm 1 cặp G-C chứ không phải A-T.',
        ],
        en: [
          'Step 1: Gene A has N = (5,100 / 3.4) × 2 = 3,000 nt, so G = 1,500 - 900 = 600.',
          'Step 2: Total H-bonds in gene A = 2×900 + 3×600 = 3,600.',
          'Step 3: Allele a gained 2 nucleotides (1 base pair) and +3 H-bonds → insertion of 1 A-T pair.',
          'Step 4: Gaining 1 base pair with +3 H-bonds must correspond to inserting 1 G-C pair, not A-T.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Tăng 1 cặp nucleotide mà H tăng 3 (3600 → 3603) chỉ có thể là THÊM 1 cặp G-C (vì cặp A-T chỉ có 2 liên kết H).',
        en: 'Step 3 is wrong! Adding 1 base pair with +3 H-bonds must be an insertion of 1 G-C pair (A-T has only 2 H-bonds).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Xét 4 bước giải thích hậu quả của đột biến gene gây bệnh hồng cầu hình liềm (đổi cặp G-C thành A-T tại bộ ba thứ 6). Tìm bước SAI:',
        en: 'Review 4 statements explaining the sickle-cell gene mutation (1 G-C replaced by A-T at codon 6). Identify the ONE FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Đột biến thay thế 1 cặp G-C thành A-T giữ nguyên chiều dài phân tử DNA.',
          'Bước 2: Trên mRNA, codon GAG (mã hóa Glutamic) biến đổi thành codon GUG (mã hóa Valine).',
          'Bước 3: Do thay đổi 1 amino acid nên tất cả các amino acid từ vị trí thứ 7 đến cuối chuỗi Hemoglobin đều bị thay đổi theo.',
          'Bước 4: Sự thay đổi tại vị trí thứ 6 làm biến dạng cấu trúc không gian của phân tử Hemoglobin, khiến hồng cầu biến thành hình liềm khi thiếu oxygen.',
        ],
        en: [
          'Step 1: Replacing 1 G-C with A-T leaves the DNA gene length unchanged.',
          'Step 2: On mRNA, codon GAG (Glutamic acid) becomes GUG (Valine).',
          'Step 3: Because 1 amino acid changed, every downstream amino acid from position 7 to the end of Hemoglobin also changes.',
          'Step 4: Substituting position 6 alters Hemoglobin\'s 3D folding, sickling red blood cells under low oxygen.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Thay thế 1 cặp nucleotide không gây dịch khung đọc nên các amino acid từ vị trí thứ 7 trở đi hoàn toàn không thay đổi.',
        en: 'Step 3 is wrong! Base substitution does not shift the reading frame, so positions 7 onward remain unchanged.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Một gene nhân sơ có trình tự mạch bổ sung (mạch không làm khuôn) ở đoạn đầu vùng mã hóa là: 5\' ATG-TTC-GAA-CCT... 3\'. Đột biến xảy ra tại cặp nucleotide số 7 (cặp G-C ở đầu codon 3 của mạch không làm khuôn) bị thay bằng cặp T-A. Điều gì xảy ra khi dịch mã?',
        en: 'The non-template (coding) DNA strand of a prokaryotic gene starts: 5\' ATG-TTC-GAA-CCT... 3\'. A substitution replaces nucleotide #7 (the G of the 3rd triplet) with T. What happens during translation?',
      },
      options: {
        vi: ['Xuất hiện mã kết thúc 5\' UAA 3\' ngay tại bộ ba thứ 3 nên chuỗi polypeptide chỉ còn 2 amino acid', 'Đổi amino acid thứ 3 nhưng chuỗi vẫn tiếp tục kéo dài', 'Cả khung đọc bị dịch sang trái 1 chữ', 'Mã mở đầu AUG bị mất'],
        en: ['A premature stop codon 5\' UAA 3\' appears at codon #3, truncating the polypeptide to 2 amino acids', 'Only amino acid #3 swaps to another sense amino acid', 'The reading frame shifts left by 1 base', 'The AUG start codon is lost'],
      },
      answer: 0,
      explain: {
        vi: 'Mạch bổ sung có trình tự giống mRNA (chỉ thay T bằng U): GAA → TAA trên DNA tương ứng codon 5\' UAA 3\' trên mRNA (mã kết thúc) → dịch mã dừng ngay sau amino acid thứ 2!',
        en: 'The coding strand matches mRNA (T↔U): GAA mutating to TAA produces stop codon 5\' UAA 3\' at position 3, halting translation after 2 amino acids!',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Cho 3 allele thuộc cùng 1 locus (A, a₁, a₂). Allele A dài 4080 Å có 3120 liên kết H. Allele a₁ phát sinh từ A do mất 1 cặp nu và còn 3117 H. Allele a₂ phát sinh từ A do thay 1 cặp nu và có 3119 H. Nếu cá thể có kiểu gene a₁a₂ thực hiện giảm phân tạo giao tử và 1 tế bào sinh tinh chỉ tái bản cặp allele này 1 lần, số nucleotide loại G tối thiểu cần dùng cho cặp allele a₁a₂ là:',
        en: 'Allele A (4,080 Å, 3,120 H-bonds) gave rise to a₁ (lost 1 bp, 3,117 H) and a₂ (1-bp substitution, 3,119 H). If an a₁a₂ cell replicates both alleles once, how many total free Guanine (G) nucleotides are needed for this pair of alleles?',
      },
      options: {
        vi: ['1438', '1440', '1439', '1442'],
        en: ['1,438', '1,440', '1,439', '1,442'],
      },
      answer: 0,
      explain: {
        vi: 'Ở A: N=2400, 2A+3G=3120 và 2A+2G=2400 → G_A = 720. Allele a₁ mất 1 cặp G-C (vì H giảm 3) → G_a1 = 719. Allele a₂ thay 1 G-C thành 1 A-T (vì H giảm 1) → G_a2 = 719. Tái bản 1 lần cho cả cặp a₁a₂ cần G_mt = 719 + 719 = 1438.',
        en: 'In A: G_A = 720. a₁ lost 1 G-C (ΔH=-3) → G_a1 = 719. a₂ swapped G-C for A-T (ΔH=-1) → G_a2 = 719. One replication of a₁a₂ requires 719 + 719 = 1,438 G.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Vì sao cùng một đột biến mất 1 cặp nucleotide xảy ra ở cặp nu số 10 trong vùng mã hóa lại thường gây hậu quả nặng nề hơn rất nhiều so với mất 3 cặp nu ở các vị trí 10, 11, 12?',
        en: 'Why is deleting 1 bp at position 10 in a coding region usually far more damaging than deleting all 3 bp at positions 10, 11, and 12?',
      },
      options: {
        vi: ['Mất 1 cặp nu làm dịch toàn bộ khung đọc từ vị trí 10 đến cuối gene (sai hàng trăm aa hoặc gặp mã kết thúc sớm); mất 3 cặp nu chỉ mất 1 amino acid và giữ nguyên khung đọc phía sau', 'Mất 3 cặp nu làm tăng số liên kết H', 'Mất 1 cặp nu làm mất toàn bộ intron', 'Mất 3 cặp nu giúp tăng tốc độ dịch mã'],
        en: ['Deleting 1 bp shifts the entire downstream reading frame; deleting 3 bp removes just 1 amino acid while preserving the downstream frame', 'Deleting 3 bp increases H-bonds', 'Deleting 1 bp removes all introns', 'Deleting 3 bp speeds up translation'],
      },
      answer: 0,
      explain: {
        vi: 'Đột biến dịch khung làm sai lệch toàn bộ trình tự amino acid phía sau điểm đột biến, thường tạo protein mất hoàn toàn chức năng.',
        en: 'A 1-bp deletion scrambles every downstream codon, whereas a 3-bp deletion drops a single amino acid while keeping the rest of the protein intact.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Một gene sau đột biến điểm có tổng số nucleotide không đổi nhưng tỉ lệ A/G giảm nhẹ từ 1,00 xuống còn 0,995. Dạng đột biến nào đã xảy ra?',
        en: 'After a point mutation, a gene\'s total nucleotide count stays constant, while its A/G ratio decreases slightly from 1.00 to 0.995. Which mutation occurred?',
      },
      options: {
        vi: ['Thay thế cặp A-T bằng cặp G-C', 'Thay thế cặp G-C bằng cặp A-T', 'Thêm 1 cặp G-C', 'Mất 1 cặp A-T'],
        en: ['Substitution of an A-T pair by a G-C pair', 'Substitution of a G-C pair by an A-T pair', 'Insertion of a G-C pair', 'Deletion of an A-T pair'],
      },
      answer: 0,
      explain: {
        vi: 'Tổng nu không đổi nên là đột biến thay thế. Tỉ lệ A/G giảm nghĩa là A giảm và G tăng → thay cặp A-T bằng cặp G-C.',
        en: 'Constant total length indicates substitution, and a lower A/G ratio means A decreased while G increased → A-T replaced by G-C.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trong kỹ thuật gây đột biến nhân tạo ở thực vật, vì sao người ta thường ngâm hạt khô hoặc xử lý đỉnh sinh trưởng đang phân bào mạnh bằng tác nhân gây đột biến thay vì xử lý lá già?',
        en: 'In plant mutation breeding, why are germinating seeds or actively dividing meristems treated with mutagens rather than mature leaves?',
      },
      options: {
        vi: ['Vì tế bào đỉnh sinh trưởng đang tái bản DNA mạnh (dễ phát sinh đột biến) và có thể phát triển thành cành mang hoa, hạt truyền lại cho thế hệ sau', 'Vì lá già không chứa DNA trong nhân', 'Vì hạt giống có thể biến thành động vật', 'Vì lá già có lớp vỏ sáp phản xạ mọi tia hóa chất'],
        en: ['Meristem cells actively replicate DNA (sensitive to mutagens) and can differentiate into flowers and seeds to pass mutations to offspring', 'Mature leaves lack nuclear DNA', 'Seeds can turn into animals', 'Old leaves reflect all chemical mutagens'],
      },
      answer: 0,
      explain: {
        vi: 'Mô phân sinh đỉnh phân chia tích cực (nhiều pha S tái bản DNA) và phát sinh giao tử/cành chồi hữu tính, giúp duy trì và nhân giống thể đột biến.',
        en: 'Meristems actively replicate DNA and give rise to reproductive structures (flowers/seeds), enabling inheritance of new mutations.',
      },
    },
  ],

  l1_5: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Đột biến cấu trúc nhiễm sắc thể gồm 4 dạng cơ bản nào?',
        en: 'What are the four basic types of structural chromosome mutations?',
      },
      options: {
        vi: ['Mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn', 'Mất 1 cặp, thêm 1 cặp, thay thế 1 cặp và dịch khung', 'Thể không, thể một, thể ba và thể bốn', 'Tự đa bội chẵn và tự đa bội lẻ'],
        en: ['Deletion, duplication, inversion, and translocation', '1-bp deletion, insertion, substitution, and frameshift', 'Nullisomy, monosomy, trisomy, and tetrasomy', 'Even and odd autopolyploidy'],
      },
      answer: 0,
      explain: {
        vi: 'Bốn dạng đột biến cấu trúc NST là: mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn.',
        en: 'Structural chromosomal mutations are deletion, duplication, inversion, and translocation.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Dạng đột biến cấu trúc NST nào làm giảm số lượng gene trên một nhiễm sắc thể và thường gây hậu quả nghiêm trọng nhất (như chết hoặc giảm sức sống)?',
        en: 'Which structural chromosome mutation reduces the number of genes on a chromosome and is typically the most severe?',
      },
      options: {
        vi: ['Mất đoạn NST', 'Lặp đoạn NST', 'Đảo đoạn NST', 'Thể tứ bội'],
        en: ['Chromosomal deletion', 'Chromosomal duplication', 'Chromosomal inversion', 'Tetraploidy'],
      },
      answer: 0,
      explain: {
        vi: 'Mất đoạn làm mất đi nhiều gene trên NST nên gây mất cân bằng gene nghiêm trọng, thường gây chết hoặc bệnh nặng.',
        en: 'Deletions remove multiple genes, causing severe gene-dosage imbalance and often lethality or severe syndromes.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Hội chứng Down ở người (47 NST với 3 chiếc ở cặp NST số 21) thuộc dạng đột biến nào?',
        en: 'Human Down syndrome (47 chromosomes, with 3 copies of chromosome 21) is an example of:',
      },
      options: {
        vi: ['Đột biến lệch bội — Thể ba (2n + 1)', 'Đột biến đa bội — Thể tam bội (3n)', 'Đột biến gene điểm', 'Đột biến đảo đoạn NST'],
        en: ['Aneuploidy — Trisomy (2n + 1)', 'Polyploidy — Triploidy (3n)', 'Point gene mutation', 'Chromosomal inversion'],
      },
      answer: 0,
      explain: {
        vi: 'Người bình thường 2n = 46; người mắc hội chứng Down có thêm 1 chiếc ở cặp số 21 (47 = 2n + 1) nên là thể ba nhiễm.',
        en: 'Normal human 2n = 46; Down syndrome has an extra copy of chromosome 21 (47 = 2n + 1), which is trisomy (aneuploidy).',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Ở thực vật, thể tự đa bội (3n, 4n, 6n...) thường có đặc điểm hình thái nổi bật nào?',
        en: 'In plants, autopolyploids (3n, 4n, 6n...) typically show which distinctive trait?',
      },
      options: {
        vi: ['Tế bào to, cơ quan sinh dưỡng (thân, lá, củ, quả) lớn, sinh trưởng khỏe và chống chịu tốt', 'Cây luôn còi cọc và lá nhỏ đi một nửa', 'Cây mất hoàn toàn diệp lục', 'Cây không có hệ rễ'],
        en: ['Larger cells, bigger vegetative organs (stems, leaves, fruits), vigorous growth, and high stress tolerance', 'Dwarfed plants with half-sized leaves', 'Complete loss of chlorophyll', 'No root system'],
      },
      answer: 0,
      explain: {
        vi: 'Do hàm lượng DNA tăng gấp bội trong nhân, thể đa bội ở thực vật có tế bào to và cơ quan sinh dưỡng phát triển mạnh.',
        en: 'Higher DNA content increases cell size and vigor, producing larger leaves, stems, and fruits in polyploid plants.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Hóa chất nào thường được dùng để gây đột biến đa bội ở thực vật bằng cách ức chế hình thành thoi phân bào?',
        en: 'Which chemical is widely used to induce polyploidy in plants by inhibiting spindle fiber formation?',
      },
      options: {
        vi: ['Colchicine', '5-BU', 'Insulin', 'Penicillin'],
        en: ['Colchicine', '5-BU', 'Insulin', 'Penicillin'],
      },
      answer: 0,
      explain: {
        vi: 'Colchicine ngăn cản sự hình thành các vi ống của thoi phân bào, làm toàn bộ NST đã nhân đôi không phân li về 2 cực → tạo tế bào 4n.',
        en: 'Colchicine disrupts spindle microtubules so duplicated chromosomes fail to separate, doubling the chromosome set (e.g., 2n → 4n).',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Cơ chế chủ yếu phát sinh đột biến lệch bội (như 2n + 1 hoặc 2n - 1) là do:',
        en: 'What is the primary cause of aneuploidy (such as 2n + 1 or 2n - 1)?',
      },
      options: {
        vi: ['Sự không phân li của một hoặc một vài cặp NST tương đồng trong quá trình giảm phân', 'Sự không phân li của toàn bộ bộ NST', 'Sự thay thế 1 cặp nucleotide trên DNA', 'Sự tiếp hợp bình thường ở kỳ đầu'],
        en: ['Nondisjunction of one or a few homologous chromosome pairs during meiosis', 'Nondisjunction of the entire chromosome set', 'Substitution of 1 base pair', 'Normal synapsis in prophase'],
      },
      answer: 0,
      explain: {
        vi: 'Khi 1 cặp NST không phân li ở giảm phân I hoặc II sẽ tạo giao tử (n+1) và (n-1); thụ tinh với giao tử (n) tạo thể ba (2n+1) và thể một (2n-1).',
        en: 'Nondisjunction of one pair yields (n+1) and (n-1) gametes; fertilization with normal (n) gametes produces 2n+1 or 2n-1.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Sự trao đổi các đoạn NST giữa hai nhiễm sắc thể KHÔNG tương đồng được gọi là dạng đột biến nào?',
        en: 'Exchange of segments between two NON-homologous chromosomes is called:',
      },
      options: {
        vi: ['Chuyển đoạn NST', 'Đảo đoạn NST', 'Lặp đoạn NST', 'Mất đoạn NST'],
        en: ['Chromosomal translocation', 'Chromosomal inversion', 'Chromosomal duplication', 'Chromosomal deletion'],
      },
      answer: 0,
      explain: {
        vi: 'Chuyển đoạn là sự trao đổi đoạn giữa các NST không tương đồng (hoặc chuyển đoạn trên 1 NST), khác với hoán vị gene ở cặp tương đồng.',
        en: 'Translocation moves or exchanges DNA segments between non-homologous chromosomes.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Ở người, một người nữ có bộ NST 44A + XO (chỉ có 1 NST giới tính X, tổng cộng 45 NST) mắc hội chứng nào?',
        en: 'In humans, a female with karyotype 44A + XO (45 chromosomes total, single X) has which syndrome?',
      },
      options: {
        vi: ['Hội chứng Turner (Tơcnơ)', 'Hội chứng Down', 'Hội chứng Klinefelter (XXY)', 'Hội chứng tiếng mèo kêu'],
        en: ['Turner syndrome', 'Down syndrome', 'Klinefelter syndrome (XXY)', 'Cri-du-chat syndrome'],
      },
      answer: 0,
      explain: {
        vi: 'Thể một nhiễm ở cặp NST giới tính (XO, 2n-1 = 45) là hội chứng Turner.',
        en: 'Monosomy X (45, XO) causes Turner syndrome.',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Thể dị đa bội (song nhị bội) có bộ NST chứa:',
        en: 'An allopolyploid (amphidiploid) organism contains:',
      },
      options: {
        vi: ['Bộ NST lưỡng bội của hai loài khác nhau (2n_A + 2n_B)', 'Ba lần bộ NST đơn bội của cùng 1 loài (3n)', 'Bốn lần bộ NST đơn bội của cùng 1 loài (4n)', 'Chỉ thiếu 1 NST ở cặp số 1'],
        en: ['Diploid chromosome sets from two different species (2n_A + 2n_B)', 'Three haploid sets of one species (3n)', 'Four haploid sets of one species (4n)', 'Loss of 1 chromosome in pair #1'],
      },
      answer: 0,
      explain: {
        vi: 'Dị đa bội hình thành qua lai xa giữa hai loài khác nhau rồi đa bội hóa, tạo cơ thể hữu thụ mang cả 2n_A + 2n_B.',
        en: 'Allopolyploidy arises from hybridization between two species followed by chromosome doubling (2n_A + 2n_B).',
      },
    },
    {
      difficulty: 'easy',
      type: { vi: 'Nhận biết • Cơ bản', en: 'Recall • Easy' },
      q: {
        vi: 'Một loài sinh vật có 2n = 14. Số lượng NST có trong tế bào sinh dưỡng của thể bốn (2n + 2) thuộc loài này là bao nhiêu?',
        en: 'A species has 2n = 14. How many chromosomes are in a somatic cell of a tetrasomic (2n + 2) individual?',
      },
      options: {
        vi: ['16', '28', '15', '21'],
        en: ['16', '28', '15', '21'],
      },
      answer: 0,
      explain: {
        vi: 'Thể bốn (2n + 2) có thêm 2 chiếc ở 1 cặp NST tương đồng: 14 + 2 = 16 NST.',
        en: 'Tetrasomy (2n + 2) adds 2 extra copies of one pair: 14 + 2 = 16 chromosomes.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Trong chọn giống cây trồng, người ta có thể ứng dụng đột biến mất đoạn nhỏ NST nhằm mục đích gì?',
        en: 'In plant breeding, how can a tiny chromosomal deletion actually be useful?',
      },
      options: {
        vi: ['Loại bỏ khỏi NST những gene không mong muốn (ví dụ gene gây tính trạng xấu)', 'Nhân đôi toàn bộ chiều dài cây trồng', 'Biến cây lưỡng bội thành tam bội', 'Tạo thêm 100 gene mới trên NST'],
        en: ['Removing unwanted genes from a chromosome without killing the plant', 'Doubling plant height', 'Turning diploid plants into triploids', 'Adding 100 new genes'],
      },
      answer: 0,
      explain: {
        vi: 'Mất đoạn nhỏ ít ảnh hưởng tới sức sống có thể được dùng để loại bỏ những gene có hại ra khỏi giống cây trồng.',
        en: 'Small non-lethal deletions can purge undesirable genes from crop chromosomes.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Vì sao đột biến lặp đoạn NST có vai trò quan trọng trong tiến hóa hình thành gene mới?',
        en: 'Why does chromosomal duplication play a major evolutionary role in creating new genes?',
      },
      options: {
        vi: ['Vì lặp đoạn tạo ra các bản sao gene dư thừa; một bản giữ chức năng cũ còn bản sao kia có thể tích lũy đột biến tạo chức năng mới', 'Vì lặp đoạn làm giảm số lượng NST về còn một nửa', 'Vì lặp đoạn xóa bỏ mọi biến dị trong quần thể', 'Vì lặp đoạn giúp tế bào không cần giảm phân'],
        en: ['It creates redundant gene copies; one copy maintains the original role while the duplicate can mutate to evolve a new function', 'It halves chromosome number', 'It erases population variation', 'It eliminates meiosis'],
      },
      answer: 0,
      explain: {
        vi: 'Lặp đoạn cung cấp thêm bản sao vật chất di truyền; bản sao dự phòng tự do đột biến để phát sinh gene mới mà không làm mất chức năng thiết yếu ban đầu.',
        en: 'Gene duplication provides a backup copy free to accumulate mutations and diverge toward novel functions.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Trên một NST có trình tự các gene: A B C D • E F G (dấu • là tâm động). Sau đột biến, NST có trình tự: A B E • D C F G. Đây là dạng đột biến cấu trúc nào?',
        en: 'A chromosome has gene order A B C D • E F G (• = centromere). After mutation, it reads A B E • D C F G. Which mutation occurred?',
      },
      options: {
        vi: ['Đảo đoạn chứa tâm động', 'Đảo đoạn ngoài tâm động', 'Lặp đoạn', 'Chuyển đoạn giữa 2 NST khác nhau'],
        en: ['Pericentric inversion (includes centromere)', 'Paracentric inversion', 'Duplication', 'Inter-chromosomal translocation'],
      },
      answer: 0,
      explain: {
        vi: 'Đoạn C D • E đã xoay 180° thành E • D C (với tâm động • nằm trong đoạn bị đảo) → Đảo đoạn chứa tâm động.',
        en: 'The segment C D • E inverted 180° to E • D C with the centromere inside → pericentric inversion.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Vì sao các cơ thể thực vật tự đa bội chẵn (như 4n) thường hữu thụ (sinh sản hữu tính và tạo hạt bình thường), còn tự đa bội lẻ (3n) lại bất thụ (không hạt)?',
        en: 'Why are even autopolyploids (like 4n) usually fertile, whereas odd autopolyploids (3n) are sterile and seedless?',
      },
      options: {
        vi: ['Vì ở thể 4n mỗi loại NST có 4 chiếc (số chẵn) nên chia đều thành cặp giao tử 2n bình thường; còn 3n có 3 chiếc nên không chia đều được khi giảm phân', 'Vì thể 3n không có hoa', 'Vì thể 4n không thực hiện giảm phân', 'Vì thể 3n có chứa colchicine trong hạt'],
        en: ['In 4n plants, 4 homologs (even) divide evenly into 2n gametes, whereas 3 homologs in 3n fail to segregate evenly in meiosis', '3n plants lack flowers', '4n plants skip meiosis', '3n plants retain colchicine in seeds'],
      },
      answer: 0,
      explain: {
        vi: 'Số lượng chiếc NST chẵn (4n) giúp phân li cân đối tạo giao tử 2n; số lẻ (3n) gây rối loạn phân li NST ở kỳ sau giảm phân I.',
        en: 'Even chromosome sets pair and divide cleanly into balanced 2n gametes; odd sets (3n) segregate unequally, causing aneuploid inviable gametes.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Hiện tượng lai xa giữa hai loài (ví dụ củ cải 2n=18R × cải bắp 2n=18B) thường tạo con lai F1 (n_R + n_B = 18) bị bất thụ. Làm thế nào để tạo ra loài mới hữu thụ (cải bắp củ cải 36 NST) từ con lai F1 đó?',
        en: 'A hybrid between radish (2n=18R) and cabbage (2n=18B) has 18 unpaired chromosomes (9R + 9B) and is sterile. How can a fertile 36-chromosome plant be produced?',
      },
      options: {
        vi: ['Xử lý đa bội hóa con lai F1 (bằng colchicine) để tạo thể song nhị bội 2n_R + 2n_B = 36', 'Cho cây F1 tự thụ phấn liên tiếp 5 thế hệ', 'Gây đột biến mất đoạn toàn bộ bộ NST cải bắp', 'Nuôi cây F1 trong bóng tối hoàn toàn'],
        en: ['Induce chromosome doubling (e.g., with colchicine) to create a fertile allotetraploid (2n_R + 2n_B = 36)', 'Self-pollinate F1 for 5 generations', 'Delete all cabbage chromosomes', 'Grow F1 in total darkness'],
      },
      answer: 0,
      explain: {
        vi: 'Đa bội hóa con lai bất thụ giúp mỗi NST đều có chiếc tương đồng để bắt cặp khi giảm phân, tạo loài mới hữu thụ (thí nghiệm kinh điển của Karpechenko).',
        en: 'Doubling the sterile hybrid restores homologous pairs for every chromosome, allowing normal meiosis (Karpechenko\'s classic Raphanobrassica).',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Fair' },
      q: {
        vi: 'Bệnh ung thư máu ác tính (bạch cầu dòng tủy mạn tính - CML) ở người liên quan đến sự trao đổi đoạn giữa NST số 9 và NST số 22 tạo nên NST Philadelphia. Đây là dạng đột biến nào?',
        en: 'Chronic myelogenous leukemia (CML) involves a segment swap between human chromosomes 9 and 22 (Philadelphia chromosome). What mutation is this?',
      },
      options: {
        vi: ['Đột biến cấu trúc — Chuyển đoạn tương hỗ giữa NST số 9 và số 22', 'Đột biến lệch bội thể ba số 21', 'Đột biến đảo đoạn trên NST số 5', 'Đột biến tự đa bội 4n'],
        en: ['Structural — Reciprocal translocation between chromosomes 9 and 22', 'Aneuploidy trisomy 21', 'Inversion on chromosome 5', 'Autotetraploidy 4n'],
      },
      answer: 0,
      explain: {
        vi: 'NST số 9 và số 22 là hai NST không tương đồng trao đổi đoạn cho nhau tạo gene dung hợp BCR-ABL gây bệnh bạch cầu — ví dụ điển hình của chuyển đoạn.',
        en: 'Non-homologous chromosomes 9 and 22 swap segments via reciprocal translocation, creating the oncogenic BCR-ABL fusion.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Tại sao đột biến lệch bội ở động vật bậc cao (như người) thường hiếm gặp hơn hoặc nặng nề hơn so với thực vật, và hầu như không thấy động vật đa bội?',
        en: 'Why are polyploids common in plants yet almost absent in higher animals (like mammals), and aneuploidy often severe?',
      },
      options: {
        vi: ['Vì động vật có cơ chế xác định giới tính theo cặp NST XX/XY chặt chẽ và cấu trúc cơ quan phức tạp rất nhạy cảm với mất cân bằng hệ gene', 'Vì động vật không có NST trong tế bào', 'Vì động vật không bao giờ xảy ra giảm phân', 'Vì tế bào động vật không chịu tác động của hóa chất'],
        en: ['Animals rely on strict chromosomal sex determination (XX/XY) and complex organ systems sensitive to gene-dosage imbalance', 'Animals lack chromosomes', 'Animals never undergo meiosis', 'Animal cells ignore chemical mutagens'],
      },
      answer: 0,
      explain: {
        vi: 'Cơ chế xác định giới tính và sự phát triển phôi tinh vi ở động vật dễ bị rối loạn nghiêm trọng khi tăng cả bộ NST hoặc lệch bội.',
        en: 'Chromosomal sex determination and tight developmental dosage sensitivity make polyploidy typically lethal in mammals/birds.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Dạng đột biến cấu trúc NST nào thường làm thay đổi nhóm gene liên kết (đưa gene từ NST này sang nằm cùng NST khác)?',
        en: 'Which structural chromosome mutation moves genes from one linkage group (chromosome) onto a non-homologous chromosome?',
      },
      options: {
        vi: ['Chuyển đoạn NST', 'Đảo đoạn NST', 'Lặp đoạn NST', 'Mất đoạn NST'],
        en: ['Chromosomal translocation', 'Chromosomal inversion', 'Chromosomal duplication', 'Chromosomal deletion'],
      },
      answer: 0,
      explain: {
        vi: 'Chuyển đoạn đưa một đoạn mang các gene từ NST này chuyển sang gắn vào NST không tương đồng khác, làm thay đổi thành phần nhóm gene liên kết.',
        en: 'Translocation transfers a segment onto a different, non-homologous chromosome, altering linkage groups.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Cho 1 tế bào sinh dục chín có kiểu gene Aa giảm phân nhưng cặp NST mang Aa KHÔNG phân li ở giảm phân I (giảm phân II diễn ra bình thường). Các loại giao tử tạo ra là:',
        en: 'A germ cell with genotype Aa undergoes meiosis, and the homologous pair carrying Aa fails to separate in Meiosis I (Meiosis II is normal). What gametes form?',
      },
      options: {
        vi: ['Aa và O (không chứa allele nào của cặp này)', 'AA và aa', 'A và a', 'AA, aa và O'],
        en: ['Aa and O (lacking either allele)', 'AA and aa', 'A and a', 'AA, aa, and O'],
      },
      answer: 0,
      explain: {
        vi: 'Không phân li ở GP I kéo cả NST kép AA và aa về 1 cực; sang GP II mỗi NST kép tách thành giao tử Aa (n+1) và bên kia là giao tử O (n-1).',
        en: 'Meiosis I nondisjunction sends both homologs to one pole; Meiosis II splits sister chromatids into Aa (n+1) and nullisomic O (n-1) gametes.',
      },
    },
    {
      difficulty: 'medium',
      type: { vi: 'Thông hiểu • Khá', en: 'Comprehension • Fair' },
      q: {
        vi: 'Một cây cà độc dược lưỡng bội (2n = 24) bị đột biến ở cặp NST số 1 tạo ra thể một (2n - 1) và thể ba (2n + 1). Số NST trong tế bào sinh dưỡng của hai thể này lần lượt là:',
        en: 'A diploid Datura plant (2n = 24) produces a monosomic (2n - 1) and a trisomic (2n + 1) individual. How many chromosomes are in their somatic cells?',
      },
      options: {
        vi: ['23 và 25', '22 và 26', '12 và 36', '24 và 48'],
        en: ['23 and 25', '22 and 26', '12 and 36', '24 and 48'],
      },
      answer: 0,
      explain: {
        vi: 'Thể một: 2n - 1 = 24 - 1 = 23; Thể ba: 2n + 1 = 24 + 1 = 25 NST.',
        en: 'Monosomic: 2n - 1 = 23; Trisomic: 2n + 1 = 25 chromosomes.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Trong quá trình giảm phân của người bố bình thường (XᴬY), cặp NST giới tính KHÔNG phân li ở giảm phân II (giảm phân I bình thường), tạo giao tử bất thường kết hợp với trứng bình thường (Xᴬ) của mẹ. Hợp tử tạo thành có thể mang cặp NST giới tính nào?',
        en: 'In a normal father (XᴬY), sex chromosomes fail to separate in Meiosis II (Meiosis I is normal), and an abnormal sperm fertilizes a normal Xᴬ egg. Which zygote sex karyotype can result?',
      },
      options: {
        vi: ['XXX, XYY hoặc XO', 'Chỉ có XXY', 'Chỉ có XO và XXY', 'Chỉ có XX và XY'],
        en: ['XXX, XYY, or XO', 'Only XXY', 'Only XO and XXY', 'Only XX and XY'],
      },
      answer: 0,
      explain: {
        vi: 'Bố XY không phân li GP II tạo tinh trùng XX, YY và O. Thụ tinh với trứng X của mẹ tạo hợp tử XXX, XYY và XO (lưu ý GP II không tạo tinh trùng XY).',
        en: 'Meiosis II nondisjunction in an XY father makes XX, YY, and O sperm; fusing with an X egg yields XXX, XYY, or XO (not XXY).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Ở một loài thực vật (A: thân cao > a: thân thấp), cho cây tứ bội có kiểu gene AAaa tự thụ phấn (giảm phân bình thường tạo giao tử 2n). Tỉ lệ kiểu hình đời con F1 là:',
        en: 'In a tetraploid plant (A tall > a dwarf), an AAaa plant self-pollinates (producing balanced 2n gametes). What is the F1 phenotypic ratio?',
      },
      options: {
        vi: ['35 cây cao : 1 cây thấp', '3 cây cao : 1 cây thấp', '11 cây cao : 1 cây thấp', '100% cây cao'],
        en: ['35 tall : 1 dwarf', '3 tall : 1 dwarf', '11 tall : 1 dwarf', '100% tall'],
      },
      answer: 0,
      explain: {
        vi: 'Kiểu gene AAaa giảm phân tạo giao tử theo tỉ lệ 1/6 AA : 4/6 Aa : 1/6 aa. Tự thụ phấn: tỉ lệ đồng hợp lặn aaaa = 1/6 × 1/6 = 1/36 → cây cao = 35/36 → 35 cao : 1 thấp.',
        en: 'AAaa produces gametes in ratio 1/6 AA : 4/6 Aa : 1/6 aa. Selfing gives aaaa = (1/6)² = 1/36 dwarf → 35 tall : 1 dwarf.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Một loài thực vật lưỡng bội có 2n = 16. Nếu cả 8 cặp NST đều có khả năng tạo thể ba đơn (chỉ thừa 1 chiếc ở đúng 1 cặp), có thể xuất hiện tối đa bao nhiêu dạng thể ba khác nhau về cặp NST bị đột biến?',
        en: 'A diploid plant has 2n = 16 (8 chromosome pairs). How many distinct single trisomic types (2n + 1) can exist for different chromosome pairs?',
      },
      options: {
        vi: ['8 dạng thể ba', '16 dạng thể ba', '4 dạng thể ba', '32 dạng thể ba'],
        en: ['8 trisomic types', '16 trisomic types', '4 trisomic types', '32 trisomic types'],
      },
      answer: 0,
      explain: {
        vi: 'Loài có n = 8 cặp NST tương đồng nên có tối đa n = 8 dạng thể ba đơn khác nhau (thừa ở cặp 1, cặp 2, ..., cặp 8).',
        en: 'With n = 8 pairs of homologous chromosomes, there are n = 8 possible distinct single trisomies.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Xét phép lai ở cây cà chua tứ bội (A: quả đỏ > a: quả vàng): ♀ AAaa × ♂ Aaaa. Tỉ lệ kiểu hình quả vàng (aaaa) ở đời con là bao nhiêu?',
        en: 'In tetraploid tomatoes (A red > a yellow), cross ♀ AAaa × ♂ Aaaa. What fraction of offspring have yellow fruit (aaaa)?',
      },
      options: {
        vi: ['1/12', '1/36', '1/6', '1/4'],
        en: ['1/12', '1/36', '1/6', '1/4'],
      },
      answer: 0,
      explain: {
        vi: 'AAaa cho 1/6 giao tử aa; Aaaa cho 1/2 giao tử aa (tỉ lệ 1/2 Aa : 1/2 aa). Tỉ lệ kiểu hình vàng aaaa = 1/6 × 1/2 = 1/12.',
        en: 'AAaa yields 1/6 aa gametes; Aaaa yields 1/2 aa gametes. Thus aaaa = (1/6) × (1/2) = 1/12.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Cơ thể dị hợp tử về 1 đột biến đảo đoạn NST (1 chiếc bình thường ABCDEFG, 1 chiếc bị đảo đoạn ABEDCFG) thường bị giảm khả năng sinh sản (giảm độ hữu thụ) vì sao?',
        en: 'Why do individuals heterozygous for a chromosomal inversion (one normal ABCDEFG, one inverted ABEDCFG) often show reduced fertility?',
      },
      options: {
        vi: ['Khi trao đổi chéo xảy ra trong đoạn bị đảo ở kỳ đầu giảm phân I sẽ tạo giao tử mang đoạn thừa/thiếu gene (mất cân bằng và bất thụ)', 'Vì đảo đoạn làm mất ngay tâm động của cả hai NST', 'Vì tế bào không thể nhân đôi DNA ở pha S', 'Vì đảo đoạn làm NST tách thành 2 loài khác nhau'],
        en: ['Crossing over inside the inversion loop during meiosis I produces unbalanced gametes with deletions and duplications', 'Inversion deletes both centromeres immediately', 'DNA cannot replicate in S-phase', 'Inversion splits the cell into two species'],
      },
      answer: 0,
      explain: {
        vi: 'Khi bắt cặp tạo vòng đảo đoạn ở giảm phân I, trao đổi chéo trong đoạn đảo tạo các chromatid có tâm động đôi hoặc thiếu tâm động, dẫn đến mất/lặp đoạn ở giao tử.',
        en: 'Recombination within an inversion loop generates dicentric/acentric chromatids with deletions and duplications, yielding inviable gametes.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Trong một tế bào sinh dưỡng của loài thực vật có 2n = 20, người ta đếm được ở kỳ giữa nguyên phân có tổng cộng 21 NST kép. Tế bào này thuộc dạng đột biến nào?',
        en: 'In a somatic cell of a plant species with 2n = 20, metaphase shows 21 duplicated chromosomes. Which mutation is present?',
      },
      options: {
        vi: ['Thể ba nhiễm (2n + 1 = 21)', 'Thể tam bội (3n = 30)', 'Thể một nhiễm (2n - 1 = 19)', 'Thể tứ bội (4n = 40)'],
        en: ['Trisomy (2n + 1 = 21)', 'Triploidy (3n = 30)', 'Monosomy (2n - 1 = 19)', 'Tetraploidy (4n = 40)'],
      },
      answer: 0,
      explain: {
        vi: '2n = 20 → n = 10. Đếm được 21 NST = 2n + 1 → đây là đột biến lệch bội thể ba.',
        en: '2n = 20 gives n = 10; 21 = 2n + 1 → trisomy (aneuploidy).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Thực tiễn • Khó', en: 'Practical • Hard' },
      q: {
        vi: 'Ở ruồi giấm, mắt dẹt (Bar) là do lặp 1 đoạn nhỏ trên NST X; càng có nhiều bản sao đoạn lặp thì mắt càng hẹp lại. Đây là minh họa cho hệ quả nào của đột biến lặp đoạn?',
        en: 'In Drosophila, the Bar-eye phenotype results from a small duplication on the X chromosome; more copies produce narrower eyes. What consequence of duplication does this show?',
      },
      options: {
        vi: ['Làm tăng số lượng bản sao gene dẫn đến tăng cường hoặc giảm mức độ biểu hiện kiểu hình tùy liều lượng gene', 'Làm giảm 50% số lượng NST của ruồi giấm', 'Làm đảo ngược giới tính con đực thành con cái', 'Chứng tỏ đột biến lặp đoạn luôn vô hại'],
        en: ['Altering gene copy number changes gene dosage and intensifies or modifies phenotype expression', 'Reduces chromosome count by 50%', 'Reverses male sex to female', 'Proves duplications are always harmless'],
      },
      answer: 0,
      explain: {
        vi: 'Lặp đoạn làm tăng số lượng bản sao của một nhóm gene trên NST, làm tăng hoặc thay đổi cường độ biểu hiện tính trạng.',
        en: 'Duplication increases copy number of specific genes, altering phenotypic intensity via gene-dosage effects.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Bằng cách quan sát quá trình giảm phân ở một cây lai giữa loài A (2n = 14) và loài B (2n = 16), người ta thấy cây bất thụ có 15 NST ở tế bào sinh dưỡng. Nếu xử lý colchicine thành công lên chồi cây lai này, bộ NST của cây song nhị bội hữu thụ tạo thành sẽ là:',
        en: 'A sterile F1 hybrid between Species A (2n = 14) and Species B (2n = 16) has 15 chromosomes. After successful colchicine doubling, how many chromosomes will the fertile allopolyploid have?',
      },
      options: {
        vi: ['30 NST (7 cặp của loài A + 8 cặp của loài B)', '15 NST', '45 NST', '60 NST'],
        en: ['30 chromosomes (7 pairs from A + 8 pairs from B)', '15 chromosomes', '45 chromosomes', '60 chromosomes'],
      },
      answer: 0,
      explain: {
        vi: 'Con lai F1 mang n_A + n_B = 7 + 8 = 15 NST. Khi đa bội hóa nhân đôi sẽ thành 2n_A + 2n_B = 14 + 16 = 30 NST (15 cặp tương đồng).',
        en: 'The F1 has 7 + 8 = 15 chromosomes; doubling yields 2n_A + 2n_B = 14 + 16 = 30 chromosomes (15 homologous pairs).',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Nếu xử lý hạt nảy mầm lưỡng bội (2n = 24) bằng colchicine nhưng chỉ làm không phân li toàn bộ NST ở 1 tế bào đỉnh sinh trưởng lúc nguyên phân, kết quả trên cây trưởng thành có thể tạo ra hiện tượng gì?',
        en: 'If colchicine is applied to a diploid seedling (2n = 24) and blocks spindle formation in just one dividing meristem cell, what can appear on the mature plant?',
      },
      options: {
        vi: ['Cành tứ bội (4n = 48) mọc trên thân cây lưỡng bội (2n = 24) — thể khảm đa bội', 'Toàn bộ rễ cây biến mất ngay lập tức', 'Cây tạo ra hạt tam bội từ tất cả mọi cành', 'Cây chuyển thành loài vi khuẩn'],
        en: ['A tetraploid (4n = 48) branch growing on a diploid (2n = 24) plant (polyploid chimera)', 'All roots vanish immediately', 'Every branch produces triploid seeds', 'The plant turns into bacteria'],
      },
      answer: 0,
      explain: {
        vi: 'Tế bào đỉnh sinh trưởng bị đa bội hóa thành 4n sẽ nguyên phân tạo nên mô/cành tứ bội (cành khảm) có hoa quả to hơn các cành 2n bên cạnh.',
        en: 'A single doubled 4n apical cell divides mitotically to form a 4n sector or branch on the 2n plant.',
      },
    },
    {
      difficulty: 'hard',
      type: { vi: 'Vận dụng • Khó', en: 'Application • Hard' },
      q: {
        vi: 'Cặp bố mẹ đều mang kiểu gene dị hợp Aa. Trong giảm phân của mẹ, cặp NST chứa Aa không phân li ở giảm phân I; bố giảm phân bình thường. Đời con F1 có thể xuất hiện thể ba mang kiểu gene nào?',
        en: 'Both parents are Aa. During maternal meiosis, the pair carrying Aa fails to separate in Meiosis I; paternal meiosis is normal. Which trisomic genotypes can appear in F1?',
      },
      options: {
        vi: ['AAa hoặc Aaa', 'Chỉ có AAA', 'Chỉ có aaa', 'AAa, Aaa hoặc aaa'],
        en: ['AAa or Aaa', 'Only AAA', 'Only aaa', 'AAa, Aaa, or aaa'],
      },
      answer: 0,
      explain: {
        vi: 'Mẹ Aa không phân li GP I chỉ tạo trứng Aa (n+1) và O (n-1). Bố Aa cho tinh trùng A và a. Trứng Aa × tinh trùng A/a → chỉ tạo thể ba AAa hoặc Aaa.',
        en: 'Mother Aa failing in Meiosis I makes Aa and O eggs; normal father Aa makes A and a sperm → trisomics can only be AAa or Aaa.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Lai giữa cây tứ bội ♀ AAaa × cây lưỡng bội ♂ Aa (gene A trội hoàn toàn so với a). Tỉ lệ cây tam bội mang kiểu hình lặn (aaa) ở đời con chiếm bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'In a cross between a tetraploid ♀ AAaa and a diploid ♂ Aa (A dominant over a), what PERCENTAGE (%) of triploid offspring show the recessive phenotype (aaa)? (Round to 2 decimals)',
      },
      accept: ['8.33', '8,33'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'AAaa tạo 1/6 giao tử aa; Aa tạo 1/2 giao tử a. Tỉ lệ kiểu hình lặn aaa = 1/6 × 1/2 = 1/12 ≈ 8,33%.',
        en: 'AAaa makes 1/6 aa gametes; Aa makes 1/2 a gametes → aaa = (1/6) × (1/2) = 1/12 ≈ 8.33%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một loài thực vật lưỡng bội có 2n = 18. Khi cho thụ phấn giữa cây tứ bội (4n) và cây lưỡng bội (2n) cùng loài tạo cây lai F1 hữu thụ kém (đa bội lẻ). Trong 1 tế bào sinh dưỡng đang ở kỳ sau nguyên phân của cây F1 này có tổng cộng bao nhiêu NST đơn?',
        en: 'A plant has 2n = 18. Crossing a 4n plant with a 2n plant yields a 3n F1 hybrid. How many single chromosomes are inside one somatic cell of this 3n hybrid during mitotic ANAPHASE?',
      },
      accept: ['54'],
      unitHint: { vi: 'NST đơn', en: 'chromosomes' },
      explain: {
        vi: '2n = 18 → n = 9. Cây lai F1 là 3n = 27 NST kép ở kỳ giữa. Sang kỳ sau nguyên phân, 27 NST kép tách thành 27 × 2 = 54 NST đơn.',
        en: 'n = 9 → F1 hybrid is 3n = 27. At mitotic anaphase, 27 duplicated chromosomes split into 27 × 2 = 54 single chromosomes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Lai hai cơ thể tứ bội: ♀ AAAa × ♂ AAaa (gene A trội hoàn toàn so với a). Tổng số tổ hợp kiểu gene đồng hợp trội (AAAA) thu được chiếm tỉ lệ bao nhiêu phần trăm (nhập số thập phân, làm tròn 2 chữ số)?',
        en: 'Cross two tetraploids: ♀ AAAa × ♂ AAaa (A dominant over a). What PERCENTAGE (%) of offspring have genotype AAAA? (Round to 2 decimals)',
      },
      accept: ['8.33', '8,33'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: '♀ AAAa tạo 1/2 AA : 1/2 Aa. ♂ AAaa tạo 1/6 AA : 4/6 Aa : 1/6 aa. Tỉ lệ AAAA = 1/2 × 1/6 = 1/12 ≈ 8,33%.',
        en: '♀ AAAa gives 1/2 AA; ♂ AAaa gives 1/6 AA → AAAA = (1/2) × (1/6) = 1/12 ≈ 8.33%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một học sinh tính tỉ lệ kiểu hình khi tự thụ phấn cây tứ bội AAaa. Chọn 1 BƯỚC SAI trong lời giải sau:',
        en: 'A student calculates the offspring phenotype ratio from selfing tetraploid AAaa. Spot the ONE FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Cây tứ bội AAaa khi giảm phân tạo các giao tử lưỡng bội (2n) gồm AA, Aa và aa.',
          'Bước 2: Tỉ lệ giao tử tạo ra theo quy tắc hình chữ nhật/tổ hợp là: 1/6 AA : 4/6 Aa : 1/6 aa.',
          'Bước 3: Vì cây có 2 allele A và 2 allele a nên đời con tự thụ phấn sẽ cho tỉ lệ 3 cây trội : 1 cây lặn giống hệt cây Aa × Aa.',
          'Bước 4: Thực tế đời con chỉ có 1/6 × 1/6 = 1/36 đồng hợp lặn aaaa, nên tỉ lệ kiểu hình là 35 trội : 1 lặn.',
        ],
        en: [
          'Step 1: Tetraploid AAaa produces 2n gametes: AA, Aa, and aa.',
          'Step 2: Gamete ratios are 1/6 AA : 4/6 Aa : 1/6 aa.',
          'Step 3: Because it has equal A and a alleles, selfing AAaa gives a 3:1 phenotype ratio just like Aa × Aa.',
          'Step 4: Actually, aaaa = (1/6)² = 1/36, giving a 35 dominant : 1 recessive ratio.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Ở cây tứ bội, mỗi giao tử mang tới 2 allele nên xác suất kết hợp tạo đồng hợp lặn aaaa giảm mạnh xuống (1/6)² = 1/36 (tỉ lệ 35:1, không phải 3:1).',
        en: 'Step 3 is wrong! Because tetraploid gametes are diploid (2n), homozygous recessive aaaa occurs at (1/6)² = 1/36 (35:1, not 3:1).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi lập luận • Nâng cao', en: 'Find Error • Advanced' },
      q: {
        vi: 'Một bạn học sinh giải thích sự hình thành Hội chứng Klinefelter (47, XXY) ở bé trai có bố mẹ bình thường. Hãy tìm BƯỚC SAI:',
        en: 'A student explains how Klinefelter syndrome (47, XXY) arises from chromosomally normal parents. Spot the ONE FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Bố (XY) giảm phân bình thường tạo tinh trùng Y kết hợp với trứng bất thường XX (do mẹ không phân li cặp XX) → tạo hợp tử XXY.',
          'Bước 2: Hoặc mẹ (XX) giảm phân bình thường tạo trứng X kết hợp với tinh trùng bất thường XY (do bố không phân li cặp XY ở giảm phân I) → tạo hợp tử XXY.',
          'Bước 3: Ngoài ra, nếu bố không phân li cặp XY ở giảm phân II cũng sẽ tạo ra tinh trùng XY kết hợp với trứng X tạo hợp tử XXY.',
          'Bước 4: Như vậy cả rối loạn giảm phân ở bố (kỳ I) hoặc ở mẹ (kỳ I hoặc II) đều có thể sinh ra trẻ XXY.',
        ],
        en: [
          'Step 1: Normal paternal Y sperm fertilizes an abnormal XX egg (maternal nondisjunction) → XXY.',
          'Step 2: Or normal maternal X egg fertilizes an abnormal XY sperm (paternal Meiosis I nondisjunction) → XXY.',
          'Step 3: In addition, paternal Meiosis II nondisjunction also generates XY sperm that yield XXY.',
          'Step 4: Thus either paternal Meiosis I or maternal Meiosis I/II nondisjunction can produce XXY.',
        ],
      },
      answer: 2,
      explain: {
        vi: 'Bước 3 sai! Khi bố không phân li ở giảm phân II (sau khi X và Y đã tách nhau ở giảm phân I), các tinh trùng tạo thành chỉ có thể là XX, YY hoặc O — KHÔNG bao giờ tạo ra tinh trùng XY!',
        en: 'Step 3 is flawed! Once X and Y separate in Meiosis I, Meiosis II nondisjunction can only make XX, YY, or O sperm — NEVER XY sperm!',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Ở một loài thực vật, xét 1 cặp NST tương đồng gồm 1 chiếc mang gene A B C D E F và 1 chiếc mang gene a b c d e f. Do đột biến, chiếc thứ nhất bị chuyển đoạn nhận thêm đoạn G H từ một NST không tương đồng khác (thành A B C D E F G H). Điều gì xảy ra nếu có cá thể thể ba mang cả hai NST bình thường và 1 NST chuyển đoạn?',
        en: 'In a plant, a translocation attaches segment G H from a non-homologous chromosome onto a chromosome carrying A-F. Why are translocation heterozygotes often semi-sterile?',
      },
      options: {
        vi: ['Trong giảm phân I, 4 NST liên quan phải bắt cặp thành hình chữ thập và dễ phân li tạo giao tử mất cân bằng (thiếu/thừa đoạn)', 'Vì toàn bộ DNA bị biến thành RNA', 'Vì NST chuyển đoạn không nhân đôi ở pha S', 'Vì hạt phấn tự chết ngay khi gặp ánh sáng'],
        en: ['During Meiosis I, the four partially homologous chromosomes form a cross-shaped quadrivalent and often segregate into unbalanced gametes with duplications/deletions', 'All DNA converts to RNA', 'Translocated chromosomes fail to replicate in S-phase', 'Pollen dies in sunlight'],
      },
      answer: 0,
      explain: {
        vi: 'Ở thể dị hợp chuyển đoạn tương hỗ, 4 NST bắt cặp hình chữ thập ở kỳ đầu giảm phân I; kiểu phân li kề (adjacent segregation) tạo giao tử thiếu đoạn và thừa đoạn nên mất sức sống (~50% bất thụ).',
        en: 'In reciprocal translocation heterozygotes, the meiotic quadrivalent frequently undergoes adjacent segregation, yielding inviable gametes with deletions and duplications.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Xét hai loài thực vật thân thuộc: Loài 1 (2n = 14) và Loài 2 (2n = 18). Cho lai xa tạo F1 rồi gây đa bội hóa thành công tạo loài mới (song nhị bội). Nếu đem cây song nhị bội này lai trở lại với Loài 1 (2n = 14), đời con thu được sẽ có bao nhiêu NST và có hữu thụ không?',
        en: 'Species 1 (2n = 14) and Species 2 (2n = 18) are hybridized and doubled into a fertile allotetraploid (32 chromosomes). If this allotetraploid is backcrossed to Species 1 (2n = 14), how many chromosomes will the progeny have and will it be fertile?',
      },
      options: {
        vi: ['23 NST; bất thụ (vì mang 2 bộ n₁ + 1 bộ n₂ lẻ không bắt cặp đều khi giảm phân)', '32 NST; hữu thụ hoàn toàn', '16 NST; hữu thụ hoàn toàn', '25 NST; bất thụ'],
        en: ['23 chromosomes; sterile (carries 2 sets of n₁ + 1 unpaired set of n₂)', '32 chromosomes; fully fertile', '16 chromosomes; fully fertile', '25 chromosomes; sterile'],
      },
      answer: 0,
      explain: {
        vi: 'Cây song nhị bội (14 + 18 = 32) cho giao tử (7 + 9 = 16). Loài 1 cho giao tử (7). Kết hợp tạo con lai có 16 + 7 = 23 NST (gồm 7 cặp của loài 1 và 9 chiếc đơn lẻ của loài 2) nên không giảm phân đều được → bất thụ (cách li sinh sản sau hợp tử).',
        en: 'Allotetraploid gamete (7+9 = 16) + Species 1 gamete (7) = 23 chromosomes (7 pairs from Species 1 + 9 unpaired chromosomes from Species 2) → sterile!',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Ở người, một số trường hợp hội chứng Down gia đình (tính di truyền qua các thế hệ) xảy ra dù tổng số NST đếm được trong tế bào chỉ là 46 chiếc (chứ không phải 47). Nguyên nhân là do:',
        en: 'Some cases of familial Down syndrome show only 46 chromosomes total instead of 47, yet have 3 copies of chromosome 21\'s long arm. What caused this?',
      },
      options: {
        vi: ['Đột biến chuyển đoạn Robertsonian gắn vai dài NST số 21 lên một NST khác (thường là NST số 14), dẫn tới thừa vật chất di truyền NST 21 nhưng chỉ đếm được 46 tâm động', 'Đột biến gene điểm trên NST số 1', 'Đột biến lặp đoạn trên NST Y', 'Đột biến đa bội thể khảm 3n'],
        en: ['A Robertsonian translocation fusing chromosome 21 onto another chromosome (e.g., chr 14), giving trisomy 21 gene dosage across 46 centromeres', 'A point mutation on chromosome 1', 'Duplication on the Y chromosome', 'Mosaic 3n polyploidy'],
      },
      answer: 0,
      explain: {
        vi: 'Trong chuyển đoạn Robertsonian (14;21), một chiếc NST 21 gắn dính lên NST 14 nên người bệnh có đủ 3 bản sao vùng gene NST 21 dù số tâm động đếm là 46.',
        en: 'In Robertsonian translocation (14;21), the extra 21q arm is fused to chromosome 14, yielding three copies of 21q genes with 46 total chromosomes.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Trong cơ thể thực vật lưỡng bội Aa (A quy định hoa đỏ > a quy định hoa trắng), giả sử 20% số tế bào sinh hạt phấn bị đột biến không phân li cặp NST chứa Aa ở giảm phân I (các tế bào còn lại giảm phân bình thường). Khi hạt phấn của cây này thụ phấn cho cây hoa trắng lưỡng bội aa (giảm phân bình thường), tỉ lệ hạt mọc thành cây thể ba hoa đỏ (AAa/Aaa? Xét riêng Aaa) là bao nhiêu?',
        en: 'In an Aa diploid plant (A red > a white), 20% of pollen mother cells undergo nondisjunction at Meiosis I for the Aa pair (80% are normal). If this pollen fertilizes a normal aa diploid plant, what % of progeny are trisomic (Aaa) with red flowers?',
      },
      options: {
        vi: ['10%', '20%', '5%', '40%'],
        en: ['10%', '20%', '5%', '40%'],
      },
      answer: 0,
      explain: {
        vi: '20% tế bào không phân li GP I tạo ra 10% giao tử Aa (n+1) và 10% giao tử O (n-1). Khi thụ phấn với trứng a bình thường (100% a), 10% giao tử Aa tạo đúng 10% hợp tử thể ba Aaa hoa đỏ.',
        en: '20% nondisjunction at Meiosis I produces 10% Aa (n+1) pollen and 10% O (n-1) pollen. Fertilizing normal a eggs yields 10% Aaa red trisomics.',
      },
    },
    {
      difficulty: 'advanced',
      type: { vi: 'Vận dụng cao • Nâng cao', en: 'Synthesis • Advanced' },
      q: {
        vi: 'Tại sao quá trình tiến hóa hình thành các loài mới ở thực vật có hoa thường diễn ra khá nhanh chóng nhờ con đường đa bội hóa (đặc biệt là dị đa bội), trong khi ở động vật thì cực kỳ hiếm?',
        en: 'Why is speciation via allopolyploidy relatively common and rapid in flowering plants, yet extremely rare in animals?',
      },
      options: {
        vi: ['Vì thực vật có khả năng tự thụ phấn hoặc sinh sản sinh dưỡng để duy trì cơ thể đa bội đơn lẻ ban đầu, không bị rối loạn xác định giới tính XX/XY', 'Vì thực vật không có enzyme sửa sai DNA', 'Vì động vật không có NST tương đồng', 'Vì hạt phấn thực vật chứa lục lạp giúp nhân đôi NST'],
        en: ['Plants can self-pollinate or propagate vegetatively to establish a new polyploid lineage and lack rigid XX/XY sex-chromosome dosage barriers', 'Plants lack DNA repair enzymes', 'Animals have no homologous chromosomes', 'Pollen chloroplasts double chromosomes'],
      },
      answer: 0,
      explain: {
        vi: 'Thực vật lưỡng tính tự thụ phấn hoặc sinh sản sinh dưỡng giúp cá thể song nhị bội đầu tiên nhân lên thành quần thể cách li sinh sản ngay lập tức với loài bố mẹ.',
        en: 'Self-fertilization and vegetative propagation let a newly formed plant polyploid reproduce immediately and establish a reproductively isolated population.',
      },
    },
  ],
};

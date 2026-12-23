import type { LessonQuizBankMap } from './types';

export const CH4_PART1_QUIZ_BANK: LessonQuizBankMap = {
  // =========================================================================
  // L4_1: CẤU TRÚC HỆ SINH THÁI (CHUỖI, LƯỚI THỨC ĂN, THÁP SINH THÁI) — 40 CÂU
  // =========================================================================
  l4_1: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Một hệ sinh thái hoàn chỉnh được cấu thành từ hai thành phần cấu trúc cơ bản nào?',
        en: 'A complete ecosystem consists of which two fundamental structural components?',
      },
      options: {
        vi: ['Chỉ gồm các loài động vật ăn thịt và ăn cỏ', 'Quần xã sinh vật (thành phần hữu sinh) và Sinh cảnh / môi trường vô sinh (thành phần vô sinh)', 'Chỉ gồm đất, đá và nước mưa', 'Thực vật có hoa và vi khuẩn cố định đạm'],
        en: ['Only carnivores and herbivores', 'Biotic community (living organisms) and Abiotic habitat (non-living physical-chemical environment)', 'Soil, rocks, and rainwater only', 'Flowering plants and nitrogen-fixing bacteria'],
      },
      answer: 1,
      explain: {
        vi: 'Hệ sinh thái = Quần xã sinh vật (hữu sinh) + Sinh cảnh (vô sinh: ánh sáng, nhiệt độ, nước, muối khoáng, mùn bã...), liên hệ chặt chẽ qua trao đổi chất và năng lượng.',
        en: 'An ecosystem comprises a biotic community interacting with its abiotic habitat (light, water, nutrients, climate) via energy flow and nutrient cycling.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Nhóm sinh vật nào giữ vai trò "Sinh vật sản xuất" (tổng hợp chất hữu cơ từ chất vô cơ nhờ quang hợp hoặc hóa tổng hợp) ở bậc dinh dưỡng cấp 1?',
        en: 'Which group of organisms serves as "Producers" (synthesizing organic matter from inorganic nutrients) at Trophic Level 1?',
      },
      options: {
        vi: ['Nấm hoại sinh và giun đất', 'Thực vật xanh, tảo và một số vi khuẩn quang hợp/hóa tổng hợp', 'Động vật ăn thịt đỉnh bảng như hổ, đại bàng', 'Động vật ăn cỏ như bò, thỏ'],
        en: ['Saprophytic fungi and earthworms', 'Green plants, algae, and photosynthetic/chemosynthetic bacteria', 'Apex predators like tigers and eagles', 'Herbivores like cattle and rabbits'],
      },
      answer: 1,
      explain: {
        vi: 'Sinh vật sản xuất là sinh vật tự dưỡng (thực vật, tảo, vi khuẩn lam...) chuyển hóa năng lượng ánh sáng/hóa học để tạo sinh khối hữu cơ nuôi cả hệ sinh thái.',
        en: 'Producers are autotrophs (plants, algae, photosynthetic bacteria) that capture light or chemical energy to build organic biomass.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Vai trò sinh thái cốt lõi của nhóm "Sinh vật phân giải" (vi khuẩn hoại sinh, nấm) trong hệ sinh thái là gì?',
        en: 'What is the essential ecological role of "Decomposers" (saprophytic bacteria and fungi) in an ecosystem?',
      },
      options: {
        vi: ['Săn bắt động vật ăn cỏ cỡ lớn', 'Phân giải xác sinh vật và chất thải hữu cơ thành chất vô cơ (CO₂, nước, muối khoáng) trả lại môi trường cho sinh vật sản xuất tái sử dụng', 'Ngăn cản hoàn toàn ánh sáng mặt trời chiếu xuống mặt đất', 'Tiêu diệt hết các loài thực vật xanh'],
        en: ['Hunting large herbivores', 'Breaking down dead organisms and organic waste into inorganic minerals (CO₂, H₂O, nutrients) returned to producers', 'Blocking sunlight from reaching soil', 'Eliminating all green plants'],
      },
      answer: 1,
      explain: {
        vi: 'Nếu không có sinh vật phân giải, xác chết và chất thải sẽ tích tụ vô hạn còn đất/nước sẽ cạn kiệt muối khoáng khiến sinh vật sản xuất ngừng phát triển.',
        en: 'Decomposers mineralize organic detritus back into inorganic nutrients so producers can keep cycling matter.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Chuỗi thức ăn khởi đầu bằng sinh vật sản xuất trong hệ sinh thái trên cạn luôn bắt đầu từ:',
        en: 'A grazing food chain in a terrestrial ecosystem always begins with:',
      },
      options: {
        vi: ['Sinh vật phân giải', 'Sinh vật tự dưỡng (thực vật / sinh vật sản xuất)', 'Sinh vật tiêu thụ bậc 2', 'Động vật ăn thịt'],
        en: ['Decomposers', 'Autotrophs (plants / producers)', 'Secondary consumers', 'Carnivores'],
      },
      answer: 1,
      explain: {
        vi: 'Chuỗi thức ăn bắt đầu từ sinh vật tự dưỡng (cây xanh) → ĐV ăn thực vật (tiêu thụ bậc 1) → ĐV ăn thịt (tiêu thụ bậc 2, 3...). (Loại chuỗi thứ 2 bắt đầu từ sinh vật ăn mùn bã hữu cơ).',
        en: 'Grazing food chains start with autotrophic producers, followed by herbivores (1° consumers) and carnivores (2°, 3° consumers).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Trong chuỗi thức ăn: Lúa → Sâu đục thân → Chim sâu → Rắn hổ mang → Diều hâu. Loài nào là Sinh vật tiêu thụ bậc 2?',
        en: 'In the food chain: Rice → Stem borer → Insectivorous bird → Cobra → Hawk, which organism is the SECONDARY consumer?',
      },
      options: {
        vi: ['Sâu đục thân', 'Chim sâu', 'Rắn hổ mang', 'Cây lúa'],
        en: ['Stem borer', 'Insectivorous bird', 'Cobra', 'Rice plant'],
      },
      answer: 1,
      explain: {
        vi: 'Lúa = SV sản xuất; Sâu = Tiêu thụ bậc 1; Chim sâu = Tiêu thụ bậc 2 (bậc dinh dưỡng cấp 3); Rắn = Tiêu thụ bậc 3; Diều hâu = Tiêu thụ bậc 4.',
        en: 'Rice (producer) → Stem borer (1° consumer) → Bird (2° consumer, trophic level 3) → Cobra (3°) → Hawk (4°).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Tập hợp nhiều chuỗi thức ăn có các mắt xích chung đan xen vào nhau trong một quần xã sinh vật được gọi là gì?',
        en: 'An interconnected network of overlapping food chains sharing common species within a community is called a:',
      },
      options: {
        vi: ['Tháp tuổi', 'Lưới thức ăn', 'Chu trình nước', 'Hệ tuần hoàn'],
        en: ['Age pyramid', 'Food web', 'Water cycle', 'Circulatory system'],
      },
      answer: 1,
      explain: {
        vi: 'Vì một loài trong tự nhiên thường ăn nhiều loại thức ăn khác nhau và làm mồi cho nhiều loài khác nhau nên các chuỗi thức ăn liên kết thành lưới thức ăn.',
        en: 'Most species consume multiple food sources and have multiple predators, weaving food chains into a complex food web.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Ba loại tháp sinh thái cơ bản thường dùng để biểu thị độ lớn của các bậc dinh dưỡng trong hệ sinh thái gồm:',
        en: 'What are the three classic types of ecological pyramids used to represent trophic levels?',
      },
      options: {
        vi: ['Tháp số lượng, tháp sinh khối và tháp năng lượng', 'Tháp tuổi, tháp chiều cao và tháp cân nặng', 'Tháp nhiệt độ, tháp độ ẩm và tháp pH', 'Tháp địa chất, tháp khí quyển và tháp thủy quyển'],
        en: ['Pyramid of numbers, pyramid of biomass, and pyramid of energy', 'Age, height, and weight pyramids', 'Temperature, humidity, and pH pyramids', 'Geological, atmospheric, and hydrological pyramids'],
      },
      answer: 0,
      explain: {
        vi: '3 loại tháp sinh thái gồm: tháp số lượng (đếm cá thể), tháp sinh khối (tính khối lượng khô g/m²) và tháp năng lượng (kcal hoặc kJ/m²/năm).',
        en: 'Ecological pyramids measure numbers of individuals, dry biomass (g/m²), or energy flow (kcal/m²/yr) across trophic levels.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ví dụ nào sau đây là một HỆ SINH THÁI NHÂN TẠO (do con người thiết lập và bổ sung thêm vật chất, năng lượng phụ trợ)?',
        en: 'Which of the following is an ARTIFICIAL (human-managed) ecosystem requiring external energy and nutrient inputs?',
      },
      options: {
        vi: ['Rừng nguyên sinh Cúc Phương', 'Ruộng lúa nước hoặc ao nuôi cá công nghiệp', 'Rạn san hô tự nhiên ngoài khơi', 'Rừng ngập mặn Cần Giờ tự nhiên'],
        en: ['Cuc Phuong old-growth forest', 'Irrigated rice paddy or aquaculture fish pond', 'Offshore coral reef', 'Natural mangrove forest'],
      },
      answer: 1,
      explain: {
        vi: 'Hệ sinh thái nhân tạo (đồng ruộng, ao cá, thành phố) có độ đa dạng loài thấp hơn HST tự nhiên nên kém ổn định hơn và cần con người bón phân, làm cỏ, chăm sóc.',
        en: 'Agroecosystems like rice paddies and fish ponds have simplified food webs and depend on human inputs (fertilizer, irrigation, pest control).',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Trong hệ sinh thái tự nhiên, loại tháp sinh thái nào CÓ THỂ bị đảo ngược (đáy nhỏ hơn tầng trên)?',
        en: 'Which ecological pyramid can sometimes appear INVERTED (narrower base than the level above)?',
      },
      options: {
        vi: ['Chỉ tháp năng lượng', 'Tháp số lượng hoặc tháp sinh khối (ví dụ 1 cây cổ thụ nuôi hàng nghìn sâu ăn lá; hoặc thực vật phù du sinh sản cực nhanh nuôi động vật phù du)', 'Không có tháp nào bao giờ đảo ngược', 'Tháp carbon'],
        en: ['Only the energy pyramid', 'Pyramid of numbers or biomass (e.g., 1 huge tree feeding thousands of insects; or fast-reproducing phytoplankton supporting larger zooplankton biomass)', 'None can ever invert', 'Carbon pyramid'],
      },
      answer: 1,
      explain: {
        vi: 'Tháp số lượng (1 cây lớn nuôi hàng vạn rệp) và tháp sinh khối ở thủy vực (tảo phù du có vòng đời ngắn, tái tạo cực nhanh nên sinh khối tức thời nhỏ hơn giáp xác) đều có thể đảo ngược; riêng tháp năng lượng không bao giờ đảo ngược.',
        en: 'Pyramids of numbers (one large oak tree vs. thousands of insects) and aquatic biomass (rapid-turnover phytoplankton) can invert, whereas energy pyramids never invert.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Hệ sinh thái nào sau đây thường có lưới thức ăn phức tạp, đa dạng sinh học cao và tính ổn định tự điều chỉnh cao nhất trên cạn?',
        en: 'Which terrestrial ecosystem typically exhibits the highest biodiversity, most complex food web, and greatest stability?',
      },
      options: {
        vi: ['Rừng mưa nhiệt đới', 'Sa mạc cát khô hạn', 'Đồng ruộng trồng độc canh 1 giống ngô', 'Vùng đài nguyên băng giá Bắc Cực'],
        en: ['Tropical rainforest', 'Arid sand desert', 'Monoculture cornfield', 'Arctic tundra'],
      },
      answer: 0,
      explain: {
        vi: 'Rừng mưa nhiệt đới có điều kiện nhiệt độ, độ ẩm, ánh sáng thuận lợi quanh năm nên đạt độ đa dạng loài và độ phức tạp lưới thức ăn cao nhất trên cạn.',
        en: 'Warm, wet tropical rainforests support maximum species richness and redundant feeding links, yielding high ecological stability.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Xét lưới thức ăn đồng cỏ: Cỏ là thức ăn của Châu chấu và Thỏ; Châu chấu làm thức ăn cho Ếch và Chim sẻ; Thỏ làm thức ăn cho Cáo; Ếch làm thức ăn cho Rắn; Chim sẻ làm thức ăn cho Cáo và Rắn; Rắn và Cáo đều làm thức ăn cho Đại bàng. Trong lưới thức ăn này, có bao nhiêu chuỗi thức ăn hoàn chỉnh từ Cỏ đến Đại bàng?',
        en: 'In a grassland food web: Grass → Grasshopper & Rabbit; Grasshopper → Frog & Sparrow; Rabbit → Fox; Frog → Snake; Sparrow → Fox & Snake; Snake & Fox → Eagle. How many complete food chains lead from Grass to Eagle?',
      },
      options: {
        vi: ['3 chuỗi', '4 chuỗi', '5 chuỗi', '6 chuỗi'],
        en: ['3 chains', '4 chains', '5 chains', '6 chains'],
      },
      answer: 1,
      explain: {
        vi: 'Liệt kê đủ 4 chuỗi: (1) Cỏ → Thỏ → Cáo → Đại bàng; (2) Cỏ → Châu chấu → Ếch → Rắn → Đại bàng; (3) Cỏ → Châu chấu → Chim sẻ → Cáo → Đại bàng; (4) Cỏ → Châu chấu → Chim sẻ → Rắn → Đại bàng.',
        en: 'The 4 chains are: (1) Grass→Rabbit→Fox→Eagle; (2) Grass→Grasshopper→Frog→Snake→Eagle; (3) Grass→Grasshopper→Sparrow→Fox→Eagle; (4) Grass→Grasshopper→Sparrow→Snake→Eagle.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Từ lưới thức ăn ở câu trên (4 chuỗi dẫn tới Đại bàng), Đại bàng có thể thuộc những bậc dinh dưỡng cấp mấy?',
        en: 'In the same food web (with chains of length 4 or 5 organisms ending at Eagle), which trophic levels can the Eagle occupy?',
      },
      options: {
        vi: ['Chỉ bậc dinh dưỡng cấp 4', 'Bậc dinh dưỡng cấp 4 và cấp 5', 'Bậc dinh dưỡng cấp 2 và cấp 3', 'Chỉ bậc dinh dưỡng cấp 5'],
        en: ['Only trophic level 4', 'Both trophic level 4 and trophic level 5', 'Trophic levels 2 and 3', 'Only trophic level 5'],
      },
      answer: 1,
      explain: {
        vi: 'Qua chuỗi Cỏ(1) → Thỏ(2) → Cáo(3) → Đại bàng(4), Đại bàng ở cấp 4. Qua 3 chuỗi qua Châu chấu(2) → Ếch/Chim sẻ(3) → Rắn/Cáo(4) → Đại bàng(5), Đại bàng ở cấp 5!',
        en: 'Via Grass→Rabbit→Fox→Eagle, the Eagle is at Trophic Level 4; via Grass→Grasshopper→Frog/Sparrow→Snake/Fox→Eagle, it is at Trophic Level 5.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh mô tả cấu trúc một hệ sinh thái ao cá tự nhiên. Hãy phát hiện nhận định SAI:',
        en: 'A student describes the trophic structure of a natural freshwater pond ecosystem. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Sinh vật sản xuất chủ yếu là thực vật phù du (tảo lục, tảo khuê) và rong, bèo thủy sinh.',
          'Bước 2: Động vật phù du (giáp xác nhỏ, luân trùng) ăn tảo đóng vai trò sinh vật tiêu thụ bậc 1.',
          'Bước 3: Cá nhỏ ăn động vật phù du thuộc bậc dinh dưỡng cấp 3 (sinh vật tiêu thụ bậc 2).',
          'Bước 4: Nếu cá rô phi ăn cả thực vật phù du lẫn động vật phù du thì nó chỉ thuộc duy nhất một bậc dinh dưỡng là bậc 2.',
        ],
        en: [
          'Step 1: Primary producers include phytoplankton (green algae, diatoms) and aquatic macrophytes.',
          'Step 2: Zooplankton grazing on algae function as primary consumers.',
          'Step 3: Small fish eating zooplankton occupy trophic level 3 (secondary consumers).',
          'Step 4: If tilapia eat both phytoplankton and zooplankton, they strictly belong to only trophic level 2.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Sinh vật ăn tạp thuộc nhiều bậc dinh dưỡng tùy chuỗi thức ăn đang xét: khi ăn thực vật phù du là bậc 2 (tiêu thụ bậc 1), khi ăn động vật phù du là bậc 3 (tiêu thụ bậc 2).',
        en: 'Step 4 is wrong! Omnivorous fish span multiple trophic levels: level 2 when grazing phytoplankton and level 3 when eating zooplankton.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Vì sao trong hồ biển, đôi khi tháp sinh khối lại có dạng ĐẢO NGƯỢC (sinh khối động vật phù du lớn hơn sinh khối thực vật phù du tại một thời điểm đo đạc), trong khi tháp NĂNG LƯỢNG ở chính hồ biển đó vẫn luôn đáy rộng, đỉnh hẹp?',
        en: 'Why can an aquatic pyramid of biomass look INVERTED at a given snapshot (zooplankton biomass > phytoplankton biomass) while the energy pyramid remains upright?',
      },
      options: {
        vi: ['Vì thực vật phù du có kích thước rất nhỏ nhưng tốc độ sinh sản và quay vòng (turnover) cực nhanh, cung cấp liên tục đủ năng lượng cho động vật phù du sống lâu hơn tích lũy sinh khối lớn', 'Vì thực vật phù du tự ăn thịt động vật phù du', 'Vì động vật phù du có khả năng quang hợp mạnh hơn tảo', 'Vì năng lượng không cần bảo toàn ở dưới nước'],
        en: ['Phytoplankton reproduce and turn over rapidly—high productivity supports a larger standing biomass of longer-lived zooplankton, while energy flow per year remains larger at the producer base', 'Phytoplankton eat zooplankton', 'Zooplankton photosynthesize more than algae', 'Energy conservation fails underwater'],
      },
      answer: 0,
      explain: {
        vi: 'Sinh khối là lượng chất khô ĐO TẠI MỘT THỜI ĐIỂM (như chụp ảnh kho hàng). Tảo tái sản xuất liên tục nhiều thế hệ mỗi tuần nên tổng năng lượng sản xuất cả năm (tháp năng lượng) vẫn lớn gấp ~10 lần động vật phù du!',
        en: 'Biomass is an instantaneous standing crop, whereas energy flow integrates annual productivity; fast-dividing phytoplankton deliver ~10x more annual energy than zooplankton.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Trong một khu rừng có chuỗi thức ăn: Cây xanh (1 cây cổ thụ) → Sâu ăn lá (5000 con) → Chim sâu (50 con) → Chim cắt (2 con). Tổng số cá thể thuộc nhóm Sinh vật tiêu thụ ở các bậc trong chuỗi thức ăn này là bao nhiêu con?',
        en: 'In a forest food chain: Oak tree (1 tree) → Leaf caterpillars (5,000) → Warblers (50) → Falcon (2). How many total individual CONSUMERS are in this food chain?',
      },
      accept: ['5052'],
      unitHint: { vi: 'cá thể', en: 'individuals' },
      explain: {
        vi: 'Cây xanh là SV sản xuất. Nhóm SV tiêu thụ gồm: sâu ăn lá (5000) + chim sâu (50) + chim cắt (2) = 5052 cá thể.',
        en: 'The oak is a producer; consumers include caterpillars (5,000) + warblers (50) + falcons (2) = 5,052 individuals.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong chuỗi thức ăn thủy sinh bị ô nhiễm hóa chất khó phân hủy DDT hoặc mercury: Tảo → Giáp xác → Cá nhỏ → Cá săn mồi lớn → Chim bồ nông ăn cá. Hiện tượng "khuếch đại sinh học" (biomagnification) khiến nồng độ chất độc cao nhất ở loài nào?',
        en: 'In an aquatic food chain contaminated with persistent DDT or methylmercury (Algae → Crustacean → Small fish → Large fish → Pelican), biomagnification causes toxin concentrations to peak in which organism?',
      },
      options: {
        vi: ['Tảo (bậc 1)', 'Giáp xác (bậc 2)', 'Chim bồ nông ăn cá (bậc dinh dưỡng cao nhất)', 'Tất cả có nồng độ bằng nhau'],
        en: ['Algae (level 1)', 'Crustaceans (level 2)', 'Pelicans (apex trophic level)', 'All have identical concentrations'],
      },
      answer: 2,
      explain: {
        vi: 'Các chất độc tan trong mỡ, khó đào thải như DDT/PCBs/methylmercury tích lũy qua từng bậc dinh dưỡng và tăng nồng độ gấp hàng nghìn đến hàng triệu lần ở sinh vật tiêu thụ đỉnh bảng.',
        en: 'Lipid-soluble, non-degradable toxins concentrate progressively up each trophic step, reaching maximum toxicity in apex predators.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Khái niệm "Loài chủ chốt" (Keystone species — ví dụ rái cá biển trong rừng tảo bẹ hoặc sao biển Pisaster trên bờ đá) chỉ loài sinh vật như thế nào trong hệ sinh thái?',
        en: 'What defines a "Keystone species" (such as sea otters in kelp forests or Pisaster sea stars on rocky shores)?',
      },
      options: {
        vi: ['Loài có số lượng cá thể đông đảo nhất hệ sinh thái', 'Loài tuy có sinh khối/số lượng không nhất thiết lớn nhất nhưng lại giữ vai trò kiểm soát cấu trúc và duy trì đa dạng loài toàn quần xã; nếu mất nó hệ sinh thái có thể sụp đổ mạnh', 'Loài ngoại lai xâm lấn mới du nhập', 'Loài thực vật duy nhất trong rừng'],
        en: ['The most numerous species by population size', 'A species with disproportionately large influence on community structure and biodiversity relative to its abundance; removing it causes dramatic trophic cascades', 'A newly introduced invasive species', 'The sole plant species in a forest'],
      },
      answer: 1,
      explain: {
        vi: 'Ví dụ rái cá biển ăn cầu gai; khi vắng rái cá, cầu gai bùng phát tàn phá sạch rừng tảo bẹ, kéo theo sự suy giảm hàng trăm loài cá và động vật không xương sống.',
        en: 'Keystone species exert top-down control far exceeding their biomass—for example, sea otters control sea urchins to protect kelp forest biodiversity.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong tự nhiên có hai loại chuỗi thức ăn: chuỗi thức ăn bắt đầu bằng sinh vật tự dưỡng (cây xanh) và chuỗi thức ăn bắt đầu bằng:',
        en: 'Besides grazing food chains starting with living autotrophs, the second major class of food chain begins with:',
      },
      options: {
        vi: ['Động vật ăn thịt đỉnh bảng', 'Sinh vật ăn mùn bã hữu cơ (detritus: giun đất, mối, vi khuẩn, nấm phân giải lá rụng và xác chết)', 'Ánh sáng mặt trời trực tiếp vào đá vôi', 'Khí nitrogen trong khí quyển'],
        en: ['Apex carnivores', 'Detritus / dead organic matter consumed by detritivores and decomposers (earthworms, termites, fungi, bacteria)', 'Sunlight striking limestone', 'Atmospheric nitrogen gas'],
      },
      answer: 1,
      explain: {
        vi: 'Trong các hệ sinh thái rừng rậm trên cạn, phần lớn sinh khối lá cây không bị ăn tươi mà rơi rụng xuống đất đi vào chuỗi thức ăn mùn bã hữu cơ (detritus food chain).',
        en: 'In terrestrial forests, most plant biomass enters the detritus food chain as fallen leaves and dead wood processed by detritivores and decomposers.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Tại sao một hệ sinh thái có lưới thức ăn càng nhiều loài và đan xen phức tạp thì khả năng phục hồi khi một loài bất ngờ bị dịch bệnh suy giảm lại càng CAO?',
        en: 'Why does a complex, species-rich food web recover more easily if one species declines from disease?',
      },
      options: {
        vi: ['Vì mỗi loài tiêu thụ có nhiều nguồn thức ăn thay thế khác nhau nên lưới thức ăn không bị đứt gãy dây chuyền hoàn toàn', 'Vì khi 1 loài chết các loài khác không cần ăn uống nữa', 'Vì bệnh dịch tự biến thành chất dinh dưỡng', 'Vì hệ sinh thái phức tạp không có sinh vật phân giải'],
        en: ['Trophic redundancy lets consumers switch to alternative prey, buffering the community against cascade collapse', 'Other species stop needing food', 'Pathogens turn into fertilizer', 'Complex webs lack decomposers'],
      },
      answer: 0,
      explain: {
        vi: 'Sự thay thế lẫn nhau giữa các loài có ổ sinh thái gần giống nhau giúp hệ sinh thái giữ cân bằng động khi chịu nhiễu loạn.',
        en: 'Alternative feeding pathways prevent a single population drop from starving higher trophic levels.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Nếu không có nguồn ánh sáng Mặt Trời chiếu xuống các tầng nước sâu (như tại các miệng phun thủy nhiệt dưới đáy đại dương tối đen ở độ sâu > 2500 m), sinh vật sản xuất tại hệ sinh thái kỳ lạ này là ai?',
        en: 'At deep-sea hydrothermal vents (>2,500 m deep, in total darkness), which organisms serve as primary producers?',
      },
      options: {
        vi: ['Các loài cá mập đáy sâu', 'Vi khuẩn hóa tổng hợp (oxy hóa H₂S phun ra từ lòng đất để tổng hợp chất hữu cơ từ CO₂)', 'Tảo lục quang hợp', 'San hô cạn'],
        en: ['Deep-sea sharks', 'Chemoautotrophic bacteria (oxidizing H₂S from vent fluids to fix CO₂ into organic matter)', 'Photosynthetic green algae', 'Shallow reef corals'],
      },
      answer: 1,
      explain: {
        vi: 'Ở hệ sinh thái miệng phun thủy nhiệt không có ánh sáng, vi khuẩn hóa tự dưỡng dùng năng lượng oxy hóa H₂S làm sinh vật sản xuất cấp 1 nuôi sống giun ống khổng lồ, tôm, cua đáy sâu.',
        en: 'Chemosynthetic bacteria use energy from hydrogen sulfide oxidation instead of sunlight to anchor deep-sea vent food webs.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong một lưới thức ăn ở đồng cỏ: Cỏ (A) nuôi Sâu (B), Châu chấu (C), Chuột (D). Sâu (B) và Châu chấu (C) cùng làm mồi cho Chim (E). Chuột (D) làm mồi cho Rắn (F). Cả Chim (E) và Rắn (F) đều là thức ăn của Diều hâu (G). Nếu dịch bệnh làm chết toàn bộ quần thể Chuột (D) trong thời gian ngắn, dự báo nào sau đây hợp lý nhất?',
        en: 'In a web: Grass (A) feeds Caterpillar (B), Locust (C), and Mouse (D). B & C feed Bird (E). D feeds Snake (F). Both E & F feed Hawk (G). If a sudden disease wipes out Mouse (D), what is the most likely immediate consequence?',
      },
      options: {
        vi: ['Quần thể Rắn (F) giảm mạnh do mất nguồn thức ăn duy nhất; Diều hâu (G) sẽ tăng cường săn Chim (E) làm số lượng Chim (E) giảm theo', 'Chim (E) tăng vọt mãi mãi không giới hạn', 'Cỏ (A) chết hết hoàn toàn', 'Diều hâu (G) chuyển sang ăn cỏ (A)'],
        en: ['Snake (F) crashes from losing its sole prey, and Hawk (G) shifts heavier predation onto Bird (E), reducing Bird (E) numbers', 'Bird (E) grows infinitely', 'Grass (A) dies out completely', 'Hawk (G) starts eating grass'],
      },
      answer: 0,
      explain: {
        vi: 'Rắn (F) chỉ ăn Chuột (D) nên sụp giảm ngay. Diều hâu (G) mất nguồn mồi Rắn sẽ dồn áp lực săn bắt sang Chim (E), khiến E giảm và kéo theo B, C tăng nhẹ rồi cân bằng lại.',
        en: 'Snake (F) depends solely on D and crashes; Hawk (G) compensates by preying harder on Bird (E), cascading down the web.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Xét lưới thức ăn giả định gồm 7 loài: Loài A (SV sản xuất) cung cấp thức ăn cho B và C; B cung cấp cho D và E; C cung cấp cho E và F; D, E, F đều là thức ăn của loài ăn thịt đầu bảng G; ngoài ra F cũng ăn trực tiếp cả loài B! Tính tổng số chuỗi thức ăn khác nhau bắt đầu từ A và kết thúc ở G.',
        en: 'In a food web: Producer A feeds B and C; B feeds D, E, and F; C feeds E and F; D, E, and F all feed apex predator G. How many distinct food chains run from A to G?',
      },
      accept: ['5'],
      unitHint: { vi: 'chuỗi', en: 'chains' },
      explain: {
        vi: 'Đếm từng đường đi từ A tới G: (1) A→B→D→G; (2) A→B→E→G; (3) A→B→F→G; (4) A→C→E→G; (5) A→C→F→G. Có tất cả 5 chuỗi thức ăn.',
        en: 'The 5 chains from A to G are: A→B→D→G, A→B→E→G, A→B→F→G, A→C→E→G, and A→C→F→G.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Phân tích lưới thức ăn: A (cỏ) → B (thỏ), C (chuột). B → D (cáo), E (hổ). C → D (cáo), F (rắn). D → E (hổ). F → G (đại bàng). Một học sinh rút ra 4 kết luận. Tìm kết luận SAI:',
        en: 'Web: Grass (A) → Rabbit (B), Mouse (C). B → Fox (D), Tiger (E). C → D, Snake (F). D → E. F → Eagle (G). Identify the FLAWED conclusion:',
      },
      steps: {
        vi: [
          'Bước 1: Chuỗi thức ăn dài nhất có 4 mắt xích (ví dụ A → B → D → E và A → C → F → G).',
          'Bước 2: Loài E (hổ) vừa là sinh vật tiêu thụ bậc 2 (qua A→B→E), vừa là sinh vật tiêu thụ bậc 3 (qua A→B→D→E).',
          'Bước 3: Nếu loại bỏ loài C (chuột), cả Rắn (F) và Đại bàng (G) đều bị đe dọa tuyệt chủng trong lưới thức ăn này.',
          'Bước 4: Cáo (D) và Rắn (F) không có bất kỳ mối quan hệ cạnh tranh nào về thức ăn vì chúng không nằm ở cùng một chuỗi thức ăn.',
        ],
        en: [
          'Step 1: The longest food chains contain 4 links (e.g., A→B→D→E and A→C→F→G).',
          'Step 2: Tiger (E) acts as both a 2° consumer (A→B→E) and a 3° consumer (A→B→D→E).',
          'Step 3: Removing Mouse (C) threatens both Snake (F) and Eagle (G) with starvation here.',
          'Step 4: Fox (D) and Snake (F) have zero food competition because they belong to separate chains.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Cả Cáo (D) và Rắn (F) đều cùng săn chung một con mồi là Chuột (C) nên giữa chúng tồn tại quan hệ CẠNH TRANH khác loài về nguồn thức ăn.',
        en: 'Step 4 is wrong! Fox (D) and Snake (F) both prey on Mouse (C), placing them in direct interspecific competition for shared prey.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở hệ sinh thái Công viên Quốc gia Yellowstone (Mỹ), khi chó sói xám (động vật ăn thịt đỉnh bảng) bị săn bắt hết vào đầu thế kỷ XX, điều gì đã xảy ra theo hiệu ứng "thác dinh dưỡng" (trophic cascade)?',
        en: 'When grey wolves (apex predators) were extirpated from Yellowstone National Park, what trophic cascade occurred?',
      },
      options: {
        vi: ['Quần thể nai sừng tấm (elk) bùng phát mạnh, gặm trụi cây liễu và dương non ven sông, khiến hải ly và chim làm tổ suy giảm, bờ sông xói mòn; khi tái du nhập sói lại phục hồi cân bằng toàn cảnh quan', 'Quần thể nai sừng tấm tự chết đói dù cây cối mọc quá nhiều', 'Sông ngòi đóng băng vĩnh viễn', 'Cây thông biến mất ngay trong 1 ngày'],
        en: ['Elk populations surged and overbrowsed riverside willows and aspens, harming beavers and songbirds and destabilizing riverbanks; reintroducing wolves restored the vegetation and river stability', 'Elk vanished immediately', 'Rivers froze permanently', 'Pine trees vanished in one day'],
      },
      answer: 0,
      explain: {
        vi: 'Việc tái du nhập sói năm 1995 làm giảm số lượng và thay đổi hành vi kiếm ăn của nai, giải phóng áp lực cho cây ven suối, giúp hải ly quay lại đắp đập và phục hồi cả hệ sinh thái sông.',
        en: 'Wolf reintroduction curbed elk overbrowsing along streams, allowing willows, beavers, and riverbank stability to recover—a classic top-down trophic cascade.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong nghiên cứu sinh thái học định lượng, "Năng suất sinh học sơ cấp tinh" (NPP — Net Primary Productivity) của một khu rừng được tính theo công thức nào sau đây?',
        en: 'In quantitative ecosystem ecology, how is Net Primary Productivity (NPP) calculated from Gross Primary Productivity (GPP)?',
      },
      options: {
        vi: ['NPP = GPP + R (Tổng năng suất sơ cấp cộng hô hấp của thực vật)', 'NPP = GPP - R (Tổng năng suất quang hợp sơ cấp trừ đi phần năng lượng thực vật tiêu tốn cho hô hấp của chính nó)', 'NPP = Sinh khối của động vật ăn thịt × 10', 'NPP = Lượng phân bón hóa học cộng lượng mưa'],
        en: ['NPP = GPP + R', 'NPP = GPP − R (Gross Primary Productivity minus plant cellular respiration R)', 'NPP = Carnivore biomass × 10', 'NPP = Fertilizer + rainfall'],
      },
      answer: 1,
      explain: {
        vi: 'GPP là tổng năng lượng quang hợp thực vật cố định được; thực vật dùng một phần (R) cho hô hấp duy trì sự sống, phần tích lũy thành mô mới còn lại là NPP = GPP - R, chính là nguồn năng lượng khả dụng cho động vật ăn cỏ!',
        en: 'NPP = GPP − R represents the actual chemical biomass stored by producers after accounting for their own respiration (R), available to consumers.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một đồng cỏ rộng 1 hecta có tổng năng suất sơ cấp thô (GPP) đo được là 18.000 kcal/m²/năm. Thực vật đồng cỏ tiêu tốn 40% tổng năng lượng quang hợp đó cho hoạt động hô hấp tế bào (R) của chính chúng. Năng suất sơ cấp tinh (NPP) cung cấp cho các bậc dinh dưỡng phía trên bằng bao nhiêu kcal/m²/năm?',
        en: 'A grassland has Gross Primary Productivity (GPP) of 18,000 kcal/m²/yr, and plants expend 40% of GPP on their own cellular respiration (R). What is the Net Primary Productivity (NPP) in kcal/m²/yr?',
      },
      accept: ['10800'],
      unitHint: { vi: 'kcal/m²/năm', en: 'kcal/m²/yr' },
      explain: {
        vi: 'R = 40% × 18.000 = 7200 kcal/m²/năm. NPP = GPP - R = 18.000 - 7200 = 10.800 kcal/m²/năm (hoặc 60% × 18.000 = 10.800).',
        en: 'NPP = GPP − 0.40(GPP) = 0.60 × 18,000 = 10,800 kcal/m²/yr.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Khi so sánh các hệ sinh thái lớn trên Trái Đất theo đơn vị diện tích (g/m²/năm), hai kiểu hệ sinh thái nào có năng suất sinh học sơ cấp tinh (NPP) trung bình cao nhất?',
        en: 'Measured per unit area (g/m²/yr), which two ecosystem types exhibit the highest average Net Primary Productivity (NPP)?',
      },
      options: {
        vi: ['Rừng mưa nhiệt đới và Hệ sinh thái rạn san hô / cửa sông ven bờ', 'Đại dương khơi xa và Sa mạc', 'Đài nguyên Bắc Cực và Hồ nước ngọt nghèo dinh dưỡng', 'Núi đá vôi khô hạn và Đồng cỏ bán hoang mạc'],
        en: ['Tropical rainforests and coral reefs / algal beds / estuaries', 'Open ocean and extreme desert', 'Arctic tundra and oligotrophic lakes', 'Barren rock and semi-desert'],
      },
      answer: 0,
      explain: {
        vi: 'Rừng mưa nhiệt đới (dồi dào nhiệt, ẩm, ánh sáng) và cửa sông/rạn san hô (dồi dào ánh sáng và dòng dinh dưỡng liên tục) đạt NPP trên mỗi m² cao nhất sinh quyển.',
        en: 'Tropical rainforests (abundant sun, warmth, rain) and estuaries/coral reefs (abundant light + nutrient replenishment) achieve the highest per-area NPP.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong mô hình kiểm soát hệ sinh thái: kiểm soát "Từ trên xuống" (Top-down control) và kiểm soát "Từ dưới lên" (Bottom-up control) khác nhau thế nào?',
        en: 'How does "Top-down control" differ from "Bottom-up control" in ecosystem trophic dynamics?',
      },
      options: {
        vi: ['Top-down: sinh vật ăn thịt bậc cao khống chế quần thể con mồi bên dưới; Bottom-up: nguồn dinh dưỡng khoáng và sinh vật sản xuất ở đáy quyết định giới hạn sinh khối các bậc bên trên', 'Top-down chỉ xảy ra ở cây xanh, Bottom-up chỉ ở đại bàng', 'Cả hai đều có nghĩa là thời tiết làm chết hết động vật', 'Top-down làm tăng vô hạn số lượng động vật ăn cỏ khi thêm nhiều sói'],
        en: ['Top-down: predators regulate lower trophic levels via predation; Bottom-up: mineral nutrients and producer productivity limit biomass of upper levels', 'Top-down applies only to plants', 'Both mean climate kills all fauna', 'Adding wolves infinitely increases herbivores in top-down'],
      },
      answer: 0,
      explain: {
        vi: 'Hệ sinh thái thực tế chịu tác động đồng thời của cả hai cơ chế: tài nguyên dinh dưỡng/ánh sáng từ đáy (bottom-up) và áp lực săn mồi/ký sinh từ đỉnh (top-down).',
        en: 'Bottom-up forces stem from nutrient/resource supply at the base; top-down forces stem from predation cascading down from higher consumers.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Xét tháp sinh khối của một hồ nước có: Thực vật phù du = 4 g/m²; Động vật phù du = 21 g/m²; Cá nhỏ = 12 g/m²; Cá lớn = 3 g/m². Tại sao cá nhỏ và cá lớn lại tạo hình thuôn dần lên trên nhưng đáy (thực vật phù du) lại nhỏ hơn động vật phù du?',
        en: 'A lake biomass snapshot shows: Phytoplankton = 4 g/m², Zooplankton = 21 g/m², Small fish = 12 g/m², Large fish = 3 g/m². Why does only the phytoplankton-to-zooplankton step invert?',
      },
      options: {
        vi: ['Vì thời gian thế hệ của thực vật phù du rất ngắn (chỉ 1–2 ngày phân đôi) nên tốc độ tái sinh sinh khối cực cao dù lượng tồn tại tức thời nhỏ; còn cá và giáp xác sống lâu hơn tích lũy sinh khối qua nhiều tuần/năm', 'Vì cá lớn không ăn cá nhỏ', 'Vì tảo phù du có kích thước lớn hơn cá voi', 'Vì cá nhỏ tự quang hợp'],
        en: ['Phytoplankton have a 1–2 day generation time (very high turnover), replenishing grazed biomass rapidly, whereas zooplankton and fish accumulate biomass over longer lifespans', 'Large fish do not eat small fish', 'Algae are larger than whales', 'Small fish photosynthesize'],
      },
      answer: 0,
      explain: {
        vi: 'Tốc độ quay vòng (P/B ratio) của tảo đơn bào cực cao (có thể gấp hàng chục lần động vật) nên chỉ cần 4 g/m² tảo tồn tại thường trực vẫn nuôi sống liên tục 21 g/m² động vật phù du.',
        en: 'Rapid phytoplankton turnover (high productivity-to-biomass ratio) sustains a larger standing crop of slower-reproducing zooplankton.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Ở vùng nước trồi (upwelling) ven biển Peru, dòng hải lưu lạnh từ đáy sâu đẩy giàu muối Nitrate và Phosphate lên tầng mặt chiếu sáng. Điều này làm sản lượng cá cơm ở đây cao gấp hàng chục lần vùng biển khơi nhiệt đới nhờ cơ chế nào?',
        en: 'Coastal upwelling off Peru brings cold, nitrate- and phosphate-rich deep water to the sunlit surface, driving massive anchovy fisheries. Which ecological principle explains this?',
      },
      options: {
        vi: ['Kiểm soát từ dưới lên (Bottom-up): nguồn khoáng N, P dồi dào kích thích thực vật phù du bùng phát mạnh, kéo tăng năng suất toàn bộ các bậc dinh dưỡng phía trên', 'Cá cơm tự ăn muối nitrate trực tiếp', 'Không có ánh sáng ở tầng mặt', 'Nước lạnh làm cá ngừng sinh sản'],
        en: ['Bottom-up stimulation: abundant N and P fuel explosive phytoplankton growth, amplifying productivity across zooplankton and anchovies', 'Anchovies eat nitrate salts directly', 'Surface waters lack light', 'Cold water halts reproduction'],
      },
      answer: 0,
      explain: {
        vi: 'Ngoài khơi nhiệt đới thường bị phân tầng nhiệt ngăn khoáng chất đáy trồi lên; vùng nước trồi phá vỡ giới hạn N, P làm năng suất sơ cấp tăng vọt nuôi cá biển.',
        en: 'Nutrient-rich upwelling removes N/P limitation at the phytoplankton base, fueling a bottom-up boom in fish biomass.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một loài chim ăn thịt đầu bảng sống dựa vào lưới thức ăn gồm 2 chuỗi: Chuỗi 1 (3 bậc): Cỏ → Chuột → Chim; Chuỗi 2 (4 bậc): Cỏ → Sâu → Chim sẻ → Chim. Biết hiệu suất sinh thái giữa mọi bậc dinh dưỡng liền kề đều là 10%. Nếu 60% năng lượng đầu vào của Chim đến từ Chuỗi 1 và 40% đến từ Chuỗi 2, và loài Chim cần tổng cộng 1000 kcal mỗi ngày, hỏi tổng năng lượng cần thiết từ Cỏ cho riêng 1 con Chim này là bao nhiêu nghìn kcal (nhập theo đơn vị nghìn kcal, ví dụ 150)?',
        en: 'An apex hawk gets 60% of its 1,000 kcal daily intake via a 3-level chain (Grass→Mouse→Hawk) and 40% via a 4-level chain (Grass→Caterpillar→Sparrow→Hawk). Ecological efficiency is 10% at every transfer. How much Grass energy (in THOUSANDS of kcal, e.g., enter 460 for 460,000) is required daily?',
      },
      accept: ['460'],
      unitHint: { vi: 'nghìn kcal', en: 'thousand kcal' },
      explain: {
        vi: 'Chuỗi 1 cung cấp 600 kcal cho Chim → Chuột cần 600/0,1 = 6000 kcal → Cỏ cho Chuỗi 1 = 6000/0,1 = 60.000 kcal (60 nghìn). Chuỗi 2 cung cấp 400 kcal cho Chim → Chim sẻ cần 4000 → Sâu cần 40.000 → Cỏ cho Chuỗi 2 = 400.000 kcal (400 nghìn). Tổng năng lượng Cỏ = 60 + 400 = 460 nghìn kcal!',
        en: 'Chain 1 (600 kcal to hawk): 600 / 0.1² = 60,000 kcal Grass. Chain 2 (400 kcal to hawk): 400 / 0.1³ = 400,000 kcal Grass. Total = 460,000 kcal = 460 thousand kcal.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Lưới thức ăn', en: 'Advanced • Food Web' },
      q: {
        vi: 'Trong một lưới thức ăn thủy vực gồm 6 loài: Tảo (A) → Giáp xác (B), Cá trắm cỏ (C). B → Cá rô (D), Chim bói cá (E). C → Chim bói cá (E), Rái cá (F). D → E, F. Khi nước sông bị nhiễm chất độc mercury (tích lũy sinh học qua chuỗi thức ăn), biết rằng nồng độ mercury tăng gấp 10 lần qua mỗi bước ăn (bậc k+1 cao gấp 10 lần bậc k). Nếu loài E (Chim bói cá) ăn 50% từ D (bậc 3) và 50% từ C (bậc 2), mức tích lũy chất độc ở chim bói cá E sẽ như thế nào so với trường hợp nó chỉ ăn 100% Cá trắm cỏ C?',
        en: 'Mercury biomagnifies 10x per trophic step above Algae (1x). Kingfisher (E) normally eats 50% Perch (D, level 3: 100x) and 50% Grass Carp (C, level 2: 10x). How does E\'s exposure compare to eating 100% Grass Carp (C)?',
      },
      options: {
        vi: ['Cao hơn gấp nhiều lần (vì ăn cá rô D ở bậc cao mang lượng mercury cao gấp 10 lần so với cá trắm C)', 'Thấp hơn 10 lần', 'Hoàn toàn bằng nhau', 'Bằng 0 vì mercury tự bốc hơi'],
        en: ['Significantly higher (since Perch D at level 3 carries ~10x higher mercury than herbivorous Carp C)', '10x lower', 'Identical', 'Zero'],
      },
      answer: 0,
      explain: {
        vi: 'Ăn sinh vật tiêu thụ bậc cao (cá săn mồi D ở bậc 3) làm tăng vọt mức phơi nhiễm độc tố tích lũy sinh học so với ăn động vật ăn thực vật (cá trắm cỏ C ở bậc 2).',
        en: 'Feeding higher in the web (on predatory fish D rather than herbivorous carp C) sharply increases bioaccumulation of persistent toxins.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Phân tích cấu trúc và chức năng của một hệ sinh thái rừng ngập mặn ven biển. Tìm nhận định SAI về sinh thái học:',
        en: 'Analyze the structure and function of a coastal mangrove ecosystem. Identify the FLAWED ecological statement:',
      },
      steps: {
        vi: [
          'Bước 1: Cây đước, vẹt, mắm là sinh vật sản xuất chính cố định carbon ("blue carbon") rất hiệu quả vào sinh khối và bùn trầm tích.',
          'Bước 2: Phần lớn lá rụng của rừng ngập mặn không bị côn trùng ăn tươi mà rơi xuống nước làm thức ăn cho cua, còng và vi sinh vật phân giải trong chuỗi mùn bã hữu cơ.',
          'Bước 3: Các loài cá, tôm non sử dụng hệ rễ đan xen làm nơi trú ẩn tránh cá săn mồi lớn — đây là ví dụ về "loài kiến tạo sinh thái" (ecosystem engineer).',
          'Bước 4: Vì phần lớn lá cây đi qua chuỗi mùn bã chứ không bị ăn tươi trực tiếp, hiệu suất sinh thái truyền năng lượng từ thực vật sang cá, tôm luôn đạt trên 85%.',
        ],
        en: [
          'Step 1: Mangrove trees are primary producers storing abundant "blue carbon" in biomass and anoxic sediments.',
          'Step 2: Most fallen mangrove leaves enter the detritus food web processed by crabs and microbes rather than being grazed fresh.',
          'Step 3: Tangled prop roots shelter juvenile fish and shrimp, acting as physical ecosystem engineers.',
          'Step 4: Because energy flows mainly via detritus rather than grazing, trophic transfer efficiency from mangrove leaves to fish exceeds 85%.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Dù đi qua chuỗi mùn bã hữu cơ (lá rụng → vi khuẩn/nấm → giun/cua/nhuyễn thể → cá nhỏ), qua MỖI mắt xích chuyển hóa sinh học phần lớn năng lượng vẫn bị mất qua hô hấp tế bào (~80–90%), nên hiệu suất lên tới cá tôm vẫn chỉ dao động quanh ~10% mỗi bậc!',
        en: 'Step 4 is wrong! Detrital food chains still obey thermodynamics: each microbial or invertebrate step dissipates ~80–90% via respiration, keeping trophic efficiency around ~10% per step.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Quần xã', en: 'Advanced • Community' },
      q: {
        vi: 'Sự chuyển tiếp từ một cánh đồng cỏ bỏ hoang → cây bụi → rừng thông → rừng cây lá rộng ôn đới ổn định lâu dài gọi là diễn thế nguyên sinh hay thứ sinh, và trong quá trình này tổng sinh khối (B), độ phức tạp lưới thức ăn và tỉ lệ sản lượng thô/hô hấp (GPP/R) thay đổi ra sao khi tiến tới đỉnh cực (climax)?',
        en: 'During secondary ecological succession from an abandoned field to a mature climax forest, how do total biomass (B), food-web complexity, and the GPP/R ratio change?',
      },
      options: {
        vi: ['Tổng sinh khối và độ phức tạp lưới thức ăn TĂNG; tỉ lệ GPP/R ban đầu > 1 (tích lũy ròng dương mạnh) rồi tiến dần về xấp xỉ 1 ở trạng thái đỉnh cực cân bằng', 'Tổng sinh khối giảm dần về 0; GPP/R tăng lên vô cực', 'Lưới thức ăn ngày càng đơn giản chỉ còn 1 loài', 'Rừng đỉnh cực có GPP = 0'],
        en: ['Total biomass and food-web complexity INCREASE; GPP/R starts > 1 (rapid net accumulation) and approaches ~1 at mature climax equilibrium', 'Biomass drops to zero; GPP/R approaches infinity', 'Food web simplifies to 1 species', 'Climax forest has GPP = 0'],
      },
      answer: 0,
      explain: {
        vi: 'Ở giai đoạn đầu diễn thế, cây non quang hợp tích lũy nhanh (GPP > R, NPP cao). Khi rừng trưởng thành đỉnh cực, tổng sinh khối rất lớn khiến hô hấp cộng đồng (R) tăng ngang bằng GPP (GPP/R ≈ 1), hệ đạt cân bằng ổn định.',
        en: 'Early successional stages show GPP > R (net biomass gain); at climax, massive standing biomass elevates community respiration until GPP/R ≈ 1.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một quần thể cá vược trong hồ có năng lượng tích lũy đạt 15.000 kcal thuộc bậc dinh dưỡng cấp 3 (ăn giáp xác nhỏ). Biết hiệu suất sinh thái từ thực vật phù du (cấp 1) lên giáp xác nhỏ (cấp 2) là 12%, và từ giáp xác nhỏ lên cá vược là 10%. Tổng năng lượng tích lũy ở Thực vật phù du cần thiết để tạo ra lượng cá vược đó bằng bao nhiêu nghìn kcal (nhập theo nghìn kcal, ví dụ 1250)?',
        en: 'Bass at Trophic Level 3 hold 15,000 kcal of energy. Ecological efficiency is 12% from Phytoplankton (Level 1) to Zooplankton (Level 2), and 10% from Zooplankton to Bass (Level 3). How much energy (in THOUSANDS of kcal) is required at Level 1 (Phytoplankton)?',
      },
      accept: ['1250'],
      unitHint: { vi: 'nghìn kcal', en: 'thousand kcal' },
      explain: {
        vi: 'Năng lượng ở giáp xác nhỏ (cấp 2) = 15.000 / 10% = 150.000 kcal. Năng lượng ở thực vật phù du (cấp 1) = 150.000 / 12% = 1.250.000 kcal = 1250 nghìn kcal.',
        en: 'Level 2 (Zooplankton) = 15,000 / 0.10 = 150,000 kcal → Level 1 (Phytoplankton) = 150,000 / 0.12 = 1,250,000 kcal = 1,250 thousand kcal.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh thái học', en: 'Advanced • Ecology' },
      q: {
        vi: 'Trong nghiên cứu ảnh hưởng của số lượng loài sinh vật sản xuất (đa dạng thực vật) lên năng suất và độ ổn định của đồng cỏ thực nghiệm (thí nghiệm kinh điển của David Tilman tại Cedar Creek), kết luận quan trọng nhất thu được là gì?',
        en: 'What was the landmark conclusion from David Tilman\'s Cedar Creek grassland biodiversity experiments varying plant species richness?',
      },
      options: {
        vi: ['Các ô đồng cỏ có đa dạng loài thực vật CAO hơn luôn tạo năng suất sinh khối ổn định hơn qua các đợt hạn hán nhờ hiệu ứng bổ trợ ổ sinh thái (niche complementarity) và hiệu ứng bảo hiểm', 'Ô trồng chỉ 1 loài duy nhất luôn chống hạn tốt gấp 10 lần ô 16 loài', 'Số lượng loài không ảnh hưởng gì tới độ ổn định sinh khối', 'Đa dạng loài làm đất mất hết nitrogen'],
        en: ['More diverse plant plots consistently produced higher, more drought-resilient biomass due to niche complementarity and the insurance effect', 'Monocultures always outperformed 16-species plots during drought', 'Richness had zero effect on stability', 'Biodiversity depleted soil nitrogen'],
      },
      answer: 0,
      explain: {
        vi: 'Khi có nhiều loài cùng sinh trưởng (rễ nông/rễ sâu, đậu cố định đạm kết hợp cỏ C4), chúng tận dụng ánh sáng, nước, khoáng bổ sung cho nhau và có loài chịu hạn thay thế khi thời tiết cực đoan.',
        en: 'Combining functionally complementary species (e.g., deep/shallow roots, N-fixers + grasses) boosts total resource capture and buffers productivity against drought.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Hiện tượng "cân bằng động" và "khống chế sinh học" trong hệ sinh thái thể hiện qua dao động chu kỳ giữa quần thể Thỏ tuyết (con mồi) và Linh miêu (vật ăn thịt) ở Canada theo mô hình Lotka–Volterra có đặc điểm gì?',
        en: 'In the classic Canadian snowshoe hare and lynx Lotka–Volterra predator–prey cycles, what relationship characterizes their long-term population curves?',
      },
      options: {
        vi: ['Đỉnh số lượng của vật ăn thịt (Linh miêu) luôn đi SAU (lệch pha trễ hơn) đỉnh số lượng của con mồi (Thỏ tuyết), giúp cả hai cùng tồn tại ổn định quanh cân bằng mà không tuyệt diệt nhau', 'Đỉnh của Linh miêu luôn đi trước đỉnh của Thỏ 5 năm', 'Thỏ tăng thì Linh miêu giảm ngay lập tức', 'Cả hai loài đứng yên ở 1 con số cố định mãi mãi'],
        en: ['Lynx peaks consistently lag slightly BEHIND snowshoe hare peaks, creating coupled oscillations that regulate both populations without extinction', 'Lynx peaks lead hare peaks by 5 years', 'More hares immediately starve lynx', 'Both populations remain completely static'],
      },
      answer: 0,
      explain: {
        vi: 'Thỏ tăng → thức ăn dồi dào → Linh miêu sinh sản tăng theo (trễ pha) → săn bắt nhiều làm Thỏ giảm → Linh miêu thiếu ăn giảm theo → Thỏ lại hồi phục tạo chu kỳ ~10 năm nổi tiếng.',
        en: 'Rising prey fuels predator reproduction after a lag; heavy predation then drops prey numbers, causing predator decline and allowing prey recovery.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Biến đổi khí hậu', en: 'Advanced • Climate Impacts' },
      q: {
        vi: 'Sự ấm lên toàn cầu làm tăng nhiệt độ đất vùng đài nguyên (permafrost — tầng đất đóng băng vĩnh cửu vùng Bắc Cực) dẫn đến "vòng phản hồi dương" (positive feedback loop) nguy hiểm nào trong cấu trúc hệ sinh thái toàn cầu?',
        en: 'Arctic warming thaws permafrost soils, triggering which dangerous positive climate feedback loop?',
      },
      options: {
        vi: ['Đất băng tan đánh thức vi sinh vật phân giải lượng khổng lồ mùn hữu cơ bị đông lạnh hàng nghìn năm, giải phóng mạnh CO₂ và CH₄ (khí nhà kính mạnh) → làm Trái Đất nóng thêm nữa', 'Làm băng Bắc Cực đóng dày thêm gấp đôi', 'Làm rừng mưa nhiệt đới mọc phủ kín Bắc Cực chỉ trong 1 năm', 'Làm giảm nồng độ CO₂ khí quyển về 0'],
        en: ['Thawing unlocks ancient frozen organic carbon for rapid microbial decomposition, releasing massive CO₂ and CH₄ that accelerate warming further', 'Doubles Arctic ice thickness', 'Turns tundra into tropical rainforest in 1 year', 'Drops atmospheric CO₂ to zero'],
      },
      answer: 0,
      explain: {
        vi: 'Tầng đất đóng băng vĩnh cửu chứa lượng Carbon lớn gấp đôi toàn bộ khí quyển hiện nay; khi tan băng, vi sinh vật phân hủy kỵ khí sinh khí methane (CH₄) khuếch đại tốc độ nóng lên toàn cầu.',
        en: 'Permafrost holds vast stores of ancient organic carbon; thawing stimulates microbial respiration and methanogenesis, amplifying global warming.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Xét tháp năng lượng của một hệ sinh thái tự nhiên: Tảo lục (1.200.000 kcal) → Giáp xác (120.000 kcal) → Cá mương (14.400 kcal) → Cá quả (1.440 kcal). Có bao nhiêu phát biểu ĐÚNG: (1) Hiệu suất sinh thái bậc 3 so với bậc 2 là 12%; (2) Hiệu suất sinh thái giữa bậc 4 và bậc 1 là 0,12%; (3) Phần lớn năng lượng bị mất qua hô hấp và tỏa nhiệt; (4) Đây có thể là một tháp sinh thái đảo ngược nếu đổi sang đo năng suất cả năm?',
        en: 'Energy pyramid: Algae (1,200,000 kcal) → Crustacean (120,000 kcal) → Minnow (14,400 kcal) → Snakehead fish (1,440 kcal). Which statements are TRUE? (1) Transfer efficiency Level 2→3 is 12%; (2) Efficiency Level 1→4 is 0.12%; (3) Most energy dissipates via respiration/heat.',
      },
      options: {
        vi: ['Chỉ (1) đúng', 'Cả (1), (2), (3) đều đúng; (4) sai', 'Chỉ (2) và (4) đúng', 'Cả 4 phát biểu đều đúng'],
        en: ['Only (1) is true', '(1), (2), and (3) are true; (4) is false', 'Only (2) and (4) are true', 'All 4 are true'],
      },
      answer: 1,
      explain: {
        vi: '(1) 14.400 / 120.000 = 12% (Đúng). (2) 1.440 / 1.200.000 = 0,12% (Đúng). (3) Đúng. (4) Sai vì tháp năng lượng không bao giờ bị đảo ngược!',
        en: '(1) 14,400/120,000 = 12% (True). (2) 1,440/1,200,000 = 0.12% (True). (3) True. (4) False—energy pyramids can never invert.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Trong một hệ sinh thái đồng ruộng, tổng năng lượng bức xạ mặt trời chiếu xuống bề mặt ruộng lúa là 10⁸ kcal/ha/ngày, nhưng cây lúa chỉ hấp thụ và đồng hóa thành năng suất sơ cấp (quang hợp) đúng 2% lượng bức xạ đó. Hiệu suất sinh thái truyền từ Lúa sang Châu chấu là 10%, và từ Châu chấu sang Ếch là 8%. Hỏi năng lượng tích lũy ở quần thể Ếch đạt bao nhiêu nghìn kcal/ha/ngày (nhập theo nghìn kcal, ví dụ 16)?',
        en: 'Solar radiation hitting a rice paddy is 10⁸ kcal/ha/day, of which rice fixes 2% via photosynthesis. Transfer efficiency is 10% from Rice to Locusts, and 8% from Locusts to Frogs. How much energy (in THOUSANDS of kcal/ha/day) is stored in Frogs?',
      },
      accept: ['16'],
      unitHint: { vi: 'nghìn kcal/ha/ngày', en: 'thousand kcal/ha/day' },
      explain: {
        vi: 'Năng lượng lúa đồng hóa = 10⁸ × 2% = 2.000.000 kcal. Châu chấu = 2.000.000 × 10% = 200.000 kcal. Ếch = 200.000 × 8% = 16.000 kcal = 16 nghìn kcal/ha/ngày.',
        en: 'Rice = 10⁸ × 0.02 = 2,000,000 kcal → Locusts = 200,000 kcal → Frogs = 200,000 × 0.08 = 16,000 kcal = 16 thousand kcal/ha/day.',
      },
    },
  ],

  // =========================================================================
  // L4_2: DÒNG NĂNG LƯỢNG & HIỆU SUẤT SINH THÁI — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l4_2: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Nguồn năng lượng khởi đầu chủ yếu cung cấp cho hầu hết các hệ sinh thái trên Trái Đất đến từ đâu?',
        en: 'What is the primary initial energy source powering nearly all ecosystems on Earth?',
      },
      options: {
        vi: ['Năng lượng thủy triều', 'Ánh sáng Mặt Trời (được sinh vật sản xuất hấp thụ qua quang hợp)', 'Nhiệt từ núi lửa dưới đất', 'Gió mùa đông bắc'],
        en: ['Tidal energy', 'Sunlight (captured by producers via photosynthesis)', 'Volcanic geothermal heat', 'Seasonal monsoon winds'],
      },
      answer: 1,
      explain: {
        vi: 'Quang năng từ Mặt Trời đi vào hệ sinh thái thông qua sinh vật tự dưỡng quang hợp (thực vật, tảo, khuẩn lam) chuyển thành hóa năng trong chất hữu cơ.',
        en: 'Solar light energy enters ecosystems through photosynthetic autotrophs, which convert it into chemical energy in organic molecules.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Trong hệ sinh thái, năng lượng được truyền theo quy luật nào?',
        en: 'How does energy move through an ecosystem?',
      },
      options: {
        vi: ['Tuần hoàn khép kín quay ngược từ sinh vật phân giải về mặt trời', 'Truyền MỘT CHIỀU từ sinh vật sản xuất qua các bậc dinh dưỡng và thất thoát dần ra môi trường dưới dạng nhiệt', 'Tăng dần gấp 10 lần qua mỗi bậc dinh dưỡng', 'Đứng yên không thay đổi ở mọi loài'],
        en: ['Cyclically returned from decomposers back to the sun', 'Flows ONE-WAY through trophic levels and dissipates progressively as heat', 'Multiplies 10x at each higher trophic level', 'Remains static across all organisms'],
      },
      answer: 1,
      explain: {
        vi: 'Khác với vật chất tuần hoàn theo chu trình, dòng năng lượng truyền một chiều qua chuỗi thức ăn và liên tục thất thoát dưới dạng nhiệt không thể tái sử dụng để quang hợp lại.',
        en: 'Unlike cycling matter, energy flows unidirectionally from sunlight through trophic levels and exits as irrecoverable heat.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Khi truyền từ một bậc dinh dưỡng thấp lên bậc dinh dưỡng liền kề cao hơn, trung bình khoảng bao nhiêu phần trăm năng lượng được tích lũy chuyển hóa thành hiệu suất sinh thái, và bao nhiêu phần trăm bị thất thoát?',
        en: 'On average, roughly what percentage of energy transfers to the next higher trophic level, and what percentage is lost?',
      },
      options: {
        vi: ['Tích lũy ~90%, thất thoát ~10%', 'Tích lũy ~10% (hiệu suất sinh thái), thất thoát ~90%', 'Tích lũy 100%, không thất thoát', 'Tích lũy 50%, thất thoát 50%'],
        en: ['~90% transferred, ~10% lost', '~10% transferred (ecological efficiency), ~90% lost', '100% transferred, 0% lost', '50% transferred, 50% lost'],
      },
      answer: 1,
      explain: {
        vi: 'Quy tắc 10%: khoảng ~70% mất qua hô hấp và tỏa nhiệt, ~10% rơi rụng/chất thải, ~10% không sử dụng hoặc thất thoát khác → chỉ ~10% tích lũy thành sinh khối chuyển lên bậc trên.',
        en: 'The 10% rule: roughly 90% is lost to cellular respiration, heat, and unassimilated waste, leaving ~10% for the next level.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Công thức chuẩn để tính Hiệu suất sinh thái (H) giữa bậc dinh dưỡng cấp sau (n+1) và bậc dinh dưỡng liền trước (n) là gì?',
        en: 'What is the standard formula for Ecological Efficiency (H) between a higher trophic level (n+1) and the preceding level (n)?',
      },
      options: {
        vi: ['H = (Năng lượng bậc n / Năng lượng bậc n+1) × 100%', 'H = (Năng lượng bậc n+1 / Năng lượng bậc n) × 100%', 'H = Năng lượng bậc n+1 × Năng lượng bậc n', 'H = Năng lượng bậc n − Năng lượng bậc n+1'],
        en: ['H = (Energy at n / Energy at n+1) × 100%', 'H = (Energy at n+1 / Energy at n) × 100%', 'H = Energy at n+1 × Energy at n', 'H = Energy at n − Energy at n+1'],
      },
      answer: 1,
      explain: {
        vi: 'Hiệu suất sinh thái là tỉ lệ phần trăm chuyển hóa năng lượng giữa bậc dinh dưỡng sau so với bậc dinh dưỡng liền trước nó.',
        en: 'Trophic transfer efficiency equals (energy stored at level n+1 divided by energy at level n) × 100%.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Phần năng lượng LỚN NHẤT (~70%) bị mất đi ở mỗi bậc dinh dưỡng trong hệ sinh thái thoát ra qua quá trình sinh lý nào?',
        en: 'What physiological process accounts for the LARGEST share (~70%) of energy loss at each trophic level?',
      },
      options: {
        vi: ['Quá trình hô hấp tế bào và tỏa nhiệt ra môi trường', 'Quá trình quang hợp', 'Quá trình nguyên phân', 'Quá trình nhân đôi DNA'],
        en: ['Cellular respiration and metabolic heat dissipation', 'Photosynthesis', 'Mitosis', 'DNA replication'],
      },
      answer: 0,
      explain: {
        vi: 'Sinh vật sử dụng phần lớn năng lượng đồng hóa được cho hoạt động sống (vận động, duy trì thân nhiệt, trao đổi chất) qua hô hấp và phát tán dưới dạng nhiệt.',
        en: 'Most assimilated energy fuels cellular respiration for movement, thermoregulation, and metabolism, dissipating as heat.',
      },
    },
    {
      difficulty: 'easy',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Năng lượng tích lũy ở sinh vật sản xuất (bậc 1) của một đồng cỏ là 500.000 kcal, và ở sinh vật tiêu thụ bậc 1 (bậc 2) là 50.000 kcal. Hiệu suất sinh thái (%) giữa bậc 2 và bậc 1 bằng bao nhiêu?',
        en: 'Producers (Level 1) store 500,000 kcal and primary consumers (Level 2) store 50,000 kcal. What is the ecological efficiency (%) of this transfer?',
      },
      accept: ['10'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'H = (50.000 / 500.000) × 100% = 10%.',
        en: 'H = (50,000 / 500,000) × 100% = 10%.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Để thu được nhiều thực phẩm nuôi sống đông đảo dân cư nhất từ cùng một diện tích đất nông nghiệp có hạn, con người nên ưu tiên tiêu thụ thực phẩm ở bậc dinh dưỡng nào?',
        en: 'To feed the maximum human population from limited farmland, eating at which trophic level is most energy-efficient?',
      },
      options: {
        vi: ['Ăn trực tiếp thực vật (gạo, ngô, đậu, rau — bậc dinh dưỡng thấp nhất)', 'Chỉ ăn thịt hổ, sư tử (bậc dinh dưỡng cấp 4)', 'Chỉ ăn cá mập đại dương', 'Nuôi thật nhiều bò bằng ngũ cốc rồi chỉ ăn thịt bò'],
        en: ['Eating plant crops directly (rice, corn, legumes — lowest consumer level)', 'Eating apex carnivores', 'Eating only ocean sharks', 'Feeding grain to beef cattle and eating only beef'],
      },
      answer: 0,
      explain: {
        vi: 'Ăn trực tiếp sinh vật sản xuất (lúa, ngô, đậu) giúp tránh bước thất thoát ~90% năng lượng khi chuyển qua động vật ăn cỏ trung gian.',
        en: 'Plant-based staples eliminate the ~90% metabolic energy loss incurred by raising livestock on feed crops.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Giả sử thực vật có 100.000 kcal, nếu hiệu suất sinh thái mỗi bước là 10%, năng lượng ở Sinh vật tiêu thụ bậc 2 (bậc dinh dưỡng cấp 3) còn lại bao nhiêu kcal?',
        en: 'If producers hold 100,000 kcal and transfer efficiency is 10% per step, how much energy reaches Secondary Consumers (Trophic Level 3)?',
      },
      options: {
        vi: ['10.000 kcal', '1.000 kcal', '100 kcal', '10 kcal'],
        en: ['10,000 kcal', '1,000 kcal', '100 kcal', '10 kcal'],
      },
      answer: 1,
      explain: {
        vi: 'Cấp 1 (SVSX): 100.000 → Cấp 2 (SVTT bậc 1): 10.000 → Cấp 3 (SVTT bậc 2): 1.000 kcal.',
        en: 'Level 1: 100,000 → Level 2 (1° consumer): 10,000 → Level 3 (2° consumer): 1,000 kcal.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Theo định luật bảo toàn năng lượng (Nhiệt động lực học thứ I) và định luật Entropy (Nhiệt động lực học thứ II), vì sao hệ sinh thái cần phải liên tục nhận thêm năng lượng từ Mặt Trời mỗi ngày?',
        en: 'According to the laws of thermodynamics, why must ecosystems continuously receive fresh solar energy?',
      },
      options: {
        vi: ['Vì năng lượng không tự sinh ra và luôn bị tiêu tán thành nhiệt vô ích trong mọi quá trình sống nên hệ sinh thái là một hệ mở cần tiếp năng lượng liên tục', 'Vì Mặt Trời hút hết năng lượng của cây vào ban đêm', 'Vì năng lượng biến mất thành vật chất', 'Vì cây xanh không tích lũy được glucose'],
        en: ['Energy cannot be created and every transfer loses usable energy as heat (entropy), making ecosystems open systems requiring constant input', 'The sun sucks energy back at night', 'Energy disappears into matter', 'Plants cannot store glucose'],
      },
      answer: 0,
      explain: {
        vi: 'Mọi hoạt động sinh học đều tuân thủ các định luật nhiệt động lực học: mỗi lần chuyển hóa hóa năng đều có phần tỏa nhiệt làm tăng entropy nên phải có dòng năng lượng mới từ Mặt Trời bù đắp.',
        en: 'Every biochemical conversion loses free energy as heat (Second Law), so ecosystems must remain open to solar input.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Trên một đồng cỏ châu Phi, vì sao số lượng cá thể Sư tử (động vật ăn thịt đỉnh bảng) luôn ít hơn rất nhiều so với số lượng Linh dương (động vật ăn cỏ) và càng ít hơn hàng triệu lần so với số cây Cỏ?',
        en: 'On an African savanna, why are apex predators like lions vastly outnumbered by herbivores like gazelles and by savanna grasses?',
      },
      options: {
        vi: ['Do năng lượng suy giảm ~90% qua mỗi bậc dinh dưỡng nên bậc trên cùng chỉ đủ năng lượng duy trì một quần thể có sinh khối và số lượng nhỏ', 'Vì sư tử không biết sinh sản', 'Vì linh dương ăn thịt sư tử', 'Vì cỏ cần ít năng lượng hơn sư tử'],
        en: ['Because ~90% of energy is lost at each trophic step, leaving far less available energy to support top carnivores', 'Lions cannot reproduce', 'Gazelles eat lions', 'Grass needs less total energy than lions'],
      },
      answer: 0,
      explain: {
        vi: 'Giới hạn dòng năng lượng từ đáy tháp lên đỉnh quy định sức chứa tối đa của mỗi bậc dinh dưỡng, khiến động vật ăn thịt cỡ lớn luôn hiếm và cần vùng săn mồi rất rộng.',
        en: 'Energy attenuation along food chains limits the carrying capacity of upper trophic levels, keeping apex predators rare and wide-ranging.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Trong một hệ sinh thái ao hồ, sinh vật sản xuất tích lũy được 2.500.000 kcal. Sinh vật tiêu thụ bậc 1 tích lũy 300.000 kcal, và sinh vật tiêu thụ bậc 2 tích lũy 24.000 kcal. Hiệu suất sinh thái (%) giữa sinh vật tiêu thụ bậc 2 so với sinh vật tiêu thụ bậc 1 bằng bao nhiêu?',
        en: 'In a pond: Producers store 2,500,000 kcal; 1° consumers store 300,000 kcal; 2° consumers store 24,000 kcal. What is the ecological efficiency (%) from 1° consumers to 2° consumers?',
      },
      accept: ['8'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'H = (Năng lượng SVTT bậc 2 / Năng lượng SVTT bậc 1) × 100% = (24.000 / 300.000) × 100% = 8%.',
        en: 'H = (24,000 / 300,000) × 100% = 8%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Một con sâu ăn 200 J năng lượng từ lá cây. Trong đó 100 J bị thải ra ngoài theo phân, 60 J được dùng cho hô hấp tế bào, và chỉ 40 J được tích lũy để tăng trưởng sinh khối cơ thể sâu (sản lượng thứ cấp). Hiệu suất sản xuất (Production Efficiency = Tích lũy / Đồng hóa) của con sâu này là bao nhiêu?',
        en: 'A caterpillar consumes 200 J of plant material: 100 J passes out as feces, 60 J is used in cellular respiration, and 40 J goes into new growth (secondary production). What is its Production Efficiency (Growth / Assimilated energy)?',
      },
      options: {
        vi: ['20%', '40%', '50%', '60%'],
        en: ['20%', '40%', '50%', '60%'],
      },
      answer: 1,
      explain: {
        vi: 'Năng lượng ĐỒNG HÓA = Ăn vào - Thải phân = 200 - 100 = 100 J (chính bằng Hô hấp 60 J + Tăng trưởng 40 J). Hiệu suất sản xuất = 40 J / 100 J = 40%!',
        en: 'Assimilated energy = Ingested − Feces = 200 − 100 = 100 J (60 J respiration + 40 J growth). Production efficiency = 40 / 100 = 40%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh tính toán sự thất thoát và tích lũy năng lượng qua một chuỗi thức ăn 4 bậc: Cỏ → Thỏ → Cáo → Đại bàng. Phát hiện bước tính SAI:',
        en: 'A student analyzes energy transfer through a 4-level chain: Grass → Rabbit → Fox → Eagle. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Năng lượng tích lũy ở Cỏ là 10⁶ kcal; giả sử hiệu suất qua mỗi bậc đều là 10%.',
          'Bước 2: Năng lượng tích lũy ở Thỏ (bậc 2) là 10⁵ kcal (9 × 10⁵ kcal thất thoát/không chuyển lên thỏ).',
          'Bước 3: Năng lượng tích lũy ở Cáo (bậc 3) là 10⁴ kcal, và ở Đại bàng (bậc 4) là 10³ kcal.',
          'Bước 4: Nếu tính gộp tất cả 9 × 10⁵ kcal mất ở bước 1 và lượng mất ở bước 2, 3 thì tổng năng lượng mất đi sẽ được sinh vật phân giải biến thành ánh sáng trả lại cho Cỏ.',
        ],
        en: [
          'Step 1: Grass holds 10⁶ kcal; assume 10% ecological efficiency per step.',
          'Step 2: Rabbits (Level 2) store 10⁵ kcal (9 × 10⁵ kcal is lost or unassimilated).',
          'Step 3: Foxes (Level 3) store 10⁴ kcal, and Eagles (Level 4) store 10³ kcal.',
          'Step 4: Decomposers convert all this lost energy back into sunlight and return it to Grass.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai hoàn toàn! Sinh vật phân giải chỉ tái chế VẬT CHẤT (muối khoáng, CO₂, H₂O), còn năng lượng trong xác hữu cơ mà chúng sử dụng cuối cùng cũng tỏa ra môi trường dưới dạng NHIỆT vô ích, KHÔNG bao giờ quay lại thành ánh sáng cho cây!',
        en: 'Step 4 is wrong! Decomposers recycle matter (CO₂ and mineral nutrients), while the energy they extract also dissipates as heat and never returns to grass as usable energy.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong điều kiện sống tương đương, nhóm động vật nào thường có "Hiệu suất sản xuất" (tỉ lệ năng lượng đồng hóa dùng để tạo thịt/sinh khối mới thay vì đốt cháy giữ ấm) CAO HƠN?',
        en: 'Under comparable feeding conditions, which group of animals generally exhibits a HIGHER Production Efficiency (fraction of assimilated energy converted into new biomass rather than burned for body heat)?',
      },
      options: {
        vi: ['Động vật biến nhiệt (cá, côn trùng, lưỡng cư — không tốn năng lượng duy trì thân nhiệt cố định)', 'Động vật hằng nhiệt cỡ nhỏ (chuột chù, chim ruồi — tốn cực nhiều năng lượng giữ ấm cơ thể)', 'Thú ăn thịt đỉnh bảng luôn đạt 95%', 'Chim cánh cụt ở Nam Cực'],
        en: ['Ectotherms (fish, insects, amphibians — do not spend metabolic energy heating their bodies)', 'Tiny endotherms (shrews, hummingbirds — burn huge calories maintaining body temperature)', 'Apex mammals always reach 95%', 'Antarctic penguins'],
      },
      answer: 0,
      explain: {
        vi: 'Động vật biến nhiệt (cá đạt ~10–30%, côn trùng ~30–40%) không phải đốt thức ăn để sưởi ấm như chim và thú (chỉ ~1–3%), nên chuyển hóa thức ăn thành sinh khối/thịt hiệu quả hơn nhiều — giải thích vì sao nuôi cá tốn ít thức ăn tính trên 1 kg tăng trọng hơn nuôi bò/lợn!',
        en: 'Ectotherms (insects ~30–40%, fish ~10–30%) spend zero energy on homeothermic thermoregulation, converting far more feed into biomass than birds/mammals (~1–3%).',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một trang trại nuôi cá trắm (ăn thực vật thủy sinh) cần bao nhiêu kilôgam cỏ xanh/rong làm thức ăn để tăng thêm 10 kg sinh khối cá, nếu biết năng lượng trong 1 kg cỏ và 1 kg thịt cá tạm coi gần tương đương về hàm lượng calo trên trọng lượng tươi (hoặc tính trực tiếp hiệu suất chuyển hóa năng lượng giữa cỏ và cá là 12,5%)?',
        en: 'In an aquaculture pond, if energy conversion efficiency from aquatic grass to grass carp biomass is 12.5% (assuming equal caloric density per kg), how many KILOGRAMS of grass are needed to produce 10 kg of carp?',
      },
      accept: ['80'],
      unitHint: { vi: 'kg cỏ', en: 'kg grass' },
      explain: {
        vi: 'Lượng cỏ cần thiết = 10 kg / 12,5% = 10 / 0,125 = 80 kg cỏ.',
        en: 'Required grass = 10 kg / 0.125 = 80 kg.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Năng lượng mặt trời chiếu xuống bề mặt Trái Đất rất lớn, nhưng thực vật trên cạn thực tế chỉ đồng hóa được khoảng bao nhiêu phần trăm tổng bức xạ chiếu tới tán lá để quang hợp?',
        en: 'Roughly what small fraction of total incident solar radiation hitting Earth\'s vegetation is actually captured and fixed by photosynthesis?',
      },
      options: {
        vi: ['Khoảng 1% – 2% (đa số ánh sáng bị phản xạ, truyền xuyên qua lá, tỏa nhiệt hoặc nằm ngoài vùng quang phổ hấp thụ của diệp lục)', 'Khoảng 50% – 60%', 'Khoảng 90% – 95%', 'Khoảng 100%'],
        en: ['About 1% – 2% (most light is reflected, transmitted, heats leaves, or falls outside chlorophyll absorption wavelengths)', 'About 50% – 60%', 'About 90% – 95%', '100%'],
      },
      answer: 0,
      explain: {
        vi: 'Phần lớn quang năng mặt trời chiếu xuống bị mặt đất/nước hấp thụ tỏa nhiệt, phản xạ hoặc không rơi vào vùng ánh sáng đỏ/xanh tím của diệp lục → hiệu suất quang hợp toàn cầu chỉ ~1–2%.',
        en: 'Most incoming sunlight misses leaves, gets reflected, or falls outside PAR absorption peaks, leaving global photosynthetic efficiency around ~1–2%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Tại sao mô hình nông nghiệp truyền thống "VAC" (Vườn – Ao – Chuồng) ở Việt Nam lại có hiệu quả năng lượng và vật chất vượt trội so với chăn nuôi đơn lẻ?',
        en: 'Why does Vietnam\'s traditional integrated "VAC" system (Garden – Pond – Livestock) achieve superior ecological efficiency compared to isolated farming?',
      },
      options: {
        vi: ['Tận dụng chất thải và sản phẩm phụ của phân hệ này làm nguồn đầu vào (phân bón, thức ăn cá) cho phân hệ kia, giảm thất thoát vật chất và năng lượng thừa ra gây ô nhiễm', 'Vì trong ao không có vi sinh vật phân giải', 'Vì cá trong ao tự nhảy lên vườn tưới cây', 'Vì chuồng trại tạo ra ánh sáng mặt trời'],
        en: ['Recycles wastes and byproducts from each subsystem (manure fertilizes pond algae/garden; crop scraps feed livestock/fish), minimizing nutrient loss and pollution', 'Ponds lack decomposers', 'Fish jump onto garden beds', 'Barns generate sunlight'],
      },
      answer: 0,
      explain: {
        vi: 'VAC mô phỏng vòng tuần hoàn khép kín của hệ sinh thái tự nhiên: giảm phụ thuộc phân hóa học, tận dụng tối đa năng lượng sinh khối phụ phẩm và xử lý chất thải tại chỗ.',
        en: 'Integrated VAC mimics natural nutrient recycling, turning animal waste and crop residues into valuable feed and organic fertilizer.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Bài tập • Khá', en: 'Problem • Intermediate' },
      q: {
        vi: 'Cho tháp năng lượng: Cỏ (1.500.000 kcal) → Sâu (150.000 kcal) → Chim sâu (18.000 kcal) → Diều hâu (1.620 kcal). Hiệu suất sinh thái lần lượt ở 3 bước truyền năng lượng là:',
        en: 'Energy pyramid: Grass (1,500,000) → Caterpillar (150,000) → Warbler (18,000) → Hawk (1,620 kcal). What are the three step-by-step ecological efficiencies?',
      },
      options: {
        vi: ['10%, 12%, 9%', '10%, 10%, 10%', '12%, 10%, 8%', '15%, 12%, 9%'],
        en: ['10%, 12%, 9%', '10%, 10%, 10%', '12%, 10%, 8%', '15%, 12%, 9%'],
      },
      answer: 0,
      explain: {
        vi: 'Bước 1: 150.000 / 1.500.000 = 10%; Bước 2: 18.000 / 150.000 = 12%; Bước 3: 1.620 / 18.000 = 9%.',
        en: 'Step 1: 150k/1,500k = 10%; Step 2: 18k/150k = 12%; Step 3: 1,620/18k = 9%.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong sơ đồ phân bố năng lượng qua một bậc dinh dưỡng động vật (tổng năng lượng thức ăn ăn vào I = 100%): 3 phần đầu ra chính gồm những phần nào?',
        en: 'When an animal ingests food energy (I = 100%), into which three main fractions is that energy partitioned?',
      },
      options: {
        vi: ['Chất thải/phân không tiêu hóa (F) + Hô hấp tỏa nhiệt (R) + Tích lũy sinh khối/tăng trưởng (P)', 'Quang hợp + Hô hấp + Đóng băng', 'Nước tiểu + Ánh sáng phát ra + Oxygen', '100% đều biến thành xương'],
        en: ['Unassimilated feces/waste (F) + Cellular respiration/heat (R) + New biomass production/growth (P)', 'Photosynthesis + Respiration + Freezing', 'Urine + Bioluminescence + Oxygen', '100% turns into bone'],
      },
      answer: 0,
      explain: {
        vi: 'Phương trình cân bằng năng lượng động vật: I (Ăn vào) = F (Phân/chất thải) + A (Đồng hóa), trong đó A = R (Hô hấp) + P (Sản lượng tích lũy).',
        en: 'Energy budget: Ingestion (I) = Feces (F) + Respiration (R) + Production/Biomass (P).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Tại sao nuôi cá tra, cá basa hoặc dế mèn công nghiệp thường thân thiện với tài nguyên và phát thải khí nhà kính thấp hơn rất nhiều so với chăn nuôi bò thịt tính trên cùng 1 kg protein thu được?',
        en: 'Why do farmed crickets or freshwater fish require far less feed and emit far fewer greenhouse gases per kg of protein than beef cattle?',
      },
      options: {
        vi: ['Vì chúng là động vật biến nhiệt có hiệu suất sản xuất cao (không mất năng lượng giữ thân nhiệt ~38°C như bò) và vòng đời ngắn, cộng thêm bò nhai lại phát thải nhiều khí methane (CH₄)', 'Vì bò cần ăn gấp 100 lần ánh sáng mặt trời trực tiếp', 'Vì cá và dế không cần hô hấp', 'Vì protein trong dế không chứa nitrogen'],
        en: ['As ectotherms with high production efficiency they waste no calories on thermoregulation (~38°C), and unlike cattle they do not emit heavy enteric methane (CH₄)', 'Cattle absorb sunlight directly', 'Fish and crickets do not respire', 'Cricket protein lacks nitrogen'],
      },
      answer: 0,
      explain: {
        vi: 'Hệ số chuyển hóa thức ăn (FCR) của dế (~1,7 kg thức ăn/kg tăng trọng) và cá (~1,5–2 kg) vượt trội hơn hẳn bò thịt (~7–10 kg), giảm mạnh diện tích đất trồng thức ăn và khí CH₄.',
        en: 'Ectotherms achieve much better feed conversion ratios than endothermic cattle while avoiding ruminant enteric methane emissions.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Năng lượng tích lũy ở sinh vật sản xuất là 4 × 10⁶ kcal. Sinh vật tiêu thụ bậc 1 chỉ sử dụng được 25% năng lượng của sinh vật sản xuất làm thức ăn; trong lượng ăn vào đó, 40% thải ra ngoài qua phân/chất thải và 50% mất qua hô hấp tỏa nhiệt, phần còn lại mới tích lũy thành sinh khối của sinh vật tiêu thụ bậc 1. Hiệu suất sinh thái (%) giữa sinh vật tiêu thụ bậc 1 so với sinh vật sản xuất bằng bao nhiêu phần trăm (nhập số thập phân, ví dụ 2.5)?',
        en: 'Producers store 4 × 10⁶ kcal. Primary consumers ingest 25% of producer energy; of the ingested amount, 40% is lost as feces and 50% as respiration, leaving the rest for growth. What is the ecological efficiency (%) from producers to primary consumers?',
      },
      accept: ['2.5', '2,5'],
      tolerance: 0.05,
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Phần trăm năng lượng ăn vào = 25% năng lượng SVSX. Trong lượng ăn vào đó, phần tích lũy = 100% - 40% (phân) - 50% (hô hấp) = 10%. Vậy năng lượng tích lũy ở SVTT bậc 1 so với SVSX = 25% × 10% = 2,5%!',
        en: 'Ingested = 25% of producer energy. Retained growth = 100% − 40% − 50% = 10% of ingested → Ecological efficiency = 25% × 10% = 2.5%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một loài động vật ăn cỏ ăn 1000 kcal thực vật. Biết hiệu suất đồng hóa (Assimilated / Ingested) là 50%, và hiệu suất sản xuất (Production / Assimilated) là 20%. Lượng năng lượng mất đi qua hô hấp (R) của loài động vật này là bao nhiêu kcal?',
        en: 'An herbivore ingests 1,000 kcal of plants. Its assimilation efficiency (Assimilated/Ingested) is 50%, and its production efficiency (Growth/Assimilated) is 20%. How many kcal are expended on cellular respiration (R)?',
      },
      options: {
        vi: ['100 kcal', '400 kcal', '500 kcal', '800 kcal'],
        en: ['100 kcal', '400 kcal', '500 kcal', '800 kcal'],
      },
      answer: 1,
      explain: {
        vi: 'Năng lượng đồng hóa A = 1000 × 50% = 500 kcal (500 kcal còn lại là phân). Sản lượng tích lũy P = 500 × 20% = 100 kcal. Vậy năng lượng hô hấp R = A - P = 500 - 100 = 400 kcal.',
        en: 'Assimilated A = 1,000 × 0.50 = 500 kcal. Production P = 500 × 0.20 = 100 kcal → Respiration R = A − P = 400 kcal.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh phân tích dòng năng lượng của 2 hệ sinh thái có cùng GPP ban đầu (100.000 kcal): Hệ A (đồng cỏ) và Hệ B (rừng rậm nhiều tầng gỗ). Bước nào nhận định SAI?',
        en: 'A student compares energy allocation in a grassland (System A) vs. a mature forest (System B) with identical GPP (100,000 kcal). Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Hệ B (rừng) có lượng lớn mô thân gỗ sống cần duy trì hô hấp (R lớn) nên tỉ lệ R/GPP của rừng thường lớn hơn đồng cỏ.',
          'Bước 2: Phần lớn lá cỏ mềm dễ tiêu hóa nên tỉ lệ bị động vật ăn cỏ tiêu thụ tươi ở đồng cỏ thường cao hơn rừng gỗ.',
          'Bước 3: Ở rừng, phần lớn sản lượng sơ cấp tinh (NPP) đi vào tầng thảm mục (chuỗi mùn bã hữu cơ) nhờ giun đất, nấm, vi khuẩn phân giải.',
          'Bước 4: Vì rừng có tỉ lệ mất qua R lớn nên hiệu suất quang hợp hấp thụ ánh sáng Mặt Trời của rừng luôn bằng 0%.',
        ],
        en: [
          'Step 1: Mature forest (B) maintains massive living woody stem biomass, so its respiration fraction (R/GPP) exceeds that of grassland.',
          'Step 2: Soft herbaceous grass suffers higher direct herbivory rates than woody forest trees.',
          'Step 3: Most forest NPP enters the detritus pathway (leaf litter → fungi, earthworms, bacteria).',
          'Step 4: Because forest respiration R is high, forest photosynthetic efficiency of capturing sunlight equals 0%.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Dù R cao ở rừng già (khi NPP thu hẹp), tổng năng lượng quang hợp thô (GPP) của rừng nhiệt đới vẫn cực kỳ lớn nhờ nhiều tầng tán lá xanh hấp thụ ánh sáng hiệu quả quanh năm.',
        en: 'Step 4 is wrong! High maintenance respiration reduces net accumulation in mature forests, yet their multi-layered canopy still achieves high gross photosynthesis (GPP).',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Giả sử một con người cần trung bình 2.000 kcal mỗi ngày. Nếu một người ăn theo chuỗi thức ăn 3 bậc: Ngô → Thịt gà → Người (với hiệu suất sinh thái từ Ngô sang Thịt gà là 10%, và hiệu suất sử dụng năng lượng từ Thịt gà cho Người cũng là 10% — hay giả sử người cần trực tiếp 2.000 kcal thịt gà mà gà ăn ngô với hiệu suất 10%), hỏi cần bao nhiêu nghìn kcal từ Ngô mỗi ngày nếu người đó ăn 100% qua thịt gà (với cả 2 bước cùng hiệu suất 10%), so với ăn trực tiếp Ngô (cũng cần 2.000 kcal ngô)? Hãy tính tỉ số năng lượng Ngô cần dùng ở cách ăn thịt gà CHIA CHO cách ăn trực tiếp Ngô.',
        en: 'Assume 10% transfer efficiency at every step (Corn → Chicken → Human, and Corn → Human). How many TIMES more Corn energy is needed to sustain a human on 100% Chicken (3-level chain) compared to eating Corn directly (2-level chain)?',
      },
      accept: ['10'],
      unitHint: { vi: 'lần', en: 'times' },
      explain: {
        vi: 'Nếu người cần thu nạp lượng calo N từ thức ăn: ăn trực tiếp ngô (1 bước từ ngô → người) cần N/0,1 ngô; ăn thịt gà (2 bước: ngô → gà → người) cần N/(0,1×0,1) ngô → gấp đúng 1/0,1 = 10 lần lượng ngô!',
        en: 'Adding one extra trophic step (Chicken) with 10% efficiency multiplies the required primary-producer corn energy by 1 / 0.10 = 10 times.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Xét hai chuỗi thức ăn cùng bắt đầu từ Cỏ (cùng hiệu suất sinh thái 10% ở mọi bậc): Chuỗi 1: Cỏ → Thỏ → Cáo → Hổ; Chuỗi 2: Cỏ → Bò → Người. Nếu tổng sinh khối/năng lượng của Cỏ ở hai đồng cỏ bằng nhau (10⁶ kcal), năng lượng thu được ở Hổ (chuỗi 1) bằng bao nhiêu phần trăm so với năng lượng thu được ở Người (chuỗi 2)?',
        en: 'Two chains start with equal Grass (10⁶ kcal) and 10% efficiency per transfer: Chain 1 (Grass→Rabbit→Fox→Tiger) vs. Chain 2 (Grass→Cow→Human). What percentage of Human energy does the Tiger obtain?',
      },
      options: {
        vi: ['10% (bằng 1/10 so với Người)', '100% (bằng nhau)', '1% (bằng 1/100)', '1000% (gấp 10 lần)'],
        en: ['10% (1/10th of Human energy)', '100% (equal)', '1% (1/100th)', '1,000% (10x higher)'],
      },
      answer: 0,
      explain: {
        vi: 'Người ở bậc dinh dưỡng cấp 3: nhận 10⁶ × 0,1² = 10.000 kcal. Hổ ở bậc dinh dưỡng cấp 4: nhận 10⁶ × 0,1³ = 1.000 kcal. Tỉ lệ = 1.000 / 10.000 = 10%.',
        en: 'Human (Level 3) gets 10,000 kcal; Tiger (Level 4) gets 1,000 kcal → 1,000 / 10,000 = 10%.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Theo giả thuyết "Giới hạn năng lượng" (Energetic Hypothesis) về chiều dài chuỗi thức ăn, vì sao chuỗi thức ăn ở các hồ có năng suất sơ cấp cao hoặc ở vùng biển nước trồi vẫn hiếm khi dài hơn 5–6 bậc dù năng lượng đầu vào khá dồi dào?',
        en: 'Even in highly productive upwelling marine ecosystems, food chains rarely exceed 5–6 trophic levels. According to the Energetic Hypothesis, why?',
      },
      options: {
        vi: ['Do sự suy giảm theo cấp số nhân (× 0,1 mỗi bậc) làm năng lượng ở bậc 6 chỉ còn 10⁻⁵ (0,001%) so với sinh vật sản xuất — quá ít để duy trì một quần thể động vật ăn thịt ổn định tránh tuyệt chủng ngẫu nhiên', 'Vì cá mập sợ nước mặn ở bậc 6', 'Vì hiệu suất quang hợp tăng lên 99% ở bậc 6', 'Vì các loài bậc 5 tự phân giải thành đá'],
        en: ['Exponential attenuation (~0.1 per step) leaves only ~0.001% of producer energy by level 6—too little to support a viable breeding population of large predators', 'Sharks dislike salt at level 6', 'Photosynthesis reaches 99% at level 6', 'Level 5 species turn into rock'],
      },
      answer: 0,
      explain: {
        vi: 'Mỗi bậc tăng thêm đòi hỏi diện tích kiếm ăn tăng gấp ~10 lần nếu kích thước loài ăn thịt không đổi hoặc lớn hơn, dễ mất ổn định khi môi trường biến động nhẹ.',
        en: 'Because 90% drops out at each transfer, level 6 receives 1/100,000th of primary energy, insufficient for a viable predator population.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Nông dân dùng phân hữu cơ bón ruộng, thực chất cây lúa có hấp thụ trực tiếp năng lượng hóa học trong phân hữu cơ đó để thay thế ánh sáng Mặt Trời không?',
        en: 'When farmers apply organic compost/manure to a rice paddy, do the rice plants absorb chemical energy directly from the organic manure to replace sunlight?',
      },
      options: {
        vi: ['Không! Vi sinh vật phân giải phân hữu cơ thành các ion muối khoáng vô cơ (NH₄⁺, NO₃⁻, PO₄³⁻, K⁺...) cho rễ hút, còn năng lượng cho cây tổng hợp chất hữu cơ vẫn 100% lấy từ ÁNH SÁNG MẶT TRỜI', 'Có, rễ lúa nuốt chửng phân hữu cơ rồi bỏ luôn quang hợp', 'Có, phân hữu cơ tự biến thành tia UV dưới đất', 'Không, vì cây lúa không cần muối khoáng'],
        en: ['No! Decomposers break compost down into inorganic mineral ions (NH₄⁺, NO₃⁻, PO₄³⁻, K⁺) for root uptake, while energy for carbon fixation still comes 100% from sunlight', 'Yes, rice stops photosynthesizing', 'Yes, compost turns into UV light', 'No, rice needs zero minerals'],
      },
      answer: 0,
      explain: {
        vi: 'Phân hữu cơ cung cấp VẬT CHẤT (nguyên tố khoáng N, P, K và CO₂ giải phóng khi phân giải), KHÔNG cung cấp năng lượng trực tiếp cho thực vật tự dưỡng; năng lượng hóa học trong phân đã được vi sinh vật đất tiêu thụ cho hô hấp của chúng!',
        en: 'Compost supplies recycled mineral nutrients (N, P, K), while its chemical energy is respired by soil microbes; plants still rely solely on solar energy.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Một hồ nuôi cá nước ngọt được đầu tư thêm thức ăn công nghiệp bên ngoài để tăng sản lượng: Tảo trong hồ quang hợp tạo ra 600.000 kcal; đồng thời người nuôi thả thêm cám viên chứa 400.000 kcal cho cá ăn trực tiếp. Giả sử toàn bộ năng lượng cá đồng hóa để tăng trưởng sinh khối đạt hiệu suất 12% trên tổng nguồn năng lượng đầu vào (cả tảo và cám). Sản lượng năng lượng tích lũy thu được ở quần thể cá bằng bao nhiêu nghìn kcal?',
        en: 'A freshwater pond has 600,000 kcal of natural algae production PLUS 400,000 kcal of supplemental pellet feed added by farmers. If fish convert 12% of this combined energy input into harvestable fish biomass, how many THOUSAND kcal of fish biomass are produced?',
      },
      accept: ['120'],
      unitHint: { vi: 'nghìn kcal', en: 'thousand kcal' },
      explain: {
        vi: 'Tổng năng lượng đầu vào cho cá = 600.000 + 400.000 = 1.000.000 kcal. Sản lượng cá thu được = 1.000.000 × 12% = 120.000 kcal = 120 nghìn kcal.',
        en: 'Total input = 600,000 + 400,000 = 1,000,000 kcal → Fish biomass = 1,000,000 × 0.12 = 120,000 kcal = 120 thousand kcal.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Nếu tính theo đơn vị kcal/m²/năm trên cả Trái Đất, vì sao Đại dương khơi xa (Open Ocean) lại đóng góp khoảng 25%–30% tổng NPP toàn cầu dù NPP trên mỗi m² của nó rất thấp (tương đương vùng bán hoang mạc)?',
        en: 'Although the open ocean has a very low per-m² NPP (comparable to semi-deserts), why does it still contribute ~25%–30% of total global NPP?',
      },
      options: {
        vi: ['Vì đại dương khơi xa có tổng diện tích bề mặt cực kỳ khổng lồ (~65% diện tích toàn cầu)', 'Vì tảo biển sâu không cần ánh sáng và khoáng chất', 'Vì nước biển tự phát sáng xanh dương', 'Vì cá voi quang hợp mạnh hơn cây rừng'],
        en: ['Because the open ocean covers an enormous total surface area (~65% of Earth\'s surface)', 'Deep ocean algae need no light', 'Seawater generates blue sunlight', 'Whales photosynthesize'],
      },
      answer: 0,
      explain: {
        vi: 'Tổng sản lượng = NPP trung bình mỗi m² × Tổng diện tích. Dù mật độ tảo loãng do thiếu N, P, Fe ở tầng mặt khơi xa, diện tích mênh mông của đại dương tạo ra sản lượng cộng dồn rất lớn.',
        en: 'Total global contribution equals (NPP per unit area) × (Total area); the immense expanse of the open ocean offsets its low per-area productivity.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Khi rừng nhiệt đới bị chặt phá sạch, không chỉ nguồn gỗ mất đi mà nhiệt độ vi khí hậu vùng đất trống tăng cao và đất nhanh chóng bạc màu. Xét về mặt dòng năng lượng, khi thiếu tán lá xanh quang hợp, phần quang năng Mặt Trời chiếu xuống đất trống đi đâu?',
        en: 'When tropical forest canopy is clear-cut, what happens to the incoming solar energy that used to drive photosynthesis and transpiration?',
      },
      options: {
        vi: ['Chuyển trực tiếp thành bức xạ nhiệt làm nóng mặt đất và không khí xung quanh, đồng thời làm bốc hơi nhanh độ ẩm mặt đất khiến vi khí hậu khô nóng khắc nghiệt', 'Biến thành kim cương dưới lòng đất', 'Chuyển thành dòng điện xoay chiều', 'Làm mặt đất lạnh đóng băng'],
        en: ['Converts directly into sensible heat warming soil and air while accelerating surface drying, creating harsh hot microclimates', 'Turns into underground diamonds', 'Generates AC electricity', 'Freezes the soil'],
      },
      answer: 0,
      explain: {
        vi: 'Thay vì được tán lá chuyển thành hóa năng sinh khối và giải nhiệt qua thoát hơi nước (ẩn nhiệt bay hơi), quang năng đập thẳng xuống đất trơ chuyển thành nhiệt năng làm khô cằn đất.',
        en: 'Without canopy photosynthesis and evaporative cooling (transpiration), solar radiation heats bare ground directly and dries out soil.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một hệ sinh thái đồng cỏ có năng suất sơ cấp tinh (NPP) đạt 8.000 kcal/m²/năm. Có 20% lượng NPP này bị châu chấu tiêu thụ (ăn vào), phần còn lại chết tự nhiên đi vào lưới mùn bã. Trong lượng thức ăn châu chấu ăn vào, 50% bị thải ra phân và 35% chi cho hô hấp, phần còn lại tích lũy thành sinh khối châu chấu. Chim sẻ ăn hết 25% sản lượng châu chấu mới tạo thành và đồng hóa được 80% lượng ăn vào, trong đó mất 75% lượng đồng hóa cho hô hấp của chim sẻ. Năng lượng tích lũy mới của quần thể chim sẻ (tính theo kcal/m²/năm) bằng bao nhiêu?',
        en: 'Grassland NPP = 8,000 kcal/m²/yr. Locusts ingest 20% of NPP; of ingested energy, 50% is feces and 35% is respiration (remainder = locust growth). Sparrows ingest 25% of locust growth, assimilate 80% of what they eat, and spend 75% of assimilated energy on respiration. What is the new sparrow biomass production (in kcal/m²/yr)?',
      },
      accept: ['12'],
      unitHint: { vi: 'kcal/m²/năm', en: 'kcal/m²/yr' },
      explain: {
        vi: 'Châu chấu ăn vào = 8000 × 20% = 1600 kcal. Tích lũy ở châu chấu = 1600 × (100% - 50% - 35%) = 1600 × 15% = 240 kcal. Chim sẻ ăn vào = 240 × 25% = 60 kcal. Chim sẻ đồng hóa = 60 × 80% = 48 kcal. Tích lũy ở chim sẻ = 48 × (100% - 75%) = 48 × 25% = 12 kcal/m²/năm!',
        en: 'Locust ingest = 1,600 → Locust growth = 1,600 × 0.15 = 240 → Sparrow ingest = 240 × 0.25 = 60 → Sparrow assimilated = 60 × 0.80 = 48 → Sparrow growth = 48 × 0.25 = 12 kcal/m²/yr.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh thái định lượng', en: 'Advanced • Quantitative' },
      q: {
        vi: 'Trong nghiên cứu đại dương, yếu tố dinh dưỡng vi lượng nào (thường chỉ cần lượng vết cực nhỏ nhưng lại thiếu hụt nghiêm trọng ở các vùng biển Nam Đại Dương và Bắc Thái Bình Dương giàu Nitrate, Phosphate — gọi là vùng HNLC) đóng vai trò yếu tố giới hạn kìm hãm bùng nổ tảo quang hợp?',
        en: 'In High-Nutrient, Low-Chlorophyll (HNLC) ocean regions (like the Southern Ocean, rich in nitrate and phosphate yet low in algae), which trace micronutrient acts as the primary limiting factor curbing photosynthetic NPP?',
      },
      options: {
        vi: ['Nguyên tố Iron (Fe — cần thiết cho các cytochrome vận chuyển electron quang hợp và enzyme nitrogenase)', 'Nguyên tố Gold (Au)', 'Khí Helium (He)', 'Muối Sodium chloride (NaCl)'],
        en: ['Iron (Fe — essential cofactor for photosynthetic electron transport cytochromes and nitrogenase)', 'Gold (Au)', 'Helium (He)', 'Sodium chloride (NaCl)'],
      },
      answer: 0,
      explain: {
        vi: 'Thí nghiệm bón iron ngoài đại dương (IronEx) chứng minh dù N và P dư thừa, thiếu iron hòa tan (Fe²⁺/Fe³⁺) khiến diệp lục và chuỗi chuyền electron quang hợp của tảo không hoạt động mạnh được ("giả thuyết Iron" của John Martin).',
        en: 'Open-ocean iron-enrichment experiments proved trace dissolved iron limits phytoplankton photosynthesis in HNLC waters despite abundant N and P.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Một báo cáo khoa học so sánh dòng năng lượng qua hệ sinh thái đồng cỏ và hệ sinh thái hồ nước. Phát hiện nhận định SAI:',
        en: 'A report compares energy budgets of a grassland vs. a lake ecosystem. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Hiệu suất sinh thái truyền năng lượng giữa các bậc ở thủy vực thường nhỉnh hơn một chút (~12%–20%) so với đồng cỏ trên cạn (~5%–10%) vì tảo phù du ít mô sợi gỗ khó tiêu và động vật biến nhiệt dưới nước không tốn calo giữ ấm.',
          'Bước 2: Phần năng lượng thực vật thất thoát dưới dạng chất rơi rụng/lá chết không đi lên bậc động vật ăn cỏ nhưng vẫn nuôi sống toàn bộ mạng lưới vi sinh vật phân giải trong đất/đáy hồ.',
          'Bước 3: Trong một hệ sinh thái ổn định ở trạng thái cân bằng, tổng năng lượng đi vào (quang hợp + nhập ngoại) xấp xỉ bằng tổng năng lượng thoát ra qua hô hấp của toàn quần xã (SVSX + SVTT + SVPG).',
          'Bước 4: Vì cá ăn thịt đỉnh bảng (bậc 4) có hiệu suất sản xuất cao gấp 5 lần chim, nên tổng năng lượng tích lũy của cá bậc 4 bao giờ cũng lớn hơn tổng năng lượng tích lũy của tảo bậc 1.',
        ],
        en: [
          'Step 1: Aquatic trophic transfer efficiencies (~12–20%) often exceed terrestrial ones (~5–10%) because phytoplankton lack indigestible woody tissue and aquatic ectotherms save thermoregulation costs.',
          'Step 2: Ungrazed plant litter bypasses herbivores yet powers the decomposer food web.',
          'Step 3: At steady-state equilibrium, total energy input roughly balances total community respiration across producers, consumers, and decomposers.',
          'Step 4: Because apex fish have 5x higher production efficiency than birds, total energy stored at Level 4 always exceeds total energy stored in Level 1 algae.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai nguyên lý nhiệt động lực học! Dù hiệu suất truyền cao tới 20% mỗi bước, lên tới bậc 4 năng lượng cũng chỉ còn 0,2³ = 0,8% so với tảo bậc 1, KHÔNG bao giờ lớn hơn bậc 1 được.',
        en: 'Step 4 violates thermodynamics! Even at 20% transfer per step, Level 4 retains only 0.2³ = 0.8% of Level 1 energy, never exceeding producers.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Trong một lưới thức ăn ở biển, Cá ngừ (bậc dinh dưỡng cấp 4) lấy năng lượng qua 2 con đường từ Thực vật phù du (cấp 1, có 10.000.000 kcal): 70% năng lượng của Thực vật phù du đi qua chuỗi (Tảo → Giáp xác → Cá trích → Cá ngừ), 30% đi qua chuỗi dài hơn (Tảo → Giáp xác nhỏ → Giáp xác lớn → Cá nục → Cá ngừ). Giả sử hiệu suất sinh thái ở MỌI bước chuyển đều đúng bằng 10%. Tổng năng lượng tích lũy thu được ở Cá ngừ là bao nhiêu kcal?',
        en: 'Phytoplankton (10,000,000 kcal) feeds Tuna via two pathways (10% transfer efficiency at every step): 70% goes through a 4-level path (Algae→Krill→Herring→Tuna) and 30% goes through a 5-level path (Algae→Copepod→Krill→Mackerel→Tuna). What is the TOTAL energy (in kcal) accumulated in Tuna?',
      },
      accept: ['7300'],
      unitHint: { vi: 'kcal', en: 'kcal' },
      explain: {
        vi: 'Nhánh 1 (7.000.000 kcal Tảo, qua 3 bước truyền tới Cá ngừ bậc 4): 7.000.000 × 0,1³ = 7.000 kcal. Nhánh 2 (3.000.000 kcal Tảo, qua 4 bước truyền tới Cá ngừ bậc 5): 3.000.000 × 0,1⁴ = 300 kcal. Tổng năng lượng Cá ngừ = 7.000 + 300 = 7.300 kcal!',
        en: 'Path 1 (7,000,000 × 0.1³) = 7,000 kcal. Path 2 (3,000,000 × 0.1⁴) = 300 kcal. Total Tuna = 7,000 + 300 = 7,300 kcal.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Tối ưu sinh thái', en: 'Advanced • Optimization' },
      q: {
        vi: 'Một vùng nuôi thủy sản muốn tối đa hóa tổng sản lượng protein thu hoạch hàng năm trên mỗi hecta mặt nước hồ tự nhiên (không bổ sung cám bên ngoài). Dựa trên quy luật dòng năng lượng, chiến lược thả ghép đa loài nào hợp lý nhất?',
        en: 'To maximize annual fish protein harvest per hectare in an unfed natural pond, which polyculture stocking strategy best applies energy-flow principles?',
      },
      options: {
        vi: ['Ưu tiên thả ghép nhiều loài cá ăn ở bậc dinh dưỡng THẤP (như cá mè ăn thực vật phù du tầng mặt, cá trắm cỏ ăn rong tầng giữa, cá chép/trôi ăn mùn bã tầng đáy) và hạn chế tối đa cá dữ ăn cá', 'Chỉ thả duy nhất cá quả/cá lóc ăn thịt bậc 4', 'Chỉ nuôi cá mập con trong ao', 'Loại bỏ sạch tảo và thực vật thủy sinh khỏi ao'],
        en: ['Polyculture of low-trophic species partitioning habitats (surface planktivores, mid-water herbivores, bottom detritivores) while minimizing top piscivores', 'Stocking solely Level-4 predatory snakeheads', 'Stocking juvenile sharks only', 'Eradicating all algae and weeds'],
      },
      answer: 0,
      explain: {
        vi: 'Thả ghép cá ăn thực vật/phù du/mùn bã tận dụng triệt để bậc dinh dưỡng cấp 2 (tránh thất thoát ~90% qua bậc trung gian) và phân tầng không gian sống tránh cạnh tranh — đó chính là nguyên lý nuôi ghép "mè – trắm – trôi – chép" hiệu quả cao!',
        en: 'Low-trophic polyculture harvests energy close to the producer/detritus base (avoiding extra 90% losses) while partitioning vertical niches.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Hiện tượng "Nghịch lý làm giàu" (Paradox of Enrichment — do Rosenzweig mô tả) dự báo điều gì xảy ra nếu đột ngột bơm lượng cực lớn phân bón hóa học vào một hệ sinh thái hồ ổn định có chuỗi Tảo → Giáp xác ăn tảo?',
        en: 'What does Rosenzweig\'s "Paradox of Enrichment" predict if huge amounts of nutrient fertilizer suddenly enrich a stable Algae–Zooplankton lake?',
      },
      options: {
        vi: ['Biên độ dao động quần thể tảo và giáp xác phình to dữ dội gây mất ổn định (tảo nở hoa cực đại rồi sập mạnh kéo theo thiếu oxygen và sụp đổ quần thể giáp xác)', 'Cả tảo và giáp xác biến mất ngay trước khi tăng trưởng', 'Cá trong hồ tự biến thành tảo', 'Dao động quần thể trở nên phẳng lặng tuyệt đối'],
        en: ['Population oscillations destabilize into extreme boom-and-bust cycles (massive algal bloom followed by crash, hypoxia, and zooplankton collapse)', 'Both vanish before growing', 'Fish turn into algae', 'Oscillations flatten completely'],
      },
      answer: 0,
      explain: {
        vi: 'Tăng đột ngột sức chứa K (enrichment) làm phá vỡ điểm cân bằng ổn định giữa con mồi và vật ăn thịt, khuếch đại dao động cực đại dễ dẫn tới tuyệt chủng cục bộ hoặc phú dưỡng hóa chết cá.',
        en: 'Sharply raising prey carrying capacity destabilizes predator–prey equilibrium, driving violent boom-and-bust swings and potential crashes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một sinh vật tiêu thụ hấp thụ (đồng hóa) được 450 kcal/ngày. Biết tỉ lệ năng lượng dùng cho hô hấp tế bào cao gấp 4 lần phần năng lượng tích lũy để sinh trưởng sinh khối mới. Lượng năng lượng tích lũy thành sinh khối mới mỗi ngày là bao nhiêu kcal?',
        en: 'A consumer assimilates 450 kcal/day. Its respiratory energy expenditure (R) is 4 times larger than its net biomass growth (P). How many kcal/day go into net biomass growth (P)?',
      },
      accept: ['90'],
      unitHint: { vi: 'kcal/ngày', en: 'kcal/day' },
      explain: {
        vi: 'Ta có A = R + P = 4P + P = 5P = 450 kcal → P = 450 / 5 = 90 kcal/ngày (và R = 360 kcal/ngày).',
        en: 'A = R + P = 4P + P = 5P = 450 kcal → P = 450 / 5 = 90 kcal/day.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh học khí hậu', en: 'Advanced • Climate' },
      q: {
        vi: 'Tại sao tại vĩ độ nhiệt đới, vùng nước mặt đại dương thường trong xanh (rất ít tảo phù du, nghèo dinh dưỡng) trong khi vùng biển ôn đới/cực mùa xuân lại có màu xanh lục đục giàu cá?',
        en: 'Why are tropical open-ocean surface waters crystal-clear blue (oligotrophic, low algae), whereas temperate/polar spring seas turn murky green with dense plankton blooms?',
      },
      options: {
        vi: ['Nước mặt nhiệt đới ấm quanh năm tạo lớp phân tầng nhiệt (thermocline) vĩnh viễn ngăn muối khoáng N, P ở đáy sâu trồi lên; còn vùng ôn đới có sự xáo trộn theo mùa đưa khoáng chất từ đáy lên tầng sáng kích thích tảo nở hoa mùa xuân', 'Vì vùng nhiệt đới không có ánh sáng mặt trời', 'Vì nước lạnh không chứa oxygen', 'Vì cá nhiệt đới ăn hết toàn bộ muối biển'],
        en: ['Year-round warm surface water creates a permanent thermocline trapping nutrients in deep water, whereas seasonal mixing in temperate seas brings N and P up to sunlight for spring blooms', 'Tropics lack sunlight', 'Cold water lacks oxygen', 'Tropical fish eat all sea salt'],
      },
      answer: 0,
      explain: {
        vi: 'Sự phân tầng nhiệt cố định ở vùng biển khơi nhiệt đới khóa chặt N, P, Fe ở tầng sâu tối tăm, làm ánh sáng dồi dào trên mặt nhưng tảo vẫn "đói khoáng" (trừ các vùng nước trồi).',
        en: 'A permanent tropical thermocline prevents nutrient resupply from deep waters despite bright sunlight, limiting primary production.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • So sánh hệ sinh thái', en: 'Advanced • Ecosystems' },
      q: {
        vi: 'So sánh tỉ lệ sinh khối thực vật bị động vật ăn cỏ tiêu thụ trực tiếp giữa hai quần xã: (I) Tảo phù du biển và (II) Rừng gỗ lá rộng ôn đới. Nhận định nào ĐÚNG?',
        en: 'Comparing the percentage of NPP directly consumed fresh by herbivores in (I) pelagic marine phytoplankton vs. (II) temperate broadleaf forest, which statement is TRUE?',
      },
      options: {
        vi: ['Tỉ lệ bị ăn tươi ở (I) Tảo phù du biển rất cao (có thể tới ~40–80%) vì tế bào nhỏ, mềm dễ tiêu hóa; còn ở (II) Rừng gỗ rất thấp (<10–15%) vì phần lớn sinh khối nằm trong thân gỗ giàu lignin/cellulose khó tiêu và lá có độc tố bảo vệ', 'Tỉ lệ bị ăn tươi ở rừng gỗ là 95%', 'Động vật biển không ăn tảo phù du', 'Cả hai đều có tỉ lệ 100%'],
        en: ['Direct herbivory removes a far larger share of NPP in marine phytoplankton (~40–80%, soft edible cells) than in forests (<10–15%, woody lignin/cellulose and plant defenses)', 'Herbivores eat 95% of forest wood fresh', 'Marine animals do not eat algae', 'Both are 100%'],
      },
      answer: 0,
      explain: {
        vi: 'Ở biển, tảo đơn bào không cần thân gỗ nâng đỡ nên gần như toàn bộ sinh khối là phần mô quang hợp ăn được, bị động vật phù du gặm liên tục; ở rừng, >85% NPP rơi xuống nuôi chuỗi mùn bã đất.',
        en: 'Buoyant single-celled algae lack woody support and are rapidly grazed, whereas forests lock most carbon into structural wood and detrital litter.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Trong tính toán sinh thái học, nếu muốn nâng cao NĂNG SUẤT THU HOẠCH tối đa cho con người từ một hệ sinh thái tự nhiên mà không phá vỡ khả năng tự phục hồi, người ta phải dựa vào đại lượng sinh học nào để định hạn mức khai thác?',
        en: 'To determine sustainable harvest quotas for wild fisheries or forests without depleting the stock, managers rely primarily on:',
      },
      options: {
        vi: ['Tốc độ tăng trưởng sản lượng mới ròng (NPP hoặc sản lượng thứ cấp mới tái tạo hàng năm) — mức khai thác phải nhỏ hơn hoặc bằng tốc độ phục hồi tự nhiên (MSY — Maximum Sustainable Yield ở khoảng ~1/2 sức chứa K)', 'Khai thác sạch 100% tổng sinh khối hiện có ngay trong năm đầu tiên', 'Đếm số lượng loài vi khuẩn dưới đáy biển', 'Dựa vào giá bán trên thị trường bất kể số lượng cá còn lại'],
        en: ['Net annual biomass renewal rate (sustainable yield, keeping harvest ≤ regeneration rate and maintaining stock near peak growth ~K/2)', 'Harvesting 100% of standing biomass in year 1', 'Counting benthic bacteria', 'Market price regardless of stock size'],
      },
      answer: 0,
      explain: {
        vi: 'Khai thác bền vững chỉ thu phần "lãi sinh học" (sinh khối mới sinh thêm hàng năm) mà không ăn lẹm vào "vốn gốc" (quần thể bố mẹ sinh sản), thường tối đa khi duy trì quần thể quanh K/2 theo đường cong tăng trưởng logistic.',
        en: 'Maximum Sustainable Yield harvests only annual net recruitment—maximized around half of carrying capacity (K/2)—without eroding the breeding stock.',
      },
    },
  ],
};

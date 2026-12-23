import type { LessonQuizBankMap } from './types';

export const CH4_PART2_QUIZ_BANK: LessonQuizBankMap = {
  // =========================================================================
  // L4_3: SINH QUYỂN & CÁC CHU TRÌNH SINH - ĐỊA - HÓA — 40 CÂU (10/MỨC ĐỘ)
  // =========================================================================
  l4_3: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: '"Sinh quyển" (Biosphere) là cấp độ tổ chức sống lớn nhất trên Trái Đất, bao gồm:',
        en: 'The Biosphere, Earth\'s largest ecological level, comprises:',
      },
      options: {
        vi: ['Chỉ riêng rừng mưa nhiệt đới', 'Toàn bộ sinh vật sống và phần các lớp đất (thạch quyển), nước (thủy quyển), không khí (khí quyển) có sinh vật sinh sống', 'Chỉ phần lõi nóng chảy của Trái Đất', 'Chỉ tầng bình lưu không có sinh vật'],
        en: ['Only tropical rainforests', 'All living organisms on Earth together with the inhabited zones of the lithosphere, hydrosphere, and atmosphere', 'Only Earth\'s molten core', 'Only the lifeless upper stratosphere'],
      },
      answer: 1,
      explain: {
        vi: 'Sinh quyển là tổng hợp tất cả các hệ sinh thái trên hành tinh, trải dài từ đáy đại dương sâu tới tầng thấp khí quyển nơi sự sống tồn tại.',
        en: 'The biosphere encompasses all global ecosystems across land, oceans, and the lower atmosphere where life exists.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Trong chu trình sinh-địa-hóa, vật chất (các nguyên tố như C, N, P, H₂O) vận động như thế nào trong hệ sinh thái?',
        en: 'In biogeochemical cycles, how do matter and chemical elements (C, N, P, H₂O) move through ecosystems?',
      },
      options: {
        vi: ['Truyền một chiều rồi biến mất vĩnh viễn khỏi Trái Đất', 'Tuần hoàn lặp đi lặp lại giữa môi trường vô sinh và quần xã sinh vật', 'Chỉ tồn tại trong cơ thể động vật ăn thịt', 'Bốc hơi hết ra ngoài vũ trụ'],
        en: ['Flow one-way and vanish permanently', 'Cycle continuously between abiotic reservoirs and living biotic communities', 'Stay locked inside carnivores forever', 'Escape completely into space'],
      },
      answer: 1,
      explain: {
        vi: 'Khác với năng lượng truyền một chiều, các nguyên tố hóa học được tái chế liên tục qua quang hợp, chuỗi thức ăn và sinh vật phân giải.',
        en: 'Unlike unidirectional energy flow, chemical nutrients cycle endlessly between abiotic reservoirs and living organisms.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Trong chu trình Carbon, Carbon đi từ môi trường vô sinh (dạng khí CO₂) vào quần xã sinh vật chủ yếu thông qua quá trình nào?',
        en: 'In the Carbon cycle, how does inorganic CO₂ primarily enter living communities?',
      },
      options: {
        vi: ['Hô hấp của động vật', 'Quang hợp của sinh vật sản xuất (thực vật, tảo, vi khuẩn quang hợp)', 'Đốt cháy xăng dầu', 'Sự đóng băng của nước'],
        en: ['Animal respiration', 'Photosynthesis by producers (plants, algae, cyanobacteria)', 'Burning gasoline', 'Freezing of seawater'],
      },
      answer: 1,
      explain: {
        vi: 'Sinh vật sản xuất hấp thụ khí CO₂ (hoặc ion HCO₃⁻ trong nước) và khử thành hợp chất hữu cơ glucose qua quang hợp.',
        en: 'Producers fix inorganic CO₂ into organic carbohydrates via photosynthesis.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Khí Nitrogen phân tử (N₂) chiếm khoảng 78% thể tích khí quyển, nhưng thực vật trên cạn hấp thụ Nitrogen chủ yếu dưới hai dạng ion hòa tan nào từ đất?',
        en: 'Although N₂ makes up ~78% of air, terrestrial plants absorb nitrogen from soil mainly in which two dissolved ionic forms?',
      },
      options: {
        vi: ['Khí N₂ nguyên chất và khí NH₃ bay hơi', 'Ion Ammonium (NH₄⁺) và ion Nitrate (NO₃⁻)', 'Nitric acid đậm đặc', 'Protein động vật nguyên vẹn'],
        en: ['Pure N₂ gas and NH₃ vapor', 'Ammonium (NH₄⁺) and Nitrate (NO₃⁻) ions', 'Concentrated nitric acid', 'Intact animal proteins'],
      },
      answer: 1,
      explain: {
        vi: 'Thực vật không thể phá vỡ liên kết ba bền vững của N₂; rễ cây chỉ hấp thụ được dạng đạm khoáng dễ tiêu NH₄⁺ và NO₃⁻.',
        en: 'Plants cannot break the triple bond of atmospheric N₂ directly and must absorb fixed NH₄⁺ and NO₃⁻ ions through roots.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Nhóm sinh vật nào có khả năng biến đổi khí N₂ tự do trong không khí thành NH₃ / NH₄⁺ nhờ có hệ enzyme nitrogenase (như vi khuẩn sống cộng sinh trong nốt sần rễ cây họ Đậu)?',
        en: 'Which organisms convert atmospheric N₂ gas into ammonia/ammonium (NH₃ / NH₄⁺) using nitrogenase (e.g., Rhizobium in legume root nodules)?',
      },
      options: {
        vi: ['Nấm men bia', 'Vi khuẩn cố định đạm (Rhizobium, Azotobacter, một số vi khuẩn lam)', 'Động vật ăn cỏ', 'Cây thông'],
        en: ['Brewer\'s yeast', 'Nitrogen-fixing bacteria (Rhizobium, Azotobacter, certain cyanobacteria)', 'Herbivores', 'Pine trees'],
      },
      answer: 1,
      explain: {
        vi: 'Chỉ một số vi sinh vật nhân sơ sở hữu phức hợp enzyme nitrogenase mới bẻ gãy được liên kết ba N≡N để cố định đạm sinh học.',
        en: 'Only certain prokaryotes (free-living or symbiotic nitrogen-fixing bacteria) carry the nitrogenase enzyme complex.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Các quá trình chính trả lại Carbon dưới dạng khí CO₂ từ sinh vật và vỏ Trái Đất ra khí quyển gồm những quá trình nào?',
        en: 'Which processes return carbon as CO₂ back to the atmosphere?',
      },
      options: {
        vi: ['Hô hấp của sinh vật, phân giải xác hữu cơ của vi sinh vật, cháy rừng và đốt nhiên liệu hóa thạch', 'Chỉ duy nhất quá trình quang hợp', 'Chỉ có sự bốc hơi của nước biển', 'Quá trình cố định đạm của vi khuẩn'],
        en: ['Respiration, microbial decomposition, wildfires, and burning fossil fuels', 'Photosynthesis alone', 'Evaporation of ocean water alone', 'Bacterial nitrogen fixation'],
      },
      answer: 0,
      explain: {
        vi: 'Mọi sinh vật đều hô hấp thải CO₂; ngoài ra hoạt động đốt than đá, dầu mỏ, khí đốt của con người làm lượng CO₂ phát thải vượt xa tốc độ hấp thụ tự nhiên.',
        en: 'Cellular respiration, decomposition, fires, and combustion of coal/oil/gas release CO₂ back into the air.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Trong chu trình Nước (chu trình thủy sinh), nguồn động lực năng lượng chính giúp nước từ đại dương, sông hồ bốc hơi lên khí quyển tạo mây và mưa là:',
        en: 'What primary energy source drives evaporation of water from oceans and land into the global water cycle?',
      },
      options: {
        vi: ['Sức hút của Mặt Trăng', 'Năng lượng bức xạ Mặt Trời', 'Từ trường Trái Đất', 'Hoạt động hô hấp của cá'],
        en: ['Lunar gravity', 'Solar radiation energy', 'Earth\'s magnetic field', 'Fish respiration'],
      },
      answer: 1,
      explain: {
        vi: 'Nhiệt từ Mặt Trời làm bốc hơi nước từ đại dương, đất ẩm và thúc đẩy thoát hơi nước qua lá cây; trọng lực kéo nước mưa rơi xuống trở lại mặt đất và chảy ra biển.',
        en: 'Solar heat powers evaporation and plant transpiration, while gravity pulls condensed precipitation back to land and sea.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Sự gia tăng nồng độ khí CO₂, CH₄ và N₂O trong khí quyển do hoạt động công nghiệp, giao thông và nông nghiệp của con người gây ra hiện tượng nào sau đây?',
        en: 'Rising atmospheric concentrations of CO₂, CH₄, and N₂O from human industry and agriculture intensify which global phenomenon?',
      },
      options: {
        vi: ['Làm nguội toàn cầu xuống -50°C', 'Tăng cường hiệu ứng nhà kính, gây biến đổi khí hậu và nóng lên toàn cầu', 'Làm tăng lượng khí oxygen lên 50%', 'Làm biến mất hoàn toàn nước biển'],
        en: ['Global cooling to -50°C', 'Enhanced greenhouse effect, driving global warming and climate change', 'Raising oxygen to 50%', 'Eliminating Earth\'s oceans'],
      },
      answer: 1,
      explain: {
        vi: 'Các khí nhà kính giữ lại bức xạ hồng ngoại phát ra từ mặt đất, làm nhiệt độ trung bình toàn cầu tăng lên và kéo theo băng tan, nước biển dâng, bão lũ cực đoan.',
        en: 'Greenhouse gases trap outgoing infrared heat, warming Earth\'s climate and triggering sea-level rise and extreme weather.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Quá trình nào trong chu trình Nitrogen chuyển đổi ion Nitrate (NO₃⁻) trong đất kỵ khí trở lại thành khí N₂ bay lên bầu khí quyển (làm mất đạm trong đất nếu đất úng nước kéo dài)?',
        en: 'Which process in the Nitrogen cycle converts soil nitrate (NO₃⁻) under anaerobic conditions back into N₂ gas returning to the atmosphere?',
      },
      options: {
        vi: ['Cố định đạm', 'Phản nitrate hóa (Denitrification — do vi khuẩn kỵ khí thực hiện)', 'Quang hợp', 'Ammonium hóa'],
        en: ['Nitrogen fixation', 'Denitrification (by anaerobic denitrifying bacteria)', 'Photosynthesis', 'Ammonification'],
      },
      answer: 1,
      explain: {
        vi: 'Khi đất bí, ngập úng thiếu oxygen, vi khuẩn phản nitrate hóa sử dụng NO₃⁻ làm chất nhận điện tử thay O₂ và giải phóng N₂, N₂O ra khí quyển.',
        en: 'In waterlogged anoxic soils, denitrifying bacteria reduce NO₃⁻ to N₂ gas, depleting usable soil nitrogen.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Những khu hệ sinh học lớn (Biome) phân bố trên Trái Đất theo vĩ độ và độ cao (như Rừng mưa nhiệt đới, Thảo nguyên, Hoang mạc, Đài nguyên) được quyết định chủ yếu bởi hai yếu tố khí hậu nào?',
        en: 'The global distribution of major terrestrial biomes (tropical rainforest, savanna, desert, tundra) is governed primarily by which two climatic factors?',
      },
      options: {
        vi: ['Nhiệt độ trung bình và Lượng mưa (độ ẩm)', 'Áp suất khí quyển và độ sâu đại dương', 'Tốc độ gió và độ mặn đất', 'Nồng độ khí hiếm Argon và Neon'],
        en: ['Mean temperature and Precipitation (moisture)', 'Atmospheric pressure and ocean depth', 'Wind speed and salinity', 'Argon and Neon levels'],
      },
      answer: 0,
      explain: {
        vi: 'Sự kết hợp giữa nhiệt độ và lượng mưa theo vĩ độ (từ xích đạo lên hai cực) và theo đai cao tạo nên sự phân hóa các khu sinh học (biome) đặc trưng.',
        en: 'Regional patterns of temperature and precipitation largely determine which climax terrestrial biome dominates an area.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Tại sao sau những trận mưa dông có sấm sét, cây cối trên đồng ruộng thường xanh tốt hơn hẳn?',
        en: 'Why do crops often grow noticeably greener after summer thunderstorms with lightning?',
      },
      options: {
        vi: ['Nhiệt độ cực cao của tia sét giúp N₂ và O₂ không khí phản ứng tạo nitrogen oxide, hòa tan vào nước mưa tạo NO₃⁻ (cố định đạm vật lý) cung cấp phân đạm tự nhiên cho đất', 'Tia sét biến nước mưa thành glucose', 'Sấm sét làm chết hết toàn bộ vi khuẩn cố định đạm', 'Tia sét cung cấp trực tiếp ion iron Fe²⁺ từ bầu trời'],
        en: ['High-energy lightning splits N₂ to react with O₂, forming nitrogen oxides that dissolve in rain as usable nitrate (NO₃⁻) fertilizer', 'Lightning turns rainwater into glucose', 'Thunder kills all nitrogen-fixing bacteria', 'Lightning rains down iron ions'],
      },
      answer: 0,
      explain: {
        vi: 'Ngoài cố định đạm sinh học (~90%), tia sét đóng góp cố định đạm lý-hóa tự nhiên giúp bổ sung ion NO₃⁻ vào đất qua nước mưa.',
        en: 'Atmospheric lightning fixation oxidizes N₂ into nitrogen oxides, delivering dissolved nitrate (NO₃⁻) to soil via rain.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một học sinh tóm tắt 4 bước trong chu trình Nitrogen. Phát hiện bước mô tả SAI kiến thức sinh học:',
        en: 'A student outlines 4 steps of the Nitrogen cycle. Identify the scientifically FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: Vi khuẩn cố định đạm (Rhizobium, Azotobacter) chuyển hóa N₂ khí quyển thành NH₃/NH₄⁺.',
          'Bước 2: Vi khuẩn nitrate hóa (Nitrosomonas, Nitrobacter) oxy hóa NH₄⁺ thành NO₂⁻ rồi thành NO₃⁻ cho thực vật dễ hấp thụ.',
          'Bước 3: Thực vật đồng hóa NH₄⁺ và NO₃⁻ để tổng hợp amino acid, protein và acid nucleic truyền sang động vật qua thức ăn.',
          'Bước 4: Vi khuẩn phản nitrate hóa chuyển hóa trực tiếp khí N₂ trong không khí thành protein cho cây họ Đậu hấp thụ qua lá.',
        ],
        en: [
          'Step 1: Nitrogen-fixing bacteria convert atmospheric N₂ into NH₃/NH₄⁺.',
          'Step 2: Nitrifying bacteria (Nitrosomonas, Nitrobacter) oxidize NH₄⁺ to NO₂⁻ and then NO₃⁻.',
          'Step 3: Plants assimilate NH₄⁺ and NO₃⁻ into amino acids and nucleic acids, passing nitrogen to animals.',
          'Step 4: Denitrifying bacteria convert atmospheric N₂ gas directly into protein absorbed through legume leaves.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Vi khuẩn phản nitrate hóa làm điều ngược lại: khử NO₃⁻ trong đất thành khí N₂ thoát trở lại bầu khí quyển.',
        en: 'Step 4 is wrong! Denitrifiers reduce soil NO₃⁻ back into N₂ gas returning to the air; they do not turn N₂ into leaf protein.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Nông dân thường xới đất cho tơi xốp, thoáng khí trước khi gieo trồng và tránh để ruộng ngập úng kéo dài vì lý do trực tiếp nào liên quan đến chu trình Nitrogen?',
        en: 'Why do farmers till soil for good aeration and drain prolonged waterlogging in relation to the Nitrogen cycle?',
      },
      options: {
        vi: ['Ngăn chặn vi khuẩn phản nitrate hóa kỵ khí phát triển làm mất đạm NO₃⁻ thành khí N₂ bay mất, đồng thời cung cấp O₂ cho vi khuẩn nitrate hóa hiếu khí và hô hấp rễ', 'Để vi khuẩn phản nitrate hóa phát triển mạnh hơn', 'Để khí N₂ bay vào rễ nhanh gấp 10 lần', 'Để tiêu diệt toàn bộ giun đất'],
        en: ['To suppress anaerobic denitrifying bacteria that waste soil NO₃⁻ as N₂ gas, while supplying O₂ for nitrifiers and root respiration', 'To boost anaerobic denitrification', 'To force N₂ gas into roots', 'To kill all earthworms'],
      },
      answer: 0,
      explain: {
        vi: 'Đất thoáng khí giàu O₂ thúc đẩy vi khuẩn nitrate hóa hiếu khí tạo NO₃⁻ và ức chế vi khuẩn phản nitrate hóa kỵ khí gây thất thoát phân đạm.',
        en: 'Well-aerated soils promote aerobic nitrification and inhibit anaerobic denitrification losses.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Hiện tượng "Acid hóa đại dương" (Ocean Acidification — đe dọa nghiêm trọng các rạn san hô và động vật có vỏ CaCO₃ như trai, hàu) là hậu quả trực tiếp của việc đại dương hấp thụ quá nhiều chất gì?',
        en: 'Ocean acidification—which threatens coral reefs and calcifying shellfish—is directly caused by seawater absorbing excess:',
      },
      options: {
        vi: ['Khí O₂ từ tảo biển', 'Khí CO₂ dư thừa từ khí quyển (phản ứng với nước tạo carbonic acid H₂CO₃, làm giảm pH nước biển và giảm ion carbonate CO₃²⁻)', 'Khí Nitrogen (N₂)', 'Muối NaCl tự nhiên'],
        en: ['Oxygen from algae', 'Excess atmospheric CO₂ (forming carbonic acid H₂CO₃, lowering ocean pH and depleting carbonate ions CO₃²⁻ needed for CaCO₃ shells)', 'Nitrogen gas (N₂)', 'Natural sea salt'],
      },
      answer: 1,
      explain: {
        vi: 'Đại dương hấp thụ ~25–30% lượng CO₂ nhân tạo; CO₂ + H₂O ⇄ H₂CO₃ ⇄ H⁺ + HCO₃⁻ làm tăng H⁺ (giảm pH) và H⁺ kết hợp CO₃²⁻ khiến san hô, sò ốc khó kết tủa vỏ CaCO₃.',
        en: 'Dissolved CO₂ forms carbonic acid, releasing H⁺ ions that lower pH and consume carbonate (CO₃²⁻) ions needed to build CaCO₃ skeletons.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một cánh rừng trồng mới rộng 100 hecta giúp hấp thụ ròng trung bình 12 tấn CO₂ trên mỗi hecta mỗi năm. Một chiếc xe ô tô chạy xăng trung bình thải ra 4 tấn CO₂/năm. Tổng lượng CO₂ hấp thụ hàng năm của 100 hecta rừng này bù đắp vừa đủ cho lượng khí thải của bao nhiêu chiếc ô tô mỗi năm?',
        en: 'A 100-hectare reforested tract sequesters a net 12 metric tons of CO₂ per hectare per year. An average gasoline car emits 4 metric tons of CO₂ per year. How many cars\' annual emissions are offset by this 100-hectare forest?',
      },
      accept: ['300'],
      unitHint: { vi: 'chiếc ô tô', en: 'cars' },
      explain: {
        vi: 'Tổng CO₂ rừng hấp thụ mỗi năm = 100 ha × 12 tấn/ha = 1200 tấn CO₂/năm. Số ô tô bù đắp được = 1200 / 4 = 300 chiếc.',
        en: 'Annual sequestration = 100 ha × 12 t/ha = 1,200 tons CO₂/yr → 1,200 / 4 = 300 cars.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Điểm khác biệt rất quan trọng giữa "Chu trình Phosphorus (P)" so với "Chu trình Carbon (C) và Chu trình Nitrogen (N)" trong sinh quyển là gì?',
      en: 'What is a major structural difference between the Phosphorus (P) cycle and the Carbon (C) or Nitrogen (N) cycles?',
      },
      options: {
        vi: ['Chu trình Phosphorus KHÔNG có pha khí quyển đáng kể (P chủ yếu luân chuyển qua phong hóa đá trầm tích, đất, sinh vật và đại dương dưới dạng PO₄³⁻)', 'Phosphorus chiếm 78% không khí', 'Sinh vật không cần Phosphorus để tạo ATP hay DNA', 'Phosphorus chỉ tồn tại trong mây mưa'],
        en: ['The Phosphorus cycle has NO significant atmospheric gaseous phase (P moves locally through weathering rocks, soil PO₄³⁻, organisms, and sediments)', 'Phosphorus makes up 78% of air', 'Organisms need no P for ATP or DNA', 'Phosphorus exists only in rain clouds'],
      },
      answer: 0,
      explain: {
        vi: 'C và N có bể chứa khổng lồ dạng khí trong khí quyển (CO₂, N₂); ngược lại P chủ yếu ở dạng rắn/hòa tan (PO₄³⁻ từ đá phosphate) nên luân chuyển chậm hơn và thường là yếu tố giới hạn cho cây và hồ nước ngọt.',
        en: 'Unlike gaseous C and N cycles, phosphorus lacks an atmospheric gas phase and moves slowly via rock weathering and soil/water phosphate (PO₄³⁻).',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong ao hồ nước ngọt, hiện tượng "Phú dưỡng hóa" (Eutrophication — tảo lam bùng phát phủ xanh mặt nước rồi chết làm cá chết ngạt hàng loạt) thường do sự dư thừa chất dinh dưỡng nào rửa trôi từ đồng ruộng và nước thải sinh hoạt?',
        en: 'Cultural eutrophication (explosive algal blooms followed by oxygen depletion and fish kills in lakes) is primarily triggered by excess runoff of which limiting nutrients?',
      },
      options: {
        vi: ['Nitrogen (NO₃⁻, NH₄⁺) và Phosphorus (PO₄³⁻) từ phân bón hóa học và chất tẩy rửa', 'Khí Oxygen và Argon', 'Cát và sỏi đá vôi sạch', 'Khí Hydrogen và Helium'],
        en: ['Nitrogen (NO₃⁻, NH₄⁺) and Phosphorus (PO₄³⁻) from agricultural fertilizers and sewage/detergents', 'Oxygen and Argon', 'Clean sand and gravel', 'Hydrogen and Helium'],
      },
      answer: 0,
      explain: {
        vi: 'N và P vốn là hai nhân tố giới hạn sinh trưởng của tảo. Khi bị rửa trôi ồ ạt xuống hồ, tảo bùng phát che sáng thực vật đáy; khi tảo chết, vi khuẩn hiếu khí phân giải xác tảo rút cạn O₂ hòa tan ("vùng chết" thiếu oxygen).',
        en: 'Excess N and P trigger massive algal blooms; subsequent aerobic bacterial decomposition of dead algae depletes dissolved oxygen, suffocating fish.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Ở vùng khí hậu nóng ẩm nhiệt đới như Việt Nam, thực vật trên cạn đóng vai trò quan trọng trong chu trình Nước qua hiện tượng thoát hơi nước ở lá (transpiration). Nếu chặt phá rừng đầu nguồn diện rộng, hậu quả thủy văn nào lập tức gia tăng?',
        en: 'In tropical watersheds, forest transpiration and root infiltration regulate the water cycle. What immediate hydrological consequences follow large-scale deforestation on upstream slopes?',
      },
      options: {
        vi: ['Nước mưa không được tán lá cản và rễ giữ lại, chảy tràn ồ ạt trên mặt đất gây lũ quét, sạt lở đất vào mùa mưa và khô hạn cạn kiệt nguồn nước ngầm vào mùa khô', 'Lượng nước ngầm tăng lên gấp 10 lần', 'Mưa biến thành tuyết rơi quanh năm', 'Đất giữ ẩm tốt hơn khi không có cây'],
        en: ['Reduced canopy interception and soil infiltration cause rapid surface runoff—triggering flash floods and landslides in wet seasons and dried streams/groundwater depletion in dry seasons', 'Groundwater increases 10-fold', 'Rain turns to snow', 'Bare soil retains moisture better'],
      },
      answer: 0,
      explain: {
        vi: 'Rừng hoạt động như "bọt biển sinh học": tán cây giảm xung lực giọt mưa, thảm mục và rễ cây thấm giữ nước mưa bổ sung cho tầng nước ngầm, điều hòa dòng chảy quanh năm.',
        en: 'Forests act as sponges slowing rainfall impact and feeding groundwater aquifers; clearing them causes extreme flood-and-drought swings.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trên Trái Đất, "Bể chứa Carbon" (Carbon reservoir) có trữ lượng lớn nhất (nếu tính cả đá trầm tích và đại dương sâu) nằm ở đâu?',
        en: 'Which global compartment holds the LARGEST long-term reservoir of carbon on Earth (far exceeding the atmosphere and living plants)?',
      },
      options: {
        vi: ['Sinh khối lá cây trên cạn', 'Đá trầm tích vỏ Trái Đất (đá vôi carbonate, nhiên liệu hóa thạch) và các tầng nước sâu đại dương', 'Bầu khí quyển', 'Cơ thể toàn bộ loài người'],
        en: ['Living terrestrial plant leaves', 'Sedimentary rocks (limestone carbonates, fossil fuels) and deep ocean dissolved inorganic carbon', 'The atmosphere', 'Human body biomass'],
      },
      answer: 1,
      explain: {
        vi: 'Đá trầm tích carbonate chứa hàng chục triệu tỉ tấn C và đại dương sâu chứa ~38.000 tỉ tấn C hòa tan (gấp ~50 lần khí quyển), đóng vai trò bộ đệm khổng lồ của chu trình Carbon dài hạn.',
        en: 'Sedimentary carbonates/fossil deposits and deep ocean waters hold vastly more carbon than the atmosphere or terrestrial biosphere.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Trong các ruộng lúa ngập nước ở vùng nhiệt đới và trong dạ cỏ của động vật nhai lại (trâu, bò), nhóm vi sinh vật cổ (Archaea) sinh khí nào góp phần làm gia tăng hiệu ứng nhà kính mạnh gấp ~28 lần CO₂ (tính theo chu kỳ 100 năm)?',
        en: 'Anaerobic Archaea living in flooded rice paddies and cattle rumens release which potent greenhouse gas (~28x stronger per molecule than CO₂ over 100 years)?',
      },
      options: {
        vi: ['Khí Oxygen (O₂)', 'Khí Methane (CH₄)', 'Khí Helium (He)', 'Hơi mercury'],
        en: ['Oxygen (O₂)', 'Methane (CH₄)', 'Helium (He)', 'Mercury vapor'],
      },
      answer: 1,
      explain: {
        vi: 'Vi khuẩn cổ sinh methane (methanogens) hoạt động trong môi trường kỵ khí (ruộng ngập nước liên tục, bãi rác, dạ dày bò) tạo CH₄ — kỹ thuật tưới lúa "ướt – khô xen kẽ" giúp giảm mạnh phát thải CH₄!',
        en: 'Anaerobic methanogenic Archaea produce CH₄ in flooded rice paddies and livestock rumens; alternate wetting-and-drying irrigation cuts rice CH₄ emissions.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Thí nghiệm tại rừng Hubbard Brook (Mỹ): các nhà khoa học chặt sạch toàn bộ cây trên một lưu vực suối thử nghiệm (nhưng vẫn giữ nguyên hệ thực vật thảm mục mặt đất không cày xới, phun thuốc diệt cỏ không cho cây mọc lại) rồi đo nồng độ ion khoáng trong nước suối chảy ra so với lưu vực rừng nguyên vẹn đối chứng. Kết quả gây sốc nhất là nồng độ ion nào tăng vọt gấp ~40–50 lần trong nước suối chảy ra?',
        en: 'In the classic Hubbard Brook watershed deforestation experiment, clearing all trees while inhibiting regrowth caused a dramatic 40–50x spike in stream-water loss of which mineral ion?',
      },
      options: {
        vi: ['Ion Nitrate (NO₃⁻) — vì mất rễ cây hấp thụ nên nước mưa rửa trôi sạch lượng đạm trong đất ra suối, làm nghèo kiệt đất và phú dưỡng vùng hạ lưu', 'Ion Gold (Au³⁺)', 'Khí CO₂ lỏng', 'Đường glucose'],
        en: ['Nitrate (NO₃⁻) — without plant root uptake, nitrification-generated nitrate leached rapidly out of the watershed into streams', 'Gold ions (Au³⁺)', 'Liquid CO₂', 'Dissolved glucose'],
      },
      answer: 0,
      explain: {
        vi: 'Thí nghiệm Hubbard Brook chứng minh thực vật sống giữ vai trò "mỏ neo" giữ chặt chu trình khoáng nội bộ: mất cây, vi khuẩn vẫn chuyển NH₄⁺ → NO₃⁻ mang điện tích âm (không bám vào hạt keo đất mang điện tích âm) nên bị nước mưa cuốn trôi sạch!',
        en: 'Hubbard Brook showed that living vegetation retains soil nutrients; negatively charged NO₃⁻ does not bind soil clay particles and leaches rapidly once roots are gone.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Giả sử một mô hình toàn cầu đơn giản của chu trình Carbon: Mỗi năm đại dương và rừng trên cạn hấp thụ được tổng cộng 5,5 tỉ tấn Carbon (GtC) từ khí quyển. Trong khi đó, hoạt động đốt nhiên liệu hóa thạch thải ra 9,5 GtC/năm và phá rừng/chuyển đổi đất thải thêm 1,5 GtC/năm. Theo cân bằng khối lượng, mỗi năm bầu khí quyển Trái Đất tích lũy THÊM bao nhiêu tỉ tấn Carbon (GtC, nhập số thập phân)?',
        en: 'Simplified global Carbon budget: Fossil fuels emit 9.5 GtC/yr and land-use change emits 1.5 GtC/yr, while oceans and terrestrial forests together absorb 5.5 GtC/yr. What is the NET annual Carbon accumulation (in GtC/yr) remaining in the atmosphere?',
      },
      accept: ['5.5', '5,5'],
      tolerance: 0.05,
      unitHint: { vi: 'GtC/năm', en: 'GtC/yr' },
      explain: {
        vi: 'Tổng phát thải nhân tạo = 9,5 + 1,5 = 11,0 GtC/năm. Tổng bể chứa tự nhiên hấp thụ = 5,5 GtC/năm. Lượng Carbon dư tích tụ thêm vào khí quyển = 11,0 - 5,5 = 5,5 GtC/năm!',
        en: 'Total anthropogenic emissions = 9.5 + 1.5 = 11.0 GtC/yr; sinks absorb 5.5 GtC/yr → Net atmospheric buildup = 11.0 − 5.5 = 5.5 GtC/yr.',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Trong quan sát đường cong Keeling (đo nồng độ CO₂ khí quyển liên tục từ năm 1958 tại đài Mauna Loa, Hawaii), đồ thị có dạng hình "răng cưa" đi lên qua từng năm. Hãy chỉ ra giải thích SAI về đồ thị này:',
        en: 'The Keeling Curve (atmospheric CO₂ measured at Mauna Loa since 1958) shows a steady upward trend overlaid with an annual sawtooth oscillation. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Xu hướng đi lên dài hạn từ ~315 ppm (1958) lên trên 420 ppm hiện nay chủ yếu do đốt nhiên liệu hóa thạch (than, dầu, khí) và phá rừng.',
          'Bước 2: Dao động lên – xuống theo chu kỳ 1 năm ("răng cưa") phản ánh nhịp thở theo mùa của thực vật Bắc Bán Cầu (nơi tập trung phần lớn diện tích lục địa và rừng ôn đới/phương Bắc).',
          'Bước 3: Vào mùa xuân – hè Bắc Bán Cầu, cây lá rộng đâm chồi quang hợp mạnh làm nồng độ CO₂ toàn cầu giảm xuống đáy chu kỳ hàng năm; vào mùa thu – đông, lá rụng và hô hấp đất vượt quang hợp làm CO₂ tăng lên đỉnh.',
          'Bước 4: Nếu toàn bộ rừng cây trên Trái Đất ngừng hô hấp vào mùa đông, đường cong Keeling sẽ lập tức rơi về 0 ppm CO₂ chỉ sau 1 năm.',
        ],
        en: [
          'Step 1: The long-term upward trend (from ~315 ppm in 1958 to >420 ppm today) is driven primarily by fossil fuel burning and deforestation.',
          'Step 2: The annual sawtooth oscillation reflects seasonal photosynthesis vs. respiration in the Northern Hemisphere (which holds most terrestrial forests).',
          'Step 3: During Northern spring/summer, vigorous photosynthesis draws global CO₂ down; in autumn/winter, decomposition and respiration push CO₂ back up.',
          'Step 4: If all plants stopped respiring in winter, atmospheric CO₂ would drop immediately to 0 ppm within a single year.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Dao động mùa hàng năm chỉ làm CO₂ dao động khoảng ±3 đến 6 ppm trên nền > 420 ppm (do hoạt động hô hấp đại dương, vi sinh vật đất và đốt nhiên liệu vẫn duy trì nền CO₂ lớn).',
        en: 'Step 4 is wrong! Seasonal terrestrial vegetation swings CO₂ by only ~3–6 ppm per year against a >420 ppm background buffered by oceans and fossil emissions.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Vì sao phân bón đạm sản xuất công nghiệp theo quy trình Haber–Bosch (biến N₂ + H₂ ở áp suất, nhiệt độ cao thành NH₃) vừa giúp nuôi sống gần một nửa dân số thế giới, vừa lại là nguyên nhân lớn làm mất cân bằng chu trình Nitrogen toàn cầu?',
        en: 'Industrial Haber–Bosch nitrogen fixation feeds billions via synthetic fertilizers, yet simultaneously disrupts the global Nitrogen cycle. What is the key downside?',
      },
      options: {
        vi: ['Nó tăng gấp đôi lượng Nitrogen cố định đi vào đất nước mỗi năm vượt quá khả năng xử lý tự nhiên, gây rửa trôi phú dưỡng vùng ven biển ("vùng chết" thiếu O₂), mưa acid và phát thải khí nhà kính mạnh N₂O', 'Nó làm khí quyển cạn sạch khí N₂ chỉ sau 5 năm', 'Nó khiến cây trồng không thể quang hợp được nữa', 'Nó biến mọi ao hồ thành sa mạc muối'],
        en: ['It roughly doubled global reactive nitrogen inputs, causing severe nitrate leaching, coastal hypoxia ("dead zones"), acid rain, and potent N₂O greenhouse emissions', 'It depletes atmospheric N₂ in 5 years', 'It stops plant photosynthesis', 'It turns lakes into salt flats'],
      },
      answer: 0,
      explain: {
        vi: 'Lượng phân đạm dư thừa không được cây hấp thụ hết rửa trôi xuống sông biển tạo vùng thiếu oxygen ven bờ, đồng thời vi khuẩn đất chuyển một phần thành N₂O (khí nhà kính mạnh gấp ~270–300 lần CO₂ và phá tầng ozone).',
        en: 'Excess reactive nitrogen washes into rivers and coasts driving hypoxic dead zones, while soil microbes emit nitrous oxide (N₂O), a potent greenhouse gas.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Cơ chế nào giúp cây họ Đậu và vi khuẩn Rhizobium giữ cho enzyme nitrogenase (vốn bị BẤT HOẠT NGAY nếu tiếp xúc nồng độ O₂ tự do cao) vẫn hoạt động hiệu quả bên trong nốt sần rễ giữa đất thoáng khí?',
        en: 'Nitrogenase is irreversibly inactivated by high free O₂, yet Rhizobium bacteria inside aerobic legume root nodules fix N₂ rapidly. How do nodules solve this oxygen paradox?',
      },
      options: {
        vi: ['Nốt sần tổng hợp protein Leghemoglobin (có màu hồng đỏ giống hemoglobin máu) gắn chặt O₂ tự do, vừa bảo vệ nitrogenase khỏi bị ngộ độc oxygen vừa cung cấp O₂ vừa đủ cho hô hấp tạo thật nhiều ATP nuôi quá trình cố định đạm', 'Nốt sần đóng băng rễ cây xuống -20°C', 'Nốt sần dùng diệp lục bơm khí N₂ lên lá', 'Vi khuẩn Rhizobium không cần hô hấp và không dùng ATP'],
        en: ['Nodules produce pink Leghemoglobin, which binds free O₂ tightly—protecting oxygen-sensitive nitrogenase while steadily delivering O₂ for ATP-generating bacterial respiration', 'Nodules freeze roots to -20°C', 'Chlorophyll pumps N₂ to leaves', 'Rhizobium needs zero ATP'],
      },
      answer: 0,
      explain: {
        vi: 'Phản ứng cố định 1 phân tử N₂ tiêu tốn rất nhiều ATP (khoảng 16 ATP)! Leghemoglobin hoạt động như bộ đệm O₂ thông minh: giữ nồng độ O₂ tự do cực thấp để bảo vệ nitrogenase nhưng vẫn cấp đủ oxygen cho chuỗi hô hấp tạo ATP.',
        en: 'Fixing one N₂ costs ~16 ATP. Leghemoglobin buffers free O₂ ultra-low to shield nitrogenase while fueling aerobic respiration for ATP supply.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một mảnh vườn trồng cây ăn quả bị ngập úng nặng kéo dài suốt 2 tuần, lá cây dần chuyển sang màu vàng úa (triệu chứng thiếu đạm). Giải thích chuỗi nguyên nhân sinh học đầy đủ nhất:',
        en: 'After two weeks of severe waterlogging, fruit trees in an orchard develop yellowing leaves (nitrogen deficiency). What best explains this?',
      },
      options: {
        vi: ['Đất ngập nước thiếu O₂ làm rễ cây thiếu hô hấp giảm hút khoáng chủ động, đồng thời kích thích vi khuẩn phản nitrate hóa biến NO₃⁻ trong đất thành khí N₂ bay mất', 'Nước mưa rửa trôi hết ánh sáng mặt trời', 'Đất ngập nước làm tăng lượng cố định đạm gấp 10 lần', 'Lá cây chuyển vàng để tự quang hợp mạnh hơn'],
        en: ['Anoxic waterlogged soil starves roots of O₂ for active ion uptake AND activates anaerobic denitrifying bacteria that convert soil NO₃⁻ into escaping N₂ gas', 'Rainwater washes away sunlight', 'Waterlogging boosts N-fixation 10-fold', 'Yellow leaves photosynthesize faster'],
      },
      answer: 0,
      explain: {
        vi: 'Hút khoáng chủ động cần ATP từ hô hấp hiếu khí của rễ; thiếu O₂ vừa làm rễ "tê liệt" không hút được khoáng vừa làm vi khuẩn phản nitrate hóa tiêu hủy mất nguồn NO₃⁻ trong đất.',
        en: 'Hypoxia halts ATP-dependent root mineral uptake while promoting anaerobic denitrification, stripping available nitrate from the soil.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Biết quá trình cố định 1 mol N₂ theo phương trình: N₂ + 8H⁺ + 8e⁻ + 16 ATP → 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ. Để tổng hợp được 10 mol NH₃ trong nốt sần rễ cây đậu tương, vi khuẩn Rhizobium phải tiêu tốn tối thiểu bao nhiêu mol ATP?',
        en: 'Biological nitrogen fixation follows: N₂ + 8H⁺ + 8e⁻ + 16 ATP → 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ. How many moles of ATP are required to produce 10 moles of NH₃?',
      },
      accept: ['80'],
      unitHint: { vi: 'mol ATP', en: 'mol ATP' },
      explain: {
        vi: 'Cứ tạo 2 mol NH₃ cần 16 mol ATP (tức 8 mol ATP / 1 mol NH₃). Để tạo 10 mol NH₃ cần 10 × 8 = 80 mol ATP.',
        en: '16 ATP yield 2 NH₃ (8 ATP per NH₃). Thus 10 moles of NH₃ require 10 × 8 = 80 moles of ATP.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Tại sao tại vùng đất ngập nước có than bùn (peatland / rừng tràm U Minh trên đất than bùn), tốc độ tích lũy Carbon hữu cơ trong đất lại RẤT CAO dù năng suất quang hợp không cao hơn rừng mưa nhiệt đới?',
        en: 'Why do tropical/boreal peatlands (like flooded Melaleuca peat swamp forests) store immense amounts of soil organic carbon even when their NPP is moderate?',
      },
      options: {
        vi: ['Môi trường ngập nước yếm khí (thiếu oxygen) và pH acid ức chế mạnh hoạt động phân giải của vi sinh vật và nấm, khiến lá cây, cành mục tích tụ thành lớp than bùn dày thay vì bị oxy hóa thành CO₂', 'Vì cây rừng ngập nước không bao giờ rụng lá', 'Vì vi khuẩn tự tổng hợp than đá trực tiếp từ không khí', 'Vì thực vật vùng than bùn không quang hợp'],
        en: ['Waterlogged, anoxic, acidic conditions strongly inhibit microbial and fungal decomposition, trapping dead plant litter as thick peat deposits instead of releasing it as CO₂', 'Peatland trees never drop leaves', 'Bacteria make coal directly from air', 'Peatland plants do not photosynthesize'],
      },
      answer: 0,
      explain: {
        vi: 'Lượng carbon tích lũy = Đầu vào (NPP) − Đầu ra (Phân giải). Ở đất than bùn ngập nước, tốc độ phân giải bị kìm hãm cực thấp nên xác thực vật tích lũy hàng nghìn năm; khi rút cạn nước hoặc cháy rừng than bùn sẽ giải phóng lượng CO₂ khổng lồ!',
        en: 'Carbon storage reflects NPP minus decomposition; oxygen deprivation in waterlogged peat slows decay to a crawl, locking up carbon unless drained or burned.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong sự phát triển nông nghiệp bền vững kết hợp giữa cây lúa nước và một loài thực vật nhỏ sống nổi trên mặt ruộng: nông dân Việt Nam từ lâu đã thả "Bèo hoa dâu" (Azolla) vào ruộng lúa vì lý do sinh hóa nào?',
        en: 'Vietnamese rice farmers traditionally grow the tiny floating fern Azolla (bèo hoa dâu) in flooded paddies. What biogeochemical synergy makes Azolla such an effective green manure?',
      },
      options: {
        vi: ['Trong hốc lá bèo hoa dâu có vi khuẩn lam Anabaena azollae cộng sinh cố định N₂ khí quyển mạnh mẽ, cung cấp nguồn phân đạm tự nhiên giàu dinh dưỡng cho cây lúa khi bèo phân hủy', 'Bèo hoa dâu tự sản xuất muối potassium nguyên chất từ đá', 'Bèo hoa dâu ăn thịt sâu đục thân', 'Bèo hoa dâu làm tăng phát thải CH₄ gấp 100 lần'],
        en: ['Azolla fronds harbor symbiotic cyanobacteria (Anabaena azollae) that fix atmospheric N₂ rapidly, releasing rich organic nitrogen to rice as the fern turns over', 'Azolla mines pure potassium from rock', 'Azolla eats stem borers', 'Azolla increases CH₄ 100-fold'],
      },
      answer: 0,
      explain: {
        vi: 'Hệ cộng sinh Bèo hoa dâu – Vi khuẩn lam Anabaena vừa quang hợp vừa cố định đạm sinh học ngay trên mặt ruộng nước, thay thế đáng kể phân đạm hóa học và che phủ hạn chế cỏ dại.',
        en: 'The Azolla–Anabaena symbiosis fixes atmospheric nitrogen directly in the paddy while shading out weeds.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Theo định luật Tối thiểu của Liebig (Liebig\'s Law of the Minimum), năng suất sinh trưởng của quần xã thực vật trên một cánh đồng bị khống chế bởi yếu tố nào?',
        en: 'According to Liebig\'s Law of the Minimum, primary plant productivity in a field is directly limited by:',
      },
      options: {
        vi: ['Nguyên tố/tài nguyên thiết yếu nào đang THIẾU HỤT NHẤT so với nhu cầu của cây (dù tất cả các nguyên tố khác đều cực kỳ dư thừa)', 'Nguyên tố nào đang có nồng độ cao nhất trong đất', 'Tổng số lượng vi khuẩn phản nitrate hóa', 'Nhiệt độ của lõi Trái Đất'],
        en: ['Whichever essential nutrient or resource is SCARCEEST relative to plant demand (even if all other nutrients are abundant)', 'Whichever nutrient is most abundant', 'Total denitrifiers', 'Earth\'s core temperature'],
      },
      answer: 0,
      explain: {
        vi: 'Hình tượng "thùng gỗ có các thanh dài ngắn khác nhau": mực nước thùng giữ được phụ thuộc hoàn toàn vào thanh gỗ NGẮN NHẤT (nhân tố giới hạn tối thiểu). Ví dụ thiếu Phosphorus thì bón thêm thật nhiều Đạm cây vẫn không tăng năng suất!',
        en: 'Like a barrel whose capacity is set by its shortest stave, growth stops at the scarcest limiting nutrient (e.g., adding N won\'t raise yield if P is limiting).',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh địa hóa', en: 'Advanced • Biogeochemistry' },
      q: {
        vi: '"Bơm sinh học đại dương" (Ocean Biological Carbon Pump) vận chuyển Carbon từ khí quyển xuống lưu trữ hàng trăm đến hàng nghìn năm ở đáy đại dương sâu qua cơ chế nào?',
        en: 'How does the ocean\'s "Biological Carbon Pump" sequester atmospheric carbon into the deep sea for centuries to millennia?',
      },
      options: {
        vi: ['Thực vật phù du tầng mặt cố định CO₂ thành chất hữu cơ; phần xác tảo chết, phân động vật phù du ("tuyết biển") chìm xuống tầng sâu và đáy biển mang theo Carbon tách khỏi trao đổi với khí quyển', 'Cá voi bơi xuống đáy biển rồi mang đá vôi lên bờ', 'Nước biển sôi lên đẩy CO₂ vào tầng bình lưu', 'San hô đáy sâu tự phóng khí CO₂ lên trời'],
        en: ['Surface phytoplankton fix CO₂ into biomass; sinking dead plankton and fecal pellets ("marine snow") transport organic carbon into deep water and sediments, isolating it from the atmosphere', 'Whales carry limestone ashore', 'Boiling seawater launches CO₂ into the stratosphere', 'Deep corals pump CO₂ upward'],
      },
      answer: 0,
      explain: {
        vi: 'Nếu không có "bơm sinh học" kéo chất hữu cơ chìm xuống dưới tầng pha sáng, nồng độ CO₂ khí quyển hiện nay sẽ cao hơn thêm ~200 ppm!',
        en: 'Sinking particulate organic carbon (marine snow) exports fixed carbon below the mixed layer; without this biological pump, atmospheric CO₂ would be ~200 ppm higher.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Tỉ lệ Redfield (Redfield Ratio) đặc trưng của sinh vật phù du biển cho biết tỉ lệ số nguyên tử trung bình C : N : P trong sinh khối tảo là 106 : 16 : 1. Một hồ chứa ven biển vừa nhận thêm lượng nước thải chứa 32 mol Nitrogen hữu dụng (NH₄⁺/NO₃⁻) và 1,5 mol Phosphorus hữu dụng (PO₄³⁻). Giả sử ánh sáng và Carbon (HCO₃⁻) hoàn toàn dư thừa, tối đa có thể tổng hợp được bao nhiêu mol nguyên tử Carbon (C) thành sinh khối tảo trước khi một trong hai chất dinh dưỡng N hoặc P bị cạn kiệt trước?',
        en: 'Marine phytoplankton follow the Redfield stoichiometry C : N : P = 106 : 16 : 1 (atomic ratio). A coastal lagoon receives 32 moles of available N and 1.5 moles of available P (with unlimited C and light). Applying Liebig\'s Law, what is the MAXIMUM moles of Carbon (C) that can be fixed into algal biomass before the limiting nutrient runs out?',
      },
      accept: ['159'],
      unitHint: { vi: 'mol C', en: 'mol C' },
      explain: {
        vi: 'Kiểm tra tỉ lệ N : P cần dùng là 16 : 1. Với 32 mol N, cần 32/16 = 2 mol P, nhưng thực tế chỉ có 1,5 mol P → PHOSPHORUS là yếu tố giới hạn! Theo tỉ lệ C : P = 106 : 1, 1,5 mol P chỉ đủ tổng hợp tối đa 1,5 × 106 = 159 mol C (còn dư 32 - 1,5×16 = 8 mol N).',
        en: '32 mol N would require 2 mol P at 16:1, so P (1.5 mol) is limiting! At C:P = 106:1, 1.5 mol P fixes at most 1.5 × 106 = 159 mol C.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Một nhóm sinh viên đánh giá tác động của quá trình acid hóa đại dương kết hợp nóng lên toàn cầu đối với chu trình Carbon và hệ sinh thái biển. Tìm luận điểm SAI:',
        en: 'A team evaluates how ocean warming and acidification interact with the marine Carbon cycle. Identify the FLAWED claim:',
      },
      steps: {
        vi: [
          'Bước 1: Khi nồng độ CO₂ khí quyển tăng, cân bằng hòa tan đẩy thêm CO₂ vào nước biển làm pH nước mặt giảm từ ~8,2 xuống ~8,1 (tăng độ acid thêm ~26–30%).',
          'Bước 2: Nước biển acid hơn làm giảm nồng độ ion CO₃²⁻, khiến san hô, cầu gai, trai, hàu và sinh vật phù du có vỏ CaCO₃ (như Coccolithophores, Pteropods) tốn nhiều năng lượng hơn để tạo vỏ và dễ bị hòa tan vỏ.',
          'Bước 3: Khi nhiệt độ nước biển bề mặt TĂNG lên quá mức (ví dụ sóng nhiệt biển), hiện tượng "tẩy trắng san hô" xảy ra do san hô tống xuất tảo cộng sinh Zooxanthellae ra ngoài.',
          'Bước 4: Theo định luật vật lý về độ tan chất khí, khi nước biển ẤM lên thì khả năng hòa tan khí CO₂ vào nước biển lại TĂNG vọt giúp đại dương hút sạch CO₂ nhanh hơn.',
        ],
        en: [
          'Step 1: Rising atmospheric CO₂ drives more CO₂ into seawater, dropping surface ocean pH from ~8.2 toward ~8.1 (~26–30% higher acidity).',
          'Step 2: Lower carbonate ion (CO₃²⁻) levels impair calcification in corals, shellfish, and planktonic calcifiers.',
          'Step 3: Marine heatwaves trigger coral bleaching as stressed corals expel symbiotic Zooxanthellae algae.',
          'Step 4: Physically, warmer seawater dissolves MORE CO₂ gas, accelerating oceanic CO₂ uptake as the planet warms.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai ngược hoàn toàn! Độ tan của chất khí (như CO₂, O₂) trong chất lỏng GIẢM khi nhiệt độ tăng (giống chai nước ngọt có ga để nóng dễ bay hết ga). Do đó nước biển ấm lên làm giảm khả năng hấp thụ CO₂ của đại dương — tạo vòng phản hồi dương làm khí hậu nóng thêm!',
        en: 'Step 4 is physically backwards! Gas solubility in water DECREASES as temperature rises, meaning warming oceans absorb CO₂ less efficiently—a positive climate feedback.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Vi sinh vật học đất', en: 'Advanced • Soil Microbiology' },
      q: {
        vi: 'Ngoài chu trình cố định đạm thông thường, quá trình "Anammox" (Anaerobic Ammonium Oxidation — oxy hóa ammonium kỵ khí) trong đại dương và lớp trầm tích bùn đóng vai trò gì trong chu trình Nitrogen toàn cầu?',
        en: 'What role does the Anammox (anaerobic ammonium oxidation) microbial pathway play in the global marine Nitrogen cycle?',
      },
      options: {
        vi: ['Chuyển đổi trực tiếp NH₄⁺ kết hợp với NO₂⁻ trong điều kiện kỵ khí thành khí N₂ bay ra khỏi nước biển, chiếm tới ~30–50% lượng N₂ thất thoát ở đại dương', 'Chuyển đổi khí N₂ thành protein cho cá mập', 'Tạo ra sulfuric acid phá hủy san hô', 'Quang hợp tạo đường glucose không cần ánh sáng'],
        en: ['Directly couples NH₄⁺ and NO₂⁻ under anoxic conditions to produce N₂ gas, accounting for ~30–50% of fixed nitrogen loss from the ocean', 'Converts N₂ into shark protein', 'Produces sulfuric acid on reefs', 'Photosynthesizes glucose in darkness'],
      },
      answer: 0,
      explain: {
        vi: 'Vi khuẩn Anammox (Planctomycetes) sử dụng NO₂⁻ oxy hóa NH₄⁺ → N₂ + 2 H₂O trong vùng thiếu oxygen (OMZ) đại dương và cũng được ứng dụng trong xử lý nước thải giàu ammonium hiện đại.',
        en: 'Anammox bacteria react NH₄⁺ + NO₂⁻ → N₂ + 2H₂O in oxygen-minimum zones and modern wastewater reactors.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Đo nồng độ khí CO₂ trên bầu khí quyển Trái Đất vào thời kỳ tiền công nghiệp (năm 1750) là 280 ppm (phần triệu theo thể tích). Đến năm 2025, nồng độ CO₂ đạt khoảng 420 ppm. Nồng độ CO₂ khí quyển đã tăng thêm bao nhiêu PHẦN TRĂM (%) so với mốc 280 ppm thời tiền công nghiệp?',
        en: 'Pre-industrial (1750) atmospheric CO₂ was ~280 ppm, rising to ~420 ppm by 2025. By what PERCENTAGE (%) has atmospheric CO₂ increased relative to the 280 ppm pre-industrial baseline?',
      },
      accept: ['50'],
      unitHint: { vi: '%', en: '%' },
      explain: {
        vi: 'Mức tăng = 420 - 280 = 140 ppm. Tỉ lệ tăng so với mốc ban đầu = (140 / 280) × 100% = 50%!',
        en: 'Increase = 420 − 280 = 140 ppm → (140 / 280) × 100% = 50%.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Tổng hợp', en: 'Advanced • Synthesis' },
      q: {
        vi: 'Khái niệm "Thời gian lưu trú trung bình" (Mean Residence Time = Tổng lượng chất trong bể chứa / Tốc độ dòng ra hoặc vào) của một phân tử nước trong Khí quyển là ~9–10 ngày, trong khi ở Đại dương sâu là ~3.000 năm. Điều này giải thích hiện tượng thực tế nào sau đây?',
        en: 'The mean residence time of a water molecule is ~9–10 days in the atmosphere versus ~3,000 years in the deep ocean. What practical ecological consequence follows from this?',
      },
      options: {
        vi: ['Nước và các chất ô nhiễm bay hơi trong khí quyển thay đổi và tuần hoàn cực nhanh theo tuần, còn ô nhiễm nhiệt hay chất độc lắng xuống tầng nước ngầm sâu/đại dương sẽ tồn lưu hàng thế kỷ đến hàng thiên niên kỷ rất khó làm sạch', 'Mây mưa trên trời tồn tại suốt 3000 năm không rơi xuống', 'Nước đại dương bốc hơi hết chỉ trong 9 ngày', 'Không có sự trao đổi nước giữa đại dương và khí quyển'],
        en: ['Atmospheric moisture turns over rapidly in days, whereas pollutants or heat entering deep aquifers/oceans persist for centuries to millennia and recover slowly', 'Clouds stay unchanged for 3,000 years', 'All oceans evaporate in 9 days', 'Oceans and atmosphere never exchange water'],
      },
      answer: 0,
      explain: {
        vi: 'Các bể chứa nhỏ có dòng chảy lớn (khí quyển) hồi phục/đảo pha nhanh, trong khi các bể chứa khổng lồ (tầng nước ngầm sâu, đại dương sâu, đất đóng băng) có quán tính cực lớn và lưu giữ biến động hàng nghìn năm.',
        en: 'Small fast-flux pools (atmosphere) respond in days, while huge slow-turnover pools (deep groundwater/oceans) lock in thermal or chemical changes for millennia.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Vi sinh & Khí hậu', en: 'Advanced • Microbes & Climate' },
      q: {
        vi: 'Trong tầng bình lưu (tầng cao 15–35 km), khí N₂O (dinitrogen monoxide — phát sinh từ vi khuẩn phản nitrate hóa không hoàn toàn trên đồng ruộng bón thừa phân đạm) hiện nay đóng vai trò là tác nhân nhân tạo suy giảm tầng Ozone (O₃) hàng đầu sau khi các chất CFCs bị cấm. Điều này cho thấy:',
        en: 'Stratospheric N₂O (emitted largely by incomplete microbial denitrification on over-fertilized agricultural soils) is now the single largest anthropogenic ozone-depleting substance after CFCs were phased out. What does this illustrate?',
      },
      options: {
        vi: ['Các chu trình sinh-địa-hóa liên kết chặt chẽ với nhau: lạm dụng phân bón trong chu trình Nitrogen ở mặt đất có thể gây hậu quả xuyên suốt lên khí quyển bảo vệ bức xạ cực tím (tầng Ozone) toàn cầu', 'Phân đạm làm dày thêm tầng Ozone', 'Vi khuẩn phản nitrate hóa sống ở tầng bình lưu', 'CFCs là một loại phân bón hữu cơ'],
        en: ['Biogeochemical cycles are tightly coupled: perturbing terrestrial Nitrogen cycling via excess fertilizer cascades into stratospheric UV-shielding chemistry', 'Nitrogen fertilizer thickens the ozone layer', 'Denitrifiers live in the stratosphere', 'CFCs are organic fertilizers'],
      },
      answer: 0,
      explain: {
        vi: 'N₂O trơ ở tầng đối lưu nên trôi lên tầng bình lưu, tại đây quang phân tạo gốc NO· phá hủy phân tử O₃ tương tự cơ chế gốc Cl· của CFCs.',
        en: 'Long-lived N₂O drifts into the stratosphere where photolysis forms NO radicals that catalytically destroy ozone.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh thái học rừng', en: 'Advanced • Forest Ecology' },
      q: {
        vi: 'Trong rừng mưa nhiệt đới đất đỏ feralit thường khá nghèo dinh dưỡng khoáng tự do trong tầng đất, nhưng cây rừng vẫn mọc cao khổng lồ xanh tốt quanh năm. Khi chặt rừng làm nương rẫy trồng hoa màu, đất lại bạc màu kiệt quệ chỉ sau 2–3 vụ. Vì sao?',
        en: 'Tropical rainforests grow towering biomass on nutrient-poor soils, yet clearing the forest for crops exhausts soil fertility within 2–3 harvests. Why?',
      },
      options: {
        vi: ['Trong rừng nhiệt đới, phần lớn kho dự trữ khoáng chất (N, P, K, Ca) nằm ngay trong SINH KHỐI CÂY SỐNG và được tái chế chớp nhoáng (nấm rễ mycorrhizae hút ngay khi lá rụng phân hủy); khi đốt phá cây và cày xới, mưa nhiệt đới rửa trôi sạch toàn bộ tro khoáng', 'Vì cây rừng nhiệt đới sống không cần muối khoáng', 'Vì rừng ôn đới có tốc độ phân hủy nhanh hơn rừng nhiệt đới', 'Vì cây trồng nông nghiệp hút ngược khoáng từ không khí'],
        en: ['In tropical rainforests, most nutrients reside inside LIVING BIOMASS and cycle rapidly via mycorrhizae as litter decays; clearing and burning exposes ash nutrients to intense tropical rainfall leaching', 'Rainforest trees need zero minerals', 'Temperate forests decompose faster than tropical ones', 'Crops pump minerals into air'],
      },
      answer: 0,
      explain: {
        vi: 'Khác với rừng ôn đới có lớp mùn dày giữ khoáng trong đất, khí hậu nóng ẩm nhiệt đới phân hủy xác lá cực nhanh → gần hết khoáng nằm trong thân lá cây sống; mất cây và thảm mục là mất sạch kho dinh dưỡng!',
        en: 'Rapid year-round decomposition prevents humus buildup in tropical soils, locking nutrients in living biomass; clearing triggers immediate heavy leaching.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phân tích', en: 'Advanced • Analysis' },
      q: {
        vi: 'Trong nông nghiệp hiện đại, việc bổ sung "Than sinh học" (Biochar — than sản xuất bằng nhiệt phân phụ phẩm trấu, cành cây trong điều kiện thiếu oxygen) vào đất canh tác được xem là giải pháp kép vừa cải tạo đất vừa giảm biến đổi khí hậu vì:',
        en: 'Adding Biochar (charcoal produced by oxygen-limited pyrolysis of crop waste) to agricultural soils acts as a dual climate and soil solution because:',
      },
      options: {
        vi: ['Cấu trúc carbon thơm bền vững của biochar chống lại sự phân hủy vi sinh vật suốt hàng trăm đến hàng nghìn năm (khóa chặt CO₂ lâu dài khỏi khí quyển), đồng thời cấu trúc xốp giữ nước, giữ phân bón và làm nơi trú ngụ cho vi sinh vật đất', 'Biochar tự đốt cháy dưới đất tạo ra dầu mỏ', 'Biochar tiêu diệt toàn bộ rễ cây và giun đất', 'Biochar biến đổi khí N₂ thành mercury'],
        en: ['Recalcitrant aromatic carbon resists microbial decay for centuries (long-term carbon sequestration), while its porous structure boosts soil water/nutrient retention and microbial habitat', 'Biochar burns underground into petroleum', 'Biochar kills roots and earthworms', 'Biochar turns N₂ into mercury'],
      },
      answer: 0,
      explain: {
        vi: 'Nếu để rơm rạ mục tự nhiên, phần lớn Carbon quay lại khí quyển dạng CO₂/CH₄ chỉ sau 1–2 năm; chuyển thành biochar giúp cố định ổn định ~50% carbon đó trong đất hàng thế kỷ.',
        en: 'Unlike raw crop residue that decays back to CO₂/CH₄ within years, recalcitrant biochar locks carbon in soil for centuries while enhancing fertility.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Khi một phân tử glucose (C₆H₁₂O₆, khối lượng mol M = 180 g/mol) được tạo thành qua quang hợp, cây xanh đã hấp thụ 6 mol CO₂ (trong đó nguyên tử Carbon có khối lượng mol 12 g/mol, nên 6 mol C = 72 g C trong 180 g glucose). Nếu một cây gỗ trưởng thành tích lũy thêm được 450 kg sinh khối glucose thuần (giả sử quy đổi tương đương 100% thành C₆H₁₂O₆), lượng khí CO₂ (khối lượng mol M = 44 g/mol) mà cây đã hấp thụ từ khí quyển để tạo nên 450 kg đó bằng bao nhiêu kilôgam?',
        en: 'Photosynthesis forms 1 mol glucose (C₆H₁₂O₆, 180 g/mol) from 6 mol CO₂ (44 g/mol each). If a tree accumulates 450 kg of glucose-equivalent biomass, how many KILOGRAMS (kg) of atmospheric CO₂ were absorbed?',
      },
      accept: ['660'],
      unitHint: { vi: 'kg CO₂', en: 'kg CO₂' },
      explain: {
        vi: 'Số kmol glucose = 450 / 180 = 2,5 kmol. Theo phương trình 6 CO₂ → 1 C₆H₁₂O₆, số kmol CO₂ hấp thụ = 2,5 × 6 = 15 kmol. Khối lượng CO₂ = 15 × 44 = 660 kg CO₂!',
        en: '450 kg / 180 kg/kmol = 2.5 kmol glucose → requires 2.5 × 6 = 15 kmol CO₂ → 15 × 44 = 660 kg CO₂.',
      },
    },
  ],

  // =========================================================================
  // L4_4: SINH THÁI HỌC PHỤC HỒI, BẢO TỒN & PHÁT TRIỂN BỀN VỮNG — 40 CÂU
  // =========================================================================
  l4_4: [
    // ===== EASY (10) =====
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Mục tiêu cốt lõi của "Phát triển bền vững" (Sustainable Development) là gì?',
        en: 'What is the core definition of "Sustainable Development"?',
      },
      options: {
        vi: ['Ngừng toàn bộ mọi hoạt động sản xuất và xây dựng của con người', 'Đáp ứng nhu cầu phát triển của thế hệ hiện tại mà không làm tổn hại khả năng đáp ứng nhu cầu của các thế hệ tương lai', 'Khai thác kiệt quệ mọi tài nguyên thiên nhiên nhanh nhất có thể để giàu nhanh', 'Chỉ bảo vệ động vật, bỏ mặc đời sống kinh tế-xã hội'],
        en: ['Halting all human production and industry', 'Meeting the needs of the present without compromising the ability of future generations to meet their own needs', 'Extracting all non-renewable resources as fast as possible', 'Ignoring human welfare completely'],
      },
      answer: 1,
      explain: {
        vi: 'Phát triển bền vững hài hòa 3 trụ cột: Phát triển kinh tế – Công bằng xã hội – Bảo vệ môi trường & tài nguyên thiên nhiên.',
        en: 'Sustainable development balances economic vitality, social equity, and long-term environmental stewardship.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Nhận biết', en: 'Theory • Recall' },
      q: {
        vi: 'Hai phương pháp bảo tồn đa dạng sinh học chính được áp dụng trên toàn thế giới hiện nay là gì?',
        en: 'What are the two primary strategies for conserving biodiversity?',
      },
      options: {
        vi: ['Bảo tồn nguyên vị (In-situ — tại nơi sống tự nhiên) và Bảo tồn chuyển vị (Ex-situ — ngoài nơi sống tự nhiên)', 'Đánh bắt cạn kiệt và đốt rừng làm rẫy', 'Du nhập loài ngoại lai và phá đê ngăn mặn', 'Chỉ nuôi nhốt tất cả động vật trong rạp xiếc'],
        en: ['In-situ conservation (protecting species in their native habitats) and Ex-situ conservation (outside natural habitats)', 'Overfishing and slash-and-burn clearing', 'Releasing invasive species', 'Keeping all wildlife in circuses'],
      },
      answer: 0,
      explain: {
        vi: 'Bảo tồn nguyên vị (Vườn quốc gia, Khu bảo tồn thiên nhiên) bảo vệ cả hệ sinh thái; Bảo tồn chuyển vị (Vườn thú, Vườn thực vật, Ngân hàng hạt giống/gene) giữ nguồn gene dự phòng.',
        en: 'In-situ protects wild populations in reserves/parks; ex-situ maintains backup populations in zoos, botanical gardens, and seed/gene banks.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Nhận biết', en: 'Practical • Recall' },
      q: {
        vi: 'Việc thành lập Vườn quốc gia Cúc Phương, Vườn quốc gia Phong Nha – Kẻ Bàng, Khu dự trữ sinh quyển Cần Giờ thuộc phương pháp bảo tồn nào?',
        en: 'Establishing Cuc Phuong National Park and Can Gio Biosphere Reserve exemplifies which conservation method?',
      },
      options: {
        vi: ['Bảo tồn chuyển vị (Ex-situ)', 'Bảo tồn nguyên vị (In-situ)', 'Khai thác tận diệt', 'Biến đổi gene'],
        en: ['Ex-situ conservation', 'In-situ conservation', 'Overexploitation', 'Genetic engineering'],
      },
      answer: 1,
      explain: {
        vi: 'Bảo vệ loài quý hiếm ngay trong chính sinh cảnh tự nhiên của chúng (cùng mạng lưới thức ăn và tiến hóa tự nhiên) là bảo tồn nguyên vị (In-situ).',
        en: 'Protecting species directly inside their native ecosystems is in-situ conservation.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Ví dụ nào sau đây thuộc về phương pháp "Bảo tồn chuyển vị" (Ex-situ)?',
        en: 'Which example represents "Ex-situ" conservation?',
      },
      options: {
        vi: ['Khoanh nuôi bảo vệ sao la ngay trong rừng Trường Sơn', 'Bảo quản hạt giống lúa bản địa quý trong Ngân hàng hạt giống lạnh sâu (như Svalbard) và nhân nuôi hổ/rùa tại trung tâm cứu hộ, vườn thú', 'Bảo vệ rạn san hô ngay tại biển Cù Lao Chàm', 'Cấm đánh bắt cá mùa sinh sản ngoài tự nhiên'],
        en: ['Protecting wild saola inside Truong Son forest', 'Preserving rare crop seeds in a cold seed bank (like Svalbard) and breeding endangered animals in rescue centers or zoos', 'Protecting coral reefs at Cu Lao Cham', 'Enforcing seasonal fishing bans'],
      },
      answer: 1,
      explain: {
        vi: 'Di chuyển cá thể, hạt giống, phôi hoặc tinh trùng ra khỏi môi trường tự nhiên đang bị đe dọa để bảo vệ và nhân giống trong cơ sở chuyên biệt là bảo tồn chuyển vị (Ex-situ).',
        en: 'Safeguarding seeds, gametes, or breeding stock in specialized facilities outside the wild habitat is ex-situ conservation.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: 'Tài nguyên thiên nhiên nào sau đây thuộc nhóm "Tài nguyên tái sinh" (Renewable resources — có thể tự phục hồi nếu khai thác hợp lý)?',
        en: 'Which natural resource is classified as "Renewable" (capable of natural regeneration if managed responsibly)?',
      },
      options: {
        vi: ['Than đá và Dầu mỏ', 'Rừng cây, nguồn lợi thủy sản, nước ngọt và năng lượng Mặt Trời/gió', 'Quặng iron và Bauxite', 'Khí đốt tự nhiên hóa thạch'],
        en: ['Coal and crude oil', 'Forests, fisheries, freshwater, and solar/wind energy', 'Iron ore and bauxite', 'Fossil natural gas'],
      },
      answer: 1,
      explain: {
        vi: 'Khoáng sản và nhiên liệu hóa thạch là tài nguyên không tái sinh (mất hàng triệu năm tạo thành). Rừng, cá tôm, đất màu có thể tái sinh nếu mức khai thác ≤ tốc độ phục hồi tự nhiên.',
        en: 'Biological resources (forests, fish) and continuous flows (solar, wind) can replenish, unlike finite fossil fuels and ores.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Đâu là NGUYÊN NHÂN HÀNG ĐẦU gây suy giảm đa dạng sinh học và tuyệt chủng các loài hoang dã trên toàn cầu hiện nay?',
        en: 'What is currently the NUMBER ONE driver of global biodiversity loss and wildlife extinction?',
      },
      options: {
        vi: ['Phá hủy, thu hẹp và phân mảnh sinh cảnh sống tự nhiên (phá rừng, lấp đất ngập nước, đô thị hóa)', 'Động vật tự bỏ đi lên Mặt Trăng', 'Quá nhiều vườn quốc gia', 'Mưa rào mùa hạ'],
        en: ['Habitat destruction, degradation, and fragmentation (deforestation, wetland drainage, land conversion)', 'Animals migrating to the Moon', 'Too many national parks', 'Summer rainstorms'],
      },
      answer: 0,
      explain: {
        vi: 'Mất và phân mảnh sinh cảnh là mối đe dọa số 1 (theo sau là khai thác quá mức, loài ngoại lai xâm lấn, ô nhiễm và biến đổi khí hậu).',
        en: 'Habitat loss and fragmentation rank first globally, followed by overexploitation, invasive species, pollution, and climate change.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Tại sao việc thả ốc bươu vàng, rùa tai đỏ hoặc cây mai dương (loài ngoại lai xâm lấn) ra sông ngòi và đồng ruộng Việt Nam lại gây hại nghiêm trọng?',
        en: 'Why does releasing invasive alien species (such as golden apple snails or red-eared sliders) into local rivers and paddies severely harm native ecosystems?',
      },
      options: {
        vi: ['Chúng sinh sản cực nhanh, thiếu thiên địch kiểm soát tại địa phương, cạnh tranh thức ăn, nơi ở và tiêu diệt các loài bản địa', 'Chúng làm nước sông sạch hơn', 'Chúng chết ngay sau 1 phút nên không kịp ăn gì', 'Chúng giúp tăng số lượng loài cá bản địa'],
        en: ['They reproduce rapidly without local natural predators, outcompeting and displacing native species and damaging crops/food webs', 'They clean river water', 'They die in 1 minute', 'They increase native fish richness'],
      },
      answer: 0,
      explain: {
        vi: 'Loài ngoại lai xâm lấn thường không gặp kẻ thù tự nhiên ở vùng đất mới nên bùng phát số lượng, lấn át loài bản địa và phá vỡ lưới thức ăn địa phương.',
        en: 'Freed from native predators/pathogens, invasive species explode in numbers and outcompete native biodiversity.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Cơ bản', en: 'Theory • Basic' },
      q: {
        vi: '"Sinh thái học phục hồi" (Restoration Ecology) nghiên cứu và áp dụng các biện pháp nhằm mục đích chính là gì?',
        en: 'What is the primary goal of "Restoration Ecology"?',
      },
      options: {
        vi: ['Hỗ trợ phục hồi lại cấu trúc, chức năng và đa dạng sinh học của các hệ sinh thái đã bị suy thoái, hư hại hoặc tàn phá trở về trạng thái gần tự nhiên bền vững', 'San phẳng hoàn toàn rừng núi để xây bê tông', 'Chỉ trồng duy nhất một loài cỏ dại ngoại lai', 'Khai thác khoáng sản sâu hơn'],
        en: ['Assisting the recovery of degraded, damaged, or destroyed ecosystems back toward healthy structure, function, and biodiversity', 'Paving over mountains with concrete', 'Planting a single invasive weed', 'Mining deeper'],
      },
      answer: 0,
      explain: {
        vi: 'Sinh thái học phục hồi can thiệp khoa học (xử lý độc chất đất, trồng loài tiên phong, khôi phục thủy văn, tái du nhập loài chủ chốt) để đẩy nhanh quá trình tự phục hồi của hệ sinh thái.',
        en: 'Restoration ecology uses bioremediation, native replanting, hydrologic repair, and species reintroduction to rebuild degraded ecosystems.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Việc trồng và phục hồi các đai rừng ngập mặn ven biển (cây đước, mắm, bần) tại Đồng bằng sông Cửu Long mang lại lợi ích kép nào?',
        en: 'Restoring coastal mangrove belts (Rhizophora, Avicennia) in the Mekong Delta provides which dual ecological and community benefits?',
      },
      options: {
        vi: ['Giảm lực sóng bão chống sạt lở bờ biển, giữ phù sa bồi tụ, tạo vườn ươm cá tôm tự nhiên và lưu trữ lượng lớn "carbon xanh"', 'Làm nước biển mặn hơn gấp 5 lần', 'Ngăn cản hoàn toàn mưa rơi xuống đồng bằng', 'Làm tuyệt chủng toàn bộ cua, tôm'],
        en: ['Attenuates storm waves and coastal erosion, traps sediment, shelters juvenile fisheries, and sequesters abundant "blue carbon"', 'Makes seawater 5x saltier', 'Prevents rainfall', 'Wipes out crabs and shrimp'],
      },
      answer: 0,
      explain: {
        vi: 'Rừng ngập mặn là "bức tường xanh" tự nhiên chống biến đổi khí hậu hiệu quả nhất vùng ven biển nhiệt đới, kết hợp tốt với mô hình tôm – rừng bền vững.',
        en: 'Mangroves shield coastlines from storm surges, nurture coastal fisheries, and store carbon rapidly in anaerobic muds.',
      },
    },
    {
      difficulty: 'easy',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Cơ bản', en: 'Practical • Basic' },
      q: {
        vi: 'Biện pháp "Xử lý sinh học" (Bioremediation) để làm sạch bãi đất hoặc nguồn nước bị ô nhiễm dầu tràn, thuốc trừ sâu hay kim loại nặng là sử dụng tác nhân nào?',
        en: 'What agents does "Bioremediation" use to detoxify soil or water contaminated by oil spills, pesticides, or heavy metals?',
      },
      options: {
        vi: ['Các loài vi sinh vật (vi khuẩn, nấm) và thực vật chuyên biệt để phân giải hoặc hấp thụ cô lập chất độc', 'Đổ thêm xăng dầu lên bề mặt cho cháy hết', 'Chôn lấp thêm rác thải nhựa', 'Phun thuốc diệt cỏ nồng độ cao'],
        en: ['Specialized microbes (bacteria, fungi) and hyperaccumulating plants to degrade or sequester pollutants safely', 'Pouring gasoline to burn it off', 'Burying plastic waste', 'Spraying concentrated herbicides'],
      },
      answer: 0,
      explain: {
        vi: 'Bioremediation thân thiện môi trường hơn xúc đào hóa chất vì tận dụng khả năng chuyển hóa tự nhiên của vi khuẩn/nấm và rễ cây (như cây dương xỉ Pteris vittata hút Arsenic).',
        en: 'Bioremediation harnesses metabolic pathways of microbes and plants (e.g., arsenic-accumulating ferns) to clean contaminated sites.',
      },
    },

    // ===== MEDIUM (10) =====
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Khi một khu bảo tồn thiên nhiên rộng lớn bị chia cắt thành nhiều mảnh rừng nhỏ tách biệt bởi đường cao tốc và khu dân cư (hiện tượng phân mảnh sinh cảnh), giải pháp kiến trúc sinh thái hiệu quả nhất để giúp các loài thú lớn giao phối trao đổi vốn gene giữa các mảnh rừng là gì?',
        en: 'When highways and farmland fragment a large reserve into isolated forest patches, what landscape design best restores wildlife movement and gene flow between patches?',
      },
      options: {
        vi: ['Xây dựng "Hành lang đa dạng sinh học / Hành lang xanh" (như cầu vượt cây xanh hoặc dải rừng nối liền các mảnh sinh cảnh)', 'Xây tường bê tông cao 10 m bao kín từng mảnh rừng', 'Bắt nhốt hết thú trong chuồng sắt', 'Trải nhựa toàn bộ mảnh rừng còn lại'],
        en: ['Establishing vegetated "Wildlife / Movement Corridors" (forested strips or green overpasses linking habitat fragments)', 'Building 10 m concrete walls around each patch', 'Caging all mammals permanently', 'Paving the remaining forest'],
      },
      answer: 0,
      explain: {
        vi: 'Hành lang sinh thái kết nối các mảnh sinh cảnh cô lập giúp động vật di chuyển kiếm ăn, phân tán con non và tránh giao phối cận huyết làm nghèo vốn gene.',
        en: 'Movement corridors reconnect fragmented populations, enabling dispersal, seasonal migration, and outbreeding gene flow.',
      },
    },
    {
      difficulty: 'medium',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một kế hoạch phục hồi sinh thái cho khu mỏ khai thác lộ thiên đã đóng cửa (đất trơ sỏi đá, nhiễm kim loại nặng) gồm 4 bước. Phát hiện bước SAI:',
        en: 'A restoration plan for a closed open-pit mine (barren, heavy-metal-contaminated tailings) proposes 4 steps. Identify the FLAWED step:',
      },
      steps: {
        vi: [
          'Bước 1: San gạt tạo địa hình ổn định chống rửa trôi và xử lý trung hòa pH, giảm độc tố kim loại nặng bằng vi sinh vật và thực vật chịu độc (bioremediation).',
          'Bước 2: Bổ sung lớp đất mặt giàu mùn hoặc phân hữu cơ và trồng các loài thực vật tiên phong rễ khỏe (như cây họ Đậu cố định đạm) để tái tạo độ phì đất.',
          'Bước 3: Khi thảm thực vật bản địa tầng thấp đã bén rễ, tiếp tục trồng bổ sung đa dạng cây gỗ bản địa nhiều tầng tán để phục hồi lưới thức ăn.',
          'Bước 4: Ngay từ ngày đầu tiên khi đất còn trơ độc tố kim loại nặng, thả ngay 50 cá thể báo hoa mai và đại bàng quý hiếm vào khu mỏ để chúng tự làm sạch đất.',
        ],
        en: [
          'Step 1: Stabilize slopes against erosion, neutralize soil pH, and apply microbial/plant bioremediation to detoxify heavy metals.',
          'Step 2: Amend topsoil with organic compost and plant hardy pioneer N-fixing legumes to rebuild soil fertility.',
          'Step 3: Once ground cover establishes, introduce diverse native tree species to rebuild forest structure and food webs.',
          'Step 4: On Day 1 while barren soil is still toxic, immediately release 50 endangered leopards and eagles to clean the soil.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai hoàn toàn! Thả động vật ăn thịt bậc cao trước khi có nền tảng thực vật, nguồn nước sạch và con mồi bên dưới chỉ khiến chúng chết đói hoặc nhiễm độc.',
        en: 'Step 4 is absurd: apex predators cannot survive without restored soil, primary producers, clean water, and prey populations.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Trong công tác bảo tồn loài quý hiếm có kích thước quần thể rất nhỏ (ví dụ chỉ còn dưới 50 cá thể như tê giác Java ở Việt Nam trước đây), hiện tượng nguy hiểm nào gọi là "Vòng xoáy tuyệt chủng" (Extinction Vortex) dễ đẩy loài đi tới diệt vong dù đã cấm săn bắn?',
        en: 'When an endangered population shrinks below a critical threshold (<50 individuals), what is the "Extinction Vortex"?',
      },
      options: {
        vi: ['Quần thể quá nhỏ dẫn đến giao phối cận huyết và phiêu bạt di truyền → mất đa dạng di truyền, giảm sức sống và tỉ lệ sinh sản → quần thể càng nhỏ thêm và sụp đổ không phanh', 'Các con vật tự bay lên trời thành cơn lốc', 'Số lượng con non tăng vọt gấp 1000 lần', 'Đa dạng di truyền tự nhiên tăng lên vô hạn'],
        en: ['Small population size drives inbreeding and genetic drift → loss of genetic diversity lowers fitness and reproduction → population shrinks further in a downward spiral', 'Animals spin into a tornado', 'Birth rates jump 1,000x', 'Genetic diversity expands infinitely'],
      },
      answer: 0,
      explain: {
        vi: 'Khi dưới kích thước quần thể tối thiểu (MVP), mất đa dạng gene làm suy thoái giống (inbreeding depression) kết hợp biến động ngẫu nhiên giới tính/thời tiết đẩy loài rơi vào vòng xoáy tuyệt chủng.',
        en: 'Inbreeding depression and genetic drift reduce survival and reproduction, accelerating further population decline.',
      },
    },
    {
      difficulty: 'medium',
      format: 'numeric',
      type: { vi: 'Tính toán • Tự điền', en: 'Calculation • Numeric' },
      q: {
        vi: 'Một khu rừng sản xuất bền vững có tổng trữ lượng gỗ hiện tại là 50.000 m³ và tốc độ tăng trưởng sinh khối ròng tự nhiên hàng năm là 4% (tức mỗi năm rừng mọc thêm 4% trữ lượng gỗ mới). Để đảm bảo phát triển bền vững (lượng khai thác tối đa không vượt quá lượng tăng trưởng tái tạo hàng năm), sản lượng gỗ được phép khai thác tối đa mỗi năm là bao nhiêu m³?',
        en: 'A managed timber forest holds 50,000 m³ of standing wood and grows at a net annual regeneration rate of 4%. What is the MAXIMUM sustainable annual timber harvest (in m³/yr) that will not deplete the forest stock?',
      },
      accept: ['2000'],
      unitHint: { vi: 'm³/năm', en: 'm³/yr' },
      explain: {
        vi: 'Lượng gỗ sinh trưởng mới hàng năm = 50.000 × 4% = 2000 m³/năm. Khai thác ≤ 2000 m³/năm sẽ giữ nguyên vốn rừng ổn định lâu dài.',
        en: 'Annual net increment = 50,000 × 0.04 = 2,000 m³/yr; harvesting ≤ 2,000 m³/yr keeps total forest volume intact.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'So sánh thiết kế hai mảnh rừng bảo tồn có CÙNG TỔNG DIỆN TÍCH: Một mảnh hình tròn lớn nguyên khối so với một mảnh dải hẹp dài ngoằn ngoèo hoặc bị chia thành 5 mảnh nhỏ tách rời. Mảnh hình tròn lớn nguyên khối có ưu thế sinh thái nào?',
        en: 'Comparing reserves of equal total area, why does a single large compact circular reserve usually outperform narrow elongated strips or 5 tiny isolated fragments?',
      },
      options: {
        vi: ['Giảm thiểu tỉ lệ "Hiệu ứng rìa" (Edge effect — nơi nắng nóng, gió khô, cỏ dại và thợ săn dễ xâm nhập từ biên), bảo vệ tốt vùng lõi bên trong cho các loài nhạy cảm', 'Làm tăng tối đa chiều dài đường biên để dễ chặt cây hơn', 'Giúp mọi loài cây chết hết ở vùng lõi', 'Ngăn không cho mưa rơi vào khu bảo tồn'],
        en: ['Minimizes perimeter-to-area ratio and "Edge Effects" (wind, drying, invasive weeds, poaching), preserving undisturbed interior core habitat for sensitive species', 'Maximizes boundary length for easier logging', 'Kills interior trees', 'Blocks rainfall'],
      },
      answer: 0,
      explain: {
        vi: 'Hiệu ứng rìa (edge effect) làm thay đổi vi khí hậu và tăng kẻ săn mồi/loài xâm lấn ở vùng bìa rừng; hình khối tròn lớn tối đa hóa diện tích vùng lõi an toàn.',
        en: 'A compact circular shape minimizes edge-to-core ratio, protecting interior-specialist species from edge microclimates and human encroachment.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Mô hình "Kinh tế tuần hoàn" (Circular Economy) trong sản xuất công nghiệp và nông nghiệp khác biệt căn bản với mô hình kinh tế tuyến tính truyền thống ("Khai thác → Sản xuất → Vứt bỏ") ở điểm nào?',
        en: 'How does a "Circular Economy" fundamentally differ from the traditional linear "Take → Make → Dispose" model?',
      },
      options: {
        vi: ['Thiết kế sản phẩm để kéo dài vòng đời, tái sử dụng, sửa chữa, tái chế chất thải/phụ phẩm thành nguyên liệu đầu vào cho chu kỳ mới, giảm thiểu khai thác mới và rác thải ra môi trường', 'Tăng tốc độ vứt bỏ đồ nhựa dùng một lần', 'Chôn lấp 100% rác thải dưới đáy đại dương', 'Cấm hoàn toàn việc tái chế giấy và kim loại'],
        en: ['Designs out waste by keeping products and materials in use—via repair, reuse, remanufacturing, and recycling byproducts back into new inputs', 'Accelerates single-use plastic disposal', 'Dumps all waste into ocean trenches', 'Bans paper and metal recycling'],
      },
      answer: 0,
      explain: {
        vi: 'Kinh tế tuần hoàn lấy cảm hứng trực tiếp từ chu trình vật chất khép kín của tự nhiên ("rác thải của quá trình này là tài nguyên của quá trình khác").',
        en: 'A circular economy mimics ecological nutrient cycling by turning end-of-life materials and byproducts into raw inputs for new production.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Tại sao tại các khu bảo tồn biển (như Khu bảo tồn biển Hòn Mun – Nha Trang, Cù Lao Chàm), việc khoanh vùng "Lõi cấm đánh bắt hoàn toàn" (No-take marine reserve) lại mang lại lợi ích cho chính ngư dân đánh bắt ở các vùng đệm xung quanh?',
        en: 'Why do strict "No-take" marine reserve core zones actually boost fish catches for local fishers operating in surrounding buffer waters?',
      },
      options: {
        vi: ['Hiệu ứng "Tràn ra" (Spillover effect): cá và tôm bố mẹ sống an toàn lớn khỏe trong vùng lõi sinh sản mạnh, sau đó cá con và cá trưởng thành di cư tràn ra vùng xung quanh làm tăng sản lượng đánh bắt bền vững', 'Vì cá trong vùng lõi biến thành cá voi khổng lồ', 'Vì nước biển vùng đệm tự nhiên mặn hơn', 'Vì ngư dân không cần lưới vẫn bắt được cá trên bờ'],
        en: ['"Spillover effect": protected adult spawners thrive and reproduce inside the core zone, exporting abundant larvae and adult fish into adjacent fishing grounds', 'Core fish turn into whales', 'Buffer water turns saltier', 'Fish jump onto beaches'],
      },
      answer: 0,
      explain: {
        vi: 'Cá mẹ cỡ lớn trong vùng cấm đẻ lượng trứng gấp hàng chục lần cá non; ấu trùng trôi dạt và cá trưởng thành tràn ra vùng đệm giúp phục hồi nghề cá bền vững.',
        en: 'Protected large females produce exponentially more eggs, replenishing adjacent fisheries via larval dispersal and adult spillover.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Vì sao việc giữ lại và phát triển mô hình trồng "lúa – cá", "tôm – rừng ngập mặn" (tôm sinh thái dưới tán đước không dùng kháng sinh, thức ăn công nghiệp) lại bền vững hơn so với việc chặt sạch rừng ngập mặn làm đầm nuôi tôm thâm canh bê tông hóa?',
        en: 'Why are integrated mangrove–shrimp systems more sustainable than clear-cutting mangroves for intensive monoculture shrimp ponds?',
      },
      options: {
        vi: ['Rừng đước vừa lọc sạch chất thải hữu cơ tự nhiên, cung cấp thức ăn phù du, giữ ổn định nhiệt độ/độ mặn cho tôm khỏe ít bệnh, vừa bảo vệ đê biển và mang lại thu nhập kép ổn định lâu dài', 'Đầm bê tông không bao giờ bị ô nhiễm', 'Tôm không sống được dưới bóng cây đước', 'Chặt sạch rừng giúp chống bão tốt hơn'],
        en: ['Mangroves naturally filter organic waste, generate planktonic food, buffer water temperature/salinity, reduce disease, protect coastlines, and sustain long-term income', 'Concrete ponds never pollute', 'Shrimp cannot live near mangroves', 'Clear-cutting improves storm defense'],
      },
      answer: 0,
      explain: {
        vi: 'Đầm tôm thâm canh chặt rừng thường chỉ đạt năng suất cao 3–5 năm đầu rồi suy thoái ô nhiễm dịch bệnh; mô hình tôm-rừng dựa vào dịch vụ tự điều chỉnh của hệ sinh thái tồn tại bền vững hàng chục năm.',
        en: 'Intensive cleared ponds frequently suffer disease and acid-sulfate soil collapse after a few years, whereas mangrove–shrimp ecosystems stay productive long-term.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Lý thuyết • Khá', en: 'Theory • Intermediate' },
      q: {
        vi: 'Ba cấp độ của "Đa dạng sinh học" (Biodiversity) mà công tác bảo tồn luôn hướng tới bảo vệ toàn diện gồm:',
        en: 'What are the three interconnected levels of Biodiversity that conservation biology seeks to protect?',
      },
      options: {
        vi: ['Đa dạng di truyền (đa dạng gene trong loài), Đa dạng loài và Đa dạng hệ sinh thái', 'Đa dạng màu lông, Đa dạng chiều cao và Đa dạng cân nặng', 'Đa dạng khoáng sản, Đa dạng đá vôi và Đa dạng cát', 'Đa dạng khí hậu, Đa dạng gió và Đa dạng mưa'],
        en: ['Genetic diversity, Species diversity, and Ecosystem diversity', 'Fur color, height, and weight diversity', 'Mineral, limestone, and sand diversity', 'Climate, wind, and rain diversity'],
      },
      answer: 0,
      explain: {
        vi: 'Bảo tồn không chỉ đếm số loài (đa dạng loài), mà còn phải giữ vốn gene phong phú bên trong từng loài (đa dạng di truyền) và bảo vệ đa dạng các kiểu sinh cảnh (đa dạng hệ sinh thái).',
        en: 'Conservation encompasses genetic variation within species, richness of species, and variety of habitats/ecosystems.',
      },
    },
    {
      difficulty: 'medium',
      format: 'mcq',
      type: { vi: 'Thực tiễn • Khá', en: 'Practical • Intermediate' },
      q: {
        vi: 'Ngân hàng hạt giống toàn cầu Svalbard (nằm sâu trong núi băng ở Na Uy) lưu giữ hơn 1 triệu mẫu hạt giống cây trồng khắp thế giới ở -18°C thuộc hình thức bảo tồn nào và có ý nghĩa chiến lược gì?',
        en: 'The Svalbard Global Seed Vault (preserving >1 million crop seed samples inside Arctic permafrost at -18°C) represents which strategy and strategic purpose?',
      },
      options: {
        vi: ['Bảo tồn chuyển vị (Ex-situ) cấp toàn cầu — dự phòng an toàn tuyệt đối nguồn tài nguyên di truyền cây lương thực đề phòng chiến tranh, thiên tai hoặc biến đổi khí hậu xóa sổ các giống quý ngoài đồng ruộng', 'Bảo tồn nguyên vị (In-situ)', 'Nơi trồng lúa thương mại bán ra siêu thị', 'Nơi thử nghiệm vũ khí sinh học'],
        en: ['Global Ex-situ conservation — providing an ultra-secure genetic backup of agricultural crop diversity against war, disasters, and climate-driven extinction', 'In-situ conservation', 'Commercial supermarket rice farm', 'Bioweapons depot'],
      },
      answer: 0,
      explain: {
        vi: 'Việc mất đi hàng loạt giống cây trồng bản địa (do thâm canh một vài giống cao sản) làm giảm đa dạng gene kháng bệnh/chịu hạn; ngân hàng hạt giống bảo toàn nguồn gene dự phòng vô giá cho nhân loại.',
        en: 'Svalbard serves as humanity\'s ultimate ex-situ backup for heirloom and wild crop gene pools needed to breed climate-resilient crops.',
      },
    },

    // ===== HARD (10) =====
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong sinh thái học bảo tồn, "Quần thể khả tồn tối thiểu" (MVP — Minimum Viable Population) là gì?',
        en: 'In conservation biology, what does "Minimum Viable Population" (MVP) define?',
      },
      options: {
        vi: ['Kích thước quần thể nhỏ nhất mà tại đó loài vẫn có xác suất cao (thường ≥ 95–99%) sống sót lâu dài (ví dụ qua 100–1000 năm) bất chấp biến động nhân khẩu, môi trường và di truyền', 'Số lượng cá thể tối đa mà một khu rừng có thể chứa (sức chứa K)', 'Tổng số loài ngoại lai có trong vườn thú', 'Số lượng con non sinh ra trong 1 ngày'],
        en: ['The smallest population size predicted to have a high probability (e.g., ≥95–99%) of surviving long-term despite demographic, environmental, and genetic stochasticity', 'Maximum carrying capacity K', 'Total invasive species in a zoo', 'Number of offspring born in one day'],
      },
      answer: 0,
      explain: {
        vi: 'MVP thường được tính bằng Phân tích Khả năng Tồn tại Quần thể (PVA); muốn giữ đủ đa dạng di truyền tránh suy thoái cận huyết dài hạn, kích thước quần thể hữu hiệu Nₑ thường cần ít nhất từ vài trăm đến hàng nghìn cá thể ("quy tắc 50/500").',
        en: 'MVP estimates the threshold below which stochastic fluctuations and inbreeding threaten extinction (often guided by the 50/500 effective population size rule).',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Trong di truyền học bảo tồn, "Kích thước quần thể hữu hiệu" (Nₑ — số cá thể thực sự tham gia sinh sản đóng góp vốn gene cho thế hệ sau) khi số cá thể đực sinh sản (Nₘ) và số cá thể cái sinh sản (N_f) chênh lệch nhau được tính theo công thức: Nₑ = (4 × Nₘ × N_f) / (Nₘ + N_f). Một khu bảo tồn hiện chỉ còn đúng 10 con tê giác đực sinh sản và 30 con tê giác cái sinh sản (tổng 40 cá thể). Kích thước quần thể hữu hiệu Nₑ của đàn tê giác này bằng bao nhiêu?',
        en: 'In conservation genetics, effective population size is Nₑ = (4 × Nₘ × N_f) / (Nₘ + N_f). A reserve has only Nₘ = 10 breeding males and N_f = 30 breeding females (40 adults total). What is the effective population size Nₑ?',
      },
      accept: ['30'],
      unitHint: { vi: 'cá thể hữu hiệu', en: 'effective individuals' },
      explain: {
        vi: 'Áp dụng công thức: Nₑ = (4 × 10 × 30) / (10 + 30) = 1200 / 40 = 30 (nhỏ hơn tổng số thực 40 cá thể do lệch tỉ lệ giới tính sinh sản!).',
        en: 'Nₑ = (4 × 10 × 30) / (10 + 30) = 1,200 / 40 = 30 (lower than the census size 40 because the sex ratio is skewed).',
      },
    },
    {
      difficulty: 'hard',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • 4 bước', en: 'Find the Error • 4 Steps' },
      q: {
        vi: 'Một sinh viên phân tích khái niệm "Dấu chân sinh thái" (Ecological Footprint — diện tích đất và mặt nước có năng suất sinh học cần thiết để cung cấp tài nguyên tiêu dùng và hấp thụ chất thải CO₂ cho dân cư). Phát hiện nhận định SAI:',
        en: 'A student analyzes "Ecological Footprint" vs. "Biocapacity" in sustainability science. Identify the FLAWED statement:',
      },
      steps: {
        vi: [
          'Bước 1: Dấu chân sinh thái đo bằng đơn vị "hecta toàn cầu" (gha) quy đổi mức tiêu thụ lương thực, gỗ, xây dựng đô thị và hấp thụ phát thải CO₂.',
          'Bước 2: Nếu Dấu chân sinh thái của một quốc gia LỚN HƠN Sức tải sinh học (Biocapacity) của quốc gia đó, quốc gia ấy đang rơi vào "Thâm hụt sinh thái" (Ecological Deficit).',
          'Bước 3: Trên quy mô toàn cầu, loài người hiện đang tiêu thụ vượt quá khả năng tái tạo hàng năm của 1 Trái Đất (~1,7 Trái Đất) — tức là "Ngày Vượt Ngưỡng Trái Đất" (Earth Overshoot Day) ngày càng đến sớm.',
          'Bước 4: Chuyển sang chế độ ăn nhiều thịt bò hơn, đi máy bay riêng nhiều hơn và chặt bớt rừng lấy đất xây nhà máy sẽ giúp GIẢM Dấu chân sinh thái xuống mức bền vững.',
        ],
        en: [
          'Step 1: Ecological Footprint measures in global hectares (gha) the productive land/water needed to supply resources and absorb CO₂ waste.',
          'Step 2: When Ecological Footprint exceeds Biocapacity, a nation runs an Ecological Deficit.',
          'Step 3: Humanity currently consumes resources faster than one Earth can regenerate annually (~1.7 Earths), advancing Earth Overshoot Day.',
          'Step 4: Eating more beef, flying private jets more often, and clearing forests for factories will REDUCE our Ecological Footprint.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai ngược hoàn toàn! Thịt bò, nhiên liệu hóa thạch hàng không và phá rừng đều làm TĂNG VỌT dấu chân sinh thái; giảm dấu chân đòi hỏi tiết kiệm năng lượng, năng lượng tái tạo, giảm lãng phí thực phẩm và bảo vệ rừng.',
        en: 'Step 4 is completely inverted: heavy beef diets, fossil aviation, and deforestation dramatically EXPAND one\'s ecological footprint.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Chiến lược chọn "Loài ô" (Umbrella species — như Hổ Đông Dương, Voi châu Á hoặc Sao la) làm mục tiêu ưu tiên bảo tồn trong một vườn quốc gia mang lại hiệu quả cộng hưởng nào?',
        en: 'Why do conservationists frequently target wide-ranging "Umbrella species" (like tigers, Asian elephants, or giant pandas) when designing reserve boundaries?',
      },
      options: {
        vi: ['Vì loài ô cần vùng sinh cảnh nguyên vẹn rất rộng lớn; khi ta bảo vệ đủ lãnh thổ rộng cho riêng loài đó sống khỏe thì hàng nghìn loài thực vật, chim, lưỡng cư, côn trùng nhỏ sống bên dưới cũng được bảo vệ lây ("che ô")', 'Vì loài ô có hình dáng giống chiếc dù che mưa cho các loài khác', 'Vì loài ô ăn thịt hết tất cả loài ngoại lai trong 1 tuần', 'Vì loài ô sống được ở thành phố đông đúc không cần rừng'],
        en: ['Umbrella species require vast intact habitats; protecting enough territory for them automatically shields thousands of co-occurring smaller plants and animals beneath their ecological "umbrella"', 'They physically look like umbrellas', 'They eat all invasive weeds in one week', 'They thrive inside dense cities'],
      },
      answer: 0,
      explain: {
        vi: 'Bảo vệ sinh cảnh rộng lớn cho quần thể Hổ hoặc Voi tự động đòi hỏi giữ nguyên cả cánh rừng già rộng lớn kèm nguồn nước và quần thể con mồi — giúp bảo toàn toàn bộ quần xã sinh vật đi kèm.',
        en: 'Conserving expansive intact habitats for wide-ranging apex or megafaunal species safeguards the entire underlying community.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một điểm yếu lớn cần lưu ý khi CHỈ dựa vào bảo tồn chuyển vị (Ex-situ — như nuôi nhân giống loài quý hiếm trong vườn thú qua nhiều thế hệ) mà lơ là bảo vệ sinh cảnh tự nhiên (In-situ) là gì?',
        en: 'What is a major biological limitation of relying ONLY on ex-situ captive breeding in zoos for many generations while neglecting in-situ habitat protection?',
      },
      options: {
        vi: ['Cá thể sinh ra trong môi trường nuôi nhốt dễ mất bản năng săn mồi/trốn kẻ thù, thích nghi với chuồng trại, dễ cận huyết, đồng thời sẽ KHÔNG CÓ NƠI ĐỂ TÁI THẢ nếu rừng tự nhiên ngoài kia đã bị phá hủy mất sạch', 'Động vật nuôi trong vườn thú tự biến đổi thành thực vật', 'Các loài trong vườn thú không bao giờ bị bệnh tật', 'Nuôi nhốt làm tăng tốc độ tiến hóa tự nhiên trong rừng'],
        en: ['Captive-bred animals risk losing wild foraging/predator-avoidance behaviors, adapting to captivity, losing genetic diversity, and having nowhere to return if wild habitat is gone', 'Zoo animals turn into plants', 'Captive animals never get sick', 'Cages speed up wild evolution'],
      },
      answer: 0,
      explain: {
        vi: 'Do đó hai phương pháp phải kết hợp hỗ trợ nhau: In-situ là nền tảng chủ lực bảo vệ sự tiến hóa tự nhiên tại chỗ, còn Ex-situ là "phao cứu sinh" dự phòng nhân giống khi loài ngoài tự nhiên quá nguy cấp.',
        en: 'Ex-situ breeding is a vital safety net, but without intact in-situ habitats and preserved wild instincts, reintroduction fails.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Trong phục hồi sông ngòi và vùng đất ngập nước (như phục hồi hệ sinh thái ngập lũ tại Vườn quốc gia Tràm Chim, Đồng Tháp để cứu sếu đầu đỏ), vì sao các nhà sinh thái học lại phải gỡ bỏ một số đoạn đê bao khép kín giữ nước quanh năm và khôi phục lại chế độ "ngập mùa lũ – cạn mùa khô" tự nhiên?',
        en: 'To restore Tram Chim wetland ecosystem in the Mekong Delta for endangered Sarus cranes, why did ecologists adjust closed dikes to re-establish natural wet-season flooding and dry-season drawdown cycles?',
      },
      options: {
        vi: ['Vì các loài cỏ đặc hữu như cỏ năn kim (thức ăn chủ lực của sếu đầu đỏ) và nhiều loài cá bản địa tiến hóa thích nghi với chu kỳ ngập – khô theo mùa; giữ nước ngập kín quanh năm làm thối chết củ năng và thay đổi đất phèn', 'Để rút khô vĩnh viễn làm sân bóng đá', 'Để nuôi ốc bươu vàng sinh sản tốt hơn', 'Vì sếu đầu đỏ không biết bay qua đê'],
        en: ['Native wetland plants (like Eleocharis tubers eaten by cranes) and native fish evolved around seasonal flood–dry pulses; year-round stagnation drowns tubers and degrades soil chemistry', 'To drain permanently for soccer fields', 'To breed golden apple snails', 'Cranes cannot fly over dikes'],
      },
      answer: 0,
      explain: {
        vi: 'Phục hồi sinh thái không chỉ là trồng lại cây mà còn phải khôi phục CHẾ ĐỘ NHIỄU LOẠN TỰ NHIÊN (thủy văn ngập-cạn theo mùa, cháy rừng kiểm soát) mà quần xã bản địa đã thích nghi qua hàng nghìn năm.',
        en: 'Effective restoration re-establishes natural disturbance regimes (seasonal hydrology pulses) to which native communities are adapted.',
      },
    },
    {
      difficulty: 'hard',
      format: 'numeric',
      type: { vi: 'Vận dụng • Tự tính', en: 'Hard • Numeric' },
      q: {
        vi: 'Khi bảo tồn một loài động vật quý hiếm theo quy tắc bảo tồn "Kẻ thù của đồng minh": Một quần thể chim trĩ sao trong tự nhiên bị đe dọa do mất rừng, hiện chỉ còn 80 cá thể sinh sản với tỉ lệ giới tính cân bằng (40 trống và 40 mái). Giả sử một cơn bão lớn và săn bắt trộm làm chết mất 30 con trống, chỉ còn lại 10 con trống nhưng vẫn giữ đủ 40 con mái (tổng cộng 50 con). Áp dụng công thức kích thước quần thể hữu hiệu Nₑ = (4 × Nₘ × N_f) / (Nₘ + N_f), giá trị Nₑ mới còn lại là bao nhiêu?',
        en: 'An endangered pheasant population starts with 40 males and 40 females (Nₑ = 80). Selective poaching kills 30 males, leaving Nₘ = 10 males and N_f = 40 females (50 birds total). Using Nₑ = (4 × Nₘ × N_f) / (Nₘ + N_f), what is the new effective population size Nₑ?',
      },
      accept: ['32'],
      unitHint: { vi: 'cá thể hữu hiệu', en: 'effective individuals' },
      explain: {
        vi: 'Nₑ mới = (4 × 10 × 40) / (10 + 40) = 1600 / 50 = 32 cá thể hữu hiệu! (Dù còn 50 con nhưng bị hụt nặng con đực nên vốn gene thực chất bị thu hẹp tương đương quần thể cân bằng 32 con).',
        en: 'Nₑ = (4 × 10 × 40) / (10 + 40) = 1,600 / 50 = 32 effective individuals—showing how skewed sex ratios shrink genetic diversity faster than total headcount.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Các dịch vụ hệ sinh thái (Ecosystem Services) được Liên Hợp Quốc (MEA) chia làm 4 nhóm: Cung cấp (lương thực, nước sạch, gỗ), Điều tiết (lọc khí, chống lũ, thụ phấn), Văn hóa (du lịch sinh thái, tinh thần) và Hỗ trợ (tạo đất, chu trình khoáng, quang hợp). Hoạt động nào sau đây trực tiếp phá hủy nghiêm trọng nhóm dịch vụ "Điều tiết thụ phấn" trong nông nghiệp?',
        en: 'Pollination by bees and insects is a vital "Regulating Ecosystem Service" supporting ~75% of global food crops. Which practice most directly destroys this service?',
      },
      options: {
        vi: ['Phun thuốc trừ sâu neonicotinoid bừa bãi tràn lan kết hợp xóa bỏ hoàn toàn các bờ cây hoa dại quanh ruộng canh tác độc canh', 'Trồng thêm dải hoa bản địa cạnh vườn cây ăn quả', 'Nuôi ong lấy mật kết hợp vườn nhãn, vải', 'Giảm thuốc trừ sâu hóa học'],
        en: ['Indiscriminate broad-spectrum neonicotinoid pesticide spraying combined with clearing all flowering hedgerows in monocultures', 'Planting native wildflower strips along orchards', 'Beekeeping near lychee orchards', 'Reducing chemical pesticides'],
      },
      answer: 0,
      explain: {
        vi: 'Thuốc trừ sâu thần kinh côn trùng và mất nguồn phấn hoa quanh năm khiến quần thể ong mật, ong vò vẽ suy giảm mạnh, đe dọa trực tiếp năng suất cây ăn quả và rau màu.',
        en: 'Neurotoxic insecticides and loss of diverse floral resources decimate wild and managed pollinators, threatening fruit and vegetable yields.',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Vì sao việc bảo tồn các "Họ hàng hoang dã của cây trồng" (Crop Wild Relatives — như lúa dại Oryza rufipogon sống ở đầm lầy Đông Nam Á) lại cực kỳ cấp thiết dù năng suất hạt của chúng rất thấp không dùng ăn trực tiếp được?',
        en: 'Why is conserving low-yielding "Crop Wild Relatives" (such as wild rice Oryza rufipogon in Southeast Asian wetlands) critical for global food security?',
      },
      options: {
        vi: ['Chúng lưu giữ kho allele quý hiếm đã mất ở cây trồng thuần hóa (khả năng kháng rầy nâu, chịu ngập úng, chịu mặn, chịu nóng) — nguồn nguyên liệu di truyền vô giá để lai tạo hoặc chỉnh sửa gene cứu cây trồng trước dịch bệnh và biến đổi khí hậu', 'Vì hạt lúa dại to gấp 100 lần quả dừa', 'Vì lúa dại có thể tự mọc trên mặt trăng', 'Để thay thế hoàn toàn máy gặt đập liên hợp'],
        en: ['They preserve rare resistance and stress-tolerance alleles (against brown planthoppers, submergence, salinity, heat) lost during domestication—vital raw genes for future climate-resilient crops', 'Wild rice grains are coconut-sized', 'Wild rice grows on the Moon', 'They replace combine harvesters'],
      },
      answer: 0,
      explain: {
        vi: 'Qua hàng nghìn năm chọn lọc nhân tạo cho năng suất cao, cây trồng hiện đại trở nên đồng nhất di truyền và rất dễ sụp đổ trước dịch bệnh mới; các họ hàng hoang dã cung cấp các allele kháng bệnh quý giá (ví dụ gene Sub1 chịu ngập ở lúa).',
        en: 'Domestication narrowed crop genetic diversity; wild relatives supply critical disease-resistance and stress-tolerance genes (such as Sub1 flood tolerance).',
      },
    },
    {
      difficulty: 'hard',
      format: 'mcq',
      type: { vi: 'Vận dụng • Khó', en: 'Hard • Analysis' },
      q: {
        vi: 'Một dự án phục hồi rạn san hô bị tẩy trắng và gãy vụn do đánh bắt bằng thuốc nổ sử dụng phương pháp "Vườn ươm san hô" (Coral gardening — cắt ghép nhân vô tính hàng nghìn mảnh san hô khỏe từ chỉ 1 cá thể mẹ duy nhất rồi gắn hết lên một bãi đá trơ). Rủi ro sinh học lớn nhất nếu CHỈ nhân bản từ 1 cá thể san hô mẹ duy nhất là gì?',
        en: 'A reef restoration team fragments and propagates 5,000 coral colonies all cloned from ONE single healthy mother colony ("coral gardening"). What is the biggest biological risk of this approach?',
      },
      options: {
        vi: ['Tất cả 5000 tập đoàn san hô đều có kiểu gene GIỐNG HỆT NHAU (đơn dòng, đa dạng di truyền bằng 0) → chỉ cần một đợt sóng nhiệt hoặc dịch bệnh mới đúng mức ngưỡng nhạy cảm của kiểu gene đó là toàn bộ rạn phục hồi sẽ chết sạch cùng lúc, đồng thời không thụ phấn chéo tạo sinh sản hữu tính được', 'San hô nhân bản sẽ bơi bỏ đi mất', 'San hô nhân bản không tạo được khung CaCO₃', 'Làm nước biển bị đóng băng'],
        en: ['Zero genetic diversity across all 5,000 clones—a single heatwave or pathogen matching that clone\'s susceptibility can wipe out the entire restored reef, and self-incompatibility blocks sexual reproduction', 'Cloned corals swim away', 'Clones cannot build CaCO₃', 'Freezes seawater'],
      },
      answer: 0,
      explain: {
        vi: 'Phục hồi san hô hiện đại bắt buộc phải kết hợp đa dạng kiểu gene từ nhiều cá thể mẹ (và thu thập giao tử sinh sản hữu tính tạo ấu trùng) để đảm bảo đa dạng di truyền và khả năng thích nghi biến đổi khí hậu.',
        en: 'Effective reef restoration uses genetically diverse source colonies and sexually propagated larvae so restored reefs retain adaptive resilience.',
      },
    },

    // ===== ADVANCED (10) =====
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Sinh thái cảnh quan', en: 'Advanced • Landscape Ecology' },
      q: {
        vi: 'Theo Lý thuyết Địa lý Sinh vật học Đảo (Theory of Island Biogeography của MacArthur & Wilson — áp dụng cả cho các "hòn đảo sinh cảnh" như vườn quốc gia bị bao quanh bởi đất nông nghiệp/đô thị), số lượng loài cân bằng trên một khu bảo tồn cô lập phụ thuộc vào hai yếu tố hình học chính nào?',
        en: 'According to MacArthur & Wilson\'s Theory of Island Biogeography (applied to isolated "habitat island" reserves), equilibrium species richness depends primarily on which two spatial properties?',
      },
      options: {
        vi: ['Diện tích khu bảo tồn càng LỚN (tỉ lệ tuyệt chủng thấp) và Khoảng cách tới vùng sinh cảnh nguồn lớn càng GẦN (tỉ lệ nhập cư cao)', 'Diện tích càng nhỏ càng nhiều loài', 'Khoảng cách càng xa vùng nguồn thì nhập cư càng cao', 'Chỉ phụ thuộc vào số lượng xe ô tô đi qua'],
        en: ['Larger reserve AREA (lower extinction rates) and shorter DISTANCE / closer proximity to mainland source habitats (higher immigration rates)', 'Smaller area supports more species', 'Greater isolation raises immigration', 'Number of passing cars'],
      },
      answer: 0,
      explain: {
        vi: 'Hai yếu tố diện tích (quyết định tốc độ tuyệt chủng) và mức độ cô lập (quyết định tốc độ nhập cư) đặt nền móng lý thuyết cho việc thiết kế mạng lưới khu bảo tồn rộng lớn và liên kết bằng hành lang xanh.',
        en: 'Larger area lowers extinction rates and closer connectivity boosts immigration, guiding modern reserve network and corridor design.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Mối quan hệ Loài – Diện tích (Species–Area Relationship) thường tuân theo công thức lũy thừa S = c × Aᶻ, trong đó S là số loài, A là diện tích sinh cảnh và số mũ đặc trưng cho các đảo/khu bảo tồn bị cô lập thường là z ≈ 0,30 (hay quy tắc gần đúng: mất 90% diện tích sinh cảnh ban đầu sẽ mất khoảng 50% số loài!). Áp dụng chính xác công thức S_mới / S_cũ = (A_mới / A_cũ)^0,3: nếu một khu rừng nguyên sinh có 400 loài chim bị thu hẹp chỉ còn 10% diện tích ban đầu (tức A_mới = 0,1 × A_cũ; biết 0,1^0,3 ≈ 0,501), số loài chim còn tồn tại lâu dài ở trạng thái cân bằng mới xấp xỉ bao nhiêu loài (nhập số nguyên gần nhất)?',
        en: 'Using the Species–Area power law S_new / S_old = (A_new / A_old)^0.30 (where 0.1^0.30 ≈ 0.501): if an old-growth forest originally holding 400 bird species shrinks to 10% of its original area (A_new = 0.1 A_old), approximately how many bird species remain at the new equilibrium? (Round to nearest whole number)',
      },
      accept: ['200', '201'],
      tolerance: 2,
      unitHint: { vi: 'loài', en: 'species' },
      explain: {
        vi: 'S_mới = 400 × (0,1)^0,3 ≈ 400 × 0,501 ≈ 200 loài! Quy tắc thực tế nổi tiếng trong bảo tồn: mất 90% diện tích rừng dẫn tới nguy cơ mất dần tới ~50% số loài ("nợ tuyệt chủng" — extinction debt).',
        en: 'S_new = 400 × (0.1)^0.30 ≈ 400 × 0.501 ≈ 200 species—illustrating why losing 90% of habitat eventually costs ~50% of species.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'findError',
      type: { vi: 'Tìm lỗi sai • Vận dụng cao', en: 'Find the Error • Advanced' },
      q: {
        vi: 'Trong công tác quản lý và phục hồi đa dạng sinh học rừng nhiệt đới hiện đại, một đề án nêu 4 nguyên tắc triển khai sau. Phát hiện nguyên tắc SAI:',
        en: 'A modern tropical forest restoration and conservation proposal lists 4 guiding principles. Identify the FLAWED principle:',
      },
      steps: {
        vi: [
          'Bước 1: Ưu tiên phục hồi tự nhiên có hỗ trợ (ANR — khoanh nuôi bảo vệ cây mầm tái sinh tự nhiên kết hợp trồng dặm cây bản địa đa loài) thay vì ủi sạch thảm bụi tự nhiên để trồng độc canh 1 loài cây ngoại lai mọc nhanh.',
          'Bước 2: Áp dụng kỹ thuật "Cộng đồng đồng quản lý" và chi trả dịch vụ môi trường rừng (PFES) để người dân địa phương có sinh kế bền vững gắn với bảo vệ rừng.',
          'Bước 3: Áp dụng "Phương pháp tiếp cận Phòng ngừa" (Precautionary Principle): khi một hoạt động có nguy cơ gây suy thoái nghiêm trọng không thể đảo ngược đối với loài/hệ sinh thái, không lấy lý do thiếu bằng chứng khoa học tuyệt đối để trì hoãn bảo vệ.',
          'Bước 4: Nếu một cánh rừng nguyên sinh bị chặt phá, chỉ cần trồng lại một đồn điền cây keo lai (Acacia) hoặc bạch đàn đơn loài có cùng số lượng thân cây là đã khôi phục 100% đa dạng sinh học và chức năng hệ sinh thái rừng nguyên sinh.',
        ],
        en: [
          'Step 1: Favor Assisted Natural Regeneration (ANR) and diverse native plantings rather than clearing natural shrublands for fast-growing monocultures.',
          'Step 2: Implement community co-management and Payments for Forest Ecosystem Services (PFES) so locals gain sustainable livelihoods from conservation.',
          'Step 3: Follow the Precautionary Principle when activities risk severe, irreversible ecological harm.',
          'Step 4: Replacing a cleared old-growth rainforest with a single-species Acacia or Eucalyptus plantation of equal tree count restores 100% of original biodiversity and ecosystem function.',
        ],
      },
      answer: 3,
      explain: {
        vi: 'Bước 4 sai! Rừng trồng độc canh cây công nghiệp ("sa mạc xanh") nghèo nàn cấu trúc tầng tán, thiếu cây ăn quả, hang hốc và cộng đồng vi sinh vật bản địa nên không bao giờ thay thế được giá trị đa dạng sinh học của rừng tự nhiên.',
        en: 'Step 4 is wrong! Monoculture timber plantations lack multi-layered canopies, native fruiting trees, deadwood cavities, and rich soil webs, holding only a fraction of natural forest biodiversity.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Di truyền bảo tồn', en: 'Advanced • Conservation Genetics' },
      q: {
        vi: 'Khi ghép thêm một số ít cá thể từ quần thể khỏe mạnh khác đưa vào một quần thể bị suy thoái cận huyết nặng (chiến lược "Giải cứu di truyền" — Genetic Rescue, như đưa 8 con báo sư tử cái từ Texas sang bang Florida cứu loài báo Florida panther năm 1995), hiệu quả sinh học nào đã xảy ra?',
        en: 'What biological outcome resulted from "Genetic Rescue" when 8 Texas pumas were introduced into the severely inbred Florida panther population in 1995?',
      },
      options: {
        vi: ['Đưa vào các allele mới che lấp các allele lặn có hại đồng hợp tử (tạo ưu thế lai/khôi phục sức sống dị hợp), làm giảm mạnh dị tật tim, tinh hoàn và tăng gấp nhiều lần tỉ lệ sống sót của báo con', 'Làm toàn bộ báo Florida biến mất ngay lập tức', 'Làm mất hoàn toàn khả năng sinh sản của báo', 'Làm giảm đa dạng di truyền xuống bằng 0'],
        en: ['Introduced novel alleles masked deleterious recessive homozygotes (heterosis), sharply reducing congenital defects and tripling panther survival/population recovery', 'Wiped out Florida panthers immediately', 'Eliminated reproduction', 'Reduced genetic diversity to zero'],
      },
      answer: 0,
      explain: {
        vi: 'Báo Florida trước năm 1995 chỉ còn ~20–30 con, 90% con đực dị tật tinh trùng/tim bẩm sinh do giao phối cận huyết. Chỉ 8 con cái khỏe từ Texas đã đảo ngược suy thoái di truyền, giúp quần thể phục hồi lên >200 cá thể!',
        en: 'Introducing modest gene flow masked fixed harmful recessives, reversing inbreeding depression and recovering the Florida panther from ~25 to >200 individuals.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Phục hồi sinh thái', en: 'Advanced • Restoration' },
      q: {
        vi: 'Phân biệt hai khái niệm "Nợ tuyệt chủng" (Extinction Debt) và "Tái hoang dã dinh dưỡng" (Trophic Rewilding): phát biểu nào ĐÚNG?',
        en: 'Which statement accurately defines "Extinction Debt" and "Trophic Rewilding" in restoration ecology?',
      },
      options: {
        vi: ['Nợ tuyệt chủng: những loài tuy hiện vẫn còn sống sót sau khi sinh cảnh bị phá nhưng do quần thể quá nhỏ/cô lập nên chắc chắn sẽ tuyệt chủng chậm trong vài chục năm tới nếu không phục hồi ngay; Tái hoang dã dinh dưỡng: tái du nhập các loài động vật lớn/động vật ăn thịt bị mất (như sói, bò rừng, hải ly) để khôi phục tự nhiên tương tác lưới thức ăn', 'Nợ tuyệt chủng là khoản tiền nợ ngân hàng của vườn quốc gia', 'Tái hoang dã là chặt bỏ toàn bộ cây lớn trong rừng', 'Hai khái niệm này không liên quan gì đến sinh thái học'],
        en: ['Extinction debt is the delayed future extinction of species already doomed by past habitat loss unless restored; Trophic rewilding restores lost keystone/apex fauna (wolves, beavers, bison) to reactivate self-regulating food webs', 'Extinction debt is park financial debt', 'Trophic rewilding clears all trees', 'Neither relates to ecology'],
      },
      answer: 0,
      explain: {
        vi: 'Vì cây cổ thụ hay thú sống lâu năm không chết ngay ngày hôm sau khi rừng bị cắt mảnh, ta vẫn thấy chúng tồn tại ("nợ tuyệt chủng") nhưng không còn tái sinh đủ thế hệ mới nếu không kịp thời kết nối, phục hồi sinh cảnh.',
        en: 'Long-lived species often persist as "living dead" after habitat fragmentation (extinction debt); trophic rewilding helps restore missing top-down ecological processes.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một quần thể cá ngừ đại dương có sức chứa tối đa của vùng biển là K = 100.000 tấn. Theo mô hình tăng trưởng Logistic (dN/dt = rN(1 − N/K)), tốc độ tăng sinh khối mới hàng năm đạt CỰC ĐẠI (MSY — Sản lượng khai thác bền vững tối đa) khi sinh khối quần thể cá mẹ được duy trì ổn định ở mức bao nhiêu nghìn tấn (nhập theo đơn vị nghìn tấn, ví dụ 50)?',
        en: 'An ocean tuna stock has carrying capacity K = 100,000 metric tons following logistic growth dN/dt = rN(1 − N/K). At what standing biomass (in THOUSANDS of tons, e.g., enter 50) does annual net growth reach Maximum Sustainable Yield (MSY)?',
      },
      accept: ['50'],
      unitHint: { vi: 'nghìn tấn', en: 'thousand tons' },
      explain: {
        vi: 'Hàm parabol rN(1 - N/K) đạt giá trị cực đại tại điểm uốn N = K/2 = 100.000 / 2 = 50.000 tấn = 50 nghìn tấn! (Nếu khai thác làm quần thể tụt sâu dưới K/2, tốc độ tái tạo giảm mạnh và dễ sụp đổ nghề cá).',
        en: 'The logistic growth curve dN/dt = rN(1 − N/K) peaks at N = K/2 = 100,000 / 2 = 50,000 tons (50 thousand tons).',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Chính sách & Tài chính', en: 'Advanced • Policy' },
      q: {
        vi: 'Cơ chế "REDD+" (Giảm phát thải từ mất rừng và suy thoái rừng, kết hợp bảo tồn, quản lý rừng bền vững và tăng trữ lượng carbon rừng ở các nước đang phát triển) hoạt động dựa trên nguyên tắc tài chính sinh thái nào?',
        en: 'On what ecological-economic principle does the UN "REDD+" framework operate?',
      },
      options: {
        vi: ['Định giá lượng Carbon được rừng lưu giữ (tín chỉ Carbon rừng) để các quốc gia công nghiệp/doanh nghiệp phát thải trả tiền trực tiếp cho cộng đồng và quốc gia giữ rừng tốt', 'Trả tiền khuyến khích chặt rừng nhanh hơn để trồng cây nhựa', 'Miễn phí hoàn toàn việc xả khói bụi ra khí quyển', 'Bắt buộc đóng cửa tất cả trường học'],
        en: ['Quantifies verified forest carbon sequestration into carbon credits so emitters/wealthy nations financially compensate forest-steward countries and local communities for keeping forests intact', 'Pays bonuses to clear forests faster', 'Allows unlimited pollution', 'Closes schools'],
      },
      answer: 0,
      explain: {
        vi: 'REDD+ biến giá trị điều tiết khí hậu vô hình của rừng thành nguồn tài chính thực tế giúp bảo tồn rừng sinh thái, giảm nghèo và bảo vệ đa dạng sinh học bản địa.',
        en: 'REDD+ creates performance-based financial incentives for conserving and enhancing forest carbon stocks while supporting biodiversity and local livelihoods.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Thích nghi khí hậu', en: 'Advanced • Climate Adaptation' },
      q: {
        vi: 'Trước tốc độ biến đổi khí hậu quá nhanh khiến nhiều loài cây rừng hay san hô không kịp di cư theo vĩ độ/độ cao, chiến lược gây tranh cãi nhưng đang được cân nhắc trong bảo tồn hiện đại mang tên "Di cư có hỗ trợ" (Assisted Migration) là gì?',
        en: 'When rapid climate warming outpaces natural seed or larval dispersal, what does "Assisted Migration" (assisted colonization) involve?',
      },
      options: {
        vi: ['Chủ động chuyển giống cây hoặc quần thể loài có nguy cơ tuyệt chủng do nóng lên từ vùng sinh cảnh cũ đang quá nóng sang trồng/thả ở vùng đất mới mát hơn phù hợp với khí hậu tương lai (đồng thời đánh giá chặt rủi ro trở thành loài xâm lấn)', 'Cấm động vật di cư qua biên giới', 'Đưa cây rừng vào sống trong tủ lạnh mãi mãi', 'Phá hủy toàn bộ hành lang sinh thái'],
        en: ['Intentionally relocating vulnerable populations or tree provenances beyond their historical range to cooler, climatically suitable areas while carefully screening against invasion risk', 'Blocking animal migrations', 'Locking trees in freezers forever', 'Destroying corridors'],
      },
      answer: 0,
      explain: {
        vi: 'Nhiều loài cây gỗ di chuyển tự nhiên chỉ vài trăm mét/thập kỷ trong khi dải nhiệt độ khí hậu dịch chuyển hàng chục km/thập kỷ; di cư có hỗ trợ giúp chúng bắt kịp khí hậu mới nhưng đòi hỏi kiểm soát sinh thái cực kỳ cẩn trọng.',
        en: 'Slow-dispersing species cannot track rapid isotherm shifts; assisted migration helps bridge climate gaps under strict ecological risk assessment.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'mcq',
      type: { vi: 'Vận dụng cao • Đô thị sinh thái', en: 'Advanced • Urban Ecology' },
      q: {
        vi: 'Giải pháp "Hạ tầng Xanh – Thành phố Bọt biển" (Green Infrastructure / Sponge City — thay bê tông kín bằng vỉa hè thấm nước, vườn mưa, hồ điều hòa sinh học, công viên ngập nước ven sông và mái nhà xanh) giải quyết đồng thời những vấn đề đô thị bền vững nào?',
        en: 'How does urban "Green Infrastructure / Sponge City" design (permeable pavements, bioswales, urban wetlands, green roofs) simultaneously advance sustainability?',
      },
      options: {
        vi: ['Thấm giữ nước mưa giảm ngập lụt đô thị và bổ sung nước ngầm, lọc sạch chất ô nhiễm chảy tràn, hạ nhiệt độ "đảo nhiệt đô thị" qua thoát hơi nước và tạo hành lang sinh cảnh cho chim/côn trùng thụ phấn', 'Làm ngập lụt nặng gấp đôi sau mỗi trận mưa', 'Tăng nhiệt độ mặt đường nhựa lên 80°C', 'Loại bỏ sạch mọi cây xanh khỏi thành phố'],
        en: ['Absorbs stormwater to prevent flooding and recharge groundwater, filters runoff pollution, cools urban heat islands via evapotranspiration, and creates pollinator/bird habitats', 'Doubles urban flooding', 'Heats asphalt to 80°C', 'Removes all urban trees'],
      },
      answer: 0,
      explain: {
        vi: 'Thay vì đấu tranh với nước bằng cống bê tông đẩy nhanh lũ sang nơi khác, hạ tầng xanh bắt chước chu trình nước và lọc sinh học tự nhiên ngay giữa lòng đô thị.',
        en: 'By mimicking natural soil infiltration, phytoremediation, and evaporative cooling, green infrastructure builds climate-resilient, biodiverse cities.',
      },
    },
    {
      difficulty: 'advanced',
      format: 'numeric',
      type: { vi: 'Vận dụng cao • Tự tính', en: 'Advanced • Numeric' },
      q: {
        vi: 'Một vùng ven biển có dự án phục hồi 200 hecta rừng ngập mặn. Theo số liệu đo đạc carbon xanh (Blue Carbon), mỗi hecta rừng ngập mặn phục hồi hấp thụ và chôn vùi trong bùn trầm tích trung bình 18 tấn CO₂/ha/năm. Trong giai đoạn từ năm 2026 đến hết năm 2035 (10 năm), toàn bộ dự án 200 ha này sẽ lưu giữ được tổng cộng bao nhiêu NGHÌN tấn CO₂ (nhập theo đơn vị nghìn tấn, ví dụ 36)?',
        en: 'A coastal project restores 200 hectares of mangroves, sequestering an average of 18 metric tons of CO₂/ha/year as "Blue Carbon" in biomass and sediment. Over a 10-year period (2026–2035), how many THOUSAND metric tons of CO₂ will this 200 ha project lock away (e.g., enter 36 for 36,000)?',
      },
      accept: ['36'],
      unitHint: { vi: 'nghìn tấn CO₂', en: 'thousand tons CO₂' },
      explain: {
        vi: 'Tổng lượng CO₂ lưu giữ = 200 ha × 18 tấn/ha/năm × 10 năm = 36.000 tấn CO₂ = 36 nghìn tấn CO₂!',
        en: 'Total sequestration = 200 ha × 18 t/ha/yr × 10 yr = 36,000 tons = 36 thousand tons CO₂.',
      },
    },
  ],
};

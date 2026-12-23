import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLang, SimLessonModule } from './types';

type EcoVariant = 'grassland' | 'no_predator' | 'no_decomposer' | 'inverted_ecosystems';

function txt(lang: SimLang, vi: string, en: string): string {
  return lang === 'en' ? en : vi;
}

function drawOutlinedLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  fill: string,
  outline = 'rgba(15, 23, 42, 0.92)',
  maxW?: number
): void {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.4;
  ctx.strokeStyle = outline;
  if (maxW) ctx.strokeText(text, x, y, maxW);
  else ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  if (maxW) ctx.fillText(text, x, y, maxW);
  else ctx.fillText(text, x, y);
  ctx.restore();
}

function drawSunAndRays(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  t: number,
  intensity = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  const pulse = 1 + 0.06 * Math.sin(t * 3.2);
  ctx.globalAlpha = 0.28 * intensity;
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(0, 0, 32 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.95 * intensity;
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 8; i++) {
    const a = t * 0.45 + (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 21, Math.sin(a) * 21);
    ctx.lineTo(Math.cos(a) * 29, Math.sin(a) * 29);
    ctx.stroke();
  }
  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawGrassClump(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  health: number,
  swayT: number,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const h = Math.max(0.25, Math.min(1, health));
  const sway = Math.sin(swayT * 2.6 + x * 0.05) * 4 * h;
  const blades = [
    { dx: -10, height: 34 * h, lean: -8 + sway },
    { dx: -4, height: 44 * h, lean: -3 + sway },
    { dx: 3, height: 40 * h, lean: 4 + sway },
    { dx: 10, height: 30 * h, lean: 9 + sway },
  ];
  const r = Math.round(22 + (1 - h) * 140);
  const g = Math.round(163 - (1 - h) * 65);
  const b = Math.round(74 - (1 - h) * 50);
  ctx.strokeStyle = `rgb(${r}, ${g}, ${b})`;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  blades.forEach((bl) => {
    ctx.beginPath();
    ctx.moveTo(bl.dx, 0);
    ctx.quadraticCurveTo(bl.dx + bl.lean * 0.4, -bl.height * 0.55, bl.dx + bl.lean, -bl.height);
    ctx.stroke();
  });
  ctx.restore();
}

function drawOakTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  swayT: number,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const sway = Math.sin(swayT * 1.8) * 1.5;
  // Trunk
  ctx.fillStyle = '#78350f';
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, -8, -48, 16, 48, 4);
  ctx.fill();
  ctx.stroke();
  // Canopy puffs
  const puffs = [
    { cx: -22 + sway, cy: -58, r: 21, col: '#15803d' },
    { cx: 22 + sway, cy: -56, r: 20, col: '#16a34a' },
    { cx: 0 + sway, cy: -74, r: 26, col: '#22c55e' },
  ];
  puffs.forEach((p) => {
    ctx.fillStyle = p.col;
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.cx, p.cy, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();
}

function drawMushroomCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  active: boolean
): void {
  ctx.save();
  ctx.translate(x, y);
  if (!active) ctx.globalAlpha = 0.28;
  const caps = [
    { dx: -12, dy: 0, s: 0.85 },
    { dx: 0, dy: -3, s: 1.05 },
    { dx: 13, dy: 1, s: 0.78 },
  ];
  caps.forEach((c) => {
    ctx.save();
    ctx.translate(c.dx, c.dy);
    ctx.scale(c.s, c.s);
    ctx.fillStyle = '#f8fafc';
    drawRoundedRect(ctx, -3, -12, 6, 12, 2);
    ctx.fill();
    ctx.fillStyle = active ? '#8b5cf6' : '#64748b';
    ctx.strokeStyle = '#4c1d95';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -11, 9, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}

export const SIM_LESSON_13: SimLessonModule = {
  namespace: 'SIM_LESSON_13',
  simType: 'ecosystem_structure',
  title: {
    vi: '🌿 Bài 13: Cấu trúc Hệ sinh thái (60fps)',
    en: '🌿 Lesson 13: Ecosystem Structure (60fps)',
  },
  variantLabel: { vi: 'Chọn Hệ sinh thái / Thí nghiệm:', en: 'Ecosystem Scenario:' },
  variants: [
    {
      id: 'grassland',
      label: { vi: '🌾 Đồng ruộng Cân bằng', en: '🌾 Balanced Rice Field' },
      color: '#16a34a',
    },
    {
      id: 'no_predator',
      label: { vi: '🐍 Mất Thiên địch (Rắn/Cú)', en: '🐍 Predators Removed' },
      color: '#ef4444',
    },
    {
      id: 'no_decomposer',
      label: { vi: '🍄 Thiếu SV Phân giải', en: '🍄 No Decomposers' },
      color: '#8b5cf6',
    },
    {
      id: 'inverted_ecosystems',
      label: { vi: '🌳🌊 Ngoại lệ: Cây cổ thụ & Hồ nước', en: '🌳🌊 Tree & Lake Exceptions' },
      color: '#0284c7',
    },
  ],
  stages: [
    {
      id: 'l13_s1',
      title: {
        vi: 'Giai đoạn 1: Sinh cảnh (Vô sinh) + Quần xã 3 nhóm Hữu sinh tuần hoàn vật chất',
        en: 'Stage 1: Abiotic Biotope + 3 Biotic Groups & Matter Cycling',
      },
      prepPrompt: {
        vi: 'Kéo đủ 3 mảnh ghép (Sinh cảnh vô sinh, SV Sản xuất, SV Tiêu thụ & Phân giải) lên khung cảnh tự nhiên để vận hành hệ sinh thái.',
        en: 'Drag all 3 components (Biotope, Producers, Consumers & Decomposers) onto the landscape to activate the ecosystem.',
      },
      animPrompt: {
        vi: 'Năng lượng đi 1 chiều từ Mặt Trời → SVSX → SVTT → tỏa nhiệt; còn Vật chất tuần hoàn khép kín nhờ SV phân giải trả muối khoáng về đất/nước!',
        en: 'Energy flows one-way (Sun → Producers → Consumers → Heat), while Matter cycles continuously via Decomposers back into soil/water!',
      },
      summaryTitle: {
        vi: 'Hệ sinh thái = Sinh cảnh (Vô sinh) + Quần xã (Hữu sinh)!',
        en: 'Ecosystem = Biotope (Abiotic) + Community (Biotic)!',
      },
      summaryDesc: {
        vi: 'Sinh vật sản xuất là cầu nối chuyển hóa năng lượng Mặt Trời và chất vô cơ thành chất hữu cơ nuôi sống toàn bộ quần xã.',
        en: 'Producers bridge abiotic resources and sunlight into organic biomass that sustains the entire community.',
      },
      durationSec: 5.0,
      trayItems: [
        {
          id: 'abiotic_env',
          icon: '☀️',
          name: { vi: 'Sinh cảnh (Thành phần Vô sinh)', en: 'Biotope (Abiotic Factors)' },
          roleBadge: { vi: 'Ánh sáng, CO₂, H₂O, Khoáng', en: 'Light, CO₂, H₂O, Minerals' },
          desc: {
            vi: 'Cung cấp quang năng (Mặt Trời), khí CO₂/O₂, nước và muối khoáng (NO₃⁻, PO₄³⁻) làm nền tảng môi trường sống.',
            en: 'Provides solar energy, CO₂/O₂, water, and mineral ions (NO₃⁻, PO₄³⁻) as the physical habitat.',
          },
          color: '#0284c7',
        },
        {
          id: 'producers',
          icon: '🌾',
          name: { vi: 'Sinh vật Sản xuất (Tự dưỡng)', en: 'Producers (Autotrophs)' },
          roleBadge: { vi: 'Bậc DD cấp 1', en: 'Trophic Level 1' },
          desc: {
            vi: 'Thực vật, lúa, cỏ, tảo phù du hấp thụ ánh sáng + CO₂ + muối khoáng để quang hợp tạo chất hữu cơ.',
            en: 'Plants and phytoplankton photosynthesize using sunlight, CO₂, and soil/water minerals.',
          },
          color: '#16a34a',
        },
        {
          id: 'consumers_decomp',
          icon: '🐸',
          name: { vi: 'SV Tiêu thụ & SV Phân giải', en: 'Consumers & Decomposers' },
          roleBadge: { vi: 'Dị dưỡng & Tái chế', en: 'Heterotrophs & Recyclers' },
          desc: {
            vi: 'Động vật các bậc tiêu thụ chất hữu cơ; Nấm & Vi khuẩn phân giải xác chết trả lại muối khoáng vô cơ.',
            en: 'Consumers feed across trophic tiers; Fungi & Bacteria recycle dead matter into inorganic minerals.',
          },
          color: '#f59e0b',
        },
      ],
      dropZones: [
        {
          id: 'l13_s1_z1',
          x: 34,
          y: 48,
          w: 222,
          h: 112,
          label: { vi: '1. Thả Sinh cảnh Vô sinh', en: '1. Drop Biotope here' },
          accentColor: '#0284c7',
        },
        {
          id: 'l13_s1_z2',
          x: 268,
          y: 146,
          w: 224,
          h: 120,
          label: { vi: '2. Thả SV Sản xuất', en: '2. Drop Producers here' },
          accentColor: '#16a34a',
        },
        {
          id: 'l13_s1_z3',
          x: 504,
          y: 78,
          w: 222,
          h: 158,
          label: { vi: '3. Thả SV Tiêu thụ & PG', en: '3. Drop Consumers & Decomp' },
          accentColor: '#f59e0b',
        },
      ],
    },
    {
      id: 'l13_s2',
      title: {
        vi: 'Giai đoạn 2: Ai ăn ai trên Đồng ruộng/Hồ nước & Số lượng biến động thế nào?',
        en: 'Stage 2: Realistic Habitat Food Web & Live Headcount Changes',
      },
      prepPrompt: {
        vi: 'Kéo 2 công cụ vào khung trái và phải để nối mũi tên "ai ăn ai" trên đồng/hồ và bật Bảng đếm số lượng thực tế.',
        en: 'Drag both tools into the left and right zones to connect feeding arrows and turn on the live Population Counter.',
      },
      animPrompt: {
        vi: 'Theo dõi sinh vật thật tương tác ăn – bị ăn qua mũi tên có nhãn rõ ràng, rồi xem số lượng từng loài thay đổi ngay trên Bảng đếm bên phải!',
        en: 'Watch real organisms interact along labeled feeding arrows and see exact headcounts shift in real time on the right!',
      },
      summaryTitle: {
        vi: 'Lưới thức ăn giữ cân bằng số lượng từng loài trong tự nhiên!',
        en: 'Food Webs Keep Every Species Population in Balance!',
      },
      summaryDesc: {
        vi: 'Những con số thực tế bạn vừa thấy ở Giai đoạn 2 chính là dữ liệu để xếp thành 3 Tháp Sinh thái ở Giai đoạn 3!',
        en: 'Pause and click any species, then carry these exact headcounts into Stage 3 to build the 3 Ecological Pyramids!',
      },
      durationSec: 5.4,
      trayItems: [
        {
          id: 'food_web_links',
          icon: '🌾',
          name: { vi: 'Nối Mũi tên Lưới thức ăn', en: 'Connect Habitat Food Web' },
          roleBadge: { vi: 'Ai ăn ai? (2 chuỗi)', en: 'Feeding Arrows' },
          desc: {
            vi: 'Nối trực tiếp các sinh vật đang sống trên đồng/hồ (chuỗi cây xanh & chuỗi mùn bã), ghi rõ Bậc dinh dưỡng & Cấp tiêu thụ.',
            en: 'Connects living organisms on the landscape with grazing & detritus chains and trophic level tags.',
          },
          color: '#16a34a',
        },
        {
          id: 'population_control',
          icon: '🔢',
          name: { vi: 'Bảng Đếm Số lượng & Nguyên nhân', en: 'Live Headcount & Cause Board' },
          roleBadge: { vi: 'Liên kết sang Tháp GĐ 3', en: 'Feeds Stage 3 Pyramids' },
          desc: {
            vi: 'Đếm số lượng thực tế của từng loài tăng/giảm bao nhiêu con và giải thích rõ nguyên nhân sinh thái.',
            en: 'Tracks exact live counts per species and explains why populations spike or collapse.',
          },
          color: '#f97316',
        },
      ],
      dropZones: [
        {
          id: 'l13_s2_z1',
          x: 28,
          y: 66,
          w: 454,
          h: 248,
          label: { vi: '1. Thả Lưới thức ăn lên Đồng/Hồ', en: '1. Drop Food Web on Habitat' },
          accentColor: '#16a34a',
        },
        {
          id: 'l13_s2_z2',
          x: 496,
          y: 66,
          w: 238,
          h: 248,
          label: { vi: '2. Thả Bảng Đếm Số lượng', en: '2. Drop Live Counter here' },
          accentColor: '#f97316',
        },
      ],
    },
    {
      id: 'l13_s3',
      title: {
        vi: 'Giai đoạn 3: Nhìn Tháp → Đọc ngay Kết luận (Số lượng • Sinh khối • Năng lượng)',
        en: 'Stage 3: Instant Pyramid Conclusions (Numbers • Biomass • Energy)',
      },
      prepPrompt: {
        vi: 'Kéo cả 3 công cụ vào 3 khung để dựng 3 Tháp Sinh thái và xem ngay Kết luận rút ra từ từng biểu đồ!',
        en: 'Drag all 3 lenses into the frames to build the pyramids and see the direct conclusion from each chart!',
      },
      animPrompt: {
        vi: 'Xem hình dạng từng tháp và đọc khung "📌 KẾT LUẬN" ngay bên dưới mỗi biểu đồ để biết ngay quy luật của hệ sinh thái đang chọn!',
        en: 'Compare the pyramid silhouettes and read each "📌 CONCLUSION" box below to see what the chart proves!',
      },
      summaryTitle: {
        vi: 'Kết luận cốt lõi của Tháp Sinh thái!',
        en: 'Core Takeaway of Ecological Pyramids!',
      },
      summaryDesc: {
        vi: 'Tháp Số lượng & Sinh khối có thể đảo ngược (cây to hoặc tảo đẻ nhanh), nhưng Tháp Năng lượng LUÔN XUÔI vì mất ~90% nhiệt qua mỗi bậc!',
        en: 'Numbers & Biomass can invert, while Energy pyramids are ALWAYS upright because ~90% is lost as heat at every jump!',
      },
      durationSec: 5.4,
      trayItems: [
        {
          id: 'pyr_number',
          icon: '🔢',
          name: { vi: '1. Đếm Số lượng (Con/Cây)', en: '1. Count Individuals' },
          roleBadge: { vi: 'Tháp Số lượng', en: 'Numbers Pyramid' },
          desc: {
            vi: 'Xếp hình sinh vật thật ở từng tầng: nhiều bụi lúa ở đáy hay 1 cây cổ thụ to nuôi cả đàn sâu.',
            en: 'Stacks real organism counts per tier: lush meadow vs 1 giant oak feeding 5,000 caterpillars.',
          },
          color: '#f59e0b',
        },
        {
          id: 'pyr_biomass',
          icon: '⚖️',
          name: { vi: '2. Cân Khối lượng (g/m²)', en: '2. Weigh Living Mass' },
          roleBadge: { vi: 'Tháp Sinh khối', en: 'Biomass Pyramid' },
          desc: {
            vi: 'Đặt từng đống chất sống lên cân: thấy rõ vì sao 4g tảo đẻ nhanh vẫn nuôi nổi 21g tép phù du.',
            en: 'Shows scaled mass crates: explains how 4g fast-reproducing algae sustains 21g zooplankton.',
          },
          color: '#0284c7',
        },
        {
          id: 'pyr_energy',
          icon: '⚡',
          name: { vi: '3. Đo Dòng Năng lượng', en: '3. Track Energy + Heat Loss' },
          roleBadge: { vi: 'Tháp Năng lượng', en: 'Energy Pyramid' },
          desc: {
            vi: 'Thấy rõ 90% năng lượng bay ra dạng nhiệt đỏ ở mỗi bậc, chỉ 10% đi tiếp nên tháp LUÔN đáy rộng đỉnh hẹp.',
            en: 'Visualizes 90% red heat escaping at each jump so upper tiers are ALWAYS smaller.',
          },
          color: '#16a34a',
        },
      ],
      dropZones: [
        {
          id: 'l13_s3_z1',
          x: 20,
          y: 66,
          w: 232,
          h: 256,
          label: { vi: '1. Thả Đếm Số lượng', en: '1. Drop Headcount' },
          accentColor: '#f59e0b',
        },
        {
          id: 'l13_s3_z2',
          x: 264,
          y: 66,
          w: 232,
          h: 256,
          label: { vi: '2. Thả Cân Sinh khối', en: '2. Drop Biomass' },
          accentColor: '#0284c7',
        },
        {
          id: 'l13_s3_z3',
          x: 508,
          y: 66,
          w: 232,
          h: 256,
          label: { vi: '3. Thả Dòng Năng lượng', en: '3. Drop Energy Flow' },
          accentColor: '#16a34a',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (_w, _h): BrownianMolecule[] => [],

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang, globalTime, droppedItemIds } = rt;
    const sc: EcoVariant =
      variantId === 'no_predator'
        ? 'no_predator'
        : variantId === 'no_decomposer'
        ? 'no_decomposer'
        : variantId === 'inverted_ecosystems'
        ? 'inverted_ecosystems'
        : 'grassland';

    // Top Guide Banner
    ctx.save();
    ctx.fillStyle = 'rgba(241, 245, 249, 0.96)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, 24, 10, width - 48, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.6px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const topBanner =
      stageIndex === 0
        ? subStep === 1
          ? txt(
              lang,
              'Kéo-thả 3 mảnh ghép vào Khung cảnh tự nhiên bên dưới để lắp hoàn chỉnh Hệ sinh thái',
              'Drag all 3 components onto the landscape below to assemble the Ecosystem'
            )
          : txt(
              lang,
              'GĐ 1: Quang năng đi 1 chiều (☀️→🌱→🐛→Nhiệt) | Vật chất (CO₂, H₂O, Khoáng) tuần hoàn khép kín qua SV Phân giải!',
              'Stage 1: Energy flows one-way (Sun→Plants→Animals→Heat) | Matter cycles continuously via Decomposers!'
            )
        : stageIndex === 1
        ? subStep === 1
          ? txt(
              lang,
              'Kéo-thả Lưới thức ăn và Bảng Đếm Số lượng vào 2 khung bên dưới',
              'Drag the Food Web and Live Counter into the two frames below'
            )
          : sc === 'inverted_ecosystems'
          ? txt(
              lang,
              'GĐ 2 (Hồ nước): TV Phù du (Bậc DD 1) → ĐV Phù du (B1) → Cá nhỏ (B2) → Cá lớn (Bậc DD 4 / SVTT bậc 3) → Bói cá!',
              'Stage 2 (Lake): Phytoplankton (L1) → Zooplankton (1°) → Small fish (2°) → Large fish (L4 / 3° consumer) → Kingfisher!'
            )
          : txt(
              lang,
              'GĐ 2: Lưới thức ăn kết hợp chuỗi Cây xanh & Mùn bã — Quy tắc vàng: Bậc dinh dưỡng = Cấp SV tiêu thụ + 1',
              'Stage 2: Grazing + Detritus chains combined — Key Rule: Trophic Level = Consumer Order + 1'
            )
        : subStep === 1
        ? txt(
            lang,
            'Kéo-thả 3 cách đo vào 3 khung bên dưới để dựng Tháp và xem ngay KẾT LUẬN từ mỗi biểu đồ',
            'Drag all 3 lenses below to build the pyramids and reveal each chart’s direct conclusion'
          )
        : sc === 'inverted_ecosystems'
        ? txt(
            lang,
            'GĐ 3 (Ngoại lệ): Tháp Số lượng (1 Cây) & Sinh khối (4g Tảo) ĐẢO NGƯỢC ▽ — Chỉ Tháp Năng lượng LUÔN XUÔI ▲!',
            'Stage 3 (Exceptions): Numbers & Biomass INVERT ▽ — Only Energy stays ALWAYS UPRIGHT ▲!'
          )
        : sc === 'no_predator'
        ? txt(
            lang,
            'GĐ 3 (Mất Thiên địch): Tầng Chuột/Chấu phình to ◆, đỉnh Tháp bị mất hẳn — Hệ mất cân bằng nghiêm trọng!',
            'Stage 3 (No Predators): Pest tier bulges ◆ and top tier collapses — Severe trophic imbalance!'
          )
        : sc === 'no_decomposer'
        ? txt(
            lang,
            'GĐ 3 (Thiếu SV Phân giải): Đất cạn khoáng làm tầng đáy héo trước → Cả 3 tháp đều teo nhỏ từ gốc!',
            'Stage 3 (No Decomposers): Mineral shortage shrinks the base → All 3 pyramids collapse from the bottom!'
          )
        : txt(
            lang,
            'GĐ 3 (Đồng ruộng Cân bằng): Cả 3 tháp đều có đáy rộng – đỉnh nhọn ▲ | Đọc khung KẾT LUẬN dưới mỗi hình!',
            'Stage 3 (Balanced Field): All 3 pyramids stay upright ▲ | Read each CONCLUSION box below!'
          );
    ctx.fillText(topBanner, width / 2, 23, width - 72);
    ctx.restore();

    // =========================================================================
    // STAGE 1: BIOTOPE (ABIOTIC) + 3 BIOTIC GROUPS + CYCLING VS 1-WAY ENERGY
    // =========================================================================
    if (stageIndex === 0) {
      const hasAbiotic = subStep === 2 || droppedItemIds.includes('abiotic_env');
      const hasProd = subStep === 2 || droppedItemIds.includes('producers');
      const hasConsDecomp = subStep === 2 || droppedItemIds.includes('consumers_decomp');
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const animT = subStep === 2 ? globalTime : 0;

      if (subStep === 2 && stageProgress > 0.52) {
        rt.emitMilestone(`l13_s1_ok_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(380, 175, '#22c55e', 18, 130);
        });
      }

      // Scenic Habitat Backdrop (always visible so Stage 1 feels alive from frame 1!)
      ctx.save();
      const skyGrad = ctx.createLinearGradient(0, 44, 0, 260);
      skyGrad.addColorStop(0, sc === 'inverted_ecosystems' ? '#bae6fd' : '#dbeafe');
      skyGrad.addColorStop(1, sc === 'inverted_ecosystems' ? '#e0f2fe' : '#f0fdf4');
      ctx.fillStyle = skyGrad;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, 24, 44, width - 48, 288, 16);
      ctx.fill();
      ctx.stroke();

      // Water / Soil Substrate Bed (y: 256..332)
      const bedY = 254;
      ctx.fillStyle =
        sc === 'inverted_ecosystems'
          ? '#0369a1'
          : sc === 'no_decomposer'
          ? '#451a03'
          : '#78350f';
      drawRoundedRect(ctx, 24, bedY, width - 48, 78, 14);
      ctx.fill();
      // Flatten top corners visually with grass/water surface line
      ctx.fillStyle =
        sc === 'inverted_ecosystems'
          ? '#0ea5e9'
          : sc === 'no_predator'
          ? '#a16207'
          : '#16a34a';
      ctx.fillRect(25, bedY - 4, width - 50, 9);
      ctx.restore();

      // 1. ABIOTIC BIOTOPE LAYER
      if (hasAbiotic) {
        drawSunAndRays(ctx, 84, 86, animT, subStep === 2 ? 1 : 0.8);
        // Sun rays & abiotic gas badges
        ctx.save();
        ctx.fillStyle = '#854d0e';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(txt(lang, '☀️ Quang năng', '☀️ Sunlight'), 84, 128);

        // CO2 & O2 & H2O floating gently
        const gases = [
          { lbl: 'CO₂', x: 162, y: 84, bg: '#e2e8f0', fg: '#0f172a' },
          { lbl: 'H₂O', x: 215, y: 112, bg: '#bae6fd', fg: '#0369a1' },
          { lbl: 'O₂', x: 170, y: 140, bg: '#dcfce7', fg: '#15803d' },
        ];
        gases.forEach((g, idx) => {
          const dy = subStep === 2 ? Math.sin(animT * 2.2 + idx) * 4 : 0;
          ctx.fillStyle = g.bg;
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.2;
          drawRoundedRect(ctx, g.x - 20, g.y + dy - 11, 40, 22, 11);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = g.fg;
          ctx.font = '900 9.5px Nunito, Inter, sans-serif';
          ctx.textBaseline = 'middle';
          ctx.fillText(g.lbl, g.x, g.y + dy);
        });

        // Soil / Water Minerals strip
        ctx.fillStyle = '#fde68a';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          sc === 'inverted_ecosystems'
            ? txt(lang, '💧 MÔI TRƯỜNG NƯỚC (Vô sinh): Ánh sáng, O₂ hòa tan, CO₂, Khoáng NO₃⁻, PO₄³⁻', '💧 AQUATIC BIOTOPE: Light, Dissolved O₂, CO₂, Minerals')
            : txt(lang, '🌍 SINH CẢNH ĐẤT (Vô sinh): Nhiệt độ, Độ ẩm, H₂O, CO₂ & Muối khoáng (NO₃⁻, PO₄³⁻)', '🌍 TERRESTRIAL BIOTOPE: Light, Temp, H₂O, CO₂ & Minerals'),
          40,
          273
        );

        // Mineral ion pellets in soil
        const minCount = sc === 'no_decomposer' && subStep === 2 ? Math.max(1, Math.round(7 * (1 - p1 * 0.85))) : 7;
        for (let i = 0; i < minCount; i++) {
          const mx = 75 + i * 54;
          const my = 304 + (subStep === 2 ? Math.sin(animT * 2.5 + i) * 3 : 0);
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(mx, my, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#082f49';
          ctx.font = '900 7px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('NO₃', mx, my + 0.5);
        }
        ctx.restore();
      }

      // 2. PRODUCER LAYER
      if (hasProd) {
        const plantHealth =
          sc === 'no_predator' && subStep === 2
            ? Math.max(0.32, 1 - p1 * 0.68)
            : sc === 'no_decomposer' && subStep === 2
            ? Math.max(0.35, 1 - p1 * 0.65)
            : 1;
        ctx.save();
        if (sc === 'inverted_ecosystems') {
          // Giant Oak tree + Phytoplankton in water
          drawOakTree(ctx, 295, 252, animT, 1.05);
          for (let i = 0; i < 6; i++) {
            const px = 348 + i * 26;
            const py = 266 + Math.sin(animT * 2.4 + i) * 5;
            ctx.fillStyle = '#22c55e';
            ctx.strokeStyle = '#14532d';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(px, py, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        } else {
          // Lush Rice / Grass Meadow
          [265, 305, 345, 385, 425].forEach((gx) => {
            drawGrassClump(ctx, gx, 253, plantHealth, animT, 1.15);
          });
        }
        // Producer label pill
        ctx.fillStyle = plantHealth < 0.6 ? '#fef3c7' : '#dcfce7';
        ctx.strokeStyle = plantHealth < 0.6 ? '#d97706' : '#16a34a';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, 260, 150, 198, 48, 11);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#14532d';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          sc === 'inverted_ecosystems'
            ? txt(lang, '🌳🦠 1. SV SẢN XUẤT (Bậc DD 1)', '🌳🦠 1. PRODUCERS (Level 1)')
            : txt(lang, '🌾 1. SV SẢN XUẤT (Bậc DD 1)', '🌾 1. PRODUCERS (Level 1)'),
          359,
          168
        );
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          plantHealth < 0.6
            ? sc === 'no_predator'
              ? txt(lang, '⚠️ Đang bị sâu/chuột ăn trụi!', '⚠️ Overgrazed by herbivores!')
              : txt(lang, '⚠️ Thiếu muối khoáng, héo dần!', '⚠️ Starving for minerals!')
            : txt(lang, 'Quang hợp: Quang năng → Hóa năng', 'Photosynthesis: Light → Biomass'),
          359,
          186
        );
        ctx.restore();
      }

      // 3. CONSUMERS & DECOMPOSERS LAYER
      if (hasConsDecomp) {
        ctx.save();
        // Herbivore + Carnivore Cards / Sprites in upper-right meadow
        const herbCount = sc === 'no_predator' && subStep === 2 ? 1 + Math.round(p1 * 3) : 1;
        for (let k = 0; k < herbCount; k++) {
          const hx = 520 + (k % 2) * 34;
          const hy = 114 + Math.floor(k / 2) * 18 + (subStep === 2 ? Math.abs(Math.sin(animT * 5 + k)) * -6 : 0);
          ctx.font = '18px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(sc === 'inverted_ecosystems' ? '🦐' : '🦗', hx, hy);
        }
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, 488, 60, 236, 76, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b45309';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          txt(lang, '🦗🐸🐍 2. SV TIÊU THỤ (Dị dưỡng)', '🦗🐸🐍 2. CONSUMERS (Heterotrophs)'),
          606,
          78
        );
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'inverted_ecosystems'
            ? txt(lang, 'ĐV phù du (B1) → Cá nhỏ (B2) → Cá lớn (B3)', 'Zooplankton → Small fish → Large fish')
            : txt(lang, 'Bậc 1 (Châu chấu/Chuột) → Bậc 2 (Ếch)', '1° (Grasshopper/Rat) → 2° (Frog)'),
          606,
          98
        );
        ctx.fillStyle = sc === 'no_predator' ? '#dc2626' : '#78350f';
        ctx.font = '900 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'no_predator'
            ? txt(lang, '✕ Mất Rắn & Cú → Chuột/Châu chấu bùng phát!', '✕ No Snakes/Owls → Prey outbreak!')
            : sc === 'inverted_ecosystems'
            ? txt(lang, '→ Bậc 4: Chim bói cá (Bậc DD 5)', '→ 4°: Kingfisher (Level 5)')
            : txt(lang, '→ Bậc 3 (Rắn) → Bậc 4 (Đại bàng)', '→ 3° (Snake) → 4° (Eagle)'),
          606,
          118
        );

        // Decomposers in soil/detritus layer
        drawMushroomCluster(ctx, 560, 250, sc !== 'no_decomposer');
        if (sc === 'no_decomposer' && subStep === 2) {
          // Piled dead organic waste
          for (let w = 0; w < 6; w++) {
            ctx.fillStyle = '#713f12';
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1.2;
            drawRoundedRect(ctx, 480 + w * 38, 240 - (w % 2) * 8, 28, 12, 5);
            ctx.fill();
            ctx.stroke();
          }
        }
        ctx.fillStyle = sc === 'no_decomposer' ? '#fee2e2' : '#f3e8ff';
        ctx.strokeStyle = sc === 'no_decomposer' ? '#ef4444' : '#8b5cf6';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, 488, 162, 236, 62, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = sc === 'no_decomposer' ? '#b91c1c' : '#6d28d9';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'no_decomposer'
            ? txt(lang, '✕ THIẾU SV PHÂN GIẢI!', '✕ NO DECOMPOSERS!')
            : txt(lang, '🍄 3. SV PHÂN GIẢI (Nấm, Vi khuẩn)', '🍄 3. DECOMPOSERS (Fungi, Bacteria)'),
          606,
          182
        );
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 9.2px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'no_decomposer'
            ? txt(lang, 'Xác bã ứ đọng — Ngừng tạo muối khoáng!', 'Dead waste piles up — No mineral return!')
            : txt(lang, 'Xác hữu cơ → Muối khoáng trả lại đất/nước', 'Organic waste → Inorganic minerals recycled'),
          606,
          204
        );
        ctx.restore();
      }

      // Animated 1-way Energy (yellow) vs Cyclic Matter (blue/cyan) in Stage 1 SubStep 2
      if (subStep === 2) {
        // One-way solar energy & heat escape
        const energyPaths = [
          { sx: 102, sy: 96, cx: 185, cy: 115, ex: 266, ey: 162, col: '#facc15', r: 5.5 }, // Sun -> Prod
          { sx: 454, sy: 165, cx: 472, cy: 130, ex: 492, ey: 105, col: '#f97316', r: 5 }, // Prod -> Cons
          { sx: 360, sy: 148, cx: 368, cy: 102, ex: 375, ey: 64, col: '#ef4444', r: 4.2 }, // Heat loss
          { sx: 605, sy: 60, cx: 615, cy: 48, ex: 625, ey: 46, col: '#ef4444', r: 4.2 }, // Heat loss
        ];
        energyPaths.forEach((ep, i) => {
          const u = (globalTime * 0.7 + i * 0.25) % 1;
          const pt = quadBezier(ep.sx, ep.sy, ep.cx, ep.cy, ep.ex, ep.ey, u);
          ctx.save();
          ctx.fillStyle = ep.col;
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ep.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });

        // Closed-loop matter cycling
        const matterPaths = [
          { sx: 456, sy: 186, cx: 476, cy: 192, ex: 490, ey: 190, col: '#a855f7' }, // Dead plant -> Decomp
          { sx: 606, sy: 136, cx: 610, cy: 150, ex: 606, ey: 162, col: '#a855f7' }, // Cons waste -> Decomp
          ...(sc !== 'no_decomposer'
            ? [
                { sx: 556, sy: 224, cx: 470, cy: 304, ex: 350, ey: 292, col: '#38bdf8' }, // Decomp -> Soil
                { sx: 340, sy: 292, cx: 345, cy: 266, ex: 345, ey: 242, col: '#38bdf8' }, // Soil -> Roots
              ]
            : []),
        ];
        matterPaths.forEach((mp, i) => {
          const u = (globalTime * 0.55 + i * 0.22) % 1;
          const pt = quadBezier(mp.sx, mp.sy, mp.cx, mp.cy, mp.ex, mp.ey, u);
          ctx.save();
          ctx.fillStyle = mp.col;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });

        // Legend badges for Energy vs Matter
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
        drawRoundedRect(ctx, 36, 172, 206, 68, 11);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, '⚡ Năng lượng: Truyền 1 CHIỀU', '⚡ Energy: ONE-WAY flow'), 48, 191);
        ctx.fillStyle = '#fca5a5';
        ctx.font = '800 8.8px Nunito, Inter, sans-serif';
        ctx.fillText(txt(lang, '   (Mất nhiệt ↑, không quay lại)', '   (Exits as heat ↑, non-cyclic)'), 48, 207);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.fillText(txt(lang, '♻️ Vật chất: TUẦN HOÀN kín', '♻️ Matter: CYCLIC loop'), 48, 226);
        ctx.restore();

        // Hitboxes Stage 1
        rt.registerHitbox({
          id: 'l13_s1_abiotic',
          infoKey: 'producer',
          name: { vi: 'Sinh cảnh (Thành phần Vô sinh)', en: 'Biotope (Abiotic Environment)' },
          category: { vi: 'Môi trường sống', en: 'Abiotic Factors' },
          role: {
            vi: 'Bao gồm ánh sáng, nhiệt độ, nước, CO₂, O₂ và muối khoáng (NO₃⁻, PO₄³⁻). Năng lượng ánh sáng đi vào 1 chiều, còn chất vô cơ tuần hoàn qua quần xã.',
            en: 'Includes sunlight, temperature, water, CO₂, O₂, and minerals fueling the biotic community.',
          },
          x: 34,
          y: 48,
          w: 222,
          h: 270,
          r: 60,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l13_s1_prod',
          infoKey: 'producer',
          name: { vi: '1. Sinh vật Sản xuất (Bậc dinh dưỡng cấp 1)', en: '1. Producers (Trophic Level 1)' },
          category: { vi: 'Tự dưỡng', en: 'Autotrophs' },
          role: {
            vi: 'Thực vật, lúa, cỏ, tảo phù du quang hợp chuyển hóa quang năng thành hóa năng tích lũy trong chất hữu cơ, làm nguồn sống cho toàn hệ sinh thái.',
            en: 'Convert solar energy and inorganic nutrients into organic compounds supporting all higher trophic levels.',
          },
          x: 260,
          y: 150,
          w: 198,
          h: 112,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l13_s1_cons',
          infoKey: 'consumer',
          name: { vi: '2. Sinh vật Tiêu thụ (Bậc 1, 2, 3, 4)', en: '2. Consumers (1°, 2°, 3°, 4°)' },
          category: { vi: 'Dị dưỡng', en: 'Heterotrophs' },
          role: {
            vi: 'Động vật ăn thực vật và ăn thịt, chuyển hóa chất hữu cơ qua các bậc thức ăn và giữ cân bằng số lượng quần thể qua khống chế sinh học.',
            en: 'Transfer organic matter along food chains and regulate prey abundance.',
          },
          x: 488,
          y: 60,
          w: 236,
          h: 76,
          r: 45,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l13_s1_decomp',
          infoKey: 'decomposer',
          name: { vi: '3. Sinh vật Phân giải (Nấm, Vi khuẩn)', en: '3. Decomposers (Fungi, Bacteria)' },
          category: { vi: 'Hoại sinh tái chế', en: 'Mineral Recyclers' },
          role: {
            vi: 'Phân hủy xác sinh vật và chất thải hữu cơ thành muối khoáng vô cơ trả lại cho đất/nước, khép kín chu trình vật chất.',
            en: 'Mineralize organic detritus back into inorganic salts for producers, closing the matter loop.',
          },
          x: 488,
          y: 162,
          w: 236,
          h: 62,
          r: 45,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // =========================================================================
    // STAGE 2: LIVING HABITAT FOOD WEB + CONCRETE HEADCOUNT & CAUSE BOARD
    // =========================================================================
    else if (stageIndex === 1) {
      const hasWeb = subStep === 2 || droppedItemIds.includes('food_web_links');
      const hasBoard = subStep === 2 || droppedItemIds.includes('population_control');
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const animT = subStep === 2 ? globalTime : 0;

      if (subStep === 2 && stageProgress > 0.65) {
        rt.emitMilestone(`l13_s2_go_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(300, 175, sc === 'grassland' || sc === 'inverted_ecosystems' ? '#22c55e' : '#ef4444', 18, 130);
        });
      }

      // Live population ratios (syncs visual field + right counter + Stage 3!)
      const cropCount =
        sc === 'no_predator'
          ? Math.round(100000 - 82000 * p2)
          : sc === 'no_decomposer'
          ? Math.round(100000 - 70000 * p2)
          : sc === 'inverted_ecosystems'
          ? 4 // 4 g/m2 phyto standing mass (rapid turnover)
          : 100000;
      const pestCount =
        sc === 'no_predator'
          ? Math.round(5000 + 19000 * p2)
          : sc === 'no_decomposer'
          ? Math.round(5000 - 3200 * p2)
          : sc === 'inverted_ecosystems'
          ? 21 // 21 g/m2 zoo
          : 5000;
      const frogCount =
        sc === 'no_predator'
          ? Math.round(200 - 120 * p2)
          : sc === 'no_decomposer'
          ? Math.round(200 - 140 * p2)
          : sc === 'inverted_ecosystems'
          ? 8
          : 200;
      const predCount =
        sc === 'no_predator'
          ? Math.max(0, Math.round(15 * (1 - Math.min(1, p2 * 1.4))))
          : sc === 'no_decomposer'
          ? Math.max(5, Math.round(15 - 10 * p2))
          : sc === 'inverted_ecosystems'
          ? 2
          : 15;

      const plantHealth =
        sc === 'no_predator' && subStep === 2
          ? Math.max(0.26, 1 - 0.74 * p2)
          : sc === 'no_decomposer' && subStep === 2
          ? Math.max(0.32, 1 - 0.68 * p2)
          : 1;

      // Left Living Habitat Backdrop (x: 24..486, y: 44..332) — Direct continuation of Stage 1!
      ctx.save();
      const skyGrad2 = ctx.createLinearGradient(0, 44, 0, 266);
      skyGrad2.addColorStop(0, sc === 'inverted_ecosystems' ? '#bae6fd' : '#e0f2fe');
      skyGrad2.addColorStop(1, sc === 'inverted_ecosystems' ? '#7dd3fc' : '#dcfce7');
      ctx.fillStyle = skyGrad2;
      ctx.strokeStyle = sc === 'no_predator' || sc === 'no_decomposer' ? '#ef4444' : '#16a34a';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 24, 44, 462, 288, 15);
      ctx.fill();
      ctx.stroke();

      // Substrate (Soil or Deep Lake Water)
      ctx.fillStyle =
        sc === 'inverted_ecosystems'
          ? '#0369a1'
          : sc === 'no_decomposer'
          ? '#451a03'
          : '#78350f';
      drawRoundedRect(ctx, 25, 258, 460, 73, 13);
      ctx.fill();
      ctx.fillStyle =
        sc === 'inverted_ecosystems'
          ? '#0284c7'
          : plantHealth < 0.55
          ? '#a16207'
          : '#16a34a';
      ctx.fillRect(25, 254, 460, 7);

      // Habitat Header Pill
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      drawRoundedRect(ctx, 34, 52, 442, 22, 7);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '900 9.6px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        sc === 'inverted_ecosystems'
          ? txt(lang, '🌊 HỆ SINH THÁI HỒ NƯỚC: Mũi tên chỉ chiều thức ăn & năng lượng đi lên', '🌊 LAKE FOOD WEB: Arrows point from prey to predator')
          : txt(lang, '🌾 CẢNH ĐỒNG RUỘNG THỰC TẾ: Mũi tên chỉ "ai là thức ăn của ai"', '🌾 LIVING RICE FIELD: Arrows show who eats whom'),
        255,
        63
      );
      ctx.restore();

      // Always draw visible field background organisms so SubStep 1 also shows the living field
      if (sc === 'inverted_ecosystems') {
        // Lake water cross-section: algae dots & waves
        ctx.save();
        for (let i = 0; i < 6; i++) {
          const ax = 60 + (i % 3) * 28 + Math.sin(animT * 2 + i) * 3;
          const ay = 196 + Math.floor(i / 3) * 22 + Math.cos(animT * 2.5 + i) * 3;
          ctx.fillStyle = '#22c55e';
          ctx.strokeStyle = '#14532d';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      } else {
        // Rice/grass clumps across bottom meadow
        [52, 86, 120, 152].forEach((gx) => {
          drawGrassClump(ctx, gx, 254, plantHealth, animT, 1.05);
        });
        // Extra swarming rats/grasshoppers visibly nibbling the rice when predators are gone!
        if (sc === 'no_predator' && subStep === 2) {
          const swarmN = 2 + Math.round(p2 * 7);
          ctx.save();
          ctx.font = '15px sans-serif';
          ctx.textAlign = 'center';
          for (let k = 0; k < swarmN; k++) {
            const sx = 46 + (k % 5) * 29 + Math.sin(animT * 6 + k) * 4;
            const sy = 236 - Math.floor(k / 5) * 18 - Math.abs(Math.sin(animT * 7 + k)) * 5;
            ctx.fillText(k % 2 === 0 ? '🐭' : '🦗', sx, sy);
          }
          ctx.restore();
        }
        // Detritus / dead straw piling up in no_decomposer
        if (sc === 'no_decomposer' && subStep === 2) {
          const pileN = 2 + Math.round(p2 * 5);
          ctx.save();
          for (let w = 0; w < pileN; w++) {
            ctx.fillStyle = '#713f12';
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1.2;
            drawRoundedRect(ctx, 42 + w * 28, 256 - (w % 2) * 6, 22, 9, 4);
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Organism Actors on the Living Habitat
      type FieldActor = {
        id: string;
        x: number;
        y: number;
        icon: string;
        title: { vi: string; en: string };
        badge: { vi: string; en: string };
        ringCol: string;
        dead?: boolean;
        outbreak?: boolean;
        infoKey: string;
        role: { vi: string; en: string };
      };

      const actors: FieldActor[] =
        sc === 'inverted_ecosystems'
          ? [
              {
                id: 'phyto',
                x: 88,
                y: 204,
                icon: '🦠',
                title: { vi: 'TV Phù du (4 g/m²)', en: 'Phytoplankton (4g/m²)' },
                badge: { vi: 'Bậc DD 1 • SVSX', en: 'L1 • Producer' },
                ringCol: '#16a34a',
                infoKey: 'producer',
                role: {
                  vi: 'Sinh vật sản xuất (Bậc dinh dưỡng cấp 1). Tảo phù du sinh khối nhỏ tại 1 thời điểm nhưng phân chia cực nhanh.',
                  en: 'Level 1 producer reproducing rapidly despite tiny snapshot biomass.',
                },
              },
              {
                id: 'zoo',
                x: 196,
                y: 162,
                icon: '🦐',
                title: { vi: 'ĐV Phù du (21 g/m²)', en: 'Zooplankton (21g/m²)' },
                badge: { vi: 'Bậc DD 2 • SVTT 1', en: 'L2 • 1° Cons' },
                ringCol: '#eab308',
                infoKey: 'consumer',
                role: {
                  vi: 'Sinh vật tiêu thụ bậc 1 (Bậc DD 2), ăn tảo phù du liên tục.',
                  en: 'Primary consumer (Trophic level 2).',
                },
              },
              {
                id: 'sfish',
                x: 310,
                y: 192,
                icon: '🐟',
                title: { vi: 'Cá nhỏ (8 g/m²)', en: 'Small Fish (8g/m²)' },
                badge: { vi: 'Bậc DD 3 • SVTT 2', en: 'L3 • 2° Cons' },
                ringCol: '#f97316',
                infoKey: 'consumer',
                role: {
                  vi: 'Sinh vật tiêu thụ bậc 2 (Bậc dinh dưỡng cấp 3).',
                  en: 'Secondary consumer (Trophic level 3).',
                },
              },
              {
                id: 'lfish',
                x: 416,
                y: 186,
                icon: '🦈',
                title: { vi: 'Cá lớn (2 g/m²)', en: 'Large Fish (2g/m²)' },
                badge: { vi: 'Bậc DD 4 • SVTT 3', en: 'L4 • 3° Cons' },
                ringCol: '#ef4444',
                infoKey: 'consumer',
                role: {
                  vi: 'Cá lớn là Sinh vật tiêu thụ bậc 3, thuộc Bậc dinh dưỡng cấp 4 (đáp án chuẩn bài tập SGK).',
                  en: 'Tertiary (3°) consumer = Trophic level 4.',
                },
              },
              {
                id: 'kingfisher',
                x: 386,
                y: 98,
                icon: '🐦',
                title: { vi: 'Chim bói cá', en: 'Kingfisher' },
                badge: { vi: 'Bậc DD 5 • SVTT 4', en: 'L5 • 4° Cons' },
                ringCol: '#8b5cf6',
                infoKey: 'consumer',
                role: {
                  vi: 'Thiên địch đỉnh chuỗi hồ nước: Bậc DD 5 (SV tiêu thụ bậc 4).',
                  en: 'Apex predator: Level 5 (Quaternary consumer).',
                },
              },
            ]
          : [
              {
                id: 'rice',
                x: 84,
                y: 198,
                icon: '🌾',
                title: {
                  vi: `Lúa/Cỏ (${(cropCount / 1000).toFixed(0)}k)`,
                  en: `Crops (${(cropCount / 1000).toFixed(0)}k)`,
                },
                badge: { vi: 'Bậc DD 1 • SVSX', en: 'L1 • Producer' },
                ringCol: plantHealth < 0.6 ? '#ca8a04' : '#16a34a',
                infoKey: 'producer',
                role: {
                  vi: 'Sinh vật sản xuất (Bậc DD 1). Chuyển hóa ánh sáng & muối khoáng thành hạt/lá nuôi động vật ăn thực vật.',
                  en: 'Producer (Level 1) converting light and minerals into crop biomass.',
                },
              },
              {
                id: 'pest',
                x: 196,
                y: 162,
                icon: '🐭',
                title: {
                  vi: `Chuột/Chấu (${(pestCount / 1000).toFixed(1)}k)`,
                  en: `Rats/Locusts (${(pestCount / 1000).toFixed(1)}k)`,
                },
                badge: { vi: 'Bậc DD 2 • SVTT 1', en: 'L2 • 1° Cons' },
                ringCol: sc === 'no_predator' ? '#dc2626' : '#eab308',
                outbreak: sc === 'no_predator',
                infoKey: 'consumer',
                role: {
                  vi:
                    sc === 'no_predator'
                      ? 'Không còn Rắn & Cú săn bắt → Chuột và Châu chấu tăng gấp ~5 lần, ăn trụi Lúa/Cỏ!'
                      : 'SV tiêu thụ bậc 1 (Bậc DD 2), bị khống chế bởi Ếch, Rắn và Cú mèo.',
                  en: 'Primary consumer (Level 2); controlled by frogs, snakes, and owls.',
                },
              },
              {
                id: 'frog',
                x: 294,
                y: 212,
                icon: '🐸',
                title: { vi: `Ếch đồng (${frogCount})`, en: `Frogs (${frogCount})` },
                badge: { vi: 'Bậc DD 3 • SVTT 2', en: 'L3 • 2° Cons' },
                ringCol: '#f97316',
                infoKey: 'consumer',
                role: {
                  vi: 'SV tiêu thụ bậc 2 (Bậc DD 3). Ếch ăn cả châu chấu lẫn giun đất nên nối liền chuỗi cây xanh với chuỗi mùn bã!',
                  en: 'Secondary consumer (Level 3) eating both locusts and earthworms.',
                },
              },
              {
                id: 'detritus',
                x: 158,
                y: 276,
                icon: '🪱',
                title: { vi: 'Mùn bã + Giun + 🍄', en: 'Detritus + Worm' },
                badge: { vi: 'Chuỗi Mùn bã • PG', en: 'Detritus Chain' },
                ringCol: sc === 'no_decomposer' ? '#ef4444' : '#8b5cf6',
                dead: sc === 'no_decomposer',
                infoKey: 'decomposer',
                role: {
                  vi: 'Chuỗi mở đầu bằng mùn bã (Rơm rạ mục → Giun đất & Nấm/Vi khuẩn → Ếch) đồng thời trả muối khoáng nuôi cây Lúa.',
                  en: 'Detritus food chain recycling dead matter into frog prey and plant minerals.',
                },
              },
              {
                id: 'snake',
                x: 414,
                y: 186,
                icon: '🐍',
                title: {
                  vi: sc === 'no_predator' ? `Rắn/Cú (${predCount})` : 'Rắn hổ/ráo (12)',
                  en: sc === 'no_predator' ? `Predators (${predCount})` : 'Snakes (12)',
                },
                badge: { vi: 'Bậc DD 3–4', en: 'L3–4 • Predator' },
                ringCol: sc === 'no_predator' ? '#64748b' : '#ef4444',
                dead: sc === 'no_predator',
                infoKey: 'consumer',
                role: {
                  vi: 'Thiên địch ăn Chuột và Ếch (là SVTT bậc 2 nếu ăn chuột, SVTT bậc 3 nếu ăn ếch).',
                  en: 'Predator eating rats (2° consumer) and frogs (3° consumer).',
                },
              },
              {
                id: 'eagle',
                x: 348,
                y: 102,
                icon: '🦅',
                title: {
                  vi: sc === 'no_predator' ? 'Cú / Đại bàng (0)' : 'Đại bàng / Cú (3)',
                  en: sc === 'no_predator' ? 'Owls/Eagles (0)' : 'Eagles/Owls (3)',
                },
                badge: { vi: 'Bậc DD 5 • Đỉnh', en: 'L5 • Apex' },
                ringCol: sc === 'no_predator' ? '#64748b' : '#db2777',
                dead: sc === 'no_predator',
                infoKey: 'consumer',
                role: {
                  vi: 'Động vật ăn thịt đỉnh lưới thức ăn: bắt cả Chuột (Bậc DD 3) lẫn Rắn (Bậc DD 5 / SVTT bậc 4).',
                  en: 'Apex bird hunting both rats and snakes.',
                },
              },
            ];

      if (hasWeb) {
        type FeedEdge = {
          from: string;
          to: string;
          cxOff: number;
          cyOff: number;
          col: string;
          lbl: { vi: string; en: string };
        };
        const edges: FeedEdge[] =
          sc === 'inverted_ecosystems'
            ? [
                { from: 'phyto', to: 'zoo', cxOff: -12, cyOff: -18, col: '#16a34a', lbl: { vi: 'làm mồi', en: 'eaten' } },
                { from: 'zoo', to: 'sfish', cxOff: 0, cyOff: -22, col: '#d97706', lbl: { vi: 'làm mồi', en: 'eaten' } },
                { from: 'sfish', to: 'lfish', cxOff: 0, cyOff: -16, col: '#ea580c', lbl: { vi: 'cá lớn ăn', en: 'eaten' } },
                { from: 'lfish', to: 'kingfisher', cxOff: 18, cyOff: -4, col: '#dc2626', lbl: { vi: 'bắt cá', en: 'hunted' } },
              ]
            : [
                { from: 'rice', to: 'pest', cxOff: -14, cyOff: -20, col: sc === 'no_predator' ? '#dc2626' : '#16a34a', lbl: { vi: sc === 'no_predator' ? 'cắn phá!' : 'ăn lúa', en: 'grazes' } },
                { from: 'pest', to: 'frog', cxOff: 14, cyOff: -12, col: '#d97706', lbl: { vi: 'bắt chấu', en: 'eaten' } },
                { from: 'pest', to: 'snake', cxOff: 0, cyOff: -14, col: '#ea580c', lbl: { vi: 'bắt chuột', en: 'hunted' } },
                { from: 'pest', to: 'eagle', cxOff: -16, cyOff: -18, col: '#db2777', lbl: { vi: 'cú săn chuột', en: 'owl hunts' } },
                { from: 'frog', to: 'snake', cxOff: 10, cyOff: 14, col: '#ea580c', lbl: { vi: 'bắt ếch', en: 'eaten' } },
                { from: 'snake', to: 'eagle', cxOff: 22, cyOff: 0, col: '#dc2626', lbl: { vi: 'săn rắn', en: 'hunted' } },
                { from: 'detritus', to: 'frog', cxOff: 18, cyOff: 16, col: '#7c3aed', lbl: { vi: 'ăn giun', en: 'worm chain' } },
                { from: 'detritus', to: 'rice', cxOff: -26, cyOff: 10, col: '#0284c7', lbl: { vi: 'trả khoáng', en: 'minerals' } },
              ];

        edges.forEach((ed, idx) => {
          const a = actors.find((n) => n.id === ed.from);
          const b = actors.find((n) => n.id === ed.to);
          if (!a || !b) return;
          const broken = (a.dead || b.dead) && subStep === 2;
          const mx = (a.x + b.x) / 2 + ed.cxOff;
          const my = (a.y + b.y) / 2 + ed.cyOff;

          ctx.save();
          ctx.strokeStyle = broken ? '#94a3b8' : ed.col;
          ctx.lineWidth = broken ? 1.4 : 2.3;
          if (broken) ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(mx, my, b.x, b.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Animated directional chevron '>' moving from food -> eater (NO mystery circles!)
          if (subStep === 2 && !broken) {
            const u = 0.18 + ((globalTime * 0.55 + idx * 0.21) % 0.64);
            const pt = quadBezier(a.x, a.y, mx, my, b.x, b.y, u);
            const ptNext = quadBezier(a.x, a.y, mx, my, b.x, b.y, Math.min(1, u + 0.03));
            const ang = Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x);
            ctx.save();
            ctx.translate(pt.x, pt.y);
            ctx.rotate(ang);
            ctx.fillStyle = ed.col;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(6, 0);
            ctx.lineTo(-4, -4.5);
            ctx.lineTo(-1.5, 0);
            ctx.lineTo(-4, 4.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          // Clear short action label on the arrow midpoint
          const midPt = quadBezier(a.x, a.y, mx, my, b.x, b.y, 0.5);
          const lblStr = broken ? '✕' : txt(lang, ed.lbl.vi, ed.lbl.en);
          ctx.font = '800 7.8px Nunito, Inter, sans-serif';
          const tw = ctx.measureText(lblStr).width + 8;
          ctx.fillStyle = broken ? 'rgba(226, 232, 240, 0.85)' : 'rgba(255, 255, 255, 0.92)';
          drawRoundedRect(ctx, midPt.x - tw / 2, midPt.y - 7, tw, 14, 5);
          ctx.fill();
          ctx.fillStyle = broken ? '#64748b' : ed.col;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(lblStr, midPt.x, midPt.y);
          ctx.restore();
        });

        // Draw Habitat Organism Tokens (living circular sprite + compact dual badge)
        actors.forEach((ac, aIdx) => {
          const bob = subStep === 2 && !ac.dead ? Math.sin(animT * 3.2 + aIdx * 1.1) * 2.5 : 0;
          const ax = ac.x;
          const ay = ac.y + bob;
          ctx.save();
          if (ac.dead && subStep === 2) ctx.globalAlpha = 0.45;

          // Sprite circle
          ctx.fillStyle = ac.outbreak && subStep === 2 ? '#fee2e2' : '#ffffff';
          ctx.strokeStyle = ac.ringCol;
          ctx.lineWidth = ac.outbreak && subStep === 2 ? 3 : 2.2;
          ctx.beginPath();
          ctx.arc(ax, ay, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = '18px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ac.icon, ax, ay + 1);

          // Red X if wiped out
          if (ac.dead && subStep === 2) {
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(ax - 11, ay - 11);
            ctx.lineTo(ax + 11, ay + 11);
            ctx.moveTo(ax + 11, ay - 11);
            ctx.lineTo(ax - 11, ay + 11);
            ctx.stroke();
          }

          // Compact readable nameplate right below sprite
          ctx.font = '900 8.5px Nunito, Inter, sans-serif';
          const line1 = txt(lang, ac.title.vi, ac.title.en);
          const line2 =
            ac.outbreak && subStep === 2
              ? txt(lang, '⚠️ Bùng phát!', '⚠️ Outbreak!')
              : ac.dead && subStep === 2
              ? txt(lang, '✕ Mất loài này', '✕ Removed')
              : txt(lang, ac.badge.vi, ac.badge.en);
          const bw = Math.max(ctx.measureText(line1).width, ctx.measureText(line2).width) + 12;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.strokeStyle = ac.ringCol;
          ctx.lineWidth = 1.2;
          drawRoundedRect(ctx, ax - bw / 2, ay + 16, bw, 25, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#f8fafc';
          ctx.fillText(line1, ax, ay + 24);
          ctx.fillStyle = ac.outbreak && subStep === 2 ? '#fca5a5' : '#fde047';
          ctx.font = '800 7.6px Nunito, Inter, sans-serif';
          ctx.fillText(line2, ax, ay + 35);
          ctx.restore();

          if (subStep === 2) {
            rt.registerHitbox({
              id: `l13_s2_${ac.id}`,
              infoKey: ac.infoKey,
              name: ac.title,
              category: ac.badge,
              role: ac.role,
              x: ax - 42,
              y: ay - 20,
              w: 84,
              h: 64,
              r: 34,
              shape: 'rect',
            });
          }
        });
      }

      // Right Panel: Concrete Live Headcount Ledger + Cause-Effect Bridge to Stage 3
      if (hasBoard) {
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 494, 44, 242, 288, 15);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.font = '900 10.3px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          sc === 'inverted_ecosystems'
            ? txt(lang, '📊 SINH KHỐI HỒ (ĐƠN VỊ: g/m²)', '📊 LAKE BIOMASS LEDGER (g/m²)')
            : txt(lang, '📊 SỐ LƯỢNG THỰC TẾ TRÊN ĐỒNG', '📊 LIVE FIELD HEADCOUNT'),
          615,
          62
        );

        const rows =
          sc === 'inverted_ecosystems'
            ? [
                { lbl: txt(lang, 'B1: TV Phù du', 'L1: Phyto'), valStr: '4 g/m²', pct: 0.22, col: '#22c55e', tag: txt(lang, 'Sinh sản siêu nhanh', 'Rapid turnover') },
                { lbl: txt(lang, 'B2: ĐV Phù du', 'L2: Zoo'), valStr: '21 g/m²', pct: 0.88, col: '#eab308', tag: txt(lang, '▲ Nặng hơn tảo!', '▲ Exceeds algae!') },
                { lbl: txt(lang, 'B3: Cá nhỏ', 'L3: Small fish'), valStr: '8 g/m²', pct: 0.42, col: '#f97316', tag: txt(lang, 'SVTT bậc 2', '2° Consumer') },
                { lbl: txt(lang, 'B4: Cá lớn', 'L4: Large fish'), valStr: '2 g/m²', pct: 0.16, col: '#ef4444', tag: txt(lang, 'SVTT bậc 3', '3° Consumer') },
              ]
            : [
                {
                  lbl: txt(lang, 'B1: Lúa / Cỏ', 'L1: Crops'),
                  valStr: cropCount.toLocaleString('vi-VN'),
                  pct: cropCount / 100000,
                  col: plantHealth < 0.6 ? '#ca8a04' : '#22c55e',
                  tag:
                    sc === 'no_predator'
                      ? txt(lang, '▼ Cạn -82%!', '▼ -82%!')
                      : sc === 'no_decomposer'
                      ? txt(lang, '▼ Héo -70%!', '▼ -70%!')
                      : txt(lang, '✓ Tươi tốt', '✓ Healthy'),
                },
                {
                  lbl: txt(lang, 'B2: Chuột/Chấu', 'L2: Pests'),
                  valStr: pestCount.toLocaleString('vi-VN'),
                  pct: Math.min(1, pestCount / 25000),
                  col: sc === 'no_predator' ? '#ef4444' : '#eab308',
                  tag:
                    sc === 'no_predator'
                      ? txt(lang, '▲ Bùng ×4,8!', '▲ ×4.8 Spike!')
                      : sc === 'no_decomposer'
                      ? txt(lang, '▼ Thiếu ăn', '▼ Starving')
                      : txt(lang, '✓ Ổn định', '✓ Controlled'),
                },
                {
                  lbl: txt(lang, 'B3: Ếch đồng', 'L3: Frogs'),
                  valStr: frogCount.toLocaleString('vi-VN'),
                  pct: frogCount / 240,
                  col: '#f97316',
                  tag: sc === 'grassland' ? txt(lang, '✓ Bình thường', '✓ Normal') : txt(lang, '▼ Giảm mạnh', '▼ Dropping'),
                },
                {
                  lbl: txt(lang, 'B4: Rắn / Cú', 'L4: Predators'),
                  valStr: predCount.toLocaleString('vi-VN'),
                  pct: predCount / 20,
                  col: predCount === 0 ? '#64748b' : '#ef4444',
                  tag: predCount === 0 ? txt(lang, '✕ Hết sạch!', '✕ Wiped out!') : txt(lang, '✓ Khống chế tốt', '✓ Active'),
                },
              ];

        rows.forEach((rw, rIdx) => {
          const ry = 78 + rIdx * 40;
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '900 9px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(rw.lbl, 506, ry + 10);

          ctx.fillStyle = rw.col === '#ef4444' && sc === 'no_predator' ? '#fca5a5' : '#38bdf8';
          ctx.font = '900 9px Nunito, Inter, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(`${rw.valStr}  (${rw.tag})`, 724, ry + 10);

          // Progress meter bar
          ctx.fillStyle = '#1e293b';
          drawRoundedRect(ctx, 506, ry + 17, 218, 12, 5);
          ctx.fill();
          ctx.fillStyle = rw.col;
          drawRoundedRect(ctx, 506, ry + 17, Math.max(4, 218 * Math.min(1, rw.pct)), 12, 5);
          ctx.fill();
        });

        // Clear Cause-and-Effect & Bridge to Stage 3 Box (y: 244..322)
        ctx.fillStyle = 'rgba(30, 41, 59, 0.96)';
        ctx.strokeStyle = sc === 'no_predator' || sc === 'no_decomposer' ? '#ef4444' : '#22c55e';
        ctx.lineWidth = 1.4;
        drawRoundedRect(ctx, 504, 242, 222, 80, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.font = '900 9px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          txt(lang, '🔍 GIẢI THÍCH & LIÊN KẾT SANG GĐ 3', '🔍 WHY & LINK TO STAGE 3'),
          615,
          257
        );
        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 8.5px Nunito, Inter, sans-serif';
        const lineA =
          sc === 'no_predator'
            ? txt(lang, 'Mất Rắn/Cú → Chuột tăng 24.000 con', 'No Snakes/Owls → Rats spike to 24,000')
            : sc === 'no_decomposer'
            ? txt(lang, 'Thiếu PG → Cạn khoáng → Lúa giảm 70%', 'No Decomposers → Minerals drop → Crops fail')
            : sc === 'inverted_ecosystems'
            ? txt(lang, 'Tảo nhỏ (4g) nuôi nổi ĐV (21g) vì đẻ nhanh', 'Fast-dividing 4g algae sustains 21g zoo')
            : txt(lang, 'Rắn/Cú giữ Chuột ở 5.000 → Lúa đạt 100k', 'Predators hold Rats at 5k → Rice thrives');
        const lineB = txt(
          lang,
          '→ Đem số liệu này xếp thành Tháp ở GĐ 3!',
          '→ Next: Stack these exact counts into Pyramids!'
        );
        ctx.fillText(lineA, 615, 276, 210);
        ctx.fillStyle = '#86efac';
        ctx.font = '900 8.6px Nunito, Inter, sans-serif';
        ctx.fillText(lineB, 615, 295, 210);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(
          txt(lang, 'Quy tắc: Bậc DD = Cấp SV tiêu thụ + 1', 'Rule: Trophic Level = Consumer Order + 1'),
          615,
          312,
          210
        );
        ctx.restore();

        if (subStep === 2) {
          rt.registerHitbox({
            id: 'l13_s2_board',
            infoKey: sc === 'no_decomposer' ? 'decomposer' : 'consumer',
            name: { vi: 'Bảng Đếm Số lượng & Khống chế sinh học', en: 'Live Headcount & Cause Board' },
            category: { vi: 'Cân bằng hệ sinh thái', en: 'Trophic Regulation' },
            role: {
              vi: 'Cho thấy mối liên kết trực tiếp: số lượng từng loài trên đồng ruộng/hồ nước ở Giai đoạn 2 chính là cơ sở dựng Tháp Số lượng và Tháp Sinh khối ở Giai đoạn 3.',
              en: 'Shows exact field counts linking Stage 2 trophic interactions directly to Stage 3 ecological pyramids.',
            },
            x: 494,
            y: 44,
            w: 242,
            h: 288,
            r: 55,
            shape: 'rect',
          });
        }
      }
    }

    // =========================================================================
    // STAGE 3: CRYSTAL-CLEAR PYRAMIDS + SHAPE BADGE + EXPLICIT CONCLUSION BOX
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const animT = subStep === 2 ? globalTime : 0;

      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l13_s3_pyr_${sc}`, () => {
          rt.sfx.complete();
          rt.spawnParticles(624, 175, '#22c55e', 18, 130);
        });
      }

      const showNum = subStep === 2 || droppedItemIds.includes('pyr_number');
      const showBio = subStep === 2 || droppedItemIds.includes('pyr_biomass');
      const showEne = subStep === 2 || droppedItemIds.includes('pyr_energy');

      const drawShapeBadge = (
        bx: number,
        by: number,
        label: string,
        bg: string,
        fg: string,
        bd: string
      ) => {
        ctx.save();
        ctx.fillStyle = bg;
        ctx.strokeStyle = bd;
        ctx.lineWidth = 1.2;
        drawRoundedRect(ctx, bx, by, 68, 17, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.font = '900 7.6px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + 34, by + 8.8, 64);
        ctx.restore();
      };

      const drawConclusionBox = (
        px: number,
        pw: number,
        accent: string,
        bg: string,
        verdict: string,
        lines: string[]
      ) => {
        const boxX = px + 8;
        const boxY = 240;
        const boxW = pw - 16;
        const boxH = 84;
        ctx.save();
        ctx.fillStyle = bg;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 9);
        ctx.fill();
        ctx.stroke();

        // Verdict header strip inside conclusion box
        ctx.fillStyle = accent;
        drawRoundedRect(ctx, boxX, boxY, boxW, 20, 8);
        ctx.fill();
        ctx.fillRect(boxX, boxY + 12, boxW, 8);

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 8.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(verdict, boxX + boxW / 2, boxY + 10.5, boxW - 10);

        ctx.fillStyle = '#0f172a';
        ctx.font = '800 8.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        lines.forEach((ln, i) => {
          ctx.fillText(ln, boxX + boxW / 2, boxY + 34 + i * 16, boxW - 12);
        });
        ctx.restore();
      };

      // -----------------------------------------------------------------------
      // PANEL 1 (x: 20..252): THÁP SỐ LƯỢNG (ĐẾM SỐ CÁ THỂ)
      // -----------------------------------------------------------------------
      if (showNum) {
        const px = 20;
        const pw = 232;
        const cx = px + pw / 2;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, px, 44, pw, 286, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#b45309';
        ctx.font = '900 9.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, '1. THÁP SỐ LƯỢNG', '1. NUMBERS PYRAMID'), px + 10, 58);
        ctx.fillStyle = '#64748b';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'inverted_ecosystems'
            ? txt(lang, 'Đếm con/cây (Hệ Cây cổ thụ)', 'Count (Oak Tree system)')
            : txt(lang, 'Đếm từng con / bụi cây', 'Count individual organisms'),
          px + 10,
          70
        );

        drawShapeBadge(
          px + pw - 76,
          49,
          sc === 'inverted_ecosystems'
            ? txt(lang, '▽ ĐẢO NGƯỢC', '▽ INVERTED')
            : sc === 'no_predator'
            ? txt(lang, '◆ PHÌNH GIỮA', '◆ BULGING')
            : sc === 'no_decomposer'
            ? txt(lang, '▼ TEO ĐÁY', '▼ SHRUNK')
            : txt(lang, '▲ THÁP XUÔI', '▲ UPRIGHT'),
          sc === 'grassland' ? '#dcfce7' : '#fee2e2',
          sc === 'grassland' ? '#15803d' : '#b91c1c',
          sc === 'grassland' ? '#16a34a' : '#ef4444'
        );

        type NumTier = {
          y: number;
          h: number;
          plateW: number;
          bg: string;
          bd: string;
          icon: string;
          count: number;
          isTree?: boolean;
          isGrass?: boolean;
          isDead?: boolean;
          caption: string;
        };

        const tiers: NumTier[] =
          sc === 'inverted_ecosystems'
            ? [
                { y: 198, h: 37, plateW: 66, bg: '#dcfce7', bd: '#16a34a', icon: '🌳', count: 1, isTree: true, caption: txt(lang, '1 Cây cổ thụ', '1 Oak Tree') },
                { y: 159, h: 36, plateW: 204, bg: '#fef3c7', bd: '#eab308', icon: '🐛', count: 8, caption: txt(lang, '5.000 Sâu ăn lá', '5,000 Bugs') },
                { y: 120, h: 36, plateW: 126, bg: '#ffedd5', bd: '#f97316', icon: '🐦', count: 3, caption: txt(lang, '100 Chim sâu', '100 Birds') },
                { y: 81, h: 36, plateW: 78, bg: '#fee2e2', bd: '#ef4444', icon: '🦅', count: 1, caption: txt(lang, '3 Diều hâu', '3 Hawks') },
              ]
            : sc === 'no_predator'
            ? [
                { y: 198, h: 37, plateW: 86, bg: '#fef3c7', bd: '#ca8a04', icon: '🌾', count: 2, isGrass: true, caption: txt(lang, '18k Lúa (còn)', '18k Crops') },
                { y: 159, h: 36, plateW: 206, bg: '#fee2e2', bd: '#ef4444', icon: '🐭', count: 8, caption: txt(lang, '24.000 Chuột!', '24,000 Pests!') },
                { y: 120, h: 36, plateW: 90, bg: '#ffedd5', bd: '#f97316', icon: '🐸', count: 1, caption: txt(lang, '80 Ếch', '80 Frogs') },
                { y: 81, h: 36, plateW: 78, bg: '#f1f5f9', bd: '#94a3b8', icon: '✕', count: 0, isDead: true, caption: txt(lang, '0 Rắn/Cú!', '0 Snakes!') },
              ]
            : sc === 'no_decomposer'
            ? [
                { y: 198, h: 37, plateW: 112, bg: '#fef3c7', bd: '#ca8a04', icon: '🥀', count: 3, caption: txt(lang, '30k Lúa héo', '30k Wilting') },
                { y: 159, h: 36, plateW: 94, bg: '#fef9c3', bd: '#eab308', icon: '🦗', count: 2, caption: txt(lang, '1.800 Chấu', '1,800 Pests') },
                { y: 120, h: 36, plateW: 78, bg: '#ffedd5', bd: '#f97316', icon: '🐸', count: 1, caption: txt(lang, '60 Ếch', '60 Frogs') },
                { y: 81, h: 36, plateW: 66, bg: '#f1f5f9', bd: '#64748b', icon: '🐍', count: 1, caption: txt(lang, '5 Rắn/Cú', '5 Snakes') },
              ]
            : [
                { y: 198, h: 37, plateW: 204, bg: '#dcfce7', bd: '#16a34a', icon: '🌾', count: 7, isGrass: true, caption: txt(lang, '100.000 Bụi lúa', '100k Plants') },
                { y: 159, h: 36, plateW: 154, bg: '#fef3c7', bd: '#eab308', icon: '🦗', count: 5, caption: txt(lang, '5.000 Chuột/Chấu', '5k Pests') },
                { y: 120, h: 36, plateW: 110, bg: '#ffedd5', bd: '#f97316', icon: '🐸', count: 3, caption: txt(lang, '200 Ếch', '200 Frogs') },
                { y: 81, h: 36, plateW: 76, bg: '#fee2e2', bd: '#ef4444', icon: '🐍', count: 1, caption: txt(lang, '15 Rắn/Cú', '15 Snakes') },
              ];

        tiers.forEach((sh, idx) => {
          const pop = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p3 - idx * 0.1) / 0.3))) : 1;
          if (pop <= 0.02) return;
          const w = sh.plateW * Math.min(1, pop);
          ctx.save();
          ctx.fillStyle = sh.bg;
          ctx.strokeStyle = sh.bd;
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, cx - w / 2, sh.y, w, sh.h, 8);
          ctx.fill();
          ctx.stroke();

          if (sh.isTree) {
            drawOakTree(ctx, cx, sh.y + 30, animT, 0.3);
          } else if (sh.isGrass) {
            for (let i = 0; i < sh.count; i++) {
              const gx = cx - ((sh.count - 1) * 19) / 2 + i * 19;
              drawGrassClump(ctx, gx, sh.y + 26, sc === 'no_predator' ? 0.52 : 1, animT, 0.45);
            }
          } else if (sh.isDead) {
            ctx.fillStyle = '#ef4444';
            ctx.font = '900 13px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('✕', cx, sh.y + 16);
          } else {
            const stepX = Math.min(19, (w - 16) / Math.max(1, sh.count));
            ctx.font = '12.5px sans-serif';
            ctx.textAlign = 'center';
            for (let i = 0; i < sh.count; i++) {
              const ix = cx - ((sh.count - 1) * stepX) / 2 + i * stepX;
              const jiggle = subStep === 2 ? Math.sin(animT * 5 + i + idx) * 1.1 : 0;
              ctx.fillText(sh.icon, ix, sh.y + 15 + jiggle);
            }
          }

          ctx.font = '900 8.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          drawOutlinedLabel(ctx, sh.caption, cx, sh.y + sh.h - 5.5, '#ffffff', 'rgba(15, 23, 42, 0.92)', 206);
          ctx.restore();
        });

        if (sc === 'inverted_ecosystems') {
          drawConclusionBox(
            px,
            pw,
            '#dc2626',
            '#fef2f2',
            txt(lang, '📌 KẾT LUẬN: THÁP CÓ THỂ ĐẢO!', '📌 CONCLUSION: CAN INVERT!'),
            [
              txt(lang, '1 cây cổ thụ to nuôi được 5.000 con sâu', '1 giant oak supports 5,000 tiny bugs'),
              txt(lang, '→ Đáy nhỏ hơn tầng trên (đáy hẹp, giữa phình).', '→ Base is narrower than Tier 2.'),
              txt(lang, 'Nhược điểm: Không tính kích thước sinh vật.', 'Flaw: Ignores organism body size.'),
            ]
          );
        } else if (sc === 'no_predator') {
          drawConclusionBox(
            px,
            pw,
            '#dc2626',
            '#fef2f2',
            txt(lang, '📌 KẾT LUẬN: BÙNG DỊCH SÂU HẠI!', '📌 CONCLUSION: PEST OUTBREAK!'),
            [
              txt(lang, 'Mất Rắn/Cú → Chuột/Chấu tăng vọt 24.000 con', 'No Snakes → Pests explode to 24,000'),
              txt(lang, 'vượt cả số lúa (18k), làm tầng giữa phình to.', 'exceeding rice plants & bulging Tier 2.'),
              txt(lang, 'Đỉnh tháp mất hẳn bậc 4 → Hệ rối loạn.', 'Top predator tier wiped out completely.'),
            ]
          );
        } else if (sc === 'no_decomposer') {
          drawConclusionBox(
            px,
            pw,
            '#7c3aed',
            '#f5f3ff',
            txt(lang, '📌 KẾT LUẬN: SUY THOÁI TỪ ĐÁY!', '📌 CONCLUSION: BASE COLLAPSE!'),
            [
              txt(lang, 'Thiếu phân giải → Đất hết khoáng, lúa héo dần', 'No recyclers → Soil starves, rice wilts'),
              txt(lang, '(100k → 30k), kéo số lượng cả 3 tầng trên', '(100k → 30k), starving all higher tiers'),
              txt(lang, 'giảm mạnh theo (chỉ còn 5 Rắn/Cú).', 'until top predators drop to only 5.'),
            ]
          );
        } else {
          drawConclusionBox(
            px,
            pw,
            '#d97706',
            '#fffbeb',
            txt(lang, '📌 KẾT LUẬN: THÁP XUÔI CHUẨN', '📌 CONCLUSION: UPRIGHT PYRAMID'),
            [
              txt(lang, 'Đáy lúa đông nhất (100k), càng lên bậc trên', 'Plants are most numerous (100k) and counts'),
              txt(lang, 'số cá thể càng giảm mạnh (chỉ còn 15 Rắn).', 'drop sharply upward (down to 15 Snakes).'),
              txt(lang, 'Lưu ý: Đảo ngược nếu 1 cây rất to nuôi nhiều sâu.', 'Note: Can invert if 1 huge tree feeds pests.'),
            ]
          );
        }
        ctx.restore();

        if (subStep === 2) {
          rt.registerHitbox({
            id: 'l13_s3_pyr_num',
            infoKey: 'consumer',
            name: { vi: '1. Tháp Số lượng (Đếm số cá thể)', en: '1. Pyramid of Numbers' },
            category: { vi: 'Tháp sinh thái', en: 'Ecological Pyramid' },
            role: {
              vi: 'Dựng bằng cách đếm số cá thể ở mỗi bậc dinh dưỡng. Dễ đếm nhưng có thể bị đảo ngược khi 1 cây cổ thụ to nuôi hàng nghìn sâu nhỏ.',
              en: 'Built by counting individuals per trophic level; easy to measure, yet inverts when 1 giant tree feeds thousands of insects.',
            },
            x: px,
            y: 44,
            w: pw,
            h: 286,
            r: 50,
            shape: 'rect',
          });
        }
      }

      // -----------------------------------------------------------------------
      // PANEL 2 (x: 264..496): THÁP SINH KHỐI (CÂN KHỐI LƯỢNG)
      // -----------------------------------------------------------------------
      if (showBio) {
        const px = 264;
        const pw = 232;
        const cx = px + pw / 2;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, px, 44, pw, 286, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0369a1';
        ctx.font = '900 9.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, '2. THÁP SINH KHỐI', '2. BIOMASS PYRAMID'), px + 10, 58);
        ctx.fillStyle = '#64748b';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'inverted_ecosystems'
            ? txt(lang, 'Cân g/m² tại 1 lúc (Hồ nước)', 'Weigh g/m² snapshot (Lake)')
            : txt(lang, 'Cân tổng chất sống (g/m²)', 'Total living weight (g/m²)'),
          px + 10,
          70
        );

        drawShapeBadge(
          px + pw - 76,
          49,
          sc === 'inverted_ecosystems'
            ? txt(lang, '▽ ĐẢO NGƯỢC', '▽ INVERTED')
            : sc === 'no_predator'
            ? txt(lang, '◆ LỆCH NẶNG', '◆ SKEWED')
            : sc === 'no_decomposer'
            ? txt(lang, '▼ GIẢM SÚT', '▼ DEPLETED')
            : txt(lang, '▲ THÁP XUÔI', '▲ UPRIGHT'),
          sc === 'grassland' ? '#dcfce7' : '#fee2e2',
          sc === 'grassland' ? '#15803d' : '#b91c1c',
          sc === 'grassland' ? '#16a34a' : '#ef4444'
        );

        type BioCrate = {
          y: number;
          h: number;
          crateW: number;
          col: string;
          icon: string;
          weight: string;
          rapidSpin?: boolean;
        };

        const crates: BioCrate[] =
          sc === 'inverted_ecosystems'
            ? [
                { y: 198, h: 37, crateW: 66, col: '#16a34a', icon: '🦠', weight: '4g Tảo', rapidSpin: true },
                { y: 159, h: 36, crateW: 194, col: '#eab308', icon: '🦐', weight: txt(lang, '21g Tép (Gấp 5×!)', '21g Zoo (5×!)') },
                { y: 120, h: 36, crateW: 112, col: '#f97316', icon: '🐟', weight: '8g Cá nhỏ' },
                { y: 81, h: 36, crateW: 70, col: '#ef4444', icon: '🦈', weight: '2g Cá lớn' },
              ]
            : sc === 'no_predator'
            ? [
                { y: 198, h: 37, crateW: 100, col: '#ca8a04', icon: '🌾', weight: '220g Lúa/Cỏ' },
                { y: 159, h: 36, crateW: 186, col: '#ef4444', icon: '🐭', weight: '310g Chuột!' },
                { y: 120, h: 36, crateW: 80, col: '#f97316', icon: '🐸', weight: '18g Ếch' },
                { y: 81, h: 36, crateW: 62, col: '#64748b', icon: '✕', weight: '0g Rắn' },
              ]
            : sc === 'no_decomposer'
            ? [
                { y: 198, h: 37, crateW: 112, col: '#ca8a04', icon: '🥀', weight: '260g Lúa héo' },
                { y: 159, h: 36, crateW: 84, col: '#eab308', icon: '🦗', weight: '35g Chấu' },
                { y: 120, h: 36, crateW: 68, col: '#f97316', icon: '🐸', weight: '5g Ếch' },
                { y: 81, h: 36, crateW: 54, col: '#64748b', icon: '🐍', weight: '0,5g Rắn' },
              ]
            : [
                { y: 198, h: 37, crateW: 198, col: '#16a34a', icon: '🌾', weight: '800g Lúa/Cỏ' },
                { y: 159, h: 36, crateW: 132, col: '#eab308', icon: '🐭', weight: '95g Chuột/Chấu' },
                { y: 120, h: 36, crateW: 86, col: '#f97316', icon: '🐸', weight: '12g Ếch' },
                { y: 81, h: 36, crateW: 62, col: '#ef4444', icon: '🐍', weight: '1,5g Rắn' },
              ];

        crates.forEach((cr, idx) => {
          const pop = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p3 - 0.12 - idx * 0.1) / 0.3))) : 1;
          if (pop <= 0.02) return;
          const w = cr.crateW * Math.min(1, pop);

          ctx.save();
          // Weight crate block with crisp metallic top rim
          ctx.fillStyle = cr.col;
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.5;
          drawRoundedRect(ctx, cx - w / 2, cr.y + 4, w, cr.h - 6, 7);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.fillRect(cx - w / 2 + 4, cr.y + 6, Math.max(0, w - 8), 4);

          ctx.font = '12.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`⚖️ ${cr.icon}`, cx, cr.y + 17);

          ctx.font = '900 8.3px Nunito, Inter, sans-serif';
          drawOutlinedLabel(ctx, cr.weight, cx, cr.y + 30, '#ffffff', 'rgba(15, 23, 42, 0.94)', 206);

          if (cr.rapidSpin) {
            const ang = animT * 3.8;
            const sx = cx + w / 2 + 16;
            const sy = cr.y + 18;
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(sx, sy, 8.5, ang, ang + Math.PI * 1.45);
            ctx.stroke();
            ctx.fillStyle = '#15803d';
            ctx.font = '900 7.4px Nunito, Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(txt(lang, 'Đẻ ×3/ngày!', '×3/day!'), sx + 11, sy + 3);
            ctx.textAlign = 'right';
            ctx.fillText(txt(lang, 'Bị ăn ngay', 'Eaten fast'), cx - w / 2 - 6, sy + 3);
          }
          ctx.restore();
        });

        if (sc === 'inverted_ecosystems') {
          drawConclusionBox(
            px,
            pw,
            '#0284c7',
            '#f0f9ff',
            txt(lang, '📌 KẾT LUẬN: SINH KHỐI VẪN ĐẢO!', '📌 CONCLUSION: BIOMASS CAN INVERT!'),
            [
              txt(lang, 'Tại 1 lúc, 4g Tảo nhẹ hơn 21g Tép gấp 5 lần', 'Snapshot: 4g Algae is 5× lighter than 21g Zoo'),
              txt(lang, 'nhưng Tảo đẻ cực nhanh & bị Tép ăn liên tục.', 'yet Algae divides rapidly and feeds Zoo nonstop.'),
              txt(lang, '→ Cân 1 thời điểm ở hồ dễ tạo tháp ngược.', '→ Lake snapshots often invert biomass.'),
            ]
          );
        } else if (sc === 'no_predator') {
          drawConclusionBox(
            px,
            pw,
            '#dc2626',
            '#fef2f2',
            txt(lang, '📌 KẾT LUẬN: ĐỘNG VẬT NẶNG HƠN CÂY!', '📌 CONCLUSION: PEST MASS > CROPS!'),
            [
              txt(lang, 'Sinh khối Chuột/Chấu (310g) vượt hẳn Lúa', 'Pest biomass (310g) outweighs crops (220g)'),
              txt(lang, '(220g) vì không còn Rắn/Cú ăn bớt ở đỉnh.', 'because 0 snakes remain to control them.'),
              txt(lang, '→ Ruộng bị cắn trụi nếu không cứu kịp.', '→ Rice field risks total collapse.'),
            ]
          );
        } else if (sc === 'no_decomposer') {
          drawConclusionBox(
            px,
            pw,
            '#7c3aed',
            '#f5f3ff',
            txt(lang, '📌 KẾT LUẬN: TỔNG CHẤT SỐNG CẠN KIỆT', '📌 CONCLUSION: BIOMASS SHRINKS'),
            [
              txt(lang, 'Không tái tạo muối khoáng → Lúa chỉ tạo nổi', 'No mineral recycling → Plants drop from'),
              txt(lang, '260g thay vì 800g, kéo khối lượng thú giảm theo.', '800g to 260g, starving consumers above.'),
              txt(lang, '→ Chứng minh SV phân giải quyết định nguồn sống.', '→ Proves decomposers sustain food chains.'),
            ]
          );
        } else {
          drawConclusionBox(
            px,
            pw,
            '#0284c7',
            '#f0f9ff',
            txt(lang, '📌 KẾT LUẬN: THÁP XUÔI CHÍNH XÁC HƠN', '📌 CONCLUSION: MORE ACCURATE UPRIGHT'),
            [
              txt(lang, 'Tổng khối lượng chất sống giảm đều từ Cỏ/Lúa', 'Living weight drops cleanly from Plants'),
              txt(lang, '(800g) → Chuột (95g) → Ếch (12g) → Rắn (1,5g).', '(800g) → Pests (95g) → Frogs (12g) → Snakes.'),
              txt(lang, 'Lưu ý: Vẫn đảo ở hệ thủy sinh (Tảo đẻ nhanh).', 'Note: Still inverts in fast-turnover lakes.'),
            ]
          );
        }
        ctx.restore();

        if (subStep === 2) {
          rt.registerHitbox({
            id: 'l13_s3_pyr_bio',
            infoKey: 'producer',
            name: { vi: '2. Tháp Sinh khối (Cân tổng khối lượng)', en: '2. Pyramid of Biomass' },
            category: { vi: 'Tháp sinh thái', en: 'Ecological Pyramid' },
            role: {
              vi: 'Cân tổng khối lượng sinh vật tại 1 thời điểm. Chính xác hơn Tháp Số lượng nhưng vẫn đảo ngược ở hồ nước do tảo đẻ nhanh và bị ăn liên tục.',
              en: 'Measures living biomass at one moment; better than headcounts, but still inverts in lakes where tiny algae reproduce rapidly.',
            },
            x: px,
            y: 44,
            w: pw,
            h: 286,
            r: 50,
            shape: 'rect',
          });
        }
      }

      // -----------------------------------------------------------------------
      // PANEL 3 (x: 508..740): THÁP NĂNG LƯỢNG (HOÀN THIỆN NHẤT — LUÔN XUÔI!)
      // -----------------------------------------------------------------------
      if (showEne) {
        const px = 508;
        const pw = 232;
        const cx = px + pw / 2;
        const barCx = cx - 10; // Center bars slightly left so ↑10% (left) & 🔥-90% (right) both fit cleanly inside Panel 3
        ctx.save();
        ctx.fillStyle = '#f0fdf4';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2.4;
        drawRoundedRect(ctx, px, 44, pw, 286, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#15803d';
        ctx.font = '900 9.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, '3. THÁP NĂNG LƯỢNG', '3. ENERGY PYRAMID'), px + 10, 58);
        ctx.fillStyle = '#475569';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(txt(lang, 'Đo kcal/m²/năm (Chuẩn nhất)', 'kcal/m²/year (Gold Standard)'), px + 10, 70);

        drawShapeBadge(
          px + pw - 78,
          49,
          sc === 'no_predator'
            ? txt(lang, '▲ XUÔI (ĐỨT ĐỈNH)', '▲ NO TOP')
            : txt(lang, '▲ LUÔN XUÔI!', '▲ ALWAYS ▲'),
          '#dcfce7',
          '#15803d',
          '#16a34a'
        );

        const energyTiers =
          sc === 'no_predator'
            ? [
                { y: 198, h: 37, w: 136, col: '#facc15', kcal: '20.000 kcal (100%)', heat: true },
                { y: 159, h: 36, w: 92, col: '#fbbf24', kcal: '2.000 kcal (10%)', heat: true },
                { y: 120, h: 36, w: 58, col: '#f97316', kcal: '200 kcal (1%)', heat: true },
                { y: 81, h: 36, w: 52, col: '#e2e8f0', kcal: txt(lang, '0 kcal (Mất đỉnh!)', '0 kcal (Lost!)'), heat: false, empty: true },
              ]
            : sc === 'no_decomposer'
            ? [
                { y: 198, h: 37, w: 112, col: '#eab308', kcal: '7.000 kcal (Giảm)', heat: true },
                { y: 159, h: 36, w: 76, col: '#f59e0b', kcal: '700 kcal (10%)', heat: true },
                { y: 120, h: 36, w: 48, col: '#f97316', kcal: '70 kcal (1%)', heat: true },
                { y: 81, h: 36, w: 32, col: '#ef4444', kcal: '7 kcal (0,1%)', heat: false },
              ]
            : [
                { y: 198, h: 37, w: 136, col: '#facc15', kcal: '20.000 kcal (100%)', heat: true },
                { y: 159, h: 36, w: 92, col: '#fbbf24', kcal: '2.000 kcal (10%)', heat: true },
                { y: 120, h: 36, w: 58, col: '#f97316', kcal: '200 kcal (1%)', heat: true },
                { y: 81, h: 36, w: 34, col: '#ef4444', kcal: '20 kcal (0,1%)', heat: false },
              ];

        energyTiers.forEach((et, idx) => {
          const pop = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p3 - 0.22 - idx * 0.12) / 0.32))) : 1;
          if (pop <= 0.02) return;
          const bw = Math.max(26, et.w * Math.min(1, pop));

          ctx.save();
          if (et.empty) {
            ctx.fillStyle = '#f1f5f9';
            ctx.strokeStyle = '#94a3b8';
            ctx.setLineDash([4, 3]);
            drawRoundedRect(ctx, barCx - bw / 2, et.y + 3, bw, 22, 6);
            ctx.fill();
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            // Glowing stepped golden energy bar
            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = '#15803d';
            ctx.lineWidth = 1.4;
            drawRoundedRect(ctx, barCx - bw / 2 - 2, et.y + 3, bw + 4, 22, 6);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = et.col;
            drawRoundedRect(ctx, barCx - bw / 2, et.y + 5, bw, 18, 4.5);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.font = '900 8.5px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('⚡', barCx, et.y + 17);
          }

          ctx.font = '900 8px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          drawOutlinedLabel(ctx, et.kcal, barCx, et.y + 33, '#ffffff', 'rgba(15, 23, 42, 0.94)', 170);

          // Dedicated right-hand Heat Loss Gutter & clean upward 10% indicator
          if (et.heat && subStep === 2) {
            const heatPhase = (animT * 1.45 + idx * 0.3) % 1;
            const xEdge = barCx + bw / 2 + 4;
            const hx = xEdge + 12 + heatPhase * 16;
            const hy = et.y + 12 - heatPhase * 12;

            ctx.globalAlpha = 1 - heatPhase * 0.5;
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(xEdge, et.y + 14);
            ctx.quadraticCurveTo(xEdge + 10, et.y + 8, hx, hy);
            ctx.stroke();

            ctx.globalAlpha = 1;
            ctx.fillStyle = '#dc2626';
            ctx.font = '900 7.6px Nunito, Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('🔥-90%', Math.min(px + pw - 42, xEdge + 4), et.y + 16);

            // Clean upward 10% arrow on left side of next tier
            ctx.fillStyle = '#15803d';
            ctx.font = '900 7.4px Nunito, Inter, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText('↑10%', barCx - bw / 2 - 4, et.y + 4);
          }
          ctx.restore();
        });

        if (sc === 'no_predator') {
          drawConclusionBox(
            px,
            pw,
            '#15803d',
            '#dcfce7',
            txt(lang, '📌 KẾT LUẬN: VẪN XUÔI NHƯNG ĐỨT ĐỈNH!', '📌 CONCLUSION: UPRIGHT BUT TOP LOST!'),
            [
              txt(lang, 'Năng lượng chỉ giữ ~10% mỗi bậc nên các tầng', 'Only ~10% energy passes upward per step,'),
              txt(lang, 'dưới vẫn nhỏ dần lên trên (không bao giờ đảo).', 'so lower tiers still taper upward cleanly.'),
              txt(lang, 'Do Rắn bị bắt hết → Bậc 4 nhận 0 kcal.', 'Since snakes are gone → Level 4 gets 0 kcal.'),
            ]
          );
        } else {
          drawConclusionBox(
            px,
            pw,
            '#15803d',
            '#dcfce7',
            txt(lang, '📌 KẾT LUẬN: LUÔN XUÔI Ở MỌI HỆ!', '📌 CONCLUSION: ALWAYS UPRIGHT!'),
            [
              txt(lang, 'Mỗi lần lên 1 bậc đều mất ~90% qua hô hấp', 'Every jump loses ~90% energy as heat and'),
              txt(lang, 'tỏa nhiệt, chỉ ~10% truyền tiếp lên bậc trên.', 'passes only ~10% upward to the next tier.'),
              txt(lang, '→ Đáy luôn lớn hơn đỉnh (KHÔNG BAO GIỜ ĐẢO!).', '→ Base is ALWAYS wider (NEVER inverts!).'),
            ]
          );
        }
        ctx.restore();

        if (subStep === 2) {
          rt.registerHitbox({
            id: 'l13_s3_pyr_ene',
            infoKey: 'producer',
            name: { vi: '3. Tháp Năng lượng (Hoàn thiện nhất)', en: '3. Pyramid of Energy' },
            category: { vi: 'Tháp chuẩn nhất', en: 'Gold-Standard Pyramid' },
            role: {
              vi: 'Phản ánh chính xác dòng năng lượng tích lũy qua từng bậc trong 1 năm. Do mỗi bậc mất ~90% nhiệt (chỉ truyền ~10%), tháp Năng lượng LUÔN có đáy rộng – đỉnh nhọn ở mọi hệ sinh thái!',
              en: 'Shows annual energy per trophic level; ~90% heat loss per jump keeps it ALWAYS upright in every ecosystem.',
            },
            x: px,
            y: 44,
            w: pw,
            h: 286,
            r: 50,
            shape: 'rect',
          });
        }
      }
    }

    // Bottom Summary Strip
    ctx.save();
    ctx.fillStyle = stageIndex === 2 ? '#eff6ff' : 'rgba(255, 255, 255, 0.96)';
    ctx.strokeStyle = stageIndex === 2 ? '#2563eb' : '#cbd5e1';
    ctx.lineWidth = stageIndex === 2 ? 1.8 : 1.4;
    drawRoundedRect(ctx, 24, 340, width - 48, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = stageIndex === 2 ? '#1e3a8a' : '#0f172a';
    ctx.font = '900 10.2px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const bottomText =
      stageIndex === 2
        ? sc === 'inverted_ecosystems'
          ? txt(
              lang,
              '🎯 KẾT LUẬN CHUNG: Tháp Số lượng (1 Cây) & Sinh khối (4g Tảo) CÓ THỂ ĐẢO NGƯỢC, nhưng Tháp Năng lượng LUÔN XUÔI vì mất 90% nhiệt!',
              '🎯 TAKEAWAY: Numbers (1 Tree) & Biomass (4g Algae) CAN INVERT, while Energy is ALWAYS UPRIGHT due to 90% heat loss!'
            )
          : sc === 'no_predator'
          ? txt(
              lang,
              '🎯 KẾT LUẬN CHUNG: Mất thiên địch làm tầng giữa phình to biến dạng Tháp Số lượng & Sinh khối, còn đỉnh Tháp Năng lượng bị chặt đứt!',
              '🎯 TAKEAWAY: Removing predators bulges Tier 2 in Numbers & Biomass and cuts off the top of the Energy Pyramid!'
            )
          : sc === 'no_decomposer'
          ? txt(
              lang,
              '🎯 KẾT LUẬN CHUNG: Thiếu SV phân giải làm đáy chuỗi thức ăn thiếu khoáng héo rũ → Cả 3 tháp đều teo nhỏ từ gốc!',
              '🎯 TAKEAWAY: Missing decomposers starves soil minerals so all 3 pyramids shrink sharply from the base!'
            )
          : txt(
              lang,
              '🎯 KẾT LUẬN CHUNG: Khi cân bằng, cả 3 tháp đều XUÔI; nhưng chỉ Tháp Năng lượng luôn đúng ở mọi hệ vì mỗi bậc mất ~90% nhiệt!',
              '🎯 TAKEAWAY: In balance all 3 pyramids stand upright, yet ONLY Energy never inverts because ~90% is lost as heat per step!'
            )
        : txt(
            lang,
            'Hệ sinh thái = Sinh cảnh + Quần xã | Bậc DD = Cấp SVTT + 1 | Tháp Năng lượng luôn đáy rộng – đỉnh hẹp!',
            'Ecosystem = Biotope + Community | Trophic Level = Consumer Order + 1 | Energy Pyramids Always Upright!'
          );
    ctx.fillText(bottomText, width / 2, 354, width - 64);
    ctx.restore();
  },
};

import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLang, SimLessonModule } from './types';

type EnergyVariant = 'e_200k' | 'e_1m' | 'diet_shift';

function txt(lang: SimLang, vi: string, en: string): string {
  return lang === 'en' ? en : vi;
}

function drawBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  bg: string,
  fg: string,
  bd: string
): void {
  ctx.save();
  ctx.fillStyle = bg;
  ctx.strokeStyle = bd;
  ctx.lineWidth = 1.3;
  drawRoundedRect(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = '900 8px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 0.4, w - 8);
  ctx.restore();
}

function drawConclusionCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  accent: string,
  bg: string,
  title: string,
  lines: string[]
): void {
  ctx.save();
  ctx.fillStyle = bg;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, x, y, w, h, 9);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  drawRoundedRect(ctx, x, y, w, 20, 8);
  ctx.fill();
  ctx.fillRect(x, y + 12, w, 8);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 8.6px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + w / 2, y + 10.5, w - 12);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 8.7px Nunito, Inter, sans-serif';
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, x + w / 2, y + 34 + idx * 17, w - 16);
  });
  ctx.restore();
}

export const SIM_LESSON_14: SimLessonModule = {
  namespace: 'SIM_LESSON_14',
  simType: 'energy_flow',
  title: {
    vi: '☀️ Bài 14: Dòng năng lượng & Hiệu suất sinh thái (60fps)',
    en: '☀️ Lesson 14: Energy Flow & Trophic Efficiency (60fps)',
  },
  variantLabel: { vi: 'Chọn kịch bản dữ liệu:', en: 'Energy / Diet Scenario:' },
  variants: [
    {
      id: 'e_200k',
      label: { vi: '☀️ Ví dụ SGK (200.000 kcal, H₁=12%, H₂=10%)', en: '☀️ Textbook (200k kcal, H=12%/10%)' },
      color: '#eab308',
    },
    {
      id: 'e_1m',
      label: { vi: '🔥 Quy luật 10% (1.000.000 → 1.000 kcal)', en: '🔥 10% Rule (10⁶ → 10³ kcal)' },
      color: '#f97316',
    },
    {
      id: 'diet_shift',
      label: { vi: '🌾 Thực tiễn: Chuỗi Cỏ→Bò→Người (100.000 kcal)', en: '🌾 Diet Chain: Grass→Cow→Human (100k kcal)' },
      color: '#16a34a',
    },
  ],
  stages: [
    {
      id: 'l14_s1',
      title: {
        vi: 'Giai đoạn 1: Mặt Trời nạp quang năng vào Sinh vật Sản xuất (Tích lũy E₁)',
        en: 'Stage 1: Solar Energy Enters Producers (Primary Energy E₁)',
      },
      prepPrompt: {
        vi: 'Kéo Quang năng Mặt Trời vào khung để xem thực vật chuyển ánh sáng thành năng lượng tích lũy ban đầu (E₁).',
        en: 'Drag Solar Input into the zone to see plants convert sunlight into stored primary energy (E₁).',
      },
      animPrompt: {
        vi: 'Quang năng Mặt Trời là đầu vào duy nhất: một phần phản xạ & hô hấp mất đi, phần tích lũy thành chất hữu cơ (E₁) sẽ nuôi cả chuỗi thức ăn ở GĐ 2!',
        en: 'Sunlight is the sole ecosystem input: net stored organic energy (E₁) feeds the entire chain in Stage 2!',
      },
      summaryTitle: {
        vi: 'Năng lượng đi vào Hệ sinh thái qua Sinh vật Sản xuất!',
        en: 'Energy Enters the Ecosystem via Producers!',
      },
      summaryDesc: {
        vi: 'Từ nguồn E₁ ban đầu này, ở Giai đoạn 2 năng lượng sẽ truyền dần lên các bậc tiêu thụ và hao hụt qua mỗi bước.',
        en: 'From this initial E₁ pool, Stage 2 traces how energy transfers and dissipates across trophic tiers.',
      },
      durationSec: 4.4,
      trayItems: [
        {
          id: 'sun_input',
          icon: '☀️',
          name: { vi: 'Quang năng Mặt Trời → Bậc 1 (E₁)', en: 'Solar Energy → Level 1 (E₁)' },
          roleBadge: { vi: 'Đầu vào sơ cấp', en: 'Primary Input' },
          desc: {
            vi: 'Thực vật hấp thụ ánh sáng, tổng hợp chất hữu cơ tích lũy E₁ làm nguồn năng lượng cho toàn bộ quần xã.',
            en: 'Plants capture sunlight into organic bonds forming the primary energy pool E₁.',
          },
          color: '#eab308',
        },
      ],
      dropZones: [
        {
          id: 'l14_s1_zone',
          x: 230,
          y: 74,
          w: 492,
          h: 212,
          label: { vi: 'Thả Quang năng Mặt Trời nạp vào Bậc 1 tại đây', en: 'Drop Solar Input into Level 1 here' },
          accentColor: '#eab308',
        },
      ],
    },
    {
      id: 'l14_s2',
      title: {
        vi: 'Giai đoạn 2: Dòng năng lượng MỘT CHIỀU & Tính Hiệu suất sinh thái H (~10%)',
        en: 'Stage 2: One-Way Energy Flow & Trophic Efficiency H (~10%)',
      },
      prepPrompt: {
        vi: 'Kéo công cụ vào khung để theo dõi 100% năng lượng E₁ bị chia đi đâu khi truyền qua từng bậc dinh dưỡng.',
        en: 'Drag the flow tracker in to see where energy goes at every trophic hop from E₁ onward.',
      },
      animPrompt: {
        vi: 'Ở mỗi bước chuyển bậc: ~70% thoát qua hô hấp tỏa nhiệt, ~18–20% mất qua chất thải/rơi rụng → chỉ ~10–12% truyền lên bậc sau!',
        en: 'Every jump loses ~70% as respiratory heat and ~18–20% as waste → only ~10–12% advances!',
      },
      summaryTitle: {
        vi: 'Hiệu suất sinh thái H ≈ 10% — Năng lượng truyền 1 chiều!',
        en: 'Trophic Efficiency H ≈ 10% — Strictly One-Way Flow!',
      },
      summaryDesc: {
        vi: 'Phần nhiệt tỏa ra không quay lại được, làm năng lượng cuối chuỗi giảm hàng trăm đến hàng nghìn lần — dẫn tới 2 hệ quả ở GĐ 3!',
        en: 'Heat cannot be recycled, shrinking top-tier energy dramatically and driving Stage 3’s two consequences!',
      },
      durationSec: 5.2,
      trayItems: [
        {
          id: 'trophic_flow',
          icon: '🔥',
          name: { vi: 'Truyền bậc & Tính Hiệu suất H', en: 'Trophic Flow & Efficiency H' },
          roleBadge: { vi: 'H = E_sau / E_trước', en: 'H = Next / Prev' },
          desc: {
            vi: 'Cho thấy rõ lượng kcal mất qua nhiệt hô hấp (-70%), rơi rụng (-20%) và phần truyền tiếp (10–12%) giữa từng bậc.',
            en: 'Shows exact kcal lost via respiration heat, waste/detritus, and the ~10–12% passed upward.',
          },
          color: '#f97316',
        },
      ],
      dropZones: [
        {
          id: 'l14_s2_zone',
          x: 36,
          y: 52,
          w: 688,
          h: 256,
          label: { vi: 'Thả Dòng năng lượng & Công thức Hiệu suất H tại đây', en: 'Drop One-Way Energy Flow & Efficiency H here' },
          accentColor: '#f97316',
        },
      ],
    },
    {
      id: 'l14_s3',
      title: {
        vi: 'Giai đoạn 3: 2 Hệ quả trực tiếp (Giới hạn 4–5 bậc & Rút ngắn chuỗi ăn Thực vật)',
        en: 'Stage 3: 2 Direct Consequences (4–5 Tier Cap & Short-Chain Diet Savings)',
      },
      prepPrompt: {
        vi: 'Kéo Phân tích Hệ quả vào khung để thấy số liệu ở Giai đoạn 2 giải thích 2 quy luật thực tiễn quan trọng nhất!',
        en: 'Drag the Consequence Analyzer in to connect Stage 2’s drop to 2 real-world ecological rules!',
      },
      animPrompt: {
        vi: 'Từ sự hao hụt ~90%/bậc ở GĐ 2: (1) Chuỗi thức ăn chỉ dài tối đa 4–5 bậc; (2) Ăn trực tiếp thực vật giữ lại gấp 10× năng lượng so với ăn thịt!',
        en: 'From Stage 2’s ~90% loss/step: (1) Chains stop at 4–5 tiers; (2) Eating plants saves 10× more energy than beef!',
      },
      summaryTitle: {
        vi: 'Hoàn tất Bài 14: Hiểu trọn vẹn Dòng năng lượng & Ứng dụng!',
        en: 'Lesson 14 Complete: Full Energy Flow & Practical Insights!',
      },
      summaryDesc: {
        vi: 'Hãy bấm đổi kịch bản ở trên hoặc Tạm dừng để chạm vào từng bậc, xem rõ kết luận của từng biểu đồ.',
        en: 'Switch scenarios above or Pause to click any tier and inspect its direct conclusion.',
      },
      durationSec: 5.0,
      trayItems: [
        {
          id: 'energy_conseq',
          icon: '📊',
          name: { vi: '2 Hệ quả: Giới hạn bậc & Tiết kiệm khẩu phần', en: '2 Consequences: Tier Cap & Diet Efficiency' },
          roleBadge: { vi: 'Kết nối từ GĐ 2', en: 'Follows Stage 2' },
          desc: {
            vi: 'Nối tiếp số liệu GĐ 2 để chứng minh vì sao Bậc 5 cạn kiệt năng lượng và vì sao rút ngắn chuỗi giúp nuôi gấp 10× người.',
            en: 'Extends Stage 2 values to show why Level 5 starves and why shorter chains feed 10× more people.',
          },
          color: '#16a34a',
        },
      ],
      dropZones: [
        {
          id: 'l14_s3_zone',
          x: 28,
          y: 52,
          w: 704,
          h: 274,
          label: { vi: 'Thả Phân tích 2 Hệ quả Sinh thái tại đây', en: 'Drop 2 Ecological Consequences here' },
          accentColor: '#16a34a',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (): BrownianMolecule[] => [],

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, globalTime, lang, mode, params } = rt;
    const sc: EnergyVariant =
      variantId === 'e_1m' ? 'e_1m' : variantId === 'diet_shift' ? 'diet_shift' : 'e_200k';

    const customE1 = mode === 'formula' && typeof params?.e1Kcal === 'number' ? params.e1Kcal : null;
    const customH = mode === 'formula' && typeof params?.hPct === 'number' ? params.hPct : null;

    // Consistent data pipeline across ALL 3 stages for the active scenario (or live Step 2 parameters)!
    let stageData =
      sc === 'e_200k'
        ? {
            tiers: [
              { icon: '🌱', name: txt(lang, 'Bậc 1: Cỏ (SX)', 'L1: Grass (Prod)'), val: 200000, col: '#16a34a', fg: '#ffffff', fill: 1.0, key: 'producer' },
              { icon: '🦗', name: txt(lang, 'Bậc 2: Chấu (TT1)', 'L2: Locust (1°)'), val: 24000, col: '#eab308', fg: '#0f172a', fill: 0.42, key: 'efficiency' },
              { icon: '🐸', name: txt(lang, 'Bậc 3: Ếch (TT2)', 'L3: Frog (2°)'), val: 2400, col: '#f97316', fg: '#ffffff', fill: 0.2, key: 'efficiency' },
              { icon: '🐍', name: txt(lang, 'Bậc 4: Rắn (TT3)', 'L4: Snake (3°)'), val: 240, col: '#ef4444', fg: '#ffffff', fill: 0.09, key: 'efficiency' },
            ],
            effs: ['H₁ = 12%', 'H₂ = 10%', 'H₃ = 10%'],
            wastePct: ['-18%', '-20%', '-20%'],
            l5Val: 24,
            formulaEx: 'H₁ = 24.000 / 200.000 = 12% | H₂ = 2.400 / 24.000 = 10%',
          }
        : sc === 'diet_shift'
        ? {
            tiers: [
              { icon: '🌾', name: txt(lang, 'Bậc 1: Cỏ/Ngô (SX)', 'L1: Crops (Prod)'), val: 100000, col: '#16a34a', fg: '#ffffff', fill: 1.0, key: 'producer' },
              { icon: '🐄', name: txt(lang, 'Bậc 2: Bò (TT1)', 'L2: Cow (1°)'), val: 10000, col: '#eab308', fg: '#0f172a', fill: 0.36, key: 'efficiency' },
              { icon: '🧑', name: txt(lang, 'Bậc 3: Người (TT2)', 'L3: Human (2°)'), val: 1000, col: '#f97316', fg: '#ffffff', fill: 0.14, key: 'efficiency' },
            ],
            effs: ['H₁ = 10%', 'H₂ = 10%'],
            wastePct: ['-20%', '-20%'],
            l5Val: 10,
            formulaEx: 'H₁ = 10.000 / 100.000 = 10% | H₂ = 1.000 / 10.000 = 10%',
          }
        : {
            tiers: [
              { icon: '🌾', name: txt(lang, 'Bậc 1: Lúa (SX)', 'L1: Rice (Prod)'), val: 1000000, col: '#16a34a', fg: '#ffffff', fill: 1.0, key: 'producer' },
              { icon: '🐭', name: txt(lang, 'Bậc 2: Chuột (TT1)', 'L2: Rat (1°)'), val: 100000, col: '#eab308', fg: '#0f172a', fill: 0.38, key: 'efficiency' },
              { icon: '🐍', name: txt(lang, 'Bậc 3: Rắn (TT2)', 'L3: Snake (2°)'), val: 10000, col: '#f97316', fg: '#ffffff', fill: 0.18, key: 'efficiency' },
              { icon: '🦅', name: txt(lang, 'Bậc 4: Diều hâu', 'L4: Hawk (3°)'), val: 1000, col: '#ef4444', fg: '#ffffff', fill: 0.08, key: 'efficiency' },
            ],
            effs: ['H₁ = 10%', 'H₂ = 10%', 'H₃ = 10%'],
            wastePct: ['-20%', '-20%', '-20%'],
            l5Val: 100,
            formulaEx: 'H = 100.000 / 1.000.000 = 10% (Mỗi bậc giảm đúng 10 lần!)',
          };

    if (customE1 !== null && customH !== null) {
      const r = customH / 100;
      const e1Scale = Math.max(0.22, Math.min(1, customE1 / 1000000));
      const e2 = Math.round(customE1 * r);
      const e3 = Math.round(e2 * r);
      const e4 = Math.round(e3 * r);
      const e5 = Math.round(e4 * r);
      const wStr = `-${Math.max(5, Math.round(30 - customH))}%`;
      stageData = {
        tiers: [
          { ...stageData.tiers[0], val: customE1, fill: e1Scale },
          { ...(stageData.tiers[1] || stageData.tiers[0]), val: e2, fill: Math.min(0.85, Math.max(0.1, e1Scale * r * 3.8)) },
          { ...(stageData.tiers[2] || stageData.tiers[0]), val: e3, fill: Math.min(0.65, Math.max(0.06, e1Scale * r * 2.1)) },
          ...(stageData.tiers[3]
            ? [{ ...stageData.tiers[3], val: e4, fill: Math.min(0.48, Math.max(0.04, e1Scale * r * 1.15)) }]
            : []),
        ],
        effs: stageData.tiers.length === 3 ? [`H₁ = ${customH}%`, `H₂ = ${customH}%`] : [`H₁ = ${customH}%`, `H₂ = ${customH}%`, `H₃ = ${customH}%`],
        wastePct: stageData.tiers.length === 3 ? [wStr, wStr] : [wStr, wStr, wStr],
        l5Val: e5,
        formulaEx: `H = ${e2.toLocaleString('vi-VN')} / ${customE1.toLocaleString('vi-VN')} = ${customH}%`,
      };
    }

    // Top Guide Banner
    ctx.save();
    ctx.fillStyle = 'rgba(241, 245, 249, 0.96)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, 24, 10, width - 48, 26, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const topGuide =
      stageIndex === 0
        ? subStep === 1
          ? txt(lang, 'Kéo Quang năng Mặt Trời nạp vào Bậc 1 để tạo nguồn năng lượng ban đầu (E₁)', 'Drag Solar Input into Level 1 to build primary energy (E₁)')
          : txt(lang, 'GĐ 1: Quang năng Mặt Trời → SV Sản xuất tích lũy thành hóa năng E₁ (Nguồn nuôi cả chuỗi ở GĐ 2)', 'Stage 1: Sunlight → Producers store net primary energy E₁ for Stage 2')
        : stageIndex === 1
        ? subStep === 1
          ? txt(lang, 'Kéo công cụ vào khung để xem 90% năng lượng E₁ thoát đi đâu qua từng bậc', 'Drag the tracker in to see where ~90% of E₁ escapes per hop')
          : txt(lang, 'GĐ 2: Mỗi lần truyền lên 1 bậc chỉ giữ ~10–12% (H), còn ~70% hóa nhiệt & ~20% rơi rụng!', 'Stage 2: Each hop passes only ~10–12% (H), losing ~70% as heat & ~20% as waste!')
        : subStep === 1
        ? txt(lang, 'Kéo Phân tích 2 Hệ quả vào khung để thấy số liệu GĐ 2 dẫn tới giới hạn 4–5 bậc & tiết kiệm khẩu phần', 'Drag the Analyzer in to connect Stage 2’s loss to the 4–5 tier limit & diet efficiency')
        : txt(lang, 'GĐ 3: Đọc 2 Hệ quả trực tiếp từ GĐ 2 — (1) Chuỗi tối đa 4–5 bậc & (2) Ăn thực vật tiết kiệm gấp 10×!', 'Stage 3: 2 Direct Outcomes — (1) Max 4–5 tiers & (2) Plant-based diets save 10× energy!');
    ctx.fillText(topGuide, width / 2, 23, width - 72);
    ctx.restore();

    // =========================================================================
    // STAGE 1: SUN -> PRODUCER LEVEL 1 (E1)
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const fillU = subStep === 2 ? Math.min(1, p1 / 0.72) : 0;
      const e1Val = stageData.tiers[0].val;

      if (subStep === 2 && stageProgress > 0.65) {
        rt.emitMilestone(`l14_s1_sun_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(360, 175, '#22c55e', 16, 120);
        });
      }

      // Sun on far left (always visible outside dropZone x:230)
      ctx.save();
      const pulse = 1 + (subStep === 2 ? Math.sin(globalTime * 3) * 0.05 : 0);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.beginPath();
      ctx.arc(114, 172, 66 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(114, 172, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#713f12';
      ctx.font = '900 12.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('☀️ MẶT TRỜI', 114, 165);
      ctx.font = '800 9.5px Nunito, Inter, sans-serif';
      ctx.fillText(txt(lang, 'Quang năng (100%)', 'Solar Input (100%)'), 114, 185);
      ctx.restore();

      rt.registerHitbox({
        id: 'l14_s1_sun',
        infoKey: 'sun_energy',
        name: { vi: 'Nguồn Quang năng Mặt Trời', en: 'Solar Energy Source' },
        category: { vi: 'Đầu vào năng lượng', en: 'Primary Source' },
        role: {
          vi: 'Nguồn năng lượng khởi đầu duy nhất cung cấp cho thực vật quang hợp tạo chất hữu cơ (E₁).',
          en: 'Sole primary input powering photosynthesis in producers to form E₁.',
        },
        x: 114,
        y: 172,
        r: 56,
        shape: 'circle',
      });

      if (subStep === 2) {
        const e1TankScale =
          mode === 'formula' && customE1 !== null
            ? Math.max(0.18, Math.min(1, customE1 / 1000000))
            : 1;
        const photonCount =
          mode === 'formula' && customE1 !== null
            ? Math.max(2, Math.min(10, Math.round(2 + (customE1 / 1000000) * 8)))
            : 5;
        for (let k = 0; k < photonCount; k++) {
          const u = (globalTime * 0.85 + k / photonCount) % 1;
          const p = quadBezier(166, 152, 224, 122, 272, 168, u);
          ctx.save();
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5 + e1TankScale * 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Producer Tank (x: 266..514, y: 52..282)
        ctx.save();
        ctx.fillStyle = '#f0fdf4';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2.4;
        drawRoundedRect(ctx, 266, 52, 248, 228, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#15803d';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${stageData.tiers[0].icon} ${stageData.tiers[0].name.toUpperCase()}`, 390, 74);

        ctx.fillStyle = '#dcfce7';
        drawRoundedRect(ctx, 294, 96, 192, 114, 12);
        ctx.fill();
        const barH = Math.max(12, 114 * fillU * e1TankScale);
        ctx.fillStyle = '#22c55e';
        drawRoundedRect(ctx, 294, 210 - barH, 192, barH, 10);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 14.5px Nunito, Inter, sans-serif';
        ctx.fillText(`${Math.round(e1Val * fillU).toLocaleString('vi-VN')} kcal`, 390, 154);
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.fillText(txt(lang, 'Năng lượng tích lũy (E₁)', 'Stored Primary Energy (E₁)'), 390, 232);
        ctx.fillStyle = '#15803d';
        ctx.font = '800 8.8px Nunito, Inter, sans-serif';
        ctx.fillText(txt(lang, '→ Đủ nuôi các bậc tiếp theo ở GĐ 2!', '→ Ready to feed higher tiers in Stage 2!'), 390, 256);
        ctx.restore();

        // Heat Loss escape card on right (x: 530..736)
        drawConclusionCard(
          ctx,
          530,
          52,
          206,
          228,
          '#dc2626',
          '#fef2f2',
          txt(lang, '📌 PHẦN MẤT & KẾT LUẬN GĐ 1', '📌 LOSS & STAGE 1 CONCLUSION'),
          [
            txt(lang, '• Ánh sáng bị phản xạ không hấp thụ', '• Reflected light & unabsorbed rays'),
            txt(lang, '• Thực vật hô hấp tỏa nhiệt ra môi trường', '• Plant respiration loses heat outward'),
            txt(lang, '────────────────────────', '────────────────────────'),
            txt(lang, `✓ Chỉ phần tích lũy E₁ (${e1Val.toLocaleString('vi-VN')} kcal)`, `✓ Only stored E₁ (${e1Val.toLocaleString('vi-VN')} kcal)`),
            txt(lang, 'mới đi vào chuỗi thức ăn (GĐ 2).', 'enters the food chain (Stage 2).'),
            txt(lang, '→ Nhiệt thoát ra KHÔNG tái sử dụng!', '→ Lost heat CANNOT be recycled!'),
          ]
        );

        rt.registerHitbox({
          id: 'l14_s1_prod',
          infoKey: 'producer',
          name: { vi: `${stageData.tiers[0].name} (E₁ = ${e1Val.toLocaleString('vi-VN')} kcal)`, en: 'Primary Producers (E₁)' },
          category: { vi: 'Tích lũy sơ cấp', en: 'Primary Production' },
          role: {
            vi: 'Thực vật tích lũy quang năng thành năng lượng hóa học E₁, làm đầu vào duy nhất cho toàn bộ các bậc tiêu thụ ở Giai đoạn 2.',
            en: 'Stores sunlight as chemical biomass energy E₁ powering Stage 2 consumers.',
          },
          x: 266,
          y: 52,
          w: 248,
          h: 228,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 2: ONE-WAY FLOW + PROPORTIONAL SHRINKING BARS + CLEAR H FORMULA
    // =========================================================================
    else if (stageIndex === 1) {
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;

      if (subStep === 2 && stageProgress > 0.68) {
        rt.emitMilestone(`l14_s2_flow_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(450, 155, '#f97316', 18, 130);
        });
      }

      if (subStep === 2) {
        const tiers = stageData.tiers;
        const count = tiers.length;
        const cardW = count === 3 ? 164 : 138;
        const stepX = count === 3 ? 248 : 184;
        const startX = count === 3 ? 56 : 32;
        const cardY = 104;
        const cardH = 104;

        tiers.forEach((tr, i) => {
          const x = startX + i * stepX;
          const u = easeOutBack(Math.max(0, Math.min(1, (p2 - i * 0.14) / 0.34)));

          if (u > 0.02) {
            ctx.save();
            ctx.translate(x + cardW / 2, cardY + cardH / 2);
            ctx.scale(u, u);

            // Outer card frame
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = tr.col;
            ctx.lineWidth = 2.2;
            drawRoundedRect(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 12);
            ctx.fill();
            ctx.stroke();

            // Header strip
            ctx.fillStyle = tr.col;
            drawRoundedRect(ctx, -cardW / 2, -cardH / 2, cardW, 24, 11);
            ctx.fill();
            ctx.fillRect(-cardW / 2, -cardH / 2 + 14, cardW, 10);

            ctx.fillStyle = tr.fg;
            ctx.font = '900 9px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${tr.icon} ${tr.name}`, 0, -cardH / 2 + 15, cardW - 10);

            // Proportional energy meter bar INSIDE the card so shrinking is visually obvious!
            const barMaxW = cardW - 22;
            ctx.fillStyle = '#e2e8f0';
            drawRoundedRect(ctx, -barMaxW / 2, -16, barMaxW, 14, 5);
            ctx.fill();

            ctx.fillStyle = tr.col;
            drawRoundedRect(ctx, -barMaxW / 2, -16, Math.max(8, barMaxW * tr.fill), 14, 5);
            ctx.fill();

            // Exact kcal value
            ctx.fillStyle = '#0f172a';
            ctx.font = '900 12.5px Nunito, Inter, sans-serif';
            ctx.fillText(`${tr.val.toLocaleString('vi-VN')} kcal`, 0, 20, cardW - 12);

            const pct = (tr.val / tiers[0].val) * 100;
            const pctStr = pct >= 1 ? `${pct}% E₁` : `${pct.toLocaleString('vi-VN')}% E₁`;
            ctx.fillStyle = '#64748b';
            ctx.font = '800 8.5px Nunito, Inter, sans-serif';
            ctx.fillText(txt(lang, `Còn ${pctStr}`, `Left: ${pctStr}`), 0, 38);
            ctx.restore();
          }

          // Outgoing Heat (-70%), Waste (-18/-20%), and Forward H% between tiers
          if (i < count - 1) {
            const hopU = Math.max(0, Math.min(1, (p2 - (i * 0.16 + 0.1)) / 0.36));
            if (hopU > 0.05) {
              const cx = x + cardW + (stepX - cardW) / 2;
              const midCardX = x + cardW / 2;

              ctx.save();
              // 1. Forward Efficiency Badge + Arrow + Moving Packet
              drawBadge(ctx, cx - 26, cardY + 24, 52, 18, stageData.effs[i], '#dcfce7', '#15803d', '#16a34a');

              ctx.strokeStyle = '#16a34a';
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.moveTo(x + cardW + 3, cardY + 54);
              ctx.lineTo(x + stepX - 5, cardY + 54);
              ctx.stroke();
              // Arrowhead
              ctx.fillStyle = '#16a34a';
              ctx.beginPath();
              ctx.moveTo(x + stepX - 2, cardY + 54);
              ctx.lineTo(x + stepX - 10, cardY + 49);
              ctx.lineTo(x + stepX - 10, cardY + 59);
              ctx.closePath();
              ctx.fill();

              const pktCount =
                mode === 'formula' && customH !== null
                  ? Math.max(1, Math.min(4, Math.round(customH / 5)))
                  : 1;
              for (let pk = 0; pk < pktCount; pk++) {
                const pktX = x + cardW + 4 + ((globalTime * 1.1 + i * 0.33 + pk / pktCount) % 1) * (stepX - cardW - 10);
                ctx.fillStyle = '#22c55e';
                ctx.beginPath();
                ctx.arc(pktX, cardY + 54, 4.2, 0, Math.PI * 2);
                ctx.fill();
              }

              // 2. Upward Heat Loss (-70% 🔥)
              ctx.strokeStyle = '#ef4444';
              ctx.lineWidth = 1.9;
              ctx.setLineDash([4, 3]);
              ctx.beginPath();
              ctx.moveTo(midCardX, cardY - 2);
              ctx.lineTo(midCardX, 66);
              ctx.stroke();
              ctx.setLineDash([]);

              const heatCount =
                mode === 'formula' && customH !== null
                  ? Math.max(1, Math.min(4, Math.round((25 - customH) / 5)))
                  : 1;
              for (let hk = 0; hk < heatCount; hk++) {
                const heatY = cardY - 6 - ((globalTime * 34 + i * 14 + hk * 12) % 34);
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.arc(midCardX + (hk - (heatCount - 1) / 2) * 8, heatY, 3.6, 0, Math.PI * 2);
                ctx.fill();
              }

              drawBadge(
                ctx,
                midCardX - 48,
                46,
                96,
                19,
                txt(lang, '🔥 -70% Nhiệt', '🔥 -70% Heat'),
                '#fef2f2',
                '#dc2626',
                '#ef4444'
              );

              // 3. Downward Waste / Detritus (-18% / -20% 🍂)
              ctx.strokeStyle = '#8b5cf6';
              ctx.lineWidth = 1.9;
              ctx.setLineDash([4, 3]);
              ctx.beginPath();
              ctx.moveTo(midCardX, cardY + cardH + 2);
              ctx.lineTo(midCardX, 240);
              ctx.stroke();
              ctx.setLineDash([]);

              drawBadge(
                ctx,
                midCardX - 54,
                240,
                108,
                19,
                txt(lang, `🍂 ${stageData.wastePct[i]} Rơi rụng`, `🍂 ${stageData.wastePct[i]} Waste`),
                '#f5f3ff',
                '#6d28d9',
                '#8b5cf6'
              );
              ctx.restore();
            }
          }

          rt.registerHitbox({
            id: `l14_s2_tier_${i}`,
            infoKey: tr.key,
            name: { vi: `${tr.name} (${tr.val.toLocaleString('vi-VN')} kcal)`, en: tr.name },
            category: { vi: `Bậc dinh dưỡng cấp ${i + 1}`, en: `Trophic Level ${i + 1}` },
            role: {
              vi:
                i === 0
                  ? 'Nhận quang năng tạo E₁, sau đó ~70% mất qua hô hấp và ~18–20% qua rơi rụng trước khi lên Bậc 2.'
                  : `Chỉ nhận ${stageData.effs[i - 1]} từ bậc trước; phần lớn (~90%) bị mất thành nhiệt và chất thải không quay lại được.`,
              en: 'Receives only ~10–12% of the previous tier energy; ~90% dissipates as heat and waste.',
            },
            x,
            y: cardY,
            w: cardW,
            h: cardH,
            r: 45,
            shape: 'rect',
          });
        });

        // Clear Stage 2 Formula + Conclusion Box leading directly into Stage 3
        const lastT = tiers[tiers.length - 1];
        drawConclusionCard(
          ctx,
          24,
          266,
          width - 48,
          64,
          '#0f172a',
          '#fffbeb',
          txt(
            lang,
            `📌 KẾT LUẬN GĐ 2: Công thức H = (E_sau / E_trước) × 100%  |  ${stageData.formulaEx}`,
            `📌 STAGE 2 CONCLUSION: H = (E_next / E_prev) × 100%  |  ${stageData.formulaEx}`
          ),
          [
            txt(
              lang,
              `Năng lượng truyền 1 CHIỀU và giảm ~10 lần mỗi bậc → Cuối chuỗi (${lastT.name}) chỉ còn ${lastT.val.toLocaleString('vi-VN')} kcal!`,
              `One-way transfer drops ~10× per step → Top tier (${lastT.name}) retains only ${lastT.val.toLocaleString('vi-VN')} kcal!`
            ),
            txt(
              lang,
              '👉 Chuyển sang Giai đoạn 3: Điều này gây ra 2 HỆ QUẢ gì cho chuỗi thức ăn và bữa ăn của con người?',
              '👉 Next (Stage 3): What 2 DIRECT CONSEQUENCES does this 90% loss create for food chains & human diets?'
            ),
          ]
        );
      }
    }

    // =========================================================================
    // STAGE 3: 2 COHERENT CONSEQUENCES LINKED DIRECTLY TO STAGE 2 DATA
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;

      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l14_s3_done_${sc}`, () => {
          rt.sfx.complete();
          rt.spawnParticles(560, 175, '#16a34a', 20, 140);
        });
      }

      if (subStep === 2) {
        // ---------------------------------------------------------------------
        // LEFT PANEL (x: 24..374): HỆ QUẢ 1 — VÌ SAO CHỈ DÀI 4–5 BẬC?
        // ---------------------------------------------------------------------
        const lpX = 24;
        const lpW = 350;
        ctx.save();
        ctx.fillStyle = sc === 'diet_shift' ? 'rgba(255,255,255,0.97)' : '#fff7ed';
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = sc === 'diet_shift' ? 1.8 : 2.5;
        drawRoundedRect(ctx, lpX, 44, lpW, 286, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#c2410c';
        ctx.font = '900 9.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, 'HỆ QUẢ 1: VÌ SAO DỪNG Ở 4–5 BẬC?', 'OUTCOME 1: WHY MAX 4–5 TIERS?'), lpX + 12, 59);
        ctx.fillStyle = '#64748b';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(
          txt(lang, 'Nối tiếp số liệu từ Giai đoạn 2 (Giảm ~10× mỗi bậc)', 'Continuing directly from Stage 2 data (~10× drop/step)'),
          lpX + 12,
          72
        );

        drawBadge(
          ctx,
          lpX + lpW - 88,
          49,
          78,
          17,
          txt(lang, '✕ ĐỨT BẬC 5!', '✕ CUT AT L5!'),
          '#fee2e2',
          '#dc2626',
          '#ef4444'
        );

        const baseTiers = stageData.tiers;
        const capBars =
          sc === 'diet_shift'
            ? [
                { lbl: '1. 🌾 Cỏ/Ngô', val: 100000, w: 154, col: '#16a34a' },
                { lbl: '2. 🐄 Bò', val: 10000, w: 72, col: '#eab308' },
                { lbl: '3. 🧑 Người', val: 1000, w: 34, col: '#f97316' },
                { lbl: '4. 🦁 Thú dữ*', val: 100, w: 18, col: '#ef4444' },
                { lbl: '5. 🦅 Đỉnh 5', val: 10, w: 5, col: '#94a3b8', cut: true },
              ]
            : [
                { lbl: `1. ${baseTiers[0].icon} Bậc 1`, val: baseTiers[0].val, w: 154, col: '#16a34a' },
                { lbl: `2. ${baseTiers[1].icon} Bậc 2`, val: baseTiers[1].val, w: 72, col: '#eab308' },
                { lbl: `3. ${baseTiers[2].icon} Bậc 3`, val: baseTiers[2].val, w: 34, col: '#f97316' },
                { lbl: `4. ${baseTiers[3].icon} Bậc 4`, val: baseTiers[3].val, w: 18, col: '#ef4444' },
                { lbl: '5. 🦁 Bậc 5', val: stageData.l5Val, w: 5, col: '#94a3b8', cut: true },
              ];

        // Vertical "Minimum Survival Threshold" marker cleanly separating Bậc 4 (viable) vs Bậc 5 (cut!)
        const threshX = lpX + 114;
        ctx.save();
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 1.3;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(threshX, 82);
        ctx.lineTo(threshX, 238);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#dc2626';
        ctx.font = '800 7.4px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, 'Ngưỡng đủ sống', 'Survival min'), threshX + 4, 86);
        ctx.restore();

        capBars.forEach((b, idx) => {
          const y = 94 + idx * 30;
          const curW = Math.max(4, b.w * Math.min(1, p3 * 1.35 - idx * 0.1));

          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 9px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(b.lbl, lpX + 12, y + 14);

          ctx.fillStyle = b.col;
          drawRoundedRect(ctx, lpX + 102, y + 2, curW, 18, 4.5);
          ctx.fill();

          ctx.fillStyle = b.cut ? '#dc2626' : '#0f172a';
          ctx.font = '900 8.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            b.cut
              ? txt(lang, `${b.val} kcal → ✕ Quá ít, CẠN!`, `${b.val} kcal → ✕ Too low!`)
              : `${b.val.toLocaleString('vi-VN')} kcal`,
            lpX + 108 + curW,
            y + 14,
            lpW - 116 - curW
          );
          ctx.restore();
        });

        drawConclusionCard(
          ctx,
          lpX + 10,
          246,
          lpW - 20,
          76,
          '#c2410c',
          '#ffedd5',
          txt(lang, '📌 KẾT LUẬN 1: TỐI ĐA 4–5 BẬC', '📌 OUTCOME 1: MAX 4–5 TIERS'),
          [
            txt(lang, 'Mất ~90%/bậc → Tới Bậc 5 năng lượng giảm 10.000×', 'Losing ~90%/hop leaves 0.01% by Level 5'),
            txt(lang, `(chỉ còn ${stageData.l5Val} kcal), không đủ nuôi quần thể mới!`, `(only ${stageData.l5Val} kcal), unable to sustain predators!`),
          ]
        );
        ctx.restore();

        // ---------------------------------------------------------------------
        // RIGHT PANEL (x: 386..736): HỆ QUẢ 2 — RÚT NGẮN CHUỖI TIẾT KIỆM 10×!
        // ---------------------------------------------------------------------
        const rpX = 386;
        const rpW = 350;
        ctx.save();
        ctx.fillStyle = sc === 'diet_shift' ? '#f0fdf4' : 'rgba(255,255,255,0.97)';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = sc === 'diet_shift' ? 2.6 : 2;
        drawRoundedRect(ctx, rpX, 44, rpW, 286, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#15803d';
        ctx.font = '900 9.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, 'HỆ QUẢ 2: RÚT NGẮN CHUỖI ĐỂ TIẾT KIỆM', 'OUTCOME 2: SHORT CHAIN = 10× GAIN'), rpX + 12, 59);
        ctx.fillStyle = '#475569';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(
          txt(lang, 'Cùng 100.000 kcal Thực vật → Nuôi được bao nhiêu người?', 'Same 100,000 kcal Crops → How many people fed?'),
          rpX + 12,
          72
        );

        drawBadge(
          ctx,
          rpX + rpW - 86,
          49,
          76,
          17,
          txt(lang, '★ GẤP 10×!', '★ 10× MORE!'),
          '#dcfce7',
          '#15803d',
          '#16a34a'
        );

        // Lane A: Long Chain (100k Grass -> 10k Cow -> 1k Human)
        ctx.save();
        ctx.fillStyle = '#fef2f2';
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 1.4;
        drawRoundedRect(ctx, rpX + 10, 82, rpW - 20, 74, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#b91c1c';
        ctx.font = '900 8.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, 'A. Chuỗi dài 3 bậc (Qua Bò → Mất 2 lần 90%):', 'A. 3-Step Chain (Beef → Two 90% losses):'), rpX + 18, 97);

        // 3 shrinking step pills
        const laneAY = 110;
        drawBadge(ctx, rpX + 14, laneAY, 70, 24, '🌾 100.000', '#dcfce7', '#15803d', '#16a34a');
        ctx.fillStyle = '#dc2626';
        ctx.font = '900 8.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('→', rpX + 92, laneAY + 12);
        drawBadge(ctx, rpX + 100, laneAY, 66, 24, '🐄 10.000', '#fef3c7', '#b45309', '#f59e0b');
        ctx.fillStyle = '#dc2626';
        ctx.fillText('→', rpX + 174, laneAY + 12);
        drawBadge(ctx, rpX + 182, laneAY, 62, 24, '🧑 1.000', '#fee2e2', '#b91c1c', '#ef4444');

        ctx.fillStyle = '#7f1d1d';
        ctx.font = '900 8.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(txt(lang, '👤 ~10 người', '👤 ~10 fed'), rpX + rpW - 14, laneAY + 15);
        ctx.restore();

        // Lane B: Short Chain (100k Grain -> 10k Human directly!)
        ctx.save();
        ctx.fillStyle = '#ecfdf5';
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, rpX + 10, 164, rpW - 20, 74, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#15803d';
        ctx.font = '900 8.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(txt(lang, 'B. Chuỗi ngắn 2 bậc (Ăn Thực vật → Tránh khâu Bò!):', 'B. 2-Step Chain (Plant Diet → Skip Livestock!):'), rpX + 18, 179);

        const laneBY = 192;
        drawBadge(ctx, rpX + 14, laneBY, 70, 24, '🌾 100.000', '#dcfce7', '#15803d', '#16a34a');
        ctx.fillStyle = '#16a34a';
        ctx.font = '900 8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(txt(lang, '── Bỏ qua 🐄 ──→', '── Skip 🐄 ──→'), rpX + 133, laneBY + 12);
        drawBadge(ctx, rpX + 182, laneBY, 68, 24, '🧑 10.000!', '#22c55e', '#ffffff', '#15803d');

        ctx.fillStyle = '#15803d';
        ctx.font = '900 8.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(txt(lang, '👥 ~100 người!', '👥 ~100 fed!'), rpX + rpW - 14, laneBY + 15);
        ctx.restore();

        drawConclusionCard(
          ctx,
          rpX + 10,
          246,
          rpW - 20,
          76,
          '#15803d',
          '#dcfce7',
          txt(lang, '📌 KẾT LUẬN 2: ĂN BẬC THẤP LỢI GẤP 10×', '📌 OUTCOME 2: LOWER TIER = 10× ENERGY'),
          [
            txt(lang, 'Ăn trực tiếp thực vật tránh mất 90% qua gia súc', 'Eating plants directly avoids 90% livestock heat loss'),
            txt(lang, '→ Giữ lại 10.000 thay vì 1.000 kcal, tiết kiệm đất & nước!', '→ Saves 10,000 vs 1,000 kcal, conserving land & water!'),
          ]
        );
        ctx.restore();

        rt.registerHitbox({
          id: 'l14_s3_cap',
          infoKey: 'efficiency',
          name: { vi: 'Hệ quả 1: Chuỗi thức ăn tối đa 4–5 bậc', en: 'Outcome 1: 4–5 Trophic Tier Cap' },
          category: { vi: 'Quy luật 10%', en: '10% Rule' },
          role: {
            vi: 'Mất ~90% qua mỗi bậc nên tới bậc 5 năng lượng giảm ~10.000 lần, quá ít để duy trì thêm một quần thể săn mồi mới.',
            en: 'Losing ~90% per jump reduces Level 5 energy 10,000×, too scarce to support another predator tier.',
          },
          x: lpX,
          y: 44,
          w: lpW,
          h: 286,
          r: 50,
          shape: 'rect',
        });

        rt.registerHitbox({
          id: 'l14_s3_diet',
          infoKey: 'efficiency',
          name: { vi: 'Hệ quả 2: Rút ngắn chuỗi (Ăn Thực vật vs Thịt bò)', en: 'Outcome 2: Plant vs Beef Efficiency' },
          category: { vi: 'Ứng dụng thực tiễn', en: 'Food Sustainability' },
          role: {
            vi: 'Theo đúng quy luật H ≈ 10%, ăn trực tiếp 100.000 kcal ngũ cốc giữ lại 10.000 kcal (nuôi ~100 người), gấp 10 lần ăn qua thịt bò (chỉ còn 1.000 kcal, ~10 người).',
            en: 'Following H ≈ 10%, eating 100k kcal grain yields 10k kcal (~100 people), 10× more than eating via beef (1k kcal, ~10 people).',
          },
          x: rpX,
          y: 44,
          w: rpW,
          h: 286,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // Bottom Master Summary Strip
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
    ctx.fillText(
      stageIndex === 2
        ? txt(
            lang,
            '🎯 KẾT LUẬN BÀI 14: Năng lượng đi 1 CHIỀU (H ≈ 10%, mất ~90%/bậc) → Chuỗi dài tối đa 4–5 bậc & ăn ở bậc thấp giữ gấp 10× năng lượng!',
            '🎯 LESSON 14 TAKEAWAY: One-way flow (H ≈ 10%, ~90% loss/hop) caps chains at 4–5 tiers & lower-tier diets save 10× energy!'
          )
        : txt(
            lang,
            'Năng lượng đi 1 CHIỀU (Mặt Trời → SX → TT → Thoát nhiệt, H ≈ 10%) | Vật chất TUẦN HOÀN khép kín!',
            'Energy flows ONE-WAY (Sun → Producers → Consumers → Heat, H ≈ 10%) | Matter CYCLES continuously!'
          ),
      width / 2,
      354,
      width - 64
    );
    ctx.restore();
  },
};

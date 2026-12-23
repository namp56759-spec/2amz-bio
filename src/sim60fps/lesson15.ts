import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLang, SimLessonModule } from './types';

type CycleVariant = 'carbon_balanced' | 'carbon_crisis' | 'nitrogen_cycle';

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

function drawArrowLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.4,
  dashed = false
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);

  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 7.5;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.48), y2 - head * Math.sin(ang - 0.48));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.48), y2 - head * Math.sin(ang + 0.48));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMoleculePill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  bg: string,
  fg = '#0f172a'
): void {
  ctx.save();
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, x - 16, y - 9, 32, 18, 9);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = '900 7.6px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y + 0.3);
  ctx.restore();
}

function drawConclusionBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  accent: string,
  bg: string,
  title: string,
  line2: string
): void {
  ctx.save();
  ctx.fillStyle = bg;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  drawRoundedRect(ctx, x, y, w, 21, 9);
  ctx.fill();
  ctx.fillRect(x, y + 13, w, 8);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 8.8px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + w / 2, y + 10.8, w - 16);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 8.8px Nunito, Inter, sans-serif';
  ctx.fillText(line2, x + w / 2, y + 40, w - 18);
  ctx.restore();
}

export const SIM_LESSON_15: SimLessonModule = {
  namespace: 'SIM_LESSON_15',
  simType: 'biogeochemical',
  title: {
    vi: '🌍 Bài 15: Sinh quyển & Chu trình Sinh địa hóa (60fps)',
    en: '🌍 Lesson 15: Biosphere & Biogeochemical Cycles (60fps)',
  },
  variantLabel: { vi: 'Chọn chu trình / Kịch bản:', en: 'Cycle / Scenario:' },
  variants: [
    {
      id: 'carbon_balanced',
      label: { vi: '🌿 Chu trình Carbon (Cân bằng tự nhiên)', en: '🌿 Balanced Carbon Cycle' },
      color: '#16a34a',
    },
    {
      id: 'carbon_crisis',
      label: { vi: '🏭 Mất cân bằng Carbon (Hiệu ứng nhà kính)', en: '🏭 Carbon Crisis (+2.5°C)' },
      color: '#ef4444',
    },
    {
      id: 'nitrogen_cycle',
      label: { vi: '🦠 Chu trình Nitrogen (Cố định đạm & Phú dưỡng)', en: '🦠 Nitrogen Cycle (Rhizobium)' },
      color: '#0284c7',
    },
  ],
  stages: [
    {
      id: 'l15_s1',
      title: {
        vi: 'Giai đoạn 1: Đồng hóa vật chất từ Khí quyển vào Quần xã Sinh vật',
        en: 'Stage 1: Assimilation from Atmosphere into Biotic Community',
      },
      prepPrompt: {
        vi: 'Chọn chu trình phía trên rồi kéo Quá trình Đồng hóa vào khung để xem khí CO₂ hay N₂ đi vào cây như thế nào.',
        en: 'Pick a cycle above and drag Assimilation into the zone to watch CO₂ or N₂ enter plants.',
      },
      animPrompt: {
        vi: 'Chu trình Carbon: cây quang hợp hấp thụ CO₂; Chu trình Nitrogen: cây KHÔNG tự dùng N₂ khí quyển mà phải nhờ vi khuẩn Rhizobium ở nốt sần rễ cố định thành NH₄⁺!',
        en: 'Carbon cycle: photosynthesis absorbs CO₂; Nitrogen cycle: plants cannot use N₂ directly—Rhizobium fixes N₂ into NH₄⁺ in root nodules!',
      },
      summaryTitle: {
        vi: 'Đã đưa nguyên tố từ Môi trường vô sinh vào Sinh vật sản xuất!',
        en: 'Abiotic Elements Assimilated into Producers!',
      },
      summaryDesc: {
        vi: 'Thực vật và vi khuẩn cộng sinh là cửa ngõ quan trọng đưa Carbon và Nitrogen vào lưới thức ăn.',
        en: 'Plants and symbiotic microbes form the gateway bringing C and N into food webs.',
      },
      durationSec: 4.6,
      trayItems: [
        {
          id: 'cycle_in',
          icon: '⬇️',
          name: { vi: 'Đồng hóa CO₂ / Cố định N₂', en: 'CO₂ Uptake / N₂ Fixation' },
          roleBadge: { vi: 'Khí quyển → Cây', en: 'Air → Plants' },
          desc: {
            vi: 'Đưa CO₂ qua quang hợp (hoặc N₂ qua vi khuẩn cố định đạm Rhizobium) vào tổng hợp chất hữu cơ.',
            en: 'Brings CO₂ via photosynthesis or N₂ via Rhizobium fixation into organic compounds.',
          },
          color: '#16a34a',
        },
      ],
      dropZones: [
        {
          id: 'l15_s1_zone',
          x: 165,
          y: 108,
          w: 430,
          h: 135,
          label: { vi: 'Thả Đồng hóa từ Khí quyển vào Quần xã tại đây', en: 'Drop Atmospheric Assimilation here' },
          accentColor: '#16a34a',
        },
      ],
    },
    {
      id: 'l15_s2',
      title: {
        vi: 'Giai đoạn 2: Đường đi khép kín qua Chuỗi thức ăn, Đất & Trả lại Khí quyển',
        en: 'Stage 2: Complete Loop via Food Web, Soil Microbes & Atmospheric Return',
      },
      prepPrompt: {
        vi: 'Kéo Vòng hoàn trả Sinh địa hóa vào giữa để nối toàn bộ đường đi của nguyên tố (vào cây → qua thú & đất → trả lại trời).',
        en: 'Drag the Cycle Loop in to connect all fluxes (Air → Plants → Soil/Animals → Return to Air).',
      },
      animPrompt: {
        vi: 'Theo dõi các mũi tên có nhãn rõ ràng: mỗi phân tử CO₂ hoặc N₂ đi theo đúng chu trình khép kín giữa Khí quyển – Sinh vật – Đất!',
        en: 'Follow the labeled arrows showing exact chemical forms (CO₂, C, N₂, NH₄⁺, NO₃⁻) cycling between Air, Organisms, and Soil!',
      },
      summaryTitle: {
        vi: 'Chu trình tuần hoàn khép kín giữa Sinh vật & Môi trường!',
        en: 'Closed Biogeochemical Loop Completed!',
      },
      summaryDesc: {
        vi: 'Khi tốc độ phát thải vượt tốc độ hấp thụ của rừng hoặc phân đạm rửa trôi quá mức xuống hồ, chu trình mất cân bằng ở GĐ 3!',
        en: 'When emissions exceed uptake or nitrogen washes into lakes, biosphere balance breaks in Stage 3!',
      },
      durationSec: 5.0,
      trayItems: [
        {
          id: 'cycle_out',
          icon: '🔄',
          name: { vi: 'Vòng tuần hoàn Sinh địa hóa khép kín', en: 'Closed Biogeochemical Loop' },
          roleBadge: { vi: 'Nối mũi tên vào – ra', en: 'Connect All Arrows' },
          desc: {
            vi: 'Nối mũi tên có nhãn rõ ràng giữa Khí quyển, Thực vật, Động vật/Phân giải và Nhiên liệu hóa thạch / Vi khuẩn đất.',
            en: 'Connects labeled arrows linking Atmosphere, Plants, Consumers/Decomposers, and Soil/Fossil pools.',
          },
          color: '#f97316',
        },
      ],
      dropZones: [
        {
          id: 'l15_s2_zone',
          x: 42,
          y: 96,
          w: 676,
          h: 218,
          label: { vi: 'Thả Vòng tuần hoàn Sinh địa hóa vào đây để nối mũi tên', en: 'Drop Biogeochemical Loop here to connect arrows' },
          accentColor: '#f97316',
        },
      ],
    },
    {
      id: 'l15_s3',
      title: {
        vi: 'Giai đoạn 3: Hệ quả Sinh quyển (Hiệu ứng nhà kính / Phú dưỡng) & Giải pháp',
        en: 'Stage 3: Biosphere Consequences (Warming / Eutrophication) & Solutions',
      },
      prepPrompt: {
        vi: 'Kéo Đánh giá Cân bằng Sinh quyển vào dưới để đo nồng độ CO₂, nhiệt độ Trái Đất hoặc hiện tượng phú dưỡng hóa.',
        en: 'Drag Biosphere Balance Meter below to measure CO₂ warming or eutrophication effects.',
      },
      animPrompt: {
        vi: 'Đối chiếu trạng thái cân bằng với khủng hoảng khí hậu (+2.5°C do đốt nhiên liệu & phá rừng) hay phú dưỡng hóa do dư thừa phân đạm!',
        en: 'Contrasts natural balance against greenhouse warming (+2.5°C) or nitrogen eutrophication fish kills!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Sinh quyển & Chu trình Sinh địa hóa!',
        en: 'Biogeochemical Cycles Complete!',
      },
      summaryDesc: {
        vi: 'Bấm Tạm dừng để chạm vào từng khâu (Quang hợp, Hóa thạch, Rhizobium, Phản nitrate hóa) xem giải thích chi tiết.',
        en: 'Pause anytime and click any node (Photosynthesis, Fossil Fuel, Rhizobium, Denitrification) to inspect.',
      },
      durationSec: 4.8,
      trayItems: [
        {
          id: 'cycle_bal',
          icon: '🌡️',
          name: { vi: 'Đo Cân bằng Sinh quyển & Giải pháp', en: 'Biosphere Balance & Solutions' },
          roleBadge: { vi: 'Khí hậu & Thủy sinh', en: 'Climate & Water' },
          desc: {
            vi: 'Hiển thị đồng hồ hiệu ứng nhà kính, chỉ số oxygen hòa tan khi phú dưỡng và giải pháp khôi phục cân bằng.',
            en: 'Shows greenhouse thermometer, dissolved O₂ under eutrophication, and restoration solutions.',
          },
          color: '#0284c7',
        },
      ],
      dropZones: [
        {
          id: 'l15_s3_zone',
          x: 42,
          y: 52,
          w: 676,
          h: 268,
          label: { vi: 'Thả Đo Cân bằng Sinh quyển tại đây', en: 'Drop Biosphere Balance Meter here' },
          accentColor: '#0284c7',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (): BrownianMolecule[] => [],

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, globalTime, lang, mode, params } = rt;
    const sc: CycleVariant =
      variantId === 'carbon_crisis'
        ? 'carbon_crisis'
        : variantId === 'nitrogen_cycle'
        ? 'nitrogen_cycle'
        : 'carbon_balanced';

    const isNitro = sc === 'nitrogen_cycle';
    const fossilVal = mode === 'formula' && typeof params?.fossilRate === 'number' ? params.fossilRate : null;
    const emitRate = fossilVal !== null ? fossilVal : sc === 'carbon_crisis' ? 8 : 0;
    const emitFrac = Math.max(0, Math.min(1, emitRate / 12));
    const isCrisis = !isNitro && emitRate > 0;

    // Top Guide Banner
    ctx.save();
    ctx.fillStyle = 'rgba(241, 245, 249, 0.96)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, 24, 8, width - 48, 25, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.3px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const topGuide =
      stageIndex === 0
        ? subStep === 1
          ? txt(lang, 'Kéo Đồng hóa vào khung để xem khí CO₂ (hay N₂) đi từ Trời vào Thực vật như thế nào', 'Drag Assimilation in to see how CO₂ (or N₂) enters plants')
          : isNitro
          ? txt(lang, 'GĐ 1 (Nitrogen): Cây KHÔNG tự hút N₂ mà nhờ VK Rhizobium trong nốt sần cố định thành NH₄⁺!', 'Stage 1 (N): Plants cannot absorb N₂ directly—Rhizobium converts N₂ → NH₄⁺!')
          : txt(lang, 'GĐ 1 (Carbon): Cây xanh & Rừng quang hợp hấp thụ CO₂ khí quyển tạo chất hữu cơ!', 'Stage 1 (C): Forests absorb atmospheric CO₂ via photosynthesis into organic biomass!')
        : stageIndex === 1
        ? subStep === 1
          ? txt(lang, 'Kéo Vòng tuần hoàn vào giữa để nối rõ từng mũi tên chuyển hóa (Trời ⇄ Cây & Thú ⇄ Đất)', 'Drag the Cycle Loop in to reveal every labeled pathway (Air ⇄ Biota ⇄ Soil)')
          : isNitro
          ? txt(lang, 'GĐ 2 (Vòng khép kín Nitrogen): N₂ → VK Cố định đạm → Rễ cây (NO₃⁻) → Thú & Xác → VK Phản nitrate trả N₂!', 'Stage 2 (N Loop): N₂ → Fixation → Plants (NO₃⁻) → Decay → Denitrification back to N₂!')
          : isCrisis
          ? txt(lang, 'GĐ 2 (Mất cân bằng): Phá rừng làm HÚT CO₂ yếu đi, còn Đốt than/dầu THẢI CO₂ vọt lên trời!', 'Stage 2 (Crisis): Deforestation weakens CO₂ uptake while Fossil burning surges CO₂ skyward!')
          : txt(lang, 'GĐ 2 (Vòng khép kín Carbon): Lượng CO₂ cây hút (Quang hợp) cân bằng với lượng trả lại (Hô hấp & Phân giải)!', 'Stage 2 (Balanced C): Photosynthetic CO₂ uptake balances Respiration & Decay return!')
        : subStep === 1
        ? txt(lang, 'Kéo Đánh giá Cân bằng vào khung để xem hậu quả thực tế lên Khí hậu / Ao hồ & Giải pháp', 'Drag the Balance Meter in to inspect real Climate / Aquatic impacts & Solutions')
        : txt(lang, 'GĐ 3: Đối chiếu Hệ quả thực tế từ Chu trình ở GĐ 2 & Giải pháp khôi phục cân bằng Sinh quyển!', 'Stage 3: Direct Biosphere Outcomes from Stage 2 & Sustainable Solutions!');
    ctx.fillText(topGuide, width / 2, 20.5, width - 68);
    ctx.restore();

    // Top Atmospheric Reservoir Strip (shared across Stages 1 & 2!)
    if (stageIndex <= 1) {
      ctx.save();
      const atmColor = isNitro
        ? '#0284c7'
        : isCrisis
        ? `rgb(${Math.round(2 + emitFrac * 183)}, ${Math.round(132 - emitFrac * 104)}, ${Math.round(199 - emitFrac * 171)})`
        : '#0284c7';
      ctx.fillStyle = atmColor;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 130, 40, 500, 42, 13);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const deltaT = (emitRate * 0.3).toFixed(1);
      ctx.fillText(
        isNitro
          ? txt(lang, '☁️ KHÍ QUYỂN: Kho khí Nitrogen N₂ (~78% — Cây KHÔNG tự hút được!)', '☁️ ATMOSPHERE: Nitrogen Gas N₂ (~78% — Plants cannot use directly!)')
          : isCrisis
          ? txt(lang, `☁️ KHÍ QUYỂN: CO₂ +${emitRate} GtC/năm (+${deltaT}°C) — Thải >> Hút!`, `☁️ ATMOSPHERE: CO₂ +${emitRate} GtC/yr (+${deltaT}°C) — Emissions >> Uptake!`)
          : txt(lang, '☁️ KHÍ QUYỂN: Kho khí CO₂ Cân bằng (~0,04% — Hút ≈ Thải)', '☁️ ATMOSPHERE: Balanced CO₂ Pool (~0.04% — Uptake ≈ Return)'),
        380,
        61,
        480
      );
      ctx.restore();

      rt.registerHitbox({
        id: 'l15_atm',
        infoKey: isNitro ? 'n_bacteria' : 'co2_atm',
        name: { vi: isNitro ? 'Bể chứa N₂ khí quyển' : 'Bể chứa CO₂ khí quyển', en: 'Atmospheric Reservoir' },
        category: { vi: 'Bể chứa vô sinh', en: 'Abiotic Reservoir' },
        role: {
          vi: isNitro
            ? 'N₂ chiếm 78% không khí nhưng liên kết ba cực bền nên cây không thể tự lấy trực tiếp mà phải nhờ vi khuẩn cố định đạm.'
            : 'Nơi trao đổi CO₂ liên tục giữa khí quyển với quang hợp của rừng/biển và hô hấp/đốt nhiên liệu.',
          en: 'Primary atmospheric pool exchanged via biological fixation and emissions.',
        },
        x: 130,
        y: 40,
        w: 500,
        h: 42,
        r: 30,
        shape: 'rect',
      });
    }

    // =========================================================================
    // STAGE 1: ASSIMILATION FROM ATMOSPHERE INTO PRODUCERS
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;

      if (subStep === 2 && stageProgress > 0.56) {
        rt.emitMilestone(`l15_s1_in_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(190, 236, '#22c55e', 16, 120);
        });
      }

      if (subStep === 2) {
        if (!isNitro) {
          const forestW = Math.round(290 - emitFrac * 110);
          ctx.save();
          ctx.fillStyle = isCrisis ? '#854d0e' : '#16a34a';
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 2.4;
          drawRoundedRect(ctx, 48, 200, forestW, 114, 15);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            isCrisis ? txt(lang, '🪵 RỪNG BỊ CHẶT PHÁ!', '🪵 DEFORESTED LAND!') : txt(lang, '🌳 RỪNG & THỰC VẬT', '🌳 FORESTS & PLANTS'),
            48 + forestW / 2,
            234
          );
          ctx.fillStyle = '#dcfce7';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.fillText(
            isCrisis
              ? txt(lang, 'Diện tích giảm mạnh → Hút CO₂ yếu!', 'Fewer trees → Weak CO₂ uptake!')
              : txt(lang, 'Quang hợp: CO₂ + H₂O → Chất hữu cơ', 'Photosynthesis: CO₂ + H₂O → Organics'),
            48 + forestW / 2,
            266
          );
          ctx.restore();

          // Explicit pathway arrow + label
          drawArrowLine(ctx, 210, 86, 165, 198, isCrisis ? '#f97316' : '#16a34a', isCrisis ? 2 : 3.2, isCrisis);
          drawBadge(
            ctx,
            88,
            126,
            150,
            20,
            isCrisis ? txt(lang, 'Quang hợp yếu đi!', 'Weak CO₂ uptake!') : txt(lang, 'Quang hợp hút CO₂', 'Photosynthesis uptake'),
            '#ffffff',
            isCrisis ? '#c2410c' : '#15803d',
            isCrisis ? '#f97316' : '#16a34a'
          );

          // Streaming CO2 molecules down into Forest!
          const count = Math.max(1, Math.round(5 - emitFrac * 4));
          for (let k = 0; k < count; k++) {
            const u = (globalTime * 0.65 + k / count) % 1;
            const pt = quadBezier(210, 86, 175, 140, 165, 198, u);
            drawMoleculePill(ctx, pt.x, pt.y, 'CO₂', '#38bdf8');
          }

          // Right explanation card
          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 396, 200, 326, 114, 15);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#4ade80';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(txt(lang, '📌 KẾT LUẬN GĐ 1: QUANG HỢP (ĐỒNG HÓA C)', '📌 STAGE 1: CARBON ASSIMILATION'), 559, 226);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '800 9.6px Nunito, Inter, sans-serif';
          ctx.fillText(txt(lang, 'Thực vật đưa Carbon vô cơ (CO₂) thành chất hữu cơ', 'Plants fix inorganic CO₂ into organic molecules'), 559, 256);
          ctx.fillText(txt(lang, 'làm nguồn thức ăn cho toàn bộ chuỗi ở GĐ 2.', 'feeding every consumer in Stage 2.'), 559, 278);
          ctx.restore();

          rt.registerHitbox({
            id: 'l15_s1_forest',
            infoKey: 'producer',
            name: { vi: 'Rừng & Thực vật quang hợp', en: 'Forest Carbon Sink' },
            category: { vi: 'Hấp thụ CO₂', en: 'Carbon Fixation' },
            role: {
              vi: 'Sinh vật sản xuất hấp thụ CO₂ khí quyển qua quang hợp; chặt phá rừng làm mất bể chứa Carbon quan trọng.',
              en: 'Producers fix CO₂ via photosynthesis; deforestation shrinks this vital carbon sink.',
            },
            x: 48,
            y: 200,
            w: forestW,
            h: 114,
            r: 45,
            shape: 'rect',
          });
        } else {
          // Nitrogen Fixation: N2 blocked at leaves, enters Root Nodules (Rhizobium) -> NH4+ -> Legume Plant!
          ctx.save();
          ctx.fillStyle = '#dcfce7';
          ctx.strokeStyle = '#16a34a';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 44, 184, 240, 130, 15);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#15803d';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(txt(lang, '🌱 CÂY HỌ ĐẬU', '🌱 LEGUME PLANT'), 164, 210);
          ctx.fillStyle = '#dc2626';
          ctx.font = '900 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(txt(lang, '✕ Lá KHÔNG tự hấp thụ được N₂!', '✕ Leaves CANNOT absorb N₂!'), 164, 238);
          ctx.fillStyle = '#15803d';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(txt(lang, '✓ Rễ hút NH₄⁺ / NO₃⁻ tạo Protein', '✓ Roots absorb NH₄⁺ / NO₃⁻'), 164, 274);
          ctx.restore();

          // Blocked arrow onto leaf + active arrow onto Rhizobium
          drawArrowLine(ctx, 210, 86, 164, 180, '#ef4444', 2, true);
          drawBadge(ctx, 114, 118, 96, 18, txt(lang, '✕ Bị chặn (N≡N)', '✕ Blocked N₂'), '#fee2e2', '#dc2626', '#ef4444');

          drawArrowLine(ctx, 510, 86, 535, 192, '#38bdf8', 2.8);
          drawArrowLine(ctx, 355, 256, 286, 256, '#16a34a', 2.8);

          ctx.save();
          ctx.fillStyle = '#4c1d95';
          ctx.strokeStyle = '#c4b5fd';
          ctx.lineWidth = 2.4;
          drawRoundedRect(ctx, 355, 194, 360, 120, 15);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fde047';
          ctx.font = '900 11.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(txt(lang, '🦠 VI KHUẨN CỐ ĐỊNH ĐẠM (Rhizobium)', '🦠 NITROGEN-FIXING BACTERIA (Rhizobium)'), 535, 220);
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.fillText('N₂ (Không khí)  ──(Nitrogenase)──►  NH₄⁺ / NO₃⁻', 535, 252);
          ctx.fillStyle = '#ddd6fe';
          ctx.font = '800 9.4px Nunito, Inter, sans-serif';
          ctx.fillText(txt(lang, '📌 Sống ở nốt sần rễ Đậu → Chuyển N₂ thành đạm cho cây!', '📌 Lives in root nodules → Converts N₂ into usable NH₄⁺!'), 535, 284);
          ctx.restore();

          const n2Pos = quadBezier(510, 86, 522, 138, 535, 192, (globalTime * 0.7) % 1);
          const nh4Pos = quadBezier(355, 256, 320, 256, 286, 256, (globalTime * 0.7 + 0.5) % 1);
          drawMoleculePill(ctx, n2Pos.x, n2Pos.y, 'N₂', '#38bdf8');
          drawMoleculePill(ctx, nh4Pos.x, nh4Pos.y, 'NH₄⁺', '#4ade80');

          if (p1 > 0.2) {
            rt.registerHitbox({
              id: 'l15_s1_rhiz',
              infoKey: 'n_bacteria',
              name: { vi: 'Vi khuẩn cộng sinh Rhizobium cố định đạm', en: 'Rhizobium Nitrogen Fixation' },
              category: { vi: 'Cố định N₂', en: 'N₂ Fixation' },
              role: {
                vi: 'Chuyển hóa N₂ khí quyển thành NH₄⁺ trong nốt sần rễ cây họ Đậu — giải thích vì sao trồng luân canh cây họ Đậu giúp làm giàu đạm đất tự nhiên.',
                en: 'Fixes atmospheric N₂ into usable NH₄⁺ inside legume root nodules.',
              },
              x: 355,
              y: 194,
              w: 360,
              h: 120,
              r: 45,
              shape: 'rect',
            });
          }
        }
      }
    }

    // =========================================================================
    // STAGE 2: INTUITIVE CLOSED-LOOP ARROWS (ATMOSPHERE ⇄ BIOTA ⇄ SOIL/FOSSIL)
    // =========================================================================
    else if (stageIndex === 1) {
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;

      if (subStep === 2 && stageProgress > 0.65) {
        rt.emitMilestone(`l15_s2_loop_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(380, 120, isCrisis ? '#ef4444' : '#38bdf8', 18, 130);
        });
      }

      if (subStep === 2) {
        if (!isNitro) {
          // 3 Bottom Nodes (y: 174..258, h: 84) with clear horizontal gaps (50px!) for arrows
          const nodes = [
            {
              x: 32,
              y: 174,
              w: 198,
              h: 84,
              bg: isCrisis ? '#854d0e' : '#16a34a',
              bd: '#86efac',
              title: isCrisis ? txt(lang, '🪵 Rừng bị chặt phá', '🪵 Deforested Area') : txt(lang, '🌳 Rừng & Thực vật', '🌳 Forests & Plants'),
              sub: isCrisis ? txt(lang, 'Hút CO₂ giảm mạnh!', 'CO₂ uptake drops!') : txt(lang, 'Hấp thụ CO₂ quang hợp', 'Absorbs CO₂ via light'),
              key: 'producer',
            },
            {
              x: 280,
              y: 174,
              w: 200,
              h: 84,
              bg: '#1e293b',
              bd: '#f59e0b',
              title: txt(lang, '🦌🍄 Thú & SV Phân giải', '🦌🍄 Animals & Decay'),
              sub: txt(lang, 'Hô hấp & phân hủy xác', 'Respire & decay organics'),
              key: 'decomposer',
            },
            {
              x: 530,
              y: 174,
              w: 198,
              h: 84,
              bg: isCrisis ? '#dc2626' : '#334155',
              bd: isCrisis ? '#fecaca' : '#94a3b8',
              title: isCrisis ? txt(lang, '🏭 Đốt Than, Dầu mỏ!', '🏭 Burning Fossil Fuels!') : txt(lang, '⛽ Than, Dầu dưới đất', '⛽ Buried Fossil Fuels'),
              sub: isCrisis ? txt(lang, 'Xả CO₂ hóa thạch ồ ạt!', 'Surges locked CO₂!') : txt(lang, 'Carbon nằm yên lâu dài', 'Carbon stored safely'),
              key: 'fossil_fuel',
            },
          ];

          nodes.forEach((nd, i) => {
            ctx.save();
            ctx.fillStyle = nd.bg;
            ctx.strokeStyle = nd.bd;
            ctx.lineWidth = 2.2;
            drawRoundedRect(ctx, nd.x, nd.y, nd.w, nd.h, 13);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 11px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(nd.title, nd.x + nd.w / 2, nd.y + 32, nd.w - 14);
            ctx.fillStyle = '#f8fafc';
            ctx.font = '800 9.4px Nunito, Inter, sans-serif';
            ctx.fillText(nd.sub, nd.x + nd.w / 2, nd.y + 58, nd.w - 14);
            ctx.restore();

            rt.registerHitbox({
              id: `l15_s2_c_${i}`,
              infoKey: nd.key,
              name: { vi: nd.title, en: nd.title },
              category: { vi: 'Mắt xích Chu trình Carbon', en: 'Carbon Cycle Node' },
              role: { vi: nd.sub, en: nd.sub },
              x: nd.x,
              y: nd.y,
              w: nd.w,
              h: nd.h,
              r: 45,
              shape: 'rect',
            });
          });

          // Horizontal Arrows between Bottom Nodes!
          // 1 -> 2: Plant eaten by Animals / Dead leaves decayed
          drawArrowLine(ctx, 232, 216, 278, 216, '#eab308', 2.8);
          drawBadge(ctx, 223, 152, 64, 18, txt(lang, '2. Ăn/Xác', '2. Eat/Dead'), '#fef3c7', '#92400e', '#f59e0b');
          if (p2 > 0.05) {
            const p12 = 246 + ((globalTime * 0.9) % 1) * 18;
            drawMoleculePill(ctx, p12, 216, 'C', '#fde047');
          }

          // 2 -> 3: Long-term fossil burial
          drawArrowLine(ctx, 482, 216, 528, 216, '#94a3b8', 2.2, true);
          drawBadge(ctx, 473, 152, 64, 18, txt(lang, 'Chôn vùi', 'Buried'), '#f1f5f9', '#334155', '#94a3b8');

          // Vertical Sky <-> Node Arrows with explicit Labels!
          // A. Sky -> Forest (Quang hợp hút CO2)
          drawArrowLine(ctx, 132, 84, 132, 172, isCrisis ? '#f97316' : '#16a34a', isCrisis ? 1.8 : 3.6, isCrisis);
          drawBadge(
            ctx,
            56,
            104,
            152,
            20,
            isCrisis ? txt(lang, '1. Hút CO₂ rất yếu!', '1. Weak uptake!') : txt(lang, '1. Quang hợp hút CO₂', '1. Photosynthesis IN'),
            '#ffffff',
            isCrisis ? '#c2410c' : '#15803d',
            isCrisis ? '#f97316' : '#16a34a'
          );
          if (p2 > 0.05) {
            const yDown = 88 + ((globalTime * 56) % 78);
            drawMoleculePill(ctx, 132, yDown, 'CO₂', '#4ade80');
          }

          // B. Animals & Decay -> Sky (Hô hấp & Phân giải trả CO2)
          drawArrowLine(ctx, 380, 172, 380, 84, '#f59e0b', 3.0);
          drawBadge(
            ctx,
            302,
            104,
            156,
            20,
            txt(lang, '3. Hô hấp & Phân giải trả CO₂', '3. Respiration & Decay OUT'),
            '#fffbeb',
            '#b45309',
            '#f59e0b'
          );
          if (p2 > 0.05) {
            const yUp = 168 - ((globalTime * 54 + 18) % 78);
            drawMoleculePill(ctx, 380, yUp, 'CO₂', '#fbbf24');
          }

          // C. Fossil Fuel -> Sky (Locked vs Crisis surge scaled continuously with fossilRate!)
          if (isCrisis) {
            const surgeW = 2.0 + emitFrac * 5.8;
            drawArrowLine(ctx, 628, 172, 628, 84, '#ef4444', surgeW);
            drawBadge(
              ctx,
              548,
              104,
              160,
              20,
              txt(lang, `4. Đốt than/dầu: +${emitRate} GtC/năm`, `4. Fossil Surge: +${emitRate} GtC/yr`),
              '#fef2f2',
              '#dc2626',
              '#ef4444'
            );
            if (p2 > 0.05) {
              const pillCount = Math.max(1, Math.min(9, Math.round(1 + emitFrac * 8)));
              const riseSpeed = 48 + emitFrac * 66;
              for (let f = 0; f < pillCount; f++) {
                const lane = (f % 3) - 1;
                const ySurge = 170 - ((globalTime * riseSpeed + f * (80 / pillCount)) % 82);
                drawMoleculePill(ctx, 628 + lane * 20, ySurge, 'CO₂', '#ef4444', '#ffffff');
              }
            }
          } else {
            drawArrowLine(ctx, 628, 172, 628, 88, '#94a3b8', 1.6, true);
            drawBadge(
              ctx,
              558,
              104,
              140,
              20,
              txt(lang, '🔒 Không đốt (Ổn định)', '🔒 Locked underground'),
              '#f1f5f9',
              '#475569',
              '#94a3b8'
            );
          }

          // Explicit Stage 2 Conclusion Strip
          drawConclusionBar(
            ctx,
            24,
            268,
            width - 48,
            62,
            isCrisis ? '#dc2626' : '#15803d',
            isCrisis ? '#fef2f2' : '#f0fdf4',
            isCrisis
              ? txt(lang, '📌 KẾT LUẬN GĐ 2: MẤT CÂN BẰNG NGHIÊM TRỌNG (THẢI >> HÚT)!', '📌 STAGE 2 CONCLUSION: SEVERE IMBALANCE (OUT >> IN)!')
              : txt(lang, '📌 KẾT LUẬN GĐ 2: CHU TRÌNH CARBON TUẦN HOÀN CÂN BẰNG (HÚT ≈ THẢI)!', '📌 STAGE 2 CONCLUSION: BALANCED CARBON CYCLE (IN ≈ OUT)!'),
            isCrisis
              ? txt(
                  lang,
                  'Phá rừng làm mất bể hút (mũi tên 1 nhỏ lại), đốt than/dầu bơm CO₂ vọt lên trời (mũi tên 4) → Gây Hiệu ứng nhà kính ở GĐ 3!',
                  'Deforestation shrinks uptake (Arrow 1) while fossil burning surges CO₂ (Arrow 4) → Driving Greenhouse warming in Stage 3!'
                )
              : txt(
                  lang,
                  'Lượng CO₂ cây xanh hấp thụ (mũi tên 1) bù đắp vừa đủ lượng CO₂ trả về từ hô hấp & phân giải (mũi tên 3), giữ khí hậu ổn định!',
                  'CO₂ absorbed by plants (Arrow 1) matches CO₂ returned by respiration & decay (Arrow 3), keeping Earth’s climate stable!'
                )
          );
        } else {
          // NITROGEN CYCLE STAGE 2: ACCURATE 4-STEP SKY ⇄ SOIL ⇄ BIOTA LOOP!
          const nodes = [
            {
              x: 30,
              y: 174,
              w: 204,
              h: 84,
              bg: '#4c1d95',
              bd: '#c4b5fd',
              title: txt(lang, '🦠 VK Cố định đạm & Nitrate hóa', '🦠 Fixation & Nitrifying Bacteria'),
              sub: txt(lang, 'Chuyển N₂ & xác → NH₄⁺ → NO₃⁻', 'Converts N₂ & waste → NH₄⁺ → NO₃⁻'),
              key: 'n_bacteria',
            },
            {
              x: 280,
              y: 174,
              w: 200,
              h: 84,
              bg: '#16a34a',
              bd: '#86efac',
              title: txt(lang, '🌱 Thực vật → 🦌 Động vật', '🌱 Plants → 🦌 Animals'),
              sub: txt(lang, 'Rễ hút NO₃⁻/NH₄⁺ tạo Protein', 'Roots absorb NO₃⁻/NH₄⁺ for Protein'),
              key: 'producer',
            },
            {
              x: 526,
              y: 174,
              w: 204,
              h: 84,
              bg: '#ea580c',
              bd: '#fed7aa',
              title: txt(lang, '🔄 VK Ammonium & Phản nitrate hóa', '🔄 Decay & Denitrifying Bacteria'),
              sub: txt(lang, 'Xác → NH₄⁺ / NO₃⁻ → Trả N₂ về trời!', 'Decay → NH₄⁺ / NO₃⁻ → Returns N₂!'),
              key: 'decomposer',
            },
          ];

          nodes.forEach((nd, i) => {
            ctx.save();
            ctx.fillStyle = nd.bg;
            ctx.strokeStyle = nd.bd;
            ctx.lineWidth = 2.2;
            drawRoundedRect(ctx, nd.x, nd.y, nd.w, nd.h, 13);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 10.6px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(nd.title, nd.x + nd.w / 2, nd.y + 32, nd.w - 14);
            ctx.fillStyle = '#f8fafc';
            ctx.font = '800 9.1px Nunito, Inter, sans-serif';
            ctx.fillText(nd.sub, nd.x + nd.w / 2, nd.y + 58, nd.w - 14);
            ctx.restore();

            rt.registerHitbox({
              id: `l15_s2_n_${i}`,
              infoKey: nd.key,
              name: { vi: nd.title, en: nd.title },
              category: { vi: 'Mắt xích Chu trình Nitrogen', en: 'Nitrogen Cycle Node' },
              role: { vi: nd.sub, en: nd.sub },
              x: nd.x,
              y: nd.y,
              w: nd.w,
              h: nd.h,
              r: 45,
              shape: 'rect',
            });
          });

          // 1. Sky -> Left Node: N2 Fixation DOWN
          drawArrowLine(ctx, 132, 84, 132, 172, '#38bdf8', 3.2);
          drawBadge(ctx, 56, 104, 152, 20, txt(lang, '1. Cố định N₂ → NH₄⁺', '1. Fix N₂ → NH₄⁺'), '#f0f9ff', '#0369a1', '#0284c7');
          if (p2 > 0.05) {
            const yDown = 88 + ((globalTime * 56) % 78);
            drawMoleculePill(ctx, 132, yDown, 'N₂', '#38bdf8');
          }

          // Center note showing plants do NOT absorb N2 directly
          drawBadge(ctx, 294, 104, 172, 20, txt(lang, '✕ Cây KHÔNG hút trực tiếp N₂!', '✕ Plants CANNOT absorb N₂!'), '#fef2f2', '#dc2626', '#fca5a5');

          // 2. Left Node -> Center Node: Roots absorb NO3- / NH4+
          drawArrowLine(ctx, 236, 216, 278, 216, '#16a34a', 3.0);
          drawBadge(ctx, 223, 152, 68, 18, txt(lang, '2. Hút NO₃⁻', '2. NO₃⁻ IN'), '#dcfce7', '#15803d', '#16a34a');
          if (p2 > 0.05) {
            const x12 = 248 + ((globalTime * 0.9) % 1) * 16;
            drawMoleculePill(ctx, x12, 216, 'NO₃⁻', '#4ade80');
          }

          // 3. Center Node -> Right Node: Dead matter & waste -> Soil bacteria
          drawArrowLine(ctx, 482, 216, 524, 216, '#8b5cf6', 2.8);
          drawBadge(ctx, 469, 152, 68, 18, txt(lang, '3. Xác/Thải', '3. Decay'), '#f5f3ff', '#6d28d9', '#8b5cf6');
          if (p2 > 0.05) {
            const x23 = 494 + ((globalTime * 0.9 + 0.4) % 1) * 16;
            drawMoleculePill(ctx, x23, 216, 'NH₄⁺', '#c4b5fd');
          }

          // 4. Right Node -> Sky: Denitrification returns N2 UP!
          drawArrowLine(ctx, 628, 172, 628, 84, '#f97316', 3.2);
          drawBadge(ctx, 548, 104, 160, 20, txt(lang, '4. Phản nitrate trả N₂', '4. Denitrify → N₂ UP'), '#fff7ed', '#c2410c', '#ea580c');
          if (p2 > 0.05) {
            const yUp = 168 - ((globalTime * 56 + 24) % 78);
            drawMoleculePill(ctx, 628, yUp, 'N₂', '#fdba74');
          }

          // Explicit Stage 2 Conclusion Strip for Nitrogen
          drawConclusionBar(
            ctx,
            24,
            268,
            width - 48,
            62,
            '#0369a1',
            '#f0f9ff',
            txt(lang, '📌 KẾT LUẬN GĐ 2: CHU TRÌNH NITROGEN KHÉP KÍN NHỜ 3 NHÓM VI KHUẨN ĐẤT!', '📌 STAGE 2 CONCLUSION: CLOSED NITROGEN LOOP VIA SOIL BACTERIA!'),
            txt(
              lang,
              'N₂ từ trời → VK Cố định đạm (1) → Cây hút NO₃⁻/NH₄⁺ (2) → Xác chết (3) → VK Phản nitrate hóa trả lại N₂ về trời (4) | Sang GĐ 3 xem tác hại thừa đạm!',
              'Air N₂ → Fixation (1) → Plants absorb NO₃⁻ (2) → Decay (3) → Denitrification returns N₂ (4) | Stage 3 shows excess fertilizer impact!'
            )
          );
        }
      }
    }

    // =========================================================================
    // STAGE 3: BIOSPHERE CONSEQUENCES (GREENHOUSE / EUTROPHICATION) & SOLUTIONS
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const pop = subStep === 2 ? easeOutBack(Math.min(1, p3 / 0.5)) : 0;

      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l15_s3_end_${sc}`, () => {
          rt.sfx.complete();
          rt.spawnParticles(540, 175, isCrisis ? '#ef4444' : '#22c55e', 20, 140);
        });
      }

      if (subStep === 2) {
        // Left Panel: Problem / Phenomenon + Explicit Conclusion
        ctx.save();
        ctx.fillStyle = isCrisis ? '#fef2f2' : isNitro ? '#eff6ff' : '#f0fdf4';
        ctx.strokeStyle = isCrisis ? '#ef4444' : isNitro ? '#0284c7' : '#16a34a';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, 24, 44, 346, 286, 15);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isCrisis ? '#b91c1c' : isNitro ? '#0369a1' : '#15803d';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          isCrisis
            ? txt(lang, '🌡️ HIỆU ỨNG NHÀ KÍNH (+2.5°C)', '🌡️ GREENHOUSE WARMING (+2.5°C)')
            : isNitro
            ? txt(lang, '🌊 PHÚ DƯỠNG HÓA DO DƯ PHÂN ĐẠM', '🌊 NITROGEN EUTROPHICATION')
            : txt(lang, '⚖️ CÂN BẰNG SINH QUYỂN TỰ NHIÊN', '⚖️ NATURAL BIOSPHERE BALANCE'),
          197,
          66
        );

        if (isCrisis || !isNitro) {
          ctx.fillStyle = '#e2e8f0';
          drawRoundedRect(ctx, 64, 90, 266, 26, 10);
          ctx.fill();
          ctx.fillStyle = isCrisis ? '#ef4444' : '#22c55e';
          drawRoundedRect(ctx, 64, 90, (isCrisis ? 248 : 118) * Math.max(0.2, p3), 26, 10);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.fillText(
            isCrisis ? txt(lang, 'Nồng độ CO₂ quá tải → Giữ nhiệt Trái Đất!', 'CO₂ Overload → Trapping Earth Heat!') : txt(lang, 'CO₂ ổn định (~0,04%)', 'CO₂ Steady (~0.04%)'),
            197,
            136
          );
          ctx.fillStyle = '#475569';
          ctx.font = '800 9.6px Nunito, Inter, sans-serif';
          ctx.fillText(
            isCrisis ? txt(lang, '→ Băng tan, nước biển dâng, thời tiết cực đoan', '→ Melting ice, rising seas & extreme storms') : txt(lang, '→ Nhiệt độ ôn hòa duy trì sự sống Trái Đất', '→ Stable climate sustaining biodiversity'),
            197,
            162
          );
        } else {
          ctx.fillStyle = p3 > 0.4 ? '#15803d' : '#38bdf8';
          drawRoundedRect(ctx, 50, 86, 294, 86, 12);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 10.2px Nunito, Inter, sans-serif';
          ctx.fillText(txt(lang, 'Dư NO₃⁻ / NH₄⁺ rửa trôi → Tảo nở hoa dày đặc', 'Excess NO₃⁻ runoff → Dense Algal Bloom'), 197, 118);
          ctx.fillStyle = '#fef08a';
          ctx.fillText(txt(lang, '→ Tảo chết, VK phân hủy hút hết O₂ → Cá chết!', '→ Algal decay depletes dissolved O₂ → Fish die!'), 197, 146);
        }

        drawConclusionBar(
          ctx,
          36,
          248,
          322,
          68,
          isCrisis ? '#dc2626' : isNitro ? '#0284c7' : '#15803d',
          '#ffffff',
          txt(lang, '📌 KẾT LUẬN HIỆN TƯỢNG', '📌 PHENOMENON CONCLUSION'),
          isNitro
            ? txt(lang, 'Bón thừa phân đạm làm đảo lộn chu trình Nitrogen ở ao hồ!', 'Excess nitrogen fertilizer disrupts aquatic N balance!')
            : isCrisis
            ? txt(lang, 'Đốt hóa thạch + Phá rừng làm tăng CO₂ gây nóng toàn cầu!', 'Fossil fuels + Deforestation drive global warming!')
            : txt(lang, 'Tốc độ Quang hợp = Hô hấp giữ Sinh quyển ổn định!', 'Photosynthesis = Respiration keeps Biosphere stable!')
        );
        ctx.restore();

        // Right Panel: Sustainable Solutions!
        if (pop > 0.02) {
          ctx.save();
          ctx.translate(561, 187);
          ctx.scale(pop, pop);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 2.4;
          drawRoundedRect(ctx, -173, -143, 346, 286, 15);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#4ade80';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(txt(lang, '✓ GIẢI PHÁP KHÔI PHỤC CÂN BẰNG', '✓ SUSTAINABLE SOLUTIONS'), 0, -114);

          const solLines = isNitro
            ? [
                txt(lang, '1. Trồng luân canh cây họ Đậu (Rhizobium)', '1. Rotate crops with Legumes (Rhizobium)'),
                txt(lang, '2. Bón phân đạm vừa đủ, đúng thời điểm', '2. Apply nitrogen fertilizer precisely'),
                txt(lang, '3. Xử lý nước thải nông nghiệp trước xả', '3. Treat agricultural runoff before discharge'),
              ]
            : [
                txt(lang, '1. Bảo vệ & Trồng mới rừng tự nhiên', '1. Protect & reforest natural woodlands'),
                txt(lang, '2. Chuyển sang điện mặt trời, điện gió', '2. Transition to solar & wind renewables'),
                txt(lang, '3. Giảm đốt than đá, dầu mỏ & rác thải', '3. Cut fossil fuel combustion & waste'),
              ];
          ctx.fillStyle = '#f8fafc';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          solLines.forEach((ln, idx) => ctx.fillText(ln, -152, -62 + idx * 42));

          drawBadge(
            ctx,
            -152,
            72,
            304,
            42,
            txt(lang, '📌 KẾT LUẬN: Phục hồi vòng tuần hoàn tự nhiên!', '📌 CONCLUSION: Restore natural cycle balance!'),
            '#14532d',
            '#86efac',
            '#22c55e'
          );
          ctx.restore();
        }

        rt.registerHitbox({
          id: 'l15_s3_all',
          infoKey: isNitro ? 'n_bacteria' : 'co2_atm',
          name: {
            vi: isNitro ? 'Hiện tượng Phú dưỡng hóa & Giải pháp Đạm' : 'Hiệu ứng nhà kính & Cân bằng Carbon',
            en: 'Biosphere Impact & Solutions',
          },
          category: { vi: 'Ứng dụng Sinh quyển', en: 'Biosphere Health' },
          role: {
            vi: isNitro
              ? 'Dư thừa đạm rửa trôi làm tảo nở hoa rồi chết gây cạn kiệt O₂ dưới nước; giải pháp là tận dụng vi khuẩn cố định đạm cây họ Đậu.'
              : 'Đốt nhiên liệu hóa thạch và phá rừng làm tăng CO₂ gây nóng lên toàn cầu; trồng rừng và năng lượng sạch giúp cân bằng lại chu trình.',
            en: 'Explains how human disruptions destabilize biogeochemical cycles and how to restore balance.',
          },
          x: 24,
          y: 44,
          w: 710,
          h: 286,
          r: 60,
          shape: 'rect',
        });
      }
    }

    // Bottom Rule Strip
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 24, 340, width - 48, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 10.2px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      isNitro
        ? txt(
            lang,
            '🎯 Chu trình Nitrogen: N₂ → VK Rhizobium (NH₄⁺/NO₃⁻) → Cây & ĐV → VK Phản nitrate hóa trả lại N₂ (Dư đạm → Phú dưỡng!)',
            '🎯 Nitrogen Cycle: N₂ → Rhizobium (NH₄⁺/NO₃⁻) → Biota → Denitrification returns N₂ (Excess runoff → Eutrophication!)'
          )
        : txt(
            lang,
            '🎯 Chu trình Carbon: Quang hợp hút CO₂ ⇄ Hô hấp & Phân giải trả CO₂ (Phá rừng + Đốt hóa thạch → Hiệu ứng nhà kính!)',
            '🎯 Carbon Cycle: Photosynthesis CO₂ IN ⇄ Respiration/Decay CO₂ OUT (Deforestation + Fossil Fuels → Warming!)'
          ),
      width / 2,
      354,
      width - 64
    );
    ctx.restore();
  },
};

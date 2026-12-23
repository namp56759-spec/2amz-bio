import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

type RestoreVariant = 'mangrove' | 'mining_soil' | 'biodiversity';

export const SIM_LESSON_16: SimLessonModule = {
  namespace: 'SIM_LESSON_16',
  simType: 'restoration_conservation',
  title: {
    vi: '🛡️ Bài 16: Sinh thái học Phục hồi & Bảo tồn (60fps)',
    en: '🛡️ Lesson 16: Restoration Ecology & Conservation (60fps)',
  },
  variantLabel: { vi: 'Chọn bài toán Phục hồi / Bảo tồn:', en: 'Restoration Case:' },
  variants: [
    { id: 'mangrove', label: { vi: '🌴 Phục hồi Rừng ngập mặn (Chống sạt lở ĐBSCL)', en: '🌴 Mangrove Coastal Restoration' }, color: '#16a34a' },
    { id: 'mining_soil', label: { vi: '⛏️ Phục hồi Đất mỏ (Xử lý sinh học & Cây tiên phong)', en: '⛏️ Mine Bioremediation' }, color: '#d97706' },
    { id: 'biodiversity', label: { vi: '🦌 Bảo tồn ĐDSH (Nguyên vị / Chuyển vị & Loài ngoại lai)', en: '🦌 Biodiversity Conservation' }, color: '#0284c7' },
  ],
  stages: [
    {
      id: 'l16_s1',
      title: {
        vi: 'Giai đoạn 1: Đánh giá Hệ sinh thái Suy thoái & Nguyên nhân đe dọa',
        en: 'Stage 1: Assessing Degraded Ecosystem & Threat Drivers',
      },
      prepPrompt: {
        vi: 'Chọn kịch bản phía trên rồi kéo Thiết bị Khảo sát Sinh thái vào khung để đo mức độ suy thoái ban đầu.',
        en: 'Pick a case above and drag Ecological Survey into the zone to measure baseline degradation.',
      },
      animPrompt: {
        vi: 'Quan sát mức Sức khỏe Hệ sinh thái xuống thấp (~20–25/100) do sóng xói lở bờ biển, đất mỏ nhiễm kim loại nặng hoặc loài ngoại lai lấn át loài bản địa!',
        en: 'Observe low Ecosystem Health (~20–25/100) from coastal erosion, heavy-metal mine soil, or invasive species competition!',
      },
      summaryTitle: {
        vi: 'Đã chẩn đoán đúng điểm nghẽn suy thoái của Hệ sinh thái!',
        en: 'Ecosystem Degradation Drivers Diagnosed!',
      },
      summaryDesc: {
        vi: 'Chẩn đoán đúng nguyên nhân (xói lở, độc tố đất hay loài xâm hại) là bước đầu tiên của sinh thái học phục hồi.',
        en: 'Pinpointing exact stressors guides effective ecological restoration.',
      },
      durationSec: 4.2,
      trayItems: [
        {
          id: 'eco_audit',
          icon: '🔍',
          name: { vi: 'Khảo sát Hiện trạng Suy thoái', en: 'Audit Degraded Baseline' },
          roleBadge: { vi: 'Đo chỉ số sức khỏe', en: 'Health Baseline' },
          desc: {
            vi: 'Đánh giá mức tổn thương của sinh cảnh và quần xã trước khi can thiệp phục hồi.',
            en: 'Measures habitat and community damage before restoration.',
          },
          color: '#ef4444',
        },
      ],
      dropZones: [
        {
          id: 'l16_s1_zone',
          x: 185,
          y: 100,
          w: 390,
          h: 145,
          label: { vi: 'Thả Khảo sát Hiện trạng Suy thoái tại đây', en: 'Drop Ecological Survey here' },
          accentColor: '#ef4444',
        },
      ],
    },
    {
      id: 'l16_s2',
      title: {
        vi: 'Giai đoạn 2: Triển khai Biện pháp Phục hồi Sinh học & Bảo tồn',
        en: 'Stage 2: Executing Biological Restoration & Conservation',
      },
      prepPrompt: {
        vi: 'Kéo Giải pháp Phục hồi / Bảo tồn vào giữa để xem rễ đước chắn sóng, xử lý sinh học hay vườn quốc gia bảo vệ loài!',
        en: 'Drag Restoration Action into the center to watch mangrove wave buffering, bioremediation, or protected reserves!',
      },
      animPrompt: {
        vi: 'Theo dõi tác động trực tiếp: rễ cây đước giữ phù sa làm êm sóng; vi sinh vật & cây tiên phong hút kim loại nặng; bảo tồn nguyên vị + kiểm soát loài ngoại lai!',
        en: 'Watch live recovery: mangrove roots calm waves; microbes detoxify mine soil; in-situ parks protect natives from invasives!',
      },
      summaryTitle: {
        vi: 'Hệ sinh thái đã qua điểm bùng phát — Bắt đầu tự phục hồi!',
        en: 'Ecosystem Crossed Recovery Threshold!',
      },
      summaryDesc: {
        vi: 'Các giải pháp sinh học vừa xử lý tác nhân gây hại vừa tạo sinh cảnh mới cho quần xã quay trở lại.',
        en: 'Biological interventions remove stressors and rebuild habitat complexity.',
      },
      durationSec: 4.8,
      trayItems: [
        {
          id: 'eco_restore',
          icon: '🌱',
          name: { vi: 'Can thiệp Phục hồi & Bảo tồn', en: 'Apply Restoration & Conservation' },
          roleBadge: { vi: 'Tác động sinh thái', en: 'Active Recovery' },
          desc: {
            vi: 'Trồng rừng ngập mặn, xử lý sinh học đất mỏ hoặc thiết lập bảo tồn nguyên vị & chuyển vị.',
            en: 'Deploys mangrove planting, bioremediation, or in-situ & ex-situ conservation.',
          },
          color: '#16a34a',
        },
      ],
      dropZones: [
        {
          id: 'l16_s2_zone',
          x: 185,
          y: 100,
          w: 390,
          h: 145,
          label: { vi: 'Thả Giải pháp Phục hồi & Bảo tồn tại đây', en: 'Drop Restoration Action here' },
          accentColor: '#16a34a',
        },
      ],
    },
    {
      id: 'l16_s3',
      title: {
        vi: 'Giai đoạn 3: Sức khỏe Hệ sinh thái 95/100 & Nguyên tắc Phát triển Bền vững',
        en: 'Stage 3: Restored Ecosystem (95/100) & Sustainable Development',
      },
      prepPrompt: {
        vi: 'Kéo Cân bằng Phát triển Bền vững vào khung để kiểm chứng quy tắc Khai thác ≤ Tốc độ tự phục hồi.',
        en: 'Drag Sustainable Balance below to verify Extraction ≤ Ecosystem Regeneration Rate.',
      },
      animPrompt: {
        vi: 'Khi tốc độ khai thác tài nguyên tái sinh ≤ tốc độ phục hồi tự nhiên (kết hợp sinh kế Tôm–Rừng), hệ sinh thái duy trì bền vững cho thế hệ tương lai!',
        en: 'When renewable harvest ≤ natural regeneration (e.g., Mangrove-Shrimp livelihoods), ecosystems thrive for future generations!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Phục hồi & Bảo tồn Đa dạng sinh học!',
        en: 'Restoration & Conservation Simulation Complete!',
      },
      summaryDesc: {
        vi: 'Bấm Tạm dừng để chạm vào từng biện pháp (Rừng ngập mặn, Bảo tồn nguyên vị/chuyển vị, Cân bằng bền vững) xem chi tiết.',
        en: 'Pause anytime and click any element to inspect details.',
      },
      durationSec: 4.6,
      trayItems: [
        {
          id: 'eco_sustain',
          icon: '⚖️',
          name: { vi: 'Nguyên tắc Phát triển Bền vững', en: 'Sustainable Development Principle' },
          roleBadge: { vi: 'Khai thác ≤ Phục hồi', en: 'Harvest ≤ Recovery' },
          desc: {
            vi: 'Đo sức khỏe hệ sinh thái đạt chuẩn (95/100) cùng cân bằng giữa kinh tế cộng đồng và bảo tồn.',
            en: 'Demonstrates 95/100 ecosystem health balancing community livelihoods and conservation.',
          },
          color: '#0284c7',
        },
      ],
      dropZones: [
        {
          id: 'l16_s3_zone',
          x: 155,
          y: 105,
          w: 450,
          h: 165,
          label: { vi: 'Thả Nguyên tắc Phát triển Bền vững tại đây', en: 'Drop Sustainable Principle here' },
          accentColor: '#0284c7',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (_w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'Đước', col: '#16a34a', fg: '#ffffff', key: 'mangrove' },
      { lbl: 'Nguyên vị', col: '#0284c7', fg: '#ffffff', key: 'biodiversity' },
      { lbl: 'Chuyển vị', col: '#8b5cf6', fg: '#ffffff', key: 'biodiversity' },
      { lbl: 'Bioremed', col: '#d97706', fg: '#ffffff', key: 'sustainable' },
      { lbl: 'Bền vững', col: '#10b981', fg: '#ffffff', key: 'sustainable' },
    ];
    return items.map((it, i) => ({
      id: `l16_brown_${i}`,
      x: 75 + i * 150,
      y: i % 2 === 0 ? 22 : h - 22,
      vx: (i % 2 === 0 ? 1 : -1) * 13,
      vy: (i % 2 === 0 ? 1 : -1) * 6,
      label: it.lbl,
      color: it.col,
      textColor: it.fg,
      radius: 13,
      phase: i * 1.15,
      infoKey: it.key,
      inspectName: {
        vi:
          it.lbl === 'Đước'
            ? 'Rừng ngập mặn ven biển (Đước, Mắm, Bần)'
            : it.lbl === 'Nguyên vị'
            ? 'Bảo tồn Nguyên vị (In-situ)'
            : it.lbl === 'Chuyển vị'
            ? 'Bảo tồn Chuyển vị (Ex-situ)'
            : it.lbl === 'Bioremed'
            ? 'Xử lý sinh học (Bioremediation)'
            : 'Phát triển bền vững',
        en: it.lbl,
      },
      inspectCategory: { vi: 'Phục hồi & Bảo tồn', en: 'Restoration & Conservation' },
      inspectRole: {
        vi:
          it.lbl === 'Đước'
            ? 'Hệ rễ chằng chịt chắn sóng, giữ phù sa chống sạt lở bờ biển và làm vườn ươm thủy sản.'
            : it.lbl === 'Nguyên vị'
            ? 'Bảo vệ loài ngay trong chính sinh cảnh tự nhiên của chúng (Vườn quốc gia Cúc Phương, Cần Giờ).'
            : it.lbl === 'Chuyển vị'
            ? 'Di dời cá thể/mẫu vật quý hiếm ra khỏi nơi nguy cấp vào Vườn thú, Vườn thực vật hoặc Ngân hàng hạt giống.'
            : it.lbl === 'Bioremed'
            ? 'Dùng vi sinh vật và thực vật hấp thụ/phân giải chất độc, kim loại nặng ở đất mỏ suy thoái.'
            : 'Khai thác tài nguyên tái sinh ≤ Tốc độ tự phục hồi để đảm bảo quyền lợi cho các thế hệ tương lai.',
        en: 'Core ecological strategy for ecosystem recovery and biodiversity conservation.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, globalTime, mode, params } = rt;
    const sc: RestoreVariant =
      variantId === 'mining_soil' ? 'mining_soil' : variantId === 'biodiversity' ? 'biodiversity' : 'mangrove';

    // Top Ecosystem Health Gauge (shared visual progress across all 3 stages!)
    const baseScore =
      stageIndex === 0
        ? 25
        : stageIndex === 1
        ? subStep === 2
          ? Math.round(25 + 48 * easeInOutCubic(stageProgress))
          : 25
        : subStep === 2
        ? Math.round(73 + 23 * easeInOutCubic(stageProgress))
        : 73;
    const hasRates =
      mode === 'formula' && typeof params?.harvestRate === 'number' && typeof params?.regenRate === 'number';
    const harvVal = hasRates ? (params.harvestRate as number) : 4;
    const regVal = hasRates ? (params.regenRate as number) : 6;
    const score = hasRates
      ? Math.max(12, Math.min(98, Math.round(baseScore + (regVal - harvVal) * 7)))
      : baseScore;

    ctx.save();
    ctx.fillStyle = '#0f172a';
    drawRoundedRect(ctx, 26, 12, width - 52, 30, 9);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 10.5px Nunito, Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`SỨC KHỎE HỆ SINH THÁI: ${score}/100`, 42, 27);

    ctx.fillStyle = '#1e293b';
    drawRoundedRect(ctx, 275, 19, 442, 16, 6);
    ctx.fill();
    ctx.fillStyle = score >= 75 ? '#22c55e' : score >= 50 ? '#eab308' : '#ef4444';
    drawRoundedRect(ctx, 275, 19, Math.max(10, (442 * score) / 100), 16, 6);
    ctx.fill();
    ctx.restore();

    // =========================================================================
    // STAGE 1: DEGRADED ECOSYSTEM DIAGNOSTIC
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;

      if (subStep === 2 && stageProgress > 0.55) {
        rt.emitMilestone(`l16_s1_deg_${sc}`, () => {
          rt.sfx.snap();
          rt.spawnParticles(380, 180, '#ef4444', 16, 120);
        });
      }

      if (subStep === 2) {
        ctx.save();
        ctx.fillStyle = '#fef2f2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, 26, 54, width - 52, 268, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#b91c1c';
        ctx.font = '900 13px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          sc === 'mangrove'
            ? '⚠️ BỜ BIỂN TRỐNG TRƠ: Sóng đánh gây sạt lở & Xâm nhập mặn!'
            : sc === 'mining_soil'
            ? '⚠️ ĐẤT MỎ KHAI THÁC LỘ THIÊN: Trơ sỏi đá & Nhiễm kim loại nặng!'
            : '⚠️ LOÀI NGOẠI LAI XÂM HẠI & MẤT SINH CẢNH BẢN ĐỊA!',
          width / 2,
          84
        );

        if (sc === 'mangrove') {
          // Bare eroded shore + crashing animated waves (scaled by harvestRate)
          ctx.fillStyle = '#92400e';
          drawRoundedRect(ctx, 48, 152, 230, 130, 10);
          ctx.fill();
          ctx.fillStyle = '#0284c7';
          const waveAmp = hasRates ? 6 + harvVal * 2.2 : 14;
          const waveShift = Math.sin(globalTime * (3.5 + (hasRates ? harvVal * 0.4 : 1.5))) * waveAmp * p1;
          drawRoundedRect(ctx, 286 + waveShift, 168, 420 - waveShift, 114, 10);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.fillText('🌊 Sóng lớn đánh thẳng vào bờ không có đai rừng chắn!', 490, 224);
          ctx.fillStyle = '#fde68a';
          ctx.fillText('Đất sạt lở → Độ mặn tăng cao', 163, 218);
        } else if (sc === 'mining_soil') {
          // Bare rocks + red heavy metal dots (scaled by harvestRate)
          ctx.fillStyle = '#78716c';
          drawRoundedRect(ctx, 64, 154, width - 128, 128, 12);
          ctx.fill();
          const toxinCount = hasRates ? Math.max(2, Math.min(12, Math.round(2 + harvVal))) : 8;
          const toxinStep = (width - 200) / Math.max(1, toxinCount - 1);
          for (let m = 0; m < toxinCount; m++) {
            const mx = toxinCount === 1 ? width / 2 : 100 + m * toxinStep;
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(mx, 210 + Math.sin(globalTime * 3 + m) * 12, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 8px Nunito, Inter, sans-serif';
            ctx.fillText(m % 2 === 0 ? 'Pb²⁺' : 'Cd²⁺', mx, 213);
          }
          ctx.fillStyle = '#fef2f2';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.fillText('Đất nghèo mùn, pH bất lợi, chứa độc tố kim loại nặng', width / 2, 178);
        } else {
          // Invasive species crowding out natives (scaled by harvestRate)
          ctx.fillStyle = '#fee2e2';
          drawRoundedRect(ctx, 64, 124, 632, 164, 14);
          ctx.fill();
          const invCount = hasRates
            ? Math.max(1, Math.min(10, Math.round(1 + harvVal * 0.9)))
            : Math.max(2, Math.round(2 + 5 * p1));
          const invStep = Math.min(76, 540 / Math.max(1, invCount - 1));
          const invStart = width / 2 - (invStep * (invCount - 1)) / 2;
          for (let i = 0; i < invCount; i++) {
            const ix = invCount === 1 ? width / 2 : invStart + i * invStep;
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(ix, 198 + Math.sin(globalTime * 4 + i) * 8, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 8px Nunito, Inter, sans-serif';
            ctx.fillText('Ngoại lai', ix, 201);
          }
          ctx.fillStyle = '#7f1d1d';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.fillText('Ốc bươu vàng / Rùa tai đỏ không có thiên địch → Lấn át loài bản địa!', width / 2, 258);
        }
        ctx.restore();

        rt.registerHitbox({
          id: 'l16_s1_diag',
          infoKey: sc === 'mangrove' ? 'mangrove' : sc === 'biodiversity' ? 'biodiversity' : 'sustainable',
          name: { vi: 'Hiện trạng Hệ sinh thái bị suy thoái', en: 'Degraded Ecosystem Baseline' },
          category: { vi: 'Chẩn đoán suy thoái', en: 'Stress Assessment' },
          role: {
            vi: 'Nếu không phục hồi kịp thời, mất sinh cảnh và loài xâm hại sẽ gây sụp đổ đa dạng sinh học vĩnh viễn.',
            en: 'Without timely restoration, habitat loss and stressors collapse biodiversity.',
          },
          x: 26,
          y: 54,
          w: width - 52,
          h: 268,
          r: 60,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 2: ACTIVE RESTORATION & CONSERVATION INTERVENTION
    // =========================================================================
    else if (stageIndex === 1) {
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;

      if (subStep === 2 && stageProgress > 0.65) {
        rt.emitMilestone(`l16_s2_fix_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(380, 180, '#22c55e', 20, 140);
        });
      }

      if (subStep === 2) {
        ctx.save();
        ctx.fillStyle = '#f0fdf4';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, 26, 54, width - 52, 268, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#15803d';
        ctx.font = '900 12.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          sc === 'mangrove'
            ? '🌴 CAN THIỆP: Trồng đai Rừng ngập mặn (Đước, Mắm, Bần) chắn sóng!'
            : sc === 'mining_soil'
            ? '🌱 CAN THIỆP: Xử lý sinh học (Bioremediation) & Trồng cây tiên phong!'
            : '🛡️ CAN THIỆP: Kết hợp Bảo tồn Nguyên vị (In-situ) & Chuyển vị (Ex-situ)!',
          width / 2,
          84
        );

        if (sc === 'mangrove') {
          // Growing Mangrove trees + prop roots calming waves! (Tree count scales with regenRate - harvestRate)
          ctx.fillStyle = '#78350f';
          drawRoundedRect(ctx, 48, 168, 220, 114, 10);
          ctx.fill();
          ctx.fillStyle = '#0ea5e9';
          drawRoundedRect(ctx, 420, 178, 286, 104, 10);
          ctx.fill();

          const treeCount = hasRates
            ? Math.max(1, Math.min(7, Math.round(4 + (regVal - harvVal) * 0.45)))
            : 3;
          const treeSpan = 132;
          const treeStep = treeCount === 1 ? 0 : treeSpan / (treeCount - 1);
          const treeStart = treeCount === 1 ? 344 : 278;
          for (let t = 0; t < treeCount; t++) {
            const tx = treeStart + t * treeStep;
            const grow = Math.max(0.18, easeOutBack(Math.min(1, p2 * 1.3 - t * 0.08)));
            // Canopy
            ctx.fillStyle = '#16a34a';
            ctx.beginPath();
            ctx.arc(tx, 142, (treeCount >= 6 ? 19 : 24) * grow, 0, Math.PI * 2);
            ctx.fill();
            // Tangled prop roots anchoring silt!
            ctx.strokeStyle = '#713f12';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(tx, 160);
            ctx.lineTo(tx - 14, 232);
            ctx.moveTo(tx, 160);
            ctx.lineTo(tx + 14, 232);
            ctx.moveTo(tx, 160);
            ctx.lineTo(tx, 234);
            ctx.stroke();
          }
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.fillText('← Sóng bị rễ đước làm êm dịu!', 564, 226);
          ctx.fillStyle = '#fde68a';
          ctx.fillText('Rễ giữ phù sa + Nơi cư trú tôm cá', 158, 226);
        } else if (sc === 'mining_soil') {
          // Microbes + Pioneer plants absorbing heavy metals (scales with regenRate)
          ctx.fillStyle = '#a16207';
          drawRoundedRect(ctx, 60, 198, width - 120, 86, 12);
          ctx.fill();

          const plantCount = hasRates ? Math.max(1, Math.min(10, Math.round(regVal))) : 5;
          const pStep = plantCount === 1 ? 0 : (width - 210) / (plantCount - 1);
          const pStart = plantCount === 1 ? width / 2 : 105;
          const hScale = hasRates ? 0.55 + (regVal / 10) * 0.65 : 1;
          for (let p = 0; p < plantCount; p++) {
            const px = pStart + p * pStep;
            const h = 58 * hScale * Math.min(1, p2 * 1.4);
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(px, 198);
            ctx.lineTo(px, 198 - h);
            ctx.stroke();
            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.arc(px, 198 - h, plantCount >= 8 ? 13 : 16, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fef9c3';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.fillText('Vi khuẩn + Cây tiên phong hút sạch Pb²⁺, Cd²⁺ & tạo mùn đất mới!', width / 2, 244);
        } else {
          // In-situ Park (Left) + Ex-situ Seed Bank / Zoo (Right)
          ctx.fillStyle = '#dcfce7';
          ctx.strokeStyle = '#16a34a';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 48, 114, 316, 168, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#15803d';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.fillText('🏞️ BẢO TỒN NGUYÊN VỊ (In-situ)', 206, 140);
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.fillText('Vườn quốc gia, Khu bảo tồn biển', 206, 174);
          ctx.fillText('→ Giữ loài ngay tại sinh cảnh tự nhiên', 206, 202);
          ctx.fillStyle = '#15803d';
          ctx.fillText('✓ Loại trừ loài ngoại lai xâm hại', 206, 238);

          ctx.fillStyle = '#e0f2fe';
          ctx.strokeStyle = '#0284c7';
          drawRoundedRect(ctx, 396, 114, 316, 168, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0369a1';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.fillText('🏦 BẢO TỒN CHUYỂN VỊ (Ex-situ)', 554, 140);
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.fillText('Vườn thú, Vườn thực vật, Ngân hàng hạt', 554, 174);
          ctx.fillText('→ Nhân nuôi cứu hộ loài cực kỳ nguy cấp', 554, 202);
          ctx.fillStyle = '#0369a1';
          ctx.fillText('✓ Rồi tái thả về tự nhiên an toàn!', 554, 238);
        }
        ctx.restore();

        rt.registerHitbox({
          id: 'l16_s2_act',
          infoKey: sc === 'mangrove' ? 'mangrove' : 'biodiversity',
          name: { vi: 'Biện pháp Phục hồi & Bảo tồn', en: 'Restoration & Conservation Action' },
          category: { vi: 'Giải pháp khoa học', en: 'Scientific Action' },
          role: {
            vi:
              sc === 'mangrove'
                ? 'Đai rừng ngập mặn chắn sóng, giữ phù sa và kết hợp sinh kế Tôm – Rừng giúp người dân cùng bảo vệ rừng.'
                : sc === 'mining_soil'
                ? 'Dùng sinh vật xử lý độc tố kim loại nặng trước rồi trồng loài cây tiên phong khôi phục độ phì nhiêu.'
                : 'Ưu tiên bảo tồn nguyên vị tại vườn quốc gia và hỗ trợ thêm bằng bảo tồn chuyển vị cho loài quá ít cá thể.',
            en: 'Applies biological restoration and complementary in-situ/ex-situ conservation.',
          },
          x: 26,
          y: 54,
          w: width - 52,
          h: 268,
          r: 60,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 3: SUSTAINABLE DEVELOPMENT PRINCIPLE & COMMUNITY LIVELIHOODS
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const pop = subStep === 2 ? easeOutBack(Math.min(1, p3 / 0.55)) : 0;

      if (subStep === 2 && stageProgress > 0.7) {
        rt.emitMilestone(`l16_s3_win_${sc}`, () => {
          rt.sfx.complete();
          rt.spawnParticles(380, 180, '#22c55e', 24, 155);
        });
      }

      if (subStep === 2 && pop > 0.02) {
        ctx.save();
        ctx.translate(width / 2, 186);
        ctx.scale(pop, pop);
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 2.6;
        drawRoundedRect(ctx, -352, -132, 704, 264, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#4ade80';
        ctx.font = '900 13.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✓ HỆ SINH THÁI PHỤC HỒI (96/100) — PHÁT TRIỂN BỀN VỮNG', 0, -100);

        // Balance Formula Banner
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, -290, -74, 580, 52, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.font = '900 12px Nunito, Inter, sans-serif';
        ctx.fillText('NGUYÊN TẮC VÀNG: Khai thác tài nguyên tái sinh  ≤  Tốc độ tự phục hồi của Hệ sinh thái', 0, -48);

        // 3 Pillars of Sustainable Development
        const pillars = [
          { x: -220, col: '#16a34a', title: '1. Sinh thái & Carbon', desc: 'Rừng phục hồi hấp thụ CO₂ & giữ loài bản địa' },
          { x: 0, col: '#0284c7', title: '2. Sinh kế Cộng đồng', desc: 'Mô hình Tôm – Rừng, Du lịch sinh thái bền vững' },
          { x: 220, col: '#8b5cf6', title: '3. Thế hệ Tương lai', desc: 'Đáp ứng hôm nay không làm cạn kiệt ngày mai' },
        ];
        pillars.forEach((pl) => {
          ctx.fillStyle = pl.col;
          drawRoundedRect(ctx, pl.x - 98, -2, 196, 102, 12);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.fillText(pl.title, pl.x, 26);
          ctx.fillStyle = '#f1f5f9';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(pl.desc.slice(0, 26), pl.x, 56);
          ctx.fillText(pl.desc.slice(26), pl.x, 76);
        });
        ctx.restore();

        rt.registerHitbox({
          id: 'l16_s3_sust',
          infoKey: 'sustainable',
          name: { vi: '3 Trụ cột Phát triển Bền vững', en: 'Sustainable Development Pillars' },
          category: { vi: 'Quản lý tài nguyên', en: 'Resource Stewardship' },
          role: {
            vi: 'Kết hợp phục hồi sinh thái, sử dụng năng lượng sạch và tạo sinh kế bền vững cho người dân địa phương (như Tôm – Rừng ở ĐBSCL) để bảo vệ hệ sinh thái lâu dài.',
            en: 'Combines ecosystem restoration, clean energy, and local livelihoods for long-term sustainability.',
          },
          x: 28,
          y: 54,
          w: width - 56,
          h: 264,
          r: 60,
          shape: 'rect',
        });
      }
    }

    // Bottom Rule Strip
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 26, 338, width - 52, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.8px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      'Bảo tồn ĐDSH = Nguyên vị (Vườn quốc gia) + Chuyển vị (Ngân hàng gene) | Khai thác tài nguyên tái sinh ≤ Tốc độ tự phục hồi!',
      width / 2,
      352
    );
    ctx.restore();
  },
};

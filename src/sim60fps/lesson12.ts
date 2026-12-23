import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

type AppVariant = 'insulin' | 'golden_rice' | 'bt_crops' | 'goat_milk';

function drawRiceGrain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  goldAmount: number,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const r = Math.round(248 - 14 * goldAmount);
  const g = Math.round(250 - 54 * goldAmount);
  const b = Math.round(252 - 220 * goldAmount);
  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
  ctx.strokeStyle = goldAmount > 0.4 ? '#d97706' : '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 11, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCaterpillar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dead: boolean,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (dead) ctx.globalAlpha = 0.55;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = dead ? '#94a3b8' : i === 0 ? '#ea580c' : '#84cc16';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-12 + i * 8, i % 2 === 0 ? 0 : -2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  if (dead) {
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.lineTo(10, 8);
    ctx.moveTo(10, -8);
    ctx.lineTo(-10, 8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawVial(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  fillPercent: number,
  liquidColor: string,
  label: string,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(248, 250, 252, 0.94)';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, -16, -24, 32, 48, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  drawRoundedRect(ctx, -11, -30, 22, 7, 3);
  ctx.fill();
  const lh = Math.max(2, 38 * Math.min(1, fillPercent));
  ctx.fillStyle = liquidColor;
  drawRoundedRect(ctx, -13, 21 - lh, 26, lh, 4);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 9px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, 34);
  ctx.restore();
}

function drawBowl(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  goldAmount: number,
  label: string
): void {
  ctx.save();
  ctx.translate(x, y);
  // Rice mound inside bowl
  const r = Math.round(248 - 10 * goldAmount);
  const g = Math.round(250 - 65 * goldAmount);
  const b = Math.round(252 - 225 * goldAmount);
  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
  ctx.strokeStyle = goldAmount > 0.4 ? '#d97706' : '#94a3b8';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 26, Math.PI, 0);
  ctx.fill();
  ctx.stroke();
  // Bowl base
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(-16, 22, 32, 4);
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 9.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, 38);
  ctx.restore();
}

function drawMicrobe(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  hasPlasmid: boolean,
  color = '#16a34a'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#dcfce7';
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, -w / 2, -h / 2, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  if (hasPlasmid) {
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(w * 0.16, 0, Math.min(7, h * 0.28), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export const SIM_LESSON_12: SimLessonModule = {
  namespace: 'SIM_LESSON_12',
  simType: 'gene_tech_apps',
  title: {
    vi: '💉 Bài 12: Ứng dụng Công nghệ gene (60fps)',
    en: '💉 Lesson 12: Genetic Engineering Applications (60fps)',
  },
  variantLabel: { vi: 'Chọn ví dụ ứng dụng chuẩn:', en: 'Select Application:' },
  variants: [
    { id: 'insulin', label: { vi: '💉 Y dược: Insulin người (E. coli)', en: '💉 Human Insulin (E. coli)' }, color: '#ec4899' },
    { id: 'golden_rice', label: { vi: '🌾 Nông nghiệp: Gạo vàng (β-carotene)', en: '🌾 Golden Rice (β-carotene)' }, color: '#eab308' },
    { id: 'bt_crops', label: { vi: '🛡️ Nông nghiệp: Ngô / Bông kháng sâu Bt', en: '🛡️ Bt Insect-Resistant Crops' }, color: '#16a34a' },
    { id: 'goat_milk', label: { vi: '🐐 Chăn nuôi: Sữa Dê chứa Protein người', en: '🐐 Milk-Expressed Human Drug' }, color: '#8b5cf6' },
  ],
  stages: [
    {
      id: 'l12_s1',
      title: {
        vi: 'Giai đoạn 1: Chọn đúng Nguồn Gene, Promoter đặc hiệu & Phương pháp chuyển vào Vật chủ',
        en: 'Stage 1: Target Gene, Tissue-Specific Promoter & Accurate Delivery Method',
      },
      prepPrompt: {
        vi: 'Chọn ứng dụng phía trên rồi kéo Thiết kế Chuyển gene vào khung để xem đúng phương pháp đưa gene vào vật chủ.',
        en: 'Pick an application above and drag Gene Delivery Design into the zone to watch accurate host transformation.',
      },
      animPrompt: {
        vi: 'Mỗi đối tượng dùng kỹ thuật chuyển riêng: E. coli dùng Plasmid; Lúa/Ngô dùng Ti-plasmid (Agrobacterium) / súng bắn gene; Dê chuyển gene dùng Vi tiêm vào hợp tử!',
        en: 'Each host uses its proper method: Plasmid for E. coli; Agrobacterium Ti-plasmid / gene gun for crops; Microinjection into fertilized zygote for goats!',
      },
      summaryTitle: {
        vi: 'Đã tạo đúng Sinh vật chuyển gene (GMO) theo chuẩn sinh học!',
        en: 'Biologically Accurate Transgenic Organism Created!',
      },
      summaryDesc: {
        vi: 'Gene mục tiêu và Promoter đặc hiệu đã tích hợp ổn định để chuẩn bị biểu hiện đúng cơ quan trong Bước 2.',
        en: 'Target gene and its specific promoter are integrated, ready for tissue-specific expression in Stage 2.',
      },
      durationSec: 4.6,
      trayItems: [
        {
          id: 'app_transfer',
          icon: '🧬',
          name: { vi: 'Chuyển Gene & Promoter đặc hiệu', en: 'Gene & Specific Promoter Delivery' },
          roleBadge: { vi: 'Đúng vector / vi tiêm', en: 'Accurate Vector / Method' },
          desc: {
            vi: 'Sử dụng đúng thể truyền hoặc kỹ thuật vi tiêm tương thích với tế bào chủ (vi khuẩn, phôi thực vật hay hợp tử động vật).',
            en: 'Uses the exact vector or microinjection method suited for bacterial, plant, or animal cells.',
          },
          color: '#ec4899',
        },
      ],
      dropZones: [
        {
          id: 'l12_s1_zone',
          x: 245,
          y: 88,
          w: 475,
          h: 170,
          label: { vi: 'Thả Chuyển Gene vào Sinh vật chủ tại đây', en: 'Drop Gene Delivery into Host here' },
          accentColor: '#ec4899',
        },
      ],
    },
    {
      id: 'l12_s2',
      title: {
        vi: 'Giai đoạn 2: Cơ chế Biểu hiện Gene đúng mô & Tạo sản phẩm sinh học thực tế',
        en: 'Stage 2: Tissue-Specific Expression & Biological Mechanism',
      },
      prepPrompt: {
        vi: 'Kéo Hoạt hóa Biểu hiện Gene vào giữa để xem phản ứng sinh hóa thực tế (tạo Insulin, β-carotene, diệt sâu Bt hay tiết sữa quý).',
        en: 'Drag Bio-Expression Engine into the center to watch real synthesis (Insulin, β-carotene, Bt gut lysis, or mammary secretion).',
      },
      animPrompt: {
        vi: 'Quan sát cách gene chuyển hoạt động chính xác: gấp cuộn Insulin, chuyển hóa tạo β-carotene ở nội nhũ, protein Bt phá màng ruột sâu hay Promoter tuyến sữa chỉ bật ở bầu vú!',
        en: 'Watch exact mechanisms: Insulin chain folding, endosperm β-carotene synthesis, Bt alkaline gut lysis, or mammary-specific secretion!',
      },
      summaryTitle: {
        vi: 'Đã tổng hợp thành công sản phẩm / tính trạng mục tiêu!',
        en: 'Target Protein / Protective Trait Successfully Expressed!',
      },
      summaryDesc: {
        vi: 'Nhờ chọn đúng Promoter và vật chủ, sản phẩm tạo ra có hoạt tính sinh học chuẩn xác và an toàn.',
        en: 'Correct promoter & host choice yields biologically active, safe products.',
      },
      durationSec: 5.2,
      trayItems: [
        {
          id: 'app_express',
          icon: '⚙️',
          name: { vi: 'Kích hoạt Biểu hiện & Tương tác Sinh học', en: 'Activate Expression & Bio-Action' },
          roleBadge: { vi: 'Cơ chế thật tại mô', en: 'Real Mechanism' },
          desc: {
            vi: 'Mô phỏng trực tiếp quá trình tổng hợp và tác động sinh học của sản phẩm chuyển gene.',
            en: 'Simulates real synthesis and biological mode of action.',
          },
          color: '#8b5cf6',
        },
      ],
      dropZones: [
        {
          id: 'l12_s2_zone',
          x: 240,
          y: 92,
          w: 475,
          h: 175,
          label: { vi: 'Thả Kích hoạt Biểu hiện Gene tại đây', en: 'Drop Gene Expression Engine here' },
          accentColor: '#8b5cf6',
        },
      ],
    },
    {
      id: 'l12_s3',
      title: {
        vi: 'Giai đoạn 3: Thu hoạch & Đối chiếu trực quan Trước vs Sau Công nghệ gene',
        en: 'Stage 3: Harvest & Visual Before vs After Comparison',
      },
      prepPrompt: {
        vi: 'Kéo Thu hoạch & So sánh Thực tiễn vào vùng dưới để đối chiếu trực quan phương pháp truyền thống với công nghệ gene.',
        en: 'Drag Harvest & Impact Comparison below to visually contrast traditional methods with genetic engineering.',
      },
      animPrompt: {
        vi: 'Quan sát sự khác biệt trực quan về sản lượng thu hoạch, độ tinh khiết, dinh dưỡng và bảo vệ môi trường!',
        en: 'Observe visual gains in harvest volume, purity, nutrition, and environmental safety!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Ứng dụng Công nghệ gene!',
        en: 'Genetic Engineering Applications Complete!',
      },
      summaryDesc: {
        vi: 'Chuyển đổi giữa 4 ví dụ phía trên hoặc bấm Tạm dừng để chạm vào từng bộ phận xem giải thích chi tiết chuẩn SGK.',
        en: 'Switch among the 4 applications above or pause anytime to inspect every component.',
      },
      durationSec: 4.8,
      trayItems: [
        {
          id: 'app_impact',
          icon: '🏆',
          name: { vi: 'Thu hoạch & Đối chiếu Hiệu quả', en: 'Harvest & Compare Impact' },
          roleBadge: { vi: 'Trước vs Sau', en: 'Before vs After' },
          desc: {
            vi: 'Hiển thị trực quan sản phẩm thu được và lợi ích vượt trội so với cách làm truyền thống.',
            en: 'Visualizes harvested product and clear advantages over traditional methods.',
          },
          color: '#10b981',
        },
      ],
      dropZones: [
        {
          id: 'l12_s3_zone',
          x: 145,
          y: 112,
          w: 470,
          h: 165,
          label: { vi: 'Thả Thu hoạch & Đối chiếu Hiệu quả tại đây', en: 'Drop Harvest & Comparison here' },
          accentColor: '#10b981',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (_w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'INS', col: '#ec4899', fg: '#ffffff', key: 'app_insulin' },
      { lbl: 'psy+crtI', col: '#eab308', fg: '#0f172a', key: 'app_golden' },
      { lbl: 'cry Bt', col: '#16a34a', fg: '#ffffff', key: 'app_golden' },
      { lbl: 'Ti-Plas', col: '#0284c7', fg: '#ffffff', key: 'app_golden' },
      { lbl: 'Vi tiêm', col: '#8b5cf6', fg: '#ffffff', key: 'app_insulin' },
    ];
    return items.map((it, i) => ({
      id: `l12_brown_${i}`,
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
          it.lbl === 'INS'
            ? 'Gene Insulin người (INS)'
            : it.lbl === 'psy+crtI'
            ? 'Cặp gene tạo β-carotene (Gạo vàng)'
            : it.lbl === 'cry Bt'
            ? 'Gene cry (Kháng sâu Bt)'
            : it.lbl === 'Ti-Plas'
            ? 'Ti-Plasmid (Agrobacterium)'
            : 'Kỹ thuật Vi tiêm hợp tử (Microinjection)',
        en: it.lbl,
      },
      inspectCategory: { vi: 'Công nghệ gene thực tiễn', en: 'Applied Biotech' },
      inspectRole: {
        vi:
          it.lbl === 'INS'
            ? 'Chuyển vào vi khuẩn E. coli qua plasmid để lên men sản xuất hàng loạt Insulin chữa bệnh tiểu đường.'
            : it.lbl === 'psy+crtI'
            ? 'Hai gene enzyme chuyển vào cây lúa giúp nội nhũ hạt gạo tổng hợp β-carotene (tiền chất Vitamin A).'
            : it.lbl === 'cry Bt'
            ? 'Từ vi khuẩn Bacillus thuringiensis, giúp cây bông/ngô tạo tinh thể độc đặc hiệu tiêu diệt sâu đục thân.'
            : it.lbl === 'Ti-Plasmid'
            ? 'Thể truyền tự nhiên của vi khuẩn đất Agrobacterium tumefaciens chuyên dùng để chuyển gene vào tế bào thực vật.'
            : 'Dùng kim thủy tinh siêu nhỏ bơm trực tiếp DNA tái tổ hợp vào nhân hợp tử động vật (dê, cừu, bò).',
        en: 'Authentic molecular tool or gene used in modern genetic engineering.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang, globalTime } = rt;
    const sc: AppVariant =
      variantId === 'golden_rice'
        ? 'golden_rice'
        : variantId === 'bt_crops'
        ? 'bt_crops'
        : variantId === 'goat_milk'
        ? 'goat_milk'
        : 'insulin';

    const accent =
      sc === 'insulin'
        ? '#ec4899'
        : sc === 'golden_rice'
        ? '#eab308'
        : sc === 'bt_crops'
        ? '#16a34a'
        : '#8b5cf6';

    // =========================================================================
    // STAGE 1: EXACT GENE + PROMOTER + ACCURATE DELIVERY INTO HOST
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const flyU = subStep === 2 ? Math.min(1, p1 / 0.56) : 0;
      const hostPop = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p1 - 0.5) / 0.38))) : 0;

      if (subStep === 2 && stageProgress > 0.52) {
        rt.emitMilestone(`l12_s1_ok_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(605, 160, accent, 18, 125);
        });
      }

      // Top Guide Banner
      ctx.save();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.94)';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 26, 12, width - 52, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 10.8px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        subStep === 1
          ? lang === 'en'
            ? 'Drop Gene Delivery into the right zone to watch the exact vector/method for this species'
            : 'Kéo thả Chuyển Gene vào khung bên phải để xem đúng phương pháp đưa gene vào loài vật chủ này'
          : sc === 'insulin'
          ? lang === 'en'
            ? 'Step 1: Human INS Gene → Plasmid → Transformed into E. coli bacterium'
            : 'Bước 1: Gene Insulin người → gắn Plasmid → Biến nạp vào tế bào vi khuẩn E. coli'
          : sc === 'golden_rice'
          ? lang === 'en'
            ? 'Step 1: psy + crtI Genes + Endosperm Promoter → Agrobacterium Ti-plasmid → Rice Embryo'
            : 'Bước 1: Gene psy + crtI + Promoter nội nhũ → Vi khuẩn Agrobacterium (Ti-plasmid) → Phôi cây Lúa'
          : sc === 'bt_crops'
          ? lang === 'en'
            ? 'Step 1: cry Gene (B. thuringiensis) → Ti-plasmid / Gene Gun → Cotton / Corn Embryo'
            : 'Bước 1: Gene cry (từ VK B. thuringiensis) → Ti-plasmid / Súng bắn gene → Phôi Bông / Ngô'
          : lang === 'en'
          ? 'Step 1: Human Antithrombin + Mammary Promoter → Microinjected straight into Goat Zygote Nucleus!'
          : 'Bước 1: Gene người + Promoter tuyến sữa → VI TIÊM thẳng vào nhân Hợp tử Dê (lấy từ dê cái)!',
        width / 2,
        25
      );
      ctx.restore();

      // Left Card: Exact Biological Donor & Gene Construct (outside dropZone x:245!)
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 24, 52, 204, 218, 15);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = '900 11.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lang === 'en' ? '1. DONOR GENE & PROMOTER' : '1. NGUỒN GENE & PROMOTER', 126, 74);

      // Donor source badge
      ctx.fillStyle = '#f1f5f9';
      drawRoundedRect(ctx, 38, 90, 176, 46, 9);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        sc === 'insulin'
          ? '🧬 Tế bào β tụy người'
          : sc === 'golden_rice'
          ? '🌼 Thủy tiên + VK Pantoea'
          : sc === 'bt_crops'
          ? '🦠 VK Bacillus thuringiensis'
          : '🧬 DNA người (Antithrombin)',
        126,
        110
      );
      ctx.fillStyle = '#475569';
      ctx.font = '800 9px Nunito, Inter, sans-serif';
      ctx.fillText(
        sc === 'insulin'
          ? 'Cung cấp gene INS'
          : sc === 'golden_rice'
          ? 'Cung cấp gene psy & crtI'
          : sc === 'bt_crops'
          ? 'Cung cấp gene cry (protein Bt)'
          : 'Cung cấp gene protein thuốc',
        126,
        126
      );

      // Promoter + Target Gene cassette
      ctx.fillStyle = '#0f172a';
      drawRoundedRect(ctx, 36, 150, 180, 50, 10);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      drawRoundedRect(ctx, 43, 161, 68, 28, 6);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      drawRoundedRect(ctx, 115, 161, 94, 28, 6);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.font = '900 8.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        sc === 'golden_rice'
          ? 'P. Nội nhũ'
          : sc === 'goat_milk'
          ? 'P. Tuyến sữa'
          : 'Promoter',
        77,
        178
      );
      ctx.fillText(
        sc === 'insulin'
          ? 'Gene INS'
          : sc === 'golden_rice'
          ? 'psy + crtI'
          : sc === 'bt_crops'
          ? 'Gene cry'
          : 'Antithrombin',
        162,
        178
      );

      ctx.fillStyle = '#475569';
      ctx.font = '800 9.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        sc === 'goat_milk'
          ? 'Chỉ bật gene ở tế bào tuyến vú!'
          : sc === 'golden_rice'
          ? 'Chỉ bật gene trong hạt gạo!'
          : 'Sẵn sàng chuyển vào vật chủ →',
        126,
        228
      );
      ctx.restore();

      rt.registerHitbox({
        id: 'l12_s1_donor',
        infoKey: sc === 'insulin' ? 'app_insulin' : 'app_golden',
        name: { vi: 'Nguồn Gene & Promoter đặc hiệu', en: 'Donor Gene & Specific Promoter' },
        category: { vi: 'Thiết kế biểu hiện', en: 'Construct Design' },
        role: {
          vi:
            sc === 'golden_rice'
              ? 'Kết hợp gene psy (từ thủy tiên/ngô) và crtI (từ vi khuẩn đất) cùng Promoter nội nhũ để hạt gạo tự tổng hợp β-carotene.'
              : sc === 'goat_milk'
              ? 'Gắn Promoter tuyến sữa (β-casein) để gene người CHỈ hoạt động trong bầu vú dê, không ảnh hưởng mô khác.'
              : sc === 'bt_crops'
              ? 'Gene cry lấy từ vi khuẩn đất Bacillus thuringiensis giúp cây tự tạo tinh thể độc với sâu bộ Cánh vảy.'
              : 'Tách gene INS mã hóa Insulin người gắn vào plasmid có trình tự khởi động mạnh để biểu hiện ở E. coli.',
          en: 'Pairs the exact donor gene with a promoter controlling where it turns on.',
        },
        x: 24,
        y: 52,
        w: 204,
        h: 218,
        r: 45,
        shape: 'rect',
      });

      if (subStep === 2) {
        // Middle Delivery Mechanism (x=248..466)
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(230, 165);
        ctx.quadraticCurveTo(356, 108, 480, 165);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Method badge in middle
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, 276, 86, 162, 64, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          sc === 'insulin'
            ? 'Thể truyền: Plasmid'
            : sc === 'golden_rice'
            ? 'VK Agrobacterium'
            : sc === 'bt_crops'
            ? 'Ti-Plasmid / Súng gene'
            : 'Kỹ thuật: Vi tiêm nhân',
          357,
          109
        );
        ctx.fillStyle = '#facc15';
        ctx.font = '800 9.5px Nunito, Inter, sans-serif';
        ctx.fillText(
          sc === 'insulin'
            ? '+ CaCl₂ / Xung điện'
            : sc === 'golden_rice'
            ? '(Chuyển T-DNA vào phôi)'
            : sc === 'bt_crops'
            ? '(Bắn hạt vàng bọc DNA)'
            : '(Kim thủy tinh siêu nhỏ)',
          357,
          131
        );
        ctx.restore();

        // Special Microinjection Needle animation for goat_milk!
        if (sc === 'goat_milk') {
          const tip = quadBezier(260, 130, 380, 148, 555, 164, flyU);
          ctx.save();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(tip.x - 44, tip.y - 14);
          ctx.lineTo(tip.x, tip.y);
          ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Flying Gene+Vector carrier
          const flyPos = quadBezier(205, 174, 356, 114, 540, 168, flyU);
          ctx.save();
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(flyPos.x, flyPos.y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 8.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('DNA', flyPos.x, flyPos.y + 0.5);
          ctx.restore();
        }

        // Right Card: Transformed Host Cell / Embryo / Zygote (x=482..736)
        if (hostPop > 0.02) {
          ctx.save();
          ctx.translate(609, 161);
          ctx.scale(hostPop, hostPop);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2.4;
          drawRoundedRect(ctx, -125, -109, 250, 218, 15);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#facc15';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            lang === 'en' ? '2. TRANSFORMED HOST CELL' : '2. TẾ BÀO CHỦ ĐÃ CHUYỂN GENE',
            0,
            -84
          );

          if (sc === 'insulin') {
            drawMicrobe(ctx, 0, -28, 96, 46, true, '#22c55e');
          } else if (sc === 'golden_rice' || sc === 'bt_crops') {
            // Plant embryo cell with nucleus + green chloroplast wall
            ctx.fillStyle = '#dcfce7';
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 2.4;
            drawRoundedRect(ctx, -46, -54, 92, 54, 10);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#8b5cf6';
            ctx.beginPath();
            ctx.arc(0, -27, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-10, -29, 20, 5);
          } else {
            // Fertilized Goat Zygote (round ovum with nucleus containing injected gene)
            ctx.fillStyle = '#f3e8ff';
            ctx.strokeStyle = '#a855f7';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(0, -26, 30, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#6d28d9';
            ctx.beginPath();
            ctx.arc(0, -26, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#facc15';
            ctx.fillRect(-9, -28, 18, 4);
          }

          ctx.fillStyle = '#ffffff';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'insulin'
              ? 'E. coli tái tổ hợp (INS+)'
              : sc === 'golden_rice'
              ? 'Phôi Lúa (mang psy + crtI)'
              : sc === 'bt_crops'
              ? 'Phôi Ngô / Bông (mang cry)'
              : 'Hợp tử Dê chuyển gene',
            0,
            24
          );
          ctx.fillStyle = '#86efac';
          ctx.font = '800 9.8px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'insulin'
              ? '→ Đưa vào nồi lên men (Bước 2)'
              : sc === 'golden_rice' || sc === 'bt_crops'
              ? '→ Nuôi cấy mô tái sinh cây (Bước 2)'
              : '→ Cấy phôi vào dê mang thai hộ (B2)',
            0,
            52
          );
          ctx.fillStyle = '#cbd5e1';
          ctx.font = '700 9.2px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'goat_milk'
              ? 'Phôi phát triển thành dê cái chuyển gene'
              : 'Gene đã gắn ổn định vào vật chủ!',
            0,
            78
          );
          ctx.restore();

          rt.registerHitbox({
            id: 'l12_s1_host',
            infoKey: sc === 'insulin' ? 'app_insulin' : 'app_golden',
            name: { vi: 'Vật chủ đã nhận Gene mục tiêu', en: 'Transformed Target Host' },
            category: { vi: 'Phương pháp chuyển chuẩn', en: 'Delivery Outcome' },
            role: {
              vi:
                sc === 'goat_milk'
                  ? 'Hợp tử dê sau khi vi tiêm được cấy vào tử cung dê mẹ mang thai hộ để sinh ra dê con chuyển gene mang gene người trong mọi tế bào.'
                  : sc === 'golden_rice' || sc === 'bt_crops'
                  ? 'Tế bào phôi thực vật nhận gene được nuôi cấy mô (in vitro) để tái sinh thành cây chuyển gene hoàn chỉnh.'
                  : 'Tế bào E. coli nhận plasmid tái tổ hợp sẵn sàng nhân dòng nhanh trong môi trường lên men.',
              en: 'Host cell/embryo/zygote stably integrates the transgene to proceed to Stage 2.',
            },
            x: 482,
            y: 52,
            w: 254,
            h: 218,
            r: 50,
            shape: 'rect',
          });
        }

        // Bottom rule
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.4;
        drawRoundedRect(ctx, 24, 282, width - 48, 44, 11);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          sc === 'insulin'
            ? 'LƯU Ý SINH HỌC: E. coli là sinh vật nhân sơ phân chia 20 phút/lần → chọn làm nhà máy sinh học giá rẻ!'
            : sc === 'golden_rice'
            ? 'LƯU Ý SINH HỌC: Phải ghép Promoter nội nhũ để β-carotene tạo ra TRONG HẠT GẠO, không phải ở lá!'
            : sc === 'bt_crops'
            ? 'LƯU Ý SINH HỌC: Gene cry mã hóa protein Bt tinh thể chỉ hoạt hóa thành độc tố trong ruột có pH KIỀM của sâu!'
            : 'LƯU Ý SINH HỌC: Động vật KHÔNG dùng plasmid vi khuẩn mà dùng VI TIÊM hợp tử, rồi cấy phôi vào mẹ mang thai hộ!',
          width / 2,
          304
        );
        ctx.restore();
      }
    }

    // =========================================================================
    // STAGE 2: REAL TISSUE-SPECIFIC MECHANISM FOR EACH APPLICATION
    // =========================================================================
    else if (stageIndex === 1) {
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const actU = subStep === 2 ? Math.min(1, p2 / 0.65) : 0;
      const outU = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p2 - 0.55) / 0.4))) : 0;

      if (subStep === 2 && stageProgress > 0.62) {
        rt.emitMilestone(`l12_s2_go_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(565, 175, accent, 20, 135);
        });
      }

      // Left Host Summary Card (outside dropZone x:240!)
      ctx.save();
      ctx.fillStyle = 'rgba(248, 250, 252, 0.96)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 24, 54, 196, 224, 15);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.font = '900 11.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lang === 'en' ? 'TRANSGENIC HOST' : 'SINH VẬT CHUYỂN GENE', 122, 76);

      ctx.fillStyle = '#0f172a';
      drawRoundedRect(ctx, 38, 96, 168, 96, 12);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.fillText(
        sc === 'insulin'
          ? '🦠 E. coli (INS+)'
          : sc === 'golden_rice'
          ? '🌾 Cây Lúa Gạo vàng'
          : sc === 'bt_crops'
          ? '🌽 Cây Ngô / Bông Bt'
          : '🐐 Dê cái chuyển gene',
        122,
        134
      );
      ctx.fillStyle = '#4ade80';
      ctx.font = '800 9.5px Nunito, Inter, sans-serif';
      ctx.fillText(
        sc === 'insulin'
          ? 'Nuôi cấy lên men'
          : sc === 'golden_rice'
          ? 'Trổ bông tạo hạt gạo'
          : sc === 'bt_crops'
          ? 'Biểu hiện ở thân & lá'
          : 'Trưởng thành & tiết sữa',
        122,
        164
      );
      ctx.fillStyle = '#475569';
      ctx.font = '800 9.8px Nunito, Inter, sans-serif';
      ctx.fillText('Hoạt hóa cơ chế →', 122, 232);
      ctx.restore();

      if (subStep === 2) {
        if (sc === 'insulin') {
          // Bioreactor (x:240..492) + Purification & Folding (x:506..736)
          ctx.save();
          ctx.fillStyle = 'rgba(253, 242, 248, 0.94)';
          ctx.strokeStyle = '#ec4899';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 240, 52, 250, 246, 16);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#be185d';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🏭 Nồi lên men E. coli', 365, 74);

          ctx.fillStyle = 'rgba(236, 72, 153, 0.14)';
          drawRoundedRect(ctx, 254, 90, 222, 168, 12);
          ctx.fill();

          const count = Math.max(2, Math.round(2 + actU * 4));
          for (let i = 0; i < count; i++) {
            const bx = 294 + (i % 2) * 116 + Math.sin(globalTime * 2.2 + i) * 10;
            const by = 122 + Math.floor(i / 2) * 44 + Math.cos(globalTime * 2 + i) * 5;
            drawMicrobe(ctx, bx, by, 44, 22, true, '#16a34a');
            ctx.fillStyle = '#ec4899';
            ctx.beginPath();
            ctx.arc(bx + 30, by + Math.sin(globalTime * 5 + i) * 4, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = '#831843';
          ctx.font = '800 9.8px Nunito, Inter, sans-serif';
          ctx.fillText('Phiên mã → Dịch mã tạo chuỗi Insulin', 365, 278);
          ctx.restore();

          // Right: Purification & A-B Disulfide Folding (ONLY Insulin!)
          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#ec4899';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 506, 52, 230, 246, 16);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f9a8d4';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🔬 Tinh chế & Đóng lọ Insulin', 621, 74);

          // Insulin A+B chain structure diagram
          ctx.fillStyle = '#1e293b';
          drawRoundedRect(ctx, 524, 92, 194, 58, 10);
          ctx.fill();
          ctx.strokeStyle = '#f472b6';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(548, 110);
          ctx.lineTo(694, 110);
          ctx.stroke();
          ctx.strokeStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(548, 132);
          ctx.lineTo(694, 132);
          ctx.stroke();
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(582, 110);
          ctx.lineTo(582, 132);
          ctx.moveTo(660, 110);
          ctx.lineTo(660, 132);
          ctx.stroke();
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '800 8.5px Nunito, Inter, sans-serif';
          ctx.fillText('Cầu -S-S- gấp cuộn Chuỗi A & B', 621, 144);
          ctx.restore();

          drawVial(ctx, 584, 210, outU, '#f472b6', 'Insulin 1');
          drawVial(ctx, 658, 210, outU, '#ec4899', 'Insulin 2');

          ctx.save();
          ctx.fillStyle = '#86efac';
          ctx.font = '900 9.8px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('100% Cấu trúc chuẩn người!', 621, 276);
          ctx.restore();

          rt.registerHitbox({
            id: 'l12_s2_ins',
            infoKey: 'app_insulin',
            name: { vi: 'Nồi lên men & Tinh chế Insulin người', en: 'E. coli Fermentation & Insulin Purification' },
            category: { vi: 'Sản xuất Y dược', en: 'Medical Biotech' },
            role: {
              vi: 'E. coli mang gene INS nhân đôi nhanh trong nồi lên men, tổng hợp chuỗi polypeptide A & B rồi tách chiết nối cầu -S-S- thành Insulin tinh khiết.',
              en: 'E. coli rapidly expresses Insulin A/B chains which are purified and folded into active human Insulin.',
            },
            x: 240,
            y: 52,
            w: 496,
            h: 246,
            r: 60,
            shape: 'rect',
          });
        } else if (sc === 'golden_rice') {
          // Top: Endosperm Biochemical Conversion Pathway (y: 52..182)
          ctx.save();
          ctx.fillStyle = 'rgba(254, 252, 232, 0.96)';
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 240, 52, 496, 138, 15);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#a16207';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('1. CON ĐƯỜNG SINH HÓA TRONG NỘI NHŨ HẠT GẠO VÀNG', 488, 74);
          ctx.restore();

          // 3 Steps: GGPP -> (PSY + CRTI) -> Lycopene -> β-carotene
          drawRiceGrain(ctx, 304, 128, 0, 1.05);
          ctx.save();
          ctx.fillStyle = '#475569';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('GGPP (Không màu)', 304, 156);

          // Step 1 arrow
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(344, 128);
          ctx.lineTo(344 + 86 * actU, 128);
          ctx.stroke();
          ctx.fillStyle = '#b45309';
          ctx.font = '900 9px Nunito, Inter, sans-serif';
          ctx.fillText('Enzyme PSY + CRTI', 387, 114);
          ctx.restore();

          drawRiceGrain(ctx, 474, 128, actU * 0.45, 1.05);
          ctx.save();
          ctx.fillStyle = '#ea580c';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Lycopene (Đỏ cam)', 474, 156);

          // Step 2 arrow
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(514, 128);
          ctx.lineTo(514 + 86 * actU, 128);
          ctx.stroke();
          ctx.fillStyle = '#a16207';
          ctx.font = '900 9px Nunito, Inter, sans-serif';
          ctx.fillText('Enzyme nội sinh', 557, 114);
          ctx.restore();

          drawRiceGrain(ctx, 648, 128, actU, 1.2);
          ctx.save();
          ctx.fillStyle = '#b45309';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('β-Carotene (Gạo vàng!)', 648, 158);
          ctx.restore();

          // Bottom: Human Metabolism -> Vitamin A (y: 202..300)
          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 240, 202, 496, 98, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fde047';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('2. KHI CON NGƯỜI ĂN GẠO VÀNG:', 488, 226);
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 11px Nunito, Inter, sans-serif';
          ctx.fillText('β-Carotene  ──(Trong cơ thể người)──►  Vitamin A (Retinol)', 488, 252);
          ctx.fillStyle = '#86efac';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.fillText('✓ Phòng chống bệnh khô giác mạc & mù lòa ở trẻ em thiếu Vitamin A!', 488, 278);
          ctx.restore();

          rt.registerHitbox({
            id: 'l12_s2_gold',
            infoKey: 'app_golden',
            name: { vi: 'Chuỗi chuyển hóa tạo β-Carotene trong Gạo vàng', en: 'Golden Rice β-Carotene Pathway' },
            category: { vi: 'Nông nghiệp dinh dưỡng', en: 'Biofortification' },
            role: {
              vi: 'Hai enzyme chuyển gene (PSY và CRTI) chuyển tiền chất không màu GGPP thành Lycopene, sau đó enzyme tự nhiên của lúa biến đổi thành β-carotene màu vàng cam.',
              en: 'PSY and CRTI convert colorless GGPP into lycopene, which rice enzymes turn into golden β-carotene.',
            },
            x: 240,
            y: 52,
            w: 496,
            h: 248,
            r: 60,
            shape: 'rect',
          });
        } else if (sc === 'bt_crops') {
          // Top: Plant Leaves synthesize Bt Crystals (y: 52..154)
          ctx.save();
          ctx.fillStyle = 'rgba(240, 253, 244, 0.96)';
          ctx.strokeStyle = '#16a34a';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 240, 52, 496, 102, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#15803d';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('1. LÁ CÂY NGÔ / BÔNG TẠO TINH THỂ PROTEIN Bt (CRY)', 258, 74);

          // Leaf with Bt crystals
          ctx.fillStyle = '#22c55e';
          ctx.strokeStyle = '#15803d';
          ctx.beginPath();
          ctx.ellipse(326, 114, 48, 20, -0.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 9.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Tinh thể Bt', 326, 117);

          // Caterpillar crawls toward leaf & eats bite
          const pestX = 516 - 118 * Math.min(1, actU / 0.6);
          const ate = actU > 0.55;
          drawCaterpillar(ctx, pestX, 114, ate, 1.15);

          ctx.fillStyle = ate ? '#dc2626' : '#334155';
          ctx.font = '900 10.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(
            ate ? '✕ Sâu ăn lá → Nuốt phải Bt!' : 'Sâu đục thân đang ăn lá...',
            548,
            118
          );
          ctx.restore();

          // Bottom: WHY Bt kills ONLY caterpillars & is safe for humans! (y: 164..304)
          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#16a34a';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 240, 164, 496, 138, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('2. CƠ CHẾ CHỌN LỌC: VÌ SAO CHỈ DIỆT SÂU MÀ AN TOÀN VỚI NGƯỜI?', 488, 186);
          ctx.restore();

          // Left sub-box: Caterpillar alkaline gut
          ctx.save();
          ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, 256, 200, 224, 88, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fca5a5';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🐛 Ruột Sâu (pH Kiềm > 9)', 368, 220);
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.fillText('Hoà tan Bt → Gắn thụ thể', 368, 244);
          ctx.fillStyle = '#f87171';
          ctx.fillText('→ Thủng màng ruột → Sâu chết!', 368, 266);

          // Right sub-box: Human acidic stomach
          ctx.fillStyle = 'rgba(34, 197, 94, 0.16)';
          ctx.strokeStyle = '#22c55e';
          drawRoundedRect(ctx, 496, 200, 224, 88, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#86efac';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.fillText('🧑 Dạ dày Người (pH Acid ~2)', 608, 220);
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 9.5px Nunito, Inter, sans-serif';
          ctx.fillText('Không có thụ thể Bt đặc hiệu', 608, 244);
          ctx.fillStyle = '#4ade80';
          ctx.fillText('→ Bị tiêu hóa như đạm thường!', 608, 266);
          ctx.restore();

          rt.registerHitbox({
            id: 'l12_s2_bt',
            infoKey: 'app_golden',
            name: { vi: 'Cơ chế diệt sâu chọn lọc của Protein Bt', en: 'Selective Insecticidal Mode of Bt' },
            category: { vi: 'Nông nghiệp sinh học', en: 'Biological Defense' },
            role: {
              vi: 'Tinh thể Bt chỉ tan và hoạt hóa trong môi trường kiềm ở ruột sâu bộ Cánh vảy rồi tạo lỗ thủng màng ruột. Ở người (dạ dày acid, không có thụ thể), protein này bị tiêu hóa vô hại.',
              en: 'Bt crystals activate only in alkaline insect guts and puncture gut cells; harmlessly digested in acidic human stomachs.',
            },
            x: 240,
            y: 52,
            w: 496,
            h: 250,
            r: 60,
            shape: 'rect',
          });
        } else {
          // GOAT MILK: Tissue-Specific Promoter ON in Mammary Gland vs OFF in other cells!
          ctx.save();
          ctx.fillStyle = 'rgba(245, 243, 255, 0.96)';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 240, 52, 496, 248, 16);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#6d28d9';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('CƠ CHẾ BẬT GENE ĐẶC HIỆU MÔ Ở DÊ CHUYỂN GENE', 488, 74);

          // Top Tissue 1: Muscle / Skin Cells -> Promoter OFF!
          ctx.fillStyle = '#f1f5f9';
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, 258, 92, 460, 62, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#334155';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('1. Tế bào Da / Cơ (Dê bình thường):', 274, 115);
          ctx.fillStyle = '#dc2626';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.fillText('Promoter tuyến sữa TẮT → Không tạo thuốc ở đây (Dê khỏe mạnh!)', 274, 138);

          // Bottom Tissue 2: Mammary Gland -> Promoter ON -> Milk secretion!
          ctx.fillStyle = '#ede9fe';
          ctx.strokeStyle = '#7c3aed';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 258, 168, 460, 118, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#5b21b6';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.fillText('2. Tế bào Tuyến vú (Sau sinh): Promoter tuyến sữa BẬT!', 274, 192);
          ctx.restore();

          // Secreting milk droplets into sterile vial
          if (actU > 0.2) {
            for (let k = 0; k < 3; k++) {
              const u = ((globalTime * 0.9 + k * 0.33) % 1);
              const dp = quadBezier(350, 224, 445, 200, 560, 232, u);
              ctx.save();
              ctx.fillStyle = '#ffffff';
              ctx.strokeStyle = '#8b5cf6';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.arc(dp.x, dp.y, 7, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            }
          }

          drawVial(ctx, 594, 234, outU, '#ddd6fe', 'Sữa Dê');
          ctx.save();
          ctx.fillStyle = '#4c1d95';
          ctx.font = '900 9.8px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('Tách Antithrombin', 626, 222);
          ctx.fillText('từ sữa mỗi ngày!', 626, 240);
          ctx.restore();

          rt.registerHitbox({
            id: 'l12_s2_goat',
            infoKey: 'app_insulin',
            name: { vi: 'Biểu hiện Promoter tuyến sữa ở Dê chuyển gene', en: 'Mammary-Specific Transgene Expression' },
            category: { vi: 'Dược phẩm từ động vật', en: 'Animal Biopharming' },
            role: {
              vi: 'Nhờ promoter đặc hiệu tuyến vú, gene người chỉ phiên mã ở tuyến sữa giúp thu protein y học phức tạp liên tục qua vắt sữa mà không hại vật nuôi.',
              en: 'Mammary-specific promoter limits human drug expression strictly to milk glands for non-invasive daily harvest.',
            },
            x: 240,
            y: 52,
            w: 496,
            h: 248,
            r: 60,
            shape: 'rect',
          });
        }
      }
    }

    // =========================================================================
    // STAGE 3: VISUAL BEFORE vs AFTER HARVEST COMPARISON (NO TEXT-WALL!)
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const oldU = subStep === 2 ? Math.min(1, p3 / 0.45) : 0;
      const newU = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p3 - 0.38) / 0.48))) : 0;

      if (subStep === 2 && stageProgress > 0.75) {
        rt.emitMilestone(`l12_s3_win_${sc}`, () => {
          rt.sfx.complete();
          rt.spawnParticles(565, 168, '#22c55e', 24, 150);
        });
      }

      // Top Header
      ctx.save();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.94)';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 26, 12, width - 52, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 10.8px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        subStep === 1
          ? lang === 'en'
            ? 'Drop Harvest & Comparison below to contrast Traditional Methods vs Genetic Engineering'
            : 'Kéo thả Thu hoạch & Đối chiếu Hiệu quả vào bên dưới để so sánh trực quan Trước và Sau Công nghệ gene'
          : lang === 'en'
          ? 'Step 3: Visual Comparison — Yield, Safety & Ecological Impact'
          : 'Bước 3: Đối chiếu trực quan sản lượng thu hoạch & lợi ích thực tiễn',
        width / 2,
        25
      );
      ctx.restore();

      if (subStep === 2) {
        // ---- LEFT VISUAL CARD: TRADITIONAL BOTTLENECK ----
        ctx.save();
        ctx.globalAlpha = Math.min(1, 0.25 + oldU * 0.75);
        ctx.fillStyle = '#fef2f2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 26, 50, 324, 268, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#b91c1c';
        ctx.font = '900 12px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚠ TRƯỚC ĐÂY (Cách truyền thống)', 188, 76);
        ctx.restore();

        if (sc === 'insulin') {
          drawVial(ctx, 188, 146, 0.16 * oldU, '#94a3b8', 'Tụy lợn (~15%)', 1.25);
          ctx.save();
          ctx.fillStyle = '#7f1d1d';
          ctx.font = '800 10.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Sản lượng rất thấp • Đắt đỏ • Dễ dị ứng', 188, 224);
          ctx.restore();
        } else if (sc === 'golden_rice') {
          drawBowl(ctx, 188, 148, 0, 'Gạo trắng (0 Vit.A)');
          ctx.save();
          ctx.fillStyle = '#7f1d1d';
          ctx.font = '800 10.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Thiếu Vitamin A → Khô mắt / Mù lòa', 188, 224);
          ctx.restore();
        } else if (sc === 'bt_crops') {
          // Damaged leaf + caterpillars
          ctx.save();
          ctx.fillStyle = '#ca8a04';
          ctx.beginPath();
          ctx.ellipse(188, 144, 58, 22, 0, 0, Math.PI * 2);
          ctx.fill();
          drawCaterpillar(ctx, 160, 142, false, 1.1);
          drawCaterpillar(ctx, 212, 146, false, 1.1);
          ctx.fillStyle = '#7f1d1d';
          ctx.font = '800 10.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Phun thuốc sâu hóa học → Ô nhiễm!', 188, 224);
          ctx.restore();
        } else {
          drawVial(ctx, 188, 146, 0.15 * oldU, '#fca5a5', 'Huyết tương', 1.25);
          ctx.save();
          ctx.fillStyle = '#7f1d1d';
          ctx.font = '800 10.2px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Nguồn máu hiếm • Chi phí rất cao', 188, 224);
          ctx.restore();
        }

        // Low gauge
        ctx.save();
        ctx.fillStyle = '#fecaca';
        drawRoundedRect(ctx, 48, 252, 280, 18, 6);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        drawRoundedRect(ctx, 48, 252, 54 * oldU, 18, 6);
        ctx.fill();
        ctx.fillStyle = '#7f1d1d';
        ctx.font = '900 9.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Hiệu suất: ~15%', 188, 288);
        ctx.restore();

        // Arrow
        ctx.save();
        ctx.fillStyle = accent;
        ctx.font = '900 26px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('➔', 380, 184);
        ctx.restore();

        // ---- RIGHT VISUAL CARD: BIOTECH HARVEST ----
        if (newU > 0.02) {
          ctx.save();
          ctx.translate(572, 184);
          ctx.scale(newU, newU);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 2.6;
          drawRoundedRect(ctx, -162, -134, 324, 268, 16);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#4ade80';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('✓ CÔNG NGHỆ GENE (Đột phá)', 0, -108);
          ctx.restore();

          if (sc === 'insulin') {
            drawVial(ctx, 496, 146, newU, '#f472b6', 'Insulin', 1.15);
            drawVial(ctx, 572, 146, newU, '#ec4899', 'Insulin', 1.15);
            drawVial(ctx, 648, 146, newU, '#f472b6', 'Insulin', 1.15);
            ctx.save();
            ctx.fillStyle = '#f9a8d4';
            ctx.font = '800 10.2px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Lên men hàng loạt • 100% chuẩn người!', 572, 224);
            ctx.restore();
          } else if (sc === 'golden_rice') {
            drawBowl(ctx, 572, 148, newU, 'Gạo Vàng (Giàu β-carotene)');
            ctx.save();
            ctx.fillStyle = '#fde047';
            ctx.font = '800 10.2px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Đủ tiền chất Vit. A → Sáng mắt trẻ em!', 572, 224);
            ctx.restore();
          } else if (sc === 'bt_crops') {
            ctx.save();
            ctx.fillStyle = '#22c55e';
            ctx.strokeStyle = '#86efac';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(572, 144, 62, 24, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 11px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Lá Bt xanh tốt (Tự bảo vệ)', 572, 148);
            ctx.fillStyle = '#86efac';
            ctx.font = '800 10.2px Nunito, Inter, sans-serif';
            ctx.fillText('Giảm >70% thuốc trừ sâu • Sạch đất!', 572, 224);
            ctx.restore();
          } else {
            drawVial(ctx, 512, 146, newU, '#ddd6fe', 'Sữa #1', 1.15);
            drawVial(ctx, 572, 146, newU, '#c4b5fd', 'Sữa #2', 1.15);
            drawVial(ctx, 632, 146, newU, '#ddd6fe', 'Sữa #3', 1.15);
            ctx.save();
            ctx.fillStyle = '#c4b5fd';
            ctx.font = '800 10.2px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Vắt sữa thu thuốc mỗi ngày • An toàn!', 572, 224);
            ctx.restore();
          }

          // High gauge
          ctx.save();
          ctx.fillStyle = '#1e293b';
          drawRoundedRect(ctx, 432, 252, 280, 18, 6);
          ctx.fill();
          ctx.fillStyle = '#22c55e';
          drawRoundedRect(ctx, 432, 252, 272 * Math.min(1, newU), 18, 6);
          ctx.fill();
          ctx.fillStyle = '#86efac';
          ctx.font = '900 9.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Hiệu suất & Độ an toàn: ~98%!', 572, 288);
          ctx.restore();
        }

        // Hitboxes Stage 3
        rt.registerHitbox({
          id: 'l12_s3_before',
          infoKey: sc === 'insulin' || sc === 'goat_milk' ? 'app_insulin' : 'app_golden',
          name: { vi: 'Hạn chế Phương pháp Truyền thống', en: 'Traditional Limitations' },
          category: { vi: 'Trước công nghệ gene', en: 'Before Biotech' },
          role: {
            vi: 'Chi phí cao, sản lượng thấp hoặc gây ô nhiễm và dị ứng miễn dịch.',
            en: 'Limited yield, higher cost, or ecological pollution.',
          },
          x: 26,
          y: 50,
          w: 324,
          h: 268,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l12_s3_after',
          infoKey: sc === 'insulin' || sc === 'goat_milk' ? 'app_insulin' : 'app_golden',
          name: { vi: 'Hiệu quả Công nghệ Gene hiện đại', en: 'Biotech Breakthrough' },
          category: { vi: 'Thành tựu thực tiễn', en: 'Real-World Impact' },
          role: {
            vi: 'Tạo sản lượng lớn tinh khiết, nâng cao dinh dưỡng cây trồng hoặc sản xuất dược phẩm sinh học bền vững.',
            en: 'High-yield pure biologics, fortified crops, and sustainable biopharming.',
          },
          x: 410,
          y: 50,
          w: 324,
          h: 268,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // Bottom Summary Rule Strip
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
      sc === 'insulin'
        ? 'Y dược: Gene INS người → Plasmid → E. coli lên men tạo Insulin chuẩn người 100%, giá thành rẻ'
        : sc === 'golden_rice'
        ? 'Gạo vàng: Gene psy + crtI + Promoter nội nhũ → Hạt gạo tích lũy β-carotene (Vitamin A) phòng mù lòa'
        : sc === 'bt_crops'
        ? 'Cây kháng sâu Bt: Gene cry từ VK B. thuringiensis → Protein Bt chỉ diệt sâu (ruột kiềm), an toàn cho người'
        : 'Chăn nuôi Y học: Vi tiêm gene người + Promoter tuyến sữa vào hợp tử Dê → Thu thuốc quý qua vắt sữa',
      width / 2,
      352
    );
    ctx.restore();
  },
};

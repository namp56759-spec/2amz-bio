import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

type ExtraVariant = 'thuan' | 'nghich' | 'dom';

function drawOrganelle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  fill: string,
  scale = 1,
  angle = -0.2,
  glowRing = false
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  if (glowRing) {
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 9.5, angle, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = fill;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 11.5, 7, angle, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Circular extranuclear cpDNA ring inside organelle
  ctx.strokeStyle = fill === '#e2e8f0' ? '#d97706' : '#fef08a';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  kind: 'green' | 'white' | 'variegated',
  scale = 1,
  label?: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Leaf silhouette
  ctx.beginPath();
  ctx.moveTo(-26, 4);
  ctx.quadraticCurveTo(-8, -22, 26, -4);
  ctx.quadraticCurveTo(4, 22, -26, 4);
  ctx.closePath();

  if (kind === 'green') {
    ctx.fillStyle = '#22c55e';
    ctx.strokeStyle = '#15803d';
  } else if (kind === 'white') {
    ctx.fillStyle = '#f1f5f9';
    ctx.strokeStyle = '#64748b';
  } else {
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#15803d';
  }
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();

  // White patches for variegated leaf
  if (kind === 'variegated') {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(-6, -4, 9, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(10, 4, 8, 4.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // Redraw clean border
    ctx.beginPath();
    ctx.moveTo(-26, 4);
    ctx.quadraticCurveTo(-8, -22, 26, -4);
    ctx.quadraticCurveTo(4, 22, -26, 4);
    ctx.closePath();
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Midrib vein
  ctx.strokeStyle = kind === 'white' ? '#94a3b8' : '#14532d';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-28, 5);
  ctx.quadraticCurveTo(0, 0, 20, -2);
  ctx.stroke();

  if (label) {
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, 0, 17);
  }
  ctx.restore();
}

export const SIM_LESSON_10: SimLessonModule = {
  namespace: 'SIM_LESSON_10',
  simType: 'extranuclear',
  title: {
    vi: '🔋 Bài 10: Di truyền gene ngoài nhân (60fps)',
    en: '🔋 Lesson 10: Extranuclear Inheritance (60fps)',
  },
  variantLabel: { vi: 'Chọn phép lai (Cây hoa phấn):', en: 'Cross (Four-o’clock Plant):' },
  variants: [
    { id: 'thuan', label: { vi: 'Lai thuận (♀ Lá Xanh × ♂ Lá Trắng)', en: 'Forward (♀ Green × ♂ White)' }, color: '#22c55e' },
    { id: 'nghich', label: { vi: 'Lai nghịch (♀ Lá Trắng × ♂ Lá Xanh)', en: 'Reciprocal (♀ White × ♂ Green)' }, color: '#64748b' },
    { id: 'dom', label: { vi: 'Cành đốm (♀ Lá Đốm × ♂ Lá Xanh)', en: 'Variegated (♀ Spotted × ♂ Green)' }, color: '#eab308' },
  ],
  stages: [
    {
      id: 'l10_s1',
      title: {
        vi: 'Giai đoạn 1: Nạp Lục lạp vào Trứng (♀) vs Loại bỏ tế bào chất ở Hạt phấn (♂)',
        en: 'Stage 1: Chloroplast Loading in Egg (♀) vs Pollen Exclusion (♂)',
      },
      prepPrompt: {
        vi: 'Chọn phép lai phía trên rồi kéo Bộ Giao tử ♀ & ♂ vào vùng chuẩn bị để xem sự phân bố lục lạp.',
        en: 'Choose a cross above and drag Maternal & Paternal Gametes into the zone to see organelle distribution.',
      },
      animPrompt: {
        vi: 'Lục lạp chứa cpDNA vòng từ cây Mẹ đi vào nạp đầy tế bào chất Trứng; Hạt phấn ♂ bị loại tế bào chất, gần như chỉ giữ nhân đơn bội (n)!',
        en: 'Chloroplasts with circular cpDNA stream from Mother into the Egg; Father’s pollen sheds cytoplasm leaving mostly the haploid nucleus (n)!',
      },
      summaryTitle: {
        vi: 'Đã thấy rõ bất đối xứng tế bào chất Trứng vs Hạt phấn!',
        en: 'Egg vs Pollen Cytoplasm Asymmetry Clear!',
      },
      summaryDesc: {
        vi: '99.9% lục lạp/ty thể nằm ở trứng của mẹ — đây chính là nguồn vật chất di truyền ngoài nhân cho đời con.',
        en: 'Nearly 99.9% of chloroplasts/mitochondria sit in the maternal egg — driving extranuclear inheritance.',
      },
      durationSec: 4.5,
      trayItems: [
        {
          id: 'extra_gametes',
          icon: '🥚',
          name: { vi: 'Trứng ♀ & Hạt phấn ♂ (Lục lạp + Nhân)', en: 'Egg ♀ & Pollen ♂ (Plastids + Nucleus)' },
          roleBadge: { vi: 'DNA vòng ngoài nhân', en: 'Extranuclear cpDNA' },
          desc: {
            vi: 'Nạp lục lạp từ lá Mẹ vào tế bào chất trứng và cho thấy hạt phấn bố chỉ giữ nhân (n).',
            en: 'Loads maternal plastids into egg cytoplasm while pollen strips cytoplasm down to nucleus (n).',
          },
          color: '#22c55e',
        },
      ],
      dropZones: [
        {
          id: 'extra_s1_zone',
          x: 185,
          y: 90,
          w: 390,
          h: 120,
          label: { vi: 'Thả Trứng ♀ & Hạt phấn ♂ tại đây', en: 'Drop Egg & Pollen here' },
          accentColor: '#22c55e',
        },
      ],
    },
    {
      id: 'l10_s2',
      title: {
        vi: 'Giai đoạn 2: Ống phấn nảy mầm, Chặn lục lạp ♂ & Hợp nhất Nhân n + n → 2n',
        en: 'Stage 2: Pollen Tube Growth, Plastid Exclusion & Nuclear Fusion',
      },
      prepPrompt: {
        vi: 'Kéo Ống phấn thụ tinh vào giữa để xem ống phấn dẫn nhân (n) vào trứng và chặn đứng lục lạp của bố ở ngoài!',
        en: 'Drag Pollen Tube Fertilization into the center to deliver nucleus (n) while blocking paternal plastids outside!',
      },
      animPrompt: {
        vi: 'Ống phấn vươn sang tế bào trứng: Lục lạp của bố bị chặn ngoài màng lọc, chỉ nhân (n) đi qua hợp nhất với nhân trứng thành 2n!',
        en: 'Pollen tube extends to the egg: paternal plastids are blocked at the gate while only nucleus (n) fuses with egg nucleus into 2n!',
      },
      summaryTitle: {
        vi: 'Hợp tử 2n nhận Nhân của cả 2 nhưng 100% Tế bào chất của Mẹ!',
        en: 'Zygote Combines Nuclei (2n) but Keeps 100% Maternal Cytoplasm!',
      },
      summaryDesc: {
        vi: 'Mọi lục lạp/ty thể xoay quanh nhân hợp tử 2n đều mang gene của Mẹ — không có đóng góp nào từ lục lạp của Bố.',
        en: 'All chloroplasts/mitochondria orbiting the 2n nucleus come strictly from the mother.',
      },
      durationSec: 4.8,
      trayItems: [
        {
          id: 'pollen_tube',
          icon: '✨',
          name: { vi: 'Ống phấn & Màng lọc tế bào chất', en: 'Pollen Tube & Cytoplasm Filter' },
          roleBadge: { vi: 'Chỉ góp nhân (n)', en: 'Nucleus-Only Entry' },
          desc: {
            vi: 'Dẫn nhân đơn bội ♂ đi vào thụ tinh với nhân trứng tạo 2n và giữ toàn bộ lục lạp bố ở bên ngoài.',
            en: 'Guides male nucleus (n) to fuse into 2n while excluding paternal chloroplasts outside.',
          },
          color: '#6366f1',
        },
      ],
      dropZones: [
        {
          id: 'extra_s2_zone',
          x: 260,
          y: 96,
          w: 240,
          h: 120,
          label: { vi: 'Thả Ống phấn thụ tinh tại đây', en: 'Drop Pollen Tube Fertilization here' },
          accentColor: '#6366f1',
        },
      ],
    },
    {
      id: 'l10_s3',
      title: {
        vi: 'Giai đoạn 3: Nhân đôi Lục lạp, Phân bào F₁ & Nảy mầm Lá (Thuận ≠ Nghịch)',
        en: 'Stage 3: Plastid Replication, F₁ Division & Leaf Sprouting',
      },
      prepPrompt: {
        vi: 'Kéo Cơ chế Phân bào & Nảy mầm F₁ vào khung bên phải để xem hợp tử chia tế bào chất thành lá cây con!',
        en: 'Drag F₁ Division & Sprouting into the right zone to watch zygote cytoplasm partition into offspring leaves!',
      },
      animPrompt: {
        vi: 'Lục lạp tự nhân đôi DNA vòng, phân chia vào các tế bào con rồi phát triển thành chồi lá F₁ — kết quả Lai thuận ≠ Lai nghịch!',
        en: 'Chloroplasts replicate cpDNA, partition into daughter cells, and sprout F₁ leaves — proving Forward ≠ Reciprocal!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Di truyền ngoài nhân theo dòng mẹ!',
        en: 'Extranuclear Maternal Inheritance Complete!',
      },
      summaryDesc: {
        vi: 'Bấm Tạm dừng và chạm vào từng tế bào hoặc lá F₁ để xem tại sao đời con luôn phản ánh tế bào chất của Mẹ.',
        en: 'Pause and click any daughter cell or F₁ leaf to inspect why progeny follow maternal cytoplasm.',
      },
      durationSec: 5.0,
      trayItems: [
        {
          id: 'cyto_divide',
          icon: '🌿',
          name: { vi: 'Phân chia Tế bào chất & Chồi lá F₁', en: 'Cytoplasmic Partitioning & F₁ Sprouts' },
          roleBadge: { vi: 'Thuận ≠ Nghịch', en: 'Forward ≠ Reciprocal' },
          desc: {
            vi: 'Nhân đôi lục lạp của mẹ, phân chia vào tế bào con và nảy mầm kiểu hình lá F₁.',
            en: 'Replicates maternal plastids, distributes them to daughter cells, and sprouts F₁ leaf phenotypes.',
          },
          color: '#10b981',
        },
      ],
      dropZones: [
        {
          id: 'extra_s3_zone',
          x: 270,
          y: 92,
          w: 445,
          h: 176,
          label: { vi: 'Thả Phân chia Hợp tử & Nảy mầm F₁ tại đây', en: 'Drop F₁ Division & Leaf Sprouting here' },
          accentColor: '#10b981',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (_w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'cpDNA', col: '#22c55e', fg: '#ffffff', key: 'mito_chloro' },
      { lbl: 'mtDNA', col: '#10b981', fg: '#ffffff', key: 'mito_chloro' },
      { lbl: '♀Egg', col: '#ec4899', fg: '#ffffff', key: 'egg_cell' },
      { lbl: '♂(n)', col: '#6366f1', fg: '#ffffff', key: 'sperm_cell' },
      { lbl: 'Plastid', col: '#84cc16', fg: '#0f172a', key: 'mito_chloro' },
    ];
    return items.map((it, i) => ({
      id: `l10_brown_${i}`,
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
          it.key === 'egg_cell'
            ? 'Tế bào trứng ♀'
            : it.key === 'sperm_cell'
            ? 'Hạt phấn / Tinh tử ♂'
            : `Bào quan ngoài nhân (${it.lbl})`,
        en:
          it.key === 'egg_cell'
            ? 'Maternal Egg Cell ♀'
            : it.key === 'sperm_cell'
            ? 'Paternal Pollen ♂'
            : `Extranuclear Organelle (${it.lbl})`,
      },
      inspectCategory: { vi: 'Di truyền ngoài nhân', en: 'Extranuclear Genetics' },
      inspectRole: {
        vi:
          it.key === 'egg_cell'
            ? 'Mang khối tế bào chất khổng lồ chứa hàng trăm lục lạp và ty thể truyền cho hợp tử.'
            : it.key === 'sperm_cell'
            ? 'Hầu như không chứa tế bào chất, chỉ đưa nhân đơn bội (n) qua ống phấn để thụ tinh.'
            : 'Chứa phân tử DNA vòng trần (cpDNA / mtDNA) tự nhân đôi độc lập và di truyền theo dòng mẹ.',
        en:
          it.key === 'egg_cell'
            ? 'Carries huge cytoplasm packed with chloroplasts and mitochondria for the zygote.'
            : it.key === 'sperm_cell'
            ? 'Excludes cytoplasm and delivers only its haploid nucleus (n) via the pollen tube.'
            : 'Holds circular DNA (cpDNA / mtDNA) that replicates independently and passes maternally.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang, globalTime } = rt;
    const sc: ExtraVariant =
      variantId === 'nghich' ? 'nghich' : variantId === 'dom' ? 'dom' : 'thuan';

    const momLeafKind: 'green' | 'white' | 'variegated' =
      sc === 'thuan' ? 'green' : sc === 'nghich' ? 'white' : 'variegated';
    const dadLeafKind: 'green' | 'white' = sc === 'thuan' ? 'white' : 'green';

    const momName =
      sc === 'thuan'
        ? lang === 'en'
          ? 'Green Leaf'
          : 'Lá Xanh'
        : sc === 'nghich'
        ? lang === 'en'
          ? 'White Leaf'
          : 'Lá Trắng'
        : lang === 'en'
        ? 'Spotted Leaf'
        : 'Lá Đốm';
    const dadName =
      sc === 'thuan' ? (lang === 'en' ? 'White Leaf' : 'Lá Trắng') : lang === 'en' ? 'Green Leaf' : 'Lá Xanh';

    const momOrgColor = (idx: number): string => {
      if (sc === 'thuan') return '#22c55e';
      if (sc === 'nghich') return '#e2e8f0';
      return idx % 2 === 0 ? '#22c55e' : '#e2e8f0';
    };
    const dadOrgColor = sc === 'thuan' ? '#e2e8f0' : '#22c55e';

    // =========================================================================
    // STAGE 1: CHLOROPLAST LOADING INTO EGG (♀) vs POLLEN CYTOPLASM SHEDDING (♂)
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const loadProg = subStep === 2 ? Math.min(1, p1 / 0.56) : 0;
      const shedProg = subStep === 2 ? Math.max(0, Math.min(1, (p1 - 0.18) / 0.56)) : 0;
      const gaugeProg = subStep === 2 ? Math.max(0, Math.min(1, (p1 - 0.35) / 0.45)) : 0;
      const ruleProg = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p1 - 0.65) / 0.35))) : 0;

      if (subStep === 2 && stageProgress > 0.48) {
        rt.emitMilestone(`l10_s1_load_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(248, 166, sc === 'nghich' ? '#94a3b8' : '#22c55e', 16, 120);
        });
      }
      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l10_s1_shed_${sc}`, () => {
          rt.sfx.snap();
          rt.spawnParticles(528, 166, '#6366f1', 12, 100);
        });
      }

      // Top Guide Strip
      ctx.save();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.94)';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 26, 12, width - 52, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 11px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        subStep === 1
          ? lang === 'en'
            ? 'Drop Maternal Egg & Paternal Pollen below to watch plastid loading vs cytoplasm shedding'
            : 'Kéo thả Bộ Giao tử ♀ & ♂ vào khung bên dưới để xem quá trình nạp lục lạp vào Trứng & loại tế bào chất ở Hạt phấn'
          : lang === 'en'
          ? 'Step 1: Mother’s plastids load & orbit inside the Egg; Father’s pollen sheds cytoplasm leaving nucleus (n)'
          : 'Bước 1: Lục lạp từ cây Mẹ nạp vào quay quanh nhân Trứng; Hạt phấn Bố gạt bỏ tế bào chất chỉ giữ nhân (n)',
        width / 2,
        25
      );
      ctx.restore();

      if (subStep === 2) {
        // ---- LEFT PANEL: MOTHER LEAF -> EGG ----
        ctx.save();
        ctx.fillStyle =
          sc === 'thuan'
            ? 'rgba(240, 253, 244, 0.92)'
            : sc === 'nghich'
            ? 'rgba(248, 250, 252, 0.95)'
            : 'rgba(254, 252, 232, 0.92)';
        ctx.strokeStyle = sc === 'thuan' ? '#22c55e' : sc === 'nghich' ? '#94a3b8' : '#eab308';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 24, 46, 326, 224, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 12.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`♀ ${lang === 'en' ? 'Mother' : 'Cây Mẹ'}: ${momName}`, 38, 66);
        ctx.restore();

        // Maternal Leaf icon (top-left of Mother panel)
        drawLeaf(ctx, 84, 114, momLeafKind, 1.08, lang === 'en' ? 'Leaf Cells' : 'Tế bào lá ♀');

        // Egg Cell (right inside Mother panel)
        const eggX = 248;
        const eggY = 160;
        const eggR = 68;
        ctx.save();
        ctx.fillStyle = sc === 'thuan' ? 'rgba(34, 197, 94, 0.16)' : sc === 'nghich' ? 'rgba(226, 232, 240, 0.55)' : 'rgba(250, 204, 21, 0.15)';
        ctx.strokeStyle = sc === 'thuan' ? '#16a34a' : sc === 'nghich' ? '#64748b' : '#ca8a04';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(eggX, eggY, eggR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Female Haploid Nucleus (n)
        ctx.fillStyle = '#ec4899';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(eggX, eggY, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('n (♀)', eggX, eggY + 0.5);
        ctx.restore();

        // 6 Chloroplasts streaming from Mother Leaf -> Orbiting Egg Nucleus!
        for (let i = 0; i < 6; i++) {
          const stagger = i * 0.09;
          const u = Math.max(0, Math.min(1, (loadProg - stagger) / 0.48));
          const ang = (i / 6) * Math.PI * 2 + globalTime * 0.65;
          const orbitR = 42 + (i % 2) * 8;
          const destX = eggX + Math.cos(ang) * orbitR;
          const destY = eggY + Math.sin(ang) * orbitR;
          const pos = quadBezier(98, 114, 165, 76 + (i % 3) * 20, destX, destY, easeInOutCubic(u));

          // Subtle curved trail during flight
          if (u > 0.04 && u < 0.96) {
            ctx.save();
            ctx.strokeStyle = momOrgColor(i) === '#e2e8f0' ? '#94a3b8' : '#22c55e';
            ctx.globalAlpha = 0.35;
            ctx.lineWidth = 1.6;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(98, 114);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          drawOrganelle(
            ctx,
            pos.x,
            pos.y,
            momOrgColor(i),
            0.78 + 0.22 * u,
            ang * 0.5,
            u > 0.92
          );
        }

        // Mother Bottom caption inside panel
        ctx.save();
        ctx.fillStyle = '#1e293b';
        ctx.font = '800 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          lang === 'en'
            ? 'Egg cytoplasm packed with circular cpDNA'
            : 'Tế bào chất Trứng RẤT LỚN — chứa đầy lục lạp (cpDNA)',
          187,
          252
        );
        ctx.restore();

        // ---- CENTER PANEL: CYTOPLASM VOLUME GAUGE (99.9% vs 0.1%) ----
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.6;
        drawRoundedRect(ctx, 356, 62, 48, 194, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '900 8.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TBC', 380, 77);

        // Female green bar (99%)
        const barH = 112 * gaugeProg;
        ctx.fillStyle = '#22c55e';
        drawRoundedRect(ctx, 366, 204 - barH, 12, Math.max(2, barH), 4);
        ctx.fill();
        // Male tiny bar (1%)
        ctx.fillStyle = '#6366f1';
        drawRoundedRect(ctx, 384, 200, 12, 4, 2);
        ctx.fill();

        ctx.fillStyle = '#86efac';
        ctx.font = '900 8px Nunito, Inter, sans-serif';
        ctx.fillText('♀99%', 372, 222);
        ctx.fillStyle = '#a5b4fc';
        ctx.fillText('♂~0', 391, 222);
        ctx.fillStyle = '#facc15';
        ctx.font = '800 8px Nunito, Inter, sans-serif';
        ctx.fillText(lang === 'en' ? 'Ratio' : 'Tỉ lệ', 380, 240);
        ctx.restore();

        // ---- RIGHT PANEL: FATHER LEAF -> POLLEN (SHEDDING CYTOPLASM) ----
        ctx.save();
        ctx.fillStyle =
          sc === 'thuan' ? 'rgba(248, 250, 252, 0.95)' : 'rgba(239, 246, 255, 0.92)';
        ctx.strokeStyle = sc === 'thuan' ? '#94a3b8' : '#3b82f6';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 410, 46, 326, 224, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 12.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`♂ ${lang === 'en' ? 'Father' : 'Cây Bố'}: ${dadName}`, 424, 66);
        ctx.restore();

        // Paternal Leaf icon (top-right)
        drawLeaf(ctx, 676, 114, dadLeafKind, 1.08, lang === 'en' ? 'Leaf Cells' : 'Tế bào lá ♂');

        // Pollen Grain (left inside Father panel)
        const polX = 508;
        const polY = 160;
        ctx.save();
        // Outer dashed lost-cytoplasm halo shrinking as pollen matures
        const shrinkR = 46 - 20 * shedProg;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(polX, polY, shrinkR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Compact Pollen cell containing mostly Nucleus (n)
        ctx.fillStyle = '#eef2ff';
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(polX, polY, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#4f46e5';
        ctx.beginPath();
        ctx.arc(polX, polY, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('n (♂)', polX, polY + 0.5);
        ctx.restore();

        // Father's plastids pushed OUT / excluded with ✕ mark!
        const ejectSpots = [
          { sx: 530, sy: 132, ex: 575, ey: 106 },
          { sx: 536, sy: 174, ex: 586, ey: 196 },
          { sx: 482, sy: 186, ex: 446, ey: 214 },
        ];
        ejectSpots.forEach((ej) => {
          const curX = ej.sx + (ej.ex - ej.sx) * shedProg;
          const curY = ej.sy + (ej.ey - ej.sy) * shedProg;
          ctx.save();
          ctx.globalAlpha = Math.max(0.28, 1 - shedProg * 0.65);
          drawOrganelle(ctx, curX, curY, dadOrgColor, 0.78, 0.3, false);
          if (shedProg > 0.35) {
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(curX - 6, curY - 6);
            ctx.lineTo(curX + 6, curY + 6);
            ctx.moveTo(curX + 6, curY - 6);
            ctx.lineTo(curX - 6, curY + 6);
            ctx.stroke();
          }
          ctx.restore();
        });

        ctx.save();
        if (shedProg > 0.45) {
          ctx.fillStyle = '#dc2626';
          ctx.font = '900 9.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            lang === 'en' ? 'Cytoplasm shed!' : 'Gạt bỏ tế bào chất!',
            584,
            152
          );
        }
        ctx.fillStyle = '#1e293b';
        ctx.font = '800 10.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          lang === 'en'
            ? 'Pollen carries almost ONLY haploid nucleus (n)'
            : 'Hạt phấn Bố hầu như CHỈ mang nhân (n), không truyền lục lạp',
          573,
          252
        );
        ctx.restore();

        // Bottom Causal Summary Strip
        if (ruleProg > 0.02) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, ruleProg);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, 24, 278, width - 48, 48, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.font = '900 11px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            lang === 'en'
              ? 'WHY MATERNAL INHERITANCE HAPPENS:'
              : 'KẾT QUẢ BƯỚC 1 — NGUYÊN NHÂN DI TRUYỀN THEO DÒNG MẸ:',
            width / 2,
            296
          );
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '700 10.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en'
              ? 'Mother’s egg holds abundant chloroplast cpDNA; Father’s pollen leaves cytoplasm behind → only maternal cpDNA awaits fertilization!'
              : 'Trứng chứa trọn vẹn lục lạp mang cpDNA của Mẹ, còn Hạt phấn chỉ mang nhân (n) → chuẩn bị bước vào thụ tinh!',
            width / 2,
            314
          );
          ctx.restore();
        }

        // Hitboxes for Stage 1
        rt.registerHitbox({
          id: 'l10_s1_egg',
          infoKey: 'egg_cell',
          name: { vi: `♀ Tế bào trứng (${momName})`, en: `♀ Egg Cell (${momName})` },
          category: { vi: 'Giao tử cái giàu tế bào chất', en: 'Cytoplasm-Rich Egg' },
          role: {
            vi: 'Chứa khối tế bào chất rất lớn mang hàng trăm lục lạp (cpDNA vòng) và ty thể truyền trọn vẹn cho hợp tử.',
            en: 'Contains abundant cytoplasm with circular cpDNA chloroplasts and mitochondria passed to the zygote.',
          },
          x: 24,
          y: 46,
          w: 326,
          h: 224,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l10_s1_gauge',
          infoKey: 'mito_chloro',
          name: { vi: 'So sánh tỉ lệ tế bào chất ♀ vs ♂', en: '♀ vs ♂ Cytoplasm Volume Ratio' },
          category: { vi: 'Sự bất đối xứng giao tử', en: 'Gamete Asymmetry' },
          role: {
            vi: 'Trứng đóng góp ~99.9% tế bào chất cho hợp tử, trong khi hạt phấn gần như bằng 0.',
            en: 'Egg contributes ~99.9% of zygote cytoplasm while pollen contributes virtually none.',
          },
          x: 356,
          y: 62,
          w: 48,
          h: 194,
          r: 24,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l10_s1_pollen',
          infoKey: 'sperm_cell',
          name: { vi: `♂ Hạt phấn (${dadName})`, en: `♂ Pollen Grain (${dadName})` },
          category: { vi: 'Giao tử đực chỉ góp nhân', en: 'Nucleus-Only Male Gamete' },
          role: {
            vi: 'Khi hình thành giao tử đực, tế bào chất bị gạt bỏ nên hạt phấn không đem theo lục lạp của cây bố vào hợp tử.',
            en: 'Sheds cytoplasm during male gamete formation, so paternal chloroplasts do not enter the zygote.',
          },
          x: 410,
          y: 46,
          w: 326,
          h: 224,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 2: POLLEN TUBE GROWTH, CYTOPLASM EXCLUSION & NUCLEAR FUSION (n+n=2n)
    // =========================================================================
    else if (stageIndex === 1) {
      const p2 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const tubeProg = subStep === 2 ? Math.min(1, p2 / 0.42) : 0;
      const travelProg = subStep === 2 ? Math.max(0, Math.min(1, (p2 - 0.16) / 0.56)) : 0;
      const fusedProg = subStep === 2 ? Math.max(0, Math.min(1, (p2 - 0.68) / 0.32)) : 0;

      if (subStep === 2 && stageProgress > 0.38) {
        rt.emitMilestone(`l10_s2_block_${sc}`, () => {
          rt.sfx.snap();
          rt.spawnParticles(506, 154, '#ef4444', 10, 95);
        });
      }
      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l10_s2_fuse_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(156, 160, '#7c3aed', 22, 145);
        });
      }

      // Left: Maternal Egg Cell (always visible so dropZone at x:260..500 stays clear!)
      const eggX = 156;
      const eggY = 160;
      ctx.save();
      ctx.fillStyle = sc === 'thuan' ? 'rgba(34, 197, 94, 0.16)' : sc === 'nghich' ? 'rgba(226, 232, 240, 0.55)' : 'rgba(250, 204, 21, 0.16)';
      ctx.strokeStyle = sc === 'thuan' ? '#16a34a' : sc === 'nghich' ? '#64748b' : '#ca8a04';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(eggX, eggY, 78, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Orbiting maternal chloroplasts in Egg
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + globalTime * 0.55;
        const ox = eggX + Math.cos(ang) * 48;
        const oy = eggY + Math.sin(ang) * 48;
        drawOrganelle(ctx, ox, oy, momOrgColor(i), 0.9, ang * 0.4, fusedProg > 0.3);
      }

      // Female Nucleus -> Fused 2n Zygote Nucleus
      ctx.save();
      const nucScale = 1 + 0.18 * fusedProg;
      ctx.fillStyle = fusedProg > 0.35 ? '#7c3aed' : '#ec4899';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(eggX, eggY, 19 * nucScale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(fusedProg > 0.35 ? '2n (♀+♂)' : 'n (♀)', eggX, eggY + 0.5);
      ctx.restore();

      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`♀ ${lang === 'en' ? 'Egg' : 'Trứng'} (${momName})`, eggX, 258);
      ctx.fillStyle = '#475569';
      ctx.font = '800 10px Nunito, Inter, sans-serif';
      ctx.fillText(
        fusedProg > 0.35
          ? lang === 'en'
            ? 'Nucleus 2n + 100% Maternal Plastids!'
            : 'Nhân 2n + 100% Lục lạp của Mẹ!'
          : lang === 'en'
          ? 'Waiting for male nucleus (n)'
          : 'Chờ nhân (n) của bố vào thụ tinh',
        eggX,
        275
      );
      ctx.restore();

      // Right: Paternal Pollen Grain (always visible at x=604, y=160)
      const polX = 604;
      const polY = 160;
      ctx.save();
      ctx.fillStyle = '#eef2ff';
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(polX, polY, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`♂ ${lang === 'en' ? 'Pollen' : 'Hạt phấn'} (${dadName})`, polX, 210);
      ctx.fillStyle = '#64748b';
      ctx.font = '800 10px Nunito, Inter, sans-serif';
      ctx.fillText(lang === 'en' ? 'Delivers nucleus only' : 'Chỉ đưa nhân (n) đi qua ống phấn', polX, 226);
      ctx.restore();

      if (subStep === 2) {
        // 1. Growing Pollen Tube from Pollen (x=574, y=160) -> Egg edge (x=236, y=160)
        const tubeEndX = 574 - (574 - 234) * tubeProg;
        ctx.save();
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.28)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(574, 160);
        ctx.quadraticCurveTo((574 + tubeEndX) / 2, 128, tubeEndX, 160);
        ctx.stroke();

        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(574, 160);
        ctx.quadraticCurveTo((574 + tubeEndX) / 2, 128, tubeEndX, 160);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // 2. Cytoplasm Exclusion Gate right outside pollen tube entrance (x=506)
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(516, 118);
        ctx.lineTo(516, 198);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fef2f2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.4;
        drawRoundedRect(ctx, 444, 72, 144, 38, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b91c1c';
        ctx.font = '900 9.8px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          lang === 'en' ? '⛔ Paternal Plastids Blocked!' : '⛔ Chặn lục lạp của Bố!',
          516,
          87
        );
        ctx.fillStyle = '#7f1d1d';
        ctx.font = '700 8.8px Nunito, Inter, sans-serif';
        ctx.fillText(
          lang === 'en' ? 'Cannot enter egg cell' : 'Không lọt vào được tế bào trứng',
          516,
          101
        );
        ctx.restore();

        // Blocked paternal organelles bouncing gently outside gate (x ~ 530..560)
        for (let j = 0; j < 2; j++) {
          const bounceX = 534 + Math.abs(Math.sin(globalTime * 4 + j)) * 18;
          const bounceY = 142 + j * 34;
          drawOrganelle(ctx, bounceX, bounceY, dadOrgColor, 0.8, 0.2, false);
        }

        // 3. Traveling Male Haploid Nucleus (n) through Pollen Tube -> Fuses with Egg Nucleus!
        if (fusedProg < 0.45) {
          const nucPos = quadBezier(600, 160, 410, 116, eggX + 8, eggY, travelProg);
          ctx.save();
          ctx.fillStyle = '#4f46e5';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(nucPos.x, nucPos.y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 9.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('n (♂)', nucPos.x, nucPos.y + 0.5);
          ctx.restore();
        }

        // 4. Interaction Breakdown Card (bottom center-right)
        if (fusedProg > 0.05) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, fusedProg * 1.4);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#7c3aed';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 272, 214, 456, 100, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#c4b5fd';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(
            lang === 'en' ? 'AFTER FERTILIZATION (ZYGOTE COMPOSITION):' : 'KẾT QUẢ TƯƠNG TÁC SAU THỤ TINH:',
            290,
            238
          );
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 11px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en'
              ? '1. Nucleus (2n): 50% Mother (n) + 50% Father (n) fused'
              : '1. Nhân hợp tử (2n): Kết hợp nhân Mẹ (n) + nhân Bố (n)',
            290,
            264
          );
          ctx.fillStyle = '#4ade80';
          ctx.fillText(
            lang === 'en'
              ? `2. Cytoplasm & cpDNA: 100% FROM MOTHER (${momName}) — Father 0%!`
              : `2. Tế bào chất & cpDNA: 100% TỪ MẸ (${momName}) — Từ Bố = 0%!`,
            290,
            288
          );
          ctx.restore();
        }
      }

      // Stage 2 Hitboxes
      rt.registerHitbox({
        id: 'l10_s2_egg',
        infoKey: 'egg_cell',
        name: { vi: `Hợp tử / Tế bào trứng ♀ (${momName})`, en: `Egg / Zygote ♀ (${momName})` },
        category: { vi: 'Nhân 2n + Tế bào chất Mẹ', en: '2n Nucleus + Maternal Cytoplasm' },
        role: {
          vi: 'Nhận thêm nhân đơn bội (n) từ bố để tạo bộ NST nhân 2n, nhưng giữ nguyên 100% lục lạp của mẹ.',
          en: 'Receives paternal nucleus (n) to form 2n while keeping 100% maternal chloroplasts.',
        },
        x: eggX,
        y: eggY,
        r: 78,
        shape: 'circle',
      });
      rt.registerHitbox({
        id: 'l10_s2_gate',
        infoKey: 'sperm_cell',
        name: { vi: 'Cơ chế chọn lọc qua Ống phấn', en: 'Pollen Tube Cytoplasm Exclusion' },
        category: { vi: 'Màng lọc thụ tinh', en: 'Fertilization Filter' },
        role: {
          vi: 'Chỉ nhân đơn bội (n) của hạt phấn đi dọc ống phấn vào thụ tinh; tế bào chất và lục lạp của bố bị chặn lại bên ngoài.',
          en: 'Only the male haploid nucleus traverses the pollen tube; paternal cytoplasm and plastids stay outside.',
        },
        x: 444,
        y: 72,
        w: 144,
        h: 130,
        r: 40,
        shape: 'rect',
      });
      rt.registerHitbox({
        id: 'l10_s2_pollen',
        infoKey: 'sperm_cell',
        name: { vi: `♂ Hạt phấn (${dadName})`, en: `♂ Pollen (${dadName})` },
        category: { vi: 'Giao tử đực', en: 'Male Gamete' },
        role: {
          vi: 'Chỉ truyền nhân đơn bội (n) cho hợp tử nên màu lá của cây bố KHÔNG di truyền qua gene ngoài nhân.',
          en: 'Passes only its nucleus (n); paternal leaf color via plastids is NOT transmitted.',
        },
        x: polX,
        y: polY,
        r: 34,
        shape: 'circle',
      });
    }

    // =========================================================================
    // STAGE 3: PLASTID REPLICATION, PARTITIONING & F1 LEAF SPROUTING (THUAN vs NGHICH)
    // =========================================================================
    else if (stageIndex === 2) {
      const p3 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const repProg = subStep === 2 ? Math.min(1, p3 / 0.36) : 0;
      const partProg = subStep === 2 ? Math.max(0, Math.min(1, (p3 - 0.22) / 0.48)) : 0;
      const sproutProg = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p3 - 0.56) / 0.34))) : 0;

      if (subStep === 2 && stageProgress > 0.34) {
        rt.emitMilestone(`l10_s3_rep_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(118, 174, sc === 'nghich' ? '#94a3b8' : '#22c55e', 14, 115);
        });
      }
      if (subStep === 2 && stageProgress > 0.72) {
        rt.emitMilestone(`l10_s3_sprout_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(450, 174, '#10b981', 20, 150);
        });
      }

      // Left: Fertilized F1 Zygote (always visible above/left of dropZone x:270!)
      const zygX = 122;
      const zygY = 174;
      ctx.save();
      ctx.fillStyle = sc === 'thuan' ? 'rgba(34, 197, 94, 0.2)' : sc === 'nghich' ? 'rgba(226, 232, 240, 0.6)' : 'rgba(250, 204, 21, 0.2)';
      ctx.strokeStyle = sc === 'thuan' ? '#16a34a' : sc === 'nghich' ? '#64748b' : '#ca8a04';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(zygX, zygY, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#7c3aed';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(zygX, zygY, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('2n', zygX, zygY + 0.5);
      ctx.restore();

      // Replicating organelles inside Zygote (4 -> 8 during repProg!)
      const orgCount = subStep === 2 && repProg > 0.5 ? 8 : 4;
      for (let i = 0; i < orgCount; i++) {
        const ang = (i / orgCount) * Math.PI * 2 + globalTime * 0.7;
        const ox = zygX + Math.cos(ang) * 44;
        const oy = zygY + Math.sin(ang) * 44;
        drawOrganelle(ctx, ox, oy, momOrgColor(i), 0.82, ang * 0.4, subStep === 2 && repProg > 0.3);
      }

      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 12px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lang === 'en' ? 'F₁ Zygote (2n)' : 'Hợp tử F₁ (2n)', zygX, 264);
      ctx.fillStyle = '#475569';
      ctx.font = '800 10px Nunito, Inter, sans-serif';
      ctx.fillText(
        lang === 'en' ? 'Plastids replicate & divide' : 'Lục lạp tự nhân đôi cpDNA',
        zygX,
        281
      );
      ctx.restore();

      rt.registerHitbox({
        id: 'l10_s3_zyg',
        infoKey: 'mito_chloro',
        name: { vi: `Hợp tử F₁ (${momName})`, en: `F₁ Zygote (${momName})` },
        category: { vi: 'Nhân đôi & Phân chia', en: 'Replication & Division' },
        role: {
          vi: 'Các lục lạp mang cpDNA của mẹ tự nhân đôi rồi phân chia theo tế bào chất về các tế bào con F₁.',
          en: 'Maternal chloroplasts replicate cpDNA and distribute into F₁ daughter cells during division.',
        },
        x: zygX,
        y: zygY,
        r: 72,
        shape: 'circle',
      });

      if (subStep === 2) {
        // 3 F1 Offspring Branches arranged cleanly in rows
        const branches: Array<{
          y: number;
          leafKind: 'green' | 'white' | 'variegated';
          orgCols: [string, string];
          labelVi: string;
          labelEn: string;
        }> =
          sc === 'thuan'
            ? [
                { y: 92, leafKind: 'green', orgCols: ['#22c55e', '#22c55e'], labelVi: 'Chồi 1: Lá Xanh', labelEn: 'Shoot 1: Green' },
                { y: 174, leafKind: 'green', orgCols: ['#22c55e', '#22c55e'], labelVi: 'Chồi 2: Lá Xanh', labelEn: 'Shoot 2: Green' },
                { y: 256, leafKind: 'green', orgCols: ['#22c55e', '#22c55e'], labelVi: 'Chồi 3: Lá Xanh', labelEn: 'Shoot 3: Green' },
              ]
            : sc === 'nghich'
            ? [
                { y: 92, leafKind: 'white', orgCols: ['#e2e8f0', '#e2e8f0'], labelVi: 'Chồi 1: Lá Trắng', labelEn: 'Shoot 1: White' },
                { y: 174, leafKind: 'white', orgCols: ['#e2e8f0', '#e2e8f0'], labelVi: 'Chồi 2: Lá Trắng', labelEn: 'Shoot 2: White' },
                { y: 256, leafKind: 'white', orgCols: ['#e2e8f0', '#e2e8f0'], labelVi: 'Chồi 3: Lá Trắng', labelEn: 'Shoot 3: White' },
              ]
            : [
                { y: 92, leafKind: 'green', orgCols: ['#22c55e', '#22c55e'], labelVi: 'Nhận toàn lục lạp Xanh → Lá Xanh', labelEn: 'Green plastids → Green' },
                { y: 174, leafKind: 'variegated', orgCols: ['#22c55e', '#e2e8f0'], labelVi: 'Nhận cả Xanh + Trắng → Lá Đốm', labelEn: 'Mixed plastids → Spotted' },
                { y: 256, leafKind: 'white', orgCols: ['#e2e8f0', '#e2e8f0'], labelVi: 'Nhận toàn lục lạp Trắng → Lá Trắng', labelEn: 'White plastids → White' },
              ];

        branches.forEach((br, idx) => {
          const stagger = idx * 0.1;
          const u = Math.max(0, Math.min(1, (partProg - stagger) / 0.72));
          const cellX = 296;

          // Dividing arrow from Zygote -> Daughter Cell
          ctx.save();
          ctx.strokeStyle = br.leafKind === 'white' ? '#94a3b8' : '#16a34a';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 3]);
          ctx.beginPath();
          ctx.moveTo(192, zygY);
          ctx.quadraticCurveTo(234, (zygY + br.y) / 2, 192 + (cellX - 28 - 192) * u, zygY + (br.y - zygY) * u);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          // Flying organelle migrating along branch into daughter cell
          if (u > 0.02 && u < 0.96) {
            const flyP = quadBezier(170, zygY, 232, (zygY + br.y) / 2, cellX, br.y, u);
            drawOrganelle(ctx, flyP.x, flyP.y, br.orgCols[0], 0.85, 0, true);
          }

          // Daughter Cell Circle (x=296)
          if (u > 0.25) {
            const cPop = easeOutBack(Math.min(1, (u - 0.25) / 0.55));
            ctx.save();
            ctx.translate(cellX, br.y);
            ctx.scale(cPop, cPop);
            ctx.fillStyle =
              br.leafKind === 'green'
                ? 'rgba(34, 197, 94, 0.18)'
                : br.leafKind === 'white'
                ? 'rgba(226, 232, 240, 0.65)'
                : 'rgba(250, 204, 21, 0.2)';
            ctx.strokeStyle = br.leafKind === 'white' ? '#64748b' : '#16a34a';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(0, 0, 28, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();

            drawOrganelle(ctx, cellX - 10, br.y - 9, br.orgCols[0], 0.7 * cPop, -0.2);
            drawOrganelle(ctx, cellX + 10, br.y + 9, br.orgCols[1], 0.7 * cPop, 0.25);
          }

          // Sprouting F1 Leaf Card (x=350..505)
          if (sproutProg > 0.02) {
            const sp = sproutProg;
            ctx.save();
            ctx.globalAlpha = Math.min(1, sp);
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cellX + 30, br.y);
            ctx.lineTo(cellX + 54, br.y);
            ctx.stroke();
            ctx.restore();

            drawLeaf(ctx, 412, br.y - 4, br.leafKind, 0.92 * sp);
            ctx.save();
            ctx.globalAlpha = Math.min(1, sp);
            ctx.fillStyle = '#0f172a';
            ctx.font = '800 9.8px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(lang === 'en' ? br.labelEn : br.labelVi, 412, br.y + 24);
            ctx.restore();
          }

          rt.registerHitbox({
            id: `l10_s3_branch_${idx}`,
            infoKey: 'mito_chloro',
            name: { vi: br.labelVi, en: br.labelEn },
            category: { vi: 'Tế bào con F₁', en: 'F₁ Daughter Cell' },
            role: {
              vi:
                sc === 'dom'
                  ? 'Ở cây lá đốm, sự phân chia tế bào chất mang hỗn hợp lục lạp xanh và trắng diễn ra ngẫu nhiên nên tạo cả cành xanh, cành trắng và cành đốm.'
                  : `Nhận toàn bộ lục lạp từ hợp tử của Mẹ (${momName}) nên phát triển thành lá có màu giống hệt cây Mẹ.`,
              en: 'Receives maternal plastids via cytoplasmic partitioning to determine F₁ leaf phenotype.',
            },
            x: 264,
            y: br.y - 34,
            w: 224,
            h: 68,
            r: 30,
            shape: 'rect',
          });
        });

        // Right Side: Forward vs Reciprocal Comparison Card (x: 506..734, y: 62..288)
        if (sproutProg > 0.15) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, sproutProg);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = sc === 'thuan' ? '#22c55e' : sc === 'nghich' ? '#94a3b8' : '#eab308';
          ctx.lineWidth = 2.2;
          drawRoundedRect(ctx, 504, 62, 230, 224, 15);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#facc15';
          ctx.font = '900 11.5px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            lang === 'en' ? 'PHENOTYPE RESULT F₁' : 'KẾT QUẢ KIỂU HÌNH F₁',
            619,
            86
          );

          ctx.fillStyle = sc === 'thuan' ? '#4ade80' : sc === 'nghich' ? '#e2e8f0' : '#fde047';
          ctx.font = '900 14px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'thuan'
              ? lang === 'en'
                ? '100% Green Leaf'
                : '100% Con Lá Xanh'
              : sc === 'nghich'
              ? lang === 'en'
                ? '100% White Leaf'
                : '100% Con Lá Trắng'
              : lang === 'en'
              ? 'Green / Spotted / White'
              : 'Xanh, Đốm & Trắng',
            619,
            116
          );

          // Divider
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(522, 138);
          ctx.lineTo(716, 138);
          ctx.stroke();

          ctx.fillStyle = '#cbd5e1';
          ctx.font = '800 10.2px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en' ? 'Reciprocal Cross Test:' : 'ĐỐI CHIẾU THUẬN – NGHỊCH:',
            619,
            158
          );
          ctx.fillStyle = sc === 'thuan' ? '#86efac' : '#94a3b8';
          ctx.fillText(
            lang === 'en' ? '• ♀ Green × ♂ White → 100% Green' : '• ♀ Xanh × ♂ Trắng → 100% Xanh',
            619,
            182
          );
          ctx.fillStyle = sc === 'nghich' ? '#f8fafc' : '#94a3b8';
          ctx.fillText(
            lang === 'en' ? '• ♀ White × ♂ Green → 100% White' : '• ♀ Trắng × ♂ Xanh → 100% Trắng',
            619,
            204
          );

          ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 1.2;
          drawRoundedRect(ctx, 520, 224, 198, 44, 9);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fef08a';
          ctx.font = '900 10px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en' ? '⚡ Forward ≠ Reciprocal!' : '⚡ Lai thuận ≠ Lai nghịch!',
            619,
            241
          );
          ctx.fillStyle = '#fde68a';
          ctx.font = '700 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en' ? 'Follows Mother 100%!' : 'Đời con luôn giống Mẹ!',
            619,
            257
          );
          ctx.restore();

          rt.registerHitbox({
            id: 'l10_s3_compare',
            infoKey: 'mito_chloro',
            name: { vi: 'Quy luật Di truyền ngoài nhân (Thuận ≠ Nghịch)', en: 'Extranuclear Rule (Forward ≠ Reciprocal)' },
            category: { vi: 'Kết luận quy luật', en: 'Inheritance Law' },
            role: {
              vi: 'Khi đổi vai trò bố và mẹ (lai thuận ↔ lai nghịch), kết quả F₁ thay đổi hoàn toàn vì chỉ phụ thuộc tế bào chất từ trứng của cây Mẹ.',
              en: 'Swapping maternal and paternal roles reverses F₁ phenotype because progeny depend strictly on maternal egg cytoplasm.',
            },
            x: 504,
            y: 62,
            w: 230,
            h: 224,
            r: 40,
            shape: 'rect',
          });
        }
      }
    }

    // Bottom Summary Rule Strip
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 24, 338, width - 48, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.8px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      sc === 'thuan'
        ? lang === 'en'
          ? 'Forward Cross: ♀ Green × ♂ White → 100% Green F₁ (Maternal Cytoplasmic Inheritance)'
          : 'Lai thuận: ♀ Lá Xanh × ♂ Lá Trắng → 100% Con Lá Xanh (Truyền qua lục lạp trong trứng của Mẹ)'
        : sc === 'nghich'
        ? lang === 'en'
          ? 'Reciprocal Cross: ♀ White × ♂ Green → 100% White F₁ (Forward ≠ Reciprocal!)'
          : 'Lai nghịch: ♀ Lá Trắng × ♂ Lá Xanh → 100% Con Lá Trắng (Lai thuận ≠ Lai nghịch!)'
        : lang === 'en'
        ? 'Variegated Mom (♀ Spotted × ♂ Green) → Random plastid sorting yields Green, Spotted & White branches!'
        : 'Mẹ Lá Đốm (♀ Đốm × ♂ Xanh) → Phân chia ngẫu nhiên tế bào chất tạo cả nhánh Xanh, Đốm và Trắng!',
      width / 2,
      352
    );
    ctx.restore();
  },
};

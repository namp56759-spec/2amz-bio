import {
  drawRoundedRect,
  easeInOutCubic,
  easeOutBack,
  quadBezier,
} from './engine';
import { BrownianMolecule, SimLessonModule } from './types';

type SexVariant = 'carrier' | 'affected_mom' | 'y_linked';

interface AlleleSpec {
  chrKind: 'X' | 'Y';
  label: string;
  baseColor: string;
  alleleTag: string; // 'A', 'a', 'Y', 'Ya', ''
  isMutant: boolean;
}

function getVariantSpec(sc: SexVariant): {
  mom: [AlleleSpec, AlleleSpec];
  dad: [AlleleSpec, AlleleSpec];
} {
  if (sc === 'affected_mom') {
    return {
      mom: [
        { chrKind: 'X', label: 'Xᵃ', baseColor: '#d97706', alleleTag: 'a', isMutant: true },
        { chrKind: 'X', label: 'Xᵃ', baseColor: '#d97706', alleleTag: 'a', isMutant: true },
      ],
      dad: [
        { chrKind: 'X', label: 'Xᴬ', baseColor: '#2563eb', alleleTag: 'A', isMutant: false },
        { chrKind: 'Y', label: 'Y', baseColor: '#64748b', alleleTag: '', isMutant: false },
      ],
    };
  }
  if (sc === 'y_linked') {
    return {
      mom: [
        { chrKind: 'X', label: 'X', baseColor: '#db2777', alleleTag: '', isMutant: false },
        { chrKind: 'X', label: 'X', baseColor: '#db2777', alleleTag: '', isMutant: false },
      ],
      dad: [
        { chrKind: 'X', label: 'X', baseColor: '#2563eb', alleleTag: '', isMutant: false },
        { chrKind: 'Y', label: 'Yᵃ', baseColor: '#dc2626', alleleTag: 'Ya', isMutant: true },
      ],
    };
  }
  // carrier: XᴬXᵃ × XᴬY
  return {
    mom: [
      { chrKind: 'X', label: 'Xᴬ', baseColor: '#ec4899', alleleTag: 'A', isMutant: false },
      { chrKind: 'X', label: 'Xᵃ', baseColor: '#f59e0b', alleleTag: 'a', isMutant: true },
    ],
    dad: [
      { chrKind: 'X', label: 'Xᴬ', baseColor: '#2563eb', alleleTag: 'A', isMutant: false },
      { chrKind: 'Y', label: 'Y', baseColor: '#64748b', alleleTag: '', isMutant: false },
    ],
  };
}

/**
 * Draws a detailed X or Y chromosome with homologous top segment vs non-homologous lower segment.
 * Optionally highlights the allele locus or leaves it blank for docking animation.
 */
function drawDetailedSexChromosome(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number, // top anchor of chromosome alignment (so X and Y align at homologous top!)
  spec: AlleleSpec,
  alleleDockProgress: number, // 0..1
  opts?: { scale?: number; showRegions?: boolean; pulse?: number }
): { locusX: number; locusY: number } {
  const scale = opts?.scale ?? 1;
  const xLen = 68;
  const yLen = 36;
  const h = spec.chrKind === 'X' ? xLen : yLen;
  const homH = 18; // shared top homologous region

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Chromatids body
  // Top homologous segment (lighter tint)
  ctx.strokeStyle = spec.baseColor;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, homH);
  ctx.stroke();

  // Inner highlight on homologous cap
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.lineTo(0, homH - 2);
  ctx.stroke();

  // Lower non-homologous segment
  ctx.strokeStyle = spec.baseColor;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(0, homH);
  ctx.lineTo(0, h);
  ctx.stroke();

  // Divider band marking boundary between homologous & non-homologous region
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, homH);
  ctx.lineTo(6, homH);
  ctx.stroke();

  // Centromere
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 12, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Missing homologous void under Y so students immediately see why X has no partner!
  if (spec.chrKind === 'Y' && opts?.showRegions) {
    ctx.save();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    drawRoundedRect(ctx, -7, yLen + 4, 14, xLen - yLen - 4, 5);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Allele locus band
  const localLocusY = spec.chrKind === 'X' ? 50 : 28;
  if (spec.alleleTag) {
    const dock = easeOutBack(Math.min(1, alleleDockProgress));
    const pulse = opts?.pulse ?? 0;
    const bandColor = spec.isMutant ? '#fef08a' : '#dcfce7';
    const borderCol = spec.isMutant ? '#dc2626' : '#16a34a';

    // Empty locus slot before allele docks
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, -9, localLocusY - 7, 18, 14, 4);
    ctx.fill();
    ctx.stroke();

    if (alleleDockProgress > 0.02) {
      const flyOffsetY = (1 - Math.min(1, alleleDockProgress)) * -26;
      ctx.save();
      ctx.translate(0, localLocusY + flyOffsetY);
      ctx.scale(dock * (1 + pulse * 0.12), dock * (1 + pulse * 0.12));
      ctx.fillStyle = bandColor;
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1.8;
      drawRoundedRect(ctx, -10, -8, 20, 16, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = spec.isMutant ? '#b91c1c' : '#15803d';
      ctx.font = '900 10.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(spec.alleleTag === 'Ya' ? 'Yᵃ' : spec.alleleTag, 0, 0.5);
      ctx.restore();
    }
  }

  // Bottom chromosome label
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 11px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(spec.label, 0, xLen + 6);

  ctx.restore();
  return { locusX: x, locusY: y + localLocusY * scale };
}

function drawMiniChromosomePair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  c1: AlleleSpec,
  c2: AlleleSpec,
  scale = 0.62
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const drawOne = (ox: number, sp: AlleleSpec) => {
    const h = sp.chrKind === 'X' ? 44 : 24;
    ctx.strokeStyle = sp.baseColor;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ox, -22);
    ctx.lineTo(ox, -22 + h);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(ox, -13, 3.3, 0, Math.PI * 2);
    ctx.fill();

    if (sp.alleleTag) {
      const ly = sp.chrKind === 'X' ? 10 : -3;
      ctx.fillStyle = sp.isMutant ? '#fef08a' : '#dcfce7';
      ctx.strokeStyle = sp.isMutant ? '#dc2626' : '#16a34a';
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, ox - 8, ly - 6, 16, 12, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = sp.isMutant ? '#b91c1c' : '#15803d';
      ctx.font = '900 9.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sp.alleleTag === 'Ya' ? 'Yᵃ' : sp.alleleTag, ox, ly + 0.5);
    }
  };

  drawOne(-12, c1);
  drawOne(12, c2);
  ctx.restore();
}

function drawEggCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  spec: AlleleSpec,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  // Outer zona pellucida
  ctx.fillStyle = 'rgba(253, 242, 248, 0.92)';
  ctx.strokeStyle = spec.isMutant ? '#d97706' : '#ec4899';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner cytoplasm ring
  ctx.strokeStyle = 'rgba(236, 72, 153, 0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, radius - 5, 0, Math.PI * 2);
  ctx.stroke();

  // Miniature X rod inside egg
  ctx.strokeStyle = spec.baseColor;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 11);
  ctx.lineTo(x - 10, y + 11);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '900 13px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.label, x + 6, y + 1);
  ctx.restore();
}

function drawSpermCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  spec: AlleleSpec,
  time: number,
  phase: number,
  scale = 1,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Animated undulating flagellum tail pointing upward/rightward
  ctx.strokeStyle = spec.baseColor;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 15);
  for (let s = 1; s <= 18; s++) {
    const ty = 15 + s * 2.1;
    const tx = Math.sin(time * 9 + phase - s * 0.48) * (1.2 + s * 0.34);
    ctx.lineTo(tx, ty);
  }
  ctx.stroke();

  // Sperm head
  ctx.fillStyle = spec.chrKind === 'Y' && spec.isMutant ? '#fef2f2' : '#eff6ff';
  ctx.strokeStyle = spec.baseColor;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Chromosome inside head
  const h = spec.chrKind === 'X' ? 14 : 8;
  ctx.strokeStyle = spec.baseColor;
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, -h / 2);
  ctx.lineTo(-10, h / 2);
  ctx.stroke();

  ctx.fillStyle = spec.isMutant ? '#b91c1c' : '#0f172a';
  ctx.font = '900 12.5px Nunito, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.label, 6, 0.5);
  ctx.restore();
}

function drawArrowLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  u: number,
  color: string,
  dashed = false
): { tipX: number; tipY: number } {
  const s = Math.max(0.01, Math.min(1, u));
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.8;
  if (dashed) ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const steps = 22;
  let px = x1;
  let py = y1;
  let prevX = x1;
  let prevY = y1;
  for (let i = 1; i <= steps; i++) {
    const t = (i / steps) * s;
    const p = quadBezier(x1, y1, cx, cy, x2, y2, t);
    prevX = px;
    prevY = py;
    px = p.x;
    py = p.y;
    ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Arrowhead
  const ang = Math.atan2(py - prevY, px - prevX);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(px - Math.cos(ang - 0.45) * 9, py - Math.sin(ang - 0.45) * 9);
  ctx.lineTo(px - Math.cos(ang + 0.45) * 9, py - Math.sin(ang + 0.45) * 9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  return { tipX: px, tipY: py };
}

function evaluateChild(
  mom: AlleleSpec,
  dad: AlleleSpec,
  sc: SexVariant,
  lang: 'vi' | 'en'
): {
  isDaughter: boolean;
  genotype: string;
  statusType: 'normal' | 'carrier' | 'affected';
  statusText: string;
  explain: string;
} {
  const isDaughter = dad.chrKind === 'X';
  const genotype = `${mom.label}${dad.label}`;

  if (sc === 'y_linked') {
    if (isDaughter) {
      return {
        isDaughter: true,
        genotype: 'XX',
        statusType: 'normal',
        statusText: lang === 'en' ? '✓ Normal (No Y)' : '✓ Bình thường (Không Y)',
        explain:
          lang === 'en'
            ? 'Receives X from mom & X from dad → has no Y chromosome, never expresses Yᵃ.'
            : 'Nhận X từ mẹ và X từ bố → không có NST Y nên không mang allele bệnh Yᵃ.',
      };
    }
    return {
      isDaughter: false,
      genotype: 'XYᵃ',
      statusType: 'affected',
      statusText: lang === 'en' ? '🔴 Affected (Father → Son)' : '🔴 Biểu hiện theo bố!',
      explain:
        lang === 'en'
          ? 'Receives Yᵃ directly from father → 100% of sons express this Y-linked trait.'
          : 'Nhận NST Yᵃ trực tiếp từ bố → 100% con trai biểu hiện giống bố (Di truyền thẳng).',
    };
  }

  // X-linked recessive (carrier or affected_mom)
  if (isDaughter) {
    if (mom.alleleTag === 'a' && dad.alleleTag === 'A') {
      return {
        isDaughter: true,
        genotype: 'XᴬXᵃ',
        statusType: 'carrier',
        statusText: lang === 'en' ? '✓ Normal (Carrier)' : '✓ Bình thường (Mang Xᵃ)',
        explain:
          lang === 'en'
            ? 'Paternal dominant Xᴬ masks maternal recessive Xᵃ → healthy phenotype.'
            : 'Nhận Xᴬ trội từ bố át Xᵃ lặn từ mẹ → kiểu hình bình thường (dị hợp mang gene).',
      };
    }
    return {
      isDaughter: true,
      genotype: 'XᴬXᴬ',
      statusType: 'normal',
      statusText: lang === 'en' ? '✓ Healthy (XᴬXᴬ)' : '✓ Bình thường hoàn toàn',
      explain:
        lang === 'en'
          ? 'Receives two dominant Xᴬ alleles from both parents.'
          : 'Nhận Xᴬ từ mẹ và Xᴬ từ bố → đồng hợp trội khỏe mạnh.',
    };
  }

  // Son (XY)
  if (mom.alleleTag === 'a') {
    return {
      isDaughter: false,
      genotype: 'XᵃY',
      statusType: 'affected',
      statusText: lang === 'en' ? '🔴 Affected (XᵃY)' : '🔴 Bị bệnh (XᵃY)!',
      explain:
        lang === 'en'
          ? 'Receives Xᵃ from mother and Y (lacks A/a locus) from father → 1 Xᵃ expresses immediately!'
          : 'Nhận Xᵃ từ mẹ còn Y từ bố không có đoạn tương ứng để át → biểu hiện bệnh ngay!',
    };
  }
  return {
    isDaughter: false,
    genotype: 'XᴬY',
    statusType: 'normal',
    statusText: lang === 'en' ? '✓ Healthy (XᴬY)' : '✓ Bình thường (XᴬY)',
    explain:
      lang === 'en'
        ? 'Receives dominant Xᴬ from mother and Y from father → healthy son.'
        : 'Nhận Xᴬ trội từ mẹ và Y từ bố → con trai bình thường.',
  };
}

export const SIM_LESSON_9: SimLessonModule = {
  namespace: 'SIM_LESSON_9',
  simType: 'sex_linked',
  title: {
    vi: '⚤ Bài 9: Di truyền liên kết giới tính (60fps)',
    en: '⚤ Lesson 9: Sex-Linked Inheritance (60fps)',
  },
  variantLabel: { vi: 'Chọn sơ đồ phép lai:', en: 'Cross Pattern:' },
  variants: [
    { id: 'carrier', label: { vi: 'Mẹ mang gene (XᴬXᵃ × XᴬY)', en: 'Carrier Mom (XᴬXᵃ × XᴬY)' }, color: '#ec4899' },
    { id: 'affected_mom', label: { vi: 'Di truyền chéo (XᵃXᵃ × XᴬY)', en: 'Criss-Cross (XᵃXᵃ × XᴬY)' }, color: '#f59e0b' },
    { id: 'y_linked', label: { vi: 'Di truyền thẳng (XX × XYᵃ)', en: 'Y-Linked (XX × XYᵃ)' }, color: '#3b82f6' },
  ],
  stages: [
    {
      id: 'l9_s1',
      title: {
        vi: 'Giai đoạn 1: Cấu trúc X vs Y & Tương tác Allele tạo kiểu hình P',
        en: 'Stage 1: X vs Y Structure & Parental Allele Expression',
      },
      prepPrompt: {
        vi: 'Chọn phép lai phía trên rồi kéo Bộ NST & Allele giới tính vào vùng chuẩn bị để quan sát cơ chế biểu hiện ở Bố & Mẹ.',
        en: 'Select a cross above and drag the Sex Chromosomes & Alleles into the zone to watch parental expression.',
      },
      animPrompt: {
        vi: 'Quan sát: Allele gắn vào vùng KHÔNG tương đồng của X (hoặc Y) và tương tác trực tiếp với chiếc còn lại để tạo kiểu hình ở Mẹ (XX) và Bố (XY).',
        en: 'Watch alleles dock onto the non-homologous segment of X (or Y) and interact with their partner chromosome to set P phenotypes.',
      },
      summaryTitle: {
        vi: 'Đã giải mã cơ chế biểu hiện XX vs XY ở P!',
        en: 'Parental XX vs XY Expression Decoded!',
      },
      summaryDesc: {
        vi: 'Giới XY có NST Y ngắn thiếu đoạn tương ứng với X, nên chỉ 1 allele lặn Xᵃ đã biểu hiện bệnh ngay (hoặc Yᵃ biểu hiện ở riêng giới đực).',
        en: 'XY males lack a matching X segment on Y, so a single recessive Xᵃ expresses immediately (or Yᵃ expresses strictly in males).',
      },
      durationSec: 4.5,
      trayItems: [
        {
          id: 'sex_p',
          icon: '⚤',
          name: { vi: 'Cặp NST XX / XY & Allele bệnh', en: 'XX / XY Chromosomes & Alleles' },
          roleBadge: { vi: 'Gắn & Tương tác', en: 'Dock & Interact' },
          desc: {
            vi: 'Đặt allele lên vùng không tương đồng của X hoặc Y và kiểm tra sự che át trội-lặn ở bố mẹ.',
            en: 'Docks alleles onto X or Y non-homologous loci and tests dominant-recessive masking in P.',
          },
          color: '#ec4899',
        },
      ],
      dropZones: [
        {
          id: 'sex_p_zone',
          x: 180,
          y: 84,
          w: 400,
          h: 112,
          label: { vi: 'Thả NST XX / XY & Allele tại đây', en: 'Drop XX / XY & Alleles here' },
          accentColor: '#ec4899',
        },
      ],
    },
    {
      id: 'l9_s2',
      title: {
        vi: 'Giai đoạn 2: Giảm phân tách thành Trứng (♀) & Tinh trùng có đuôi (♂)',
        en: 'Stage 2: Meiosis into Eggs (♀) & Motile Sperm (♂)',
      },
      prepPrompt: {
        vi: 'Kéo Cơ chế Giảm phân vào giữa để phân li NST của Mẹ về Trứng và của Bố về Tinh trùng X, Y.',
        en: 'Drag Meiotic Segregation into the center to separate maternal Eggs and paternal X / Y Sperm.',
      },
      animPrompt: {
        vi: 'Theo dõi thoi phân bào kéo NST vào giao tử: Mẹ chỉ tạo Trứng mang X; Bố tạo 50% Tinh trùng X (sinh gái) và 50% Tinh trùng Y (sinh trai).',
        en: 'Follow chromosomes moving along spindle tracks: Mom makes X eggs; Dad makes 50% X sperm (daughters) and 50% Y sperm (sons).',
      },
      summaryTitle: {
        vi: 'Đã tạo Trứng (X) & Tinh trùng (50% X : 50% Y)!',
        en: 'Eggs (X) & Sperm (50% X : 50% Y) Formed!',
      },
      summaryDesc: {
        vi: 'Tinh trùng X hay Y của bố sẽ quyết định giới tính con, còn X của mẹ mang allele truyền trực tiếp cho con trai.',
        en: 'Father’s X or Y sperm determines child sex, while Mother’s X passes alleles directly to sons.',
      },
      durationSec: 4.6,
      trayItems: [
        {
          id: 'sex_gam',
          icon: '🧬',
          name: { vi: 'Phân li tạo Trứng & Tinh trùng', en: 'Segregate Eggs & Sperm' },
          roleBadge: { vi: 'Giảm phân giới tính', en: 'Sex Meiosis' },
          desc: {
            vi: 'Tách cặp NST giới tính XX và XY theo thoi phân bào về các tế bào trứng và tinh trùng.',
            en: 'Pulls XX and XY pairs along spindle paths into distinct egg and sperm cells.',
          },
          color: '#8b5cf6',
        },
      ],
      dropZones: [
        {
          id: 'sex_gam_zone',
          x: 185,
          y: 150,
          w: 390,
          h: 86,
          label: { vi: 'Thả Giảm phân tạo Trứng & Tinh trùng tại đây', en: 'Drop Egg & Sperm Meiosis here' },
          accentColor: '#8b5cf6',
        },
      ],
    },
    {
      id: 'l9_s3',
      title: {
        vi: 'Giai đoạn 3: Thụ tinh 2×2 — Di truyền Chéo / Di truyền Thẳng ở F₁',
        en: 'Stage 3: 2×2 Fertilization — Criss-Cross / Y-Linked F₁ Outcomes',
      },
      prepPrompt: {
        vi: 'Kéo Thụ tinh vào vùng F₁ bên dưới để xem từng Trứng (♀) kết hợp với từng Tinh trùng (♂) tạo nên 4 tổ hợp Con gái & Con trai!',
        en: 'Drag Fertilization into the F₁ zone below to watch Eggs (♀) fuse with Sperm (♂) into 4 Daughter & Son outcomes!',
      },
      animPrompt: {
        vi: 'Quan sát từng cặp Trứng × Tinh trùng bay xuống hợp nhất, ghép cặp NST và bật mũi tên Di truyền Chéo / Di truyền Thẳng!',
        en: 'Watch each Egg × Sperm pair fuse into an F₁ zygote and follow the glowing Criss-Cross / Y-Linked inheritance arrows!',
      },
      summaryTitle: {
        vi: 'Hoàn tất mô phỏng Thụ tinh & Quy luật Di truyền Giới tính!',
        en: 'Fertilization & Sex-Linked Rules Complete!',
      },
      summaryDesc: {
        vi: 'Bấm nút Tạm dừng để chạm vào từng ô Con gái / Con trai F₁ và xem chi tiết Trứng nào đã thụ tinh với Tinh trùng nào.',
        en: 'Pause anytime and click any F₁ Daughter or Son card to inspect which Egg and Sperm fused to form it.',
      },
      durationSec: 5.4,
      trayItems: [
        {
          id: 'sex_fuse',
          icon: '✨',
          name: { vi: 'Thụ tinh 4 tổ hợp Trứng × Tinh trùng', en: '2×2 Egg × Sperm Fertilization' },
          roleBadge: { vi: 'Chéo / Thẳng', en: 'Criss-Cross / Straight' },
          desc: {
            vi: 'Ghép đôi lần lượt 2 loại Trứng với 2 loại Tinh trùng tạo Con gái (XX) và Con trai (XY) kèm mũi tên đường truyền.',
            en: 'Fuses all 2 Egg × 2 Sperm combinations into Daughters (XX) and Sons (XY) with inheritance arrows.',
          },
          color: '#3b82f6',
        },
      ],
      dropZones: [
        {
          id: 'sex_f1_zone',
          x: 115,
          y: 175,
          w: 530,
          h: 112,
          label: { vi: 'Thả Thụ tinh tạo 4 tổ hợp F₁ tại đây', en: 'Drop 2×2 Fertilization here' },
          accentColor: '#3b82f6',
        },
      ],
    },
  ],

  initLessonState: () => ({}),

  initBrownianPool: (_w, h): BrownianMolecule[] => {
    const items = [
      { lbl: 'Xᴬ', col: '#ec4899', fg: '#ffffff', key: 'chr_x' },
      { lbl: 'Xᵃ', col: '#f59e0b', fg: '#0f172a', key: 'chr_x' },
      { lbl: 'Y', col: '#3b82f6', fg: '#ffffff', key: 'chr_y' },
      { lbl: 'Yᵃ', col: '#ef4444', fg: '#ffffff', key: 'chr_y' },
      { lbl: 'XX/XY', col: '#10b981', fg: '#ffffff', key: 'chr_x' },
    ];
    return items.map((it, i) => ({
      id: `l9_brown_${i}`,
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
        vi: it.key === 'chr_x' ? `NST giới tính X (${it.lbl})` : `NST giới tính Y (${it.lbl})`,
        en: it.key === 'chr_x' ? `X Sex Chromosome (${it.lbl})` : `Y Sex Chromosome (${it.lbl})`,
      },
      inspectCategory: { vi: 'NST Giới tính', en: 'Sex Chromosome' },
      inspectRole: {
        vi:
          it.key === 'chr_x'
            ? 'NST X kích thước lớn, mang nhiều gene (mù màu, máu khó đông...) trên vùng không tương đồng gây di truyền chéo.'
            : 'NST Y ngắn hơn nhiều, vùng không tương đồng thiếu allele át Xᵃ và mang gene quy định tính trạng di truyền thẳng theo bố.',
        en:
          it.key === 'chr_x'
            ? 'Large X chromosome carrying somatic genes on its non-homologous arm causing criss-cross inheritance.'
            : 'Short Y chromosome lacks corresponding X loci and passes Y-linked traits strictly from father to 100% of sons.',
      },
    }));
  },

  renderCanvas: (ctx, rt) => {
    const { width, stageIndex, subStep, stageProgress, variantId, lang, globalTime } = rt;
    const sc = (variantId in { carrier: 1, affected_mom: 1, y_linked: 1 }
      ? variantId
      : 'carrier') as SexVariant;
    const spec = getVariantSpec(sc);

    // =========================================================================
    // STAGE 1: X vs Y STRUCTURE + ALLELE DOCKING + PARENTAL EXPRESSION ANIMATION
    // =========================================================================
    if (stageIndex === 0) {
      const p1 = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const dockProg = subStep === 2 ? Math.min(1, p1 / 0.38) : 0;
      const interactProg = subStep === 2 ? Math.max(0, Math.min(1, (p1 - 0.35) / 0.35)) : 0;
      const outcomeProg = subStep === 2 ? easeOutBack(Math.max(0, Math.min(1, (p1 - 0.58) / 0.28))) : 0;
      const ruleProg = subStep === 2 ? easeInOutCubic(Math.max(0, Math.min(1, (p1 - 0.72) / 0.28))) : 0;

      if (subStep === 2 && stageProgress > 0.36) {
        rt.emitMilestone(`l9_s1_dock_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(112, 136, spec.mom[0].baseColor, 10, 95);
          rt.spawnParticles(506, 136, spec.dad[1].baseColor, 10, 95);
        });
      }
      if (subStep === 2 && stageProgress > 0.68) {
        rt.emitMilestone(`l9_s1_expr_${sc}`, () => {
          rt.sfx.weld();
          rt.spawnParticles(275, 168, '#ec4899', 12, 110);
          rt.spawnParticles(644, 168, '#3b82f6', 12, 110);
        });
      }

      // Guide banner at top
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
            ? 'Drop XX / XY Chromosomes below to compare non-homologous loci & P phenotypes'
            : 'Kéo thả Bộ NST XX & XY vào khung bên dưới để xem allele gắn lên NST và biểu hiện ở P'
          : lang === 'en'
          ? 'Step 1: Dock alleles onto non-homologous X/Y → Compare XX masking vs XY hemizygous expression'
          : 'Bước 1: Gắn allele lên vùng không tương đồng X/Y → So sánh sự che át ở XX và biểu hiện trực tiếp ở XY',
        width / 2,
        25
      );
      ctx.restore();

      if (subStep === 2) {
        // ---- Left Panel: Mother XX ----
        ctx.save();
        ctx.fillStyle = 'rgba(253, 242, 248, 0.92)';
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 26, 48, 344, 190, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#be185d';
        ctx.font = '900 13px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          `♀ ${lang === 'en' ? 'Mother (XX)' : 'Mẹ (XX)'}: ${spec.mom[0].label}${spec.mom[1].label}`,
          42,
          70
        );
        ctx.restore();

        // Region bracket on far left of Mom panel
        ctx.save();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(46, 94);
        ctx.lineTo(40, 94);
        ctx.lineTo(40, 112);
        ctx.lineTo(46, 112);
        ctx.moveTo(46, 114);
        ctx.lineTo(40, 114);
        ctx.lineTo(40, 162);
        ctx.lineTo(46, 162);
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '700 8.5px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(lang === 'en' ? 'Homol.' : 'Tương đồng', 44, 90);
        ctx.fillStyle = '#be185d';
        ctx.fillText(lang === 'en' ? 'X-only' : 'Riêng X', 44, 180);
        ctx.restore();

        const pulse = interactProg > 0 && interactProg < 1 ? Math.sin(interactProg * Math.PI) : 0;
        const mPos1 = drawDetailedSexChromosome(ctx, 102, 94, spec.mom[0], dockProg, {
          showRegions: true,
          pulse,
        });
        const mPos2 = drawDetailedSexChromosome(ctx, 158, 94, spec.mom[1], dockProg, {
          showRegions: true,
          pulse,
        });

        // Allele interaction effect on Mother XX
        if (interactProg > 0.05) {
          ctx.save();
          if (sc === 'carrier') {
            // Glowing masking arc from Xᴬ across to shield Xᵃ
            const shieldEnd = quadBezier(mPos1.locusX, mPos1.locusY, 130, mPos1.locusY - 24, mPos2.locusX, mPos2.locusY, interactProg);
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(mPos1.locusX, mPos1.locusY);
            ctx.quadraticCurveTo(130, mPos1.locusY - 24, shieldEnd.x, shieldEnd.y);
            ctx.stroke();

            if (interactProg > 0.55) {
              ctx.globalAlpha = Math.min(1, (interactProg - 0.55) / 0.45);
              ctx.fillStyle = '#15803d';
              ctx.font = '900 10px Nunito, Inter, sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(lang === 'en' ? 'Xᴬ masks Xᵃ!' : 'Xᴬ át Xᵃ!', 130, 198);
            }
          } else if (sc === 'affected_mom') {
            ctx.strokeStyle = `rgba(220, 38, 38, ${0.4 + 0.5 * interactProg})`;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(mPos1.locusX + 10, mPos1.locusY);
            ctx.lineTo(mPos1.locusX + (mPos2.locusX - mPos1.locusX - 20) * interactProg, mPos2.locusY);
            ctx.stroke();
            if (interactProg > 0.5) {
              ctx.fillStyle = '#b91c1c';
              ctx.font = '900 10px Nunito, Inter, sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(lang === 'en' ? '2× Xᵃ → Expresses!' : '2 chiếc Xᵃ → Bệnh!', 130, 198);
            }
          } else {
            ctx.globalAlpha = interactProg;
            ctx.fillStyle = '#be185d';
            ctx.font = '800 9.5px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(lang === 'en' ? 'No Y chromosome' : 'Không có NST Y', 130, 198);
          }
          ctx.restore();
        }

        // Mother Phenotype Card
        if (outcomeProg > 0.02) {
          ctx.save();
          ctx.translate(278, 152);
          ctx.scale(outcomeProg, outcomeProg);
          const isMomSick = sc === 'affected_mom';
          ctx.fillStyle = isMomSick ? '#fef2f2' : '#f0fdf4';
          ctx.strokeStyle = isMomSick ? '#ef4444' : '#22c55e';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, -78, -56, 156, 112, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isMomSick ? '#b91c1c' : '#15803d';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            isMomSick
              ? lang === 'en'
                ? '🔴 Affected'
                : '🔴 Mắc bệnh'
              : lang === 'en'
              ? '✓ Healthy'
              : '✓ Bình thường',
            0,
            -30
          );
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 11px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'carrier'
              ? lang === 'en'
                ? 'Carrier (XᴬXᵃ)'
                : 'Mang allele lặn Xᵃ'
              : sc === 'affected_mom'
              ? lang === 'en'
                ? 'Homozygous XᵃXᵃ'
                : 'Đồng hợp lặn XᵃXᵃ'
              : lang === 'en'
              ? 'Normal Female (XX)'
              : 'Không mang gene Y',
            0,
            -6
          );
          ctx.fillStyle = '#475569';
          ctx.font = '700 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'carrier'
              ? lang === 'en'
                ? 'Dominant Xᴬ shields Xᵃ'
                : 'Nhờ có Xᴬ trội che át'
              : sc === 'affected_mom'
              ? lang === 'en'
                ? 'Both X carry Xᵃ'
                : 'Không có Xᴬ để át!'
              : lang === 'en'
              ? 'Passes X to all kids'
              : 'Truyền X cho mọi con',
            0,
            22
          );
          ctx.restore();
        }

        // ---- Right Panel: Father XY ----
        ctx.save();
        ctx.fillStyle = 'rgba(239, 246, 255, 0.92)';
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 390, 48, 344, 190, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.font = '900 13px Nunito, Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          `♂ ${lang === 'en' ? 'Father (XY)' : 'Bố (XY)'}: ${spec.dad[0].label}${spec.dad[1].label}`,
          406,
          70
        );
        ctx.restore();

        const dPos1 = drawDetailedSexChromosome(ctx, 444, 94, spec.dad[0], dockProg, {
          showRegions: true,
          pulse,
        });
        const dPos2 = drawDetailedSexChromosome(ctx, 502, 94, spec.dad[1], dockProg, {
          showRegions: true,
          pulse,
        });

        // Allele interaction effect on Father XY
        if (interactProg > 0.05) {
          ctx.save();
          if (sc !== 'y_linked') {
            // Ray shooting from Dad's X locus across into empty dashed void below Y!
            const rayX = dPos1.locusX + 10 + (dPos2.locusX - dPos1.locusX - 18) * interactProg;
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 2.4;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(dPos1.locusX + 10, dPos1.locusY);
            ctx.lineTo(rayX, dPos1.locusY);
            ctx.stroke();
            ctx.setLineDash([]);

            if (interactProg > 0.5) {
              ctx.globalAlpha = Math.min(1, (interactProg - 0.5) / 0.5);
              ctx.fillStyle = '#b45309';
              ctx.font = '900 9.5px Nunito, Inter, sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(
                lang === 'en' ? 'Y lacks locus!' : 'Y thiếu đoạn tương ứng!',
                474,
                198
              );
            }
          } else {
            // Spotlight on Yᵃ non-homologous segment
            ctx.strokeStyle = `rgba(220, 38, 38, ${0.45 + 0.5 * interactProg})`;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(dPos2.locusX, dPos2.locusY, 13 + 3 * Math.sin(globalTime * 5), 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#b91c1c';
            ctx.font = '900 9.5px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(
              lang === 'en' ? 'Yᵃ unique to males!' : 'Chỉ NST Y có gene Yᵃ!',
              474,
              198
            );
          }
          ctx.restore();
        }

        // Father Phenotype Card
        if (outcomeProg > 0.02) {
          ctx.save();
          ctx.translate(642, 152);
          ctx.scale(outcomeProg, outcomeProg);
          const isDadTrait = sc === 'y_linked';
          ctx.fillStyle = isDadTrait ? '#fef2f2' : '#f0fdf4';
          ctx.strokeStyle = isDadTrait ? '#ef4444' : '#22c55e';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, -78, -56, 156, 112, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isDadTrait ? '#b91c1c' : '#15803d';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            isDadTrait
              ? lang === 'en'
                ? '🔴 Expresses Yᵃ'
                : '🔴 Biểu hiện tính trạng'
              : lang === 'en'
              ? '✓ Healthy'
              : '✓ Bình thường',
            0,
            -30
          );
          ctx.fillStyle = '#0f172a';
          ctx.font = '800 11px Nunito, Inter, sans-serif';
          ctx.fillText(
            isDadTrait
              ? lang === 'en'
                ? 'Y-linked Father (XYᵃ)'
                : 'Mang allele Yᵃ trên Y'
              : lang === 'en'
              ? 'Hemizygous XᴬY'
              : 'Chỉ có 1 Xᴬ (XᴬY)',
            0,
            -6
          );
          ctx.fillStyle = '#475569';
          ctx.font = '700 9.5px Nunito, Inter, sans-serif';
          ctx.fillText(
            isDadTrait
              ? lang === 'en'
                ? 'Passes Yᵃ to all sons'
                : 'Truyền Yᵃ cho 100% trai'
              : lang === 'en'
              ? '1 recessive Xᵃ = sick'
              : 'Nếu nhận 1 Xᵃ → bệnh ngay!',
            0,
            22
          );
          ctx.restore();
        }

        // ---- Bottom Interactive Comparison Panel ----
        if (ruleProg > 0.02) {
          ctx.save();
          ctx.globalAlpha = ruleProg;
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.8;
          drawRoundedRect(ctx, 26, 250, width - 52, 74, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#facc15';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            lang === 'en'
              ? 'KEY MECHANISM: Why X & Y behave differently from autosomes'
              : 'CƠ CHẾ CỐT LÕI: Vì sao gen trên NST giới tính biểu hiện khác giới đực - cái?',
            width / 2,
            272
          );
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '700 11px Nunito, Inter, sans-serif';
          ctx.fillText(
            sc === 'y_linked'
              ? lang === 'en'
                ? 'Allele sits on non-homologous Y segment → Only XY males inherit Y from father; XX females never receive it.'
                : 'Gene nằm trên vùng không tương đồng của Y → Chỉ có ở giới XY, truyền thẳng Bố (XYᵃ) → 100% Con trai (XYᵃ).'
              : lang === 'en'
              ? 'In XX females, Xᴬ masks Xᵃ. In XY males, Y lacks the locus → a single recessive Xᵃ expresses immediately!'
              : 'Ở nữ (XX), 1 chiếc Xᴬ đủ che át Xᵃ. Ở nam (XY), NST Y ngắn KHÔNG có allele tương ứng nên chỉ 1 Xᵃ đã biểu hiện bệnh!',
            width / 2,
            298
          );
          ctx.restore();
        }

        // Register detailed Stage 1 hitboxes
        rt.registerHitbox({
          id: 'l9_s1_mom',
          infoKey: 'chr_x',
          name: { vi: `♀ Cặp NST Mẹ (${spec.mom[0].label}${spec.mom[1].label})`, en: `♀ Maternal XX (${spec.mom[0].label}${spec.mom[1].label})` },
          category: { vi: 'Giới đồng giao tử XX', en: 'Homogametic XX' },
          role: {
            vi:
              sc === 'carrier'
                ? 'Mẹ có 2 chiếc X nên Xᴬ trội che lấp hoàn toàn Xᵃ lặn → Mẹ bình thường nhưng mang gene gây bệnh truyền cho đời con.'
                : sc === 'affected_mom'
                ? 'Mẹ có cả 2 chiếc Xᵃ lặn (XᵃXᵃ) nên biểu hiện bệnh và sẽ truyền Xᵃ cho 100% con trai.'
                : 'Mẹ có cặp XX, không mang NST Y nên không thể mang hay truyền tính trạng trên vùng không tương đồng của Y.',
            en: 'Maternal XX chromosomes pair homologously along their full length.',
          },
          x: 26,
          y: 48,
          w: 344,
          h: 190,
          r: 50,
          shape: 'rect',
        });
        rt.registerHitbox({
          id: 'l9_s1_dad',
          infoKey: 'chr_y',
          name: { vi: `♂ Cặp NST Bố (${spec.dad[0].label}${spec.dad[1].label})`, en: `♂ Paternal XY (${spec.dad[0].label}${spec.dad[1].label})` },
          category: { vi: 'Giới dị giao tử XY', en: 'Heterogametic XY' },
          role: {
            vi:
              sc === 'y_linked'
                ? 'Bố mang allele Yᵃ trên vùng không tương đồng của NST Y → Luôn biểu hiện và truyền thẳng cho 100% con trai.'
                : 'Bố chỉ có 1 chiếc X (chiếc Y ngắn hơn thiếu đoạn tương ứng). Vì vậy X từ bố chỉ truyền cho con gái, còn con trai nhận Y từ bố.',
            en: 'Paternal XY has a short Y lacking most X loci, causing hemizygous X expression.',
          },
          x: 390,
          y: 48,
          w: 344,
          h: 190,
          r: 50,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 2: MEIOTIC SEGREGATION INTO REAL EGGS (♀) & MOTILE SPERM (♂)
    // =========================================================================
    else if (stageIndex === 1) {
      const gamProg = subStep === 2 ? easeInOutCubic(stageProgress) : 0;
      const splitProg = Math.min(1, gamProg / 0.72);
      const badgeProg = easeOutBack(Math.max(0, Math.min(1, (gamProg - 0.65) / 0.35)));

      if (subStep === 2 && stageProgress > 0.62) {
        rt.emitMilestone(`l9_s2_gam_${sc}`, () => {
          rt.sfx.pair();
          rt.spawnParticles(108, 224, spec.mom[0].baseColor, 12, 110);
          rt.spawnParticles(262, 224, spec.mom[1].baseColor, 12, 110);
          rt.spawnParticles(498, 224, spec.dad[0].baseColor, 12, 110);
          rt.spawnParticles(652, 224, spec.dad[1].baseColor, 12, 110);
        });
      }

      // Top Parents strip (compact, sits cleanly above dropZone y: 150)
      ctx.save();
      ctx.fillStyle = 'rgba(253, 242, 248, 0.92)';
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 40, 44, 290, 80, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#be185d';
      ctx.font = '900 12.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`♀ ${lang === 'en' ? 'Mother' : 'Mẹ'}: ${spec.mom[0].label}${spec.mom[1].label}`, 185, 63);
      drawMiniChromosomePair(ctx, 185, 96, spec.mom[0], spec.mom[1], 0.72);

      ctx.fillStyle = 'rgba(239, 246, 255, 0.92)';
      ctx.strokeStyle = '#3b82f6';
      drawRoundedRect(ctx, 430, 44, 290, 80, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d4ed8';
      ctx.fillText(`♂ ${lang === 'en' ? 'Father' : 'Bố'}: ${spec.dad[0].label}${spec.dad[1].label}`, 575, 63);
      drawMiniChromosomePair(ctx, 575, 96, spec.dad[0], spec.dad[1], 0.72);
      ctx.restore();

      rt.registerHitbox({
        id: 'l9_s2_mom_p',
        infoKey: 'chr_x',
        name: { vi: `Tế bào sinh trứng Mẹ (${spec.mom[0].label}${spec.mom[1].label})`, en: `Maternal Oocyte (${spec.mom[0].label}${spec.mom[1].label})` },
        category: { vi: 'Giảm phân cái', en: 'Female Meiosis' },
        role: { vi: 'Qua giảm phân phân li cặp XX để mỗi trứng chỉ nhận đúng 1 NST X.', en: 'Meiosis splits XX so every egg receives exactly one X chromosome.' },
        x: 40,
        y: 44,
        w: 290,
        h: 80,
        r: 40,
        shape: 'rect',
      });
      rt.registerHitbox({
        id: 'l9_s2_dad_p',
        infoKey: 'chr_y',
        name: { vi: `Tế bào sinh tinh Bố (${spec.dad[0].label}${spec.dad[1].label})`, en: `Paternal Spermatocyte (${spec.dad[0].label}${spec.dad[1].label})` },
        category: { vi: 'Giảm phân đực', en: 'Male Meiosis' },
        role: { vi: 'Qua giảm phân tách cặp XY thành 50% tinh trùng mang X và 50% tinh trùng mang Y.', en: 'Meiosis splits XY into 50% X sperm and 50% Y sperm.' },
        x: 430,
        y: 44,
        w: 290,
        h: 80,
        r: 40,
        shape: 'rect',
      });

      if (subStep === 2) {
        const targets = [
          { sx: 168, sy: 120, cx: 125, cy: 162, tx: 108, ty: 224, spec: spec.mom[0], isSperm: false },
          { sx: 202, sy: 120, cx: 245, cy: 162, tx: 262, ty: 224, spec: spec.mom[1], isSperm: false },
          { sx: 558, sy: 120, cx: 515, cy: 162, tx: 498, ty: 220, spec: spec.dad[0], isSperm: true },
          { sx: 592, sy: 120, cx: 635, cy: 162, tx: 652, ty: 220, spec: spec.dad[1], isSperm: true },
        ];

        // Spindle dashed guide curves + moving gametes
        targets.forEach((tg, idx) => {
          ctx.save();
          ctx.strokeStyle = tg.spec.baseColor;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(tg.sx, tg.sy);
          ctx.quadraticCurveTo(tg.cx, tg.cy, tg.tx, tg.ty);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          const pos = quadBezier(tg.sx, tg.sy, tg.cx, tg.cy, tg.tx, tg.ty, splitProg);
          const cellScale = 0.45 + 0.55 * splitProg;
          if (!tg.isSperm) {
            drawEggCell(ctx, pos.x, pos.y, 31 * cellScale, tg.spec, Math.min(1, 0.25 + splitProg * 0.75));
          } else {
            drawSpermCell(
              ctx,
              pos.x,
              pos.y,
              tg.spec,
              globalTime,
              idx * 1.4,
              cellScale,
              Math.min(1, 0.25 + splitProg * 0.75)
            );
          }
        });

        // Gamete Ratio & Sex-determination Badges (appear as gametes land)
        if (badgeProg > 0.02) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, badgeProg);

          // Eggs label box
          ctx.fillStyle = '#fdf2f8';
          ctx.strokeStyle = '#f472b6';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, 42, 266, 286, 56, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#be185d';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            sc === 'carrier'
              ? lang === 'en'
                ? '♀ Eggs: 1/2 Xᴬ : 1/2 Xᵃ'
                : '♀ Trứng: 1/2 Xᴬ : 1/2 Xᵃ'
              : sc === 'affected_mom'
              ? lang === 'en'
                ? '♀ Eggs: 100% Xᵃ (All carry allele a!)'
                : '♀ Trứng: 100% Xᵃ (Mọi trứng đều mang a!)'
              : lang === 'en'
              ? '♀ Eggs: 100% X (Never Y)'
              : '♀ Trứng: 100% mang X (Không có Y)',
            185,
            288
          );
          ctx.fillStyle = '#64748b';
          ctx.font = '700 10px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en'
              ? 'Every egg provides 1 X chromosome to every child'
              : 'Mỗi trứng chỉ truyền 1 NST X (cơ thể đồng giao tử)',
            185,
            308
          );

          // Sperm label box
          ctx.fillStyle = '#eff6ff';
          ctx.strokeStyle = '#60a5fa';
          drawRoundedRect(ctx, 432, 266, 286, 56, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1d4ed8';
          ctx.font = '900 12px Nunito, Inter, sans-serif';
          ctx.fillText(
            `♂ ${lang === 'en' ? 'Sperm' : 'Tinh trùng'}: 1/2 ${spec.dad[0].label} : 1/2 ${spec.dad[1].label}`,
            575,
            288
          );
          ctx.fillStyle = '#475569';
          ctx.font = '700 10px Nunito, Inter, sans-serif';
          ctx.fillText(
            lang === 'en'
              ? '← X sperm makes Daughters | Y sperm makes Sons →'
              : '← Tinh trùng X sinh Gái | Tinh trùng Y sinh Trai →',
            575,
            308
          );

          // Center Bridge Card explaining Sex Determination
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, 336, 166, 88, 128, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#c4b5fd';
          ctx.font = '900 10.5px Nunito, Inter, sans-serif';
          ctx.fillText(lang === 'en' ? 'SEX' : 'GIỚI TÍNH', 380, 188);
          ctx.fillText(lang === 'en' ? 'DECIDER' : 'DO BỐ', 380, 202);
          ctx.fillStyle = '#f9a8d4';
          ctx.font = '800 10px Nunito, Inter, sans-serif';
          ctx.fillText('♀ = 100% X', 380, 232);
          ctx.fillStyle = '#93c5fd';
          ctx.fillText('♂ = 50% X', 380, 254);
          ctx.fillStyle = '#facc15';
          ctx.fillText('   50% Y', 380, 272);
          ctx.restore();
        }

        // Hitboxes for all 4 gametes + Center Bridge
        targets.forEach((tg, idx) => {
          rt.registerHitbox({
            id: `l9_s2_gam_${idx}`,
            infoKey: tg.spec.chrKind === 'Y' ? 'chr_y' : 'chr_x',
            name: {
              vi: `${tg.isSperm ? 'Tinh trùng ♂' : 'Trứng ♀'}: ${tg.spec.label}`,
              en: `${tg.isSperm ? 'Paternal Sperm ♂' : 'Maternal Egg ♀'}: ${tg.spec.label}`,
            },
            category: { vi: tg.isSperm ? 'Giao tử đực (1/2)' : 'Giao tử cái (1/2)', en: 'Haploid Gamete' },
            role: {
              vi: tg.isSperm
                ? tg.spec.chrKind === 'Y'
                  ? `Tinh trùng mang ${tg.spec.label} sẽ thụ tinh với Trứng X để sinh Con trai (XY) — truyền thẳng đặc điểm trên Y.`
                  : `Tinh trùng mang ${tg.spec.label} sẽ thụ tinh với Trứng X để sinh Con gái (XX).`
                : `Trứng mang ${tg.spec.label} của mẹ khi gặp tinh trùng Y sẽ truyền trực tiếp NST X này cho Con trai!`,
              en: tg.isSperm
                ? `Sperm carrying ${tg.spec.label} determines daughter (if X) or son (if Y).`
                : `Egg carrying ${tg.spec.label} passes this X directly to both sons and daughters.`,
            },
            x: tg.tx,
            y: tg.ty,
            r: 34,
            shape: 'circle',
          });
        });

        rt.registerHitbox({
          id: 'l9_s2_bridge',
          infoKey: 'chr_y',
          name: { vi: 'Cơ chế xác định giới tính XX / XY', en: 'XX / XY Sex Determination' },
          category: { vi: 'Vai trò tinh trùng X & Y', en: 'Sperm Role' },
          role: {
            vi: 'Mọi Trứng đều mang X, nên giới tính đời con phụ thuộc hoàn toàn vào việc tinh trùng mang X (tạo XX) hay mang Y (tạo XY) thụ tinh.',
            en: 'All eggs carry X, so father’s X vs Y sperm decides XX vs XY offspring.',
          },
          x: 336,
          y: 166,
          w: 88,
          h: 128,
          r: 20,
          shape: 'rect',
        });
      }
    }

    // =========================================================================
    // STAGE 3: 2x2 FERTILIZATION (EGGS × SPERM) -> 4 F1 ZYGOTE CARDS + ARROWS
    // =========================================================================
    else if (stageIndex === 2) {
      const f1Raw = subStep === 2 ? stageProgress : 0;

      // Top Source Gametes (always visible above dropZone y: 175!)
      ctx.save();
      // Left Source: Maternal Eggs
      ctx.fillStyle = 'rgba(253, 242, 248, 0.92)';
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 1.8;
      drawRoundedRect(ctx, 30, 44, 336, 86, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#be185d';
      ctx.font = '900 11.5px Nunito, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lang === 'en' ? '♀ 2 Maternal Eggs (1/2 each)' : '♀ 2 loại Trứng của Mẹ (1/2 mỗi loại)', 198, 62);

      // Right Source: Paternal Sperm
      ctx.fillStyle = 'rgba(239, 246, 255, 0.92)';
      ctx.strokeStyle = '#3b82f6';
      drawRoundedRect(ctx, 394, 44, 336, 86, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d4ed8';
      ctx.fillText(lang === 'en' ? '♂ 2 Paternal Sperm (1/2 X : 1/2 Y)' : '♂ 2 loại Tinh trùng của Bố (1/2 X : 1/2 Y)', 562, 62);
      ctx.restore();

      const eggPos = [
        { x: 112, y: 98, spec: spec.mom[0] },
        { x: 282, y: 98, spec: spec.mom[1] },
      ];
      const spermPos = [
        { x: 478, y: 94, spec: spec.dad[0] },
        { x: 648, y: 94, spec: spec.dad[1] },
      ];

      eggPos.forEach((e, i) => {
        drawEggCell(ctx, e.x, e.y, 22, e.spec, 1);
        rt.registerHitbox({
          id: `l9_s3_egg_${i}`,
          infoKey: 'chr_x',
          name: { vi: `Trứng ${i + 1} của Mẹ: ${e.spec.label}`, en: `Maternal Egg ${i + 1}: ${e.spec.label}` },
          category: { vi: 'Giao tử cái (1/2)', en: 'Egg (1/2)' },
          role: {
            vi: `Trứng ${e.spec.label} kết hợp với Tinh trùng X sinh Con gái, kết hợp với Tinh trùng Y sinh Con trai.`,
            en: `Egg ${e.spec.label} pairs with X sperm (daughters) or Y sperm (sons).`,
          },
          x: e.x,
          y: e.y,
          r: 25,
          shape: 'circle',
        });
      });

      spermPos.forEach((sp, i) => {
        drawSpermCell(ctx, sp.x, sp.y, sp.spec, globalTime, i * 1.5, 0.72, 1);
        rt.registerHitbox({
          id: `l9_s3_sperm_${i}`,
          infoKey: sp.spec.chrKind === 'Y' ? 'chr_y' : 'chr_x',
          name: { vi: `Tinh trùng ${i + 1} của Bố: ${sp.spec.label}`, en: `Paternal Sperm ${i + 1}: ${sp.spec.label}` },
          category: { vi: 'Giao tử đực (1/2)', en: 'Sperm (1/2)' },
          role: {
            vi:
              sp.spec.chrKind === 'X'
                ? `Tinh trùng mang ${sp.spec.label} của Bố kết hợp với Trứng để tạo Con gái (XX) — mang nửa bộ NST giới tính từ bố.`
                : `Tinh trùng mang ${sp.spec.label} của Bố kết hợp với Trứng để tạo Con trai (XY).`,
            en: `Sperm carrying ${sp.spec.label} produces daughters (if X) or sons (if Y).`,
          },
          x: sp.x,
          y: sp.y,
          r: 25,
          shape: 'circle',
        });
      });

      if (subStep === 2) {
        // 4 F1 Combinations:
        // Left 2 slots (Daughters XX): Mom0×Dad0, Mom1×Dad0
        // Right 2 slots (Sons XY): Mom0×Dad1, Mom1×Dad1
        const combos = [
          { eggIdx: 0, spermIdx: 0, x: 30, w: 162, stagger: 0.0 },
          { eggIdx: 1, spermIdx: 0, x: 204, w: 162, stagger: 0.14 },
          { eggIdx: 0, spermIdx: 1, x: 394, w: 162, stagger: 0.28 },
          { eggIdx: 1, spermIdx: 1, x: 568, w: 162, stagger: 0.42 },
        ];

        // Group Headers ("♀ Con gái XX" & "♂ Con trai XY")
        ctx.save();
        ctx.fillStyle = '#fce7f3';
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 1.4;
        drawRoundedRect(ctx, 30, 140, 336, 22, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#be185d';
        ctx.font = '900 11px Nunito, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          lang === 'en' ? '♀ F₁ DAUGHTERS (XX) — 50% of progeny' : '♀ NHÓM CON GÁI F₁ (XX) — 50% tổng số con',
          198,
          151
        );

        ctx.fillStyle = '#dbeafe';
        ctx.strokeStyle = '#60a5fa';
        drawRoundedRect(ctx, 394, 140, 336, 22, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1d4ed8';
        ctx.fillText(
          lang === 'en' ? '♂ F₁ SONS (XY) — 50% of progeny' : '♂ NHÓM CON TRAI F₁ (XY) — 50% tổng số con',
          562,
          151
        );
        ctx.restore();

        combos.forEach((cb, idx) => {
          const egg = eggPos[cb.eggIdx];
          const sp = spermPos[cb.spermIdx];
          const localU = Math.max(0, Math.min(1, (f1Raw - cb.stagger) / 0.36));
          const cardPop = localU > 0.62 ? easeOutBack(Math.min(1, (localU - 0.62) / 0.38)) : 0;
          const slotCx = cb.x + cb.w / 2;
          const slotCy = 242;

          if (localU > 0.72) {
            rt.emitMilestone(`l9_s3_fuse_${sc}_${idx}`, () => {
              rt.sfx.weld();
              rt.spawnParticles(slotCx, slotCy, idx < 2 ? '#ec4899' : '#3b82f6', 10, 105);
            });
          }

          // Empty slot outline before fusion
          ctx.save();
          ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
          ctx.strokeStyle = idx < 2 ? '#fbcfe8' : '#bfdbfe';
          ctx.lineWidth = 1.6;
          drawRoundedRect(ctx, cb.x, 168, cb.w, 154, 12);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          // Flying Egg & Sperm arcs before fusion completes
          if (localU > 0 && localU < 0.85) {
            const flyU = easeInOutCubic(Math.min(1, localU / 0.72));
            const ePos = quadBezier(egg.x, egg.y, (egg.x + slotCx) / 2, 145, slotCx - 16, slotCy - 6, flyU);
            const sPos = quadBezier(sp.x, sp.y, (sp.x + slotCx) / 2, 145, slotCx + 16, slotCy - 6, flyU);

            ctx.save();
            ctx.strokeStyle = 'rgba(148,163,184,0.45)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(egg.x, egg.y);
            ctx.lineTo(ePos.x, ePos.y);
            ctx.moveTo(sp.x, sp.y);
            ctx.lineTo(sPos.x, sPos.y);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            drawEggCell(ctx, ePos.x, ePos.y, 14, egg.spec, 0.95);
            drawSpermCell(ctx, sPos.x, sPos.y, sp.spec, globalTime, idx, 0.55, 0.95);
          }

          // Result F1 Card
          const info = evaluateChild(egg.spec, sp.spec, sc, lang);
          if (cardPop > 0.02) {
            ctx.save();
            ctx.translate(slotCx, slotCy);
            ctx.scale(cardPop, cardPop);

            const bg =
              info.statusType === 'affected'
                ? '#450a0a'
                : info.statusType === 'carrier'
                ? '#1e293b'
                : '#0f172a';
            const border =
              info.statusType === 'affected'
                ? '#ef4444'
                : info.isDaughter
                ? '#ec4899'
                : '#3b82f6';

            ctx.fillStyle = bg;
            ctx.strokeStyle = border;
            ctx.lineWidth = 2.4;
            drawRoundedRect(ctx, -cb.w / 2, -74, cb.w, 148, 12);
            ctx.fill();
            ctx.stroke();

            // Origin line: Egg + Sperm
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '800 9.5px Nunito, Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(
              `${lang === 'en' ? 'Egg' : 'Trứng'} ${egg.spec.label} + ${lang === 'en' ? 'Sperm' : 'T.trùng'} ${sp.spec.label}`,
              0,
              -55
            );

            // Visual chromosome pair inside F1 card!
            drawMiniChromosomePair(ctx, 0, -22, egg.spec, sp.spec, 0.72);

            // Genotype
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 15px Nunito, Inter, sans-serif';
            ctx.fillText(info.genotype, 0, 14);

            // Status pill
            ctx.fillStyle =
              info.statusType === 'affected'
                ? 'rgba(239, 68, 68, 0.25)'
                : info.statusType === 'carrier'
                ? 'rgba(245, 158, 11, 0.22)'
                : 'rgba(34, 197, 94, 0.22)';
            ctx.strokeStyle =
              info.statusType === 'affected'
                ? '#f87171'
                : info.statusType === 'carrier'
                ? '#fbbf24'
                : '#4ade80';
            ctx.lineWidth = 1.2;
            drawRoundedRect(ctx, -cb.w / 2 + 8, 28, cb.w - 16, 32, 7);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle =
              info.statusType === 'affected'
                ? '#fca5a5'
                : info.statusType === 'carrier'
                ? '#fde68a'
                : '#86efac';
            ctx.font = '900 9.8px Nunito, Inter, sans-serif';
            ctx.textBaseline = 'middle';
            ctx.fillText(info.statusText, 0, 44);
            ctx.restore();
          }

          // Hitbox for every single F1 offspring slot!
          rt.registerHitbox({
            id: `l9_s3_child_${idx}`,
            infoKey: info.isDaughter ? 'chr_x' : 'chr_y',
            name: {
              vi: `${info.isDaughter ? '♀ Con gái F₁' : '♂ Con trai F₁'} (${info.genotype}) — Tỉ lệ 25%`,
              en: `${info.isDaughter ? '♀ F₁ Daughter' : '♂ F₁ Son'} (${info.genotype}) — 25%`,
            },
            category: {
              vi: `Trứng ${egg.spec.label} × Tinh trùng ${sp.spec.label}`,
              en: `Egg ${egg.spec.label} × Sperm ${sp.spec.label}`,
            },
            role: { vi: info.explain, en: info.explain },
            x: cb.x,
            y: 168,
            w: cb.w,
            h: 154,
            r: 40,
            shape: 'rect',
          });
        });

        // Glowing Inheritance Trajectory Arrows (Criss-Cross / Straight Y-linked / Carrier risk)
        const arrowU = Math.max(0, Math.min(1, (f1Raw - 0.68) / 0.28));
        if (arrowU > 0.02) {
          if (sc === 'affected_mom') {
            // Criss-Cross X arrows!
            drawArrowLine(ctx, 197, 122, 360, 152, 562, 168, arrowU, '#f59e0b', true);
            drawArrowLine(ctx, 478, 122, 320, 152, 198, 168, arrowU, '#3b82f6', true);
            if (arrowU > 0.7) {
              ctx.save();
              ctx.fillStyle = '#f59e0b';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.5;
              drawRoundedRect(ctx, 304, 134, 152, 22, 8);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#0f172a';
              ctx.font = '900 10.5px Nunito, Inter, sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(lang === 'en' ? '⚡ CRISS-CROSS!' : '⚡ DI TRUYỀN CHÉO!', 380, 145);
              ctx.restore();
            }
          } else if (sc === 'y_linked') {
            // Straight Yᵃ -> 100% Sons
            drawArrowLine(ctx, 648, 122, 610, 146, 562, 168, arrowU, '#ef4444', false);
            if (arrowU > 0.7) {
              ctx.save();
              ctx.fillStyle = '#ef4444';
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.5;
              drawRoundedRect(ctx, 488, 134, 180, 22, 8);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#ffffff';
              ctx.font = '900 10.5px Nunito, Inter, sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(lang === 'en' ? '⬇ Y-LINKED: 100% SONS' : '⬇ DI TRUYỀN THẲNG: 100% TRAI', 578, 145);
              ctx.restore();
            }
          } else {
            // Carrier: Mother's Xᵃ egg → Son 2 (XᵃY)
            drawArrowLine(ctx, 282, 122, 460, 152, 649, 168, arrowU, '#f59e0b', true);
            if (arrowU > 0.7) {
              ctx.save();
              ctx.fillStyle = '#fef3c7';
              ctx.strokeStyle = '#f59e0b';
              ctx.lineWidth = 1.4;
              drawRoundedRect(ctx, 366, 134, 196, 22, 8);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#b45309';
              ctx.font = '900 10px Nunito, Inter, sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(
                lang === 'en' ? 'Maternal Xᵃ → 50% Sons Sick!' : 'Xᵃ từ Mẹ → 50% Con trai bị bệnh!',
                464,
                145
              );
              ctx.restore();
            }
          }
        }
      }
    }

    // Bottom Summary Rule Strip (always visible across stages)
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, 26, 336, width - 52, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 10.8px Nunito, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      sc === 'carrier'
        ? lang === 'en'
          ? 'XᴬXᵃ × XᴬY → Daughters: 100% Healthy (50% XᴬXᴬ, 50% XᴬXᵃ) | Sons: 50% XᴬY : 50% XᵃY (Affected)'
          : 'XᴬXᵃ × XᴬY → Con gái: 100% Bình thường | Con trai: 50% Bình thường (XᴬY) : 50% Bị bệnh (XᵃY)'
        : sc === 'affected_mom'
        ? lang === 'en'
          ? 'Criss-Cross: Affected Mother (XᵃXᵃ) → 100% Affected Sons (XᵃY); Father (XᴬY) → 100% Healthy Carrier Daughters'
          : 'Di truyền chéo: Mẹ bệnh (XᵃXᵃ) truyền Xᵃ → 100% Con trai bệnh; Bố (XᴬY) truyền Xᴬ → 100% Con gái bình thường'
        : lang === 'en'
        ? 'Y-Linked Straight: Father (XYᵃ) passes Yᵃ directly → 100% Affected Sons (XYᵃ); Daughters (XX) 0%'
        : 'Di truyền thẳng (trên Y): Bố (XYᵃ) truyền thẳng cho 100% Con trai (XYᵃ); Con gái (XX) 0% biểu hiện',
      width / 2,
      350
    );
    ctx.restore();
  },
};

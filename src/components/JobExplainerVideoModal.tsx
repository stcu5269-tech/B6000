import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface JobExplainerVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartApply?: () => void;
}

export interface VideoSceneSpec {
  id: number;
  title: string;
  shortLabel: string;
  audioSrc: string;
  subtitle: string;
}

const VIDEO_SCENES: VideoSceneSpec[] = [
  {
    id: 1,
    title: 'تفاصيل الوظيفة على السريع',
    shortLabel: '١. تفاصيل الوظيفة',
    audioSrc: '/assets/audio/step_1.wav',
    subtitle:
      'كول سنتر متابعة عملاء من البيت 100% — راتب ثابت ٧٬٩٠٠ ج.م شهريًا (أو ١٬٩٥٠ ج.م أسبوعيًا كل خميس)، من 3 لـ 4 ساعات بدون خبرة.',
  },
  {
    id: 2,
    title: 'خطوة ١: الضغط على التقديم واختيار الشيفت',
    shortLabel: '٢. اختيار الشيفت',
    audioSrc: '/assets/audio/step_2.wav',
    subtitle:
      'اضغط «قدّم على وظيفة الآن» ← راجع الشروط ← اختار الشيفت المناسب (صباحي 9–1 / مسائي 3–6 / مسائي 7–11) ← اضغط «تقديم التالي».',
  },
  {
    id: 3,
    title: 'خطوة ٢: طرق استلام الخط المتاحة',
    shortLabel: '٣. طرق استلام الخط',
    audioSrc: '/assets/audio/step_3.wav',
    subtitle:
      'طريقتين للاستلام: مجانًا من فرع الإسكندرية أو بني سويف (حضور شخصي)، أو عبر المندوب لباب البيت (سريع 165 جنيه / عادي 90 جنيه).',
  },
  {
    id: 4,
    title: 'خطوة ٣: تسجيل بيانات التوصيل عبر المندوب',
    shortLabel: '٤. بيانات المندوب',
    audioSrc: '/assets/audio/step_4.wav',
    subtitle:
      'اضغط «كمّل التقديم عبر المندوب» واكتب: الاسم، رقم الموبايل، المحافظة، العنوان بالتفصيل، الحالة الاجتماعية، ثم اضغط «تأكيد بيانات التالي».',
  },
  {
    id: 5,
    title: 'خطوة ٤: التحويل المسبق ورفع صورة الإيصال',
    shortLabel: '٥. رفع صورة التحويل',
    audioSrc: '/assets/audio/step_5.wav',
    subtitle:
      'حوّل مصاريف الشحن (165 سريع / 90 عادي) على Orange Cash (01221237546) أو InstaPay (01120598763)، اكتب رقمك وارفع صورة الإيصال واضغط «تأكيد التحويل».',
  },
  {
    id: 6,
    title: 'خطوة ٥: استلام رقم الطلب والمتابعة',
    shortLabel: '٦. رقم الطلب',
    audioSrc: '/assets/audio/step_6.wav',
    subtitle:
      'يظهرلك «طلبك قيد المراجعة برجاء الانتظار» ورقم الطلب (GNW-XXXXXX) لمتابعته من «متابعة طلب مندوب» والرد خلال 48 ساعة.',
  },
];

const CANVAS_W = 1280;
const CANVAS_H = 720;
const FONT_FAMILY = "'Cairo', 'Segoe UI', Tahoma, sans-serif";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawCursor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  clicking: boolean
) {
  ctx.save();
  if (clicking) {
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(227, 183, 94, 0.85)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 28);
  ctx.lineTo(8, 21);
  ctx.lineTo(15, 34);
  ctx.lineTo(20, 31);
  ctx.lineTo(13, 18);
  ctx.lineTo(24, 18);
  ctx.closePath();
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#2B1216';
  ctx.stroke();
  ctx.restore();
}

function renderVideoFrame(
  ctx: CanvasRenderingContext2D,
  sceneIndex: number,
  p: number
) {
  const ease = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

  // Background
  const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  bg.addColorStop(0, '#FAF7F2');
  bg.addColorStop(1, '#F3ECE2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Top Luxury Royal Burgundy Bar
  const topBar = ctx.createLinearGradient(0, 0, CANVAS_W, 0);
  topBar.addColorStop(0, '#2B0A13');
  topBar.addColorStop(0.5, '#4A1220');
  topBar.addColorStop(1, '#2B0A13');
  ctx.fillStyle = topBar;
  ctx.fillRect(0, 0, CANVAS_W, 88);

  // Gold accent line under top bar
  ctx.fillStyle = '#D8B268';
  ctx.fillRect(0, 88, CANVAS_W, 3);

  // Brand Title & Scene Step Pill
  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#F5DFA8';
  ctx.font = `700 28px 'Cormorant Garamond', Georgia, serif`;
  ctx.fillText('GENAWN', 44, 54);
  ctx.restore();

  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 26px ${FONT_FAMILY}`;
  ctx.fillText(VIDEO_SCENES[sceneIndex].title, CANVAS_W - 44, 54);
  ctx.restore();

  // Step dots indicator in header center
  for (let i = 0; i < VIDEO_SCENES.length; i++) {
    const dotX = CANVAS_W / 2 + (2.5 - i) * 26;
    ctx.beginPath();
    ctx.arc(dotX, 46, i === sceneIndex ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = i === sceneIndex ? '#F5DFA8' : i < sceneIndex ? '#25D366' : 'rgba(255,255,255,0.28)';
    ctx.fill();
  }

  // Main Card Canvas Area
  const cardX = 56;
  const cardY = 116;
  const cardW = CANVAS_W - 112;
  const cardH = 474;

  ctx.save();
  ctx.shadowColor = 'rgba(43, 18, 22, 0.08)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.strokeStyle = '#DFB96E';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.save();
  ctx.direction = 'rtl';

  // Scene-specific visuals
  if (sceneIndex === 0) {
    // SCENE 1: Job details overview
    ctx.textAlign = 'center';
    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 36px ${FONT_FAMILY}`;
    ctx.fillText('مطلوب موظفين كول سنتر من البيت', CANVAS_W / 2, cardY + 62);

    ctx.fillStyle = '#5C494C';
    ctx.font = `600 22px ${FONT_FAMILY}`;
    ctx.fillText(
      'متابعة عملاء الشركة هاتفيًا بعد استلام المنتجات — بدون تسويق أو مبيعات',
      CANVAS_W / 2,
      cardY + 102
    );

    const cards = [
      { title: 'الراتب الثابت', value: '٧٬٩٠٠ ج.م شهريًا', sub: 'أو ١٬٩٥٠ ج.م أسبوعيًا (الصرف الخميس)', highlight: true },
      { title: 'ساعات العمل', value: '3 – 4 ساعات يوميًا', sub: 'عمل أونلاين من البيت 100%', highlight: false },
      { title: 'الفئة المتاحة', value: 'للبنات والسيدات والشباب', sub: 'متاح لجميع المحافظات', highlight: false },
      { title: 'الخبرة المطلوبة', value: 'بدون خبرة سابقة', sub: 'تدريب ومتابعة يومية + عقد وكارنيه', highlight: false },
    ];

    cards.forEach((c, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = col === 0 ? CANVAS_W / 2 + 16 : cardX + 44;
      const bw = cardW / 2 - 60;
      const by = cardY + 136 + row * 150;
      const bh = 128;
      const show = ease((p - idx * 0.12) * 2.5);

      ctx.save();
      ctx.globalAlpha = show;
      drawRoundedRect(ctx, bx, by + (1 - show) * 14, bw, bh, 20);
      ctx.fillStyle = c.highlight ? '#7A1C32' : '#FCF9F4';
      ctx.fill();
      ctx.strokeStyle = c.highlight ? '#D8B268' : '#E8DDD2';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.fillStyle = c.highlight ? '#F5DFA8' : '#7D6B6F';
      ctx.font = `700 18px ${FONT_FAMILY}`;
      ctx.fillText(c.title, bx + bw - 24, by + 34 + (1 - show) * 14);

      ctx.fillStyle = c.highlight ? '#FFFFFF' : '#2B1216';
      ctx.font = `800 28px ${FONT_FAMILY}`;
      ctx.fillText(c.value, bx + bw - 24, by + 72 + (1 - show) * 14);

      ctx.fillStyle = c.highlight ? 'rgba(255,255,255,0.85)' : '#5C494C';
      ctx.font = `600 16px ${FONT_FAMILY}`;
      ctx.fillText(c.sub, bx + bw - 24, by + 105 + (1 - show) * 14);
      ctx.restore();
    });
  } else if (sceneIndex === 1) {
    // SCENE 2: Click Apply Now -> Choose Shift -> Click Next
    // Right panel: Apply Button
    const rx = CANVAS_W / 2 + 24;
    const rw = cardW / 2 - 68;
    const ry = cardY + 46;
    const rh = cardH - 92;

    drawRoundedRect(ctx, rx, ry, rw, rh, 22);
    ctx.fillStyle = '#2B0C11';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E0BA74';
    ctx.font = `700 20px ${FONT_FAMILY}`;
    ctx.fillText('الخطوة الأولى', rx + rw / 2, ry + 58);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 26px ${FONT_FAMILY}`;
    ctx.fillText('اضغط على زر التقديم', rx + rw / 2, ry + 104);

    // Animated CTA button
    const btnX = rx + 40;
    const btnY = ry + 180;
    const btnW = rw - 80;
    const btnH = 74;
    const clickedApply = p > 0.22 && p < 0.38;

    drawRoundedRect(ctx, btnX, btnY, btnW, btnH, 18);
    const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
    btnGrad.addColorStop(0, '#4E0F1E');
    btnGrad.addColorStop(0.5, '#7A1C32');
    btnGrad.addColorStop(1, '#8F203A');
    ctx.fillStyle = btnGrad;
    ctx.fill();
    ctx.strokeStyle = '#E3B75E';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 24px ${FONT_FAMILY}`;
    ctx.fillText('←  قدّم على وظيفة الآن', rx + rw / 2, btnY + 45);

    // Left panel: Shifts selector + Next button
    const lx = cardX + 44;
    const lw = cardW / 2 - 68;
    drawRoundedRect(ctx, lx, ry, lw, rh, 22);
    ctx.fillStyle = '#FCF9F4';
    ctx.fill();
    ctx.strokeStyle = '#E8DDD2';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#2B1216';
    ctx.font = `800 24px ${FONT_FAMILY}`;
    ctx.fillText('اختار الشيفت المناسب ليك:', lx + lw - 26, ry + 48);

    const shifts = [
      'الشيفت الصباحي: 9:00 ص – 1:00 م',
      'الشيفت المسائي الأول: 3:00 م – 6:00 م',
      'الشيفت المسائي التاني: 7:00 م – 11:00 م',
    ];
    const activeShift = p < 0.48 ? 0 : p < 0.64 ? 1 : 2;
    shifts.forEach((s, idx) => {
      const sy = ry + 78 + idx * 68;
      const isSel = idx === activeShift;
      drawRoundedRect(ctx, lx + 26, sy, lw - 52, 54, 14);
      ctx.fillStyle = isSel ? '#FAF0F2' : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isSel ? '#7A1C32' : '#E5DBD3';
      ctx.lineWidth = isSel ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = isSel ? '#7A1C32' : '#2B1216';
      ctx.font = `700 18px ${FONT_FAMILY}`;
      ctx.fillText(s, lx + lw - 46, sy + 33);
    });

    // Next Button
    drawRoundedRect(ctx, lx + 26, ry + 298, lw - 52, 58, 16);
    ctx.fillStyle = '#7A1C32';
    ctx.fill();
    ctx.strokeStyle = '#E3B75E';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 22px ${FONT_FAMILY}`;
    ctx.fillText('←  تقديم التالي', lx + lw / 2, ry + 335);

    // Animated Cursor moving from Apply button -> Shifts -> تقديم التالي
    if (p < 0.4) {
      const t = ease(p / 0.25);
      drawCursor(ctx, btnX + 70 + (1 - t) * 140, btnY + 40 + (1 - t) * 80, clickedApply);
    } else {
      const t = ease((p - 0.4) / 0.45);
      const cx = lx + lw / 2 - 40;
      const cy = ry + 110 + t * 218;
      drawCursor(ctx, cx, cy, p > 0.82);
    }
  } else if (sceneIndex === 2) {
    // SCENE 3: Two Line Pickup Methods
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2B1216';
    ctx.font = `800 32px ${FONT_FAMILY}`;
    ctx.fillText('اختار طريقة استلام الخط الشركة المناسب ليك', CANVAS_W / 2, cardY + 58);

    // Card 1: Branch Pickup (Right side)
    const rx = CANVAS_W / 2 + 20;
    const bw = cardW / 2 - 64;
    const by = cardY + 90;
    const bh = cardH - 126;
    const hlBranch = p < 0.52;

    drawRoundedRect(ctx, rx, by, bw, bh, 22);
    ctx.fillStyle = hlBranch ? '#F3FBF7' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = hlBranch ? '#0E7443' : '#E5DBD3';
    ctx.lineWidth = hlBranch ? 3 : 2;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0E7443';
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText('١. استلام من فرع الشركة (مجاني تمامًا)', rx + bw - 26, by + 48);

    ctx.fillStyle = '#2B1216';
    ctx.font = `700 18px ${FONT_FAMILY}`;
    ctx.fillText('• يشترط الحضور الشخصي لاستلام الخط مجانًا.', rx + bw - 26, by + 96);
    ctx.fillText('• فرع الإسكندرية: 117 ش الكورنيش (10 ص – 4 م).', rx + bw - 26, by + 138);
    ctx.fillText('• فرع بني سويف: 79 ش علي شاهين الرئيسي (10 ص – 3 م).', rx + bw - 26, by + 180);

    drawRoundedRect(ctx, rx + 26, by + bh - 82, bw - 52, 56, 16);
    ctx.fillStyle = '#7A1C32';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText('اختيار الاستلام من فرع', rx + bw / 2, by + bh - 47);

    // Card 2: Courier Delivery (Left side)
    const lx = cardX + 44;
    const hlCourier = p >= 0.45;
    drawRoundedRect(ctx, lx, by, bw, bh, 22);
    ctx.fillStyle = hlCourier ? '#FDF7EE' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = hlCourier ? '#7A1C32' : '#E5DBD3';
    ctx.lineWidth = hlCourier ? 3 : 2;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText('٢. استلام عن طريق مندوب (لحد باب البيت)', lx + bw - 26, by + 48);

    ctx.fillStyle = '#2B1216';
    ctx.font = `700 18px ${FONT_FAMILY}`;
    ctx.fillText('التوصيل متاح لجميع محافظات مصر:', lx + bw - 26, by + 94);

    // Two speed boxes
    drawRoundedRect(ctx, lx + 26, by + 114, bw - 52, 56, 14);
    ctx.fillStyle = '#FAF0F2';
    ctx.fill();
    ctx.strokeStyle = '#7A1C32';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#2B1216';
    ctx.font = `800 18px ${FONT_FAMILY}`;
    ctx.fillText('توصيل سريع (خلال 24 ساعة) — 165 جنيه', lx + bw - 42, by + 148);

    drawRoundedRect(ctx, lx + 26, by + 182, bw - 52, 56, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#DFB96E';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#2B1216';
    ctx.fillText('توصيل عادي (خلال 4 أيام) — 90 جنيه', lx + bw - 42, by + 216);

    drawRoundedRect(ctx, lx + 26, by + bh - 82, bw - 52, 56, 16);
    ctx.fillStyle = '#7A1C32';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText('كمّل التقديم عبر المندوب', lx + bw / 2, by + bh - 47);

    if (p > 0.72) {
      drawCursor(ctx, lx + bw / 2 - 40, by + bh - 50, p > 0.88);
    }
  } else if (sceneIndex === 3) {
    // SCENE 4: Courier Form Filling
    const fx = cardX + 180;
    const fw = cardW - 360;
    const fy = cardY + 28;
    const fh = cardH - 56;

    drawRoundedRect(ctx, fx, fy, fw, fh, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#DFB96E';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Burgundy card header
    ctx.save();
    drawRoundedRect(ctx, fx, fy, fw, 64, 24);
    ctx.clip();
    ctx.fillStyle = '#661428';
    ctx.fillRect(fx, fy, fw, 64);
    ctx.restore();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F5DFA8';
    ctx.font = `800 24px ${FONT_FAMILY}`;
    ctx.fillText('استمارة بيانات التوصيل عبر المندوب', fx + fw - 30, fy + 42);

    const fields = [
      { label: 'الاسم بالكامل', value: 'سارة محمد أحمد', threshold: 0.1 },
      { label: 'رقم للتواصل & المحافظة', value: '01012345678  —  القاهرة', threshold: 0.28 },
      { label: 'العنوان بالتفصيل', value: 'مدينة نصر، شارع عباس العقاد، عمارة ١٤', threshold: 0.45 },
      { label: 'الحالة الاجتماعية & هل اشتغلت قبل كده؟', value: 'أعزب / متزوج  •  نعم / لأ', threshold: 0.65 },
    ];

    fields.forEach((f, idx) => {
      const iy = fy + 82 + idx * 66;
      const filled = p >= f.threshold;
      ctx.textAlign = 'right';
      ctx.fillStyle = '#5C494C';
      ctx.font = `700 15px ${FONT_FAMILY}`;
      ctx.fillText(f.label, fx + fw - 30, iy + 14);

      drawRoundedRect(ctx, fx + 30, iy + 20, fw - 60, 36, 10);
      ctx.fillStyle = filled ? '#FAF0F2' : '#FAF7F2';
      ctx.fill();
      ctx.strokeStyle = filled ? '#7A1C32' : '#E5DBD3';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (filled) {
        ctx.fillStyle = '#2B1216';
        ctx.font = `700 17px ${FONT_FAMILY}`;
        ctx.fillText(f.value, fx + fw - 44, iy + 44);
      }
    });

    // Submit CTA
    drawRoundedRect(ctx, fx + 30, fy + fh - 68, fw - 60, 52, 14);
    ctx.fillStyle = '#7A1C32';
    ctx.fill();
    ctx.strokeStyle = '#E3B75E';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText('←  تأكيد بيانات التالي', fx + fw / 2, fy + fh - 35);

    if (p > 0.78) {
      drawCursor(ctx, fx + fw / 2 - 40, fy + fh - 38, p > 0.9);
    }
  } else if (sceneIndex === 4) {
    // SCENE 5: Payment & Receipt Screenshot Upload
    ctx.textAlign = 'center';
    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 26px ${FONT_FAMILY}`;
    ctx.fillText('لا يوجد دفع عند الاستلام — تحويل مصاريف الشحن مسبقًا (165 سريع / 90 عادي)', CANVAS_W / 2, cardY + 50);

    // Two Payment Account Cards
    const bw = cardW / 2 - 64;
    const rx = CANVAS_W / 2 + 20;
    const lx = cardX + 44;
    const py = cardY + 76;

    // Orange Cash
    drawRoundedRect(ctx, rx, py, bw, 134, 18);
    ctx.fillStyle = '#FCF9F4';
    ctx.fill();
    ctx.strokeStyle = '#7A1C32';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 22px ${FONT_FAMILY}`;
    ctx.fillText('Orange Cash (أورانج كاش)', rx + bw - 24, py + 38);
    ctx.fillStyle = '#2B1216';
    ctx.font = `800 28px ${FONT_FAMILY}`;
    ctx.fillText('01221237546', rx + bw - 24, py + 82);
    ctx.fillStyle = '#5C494C';
    ctx.font = `700 18px ${FONT_FAMILY}`;
    ctx.fillText('الاسم المسجل: هوايدة', rx + bw - 24, py + 114);

    // InstaPay
    drawRoundedRect(ctx, lx, py, bw, 134, 18);
    ctx.fillStyle = '#FCF9F4';
    ctx.fill();
    ctx.strokeStyle = '#DFB96E';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 22px ${FONT_FAMILY}`;
    ctx.fillText('InstaPay (إنستا باي)', lx + bw - 24, py + 38);
    ctx.fillStyle = '#2B1216';
    ctx.font = `800 28px ${FONT_FAMILY}`;
    ctx.fillText('01120598763', lx + bw - 24, py + 82);
    ctx.fillStyle = '#5C494C';
    ctx.font = `700 18px ${FONT_FAMILY}`;
    ctx.fillText('الاسم المسجل: إيمان', lx + bw - 24, py + 114);

    // Sender Phone + Upload Screenshot Dropzone
    const uy = cardY + 234;
    const uploaded = p > 0.55;
    drawRoundedRect(ctx, cardX + 80, uy, cardW - 160, 138, 18);
    ctx.fillStyle = uploaded ? '#EDF9F2' : '#FAF7F2';
    ctx.fill();
    ctx.setLineDash(uploaded ? [] : [10, 6]);
    ctx.strokeStyle = uploaded ? '#0E7443' : '#C69948';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.fillStyle = uploaded ? '#0E7443' : '#2B1216';
    ctx.font = `800 24px ${FONT_FAMILY}`;
    ctx.fillText(
      uploaded
        ? '✓ تم كتابة رقم التحويل ورفع صورة إيصال التحويل بنجاح'
        : '١) اكتب رقم الموبايل المحوّل منه   •   ٢) ارفع صورة إيصال التحويل',
      CANVAS_W / 2,
      uy + 58
    );
    ctx.fillStyle = '#5C494C';
    ctx.font = `600 18px ${FONT_FAMILY}`;
    ctx.fillText(
      uploaded ? 'صورة الإيصال جاهزة للتأكيد' : 'اضغط لاختيار صورة التحويل من الهاتف (JPG / PNG)',
      CANVAS_W / 2,
      uy + 100
    );

    // Confirm Transfer CTA
    drawRoundedRect(ctx, cardX + 260, cardY + 392, cardW - 520, 60, 16);
    ctx.fillStyle = '#7A1C32';
    ctx.fill();
    ctx.strokeStyle = '#E3B75E';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 24px ${FONT_FAMILY}`;
    ctx.fillText('←  تأكيد التحويل', CANVAS_W / 2, cardY + 430);

    if (p > 0.45) {
      const cy = p < 0.78 ? uy + 72 : cardY + 422;
      drawCursor(ctx, CANVAS_W / 2 - 90, cy, p > 0.88 || (p > 0.52 && p < 0.62));
    }
  } else {
    // SCENE 6: Pending Review + Order Code + 48-hour Tracker
    const cx = CANVAS_W / 2;
    const pop = ease(p * 2.2);

    ctx.save();
    ctx.globalAlpha = pop;
    ctx.beginPath();
    ctx.arc(cx, cardY + 72, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.strokeStyle = '#DFB96E';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 32px ${FONT_FAMILY}`;
    ctx.fillText('✓', cx, cardY + 83);

    ctx.fillStyle = '#2B1216';
    ctx.font = `800 32px ${FONT_FAMILY}`;
    ctx.fillText('طلبك قيد المراجعة برجاء الانتظار', cx, cardY + 148);

    ctx.fillStyle = '#5C494C';
    ctx.font = `600 20px ${FONT_FAMILY}`;
    ctx.fillText(
      'يتم مراجعة التحويل وتأكيد طلبك، وسيتم الرد عليك في خلال 48 ساعة',
      cx,
      cardY + 186
    );

    // Order Number Box
    drawRoundedRect(ctx, cx - 250, cardY + 216, 500, 92, 18);
    ctx.fillStyle = '#FAF7F2';
    ctx.fill();
    ctx.strokeStyle = '#DFB96E';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#6E5A5E';
    ctx.font = `700 18px ${FONT_FAMILY}`;
    ctx.fillText('رقم الطلب الخاص بك للمتابعة:', cx, cardY + 248);

    ctx.fillStyle = '#7A1C32';
    ctx.font = `800 32px ${FONT_FAMILY}`;
    ctx.fillText('GNW-482910', cx, cardY + 290);

    // Tracker pill
    drawRoundedRect(ctx, cx - 230, cardY + 336, 460, 56, 28);
    ctx.fillStyle = '#7A1C32';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText('تابعه في أي وقت من «متابعة طلب مندوب»', cx, cardY + 372);

    ctx.fillStyle = '#C69948';
    ctx.font = `800 22px ${FONT_FAMILY}`;
    ctx.fillText('بالتوفيق في شركة Genawn', cx, cardY + 432);
    ctx.restore();
  }

  ctx.restore();

  // Burned-in Subtitle Strip at bottom of Video Frame
  ctx.fillStyle = 'rgba(34, 9, 13, 0.94)';
  ctx.fillRect(0, CANVAS_H - 108, CANVAS_W, 108);
  ctx.fillStyle = '#D8B268';
  ctx.fillRect(0, CANVAS_H - 108, CANVAS_W, 2);

  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 22px ${FONT_FAMILY}`;
  const subText = VIDEO_SCENES[sceneIndex].subtitle;
  const maxWidth = CANVAS_W - 110;
  const words = subText.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const startY = lines.length > 1 ? CANVAS_H - 64 : CANVAS_H - 48;
  lines.slice(0, 2).forEach((ln, idx) => {
    ctx.fillText(ln, CANVAS_W / 2, startY + idx * 34);
  });
  ctx.restore();
}

interface JobExplainerPlayerProps {
  active: boolean;
  onStartApply?: () => void;
  onAfterStartApply?: () => void;
}

const JobExplainerPlayer: React.FC<JobExplainerPlayerProps> = ({
  active,
  onStartApply,
  onAfterStartApply,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [durations, setDurations] = useState<number[]>(() =>
    VIDEO_SCENES.map(() => 10)
  );

  // Preload metadata durations for accurate timeline
  useEffect(() => {
    if (!active) return;
    let cancelled = false;

    Promise.all(
      VIDEO_SCENES.map(
        (s) =>
          new Promise<number>((resolve) => {
            const a = new Audio();
            a.preload = 'metadata';
            a.onloadedmetadata = () =>
              resolve(Number.isFinite(a.duration) && a.duration > 0 ? a.duration : 10);
            a.onerror = () => resolve(10);
            a.src = s.audioSrc;
          })
      )
    ).then((durs) => {
      if (!cancelled) setDurations(durs);
    });

    return () => {
      cancelled = true;
    };
  }, [active]);

  // Draw current frame whenever sceneIdx or sceneProgress changes (and after web fonts load)
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderVideoFrame(ctx, sceneIdx, sceneProgress);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          renderVideoFrame(ctx, sceneIdx, sceneProgress);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [active, sceneIdx, sceneProgress]);

  // Manage audio element sync & cleanup
  useEffect(() => {
    if (!active) {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      setIsPlaying(false);
      return;
    }

    const audio = audioElRef.current;
    if (!audio) return;

    const targetSrc = VIDEO_SCENES[sceneIdx].audioSrc;
    if (!audio.src.endsWith(targetSrc)) {
      audio.src = targetSrc;
      audio.currentTime = 0;
    }
    audio.muted = isMuted;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [active, sceneIdx, isPlaying, isMuted]);

  useEffect(() => {
    const audio = audioElRef.current;
    return () => {
      if (audio) audio.pause();
    };
  }, []);

  // Animation loop while playing
  useEffect(() => {
    if (!active || !isPlaying) return;
    let rafId = 0;

    const tick = () => {
      const audio = audioElRef.current;
      if (audio && audio.duration > 0) {
        setSceneProgress(Math.min(1, audio.currentTime / audio.duration));
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [active, isPlaying]);

  const handleAudioEnded = useCallback(() => {
    if (sceneIdx < VIDEO_SCENES.length - 1) {
      setSceneIdx((prev) => prev + 1);
      setSceneProgress(0);
    } else {
      setIsPlaying(false);
      setSceneProgress(1);
    }
  }, [sceneIdx]);

  const jumpToScene = (idx: number) => {
    setSceneIdx(idx);
    setSceneProgress(0);
    if (audioElRef.current) {
      audioElRef.current.src = VIDEO_SCENES[idx].audioSrc;
      audioElRef.current.currentTime = 0;
      if (isPlaying) {
        audioElRef.current.play().catch(() => {});
      }
    }
  };

  const togglePlay = () => {
    if (!isPlaying && sceneIdx === VIDEO_SCENES.length - 1 && sceneProgress >= 0.99) {
      setSceneIdx(0);
      setSceneProgress(0);
      if (audioElRef.current) {
        audioElRef.current.src = VIDEO_SCENES[0].audioSrc;
        audioElRef.current.currentTime = 0;
      }
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setSceneIdx(0);
    setSceneProgress(0);
    if (audioElRef.current) {
      audioElRef.current.src = VIDEO_SCENES[0].audioSrc;
      audioElRef.current.currentTime = 0;
    }
    setIsPlaying(true);
  };

  // Real WebM Video Export combining HD Canvas + Real Egyptian Female TTS WAV audio
  const handleDownloadVideo = async () => {
    if (isExporting) return;
    setIsPlaying(false);
    if (audioElRef.current) audioElRef.current.pause();

    if (
      typeof MediaRecorder === 'undefined' ||
      typeof HTMLCanvasElement.prototype.captureStream !== 'function'
    ) {
      setExportStatus('المتصفح لا يدعم تسجيل الفيديو مباشرة.');
      return;
    }

    setIsExporting(true);
    setExportStatus('جاري تجهيز الصوت والمشاهد...');

    try {
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = CANVAS_W;
      exportCanvas.height = CANVAS_H;
      const ctx = exportCanvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      const dest = audioCtx.createMediaStreamDestination();

      const buffers: AudioBuffer[] = [];
      for (let i = 0; i < VIDEO_SCENES.length; i++) {
        setExportStatus(`جاري تحميل المشهد ${i + 1} من ${VIDEO_SCENES.length}...`);
        const resp = await fetch(VIDEO_SCENES[i].audioSrc);
        const arr = await resp.arrayBuffer();
        const decoded = await audioCtx.decodeAudioData(arr);
        buffers.push(decoded);
      }

      const canvasStream = exportCanvas.captureStream(30);
      const combined = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...dest.stream.getAudioTracks(),
      ]);

      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
        ? 'video/webm;codecs=vp8,opus'
        : 'video/webm';

      const recorder = new MediaRecorder(combined, {
        mimeType,
        videoBitsPerSecond: 2_500_000,
      });

      const chunks: Blob[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const recordingDone = new Promise<Blob>((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      });

      recorder.start(200);

      for (let i = 0; i < buffers.length; i++) {
        const buf = buffers[i];
        setExportStatus(`جاري تسجيل المشهد ${i + 1} من ${buffers.length}...`);
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(dest);

        const startAt = performance.now();
        const durMs = buf.duration * 1000;
        src.start();

        await new Promise<void>((resolve) => {
          const step = () => {
            const elapsed = performance.now() - startAt;
            const p = Math.min(1, elapsed / durMs);
            renderVideoFrame(ctx, i, p);
            if (elapsed < durMs) {
              requestAnimationFrame(step);
            } else {
              resolve();
            }
          };
          requestAnimationFrame(step);
        });
      }

      recorder.stop();
      const videoBlob = await recordingDone;
      await audioCtx.close();

      const url = URL.createObjectURL(videoBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'genawn-job-guide-egyptian.webm';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      setExportStatus('تم تحميل الفيديو بنجاح!');
      setTimeout(() => setExportStatus(null), 3500);
    } catch {
      setExportStatus('حدث خطأ أثناء تجهيز الفيديو. يمكنك تشغيل الشرح مباشرة هنا.');
      setTimeout(() => setExportStatus(null), 4000);
    } finally {
      setIsExporting(false);
    }
  };

  const totalDuration = durations.reduce((sum, d) => sum + d, 0);
  const elapsedBefore = durations.slice(0, sceneIdx).reduce((sum, d) => sum + d, 0);
  const currentElapsed = elapsedBefore + sceneProgress * (durations[sceneIdx] || 10);
  const overallProgress =
    totalDuration > 0 ? Math.min(100, (currentElapsed / totalDuration) * 100) : 0;

  const formatSec = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <audio
        ref={audioElRef}
        onEnded={handleAudioEnded}
        preload="auto"
        className="hidden"
      />

      {/* Video Viewport */}
      <div className="relative bg-black aspect-video w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onClick={togglePlay}
          className="w-full h-full object-contain cursor-pointer"
        />

        {!isPlaying && !isExporting && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="تشغيل الفيديو"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/35 hover:bg-black/25 transition-colors cursor-pointer"
          >
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#8F203A] to-[#561121] border-2 border-[#F5DFA8] text-white flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
              <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-current mr-0.5" />
            </span>
            <span className="px-4 py-1.5 rounded-full bg-[#2B0C11]/90 border border-[#E0BA74]/50 text-xs sm:text-sm font-extrabold text-[#F5DFA8]">
              اضغط لتشغيل الشرح بالصوت المصري
            </span>
          </button>
        )}
      </div>

      {/* Controls Bar & Progress */}
      <div className="px-4 sm:px-6 py-3.5 bg-[#2B0C11] border-t border-white/10 space-y-3">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-gradient-to-l from-[#F5DFA8] to-[#C69948] transition-all duration-150"
              style={{ width: `${overallProgress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#7A1C32] hover:bg-[#8F203A] border border-[#E0BA74]/50 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>إيقاف مؤقت</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>تشغيل</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="إعادة من الأول"
                title="إعادة من الأول"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-[#F5DFA8]" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <span dir="ltr" className="text-xs text-white/75 tabular-nums">
                {formatSec(currentElapsed)} / {formatSec(totalDuration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadVideo}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#F5DFA8] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                {isExporting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>{isExporting ? 'جاري التجهيز...' : 'تحميل الفيديو'}</span>
              </button>

              {onStartApply && (
                <button
                  type="button"
                  onClick={() => {
                    onAfterStartApply?.();
                    onStartApply();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-l from-[#E0BA74] to-[#C69948] text-[#2B1216] text-xs font-extrabold hover:brightness-105 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>قدّم الآن</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {exportStatus && (
          <div className="rounded-xl bg-white/10 border border-[#E0BA74]/40 px-3 py-2 text-xs font-bold text-[#F5DFA8] text-center">
            {exportStatus}
          </div>
        )}

        {/* Scene Chapters Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {VIDEO_SCENES.map((scene, idx) => {
            const activeScene = idx === sceneIdx;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToScene(idx)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeScene
                    ? 'bg-[#E0BA74] text-[#2B1216]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {scene.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

interface JobExplainerVideoSectionProps {
  onStartApply?: () => void;
}

export const JobExplainerVideoSection: React.FC<JobExplainerVideoSectionProps> = ({
  onStartApply,
}) => {
  return (
    <section
      id="job-explainer-video"
      aria-label="فيديو شرح التقديم على الوظيفة"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto rounded-[28px] overflow-hidden bg-[#1E080D] text-white border border-[#DFB96E]/65 shadow-[0_20px_54px_rgba(74,17,31,0.14)]">
        <div className="px-5 sm:px-7 py-4 bg-gradient-to-l from-[#3E0F1B] via-[#2B0C11] to-[#1D060C] border-b border-[#D8B268]/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-right">
          <div>
            <h2 className="text-base sm:text-xl font-extrabold text-white">
              فيديو شرح طريقة التقديم على الوظيفة خطوة بخطوة
            </h2>
            <p className="text-xs sm:text-sm text-[#E0BA74] mt-0.5">
              شرح واضح باللهجة المصرية · من أول الضغط على التقديم واستلام الخط حتى رفع صورة التحويل
            </p>
          </div>
        </div>

        <JobExplainerPlayer active={true} onStartApply={onStartApply} />
      </div>
    </section>
  );
};

export const JobExplainerVideoModal: React.FC<JobExplainerVideoModalProps> = ({
  isOpen,
  onClose,
  onStartApply,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="فيديو شرح التقديم على الوظيفة"
    >
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl bg-[#1E080D] text-white rounded-3xl overflow-hidden shadow-2xl border border-[#D8B268]/45 flex flex-col max-h-[94vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#2B0C11] border-b border-white/10 shrink-0">
          <div className="text-right">
            <h2 className="text-sm sm:text-base font-extrabold text-white">
              فيديو شرح التقديم على الوظيفة خطوة بخطوة
            </h2>
            <p className="text-[11px] sm:text-xs text-[#E0BA74]">
              شرح صوتي باللهجة المصرية · استلام الخط ورفع صورة التحويل
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="إغلاق الفيديو"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <JobExplainerPlayer
            active={isOpen}
            onStartApply={onStartApply}
            onAfterStartApply={onClose}
          />
        </div>
      </div>
    </div>
  );
};

import { ActorAnimState } from '../types/game';

function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 3
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Fast crisp basalt rock block with top bevel, bottom shade & outline (zero multi-roundRect lag!) */
function drawStoneBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill = '#4B403B',
  hi = '#75645C',
  shade = '#2E2623',
  radius = 3.5,
  lineWidth = 2.1
) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = '#191210';
  ctx.lineWidth = lineWidth;
  rr(ctx, x, y, w, h, radius);
  ctx.fill();

  if (shade) {
    ctx.fillStyle = shade;
    const sh = Math.max(3, h * 0.26);
    ctx.fillRect(x + 1.5, y + h - sh, Math.max(2, w - 3), sh - 1);
  }

  if (hi) {
    ctx.fillStyle = hi;
    const hh = Math.max(2, Math.min(5.5, h * 0.22));
    ctx.fillRect(x + 1.5, y + 1.5, Math.max(2, w - 3), hh);
  }

  ctx.stroke();
}

/** Fast ornate gold trim plate with crisp dark outline and highlight */
function drawGoldPlate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius = 2.5,
  lineWidth = 1.8
) {
  ctx.fillStyle = '#D97706';
  ctx.strokeStyle = '#191210';
  ctx.lineWidth = lineWidth;
  rr(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.fillStyle = '#FBBF24';
  ctx.fillRect(x + 1, y + 1, Math.max(2, w - 2), Math.max(2, h * 0.45));
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(x + 2, y + 1.5, Math.max(2, w - 6), Math.max(1, Math.min(2.2, h * 0.2)));
  ctx.stroke();
}

/** Jagged glowing fiery orange crystal spike matching the concept sheet */
function drawCrystalSpike(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  angle = 0,
  glow = 1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Subtle molten outer bloom when alive
  if (glow > 0.25) {
    ctx.fillStyle = `rgba(251, 146, 60, ${0.28 * glow})`;
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.5, w * 0.95, h * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Main faceted crystal shape
  ctx.beginPath();
  ctx.moveTo(-w * 0.5, 0);
  ctx.lineTo(-w * 0.35, -h * 0.58);
  ctx.lineTo(0, -h);
  ctx.lineTo(w * 0.42, -h * 0.55);
  ctx.lineTo(w * 0.5, 0);
  ctx.closePath();
  ctx.fillStyle = glow > 0.15 ? '#EA580C' : '#574942';
  ctx.fill();

  // Bright lit left facet
  ctx.beginPath();
  ctx.moveTo(-w * 0.38, -1);
  ctx.lineTo(-w * 0.26, -h * 0.56);
  ctx.lineTo(0, -h + 1);
  ctx.lineTo(0, -1);
  ctx.closePath();
  ctx.fillStyle = glow > 0.15 ? '#FB923C' : '#78675F';
  ctx.fill();

  // Bright incandescent tip
  if (glow > 0.15) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, -h * 0.62);
    ctx.lineTo(0, -h + 1.2);
    ctx.lineTo(w * 0.14, -h * 0.6);
    ctx.closePath();
    ctx.fillStyle = glow > 0.8 ? '#FEF08A' : '#FDBA74';
    ctx.fill();
  }

  ctx.strokeStyle = '#191210';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(-w * 0.5, 0);
  ctx.lineTo(-w * 0.35, -h * 0.58);
  ctx.lineTo(0, -h);
  ctx.lineTo(w * 0.42, -h * 0.55);
  ctx.lineTo(w * 0.5, 0);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

/** Glowing forked molten lava vein line */
function drawLavaLine(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  width: number,
  pulse: number,
  glow = 1
) {
  if (pts.length < 2) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer orange magma glow
  ctx.strokeStyle = glow > 0.2 ? `rgba(234, 88, 12, ${0.95 * glow})` : 'rgba(69, 34, 24, 0.8)';
  ctx.lineWidth = width + (glow > 0.2 ? 1.6 : 0.4);
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();

  // Inner bright yellow-white core
  if (glow > 0.25) {
    ctx.strokeStyle = `rgba(254, 240, 138, ${Math.min(1, (0.65 + pulse * 0.35) * glow)})`;
    ctx.lineWidth = Math.max(1, width * 0.48);
    ctx.stroke();
  }
  ctx.restore();
}

/** Broad curved gold-trimmed shoulder pauldron with 2 orange crystal spikes */
function drawPauldron(
  ctx: CanvasRenderingContext2D,
  side: -1 | 1,
  time: number,
  glow: number
) {
  ctx.save();
  ctx.scale(side, 1);

  // Outer crystal spikes popping out of pauldron
  drawCrystalSpike(ctx, 9, -7, 7, 13, 0.55, glow);
  drawCrystalSpike(ctx, 4, -10, 6, 10, 0.18, glow);

  // Gold armor border rim
  drawGoldPlate(ctx, -10, -10, 22, 16, 4.5, 2);
  // Dark cracked basalt inner plate
  drawStoneBox(ctx, -7, -7, 16, 10, '#4B403B', '#6E5E57', '#2E2623', 2.5, 1.5);
  // Glowing lava vein across shoulder
  drawLavaLine(
    ctx,
    [
      [-4, -4],
      [2, -1],
      [6, -4],
    ],
    1.8,
    0.5 + 0.5 * Math.sin(time * 4.2),
    glow
  );
  // Gold rivet studs
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(-8, -8, 2, 2);
  ctx.fillRect(8, -8, 2, 2);
  ctx.fillRect(8, 2, 2, 2);

  ctx.restore();
}

/** Massive chunky magma-stone forearm + ornate gold bracer + crystal spikes + fist */
function drawGolemArm(
  ctx: CanvasRenderingContext2D,
  side: -1 | 1,
  time: number,
  glow: number,
  fieryFist = false,
  isFront = true
) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 4.6 + (isFront ? 0 : 1.5));
  const darkFill = isFront ? '#4B403B' : '#3A302C';
  const hiFill = isFront ? '#75645C' : '#5C4D47';

  // Upper bicep stone block
  drawStoneBox(ctx, -6, 0, 12, 13, darkFill, hiFill, '#2A221F', 3, 2);
  drawLavaLine(
    ctx,
    [
      [-2, 3],
      [1, 7],
      [-1, 11],
    ],
    1.6,
    pulse,
    glow
  );

  // Massive oversized lower forearm / bracer
  drawStoneBox(ctx, -9, 11, 18, 17, darkFill, hiFill, '#2A221F', 4, 2.2);
  // Spiky crystal protrusions on outer bracer edge
  drawCrystalSpike(ctx, side * 9, 15, 5.5, 10, side * 1.15, glow);
  drawCrystalSpike(ctx, side * 9, 22, 4.5, 8.5, side * 1.35, glow);

  // Ornate gold wrist cuff band
  drawGoldPlate(ctx, -9.5, 22, 19, 6, 2, 1.9);
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(-6, 24, 2.5, 2.5);
  ctx.fillRect(-1, 24, 2.5, 2.5);
  ctx.fillRect(4, 24, 2.5, 2.5);

  // Lava veins on forearm
  drawLavaLine(
    ctx,
    [
      [-4, 13],
      [1, 16],
      [4, 21],
    ],
    1.7,
    pulse,
    glow
  );

  // Swirling fire energy aura around fist during Wind-up!
  if (fieryFist) {
    ctx.save();
    ctx.fillStyle = 'rgba(249, 115, 22, 0.34)';
    ctx.beginPath();
    ctx.arc(0, 34, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(253, 224, 71, 0.48)';
    ctx.beginPath();
    ctx.arc(0, 34, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(0, 34, 7, 0, Math.PI * 2);
    ctx.fill();

    // Sweeping swirling fire ribbons
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 34, 15, time * 8, time * 8 + Math.PI * 1.1);
    ctx.stroke();
    ctx.strokeStyle = '#F97316';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(0, 34, 18, -time * 6, -time * 6 + Math.PI * 1.25);
    ctx.stroke();
    ctx.restore();
  }

  // Huge chunky stone fist
  drawStoneBox(ctx, -10, 27, 20, 14, darkFill, hiFill, '#241C1A', 4, 2.2);
  // Finger knuckle dividers
  ctx.fillStyle = '#191210';
  ctx.fillRect(-5, 34, 2, 7);
  ctx.fillRect(0, 34, 2, 7);
  ctx.fillRect(5, 34, 2, 7);
  // Glowing molten knuckle cracks
  drawLavaLine(
    ctx,
    [
      [-7, 31],
      [0, 33],
      [7, 30],
    ],
    1.8,
    pulse,
    glow
  );
  // Tiny fiery knuckle stud
  if (glow > 0.25) {
    ctx.fillStyle = '#FB923C';
    ctx.fillRect(-2, 29, 4, 3);
  }
}

/** Draw a pile of cracked basalt rubble boulders for the Collapse / Shatter death pose! */
function drawRubbleCollapse(
  ctx: CanvasRenderingContext2D,
  time: number,
  shatterT: number
) {
  const glow = Math.max(0.08, 0.55 * (1 - shatterT));

  // Rising grey smoke wisps drifting off shattered pile
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const cycle = (time * 0.65 + i * 0.19) % 1;
    const sx = -26 + i * 11 + Math.sin(time * 2.2 + i) * 4;
    const sy = -10 - cycle * 38;
    const sr = 4 + cycle * 10;
    ctx.fillStyle = `rgba(148, 163, 184, ${(1 - cycle) * 0.34})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Scattered flat stone shards around base
  const shards: [number, number, number, number][] = [
    [-38, -4, 9, 5],
    [-29, -3, 12, 6],
    [22, -4, 10, 5],
    [35, -3, 8, 4],
    [-6, -2, 11, 4],
    [10, -3, 9, 5],
  ];
  for (const [sx, sy, sw, sh] of shards) {
    drawStoneBox(ctx, sx, sy, sw, sh, '#473D38', '#6D5E57', '#2A221F', 1.5, 1.5);
  }

  // Main mound of jagged basalt boulders
  drawStoneBox(ctx, -28, -16, 20, 15, '#3E3531', '#655750', '#241D1A', 4, 2);
  drawStoneBox(ctx, -18, -26, 22, 22, '#4B403B', '#75645C', '#2A221F', 4.5, 2.2);
  drawStoneBox(ctx, -8, -18, 20, 16, '#3B322E', '#62544D', '#231C1A', 4, 2);
  drawStoneBox(ctx, -22, -13, 16, 12, '#574A44', '#7B6961', '#2B2320', 3, 1.8);
  // Gold pauldron fragment lying broken in the pile
  drawGoldPlate(ctx, -24, -22, 12, 6, 2, 1.6);
  // Dim orange crystal sticking out of rubble
  drawCrystalSpike(ctx, -14, -24, 5.5, 9, -0.45, glow);
  drawCrystalSpike(ctx, 2, -16, 4.5, 7.5, 0.72, glow);

  // Dimmed ember cracks inside mound
  drawLavaLine(
    ctx,
    [
      [-14, -20],
      [-10, -14],
      [-4, -17],
    ],
    1.5,
    0.4,
    glow
  );

  // Fallen severed forearm + gold bracer + fist resting flat on the right
  ctx.save();
  ctx.translate(18, -9);
  ctx.rotate(0.18);
  drawStoneBox(ctx, -8, -4, 18, 10, '#4B403B', '#75645C', '#2A221F', 3, 1.9);
  drawGoldPlate(ctx, 3, -4.5, 6, 11, 2, 1.7);
  drawStoneBox(ctx, 9, -5, 11, 12, '#4B403B', '#6E5E57', '#241C1A', 3, 1.9);
  ctx.restore();

  // Fallen Golem head lying slightly tilted on the front-right of rubble
  ctx.save();
  ctx.translate(7, -14);
  ctx.rotate(0.32);
  drawStoneBox(ctx, -8, -7, 16, 14, '#4B403B', '#75645C', '#2A221F', 3, 1.9);
  ctx.fillStyle = glow > 0.16 ? `rgba(251, 146, 60, ${glow})` : '#1F1816';
  ctx.fillRect(-5, -2, 3.5, 2.5);
  ctx.fillRect(1.5, -2, 3.5, 2.5);
  ctx.fillRect(-4, 3, 8, 2);
  ctx.restore();
}

/**
 * 6★ Golem Quỷ Lửa — Obsidian Volcanic Fire Demon Golem
 * Distinct 6★ sibling in the Golem line:
 * - Obsidian charred rock body with glowing crimson-orange demon cracks
 * - Curved swept-back demon horns + glowing forehead rune
 * - Flickering flames on bronze-gold trimmed shoulder pauldrons
 * - Wide-opening furnace jaw blasting a roaring fire-breath cone (15m range!)
 */
function drawChibiFireDemonGolem(
  ctx: CanvasRenderingContext2D,
  time: number,
  state: ActorAnimState,
  attackProgress: number,
  angry: boolean,
  blink: boolean
) {
  const isDying = state === 'DYING';
  const isAtk = !isDying && (state === 'WINDUP' || state === 'STRIKE');
  const mouthCharge = isAtk && attackProgress < 0.42 ? attackProgress / 0.42 : 0;
  const mouthBlast = isAtk && attackProgress >= 0.42 && attackProgress < 0.85 ? 1 : 0;
  const blastPulse = 0.5 + 0.5 * Math.sin(time * 28);
  const pulse = 0.5 + 0.5 * Math.sin(time * 5.2);
  const walkPhase = state === 'WALK' ? time * 12 : 0;
  const walkSwing = state === 'WALK' ? Math.sin(walkPhase) * 0.58 : 0;
  const lean = isDying ? 0.25 : state === 'WALK' ? 0.12 : mouthBlast ? 0.14 : mouthCharge ? -0.1 : 0;
  const breath = isDying ? 0 : Math.sin(time * 3.0) * 1.3;
  const magmaGlow = isDying ? 0.3 : mouthCharge > 0 || mouthBlast > 0 ? 1.35 : 1;

  // Flickering demon shoulder flames behind silhouette
  if (!isDying) {
    ctx.save();
    for (const sx of [-20, -6, 8, 20]) {
      const fh = 10 + Math.sin(time * 16 + sx) * 5;
      ctx.fillStyle = Math.abs(sx) > 12 ? 'rgba(239, 68, 68, 0.78)' : 'rgba(249, 115, 22, 0.7)';
      ctx.beginPath();
      ctx.moveTo(sx - 6, -48);
      ctx.lineTo(sx, -56 - fh);
      ctx.lineTo(sx + 6, -48);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.save();
  ctx.rotate(lean);

  // Back Leg
  ctx.save();
  ctx.translate(-9, -20);
  ctx.rotate(-walkSwing);
  drawStoneBox(ctx, -6, 0, 12, 20, '#221716', '#3E2B27', '#130C0C', 3, 2);
  drawLavaLine(ctx, [[-1, 5], [2, 12]], 1.5, pulse, magmaGlow);
  drawGoldPlate(ctx, -6, 13, 12, 3.2, 1, 1.4);
  ctx.restore();

  // Front Leg
  ctx.save();
  ctx.translate(9, -20);
  ctx.rotate(walkSwing);
  drawStoneBox(ctx, -6, 0, 12, 20, '#2C1F1D', '#4A342F', '#160E0E', 3, 2);
  drawLavaLine(ctx, [[1, 4], [-2, 13]], 1.5, pulse, magmaGlow);
  drawGoldPlate(ctx, -6, 13, 12.5, 3.2, 1, 1.4);
  ctx.restore();

  // Upper Body
  ctx.save();
  ctx.translate(0, -19 + breath * 0.5);

  // Back Arm
  ctx.save();
  ctx.translate(18, -29);
  ctx.rotate(isAtk ? -0.45 : -walkSwing * 0.65);
  drawStoneBox(ctx, -5.5, 0, 11, 20, '#221716', '#3E2B27', '#130C0C', 3, 2);
  drawGoldPlate(ctx, -6, 14, 12, 4.5, 1.5, 1.6);
  drawStoneBox(ctx, -6.5, 18, 13, 10, '#2A1D1B', '#4A342F', '#140C0C', 3, 2);
  ctx.restore();

  // Back Pauldron
  ctx.save();
  ctx.translate(18, -29);
  drawCrystalSpike(ctx, 5, -9, 6, 11, 0.36, magmaGlow);
  drawStoneBox(ctx, -8, -8, 18, 13, '#2D1F1D', '#4E3630', '#160E0E', 3.5, 2);
  drawGoldPlate(ctx, -8, 1, 18, 3.5, 1, 1.4);
  ctx.restore();

  // Torso (Charred Obsidian Demon Chest + Glowing Furnace Rib Core)
  drawStoneBox(ctx, -18, -33, 36, 34, '#2A1D1B', '#4A342F', '#160E0E', 5, 2.3);
  // Crimson furnace core grate across chest
  drawStoneBox(ctx, -10, -25, 20, 16, '#190E0E', undefined, undefined, 2.5, 1.6);
  ctx.fillStyle = magmaGlow > 0.35 ? '#DC2626' : '#451A1A';
  ctx.fillRect(-8, -23, 16, 12);
  ctx.fillStyle = magmaGlow > 0.35 ? `rgba(254, 240, 138, ${0.55 + pulse * 0.4})` : '#7C2D12';
  ctx.fillRect(-6, -21, 12, 8);
  // Dark iron chest ribs crossing furnace core
  ctx.fillStyle = '#2A1D1B';
  ctx.fillRect(-10, -18, 20, 2.4);
  ctx.fillRect(-2, -25, 4, 16);

  // Ornate dark-gold belt
  drawGoldPlate(ctx, -16, -6, 32, 5.2, 1.5, 1.8);
  ctx.fillStyle = magmaGlow > 0.3 ? '#F97316' : '#574942';
  ctx.fillRect(-3, -5, 6, 3.2);

  // Demon lava cracks
  drawLavaLine(ctx, [[-14, -29], [-10, -23]], 1.5, pulse, magmaGlow);
  drawLavaLine(ctx, [[14, -29], [10, -23]], 1.5, pulse, magmaGlow);

  // Head + Curved Demon Horns + Blazing Furnace Jaw
  ctx.save();
  ctx.translate(2, -34);

  // Curved obsidian-crimson Demon Horns (swept back!)
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.beginPath();
    ctx.moveTo(8, -22);
    ctx.quadraticCurveTo(22, -26, 20, -40);
    ctx.quadraticCurveTo(14, -31, 4, -25);
    ctx.closePath();
    ctx.fillStyle = '#261A18';
    ctx.fill();
    ctx.strokeStyle = '#0F0A0A';
    ctx.lineWidth = 1.9;
    ctx.stroke();
    // Glowing ember ring on horn
    ctx.fillStyle = magmaGlow > 0.3 ? '#F97316' : '#574942';
    ctx.fillRect(11, -31, 5, 3);
    ctx.restore();
  }

  // Head cranium
  const headY = -26;
  drawStoneBox(ctx, -13, headY, 26, 25, '#2C1F1D', '#4F3731', '#160E0E', 4.5, 2.2);
  // Forehead demon rune crystal
  drawCrystalSpike(ctx, 0, headY + 1, 5.5, 8.5, 0, magmaGlow);
  // Fierce brow plate
  drawStoneBox(ctx, -13.5, headY + 5, 27, 5.5, '#3A2825', '#5C4039', '#190F0E', 2, 1.6);

  // Glowing Demon Eyes (blazing yellow-white when breathing fire!)
  for (const ex of [-7, 2.5]) {
    const ey = headY + 10.5;
    if (blink && !angry && !mouthBlast) {
      ctx.fillStyle = '#F97316';
      ctx.fillRect(ex, ey + 1.5, 4.5, 1.8);
    } else {
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(ex - 0.5, ey - 0.5, 5.5, 4.8);
      ctx.fillStyle = mouthBlast || mouthCharge > 0.3 ? '#FFFFFF' : '#FDE047';
      ctx.fillRect(ex + 0.5, ey + 0.5, 3.5, 2.8);
    }
  }

  // Furnace Jaw opening wide during fire-breath windup/strike!
  const jawOpen = mouthBlast ? 7 : mouthCharge * 5;
  ctx.fillStyle = '#0F0909';
  rr(ctx, -8, headY + 17, 17, 5 + jawOpen, 1.5);
  ctx.fill();
  if (magmaGlow > 0.3) {
    ctx.fillStyle = mouthBlast ? '#FEF08A' : '#F97316';
    ctx.fillRect(-6.5, headY + 18, 14, 3 + jawOpen * 0.8);
  }
  // White-gold charge ember inside jaw while winding up
  if (mouthCharge > 0.1) {
    ctx.fillStyle = `rgba(254, 240, 138, ${0.45 + mouthCharge * 0.55})`;
    ctx.beginPath();
    ctx.arc(4, headY + 20 + jawOpen * 0.4, 4 + mouthCharge * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // ROARING FIRE BREATH CONE BLASTING FORWARD (visible directly in battle!)
  if (mouthBlast) {
    ctx.save();
    ctx.translate(10, headY + 20);
    const len = 82 + blastPulse * 14;
    const spread = 20 + blastPulse * 6;
    // Outer crimson flame cone
    ctx.fillStyle = 'rgba(220, 38, 38, 0.78)';
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(len, -spread);
    ctx.lineTo(len + 10, 0);
    ctx.lineTo(len, spread);
    ctx.lineTo(0, 5);
    ctx.closePath();
    ctx.fill();
    // Mid bright orange flame
    ctx.fillStyle = 'rgba(249, 115, 22, 0.9)';
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(len * 0.82, -spread * 0.68);
    ctx.lineTo(len * 0.9, 0);
    ctx.lineTo(len * 0.82, spread * 0.68);
    ctx.lineTo(0, 3.5);
    ctx.closePath();
    ctx.fill();
    // Pure white-yellow core jet
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(len * 0.56, -spread * 0.34);
    ctx.lineTo(len * 0.64, 0);
    ctx.lineTo(len * 0.56, spread * 0.34);
    ctx.lineTo(0, 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore(); // end head

  // Front Arm + Pauldron (slightly tucked back as he leans in to breathe fire)
  ctx.save();
  const frontArmRot = isAtk ? (mouthBlast ? 0.45 : -0.3) : walkSwing * 0.55;
  ctx.translate(-16, -29);
  ctx.rotate(frontArmRot);
  drawStoneBox(ctx, -6, 0, 12, 22, '#2C1F1D', '#4F3731', '#160E0E', 3, 2);
  drawCrystalSpike(ctx, -7, 13, 4.5, 9, -1.1, magmaGlow);
  drawGoldPlate(ctx, -6.5, 15, 13, 4.5, 1.5, 1.7);
  drawStoneBox(ctx, -7, 19, 14, 11, '#2C1F1D', '#4F3731', '#140C0C', 3.5, 2.1);
  drawLavaLine(ctx, [[-4, 23], [3, 25]], 1.6, pulse, magmaGlow);
  ctx.restore();

  ctx.save();
  ctx.translate(-16, -29);
  drawCrystalSpike(ctx, -6, -9, 6, 12, -0.45, magmaGlow);
  drawStoneBox(ctx, -10, -8, 19, 14, '#2F201E', '#523832', '#160E0E', 3.5, 2);
  drawGoldPlate(ctx, -10, 1, 19, 3.8, 1, 1.5);
  ctx.restore();

  ctx.restore(); // end upper body
  ctx.restore(); // end lean
}

/**
 * 7★ Golem Titan Lava — Magma Basalt Rock & Gold Armor Golem (and 6★ Golem Quỷ Lửa)
 * Faithfully matching all 4 rows of the user's concept sheet:
 * - Row 1: Idle & Walk (smoking shoulders, glowing magma veins, crystal crown, stomping steps)
 * - Row 2: Basic Attack Swing & Push (Wind-up fire fist -> Heavy Swing arc -> Impact starburst -> Steam Recover)
 * - Row 3: Death / Defeat (Stagger -> Crumble kneel -> Collapse / Shatter rubble pile)
 * - Row 4: 7★ Special Summon (Summon/Lightning arms raised -> Earth Shatter dual slam)
 */
export function drawChibiTitanGolem(
  ctx: CanvasRenderingContext2D,
  time: number,
  state: ActorAnimState,
  attackProgress: number,
  angry: boolean,
  blink: boolean,
  deathProgress = 0,
  summonProgress = 0,
  star = 7
) {
  if (star <= 6) {
    drawChibiFireDemonGolem(ctx, time, state, attackProgress, angry, blink);
    return;
  }
  // Smooth cubic easing helpers for crisp, zero-jerk animation
  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
  const easeInCubic = (x: number) => x * x * x;
  const easeInOutCubic = (x: number) =>
    x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  const isDying = state === 'DYING';
  const dp = isDying ? Math.max(0, Math.min(1, deathProgress)) : 0;
  const sp = Math.max(0, Math.min(1, summonProgress));
  const isSummoning = !isDying && sp > 0 && sp < 1;

  // Row 4 summon sub-phases: 0..0.54 = LIGHTNING (arms raised high), 0.54..1.0 = SLAM (dual fist Earth Shatter)
  const summonPhase: 'NONE' | 'LIGHTNING' | 'SLAM' = isSummoning
    ? sp < 0.54
      ? 'LIGHTNING'
      : 'SLAM'
    : 'NONE';

  // Row 3 death sub-phases: 0..0.28 = Stagger, 0.28..0.66 = Crumble kneel, 0.66..1.0 = Collapse rubble pile
  if (isDying && dp >= 0.66) {
    const shatterT = (dp - 0.66) / 0.34;
    drawRubbleCollapse(ctx, time, shatterT);
    return;
  }

  const staggerT = isDying ? Math.min(1, dp / 0.28) : 0;
  const crumbleT = isDying ? Math.max(0, Math.min(1, (dp - 0.28) / 0.36)) : 0;
  const kneel = crumbleT > 0 ? easeOutCubic(crumbleT) : 0;

  // Magma heat glow dims softly when dying, flares white-gold on Summon Lightning!
  const magmaGlow = isDying
    ? Math.max(0.28, 1 - dp * 0.85)
    : summonPhase === 'LIGHTNING'
      ? 1.5
      : 1;
  const pulse = 0.5 + 0.5 * Math.sin(time * 4.2);

  // Silky-smooth heavy locomotion (synced with zero outer bunny-hop!)
  const isWalking = !isDying && !isSummoning && state === 'WALK';
  const breath = isDying || isSummoning ? 0 : Math.sin(time * 3.1) * 1.8;
  const walkPhase = isWalking ? time * 5.2 : 0;
  const walkSwing = isWalking ? Math.sin(walkPhase) * 0.4 : 0;
  // Weighted double-step body bob: drops naturally as each heavy foot plants
  const walkBobY = isWalking ? Math.abs(Math.sin(walkPhase)) * -3.6 + 1.8 : 0;
  const walkLean = isWalking ? 0.05 + Math.sin(walkPhase * 2) * 0.02 : 0;

  // Crisp, snappy attack envelope inside the first 22.5% of the 6s cycle (0..1.35s)!
  // 0.000..0.085 (0.51s) WINDUP -> 0.085..0.118 (0.20s) SWING -> 0.118..0.150 (0.19s) IMPACT -> 0.150..0.225 (0.45s) RECOVER
  // Remaining 0.225..1.000 is smooth menacing IDLE breathing waiting for next punch!
  const isAttacking =
    !isDying && !isSummoning && (state === 'WINDUP' || state === 'STRIKE') && attackProgress < 0.225;
  let atkPhase: 'NONE' | 'WINDUP' | 'SWING' | 'IMPACT' | 'RECOVER' = 'NONE';
  let phaseT = 0;
  if (isAttacking) {
    if (attackProgress < 0.085) {
      atkPhase = 'WINDUP';
      phaseT = attackProgress / 0.085;
    } else if (attackProgress < 0.118) {
      atkPhase = 'SWING';
      phaseT = (attackProgress - 0.085) / 0.033;
    } else if (attackProgress < 0.15) {
      atkPhase = 'IMPACT';
      phaseT = (attackProgress - 0.118) / 0.032;
    } else {
      atkPhase = 'RECOVER';
      phaseT = (attackProgress - 0.15) / 0.075;
    }
  }

  // ===== SUMMON LIGHTNING AURA & EARTH SHATTER CRACKS (fast concentric glow, no heavy radialGradient) =====
  if (summonPhase === 'LIGHTNING') {
    ctx.save();
    const auraAlpha = 0.28 + Math.sin(time * 28) * 0.1;
    ctx.fillStyle = `rgba(250, 204, 21, ${auraAlpha * 0.65})`;
    ctx.beginPath();
    ctx.ellipse(0, -44, 52, 58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(254, 240, 138, ${auraAlpha})`;
    ctx.beginPath();
    ctx.ellipse(0, -44, 30, 38, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 2.6;
    for (const side of [-1, 1]) {
      const jitter = Math.sin(time * 40 + side) * 4;
      ctx.beginPath();
      ctx.moveTo(side * 24, -78);
      ctx.lineTo(side * (33 + jitter), -56);
      ctx.lineTo(side * 26, -42);
      ctx.lineTo(side * (37 - jitter), -18);
      ctx.lineTo(side * 28, -2);
      ctx.stroke();
    }
    ctx.restore();
  } else if (summonPhase === 'SLAM') {
    const slamT = Math.min(1, (sp - 0.54) / 0.35);
    const slamEase = easeOutCubic(slamT);
    ctx.save();
    ctx.strokeStyle = '#191210';
    ctx.lineWidth = 3.2;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 16, -2);
      ctx.lineTo(dir * (30 + slamEase * 18), 4);
      ctx.lineTo(dir * (42 + slamEase * 24), -1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(dir * 26, 2);
      ctx.lineTo(dir * (38 + slamEase * 14), 8);
      ctx.stroke();
    }
    const glowFade = 1 - slamEase * 0.65;
    ctx.fillStyle = `rgba(249, 115, 22, ${0.42 * glowFade})`;
    ctx.beginPath();
    ctx.ellipse(0, -2, 42 + slamEase * 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(254, 240, 138, ${0.72 * glowFade})`;
    ctx.beginPath();
    ctx.ellipse(0, -2, 24 + slamEase * 10, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const dist = 26 + ((i * 7) % 18) + slamEase * 24;
      const lift = Math.sin(slamT * Math.PI) * (16 + (i % 3) * 10);
      drawStoneBox(ctx, side * dist - 3, -6 - lift, 6, 5, '#5C4D47', '#847168', '#2E2623', 1, 1.3);
    }
    ctx.restore();
  }

  // Soft rising steam/lava plumes on Idle & Recover (and Stagger chipping dust)
  if (!isSummoning && (state === 'IDLE' || atkPhase === 'RECOVER' || isDying)) {
    ctx.save();
    const isRecover = atkPhase === 'RECOVER';
    const count = isRecover ? 5 : 3;
    for (let i = 0; i < count; i++) {
      const cycle = (time * (isRecover ? 1.3 : 0.78) + i * (1 / count)) % 1;
      const sx = -20 + i * (40 / Math.max(1, count - 1)) + Math.sin(time * 2.5 + i) * 3.5;
      const sy = -62 + kneel * 16 - cycle * (isRecover ? 34 : 24);
      const sr = 4 + cycle * (isRecover ? 9 : 6.5);
      const alpha = (1 - cycle) * (isRecover ? 0.42 : 0.26);
      ctx.fillStyle = isRecover
        ? `rgba(226, 232, 240, ${alpha})`
        : `rgba(251, 191, 36, ${alpha * 0.8})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Subtle rock step dust puff on Walk footfalls
  if (isWalking) {
    const stepWave = Math.abs(Math.sin(walkPhase));
    if (stepWave < 0.26) {
      const a = (1 - stepWave / 0.26) * 0.4;
      ctx.fillStyle = `rgba(251, 191, 36, ${a * 0.65})`;
      ctx.beginPath();
      ctx.ellipse(Math.sin(walkPhase) > 0 ? 13 : -13, -1, 11, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Unified smooth body vertical drop, lunge & lean (zero discontinuous snap-jumps!)
  const staggerJitter = isDying && dp < 0.28 ? Math.sin(time * 52) * 2.4 * (1 - staggerT * 0.3) : 0;
  const slamCrouch =
    summonPhase === 'SLAM'
      ? 14 * easeOutCubic(Math.min(1, (sp - 0.54) / 0.22))
      : summonPhase === 'LIGHTNING'
        ? -2 * Math.sin(sp * Math.PI)
        : 0;
  const atkBobY =
    atkPhase === 'WINDUP'
      ? -2.5 * easeOutCubic(phaseT)
      : atkPhase === 'SWING'
        ? 6 * easeInCubic(phaseT)
        : atkPhase === 'IMPACT'
          ? 6 * (1 - phaseT * 0.25)
          : atkPhase === 'RECOVER'
            ? 4.5 * (1 - easeInOutCubic(phaseT))
            : 0;
  const atkLungeX =
    atkPhase === 'WINDUP'
      ? -6 * easeOutCubic(phaseT)
      : atkPhase === 'SWING'
        ? -6 + 18 * easeInCubic(phaseT)
        : atkPhase === 'IMPACT'
          ? 12 + 3 * Math.sin(phaseT * Math.PI)
          : atkPhase === 'RECOVER'
            ? 12 * (1 - easeInOutCubic(phaseT))
            : 0;
  const torsoDropY = kneel * 16 + slamCrouch + walkBobY + atkBobY;
  const torsoLean = isDying
    ? kneel * 0.28 - (1 - kneel) * 0.1 * staggerT
    : summonPhase === 'SLAM'
      ? 0.24 * easeOutCubic(Math.min(1, (sp - 0.54) / 0.25))
      : atkPhase === 'WINDUP'
        ? -0.18 * easeOutCubic(phaseT)
        : atkPhase === 'SWING'
          ? -0.18 + 0.42 * easeInCubic(phaseT)
          : atkPhase === 'IMPACT'
            ? 0.24 - 0.04 * phaseT
            : atkPhase === 'RECOVER'
              ? 0.2 * (1 - easeInOutCubic(phaseT))
              : walkLean;

  ctx.save();
  ctx.translate(staggerJitter + atkLungeX, 0);

  // ===== LEGS =====
  // Back Leg
  ctx.save();
  if (isDying && kneel > 0.02) {
    ctx.translate(-10 - kneel * 6, -20 + kneel * 8);
    ctx.rotate(kneel * 1.1);
    drawStoneBox(ctx, -6, 0, 12, 13, '#3B322E', '#5C4D47', '#241D1A', 3, 2);
    drawStoneBox(ctx, -6.5, 10, 13, 11, '#3B322E', '#5C4D47', '#241D1A', 3, 2);
  } else {
    const legAngle =
      summonPhase === 'SLAM'
        ? -0.32
        : atkPhase === 'SWING'
          ? -0.32 * easeInCubic(phaseT)
          : atkPhase === 'IMPACT'
            ? -0.32
            : atkPhase === 'RECOVER'
              ? -0.32 * (1 - easeInOutCubic(phaseT))
              : -walkSwing;
    ctx.translate(-11, -21 + slamCrouch * 0.35 + walkBobY * 0.35);
    ctx.rotate(legAngle);
    drawStoneBox(ctx, -6.5, 0, 13, 14, '#3D3430', '#5E4F49', '#251E1B', 3, 2);
    drawLavaLine(
      ctx,
      [
        [-2, 3],
        [2, 9],
      ],
      1.5,
      pulse,
      magmaGlow
    );
    drawStoneBox(ctx, -7, 11, 14, 10, '#4B403B', '#6E5E57', '#251E1B', 3, 2);
    drawGoldPlate(ctx, -6, 15, 12, 3, 1, 1.3);
  }
  ctx.restore();

  // Front Leg
  ctx.save();
  if (isDying && kneel > 0.02) {
    ctx.translate(10 + kneel * 2, -20 + kneel * 6);
    ctx.rotate(-kneel * 0.68);
    drawStoneBox(ctx, -6.5, 0, 13, 12, '#4B403B', '#75645C', '#2A221F', 3, 2);
    ctx.save();
    ctx.translate(0, 10);
    ctx.rotate(kneel * 0.68);
    drawStoneBox(ctx, -6.5, 0, 13, 11, '#4B403B', '#75645C', '#2A221F', 3, 2);
    drawGoldPlate(ctx, -6, 6, 13, 3.2, 1, 1.4);
    ctx.restore();
  } else {
    const legAngle =
      summonPhase === 'SLAM'
        ? 0.32
        : atkPhase === 'SWING'
          ? 0.3 * easeInCubic(phaseT)
          : atkPhase === 'IMPACT'
            ? 0.3
            : atkPhase === 'RECOVER'
              ? 0.3 * (1 - easeInOutCubic(phaseT))
              : walkSwing;
    ctx.translate(11, -21 + slamCrouch * 0.35 + walkBobY * 0.35);
    ctx.rotate(legAngle);
    drawStoneBox(ctx, -6.5, 0, 13, 14, '#4B403B', '#75645C', '#2A221F', 3, 2);
    drawLavaLine(
      ctx,
      [
        [1, 3],
        [-2, 9],
      ],
      1.5,
      pulse,
      magmaGlow
    );
    drawStoneBox(ctx, -7, 11, 14.5, 10, '#4B403B', '#75645C', '#251E1B', 3, 2);
    drawGoldPlate(ctx, -6, 15, 13, 3.2, 1, 1.4);
  }
  ctx.restore();

  // ===== UPPER BODY GROUP =====
  ctx.save();
  ctx.translate(0, -21 + torsoDropY + breath * 0.55);
  ctx.rotate(torsoLean);

  // Back Arm
  ctx.save();
  const backArmRot =
    summonPhase === 'LIGHTNING'
      ? -2.35
      : summonPhase === 'SLAM'
        ? -0.22
        : isDying
          ? -0.2 + kneel * 0.35
          : atkPhase === 'WINDUP'
            ? -0.52 * easeOutCubic(phaseT)
            : atkPhase === 'SWING'
              ? -0.52 + 1.08 * easeInCubic(phaseT)
              : atkPhase === 'IMPACT'
                ? 0.56
                : atkPhase === 'RECOVER'
                  ? 0.56 * (1 - easeInOutCubic(phaseT))
                  : -walkSwing * 0.65;
  ctx.translate(19, -31);
  ctx.rotate(backArmRot);
  drawGolemArm(ctx, 1, time, magmaGlow, false, false);
  ctx.restore();

  // Back Pauldron
  ctx.save();
  ctx.translate(19, -31);
  drawPauldron(ctx, 1, time, magmaGlow);
  ctx.restore();

  // Massive Chunky Basalt Chest & Gold Belt
  drawStoneBox(ctx, -20, -37, 40, 38, '#4B403B', '#75645C', '#2B2320', 5.5, 2.4);
  drawStoneBox(ctx, -17, -33, 15, 14, '#544842', '#7A6960', '#312824', 3, 1.6);
  drawStoneBox(ctx, 2, -33, 15, 14, '#544842', '#7A6960', '#312824', 3, 1.6);
  drawGoldPlate(ctx, -18, -7, 36, 6, 2, 1.9);
  drawStoneBox(ctx, -5, -8, 10, 8, '#3B322E', '#5E4F49', '#231C1A', 2, 1.6);
  ctx.fillStyle = magmaGlow > 0.25 ? '#F97316' : '#574942';
  ctx.fillRect(-2.5, -5.5, 5, 3);

  // Iconic molten magma cracks splitting down chest center!
  drawLavaLine(
    ctx,
    [
      [0, -34],
      [-2, -24],
      [2, -16],
      [-1, -8],
    ],
    2.6,
    pulse,
    magmaGlow
  );
  drawLavaLine(
    ctx,
    [
      [-2, -24],
      [-10, -28],
      [-14, -23],
    ],
    1.8,
    pulse,
    magmaGlow
  );
  drawLavaLine(
    ctx,
    [
      [1, -20],
      [9, -24],
      [14, -18],
    ],
    1.8,
    pulse,
    magmaGlow
  );
  drawLavaLine(
    ctx,
    [
      [-1, -15],
      [-9, -12],
    ],
    1.6,
    pulse,
    magmaGlow
  );

  // ===== HEAD =====
  ctx.save();
  ctx.translate(1, -38 + (isDying ? kneel * 3.5 : breath * 0.25));
  ctx.rotate(
    isDying
      ? kneel * 0.26
      : summonPhase === 'LIGHTNING'
        ? -0.08
        : atkPhase === 'IMPACT'
          ? 0.08
          : isWalking
            ? Math.sin(walkPhase * 2) * -0.03
            : 0
  );

  drawCrystalSpike(ctx, -7, -26, 6.5, 11.5, -0.22, magmaGlow);
  drawCrystalSpike(ctx, 7, -26, 6.5, 11.5, 0.22, magmaGlow);
  drawCrystalSpike(ctx, 0, -27, 8, 15.5, 0, magmaGlow);
  drawGoldPlate(ctx, -11, -28, 22, 4.5, 1.5, 1.6);

  const headY = -27;
  drawStoneBox(ctx, -13, headY, 26, 26, '#4B403B', '#75645C', '#2B2320', 4.5, 2.2);
  drawStoneBox(ctx, -13.5, headY + 5, 27, 6.5, '#5C4E47', '#847168', '#2E2623', 2, 1.7);
  drawLavaLine(
    ctx,
    [
      [-10, headY + 13],
      [-6, headY + 18],
    ],
    1.3,
    pulse,
    magmaGlow
  );
  drawLavaLine(
    ctx,
    [
      [10, headY + 13],
      [6, headY + 18],
    ],
    1.3,
    pulse,
    magmaGlow
  );

  const isRoar = summonPhase === 'LIGHTNING';
  for (const ex of [-6.5, 2.5]) {
    const ey = headY + 11.5;
    if (blink && !angry && !isRoar) {
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(ex, ey + 1.5, 4.5, 1.8);
    } else {
      ctx.fillStyle = isRoar ? '#FFFFFF' : '#F97316';
      ctx.fillRect(ex - 0.5, ey - 0.5, 5.5, 4.8);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(ex + 0.5, ey + 0.5, 3.5, 2.8);
    }
  }

  const mouthOpen = isRoar ? 5.5 : isDying ? 3.5 : 2.8;
  ctx.fillStyle = '#191210';
  rr(ctx, -7.5, headY + 18, 15, mouthOpen + 1.5, 1.5);
  ctx.fill();
  ctx.fillStyle = isRoar ? '#FFFFFF' : magmaGlow > 0.35 ? '#F97316' : '#7C2D12';
  ctx.fillRect(-6, headY + 19, 12, mouthOpen - 0.5);
  if (isRoar || (!isDying && magmaGlow >= 0.8)) {
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(-4, headY + 19.5, 8, Math.max(1.2, mouthOpen - 1.8));
  }
  ctx.restore();

  // ===== FRONT GIANT ARM & PAULDRON (smooth continuous curves, zero snap-jump!) =====
  let frontArmRot = walkSwing * 0.58;
  let frontArmX = 0;

  if (summonPhase === 'LIGHTNING') {
    frontArmRot = 2.35;
  } else if (summonPhase === 'SLAM') {
    frontArmRot = 0.22;
  } else if (isDying) {
    frontArmRot = -0.3 + kneel * 0.35;
    frontArmX = kneel * 6;
  } else if (atkPhase === 'WINDUP') {
    const e = easeOutCubic(phaseT);
    frontArmRot = 1.72 * e;
    frontArmX = -9 * e;
  } else if (atkPhase === 'SWING') {
    const e = easeInCubic(phaseT);
    frontArmRot = 1.72 - 3.32 * e;
    frontArmX = -9 + 25 * e;
  } else if (atkPhase === 'IMPACT') {
    const bounce = Math.sin(phaseT * Math.PI) * 0.08;
    frontArmRot = -1.6 + bounce;
    frontArmX = 16 - phaseT * 2;
  } else if (atkPhase === 'RECOVER') {
    const e = easeInOutCubic(phaseT);
    frontArmRot = -1.6 * (1 - e);
    frontArmX = 14 * (1 - e);
  }

  // Front Sweeping Fiery Crescent Trail fading smoothly during Heavy Swing!
  if (atkPhase === 'SWING') {
    ctx.save();
    ctx.globalAlpha = Math.max(0.25, Math.sin(phaseT * Math.PI * 0.85));
    ctx.strokeStyle = 'rgba(234, 88, 12, 0.9)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(8, -22, 46, 2.2, 0.1, true);
    ctx.stroke();
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(8, -22, 48, 2.1, 0.15, true);
    ctx.stroke();
    ctx.restore();
  }

  // Bright Jagged Impact Starburst fading smoothly during Impact!
  if (atkPhase === 'IMPACT') {
    ctx.save();
    const fade = 1 - phaseT;
    ctx.globalAlpha = fade;
    ctx.translate(46, -24);
    ctx.scale(0.85 + phaseT * 0.35, 0.85 + phaseT * 0.35);
    const spikes = 9;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const ang = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 === 0 ? 22 + (i % 4 === 0 ? 8 : 0) : 9;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fillStyle = '#F97316';
    ctx.fill();
    ctx.scale(0.66, 0.66);
    ctx.fillStyle = '#FEF08A';
    ctx.fill();
    ctx.scale(0.5, 0.5);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(-17 + frontArmX, -31);
  ctx.rotate(frontArmRot);
  drawGolemArm(ctx, -1, time, magmaGlow, atkPhase === 'WINDUP', true);
  ctx.restore();

  ctx.save();
  ctx.translate(-17 + frontArmX * 0.35, -31);
  drawPauldron(ctx, -1, time, magmaGlow);
  ctx.restore();

  if (isDying && dp > 0.1) {
    for (let i = 0; i < 4; i++) {
      const rx = -22 + i * 16;
      const ry = -38 + ((dp * 95 + i * 19) % 44);
      drawStoneBox(ctx, rx, ry, 5, 4, '#5C4D47', '#847168', '#2A221F', 1, 1.1);
    }
  }

  ctx.restore(); // end upper body group
  ctx.restore(); // end stagger jitter / lunge
}

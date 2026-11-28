const navy = '#252d4c';
const ink = '#172039';
const blueFold = '#465273';
const ivory = '#fff4dc';
const cream = '#efddba';
const gold = '#d3a65f';
const warmFold = '#a67845';
const berry = '#8f4b5f';

const boxStride = 80;
const runnerStride = 120;
const runnerStance = 0.44;
const turn = Math.PI * 2;

const smoothstep = progress => progress * progress * (3 - 2 * progress);

export function paperFoot(distance, stride, offset, peak, stance = 0.5) {
  const step = distance / stride + offset;
  const cycle = step - Math.floor(step);
  // During stance the foot travels back at the same rate as the body advances.
  const swing = Math.max(0, (cycle - stance) / (1 - stance));
  return {
    x: stride * (stance / 2 - cycle + smoothstep(swing)),
    lift: peak * Math.sin(Math.PI * swing) ** 2,
  };
}

function face(ctx, fill, points) {
  ctx.beginPath();
  points.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function crease(ctx, color, width, points) {
  ctx.beginPath();
  points.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function oval(ctx, color, x, y, width, height) {
  ctx.beginPath();
  ctx.ellipse(x, y, width, height, 0, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
}

function contactShadow(ctx, size, groundOffset, lift = 0) {
  ctx.save();
  ctx.rotate(Math.atan2(groundOffset(12) - groundOffset(-12), 24));
  ctx.globalAlpha *= 1 - lift * 0.015;
  ctx.scale(1, 0.16);
  const radius = size - lift * 0.14;
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, '#37274045');
  gradient.addColorStop(1, '#37274000');
  oval(ctx, gradient, 0, 0, radius, radius);
  ctx.restore();
}

// A tapered strip of cardstock with a contrasting fold down its length.
function strip(ctx, from, to, fromWidth, toWidth, light, dark) {
  const [x, y] = from;
  const [endX, endY] = to;
  const length = Math.max(1, Math.hypot(endX - x, endY - y));
  const nx = (y - endY) / length;
  const ny = (endX - x) / length;
  const edge = [x + nx * fromWidth / 2, y + ny * fromWidth / 2];
  const tip = [endX + nx * toWidth / 2, endY + ny * toWidth / 2];
  face(ctx, dark, [
    edge, tip, [endX - nx * toWidth / 2, endY - ny * toWidth / 2],
    [x - nx * fromWidth / 2, y - ny * fromWidth / 2],
  ]);
  face(ctx, light, [from, edge, tip, to]);
}

function ankleAt(x, lift, groundOffset) {
  return [x, groundOffset(x) - lift - 4];
}

function drawShoe(ctx, ankle, lift, groundOffset, soleLength, far) {
  const [x, y] = ankle;
  const heel = [x - 4, groundOffset(x - 4) - lift];
  const toe = [x + soleLength, groundOffset(x + soleLength) - lift];
  face(ctx, far ? warmFold : gold, [[x - 3, y - 3], [x + 4, y - 3], toe, heel]);
  const inset = far ? 1.4 : 1;
  crease(ctx, far ? gold : ivory, 0.85, [[heel[0] + 1, heel[1] - inset], [toe[0] - 2, toe[1] - inset]]);
}

function bentKnee(hip, ankle, segment, direction) {
  const dx = ankle[0] - hip[0];
  const dy = ankle[1] - hip[1];
  const length = Math.hypot(dx, dy);
  // The folds straighten at full reach. A steep section can extend the leg a few pixels.
  const bend = direction * Math.sqrt(Math.max(0, segment ** 2 - length ** 2 / 4)) / Math.max(1, length);
  return [(hip[0] + ankle[0]) / 2 + dy * bend, (hip[1] + ankle[1]) / 2 - dx * bend];
}

function boxFoot(ctx, pivot, hip, distance, groundOffset, hop, tuck, far) {
  const foot = paperFoot(distance, boxStride, far ? 0.5 : 0, 8);
  const x = pivot + foot.x * (1 - 0.55 * tuck) + (far ? -4 : 4) * tuck;
  const lift = hop + (1 - tuck) * foot.lift + 5 * tuck;
  const ankle = ankleAt(x, lift, groundOffset);
  const knee = bentKnee(hip, ankle, 12.6, -1);
  strip(ctx, hip, knee, 4.4, 3.8, far ? cream : ivory, warmFold);
  strip(ctx, knee, ankle, 3.8, 3, far ? cream : ivory, warmFold);
  drawShoe(ctx, ankle, lift, groundOffset, 10, far);
}

export function drawPaperBox(ctx, { distance, groundOffset, reaction, hop, squash }) {
  ctx.save();
  contactShadow(ctx, 44, groundOffset, hop);
  const phase = distance / boxStride * turn;
  const tuck = smoothstep(Math.min(1, hop / 22));
  const bounce = (1.6 - 1.6 * Math.cos(2 * phase)) * (1 - tuck);
  const base = -14;
  const baseY = base - hop - bounce;
  const tilt = 0.026 * Math.sin(phase) - 0.09 * reaction + 0.06 * squash;
  const width = 1 + 0.105 * squash;
  const height = 1 - 0.155 * squash;

  function hipAt(x) {
    const side = x * width;
    const rise = (-17 - base) * height;
    return [
      side * Math.cos(tilt) - rise * Math.sin(tilt),
      baseY + side * Math.sin(tilt) + rise * Math.cos(tilt),
    ];
  }

  boxFoot(ctx, -21, hipAt(-21), distance, groundOffset, hop, tuck, true);
  boxFoot(ctx, 12, hipAt(12), distance, groundOffset, hop, tuck, false);

  ctx.translate(0, baseY);
  ctx.rotate(tilt);
  ctx.scale(width, height);
  ctx.translate(0, -base);
  const topLeft = [-36, -53];
  const topRight = [18, -46];
  const hingeLeft = [-12, -68];
  const hingeRight = [42, -61];

  face(ctx, ink, [topRight, hingeRight, [39, -25], [17, -10]]);
  face(ctx, navy, [topLeft, topRight, [17, -10], [-34, -17]]);
  face(ctx, blueFold, [topLeft, [-24, -44], [-25, -16], [-34, -17]]);
  face(ctx, '#344061', [topRight, hingeRight, [32, -42], [18, -27]]);
  face(ctx, warmFold, [topLeft, hingeLeft, hingeRight, topRight]);
  face(ctx, '#5d4350', [[-28, -53], [-11, -64], [34, -58], [17, -50]]);
  crease(ctx, cream, 1.1, [topLeft, topRight, hingeRight]);
  crease(ctx, '#ffffff55', 0.8, [[18, -45], [17, -11]]);

  // Foil registration marks on the face and narrow spine.
  crease(ctx, '#d3a65faa', 1, [[-31, -43], [-31, -22], [-23, -21]]);
  crease(ctx, '#d3a65faa', 1, [[15, -32], [14, -14], [5, -15]]);
  crease(ctx, gold, 1.05, [[24, -18], [35, -25], [37, -49]]);
  face(ctx, gold, [[-29, -39], [-26, -34], [-29, -29], [-32, -34]]);
  face(ctx, '#f1d49b', [[29, -32], [31, -39], [33, -35], [31, -28]]);

  const lift = 11 + 3 * Math.sin(phase - 0.6) + 8 * reaction + 5 * tuck - 5 * squash;
  const lidLeft = [-36 + lift * 0.45, -53 - lift];
  const lidRight = [18 + lift * 0.45, -46 - lift];
  face(ctx, warmFold, [hingeLeft, hingeRight, [lidRight[0], lidRight[1] + 3], [lidLeft[0], lidLeft[1] + 3]]);
  face(ctx, gold, [hingeLeft, hingeRight, lidRight, lidLeft]);
  face(ctx, '#f1cb88', [lidLeft, lidRight, [lidRight[0] - 16, lidRight[1] + 3], hingeLeft]);
  crease(ctx, '#ffebbf', 1.25, [lidLeft, lidRight, hingeRight]);
  crease(ctx, '#9863438f', 1.2, [[lidLeft[0] + 10, lidLeft[1] + 2], [lidRight[0] - 10, lidRight[1] + 2]]);

  const glance = 1.3 - 3.5 * reaction;
  oval(ctx, ivory, -14, -35, 4.6, 6.3 + reaction);
  oval(ctx, ivory, -1, -33.5, 4.6, 6.3 + reaction);
  oval(ctx, ink, -14 + glance, -35.7, 1.9, 3);
  oval(ctx, ink, -1 + glance, -34.2, 1.9, 3);
  oval(ctx, '#ffffff', -14.4 + glance, -37, 0.7, 0.7);
  oval(ctx, '#ffffff', -1.4 + glance, -35.5, 0.7, 0.7);
  oval(ctx, '#c67a79', -18, -26.8, 2.7, 1.1);
  oval(ctx, '#c67a79', 3, -25.3, 2.7, 1.1);
  oval(ctx, ink, -7, -24, 3.5, 1.4 + 2.7 * reaction);
  crease(ctx, '#e9b98b', 1, [[-9, -24 - reaction], [-7.6, -25 - reaction], [-6, -24.9 - reaction]]);
  ctx.restore();
}

function runnerLeg(ctx, distance, groundOffset, bob, far) {
  const foot = paperFoot(distance, runnerStride, far ? 0.5 : 0, 18, runnerStance);
  const hip = [far ? -6 : 2, -43 - bob];
  const ankle = ankleAt(hip[0] + foot.x, foot.lift, groundOffset);
  const knee = bentKnee(hip, ankle, 27, 1);
  strip(ctx, hip, knee, 13, 10, far ? warmFold : cream, far ? '#8a644b' : navy);
  strip(ctx, knee, ankle, 10, 6, far ? berry : blueFold, far ? '#624656' : ink);
  drawShoe(ctx, ankle, foot.lift, groundOffset, 12, far);
}

function runnerArm(ctx, phase, reaction, far) {
  const swing = Math.cos(phase);
  const shoulder = [far ? 2 : 8, far ? -71 : -68];
  const elbow = [far ? -10 + swing * 13 : 17 + swing * 12 + 9 * reaction, -54 - 5 * reaction];
  const wrist = [
    elbow[0] + (far ? 10 : 15) + 6 * reaction,
    elbow[1] - (far ? 10 : 14) - 7 * reaction + 4 * Math.sin(phase),
  ];
  const light = far ? '#e1c39b' : ivory;
  const dark = far ? '#b78b65' : '#c5a578';
  strip(ctx, shoulder, elbow, 11, 8, light, dark);
  strip(ctx, elbow, wrist, 8, 5, light, dark);
  const [x, y] = wrist;
  face(ctx, light, [[x - 3, y + 3], [x - 4, y - 3], [x + 4, y - 5], [x + 9, y - 3], [x + 6, y + 2], [x + 1, y + 4]]);
  crease(ctx, dark, 0.8, [[x + 1, y + 1], [x + 6, y - 1]]);
}

export function drawPaperRunner(ctx, { distance, groundOffset, reaction }) {
  ctx.save();
  contactShadow(ctx, 39, groundOffset);
  const phase = distance / runnerStride * turn;
  const flightShift = (0.5 - runnerStance) * turn;
  const bob = 2 * (1 + Math.cos(2 * phase + flightShift));

  ctx.save();
  ctx.translate(0, -bob);
  runnerArm(ctx, phase, reaction * 0.55, true);
  ctx.restore();
  runnerLeg(ctx, distance, groundOffset, bob, true);
  runnerLeg(ctx, distance, groundOffset, bob, false);
  ctx.translate(0, -bob);

  // Paper jacket and a gold lapel over the folded shirt.
  face(ctx, '#8c6854', [[-10, -73], [6, -78], [22, -69], [8, -39], [-9, -42]]);
  face(ctx, cream, [[-10, -73], [7, -78], [20, -67], [6, -42], [-8, -44]]);
  face(ctx, ivory, [[-10, -73], [7, -78], [3, -66], [-8, -44]]);
  face(ctx, '#d1b383', [[3, -66], [20, -67], [6, -42], [-2, -43]]);
  face(ctx, navy, [[8, -75], [12, -73], [11, -66], [12, -56], [6, -52], [5, -57], [8, -67]]);
  face(ctx, gold, [[7, -78], [13, -77], [17, -71], [10, -66], [5, -70]]);
  crease(ctx, '#fffbec', 1.2, [[-10, -72], [-3, -67], [-6, -48]]);
  runnerArm(ctx, phase + Math.PI, reaction, false);

  // Folded portrait, with one visible eye and a pointed bridge to read in profile.
  face(ctx, cream, [[4, -94], [13, -105], [26, -102], [32, -93], [31, -87], [36, -84], [29, -82], [28, -76], [17, -73], [7, -80]]);
  face(ctx, ivory, [[13, -105], [26, -102], [32, -93], [31, -87], [24, -84], [17, -93]]);
  face(ctx, '#c7a278', [[7, -80], [17, -87], [24, -84], [29, -82], [28, -76], [17, -73]]);
  face(ctx, navy, [[3, -95], [12, -106], [26, -104], [30, -97], [18, -99], [15, -91], [6, -87]]);
  face(ctx, blueFold, [[4, -96], [13, -105], [24, -103], [17, -100], [9, -94]]);
  crease(ctx, '#a0785c', 0.95, [[17, -84], [23, -81], [18, -76]]);
  crease(ctx, ink, 1.2, [[23, -91], [27, -92], [29, -91]]);
  oval(ctx, ink, 27.5, -88, 1.45, 2);
  crease(ctx, '#784d47', 1, [[25, -79], [28, -79 - reaction]]);
  ctx.restore();
}

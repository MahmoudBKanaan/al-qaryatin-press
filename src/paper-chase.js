import { drawPaperBox, drawPaperRunner } from './paper-chase-art.js';

const autoplayDelay = 1250;
const turn = Math.PI * 2;
const pace = 275; // Drawing units per second, before the viewport scale.
const clearance = 82;
const cruisingGap = 158;
const hopDuration = 0.44;

function chaseStage(width, height) {
  const top = Math.min(80, height * 0.24);
  const stageHeight = height - top;
  const scale = Math.min(1.08, Math.max(0.56, width / 560), stageHeight / 370);
  const travel = width + (2 * clearance + cruisingGap) * scale;
  const duration = scale > 0 ? Math.max(3200, 1000 * travel / (pace * scale)) : 3200;
  return { top, stageHeight, scale, travel, duration };
}

export function paperChaseDuration(width, height) {
  return chaseStage(width, height).duration;
}

function pulse(position) {
  return position > 0 && position < 1 ? Math.sin(Math.PI * position) ** 2 : 0;
}

export function createPaperChaseRoute(random = Math.random) {
  return {
    direction: random() < 0.5 ? 1 : -1,
    entry: 0.55 + random() * 0.29,
    exit: 0.55 + random() * 0.29,
    bend: (random() - 0.5) * 0.10,
    reach: 0.40 + random() * 0.20,
  };
}

export function paperChaseFrame(route, width, height, progress) {
  const { top, stageHeight, scale, travel, duration } = chaseStage(width, height);
  const reaction = pulse((progress - route.reach) / 0.4 + 0.5);
  const gap = cruisingGap * scale - reaction * Math.min(52 * scale, travel * 0.08);
  const advance = progress + 0.022 * Math.sin(progress * turn);
  const lead = advance * travel - clearance * scale;
  const laneHeight = Math.min(stageHeight, width * 0.72);
  const timeSinceTakeoff = (progress - route.reach) * duration / 1000 + 0.08;
  const flight = timeSinceTakeoff / hopDuration;
  const hop = flight > 0 && flight < 1 ? 120 * flight * (1 - flight) : 0;
  const squash = 0.65 * pulse((timeSinceTakeoff + 0.14) / 0.14) +
    pulse((timeSinceTakeoff - hopDuration) / 0.18);

  function groundY(distance) {
    const across = Math.max(0, Math.min(1, distance / width));
    const blend = across * across * (3 - 2 * across);
    return top + stageHeight * 0.70 + laneHeight *
      (route.entry - 0.70 + (route.exit - route.entry) * blend + route.bend * pulse(across));
  }

  function position(distance) {
    const y = groundY(distance);
    return {
      x: route.direction === 1 ? distance : width - distance,
      y,
      distance: (distance + clearance * scale) / scale,
      groundOffset: localX => (groundY(distance + localX * scale) - y) / scale,
      reaction,
    };
  }

  return {
    box: { ...position(lead), hop, squash },
    runner: position(lead - gap),
    scale,
  };
}

export function mountPaperChase(root, { autoplay, onPlay }) {
  const canvas = root.querySelector('[data-paper-chase-canvas]');
  const toggle = root.querySelector('[data-paper-chase-toggle]');
  const context = canvas?.getContext('2d');
  if (!context || !toggle) return () => {};

  const document = root.ownerDocument;
  const window = document.defaultView;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controller = new AbortController();
  const { signal } = controller;
  const label = toggle.querySelector('[data-paper-chase-label]');
  const playIcon = toggle.querySelector('[data-paper-chase-play]');
  const stopIcon = toggle.querySelector('[data-paper-chase-stop]');
  let timer;
  let frame;
  let started;
  let route;
  let width;
  let height;
  let runDuration;

  function updateButton(playing) {
    label.textContent = playing ? toggle.dataset.stopLabel : toggle.dataset.playLabel;
    playIcon.hidden = playing;
    stopIcon.hidden = !playing;
  }

  function stop() {
    window.clearTimeout(timer);
    window.cancelAnimationFrame(frame);
    frame = undefined;
    canvas.hidden = true;
    canvas.width = 0;
    canvas.height = 0;
    updateButton(false);
  }

  function fit() {
    ({ width, height } = canvas.getBoundingClientRect());
    runDuration = paperChaseDuration(width, height);
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    if (width && height) context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  }

  function drawAt(painter, point, scale) {
    context.save();
    context.translate(point.x, point.y);
    context.scale(route.direction * scale, scale);
    painter(context, point);
    context.restore();
  }

  function draw(time) {
    started ??= time;
    const progress = (time - started) / runDuration;
    if (progress >= 1 || !width || !height) {
      stop();
      return;
    }
    const { box, runner, scale } = paperChaseFrame(route, width, height, progress);
    context.clearRect(0, 0, width, height);
    drawAt(drawPaperRunner, runner, scale);
    drawAt(drawPaperBox, box, scale);
    frame = window.requestAnimationFrame(draw);
  }

  function play() {
    window.clearTimeout(timer);
    if (document.hidden) return;
    route = createPaperChaseRoute();
    started = undefined;
    canvas.hidden = false;
    fit();
    updateButton(true);
    onPlay();
    frame = window.requestAnimationFrame(draw);
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (frame === undefined) play();
    else stop();
  }, { signal });
  window.addEventListener('resize', () => {
    if (frame === undefined) return;
    const now = window.performance.now();
    const progress = started === undefined ? 0 : (now - started) / runDuration;
    fit();
    if (started !== undefined) started = now - progress * runDuration;
  }, { signal });
  window.addEventListener('pagehide', stop, { signal });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }, { signal });
  motion.addEventListener('change', () => { if (motion.matches) stop(); }, { signal });

  if (autoplay && !motion.matches && !document.hidden) timer = window.setTimeout(play, autoplayDelay);

  return () => {
    controller.abort();
    stop();
  };
}

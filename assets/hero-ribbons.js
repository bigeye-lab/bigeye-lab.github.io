'use strict';

function mountHeroRibbons(hero, paused) {
  const canvas = hero.querySelector('.hero-ribbons');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const listeners = new AbortController();
  const options = {signal: listeners.signal, passive: true};
  const phases = Array.from({length: 10}, () => Math.random() * 2 * Math.PI);
  const rates = [.13, -.16, .17, .11, -.19, .15, -.12, .10, .14, -.095];
  let image, unit, wind, fade, columns, rows, pointer;
  let fadeChanging = false;
  let frame = 0, lastTime = 0, clock = 0, wakeTime = 0, visible = false;

  function smooth(t) {
    t = Math.min(1, Math.max(0, t));
    return t * t * (3 - 2 * t);
  }
  function softFold(distance, halfWidth) {
    const offset = distance / halfWidth;
    return Math.exp(-Math.LN2 * offset * offset);
  }

  // Moving the pointer deposits momentum along its path in a low-resolution airflow field.
  // The displacement eases in, then dissipates even when the pointer stays over the hero.
  function trackPointer(event, impartWind = true) {
    if (!image || !visible || !motion.matches || event.pointerType === 'touch') return;
    const box = hero.getBoundingClientRect();
    const point = {
      clientX: event.clientX, clientY: event.clientY,
      x: (event.clientX - box.left) / box.width * image.width,
      y: (event.clientY - box.top) / box.height * image.height
    };
    const start = pointer;
    pointer = point;
    if (start && start.x === point.x && start.y === point.y) return;
    fadeChanging = true;
    requestDraw();
    if (!start || !impartWind) return;
    const dx = point.x - start.x, dy = point.y - start.y;
    const length2 = dx * dx + dy * dy;
    const radius = unit * .34;
    const gain = Math.min(1, unit * .19 / Math.sqrt(length2)) * 2.8 / unit;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const x = image.width * col / (columns - 1) - start.x;
        const y = image.height * row / (rows - 1) - start.y;
        const along = Math.max(0, Math.min(1, (x * dx + y * dy) / length2));
        const crossX = x - along * dx, crossY = y - along * dy;
        const weight = smooth(1 - (crossX * crossX + crossY * crossY) / (radius * radius));
        const i = (row * columns + col) * 4;
        wind[i + 2] = Math.max(-.9, Math.min(.9, wind[i + 2] + dx * gain * weight));
        wind[i + 3] = Math.max(-.9, Math.min(.9, wind[i + 3] + dy * gain * weight));
      }
    }
    wakeTime = 4;
  }
  function releasePointer() {
    if (!pointer) return;
    pointer = null;
    fadeChanging = true;
    requestDraw();
  }
  function followScroll() {
    if (!pointer) return;
    if (hero.contains(document.elementFromPoint(pointer.clientX, pointer.clientY))) {
      trackPointer(pointer, false);
    } else {
      releasePointer();
    }
  }
  function advanceWind(dt) {
    const friction = Math.exp(-3.4 * dt), relax = Math.exp(-1.55 * dt);
    for (let i = 0; i < wind.length; i += 4) {
      wind[i + 2] *= friction;
      wind[i + 3] *= friction;
      wind[i] = (wind[i] + wind[i + 2] * dt) * relax;
      wind[i + 1] = (wind[i + 1] + wind[i + 3] * dt) * relax;
    }
    wakeTime = Math.max(0, wakeTime - dt);
    if (!wakeTime) wind.fill(0);
  }

  // Only the ribbon's opacity changes. Each patch fades back into the moving field
  // at its own pace after the pointer leaves it.
  function advanceFade(dt) {
    const fadeOut = 1 - Math.exp(-2.8 * dt), recover = 1 - Math.exp(-1.9 * dt);
    const radiusX = .26 * unit, radiusY = .22 * unit;
    fadeChanging = false;
    for (let row = 0; row < rows; row++) {
      const dy = pointer ? (row * image.height / (rows - 1) - pointer.y) / radiusY : 0;
      for (let col = 0; col < columns; col++) {
        const i = row * columns + col;
        const dx = pointer ? (col * image.width / (columns - 1) - pointer.x) / radiusX : 0;
        const target = pointer ? .94 * smooth(1 - dx * dx - dy * dy) : 0;
        const delta = target - fade[i];
        if (Math.abs(delta) < .002) {
          fade[i] = target;
        } else {
          fade[i] += delta * (delta > 0 ? fadeOut : recover);
          fadeChanging = true;
        }
      }
    }
  }

  // Evaluate continuous colour densities across the viewport. Folds form, open up and
  // dissolve as the field evolves, including outside the visible area.
  function paint() {
    const {width, height, data} = image;
    const p = phases.map((seed, i) => seed + clock * rates[i]);
    const scale = 1.94 / unit;
    const hasFade = pointer !== null || fadeChanging;
    let i = 0;
    for (let row = 0; row < height; row++) {
      const y0 = (row + .5 - height / 2) * scale;
      const gy = row / height * (rows - 1), iy = Math.floor(gy);
      const fy = smooth(gy - iy);
      for (let col = 0; col < width; col++) {
        let x = (col + .5 - width / 2) * scale, y = y0;
        let opacity = 1;
        if (wakeTime || hasFade) {
          const gx = col / width * (columns - 1), ix = Math.floor(gx);
          const fx = smooth(gx - ix);
          const cell = iy * columns + ix, below = cell + columns;
          const wa = (1 - fx) * (1 - fy), wb = fx * (1 - fy);
          const wc = (1 - fx) * fy, wd = fx * fy;
          if (wakeTime) {
            const a = cell * 4, b = below * 4;
            x -= wind[a] * wa + wind[a + 4] * wb + wind[b] * wc + wind[b + 4] * wd;
            y -= wind[a + 1] * wa + wind[a + 5] * wb + wind[b + 1] * wc + wind[b + 5] * wd;
          }
          if (hasFade) opacity -= fade[cell] * wa + fade[cell + 1] * wb + fade[below] * wc + fade[below + 1] * wd;
        }
        const u = x + .53 * Math.sin(1.23 * y + p[0]) + .24 * Math.sin(x - 1.5 * y + p[1]);
        const v = y + .54 * Math.sin(1.36 * x + p[2]) + .31 * Math.sin(1.49 * y + .72 * x + p[3]);
        const fold = .82 * Math.sin(1.54 * u + 1.46 * v + p[4])
          + .62 * Math.sin(1.22 * u - 1.73 * v + p[5]) + .19 * Math.sin(2.37 * v + p[1]);
        const eddy = .78 * Math.sin(.95 * u + 2.02 * v + p[6]) - .59 * Math.sin(1.81 * u - .78 * v + p[7]);
        const opening = .54 * Math.sin(1.1 * u - .82 * v + p[8]) + .46 * Math.sin(1.45 * v + p[9]);
        const veil = smooth(.62 + .88 * opening);
        const lilac = .55 * veil * softFold(fold + .15, .63);
        const blue = .42 * smooth(.66 - .82 * opening) * softFold(eddy - .12, .69);
        const pearl = .35 * veil * softFold(fold - .35, .52);
        const density = lilac + blue + pearl;
        data[i++] = (143 * lilac + 125 * blue + 252 * pearl) / density;
        data[i++] = (115 * lilac + 159 * blue + 246 * pearl) / density;
        data[i++] = (171 * lilac + 181 * blue + 254 * pearl) / density;
        data[i++] = 255 * .62 * density * opacity;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  function requestDraw() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(time) {
    frame = 0;
    if (!visible || document.hidden || !image) return;
    const elapsed = lastTime ? time - lastTime : 40;
    if (elapsed < 38) { requestDraw(); return; }
    lastTime = time;
    const dt = Math.min(elapsed, 90) / 1000;
    if (motion.matches && !paused) clock += dt;
    if (wakeTime) advanceWind(dt);
    if (fadeChanging) advanceFade(dt);
    paint();
    if (motion.matches && (!paused || wakeTime || fadeChanging)) requestDraw();
  }

  function resetInteraction() {
    pointer = null;
    fadeChanging = false;
    fade?.fill(0);
    wakeTime = lastTime = 0;
    wind?.fill(0);
  }
  const resize = new ResizeObserver(([entry]) => {
    const {width, height} = entry.contentRect;
    if (!width || !height) return;
    // The folds have soft gradients. A small backing canvas keeps the animation light.
    const scale = Math.min(.34, 192 / width, 136 / height);
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    image = ctx.createImageData(canvas.width, canvas.height);
    unit = Math.max(Math.min(image.width, image.height), .43 * Math.max(image.width, image.height));
    columns = Math.max(3, Math.ceil(16 * image.width / unit) + 1);
    rows = Math.max(3, Math.ceil(16 * image.height / unit) + 1);
    wind = new Float32Array(columns * rows * 4);
    fade = new Float32Array(columns * rows);
    resetInteraction();
    requestDraw();
  });
  resize.observe(hero);
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) resetInteraction();
    requestDraw();
  });
  viewport.observe(hero);
  hero.addEventListener('pointerenter', trackPointer, options);
  hero.addEventListener('pointermove', trackPointer, options);
  hero.addEventListener('pointerleave', releasePointer, options);
  hero.addEventListener('pointercancel', releasePointer, options);
  window.addEventListener('scroll', followScroll, options);
  window.addEventListener('blur', releasePointer, options);
  motion.addEventListener('change', () => { resetInteraction(); requestDraw(); }, options);
  document.addEventListener('visibilitychange', () => { resetInteraction(); requestDraw(); }, options);
  return {
    setPaused(value) { paused = value; requestDraw(); },
    dispose() {
      listeners.abort();
      resize.disconnect();
      viewport.disconnect();
      cancelAnimationFrame(frame);
    }
  };
}

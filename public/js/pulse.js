// The page's one idea, moving: the heartbeat line from the logo, with Jazpy sitting on it.
//  1. Wall: the pointer turns navy pixels back into the colours of real Arspulse posts.
//  2. Pulse lines: the heartbeat follows the pointer; the line sags under Jazpy and springs when he leaves.
//  3. Jazpy: hops off the first line, follows the scroll, and lands on the last line.
// Nothing here is needed to read or use the page. With reduced motion the lines are drawn once, still.
{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(document.documentElement);
  const WHITE = css.getPropertyValue('--white').trim();
  const YELLOW = css.getPropertyValue('--yellow').trim();
  const CELL = 4; // one art pixel
  const BASE = 120; // resting height of a line inside its 200px strip
  const SAG = 36;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;

  const hero = document.querySelector('[data-hero]');
  const jazpy = document.querySelector('[data-jazpy]');
  const bubble = document.querySelector('.bubble');
  const pointer = { x: -1, y: -1, on: false };

  /* ---------- 2. pulse lines ---------- */
  // One heartbeat, x from -1 to 1, height as a share of its size (up is negative), as in the logo.
  const BEAT = [[-1, 0], [-0.62, 0], [-0.46, -0.16], [-0.3, 0], [-0.17, 0.24], [0, -1], [0.17, 0.5], [0.31, 0], [0.47, -0.2], [0.64, 0], [1, 0]];
  const beat = (u) => {
    if (u <= -1 || u >= 1) return 0;
    const i = BEAT.findIndex((p) => p[0] > u);
    const [a, b] = [BEAT[i - 1], BEAT[i]];
    return mix(a[1], b[1], (u - a[0]) / (b[0] - a[0]));
  };

  class Line {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.weight = 0; // how much of Jazpy the line carries, 0 to 1
      this.sag = 0;
      this.speed = 0;
      this.beatX = null;
      this.size = 34;
      this.resize();
    }
    resize() {
      this.w = this.canvas.clientWidth;
      this.canvas.width = Math.ceil(this.w / CELL);
      this.canvas.height = 200 / CELL;
      this.seat = this.w * 0.74;
      if (this.canvas.dataset.pulse === 'land') this.seat = this.w - Math.max(90, (this.w - 1440) / 2 + 130);
      this.home = this.w * 0.2;
      this.beatX ??= still ? this.home : -80;
      this.dirty = true;
    }
    y(x) {
      const rope = this.sag * (1 - Math.abs(x - this.seat) / (x < this.seat ? this.seat : this.w - this.seat));
      return BASE + rope + beat((x - this.beatX) / 84) * this.size;
    }
    step(dt) {
      const top = this.canvas.getBoundingClientRect().top;
      if (top > innerHeight || top < -200) return false;
      // the heartbeat runs to the pointer, stronger the closer it is, and never through Jazpy
      let to = pointer.on ? pointer.x : this.home;
      if (this.weight > 0.3 && Math.abs(to - this.seat) < 170) to = this.seat + (to < this.seat ? -170 : 170);
      to = clamp(to, 60, this.w - 60);
      const near = pointer.on ? clamp(1 - Math.abs(pointer.y - top - BASE) / 320) : 0;
      const size = mix(34, 78, near);
      const k = 1 - Math.exp(-dt / 0.16);
      const moved = Math.abs(to - this.beatX) + Math.abs(size - this.size);
      this.beatX += (to - this.beatX) * k;
      this.size += (size - this.size) * k;
      // the rope: a spring that overshoots a little when he lands or leaves
      this.speed += ((SAG * this.weight - this.sag) * 260 - this.speed * 13) * dt;
      this.sag += this.speed * dt;
      const busy = moved > 0.5 || Math.abs(this.speed) > 1;
      if (busy || this.dirty) this.draw();
      return busy;
    }
    draw() {
      const { ctx, canvas } = this;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let last = Math.round(this.y(0) / CELL);
      for (let i = 0; i < canvas.width; i++) {
        const x = i * CELL;
        const row = Math.round(this.y(x) / CELL);
        ctx.fillStyle = Math.abs(x - this.beatX) < 60 ? YELLOW : WHITE;
        ctx.fillRect(i, Math.min(row, last), 1, Math.abs(row - last) || 1);
        last = row;
      }
      this.dirty = false;
    }
  }
  const lines = [...document.querySelectorAll('[data-pulse]')].map((c) => new Line(c));
  const line = (name) => lines.find((l) => l.canvas.dataset.pulse === name);
  const start = line('hero');
  const end = line('land');

  if (still) {
    start.sag = SAG;
    const redraw = () => lines.forEach((l) => { l.resize(); if (l === start) l.sag = SAG; l.draw(); });
    redraw();
    addEventListener('resize', redraw);
  } else {
    /* ---------- 1. the wall ---------- */
    const wall = document.querySelector('[data-wall]');
    const wctx = wall.getContext('2d');
    const W = wall.width;
    const H = wall.height;
    const U = W / 96; // the trail is measured in ninety-sixths of the wall
    const heat = new Float32Array(W * H);
    let colours = null;
    let hot = false;
    let sweep = null; // column of the heartbeat crossing the wall
    const img = new Image();
    img.onload = () => { wctx.drawImage(img, 0, 0); colours = wctx.getImageData(0, 0, W, H); wctx.clearRect(0, 0, W, H); wake(); };
    img.src = wall.dataset.wall;

    const warm = (cx, cy, r, amount = 1) => {
      for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(H - 1, cy + r); y++) {
        for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(W - 1, cx + r); x++) {
          const d = Math.hypot(x - cx, y - cy) / r;
          // cells near the rim catch only sometimes, so the trail has a broken pixel edge
          if (d < 1 && Math.random() > d * 0.8) heat[y * W + x] = Math.max(heat[y * W + x], amount);
        }
      }
      hot = true;
    };
    // screen point to wall cell, matching object-fit: cover; object-position: 50% 0
    const cell = (x, y) => {
      const r = wall.getBoundingClientRect();
      const s = Math.max(r.width / W, r.height / H);
      return [(x - r.left - (r.width - W * s) / 2) / s, (y - r.top) / s];
    };
    let prev = null;
    const trail = (x, y) => {
      const to = cell(x, y);
      const from = prev ?? to;
      const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / U) || 1;
      for (let i = 1; i <= n; i++) warm(mix(from[0], to[0], i / n), mix(from[1], to[1], i / n), 5.5 * U);
      prev = to;
    };
    const paint = (dt) => {
      if (!colours) return false;
      if (sweep !== null) {
        const to = sweep + dt * 80 * U;
        const rowMid = cell(0, start.canvas.getBoundingClientRect().top + BASE)[1];
        for (let x = sweep; x < to; x += U) {
          const y = rowMid + beat((((x / U) % 48) - 24) / 14) * 15 * U;
          warm(x, y, 4 * U);
        }
        sweep = to > W + 4 * U ? null : to;
      }
      if (!hot) return false;
      hot = false;
      const out = wctx.createImageData(W, H);
      const fade = dt / 1.1;
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] <= 0) continue;
        heat[i] -= fade;
        if (heat[i] <= 0) continue;
        hot = true;
        const p = i * 4;
        if (!colours.data[p + 3]) continue;
        out.data[p] = colours.data[p];
        out.data[p + 1] = colours.data[p + 1];
        out.data[p + 2] = colours.data[p + 2];
        out.data[p + 3] = Math.ceil(Math.min(1, heat[i] * 1.6) * 4) * 63; // fades in four hard steps
      }
      wctx.putImageData(out, 0, 0);
      return hot || sweep !== null;
    };

    /* ---------- 3. Jazpy ---------- */
    const at = { x: 0, y: 0, s: 1, r: 0 };
    let drop = scrollY < 40 ? 1 : 0; // 1 = above the screen, falling onto the line at first load
    let full = 174;
    let placed = false;
    let lastScroll = scrollY;
    let hop = 0;
    jazpy.style.position = 'fixed';
    jazpy.style.left = jazpy.style.top = '0';
    jazpy.style.translate = 'none';

    const walk = (dt) => {
      const vh = innerHeight;
      const vw = document.documentElement.clientWidth;
      const wide = vw >= 1000;
      const top = scrollY;
      const max = document.documentElement.scrollHeight - vh;
      const leave = smooth(clamp(top / (vh * 0.5)));
      const landTop = end.canvas.getBoundingClientRect().top;
      const land = smooth(clamp((vh - landTop - BASE + 60) / 200));

      if (drop > 0) {
        drop = Math.max(0, drop - dt / 0.55);
        if (drop === 0) start.speed += 420; // he lands with a thump
      }
      start.weight = drop === 0 ? 1 - smooth(clamp(leave * 2.5)) : 0;
      end.weight = land;

      const small = (wide ? 87 : 58) / full;
      const sit = { x: start.seat, y: start.canvas.getBoundingClientRect().top + BASE + start.sag - vh * 0.7 * (1 - (1 - drop) ** 2) };
      const lane = { x: wide ? vw - Math.max(76, (vw - 1440) / 2) : vw - 40, y: wide ? mix(vh * 0.5, vh * 0.86, clamp(top / max)) : vh - 8 };
      const seat = { x: end.seat, y: landTop + BASE + end.sag };
      const goal = {
        x: mix(mix(sit.x, lane.x, leave), seat.x, land),
        y: mix(mix(sit.y, lane.y, leave), seat.y, land) - Math.sin(leave * Math.PI) * 70 * (1 - land),
        s: mix(mix(1, small, leave), 1, land),
        r: pointer.on && leave < 0.1 ? clamp((pointer.x - sit.x) / vw, -1, 1) * 9 : 0,
      };
      // small hops while the page moves, like a walk cycle
      const pace = clamp(Math.abs(top - lastScroll) / (dt * 900));
      lastScroll = top;
      hop = mix(hop, pace * leave * (1 - land), 1 - Math.exp(-dt / 0.08));
      goal.y -= Math.abs(Math.sin(top / 46)) * 14 * hop;

      const k = placed && leave > 0 ? 1 - Math.exp(-dt / 0.07) : 1;
      const kr = 1 - Math.exp(-dt / 0.12);
      const moved = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) + Math.abs(goal.r - at.r);
      at.x = mix(at.x, goal.x, k);
      at.y = mix(at.y, goal.y, k);
      at.s = mix(at.s, goal.s, k);
      at.r = mix(at.r, goal.r, kr);
      placed = true;
      jazpy.style.transform = `translate(${(at.x - full / 2).toFixed(1)}px, ${(at.y - full).toFixed(1)}px) rotate(${at.r.toFixed(2)}deg) scale(${at.s.toFixed(3)})`;
      bubble.classList.toggle('is-off', leave > 0.02 || drop > 0);
      return moved > 0.3 || drop > 0 || hop > 0.02;
    };

    // his pose follows the section in the middle of the screen
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const p of jazpy.children) p.classList.toggle('is-on', p.dataset.for === e.target.dataset.pose);
      }
    }, { rootMargin: '-50% 0px -50% 0px' });
    document.querySelectorAll('[data-pose]').forEach((s) => watch.observe(s));

    /* ---------- one loop, asleep when nothing moves ---------- */
    let frame = 0;
    let then = 0;
    const tick = (now) => {
      const dt = Math.min(0.034, (now - then) / 1000 || 0.016);
      then = now;
      // every part must run each frame, so no short-circuit here
      const busy = [walk(dt), ...lines.map((l) => l.step(dt)), paint(dt)].some(Boolean);
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    function wake() {
      if (frame) return;
      then = performance.now();
      frame = requestAnimationFrame(tick);
    }

    const measure = () => { full = jazpy.offsetHeight; lines.forEach((l) => l.resize()); wake(); };
    addEventListener('resize', measure);
    addEventListener('scroll', wake, { passive: true });
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      Object.assign(pointer, { x: e.clientX, y: e.clientY, on: true });
      wake();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { pointer.on = false; prev = null; wake(); });
    hero.addEventListener('pointermove', (e) => { trail(e.clientX, e.clientY); wake(); }, { passive: true });
    hero.addEventListener('pointerleave', () => { prev = null; });
    // a tap or click sends one heartbeat across the wall, so phones can play too
    hero.addEventListener('click', () => { sweep ??= 0; wake(); });
    if (drop) sweep = 0;
    measure();
  }
}

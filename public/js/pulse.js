// The page's one idea, moving: the heartbeat line from the logo, with Jazpy sitting on it.
//  1. Wall: the pointer turns navy pixels back into the colours of real Arspulse posts.
//  2. Pulse lines: the heartbeat follows the pointer; the line sags under Jazpy and springs when he leaves.
//  3. Jazpy: hops off the first line, follows the scroll, and lands on the last line.
//  4. Headings: scrolling runs a heartbeat through the letters; near the pointer they lift.
//  5. Fields: behind each section, the pointer leaves blue pixels and Jazpy drops yellow crumbs.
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
    let drive = 0; // how fast the page is moving, 0 to 1, eased
    let leap = 0; // extra height of a jump, in px
    let leapSpeed = 0;
    let running = false; // between the two lines, on his own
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
      const speed = (top - lastScroll) / dt;
      const pace = clamp(Math.abs(speed) / 900);
      lastScroll = top;
      drive = mix(drive, clamp(Math.abs(speed) / 500), 1 - Math.exp(-dt / 0.14));
      running = leave > 0.6 && land < 0.4;
      hop = mix(hop, pace * leave * (1 - land), 1 - Math.exp(-dt / 0.08));
      goal.y -= Math.abs(Math.sin(top / 46)) * 14 * hop;
      if (running) goal.r = clamp(speed / 1600, -1, 1) * 10; // leans into the run
      if (leap > 0 || leapSpeed > 0) {
        leapSpeed -= 2600 * dt;
        leap = Math.max(0, leap + leapSpeed * dt);
        if (leap === 0) leapSpeed = 0;
      }

      const k = placed && leave > 0 ? 1 - Math.exp(-dt / 0.07) : 1;
      const kr = 1 - Math.exp(-dt / 0.12);
      const moved = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) + Math.abs(goal.r - at.r);
      at.x = mix(at.x, goal.x, k);
      at.y = mix(at.y, goal.y, k);
      at.s = mix(at.s, goal.s, k);
      at.r = mix(at.r, goal.r, kr);
      placed = true;
      jazpy.style.transform = `translate(${(at.x - full / 2).toFixed(1)}px, ${(at.y - full - leap).toFixed(1)}px) rotate(${at.r.toFixed(2)}deg) scale(${at.s.toFixed(3)})`;
      bubble.classList.toggle('is-off', leave > 0.02 || drop > 0);
      return moved > 0.3 || drop > 0 || hop > 0.02 || drive > 0.02 || leap > 0;
    };

    // his pose follows the section in the middle of the screen
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const p of jazpy.children) p.classList.toggle('is-on', p.dataset.for === e.target.dataset.pose);
      }
    }, { rootMargin: '-50% 0px -50% 0px' });
    document.querySelectorAll('[data-pose]').forEach((s) => watch.observe(s));

    /* ---------- 4. headings ---------- */
    class Heading {
      constructor(el) {
        this.el = el;
        const inner = document.createElement('span');
        const label = document.createElement('span');
        inner.append(...el.childNodes);
        label.className = 'visually-hidden';
        label.textContent = [...inner.childNodes].map((n) => (n.nodeName === 'BR' ? ' ' : n.textContent)).join('');
        inner.ariaHidden = 'true'; // screen readers get the whole sentence, not single letters
        const texts = [];
        for (const w = document.createTreeWalker(inner, NodeFilter.SHOW_TEXT); w.nextNode();) texts.push(w.currentNode);
        this.letters = [];
        for (const t of texts) {
          t.replaceWith(...t.data.split(/(\s+)/).filter(Boolean).map((part) => {
            if (!part.trim()) return part;
            const word = document.createElement('span');
            word.className = 'word';
            for (const ch of part) {
              const s = document.createElement('span');
              s.textContent = ch;
              word.append(s);
              this.letters.push({ s, v: 0, row: 0, hot: false });
            }
            return word;
          }));
        }
        el.replaceChildren(label, inner);
        this.resize();
      }
      resize() {
        const o = this.el.getBoundingClientRect();
        for (const l of this.letters) {
          const r = l.s.getBoundingClientRect();
          l.x = r.left - o.left + r.width / 2;
          l.y = r.top - o.top + r.height / 2 + l.row * CELL;
        }
      }
      step(dt) {
        const r = this.el.getBoundingClientRect();
        if (r.top > innerHeight || r.bottom < 0) return false;
        const n = this.letters.length;
        // the beat's place in the word follows the scroll, so scrolling back runs it backwards
        const at = mix(-4, n + 3, clamp((innerHeight * 0.95 - r.top) / (innerHeight * 0.6)));
        const k = 1 - Math.exp(-dt / 0.05);
        let busy = false;
        this.letters.forEach((l, i) => {
          const u = (i - at) / 3.4;
          const near = pointer.on ? clamp(1 - Math.hypot(pointer.x - r.left - l.x, pointer.y - r.top - l.y) / 170) : 0;
          const goal = -beat(u) * 24 * drive + smooth(near) * 20;
          l.v += (goal - l.v) * k;
          if (Math.abs(goal - l.v) > 0.3) busy = true;
          const row = Math.round(l.v / CELL); // whole art pixels only
          if (row !== l.row) { l.row = row; l.s.style.transform = row ? `translateY(${-row * CELL}px)` : ''; }
          const hot = row > 2;
          if (hot !== l.hot) l.s.classList.toggle('is-hot', (l.hot = hot));
        });
        return busy;
      }
    }

    /* ---------- 5. fields ---------- */
    const BIG = 8; // one field cell: two art pixels
    class Field {
      constructor(section) {
        this.section = section;
        this.canvas = document.createElement('canvas');
        this.canvas.className = 'field';
        this.canvas.ariaHidden = 'true';
        this.ctx = this.canvas.getContext('2d');
        // [red, green, blue, strongest alpha] for the pointer and for Jazpy
        this.inks = section.matches('.section--light') ? [[11, 64, 156, 50], [253, 190, 52, 230]] : [[66, 124, 232, 96], [253, 190, 52, 200]];
        section.prepend(this.canvas);
        this.resize();
      }
      resize() {
        const w = Math.floor(this.section.clientWidth / BIG);
        const h = Math.floor(this.section.clientHeight / BIG);
        if (w === this.w && h === this.h) return;
        Object.assign(this, { w, h, heat: new Float32Array(w * h), ink: new Uint8Array(w * h), last: [], hot: false });
        Object.assign(this.canvas, { width: w, height: h });
        Object.assign(this.canvas.style, { width: `${w * BIG}px`, height: `${h * BIG}px` });
      }
      light(x, y, ink) {
        if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
        this.heat[y * this.w + x] = 1;
        this.ink[y * this.w + x] = ink;
        this.hot = true;
      }
      warm(cx, cy, r, ink) {
        for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(this.h - 1, cy + r); y++) {
          for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(this.w - 1, cx + r); x++) {
            const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / r;
            if (d < 1 && Math.random() > 0.3 + d * 0.65) this.light(x, y, ink);
          }
        }
      }
      // carry a trail on from where this ink was last, in section pixels: `drop` marks one spot of it
      trail(x, y, ink, gap, drop) {
        const to = [x / BIG, y / BIG];
        const from = this.last[ink] ?? to;
        this.last[ink] = to;
        const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
        if (far > 120) return;
        // short moves add up until they are one gap long
        if (far < gap) { this.last[ink] = from; return; }
        for (let i = 1, n = Math.floor(far / gap); i <= n; i++) drop(mix(from[0], to[0], i / n), mix(from[1], to[1], i / n));
      }
      step(dt) {
        const b = this.section.getBoundingClientRect();
        const has = (y) => y > b.top && y < b.bottom;
        if (pointer.on && has(pointer.y)) this.trail(pointer.x - b.left, pointer.y - b.top, 0, 2, (x, y) => this.warm(x, y, 5, 0)); else this.last[0] = null;
        const feet = at.y - 30;
        if (running && has(feet)) this.trail(at.x - b.left, feet - b.top, 1, 3.5, (x, y) => this.light(Math.floor(x + (Math.random() - 0.5) * 6), Math.floor(y), 1)); else this.last[1] = null;
        if (!this.hot) return false;
        this.hot = false;
        const out = this.ctx.createImageData(this.w, this.h);
        for (let i = 0; i < this.heat.length; i++) {
          if (this.heat[i] <= 0) continue;
          this.heat[i] -= dt / 0.9;
          this.hot = true; // one more frame after the last cell goes, to wipe it
          if (this.heat[i] <= 0) continue;
          const [r, g, bl, a] = this.inks[this.ink[i]];
          out.data.set([r, g, bl, (Math.ceil(this.heat[i] * 4) / 4) * a], i * 4);
        }
        this.ctx.putImageData(out, 0, 0);
        return this.hot;
      }
    }
    const fields = [...document.querySelectorAll('.section')].map((s) => new Field(s));
    const headings = [...document.querySelectorAll('.section .hook')].map((h) => new Heading(h));
    const fit = new ResizeObserver(() => { fields.forEach((f) => f.resize()); headings.forEach((h) => h.resize()); });
    fields.forEach((f) => fit.observe(f.section));
    document.fonts.ready.then(() => headings.forEach((h) => h.resize()));

    /* ---------- one loop, asleep when nothing moves ---------- */
    let frame = 0;
    let then = 0;
    const tick = (now) => {
      const dt = Math.min(0.034, (now - then) / 1000 || 0.016);
      then = now;
      // every part must run each frame, so no short-circuit here
      const busy = [walk(dt), ...[...lines, ...headings, ...fields].map((l) => l.step(dt)), paint(dt)].some(Boolean);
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
    // a tap or click further down leaves a burst of pixels, and Jazpy jumps when a format is picked
    addEventListener('pointerdown', (e) => {
      const f = fields.find((x) => x.section.contains(e.target));
      if (!f) return;
      const b = f.section.getBoundingClientRect();
      f.warm((e.clientX - b.left) / BIG, (e.clientY - b.top) / BIG, 10, 0);
      wake();
    }, { passive: true });
    document.addEventListener('change', () => { leapSpeed = 640; wake(); });
    if (drop) sweep = 0;
    measure();
  }
}

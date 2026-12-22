// The page's one idea, moving: the heartbeat line from the logo, with Jazpy sitting on it.
//  1. Pulse lines: the heartbeat follows the pointer; the line sags under Jazpy and springs when he leaves.
//     The same beat runs along the border wherever the ground changes colour, driven by the scroll.
//  2. Jazpy: hops off the first line, follows the scroll, and lands on the last line.
//  3. Headings: scrolling runs a heartbeat through the letters; near the pointer they lift.
//  4. Trails: behind the sections the pointer draws a heartbeat, and Jazpy leaves paw prints.
// Nothing here is needed to read or use the page. With reduced motion the lines are drawn once, still.
{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const BASE = 120; // resting height of a line inside its 200px strip
  const SAG = 36;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;
  // sharp on dense screens without paying for 3x canvases
  const sizeTo = (canvas, w, h) => {
    const d = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    canvas.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
  };

  const jazpy = document.querySelector('[data-jazpy]');
  const bubble = document.querySelector('.bubble');
  const pointer = { x: -1, y: -1, on: false };

  /* ---------- 1. pulse lines ---------- */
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
      sizeTo(this.canvas, this.w, 200);
      const css = getComputedStyle(this.canvas);
      this.ink = css.color;
      this.hot = css.getPropertyValue('--beat');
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
      const { ctx, w } = this;
      ctx.clearRect(0, 0, w, 200);
      ctx.lineJoin = ctx.lineCap = 'round';
      const stroke = (xs, colour, width) => {
        ctx.beginPath();
        xs.forEach((x) => ctx.lineTo(x, this.y(x)));
        ctx.strokeStyle = colour;
        ctx.lineWidth = width;
        ctx.stroke();
      };
      const peaks = BEAT.map((p) => this.beatX + p[0] * 84);
      stroke([0, ...peaks, this.seat, w].filter((x) => x >= 0 && x <= w).sort((a, b) => a - b), this.ink, 2);
      stroke(peaks.slice(1, -1), this.hot, 5);
      this.dirty = false;
    }
  }

  // The border between two grounds: the lower one's colour, its top edge carrying one heartbeat.
  class Edge {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.resize();
    }
    resize() {
      this.w = this.canvas.clientWidth;
      this.h = this.canvas.clientHeight;
      sizeTo(this.canvas, this.w, this.h);
      this.ctx.fillStyle = getComputedStyle(this.canvas).color;
      this.at = null;
    }
    step() {
      const top = this.canvas.getBoundingClientRect().top;
      if (top > innerHeight || top < -this.h) return false;
      // it crosses the screen from left to right as the border scrolls up
      const at = mix(-0.05, 1.05, clamp(1 - top / innerHeight)) * this.w;
      if (at !== this.at) { this.at = at; this.draw(); }
      return false;
    }
    draw() {
      const { ctx, w, h } = this;
      const base = h * 0.78;
      const reach = h * 1.1;
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.moveTo(0, base);
      for (const [u, v] of BEAT) ctx.lineTo(this.at + u * reach, base + v * h * (v < 0 ? 0.68 : 0.36));
      ctx.lineTo(w, base);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();
    }
  }
  const edges = [...document.querySelectorAll('[data-edge]')].map((c) => new Edge(c));
  const lines = [...document.querySelectorAll('[data-pulse]')].map((c) => new Line(c));
  const line = (name) => lines.find((l) => l.canvas.dataset.pulse === name);
  const start = line('hero');
  const end = line('land');

  if (still) {
    start.sag = SAG;
    const redraw = () => {
      lines.forEach((l) => { l.resize(); if (l === start) l.sag = SAG; l.draw(); });
      edges.forEach((e) => { e.resize(); e.at = e.w * 0.3; e.draw(); });
    };
    redraw();
    addEventListener('resize', redraw);
  } else {
    /* ---------- 2. Jazpy ---------- */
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
      const vw = root.clientWidth;
      const wide = vw >= 1000;
      const top = scrollY;
      const max = root.scrollHeight - vh;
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

    /* ---------- 3. headings ---------- */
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
              this.letters.push({ s, v: 0, set: 0, hot: false });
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
          l.y = r.top - o.top + r.height / 2 + l.set;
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
          const set = Math.abs(l.v) < 0.3 ? 0 : l.v;
          if (Math.abs(set - l.set) > 0.05) { l.set = set; l.s.style.transform = set ? `translateY(${(-set).toFixed(1)}px)` : ''; }
          const hot = l.v > 10;
          if (hot !== l.hot) l.s.classList.toggle('is-hot', (l.hot = hot));
        });
        return busy;
      }
    }

    /* ---------- 4. trails ---------- */
    // One canvas between the grounds and the content. Everything in it is kept in page coordinates.
    const trails = {
      canvas: document.createElement('canvas'),
      line: [], // the pointer's heartbeat: { x, y, life, cut }
      paws: [],
      rings: [],
      lead: null, // follows the pointer a little late, which rounds its path
      run: 0, // px drawn, so the beats come at an even distance
      foot: null,
      side: 1,
      shown: false,
      resize() {
        sizeTo(this.canvas, this.canvas.clientWidth, this.canvas.clientHeight);
        this.grounds = [...document.querySelectorAll('.section')].map((s) => {
          const b = s.getBoundingClientRect();
          return { top: b.top + scrollY, bottom: b.bottom + scrollY, dark: s.matches('.on-dark') };
        });
      },
      ground(y) { return this.grounds.find((g) => y >= g.top && y < g.bottom); },
      step(dt) {
        const kept = (list, secs) => { for (const p of list) p.life -= dt / secs; return list.filter((p) => p.life > 0); };
        this.line = kept(this.line, 0.9);
        this.paws = kept(this.paws, 2.2);
        this.rings = kept(this.rings, 0.6);

        const to = { x: pointer.x, y: pointer.y + scrollY };
        let moving = false;
        if (pointer.on && this.ground(to.y)) {
          const from = this.lead ?? to;
          const k = 1 - Math.exp(-dt / 0.05);
          const lead = { x: mix(from.x, to.x, k), y: mix(from.y, to.y, k) };
          const [dx, dy] = [lead.x - from.x, lead.y - from.y];
          const far = Math.hypot(dx, dy);
          moving = far > 0.4;
          if (moving) {
            for (let d = 0, n = Math.ceil(far / 4); d < n; d++) {
              this.run += far / n;
              const v = beat(((this.run % 300) - 150) / 46) * 26; // up is negative, as on the line
              const t = (d + 1) / n;
              // the beat stands upright on a sideways path and sideways on an upright one
              const flip = dx < 0 ? -1 : 1;
              this.line.push({ x: from.x + dx * t - (dy / far) * v * flip, y: from.y + dy * t + (dx / far) * v * flip, life: 1, cut: !this.lead });
            }
          }
          this.lead = lead;
        } else this.lead = null;

        if (running) {
          // on narrow screens the prints stay in the page margin, clear of the text
          const slim = innerWidth < 1000;
          const foot = { x: slim ? innerWidth - 10 : at.x, y: at.y - 12 + scrollY };
          const wide = slim ? 3 : 9;
          const last = (this.foot ??= foot);
          const far = Math.hypot(foot.x - last.x, foot.y - last.y);
          if (far > 400) this.foot = foot; // a jump link, not a walk
          else if (far > 44) {
            const turn = Math.atan2(foot.y - last.y, foot.x - last.x) + Math.PI / 2;
            this.side *= -1;
            this.paws.push({ x: foot.x + Math.cos(turn) * wide * this.side, y: foot.y + Math.sin(turn) * wide * this.side, turn, size: slim ? 0.75 : 1, life: 1 });
            this.foot = foot;
          }
        } else this.foot = null;

        const any = this.line.length + this.paws.length + this.rings.length > 0;
        if (any || this.shown) this.draw();
        this.shown = any;
        return any || moving;
      },
      draw() {
        const c = this.canvas.getContext('2d');
        c.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
        c.save();
        c.translate(0, -scrollY);
        c.lineCap = 'round';
        for (let i = 1; i < this.line.length; i++) {
          const p = this.line[i];
          const g = !p.cut && this.ground(p.y);
          if (!g) continue;
          c.strokeStyle = g.dark ? '#7fa6ee' : '#0b409c';
          c.globalAlpha = p.life * 0.5;
          c.lineWidth = 1 + p.life * 2;
          c.beginPath();
          c.moveTo(this.line[i - 1].x, this.line[i - 1].y);
          c.lineTo(p.x, p.y);
          c.stroke();
        }
        for (const p of this.rings) {
          c.strokeStyle = this.ground(p.y)?.dark ? '#7fa6ee' : '#0b409c';
          c.globalAlpha = p.life * 0.6;
          c.lineWidth = 3 * p.life;
          c.beginPath();
          c.arc(p.x, p.y, 8 + 72 * (1 - p.life ** 3), 0, 7);
          c.stroke();
        }
        c.fillStyle = '#fdbe34';
        for (const p of this.paws) {
          if (!this.ground(p.y)) continue;
          c.globalAlpha = Math.min(1, p.life * 1.6) * 0.9;
          c.save();
          c.translate(p.x, p.y);
          c.rotate(p.turn);
          c.scale(p.size, p.size);
          for (const [x, y, rx, ry] of [[0, 2.5, 4.6, 3.8], [-5.6, -2.2, 1.7, 2.4], [-2.1, -5.4, 1.8, 2.6], [2.1, -5.4, 1.8, 2.6], [5.6, -2.2, 1.7, 2.4]]) {
            c.beginPath();
            c.ellipse(x, y, rx, ry, 0, 0, 7);
            c.fill();
          }
          c.restore();
        }
        c.restore();
      },
    };
    trails.canvas.className = 'trails';
    trails.canvas.ariaHidden = 'true';
    document.querySelector('main').prepend(trails.canvas);
    const headings = [...document.querySelectorAll('.section .hook')].map((h) => new Heading(h));
    const fit = new ResizeObserver(() => { trails.resize(); headings.forEach((h) => h.resize()); });
    fit.observe(document.querySelector('main'));
    document.fonts.ready.then(() => headings.forEach((h) => h.resize()));

    /* ---------- one loop, asleep when nothing moves ---------- */
    let frame = 0;
    let then = 0;
    const tick = (now) => {
      const dt = Math.min(0.034, (now - then) / 1000 || 0.016);
      then = now;
      // every part must run each frame, so no short-circuit here
      const busy = [walk(dt), ...[...lines, ...edges, ...headings, trails].map((l) => l.step(dt))].some(Boolean);
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    function wake() {
      if (frame) return;
      then = performance.now();
      frame = requestAnimationFrame(tick);
    }

    const measure = () => { full = jazpy.offsetHeight; [...lines, ...edges, trails].forEach((l) => l.resize()); wake(); };
    addEventListener('resize', measure);
    addEventListener('scroll', wake, { passive: true });
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      Object.assign(pointer, { x: e.clientX, y: e.clientY, on: true });
      wake();
    }, { passive: true });
    root.addEventListener('pointerleave', () => { pointer.on = false; wake(); });
    // a tap or click below the opening leaves a ring, and Jazpy jumps when a format is picked
    addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.section')) return;
      trails.rings.push({ x: e.clientX, y: e.clientY + scrollY, life: 1 });
      wake();
    }, { passive: true });
    document.addEventListener('change', () => { leapSpeed = 640; wake(); });
    measure();
  }
}

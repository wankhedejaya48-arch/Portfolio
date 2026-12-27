// Four-and-a-half second particle intro, with skip, replay and reduced motion.
export function initializeOpening(readRoute) {
  const opening = document.getElementById("opening"),
    canvas = document.getElementById("opening-canvas"),
    ctx = canvas.getContext("2d"),
    brand = opening.querySelector(".opening-brand"),
    status = document.getElementById("opening-status"),
    bar = document.getElementById("opening-progress"),
    skip = document.getElementById("opening-skip"),
    replay = document.getElementById("replay-intro"),
    root = document.documentElement;
  let running = false,
    frame = 0,
    timer = 0,
    fadeTimer = 0,
    started = 0,
    previousFocus = null;
  const motionBlocked = () =>
    root.dataset.motion === "off" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2,
    clamp = (n, a, b) => Math.max(a, Math.min(b, n)),
    lerp = (a, b, t) => a + (b - a) * t,
    ease = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3),
    smooth = (t) => {
      t = clamp(t, 0, 1);
      return t * t * (3 - 2 * t);
    };
  let seed = 70315;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let particles = [],
    stars = [];
  function generate() {
    seed = 70315;
    const mask = document.createElement("canvas");
    mask.width = 610;
    mask.height = 255;
    const m = mask.getContext("2d");
    m.fillStyle = "#fff";
    m.font = "900 220px Arial, Helvetica, sans-serif";
    m.textAlign = "center";
    m.textBaseline = "middle";
    m.fillText("JW.", 305, 135);
    const data = m.getImageData(0, 0, 610, 255).data;
    particles = [];
    for (let y = 4; y < 255; y += 5)
      for (let x = 4; x < 610; x += 5) {
        if (data[(y * 610 + x) * 4 + 3] > 110) {
          let t = random() * TAU,
            z = random() * 2 - 1,
            r = 2.6 + random() * 2.6,
            s = Math.sqrt(1 - z * z);
          particles.push({
            tx: (x - 305) / 116,
            ty: (135 - y) / 116,
            sx: Math.cos(t) * r * s,
            sy: Math.sin(t) * r * s,
            sz: z * r,
            phase: random() * TAU,
            r: 0.8 + random() * 1.55,
            hue: random(),
            delay: random() * 0.23,
          });
        }
      }
    stars = Array.from({ length: 155 }, () => {
      let a = random() * TAU,
        r = 0.3 + random() * 3.8;
      return {
        x: Math.cos(a) * r,
        y: Math.sin(a) * r,
        z: random() * 10,
        phase: random() * TAU,
        hue: random(),
      };
    });
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.65),
      w = Math.max(1, Math.round(innerWidth * dpr)),
      h = Math.max(1, Math.round(innerHeight * dpr));
    if (w !== canvas.width || h !== canvas.height) {
      canvas.width = w;
      canvas.height = h;
    }
  }
  function render(now) {
    if (!running) return;
    const t = (now - started) / 1000;
    resize();
    const w = canvas.width,
      h = canvas.height,
      dpr = Math.min(devicePixelRatio || 1, 1.65),
      small = w / h < 1,
      ox = w * 0.5,
      oy = h * (small ? 0.43 : 0.44),
      scale = Math.min(w * 0.185, h * 0.22),
      centerX = ox,
      centerY = oy;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#070717";
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(
      ox,
      oy,
      0,
      ox,
      oy,
      Math.min(w, h) * 0.78,
    );
    g.addColorStop(0, "#271a53");
    g.addColorStop(0.45, "#15122f");
    g.addColorStop(1, "#070717");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const twirl = 2.55 * (1 - ease(t / 2.3)),
      arrive = smooth((t - 0.38) / 1.7),
      burst = smooth((t - 3.78) / 0.77),
      starAlpha = 1 - 0.65 * arrive,
      project = (x, y, z) => {
        let k = 7.6 / Math.max(2.35, 7.6 - z);
        return [centerX + x * scale * k, centerY - y * scale * k, k];
      };
    ctx.globalCompositeOperation = "lighter";
    for (let st of stars) {
      let z = ((st.z + t * (3.5 - 2.5 * arrive)) % 10) - 4.5,
        a = twirl * 0.7,
        cs = Math.cos(a),
        ss = Math.sin(a),
        x = st.x * cs - st.y * ss,
        y = st.x * ss + st.y * cs,
        p = project(x, y, z),
        q = project(x, y, z - (1.1 * (1 - arrive) + 0.06));
      let alpha = starAlpha * (0.22 + 0.38 * Math.sin(st.phase + t * 2.6) ** 2);
      ctx.strokeStyle =
        st.hue > 0.72
          ? "rgba(143,203,255," + alpha + ")"
          : "rgba(165,134,255," + alpha + ")";
      ctx.lineWidth = Math.max(0.6, dpr * 0.8 * p[2]);
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.stroke();
    }
    // 3D revolving orbital traces behind the main initials.
    const rotation = t * 0.8,
      ringFade = (1 - 0.55 * arrive) * (1 - 0.75 * burst);
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      let r = (2.25 + j * 0.34) * (1 + 0.15 * (1 - arrive) + burst * 0.7),
        tilt = 0.6 + j * 0.58;
      for (let i = 0; i <= 100; i++) {
        let a = (i / 100) * TAU,
          xx = Math.cos(a) * r,
          yy = Math.sin(a) * r * Math.cos(tilt),
          zz = Math.sin(a) * r * Math.sin(tilt),
          rr = rotation * (j % 2 ? -1 : 1) + j * 0.85,
          x = xx * Math.cos(rr) - yy * Math.sin(rr),
          y = xx * Math.sin(rr) + yy * Math.cos(rr),
          p = project(x, y, zz);
        if (i === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      }
      ctx.strokeStyle =
        j === 1
          ? "rgba(116,175,255," + 0.28 * ringFade + ")"
          : "rgba(173,136,255," + 0.34 * ringFade + ")";
      ctx.lineWidth = 1.07 * dpr;
      ctx.stroke();
    }
    // Particle cloud starts in a genuine three-dimensional volume, then converges into the JW mark.
    const list = [];
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i],
        f = smooth((t - 0.35 - p.delay) / 1.75),
        a = twirl + p.phase * 0.12,
        c = Math.cos(a),
        sn = Math.sin(a),
        x0 = p.sx * c - p.sy * sn,
        y0 = p.sx * sn + p.sy * c,
        z0 = p.sz * Math.cos(t * 0.7),
        hold = Math.sin(t * 2 + p.phase) * 0.012,
        ang = 0.28 * Math.sin(t * 1.3) * (1 - f),
        tx = p.tx * Math.cos(ang),
        tz = -p.tx * Math.sin(ang);
      let x = lerp(x0, tx, f) + p.sx * burst * 0.8,
        y = lerp(y0, p.ty, f) + hold + p.sy * burst * 0.8,
        z = lerp(z0, tz, f) + p.sz * burst * 0.4;
      let v = project(x, y, z);
      list.push({ p, v, z, f });
    }
    list.sort((a, b) => a.z - b.z);
    for (let q of list) {
      const p = q.p,
        alpha = (0.48 + 0.48 * q.f) * (1 - burst * 0.66),
        c =
          p.hue > 0.84
            ? "156,221,255"
            : p.hue > 0.61
              ? "228,152,255"
              : p.hue > 0.23
                ? "188,160,255"
                : "224,216,255";
      ctx.fillStyle = "rgba(" + c + "," + alpha + ")";
      let r = p.r * dpr * (0.6 + 0.5 * q.f) * q.v[2];
      ctx.beginPath();
      ctx.arc(q.v[0], q.v[1], Math.max(0.45, r), 0, TAU);
      ctx.fill();
      if (iFrame(t) && p.hue > 0.96) {
        ctx.fillStyle = "rgba(" + c + ",0.10)";
        ctx.beginPath();
        ctx.arc(q.v[0], q.v[1], r * 3, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";
    // A soft luminous glyph remains visible for the final beat without obscuring the particle detail.
    if (t > 2.05 && t < 4.0) {
      const f = smooth((t - 2.05) / 0.55) * (1 - smooth((t - 3.65) / 0.35));
      ctx.save();
      ctx.globalAlpha = f * 0.13;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#c4afff";
      ctx.font = "900 " + scale * 1.86 + "px Arial, Helvetica, sans-serif";
      ctx.shadowColor = "#a17cff";
      ctx.shadowBlur = 30 * dpr;
      ctx.fillText("JW.", ox, oy + scale * 0.03);
      ctx.restore();
    }
    bar.style.width = clamp((t / 4.55) * 100, 0, 100) + "%";
    if (t > 2.2) brand.classList.add("visible");
    if (t > 3.15) status.textContent = "Entering portfolio";
    if (t >= 4.02 && !opening.classList.contains("exiting"))
      opening.classList.add("exiting");
    if (t >= 4.57) {
      finish();
      return;
    }
    frame = requestAnimationFrame(render);
  }
  function iFrame(t) {
    return t < 3.9;
  }
  function finish() {
    if (!running && !root.classList.contains("intro-pending")) return;
    running = false;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    clearTimeout(fadeTimer);
    opening.hidden = true;
    opening.classList.remove("exiting");
    root.classList.remove("intro-pending", "intro-playing");
    document
      .querySelectorAll("#root > header, #root > main, #root > footer")
      .forEach((x) => (x.inert = false));
    window.dispatchEvent(new Event("intro-finished"));
    if (
      previousFocus &&
      document.contains(previousFocus) &&
      previousFocus !== document.body &&
      previousFocus !== skip
    )
      previousFocus.focus({ preventScroll: true });
    else
      document.querySelector(".hero-copy h1")?.setAttribute("tabindex", "-1");
  }
  function start() {
    if (!ctx || motionBlocked()) {
      root.classList.remove("intro-pending");
      opening.hidden = true;
      return;
    }
    if (running) return;
    previousFocus = document.activeElement;
    generate();
    running = true;
    brand.classList.remove("visible");
    opening.classList.remove("exiting");
    status.textContent = "Opening portfolio";
    bar.style.width = "0%";
    opening.hidden = false;
    root.classList.remove("intro-pending");
    root.classList.add("intro-playing");
    document
      .querySelectorAll("#root > header, #root > main, #root > footer")
      .forEach((x) => (x.inert = true));
    window.scrollTo({ top: 0, behavior: "instant" });
    skip.focus({ preventScroll: true });
    started = performance.now();
    frame = requestAnimationFrame(render);
    fadeTimer = setTimeout(() => opening.classList.add("exiting"), 4020);
    timer = setTimeout(finish, 4600);
  }
  skip.onclick = finish;
  replay.onclick = () => {
    if (motionBlocked()) {
      replay.textContent = "Enable motion to replay";
      return;
    }
    start();
  };
  window.addEventListener("keydown", (e) => {
    if (running && e.key === "Escape") finish();
  });
  window.addEventListener("hashchange", () => {
    if (running && readRoute() !== "home") finish();
  });
  window.addEventListener("jaya-motion-change", (e) => {
    replay.textContent = e.detail
      ? "Enable motion to replay"
      : "Replay opening";
    if (e.detail && running) finish();
  });
  if (readRoute() === "home" && !motionBlocked()) start();
  else {
    root.classList.remove("intro-pending");
    if (motionBlocked()) replay.textContent = "Enable motion to replay";
  }
}

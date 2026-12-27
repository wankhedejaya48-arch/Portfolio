// Native Canvas renderer: projected 3D geometry, lighting, depth sorting, drag and zoom.
export function initializeScene({ projectView, activePage, reduced }) {
  const canvas = document.getElementById("sculpture"),
    stage = document.getElementById("stage"),
    ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) {
    canvas.hidden = true;
    document.getElementById("fallback-note").style.display = "block";
    return;
  }
  const lightTheme = () => document.documentElement.dataset.theme === "light";
  const TAU = Math.PI * 2,
    add = (a, b) => a.map((x, i) => x + b[i]),
    sub = (a, b) => a.map((x, i) => x - b[i]),
    mul = (a, n) => a.map((x) => x * n),
    dot = (a, b) => a.reduce((r, x, i) => r + x * b[i], 0),
    cross = (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ],
    norm = (a) => mul(a, 1 / (Math.hypot(...a) || 1)),
    avg = (a) => mul(a.reduce(add, [0, 0, 0]), 1 / a.length),
    clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const rotate = (p, ax, ay, az = 0) => {
    let [x, y, z] = p,
      c = Math.cos(ax),
      s = Math.sin(ax);
    [y, z] = [y * c - z * s, y * s + z * c];
    c = Math.cos(ay);
    s = Math.sin(ay);
    [x, z] = [x * c + z * s, -x * s + z * c];
    c = Math.cos(az);
    s = Math.sin(az);
    return [x * c - y * s, x * s + y * c, z];
  };
  let seed = 72461;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars = Array.from({ length: 145 }, () => ({
    x: rand(),
    y: rand(),
    r: 0.35 + rand() * 1.2,
    alpha: 0.16 + rand() * 0.54,
    phase: rand() * TAU,
  }));
  function makeMesh(vertices, index, type) {
    return {
      vertices,
      faces: index.map((ids) => {
        let v = ids.map((i) => vertices[i]),
          c = avg(v),
          n = norm(cross(sub(v[1], v[0]), sub(v[2], v[0])));
        return { ids, normal: dot(n, c) < 0 ? mul(n, -1) : n };
      }),
      type,
    };
  }
  const phi = (1 + Math.sqrt(5)) / 2,
    ico = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ].map(norm);
  const faces0 = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];
  let innerVertices = [],
    innerFaces = [];
  function crystalPoint(v) {
    const a = norm(v),
      r =
        1.21 + 0.12 * Math.sin(a[0] * 6 + a[2] * 3) + 0.1 * Math.cos(a[1] * 4);
    return [a[0] * r, a[1] * r * 1.23, a[2] * r];
  }
  for (let f of faces0) {
    let [a, b, c] = f.map((i) => ico[i]),
      ab = norm(add(a, b)),
      bc = norm(add(b, c)),
      ca = norm(add(c, a));
    for (let tri of [
      [a, ab, ca],
      [b, bc, ab],
      [c, ca, bc],
      [ab, bc, ca],
    ]) {
      let i = innerVertices.length;
      innerVertices.push(...tri.map(crystalPoint));
      innerFaces.push([i, i + 1, i + 2]);
    }
  }
  const crystal = makeMesh(innerVertices, innerFaces, "crystal");
  function tube(curve, segments, sides, r, type) {
    let vertices = [],
      normals = [],
      indices = [];
    for (let i = 0; i < segments; i++) {
      let t = (i / segments) * TAU,
        c = curve(t),
        tan = norm(sub(curve(t + 0.002), curve(t - 0.002))),
        b = norm(cross(tan, [0, 0, 1]));
      if (Math.hypot(...b) < 0.01) b = norm(cross(tan, [1, 0, 0]));
      let n = norm(cross(b, tan));
      for (let j = 0; j < sides; j++) {
        let a = (j / sides) * TAU,
          v = add(mul(n, Math.cos(a)), mul(b, Math.sin(a)));
        vertices.push(add(c, mul(v, r)));
        normals.push(v);
      }
    }
    for (let i = 0; i < segments; i++)
      for (let j = 0; j < sides; j++) {
        let a = i * sides + j,
          b = i * sides + ((j + 1) % sides),
          c = ((i + 1) % segments) * sides + ((j + 1) % sides),
          d = ((i + 1) % segments) * sides + j;
        indices.push({
          ids: [a, b, c, d],
          normal: norm(avg([normals[a], normals[b], normals[c], normals[d]])),
        });
      }
    return { vertices, faces: indices, type };
  }
  const knot = tube(
    (t) => {
      let r = 1.22 + 0.44 * Math.cos(3 * t);
      return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.65 * Math.sin(3 * t)];
    },
    108,
    22,
    0.32,
    "metal",
  );
  const torus = tube(
    (t) => [1.94 * Math.cos(t), 1.94 * Math.sin(t), 0],
    80,
    9,
    0.09,
    "ring",
  );
  const cube = makeMesh(
    [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ],
    [
      [0, 3, 2, 1],
      [4, 5, 6, 7],
      [0, 1, 5, 4],
      [3, 7, 6, 2],
      [0, 4, 7, 3],
      [1, 2, 6, 5],
    ],
    "metal",
  );
  const networkVertices = [];
  for (let i = 0; i < 65; i++) {
    let y = 1 - (2 * i) / 64,
      r = Math.sqrt(Math.max(0, 1 - y * y)),
      a = i * 2.39996323;
    networkVertices.push([
      Math.cos(a) * r * 1.45,
      y * 1.45,
      Math.sin(a) * r * 1.45,
    ]);
  }
  const networkEdges = [];
  networkVertices.forEach((v, i) =>
    networkVertices.forEach((u, j) => {
      if (j > i && Math.hypot(...sub(v, u)) < 0.81) networkEdges.push([i, j]);
    }),
  );
  const sceneTitles = {
    prism: ["Prism", "A core of creative energy."],
    orbit: ["Orbit", "Interconnected ideas in motion."],
    network: ["Network", "A living constellation of knowledge."],
  };
  let scene = "prism",
    wire = false,
    paused = reduced(),
    zoom = 1,
    zoomTo = 1,
    ax = -0.24,
    ay = 0.35,
    tx = -0.24,
    ty = 0.35,
    auto = 0,
    pX = 0,
    pY = 0,
    drag = false,
    x0 = 0,
    y0 = 0,
    visible = true,
    last = 0,
    frame = 0,
    sceneBlend = 1;
  const material = document.getElementById("material"),
    pause = document.getElementById("pause"),
    reset = document.getElementById("reset");
  pause.textContent = paused ? "Play" : "Pause";
  pause.setAttribute("aria-pressed", String(paused));
  const key = norm([-0.62, 0.8, 0.8]),
    rim = norm([0.7, 0.3, -0.6]),
    blue = norm([0.9, -0.35, 0.7]),
    pink = norm([-0.55, -0.7, 0.3]),
    refLight = norm([-0.6, 0.6, 0.65]);
  function color(n, p, kind) {
    let view = norm(sub([0, 0, 7.4], p)),
      nd = Math.max(0, dot(n, view)),
      ref = sub(mul(n, 2 * nd), view),
      fres = Math.pow(1 - nd, 2.4),
      k = Math.max(0, dot(n, key)),
      r = Math.max(0, dot(n, rim)),
      b = Math.max(0, dot(n, blue)),
      m = Math.max(0, dot(n, pink)),
      glint = Math.pow(Math.max(0, dot(ref, refLight)), 18),
      band = Math.pow(0.5 + 0.5 * Math.sin(ref[0] * 8 + ref[1] * 5), 4),
      base;
    if (kind === "crystal") {
      base = [
        37 + 100 * k + 72 * m + 72 * fres + 96 * glint,
        30 + 75 * k + 92 * b + 57 * r + 68 * glint,
        85 + 130 * k + 99 * b + 73 * r + 70 * fres + 50 * glint,
      ];
    } else if (kind === "ring") {
      base = [
        34 + 136 * k + 86 * m + 78 * glint + 90 * fres,
        36 + 95 * k + 84 * b + 68 * glint + 53 * r,
        85 + 140 * k + 91 * b + 80 * fres + 55 * glint,
      ];
    } else {
      base = [
        29 + 104 * k + 87 * m + 117 * glint + 52 * band + 85 * fres,
        27 + 94 * k + 90 * b + 119 * glint + 39 * band + 62 * fres,
        62 + 115 * k + 110 * b + 130 * glint + 52 * band + 76 * fres,
      ];
    }
    if (lightTheme())
      base = [base[0] * 0.82 + 25, base[1] * 0.75 + 24, base[2] * 0.78 + 32];
    return (
      "rgb(" + base.map((x) => Math.round(clamp(x, 0, 255))).join(",") + ")"
    );
  }
  function glow(x, y, r, col) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.replace(/,[^,]+\)$/g, ",0)"));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function render(now) {
    frame = 0;
    if (
      !visible ||
      projectView() ||
      activePage() !== "home" ||
      document.hidden ||
      document.documentElement.classList.contains("intro-playing")
    )
      return;
    const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
    if (now - last < 29) {
      frame = requestAnimationFrame(render);
      return;
    }
    last = now;
    const box = canvas.getBoundingClientRect(),
      ratio = Math.min(devicePixelRatio || 1, 1.5),
      w = Math.max(1, Math.round(box.width * ratio)),
      h = Math.max(1, Math.round(box.height * ratio));
    if (w !== canvas.width || h !== canvas.height) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    if (!paused && !drag) auto += dt * 0.23;
    ax += (tx - ax) * 0.16;
    ay += (ty - ay) * 0.16;
    zoom += (zoomTo - zoom) * 0.14;
    sceneBlend = Math.min(1, sceneBlend + dt * 2.8);
    const mobile = box.width < 540,
      ox = w * (mobile ? 0.5 : 0.49),
      oy = h * (mobile ? 0.43 : 0.43),
      size = Math.min(w, h) * (mobile ? 0.41 : 0.46) * zoom,
      scroll = !reduced() && !paused ? Math.min(scrollY / 700, 1) : 0,
      A = ax + pY * 0.12 + scroll * 0.2,
      B = ay + auto + pX * 0.16 + scroll * 0.4,
      S = 0;
    const proj = (p) => [
      ox + (p[0] * size * 2.7) / (7.4 - p[2]),
      oy - (p[1] * size * 2.7) / (7.4 - p[2]),
    ];
    const transform = (p) => rotate(p, A, B, S);
    const isLight = lightTheme();
    glow(
      ox,
      oy,
      size * 1.9,
      isLight ? "rgba(151,116,221,.24)" : "rgba(117,65,230,.20)",
    );
    glow(
      ox - size * 0.45,
      oy + size * 0.18,
      size * 1.3,
      isLight ? "rgba(114,143,221,.18)" : "rgba(72,101,221,.14)",
    );
    glow(
      ox + size * 0.35,
      oy - size * 0.4,
      size * 1.22,
      isLight ? "rgba(201,124,203,.17)" : "rgba(221,86,209,.095)",
    );
    for (let st of stars) {
      const x = st.x * w + pX * 7,
        y = st.y * h + pY * 7;
      ctx.globalAlpha = paused
        ? st.alpha
        : st.alpha * (0.75 + 0.25 * Math.sin(auto * 3 + st.phase));
      ctx.fillStyle = isLight
        ? st.r > 0.9
          ? "#9d8ac8"
          : "#b1a4cf"
        : st.r > 0.9
          ? "#b7b9ff"
          : "#817ba9";
      ctx.beginPath();
      ctx.arc(x, y, st.r * ratio, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const paths = [];
    for (let pathID = 0; pathID < 3; pathID++) {
      let points = [];
      for (let j = 0; j <= 110; j++) {
        let t = (j / 110) * TAU,
          rad = 2.23 + 0.23 * pathID;
        points.push(
          transform(
            rotate(
              [Math.cos(t) * rad, Math.sin(t) * rad, 0],
              0.65 + pathID * 0.53,
              -0.27 + pathID * 0.78,
              pathID * 0.42,
            ),
          ),
        );
      }
      paths.push(points);
    }
    const drawPath = (pts, behind, idx) => {
      ctx.lineWidth = Math.max(0.75, ratio * 0.7);
      ctx.strokeStyle = isLight
        ? idx === 0
          ? "#8064bc80"
          : idx === 1
            ? "#7093c780"
            : "#bf85b480"
        : idx === 0
          ? behind
            ? "#9b81ff32"
            : "#b4a0ff8a"
          : idx === 1
            ? behind
              ? "#86baff25"
              : "#84c5ed70"
            : behind
              ? "#ee82d52e"
              : "#e5a1e563";
      ctx.beginPath();
      for (let i = 1; i < pts.length; i++) {
        let a = pts[i - 1],
          b = pts[i],
          z = (a[2] + b[2]) * 0.5;
        if (behind ? z <= 0 : z > 0) {
          ctx.moveTo(...proj(a));
          ctx.lineTo(...proj(b));
        }
      }
      ctx.stroke();
    };
    // No decorative orbital lines on the seamless homepage.
    let draws = [];
    function append(mesh, rotation = [0, 0, 0], scale = 1, offset = [0, 0, 0]) {
      let vs = mesh.vertices.map((v) =>
        transform(add(mul(rotate(v, ...rotation), scale), offset)),
      );
      for (let face of mesh.faces) {
        let v = face.ids.map((i) => vs[i]),
          p = avg(v),
          n = transform(rotate(face.normal, ...rotation)),
          view = norm(sub([0, 0, 7.4], p));
        if (dot(n, view) < 0 && !wire) continue;
        draws.push({
          kind: mesh.type,
          pts: v.map(proj),
          z: p[2],
          col: color(n, p, mesh.type),
          facing: dot(n, view),
        });
      }
    }
    if (scene === "prism") {
      append(crystal, [0.05, -auto * 0.32, 0.14], 0.93 + 0.07 * sceneBlend);
      append(torus, [1.12, 0.4, auto * 0.12], 1.03);
      append(torus, [0.62, -0.83, -auto * 0.21], 0.89);
    } else if (scene === "orbit") {
      append(knot, [0.14, -auto * 0.15, 0.16], 0.94 + 0.06 * sceneBlend);
      append(torus, [0.83, 0.42, auto * 0.1], 1.12);
    } else {
      const v = networkVertices.map((p) =>
        transform(rotate(p, 0, auto * 0.18, 0)),
      );
      for (const [a, b] of networkEdges) {
        let z = (v[a][2] + v[b][2]) * 0.5;
        draws.push({
          edge: true,
          pts: [proj(v[a]), proj(v[b])],
          z,
          col: z > 0 ? "#b8b4ffb0" : "#655da65e",
        });
      }
      v.forEach((p) =>
        draws.push({
          node: true,
          pts: [proj(p)],
          z: p[2],
          r: 2.5 + Math.max(0, p[2]) * 1.2,
          col: p[2] > 0 ? "#dcd4ff" : "#7775bf",
        }),
      );
      append(crystal, [0, auto * 0.3, 0.12], 0.34);
      append(torus, [0.84, 0.3, auto * 0.1], 1.08);
    }
    for (let i = 0; i < 5; i++) {
      const t = auto * (i % 2 ? -0.85 : 0.65) + (i * TAU) / 5,
        off = rotate(
          [Math.cos(t) * 2.38, Math.sin(t) * 2.38, 0],
          0.75,
          -0.53,
          i * 0.4,
        );
      append(cube, [t, 0.6 + t, t * 0.6], 0.09 + (i % 3) * 0.035, off);
    }
    draws.sort((a, b) => a.z - b.z);
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.65 + 0.35 * sceneBlend;
    for (let d of draws) {
      if (d.node) {
        let [x, y] = d.pts[0];
        glow(x, y, d.r * 3.5, "rgba(164,156,255,.45)");
        ctx.fillStyle = d.col;
        ctx.beginPath();
        ctx.arc(x, y, d.r * ratio * 0.82, 0, TAU);
        ctx.fill();
        continue;
      }
      ctx.beginPath();
      d.pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
      if (d.edge) {
        ctx.strokeStyle = d.col;
        ctx.lineWidth = 1;
        ctx.stroke();
        continue;
      }
      ctx.closePath();
      if (wire) {
        ctx.lineWidth = 0.8 * ratio;
        ctx.strokeStyle = isLight
          ? d.facing > 0
            ? "#7759b3d0"
            : "#9c87c945"
          : d.facing > 0
            ? "#c7b4ffe0"
            : "#7168a844";
        ctx.stroke();
      } else {
        ctx.fillStyle = d.col;
        ctx.fill();
        ctx.strokeStyle = d.kind === "crystal" ? "#c6b8ff37" : d.col;
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < 3; i++) {
      const pts = paths[i],
        p = pts[Math.floor(((auto * 0.32 + i * 0.31) % 1) * 110)],
        v = proj(p);
      glow(
        v[0],
        v[1],
        14 * ratio,
        i === 1 ? "rgba(123,208,255,.75)" : "rgba(197,159,255,.7)",
      );
      ctx.beginPath();
      ctx.arc(v[0], v[1], 2.6 * ratio, 0, TAU);
      ctx.fillStyle = i === 1 ? "#d1f1ff" : "#f2dfff";
      ctx.fill();
    }
    frame = requestAnimationFrame(render);
  }
  function restart() {
    if (
      !frame &&
      visible &&
      !projectView() &&
      activePage() === "home" &&
      !document.hidden &&
      !document.documentElement.classList.contains("intro-playing")
    ) {
      last = 0;
      frame = requestAnimationFrame(render);
    }
  }
  new IntersectionObserver((e) => {
    visible = e[0].isIntersecting;
    if (visible) restart();
  }).observe(stage);
  canvas.addEventListener("pointerdown", (e) => {
    drag = true;
    x0 = e.clientX;
    y0 = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    if (!paused && !reduced()) {
      pX = ((e.clientX - r.left) / r.width) * 2 - 1;
      pY = ((e.clientY - r.top) / r.height) * 2 - 1;
    }
    if (drag) {
      ty += (e.clientX - x0) * 0.009;
      tx += (e.clientY - y0) * 0.009;
      x0 = e.clientX;
      y0 = e.clientY;
    }
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) =>
    canvas.addEventListener(t, () => (drag = false)),
  );
  canvas.addEventListener("pointerleave", () => {
    pX = pY = 0;
  });
  const zoomBy = (n) => (zoomTo = clamp(zoomTo + n, 0.72, 1.32));
  canvas.addEventListener("keydown", (e) => {
    let k = {
      ArrowLeft: [-0.2, 0],
      ArrowRight: [0.2, 0],
      ArrowUp: [0, -0.2],
      ArrowDown: [0, 0.2],
    }[e.key];
    if (k) {
      e.preventDefault();
      ty += k[0];
      tx += k[1];
    } else if (["+", "=", "-"].includes(e.key)) {
      e.preventDefault();
      zoomBy(e.key === "-" ? -0.1 : 0.1);
    }
  });
  document.getElementById("zoom-in").onclick = () => zoomBy(0.12);
  document.getElementById("zoom-out").onclick = () => zoomBy(-0.12);
  document.querySelectorAll("[data-scene]").forEach((b) =>
    b.addEventListener("click", () => {
      scene = b.dataset.scene;
      sceneBlend = 0;
      document.querySelectorAll("[data-scene]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      document.getElementById("scene-title").textContent =
        sceneTitles[scene][0];
      document.getElementById("scene-caption").textContent =
        sceneTitles[scene][1];
    }),
  );
  material.onclick = () => {
    wire = !wire;
    material.setAttribute("aria-pressed", String(wire));
    material.textContent = wire ? "Solid" : "Wireframe";
  };
  pause.onclick = () => {
    paused = !paused;
    pause.setAttribute("aria-pressed", String(paused));
    pause.textContent = paused ? "Play" : "Pause";
    if (paused) pX = pY = 0;
  };
  reset.onclick = () => {
    tx = -0.24;
    ty = 0.35;
    auto = 0;
    pX = pY = 0;
    zoomTo = 1;
  };
  window.addEventListener("jaya-motion-change", (e) => {
    paused = Boolean(e.detail);
    pause.setAttribute("aria-pressed", String(paused));
    pause.textContent = paused ? "Play" : "Pause";
  });
  window.addEventListener("hashchange", () => setTimeout(restart, 100));
  document.addEventListener("visibilitychange", restart);
  window.addEventListener("intro-finished", restart);
  restart();
}

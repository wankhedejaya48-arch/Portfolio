import { projects, featureDetails } from "../data/projects.js";
import { initializeSkills } from "./skills.js";
import { dialogs } from "../data/dialogs.js";
import { showCredentials, initializeCredentials } from "./credentials.js";
import { initializeScene } from "./scene.js";
import { initializeOpening } from "./opening.js";
import { initializeDestinations } from "./destinations.js";
import { initializeMotion } from "./motion.js";

// Initialize DOM-based controllers after React has mounted the static page shells.
// Routing, interaction state and Canvas are deliberately kept outside React in this edition.
export function initializePortfolio() {
  function art(id) {
    const project = projects[id],
      d = project.mock;
    if (project.image) {
      const image = document.createElement("img");
      image.className = "real-project-image";
      image.src = import.meta.env.BASE_URL + project.image.replace(/^\/+/, "");
      image.alt = project.name + " project screenshot";
      return image.outerHTML;
    }
    return (
      '<div class="art-label">Illustrative product concept</div><div class="mock"><div class="mock-top"><b></b><b></b><b></b><span>' +
      d.name +
      '</span></div><div class="mock-ui"><div class="mock-rail"><strong>' +
      d.name +
      "</strong>" +
      d.rail.map((x) => "<p>" + x + "</p>").join("") +
      '</div><div class="mock-body"><small>WORKSPACE</small><h3>' +
      d.title +
      '</h3><div class="mock-banner">' +
      d.banner +
      "<i>" +
      d.value +
      '</i></div><div class="mock-cards">' +
      d.cards.map((x) => "<div>" + x + "<span></span></div>").join("") +
      "</div></div></div></div>"
    );
  }
  document
    .querySelectorAll("[data-art]")
    .forEach((e) => (e.innerHTML = art(e.dataset.art)));
  const home = document.getElementById("home-view"),
    detail = document.getElementById("detail"),
    nav = document.getElementById("nav"),
    menu = document.getElementById("menu"),
    modal = document.getElementById("modal"),
    content = document.getElementById("modal-content");
  let projectView = false,
    activePage = "home",
    hasRouted = false;
  const readRoute = () => {
    let h = location.hash.replace(/^#\/?/, "") || "home";
    return h === "work" ? "projects" : h;
  };
  const pageIds = {
    home: "home",
    about: "about",
    projects: "work",
    skills: "skills",
    journey: "journey",
    credentials: "credentials",
    contact: "contact",
  };
  function route() {
    const hash = readRoute(),
      id = hash.startsWith("project/") ? hash.split("/")[1] : null,
      d = Object.hasOwn(projects, id) ? projects[id] : null;
    activePage = d ? "projects" : pageIds[hash] ? hash : "home";
    document.documentElement.dataset.route = activePage;
    document.querySelectorAll("#home-view > section").forEach((s) => {
      s.hidden =
        d ||
        !(
          s.id === pageIds[activePage] ||
          (activePage === "home" && s.id === "home-hub")
        );
    });
    if (d) {
      projectView = true;
      home.hidden = true;
      detail.classList.remove("open");
      void detail.offsetWidth;
      detail.classList.add("open");
      detail.innerHTML =
        '<div class="wrap"><a class="detail-back" href="#/projects">Back to selected work</a><div class="kicker" style="margin-top:30px">' +
        d.meta +
        '</div><h1 class="detail-heading">' +
        d.name +
        '</h1><p class="detail-lead">' +
        d.summary +
        '</p><div class="project-art ' +
        d.art +
        '">' +
        art(id) +
        '</div><div class="detail-grid"><article class="detail-block"><h3>The problem</h3><p>' +
        d.problem +
        '</p></article><article class="detail-block"><h3>Approach</h3><p>' +
        d.approach +
        '</p></article><article class="detail-block"><h3>My contribution</h3><p>' +
        d.role +
        '</p></article><article class="detail-block"><h3>Key focus areas</h3><ul>' +
        d.features.map((x) => "<li>" + x + "</li>").join("") +
        '</ul></article><article class="detail-block"><h3>Technology & methods</h3><div class="tags">' +
        d.stack.map((x) => '<span class="tag">' + x + "</span>").join("") +
        "</div></article>" +
        (d.repo
          ? '<article class="detail-block"><h3>Repository</h3><a class="btn primary" target="_blank" rel="noopener noreferrer" href="' +
            d.repo +
            '">View GitHub repository</a></article>'
          : "") +
        '</div><div style="margin-top:30px"><a class="btn" href="#/projects">Back to all projects</a></div></div>';
      document.title = d.name + " — Jaya Wankhede";
      window.scrollTo({ top: 0, behavior: "instant" });
      detail.querySelector("h1").setAttribute("tabindex", "-1");
      detail.querySelector("h1").focus({ preventScroll: true });
    } else {
      projectView = false;
      home.hidden = false;
      detail.classList.remove("open");
      document.title =
        activePage === "home"
          ? "Jaya Wankhede — Portfolio"
          : activePage.charAt(0).toUpperCase() +
            activePage.slice(1) +
            " — Jaya Wankhede";
      const page = document.getElementById(pageIds[activePage]);
      if (page && hasRouted) {
        const heading = page.querySelector("h1,h2");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
      }
      if (
        page &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.documentElement.dataset.motion !== "off"
      ) {
        page.classList.remove("page-arrive");
        requestAnimationFrame(() => page.classList.add("page-arrive"));
      }
    }
    nav.querySelectorAll("a").forEach((a) => {
      const selected = a.hash === "#/" + activePage;
      a.classList.toggle("active", selected);
      if (selected) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
    hasRouted = true;
  }
  window.addEventListener("hashchange", route);
  route();
  menu.onclick = () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  };
  document.querySelectorAll("[data-dialog]").forEach((b) =>
    b.addEventListener("click", () => {
      if (["certs", "achievements", "internship"].includes(b.dataset.dialog)) {
        showCredentials(content, b.dataset.dialog);
        modal.showModal();
        return;
      }
      content.innerHTML = dialogs[b.dataset.dialog];
      modal.showModal();
      document
        .getElementById("print-resume")
        ?.addEventListener("click", () => window.print());
    }),
  );
  document.getElementById("close").onclick = () => modal.close();
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      draft =
        "Portfolio message for Jaya Wankhede\n\nFrom: " +
        f.get("name") +
        "\nEmail: " +
        f.get("email") +
        "\n\n" +
        f.get("message");
    window.location.href = "mailto:wankhedejaya48@gmail.com?subject=" + encodeURIComponent("Portfolio inquiry") + "&body=" + encodeURIComponent(draft);
    document.getElementById("form-status").textContent = "Review and send the draft in your email app. If it does not open, use the Email me link.";

  });
  const copyEmail=document.getElementById("copy-email");
  copyEmail?.addEventListener("click",async()=>{const feedback=document.getElementById("copy-feedback");try{await navigator.clipboard.writeText("wankhedejaya48@gmail.com");feedback.textContent="Email copied.";}catch(e){feedback.textContent="Email: wankhedejaya48@gmail.com";}});
  let reduced =
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.motion === "off";
  if (!reduced && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
  }
  let scrollTick = false;
  function scrollUpdate() {
    scrollTick = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    document.getElementById("progress").style.width =
      (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTick) {
        scrollTick = true;
        requestAnimationFrame(scrollUpdate);
      }
    },
    { passive: true },
  );
  scrollUpdate();
  if (!reduced && matchMedia("(pointer:fine)").matches)
    document.querySelectorAll(".project").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        if (reduced) return;
        card.style.transform =
          "perspective(1000px) rotateX(" +
          -y * 3 +
          "deg) rotateY(" +
          x * 4 +
          "deg)";
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });

  document.querySelectorAll("[data-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      document.querySelectorAll(".project[data-type]").forEach((card) => {
        card.hidden =
          b.dataset.filter !== "all" && b.dataset.filter !== card.dataset.type;
        if (!card.hidden) card.classList.add("shown");
      });
      document.querySelectorAll(".project[data-type]:not([hidden])").forEach((card,i)=>{card.classList.toggle("project-reverse",i%2===1);
      });
    }),
  );
  const quickLinks = [
    ["Home", "#/home", "3D scene and intro"],
    ["About", "#/about", "Personal introduction"],
    ["Projects", "#/projects", "All projects"],
    ...Object.entries(projects).map(([id, p]) => [
      p.name,
      "#/project/" + id,
      p.cardMeta,
    ]),
    ["Skills", "#/skills", "Interactive toolkit"],
    ["Journey", "#/journey", "Education and experience"],
    ["Credentials", "#/credentials", "Certificates and achievements"],
    ["Contact", "#/contact", "Message draft"],
  ];
  function openQuick() {
    if (modal.open) modal.close();
    content.innerHTML =
      '<div class="kicker">Quick navigation</div><h2>Go anywhere.</h2><input class="quick-search" id="quick-search" placeholder="Find a section or project..." aria-label="Find a section or project"><div class="quick-results" id="quick-results"></div>';
    const input = document.getElementById("quick-search"),
      list = document.getElementById("quick-results");
    const update = () => {
      const q = input.value.toLowerCase();
      list.innerHTML =
        quickLinks
          .filter((x) => x.join(" ").toLowerCase().includes(q))
          .map(
            (x) =>
              '<a href="' +
              x[1] +
              '">' +
              x[0] +
              "<small>" +
              x[2] +
              "</small></a>",
          )
          .join("") || "<p>No matching section.</p>";
      list
        .querySelectorAll("a")
        .forEach((a) => (a.onclick = () => modal.close()));
    };
    input.oninput = update;
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") list.querySelector("a")?.click();
    });
    update();
    modal.showModal();
    input.focus();
  }
  document.getElementById("quick-nav").onclick = openQuick;
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openQuick();
    }
  });

  const root = document.documentElement,
    themeToggle = document.getElementById("theme-toggle"),
    motionToggle = document.getElementById("motion-toggle");
  function updateTheme() {
    const light = root.dataset.theme === "light";
    themeToggle.setAttribute(
      "aria-label",
      light ? "Switch to dark mode" : "Switch to light mode",
    );
    themeToggle.setAttribute("aria-pressed", String(light));

    document.getElementById("theme-label").textContent = light
      ? "Dark"
      : "Light";
    document.querySelector('meta[name="theme-color"]').content = light
      ? "#f6f4fb"
      : "#0b0b18";
  }
  themeToggle.onclick = () => {
    const change = () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      try { localStorage.setItem("jaya-theme",root.dataset.theme); } catch(e){}
      updateTheme();
      window.dispatchEvent(new Event("jaya-theme-change"));
    };
    if(!reduced && !matchMedia("(prefers-reduced-motion: reduce)").matches && document.startViewTransition){
      const r=themeToggle.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
      root.style.setProperty("--theme-x",x+"px");root.style.setProperty("--theme-y",y+"px");root.style.setProperty("--theme-radius",radius+"px");
      document.startViewTransition(change);
    }else change();
  };
  updateTheme();
  function syncMotion() {
    root.dataset.motion = reduced ? "off" : "on";
    motionToggle.textContent = "Motion: " + (reduced ? "off" : "on");
    motionToggle.setAttribute("aria-pressed", String(reduced));
    if (reduced)
      document
        .querySelectorAll(".reveal")
        .forEach((e) => e.classList.add("shown"));
    window.dispatchEvent(
      new CustomEvent("jaya-motion-change", { detail: reduced }),
    );
  }
  motionToggle.onclick = () => {
    reduced = !reduced;
    try {
      localStorage.setItem("jaya-motion", reduced ? "off" : "on");
    } catch (e) {}
    syncMotion();
  };
  syncMotion();
  const projectOrder = Object.keys(projects),
    swatches = {
      aspira: "#b39aff",
      campusflow: "#8eb9fa",
      supplier: "#e39bcd",
    };
  let currentFilter = "all",
    selectedProject = projectOrder[0],
    projectDisplay = "grid";
  const showcase = document.getElementById("showcase"),
    showStage = document.getElementById("showcase-stage"),
    showTabs = document.getElementById("showcase-tabs"),
    workGrid = document.getElementById("work-grid");
  function eligible() {
    return projectOrder.filter(
      (id) =>
        currentFilter === "all" || projects[id].category === currentFilter,
    );
  }
  function renderShowcase() {
    const ids = eligible();
    if (!ids.length) {
      showStage.textContent = "No projects in this category yet.";
      showTabs.replaceChildren();
      document.getElementById("show-position").textContent = "0 / 0";
      document.getElementById("show-prev").disabled = true;
      document.getElementById("show-next").disabled = true;
      return;
    }
    if (!ids.includes(selectedProject)) selectedProject = ids[0];
    const d = projects[selectedProject],
      idx = ids.indexOf(selectedProject);
    showStage.innerHTML =
      '<div class="showcase-art ' +
      d.art +
      '"><span aria-hidden="true" class="showcase-letter">' +
      d.name.charAt(0) +
      "</span>" +
      art(selectedProject) +
      '</div><div class="showcase-info"><div class="meta">' +
      d.meta +
      "</div><h3>" +
      d.name +
      "</h3><p>" +
      d.summary +
      '</p><div class="tags">' +
      d.stack
        .slice(0, 4)
        .map((x) => '<span class="tag">' + x + "</span>")
        .join("") +
      '</div><a class="btn primary" href="#/project/' +
      selectedProject +
      '">View case study</a></div>';
    showTabs.innerHTML = ids
      .map(
        (id) =>
          '<button class="showcase-tab ' +
          (id === selectedProject ? "active" : "") +
          '" style="--swatch:' +
          (swatches[id] || "#b39aff") +
          '" data-show="' +
          id +
          '" aria-pressed="' +
          (id === selectedProject) +
          '">' +
          projects[id].name +
          "</button>",
      )
      .join("");
    document.getElementById("show-position").textContent =
      idx + 1 + " / " + ids.length;
    document.getElementById("show-prev").disabled = ids.length < 2;
    document.getElementById("show-next").disabled = ids.length < 2;
    showTabs.querySelectorAll("[data-show]").forEach(
      (b) =>
        (b.onclick = () => {
          selectedProject = b.dataset.show;
          renderShowcase();
        }),
    );
    if (!reduced) {
      showStage.classList.remove("swapping");
      requestAnimationFrame(() => showStage.classList.add("swapping"));
    }
    const artEl = showStage.querySelector(".showcase-art");
    artEl.onpointermove = (e) => {
      if (reduced || e.pointerType === "touch") return;
      const r = artEl.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      artEl.style.setProperty("--rx", (0.5 - y) * 12 + "deg");
      artEl.style.setProperty("--ry", (x - 0.5) * 15 + "deg");
      artEl.style.setProperty("--mx", x * 100 + "%");
      artEl.style.setProperty("--my", y * 100 + "%");
    };
    artEl.onpointerleave = () => {
      artEl.style.setProperty("--rx", "0deg");
      artEl.style.setProperty("--ry", "0deg");
    };
  }
  function goProject(step) {
    const ids = eligible();
    if (!ids.length) return;
    selectedProject =
      ids[(ids.indexOf(selectedProject) + step + ids.length) % ids.length];
    renderShowcase();
  }
  document.getElementById("show-prev").onclick = () => goProject(-1);
  document.getElementById("show-next").onclick = () => goProject(1);
  showStage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      goProject(e.key === "ArrowRight" ? 1 : -1);
    }
  });
  let swipeStart;
  showStage.addEventListener(
    "touchstart",
    (e) => (swipeStart = e.changedTouches[0].clientX),
    { passive: true },
  );
  showStage.addEventListener(
    "touchend",
    (e) => {
      if (swipeStart !== undefined) {
        const dx = e.changedTouches[0].clientX - swipeStart;
        if (Math.abs(dx) > 70) goProject(dx < 0 ? 1 : -1);
        swipeStart = undefined;
      }
    },
    { passive: true },
  );
  document.querySelectorAll("[data-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      currentFilter = b.dataset.filter;
      renderShowcase();
    }),
  );
  document.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", () => {
      projectDisplay = b.dataset.view;
      document.querySelectorAll("[data-view]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      showcase.hidden = projectDisplay !== "showcase";
      workGrid.hidden = projectDisplay !== "grid";
      if (projectDisplay === "grid")
        workGrid
          .querySelectorAll(".project")
          .forEach((p) => p.classList.add("shown"));
      else renderShowcase();
    }),
  );
  renderShowcase();
  function decorateDetail() {
    const id = readRoute().split("/")[1],
      d = Object.hasOwn(projects, id) ? projects[id] : null;
    if (!d) return;
    const a = detail.querySelector(".project-art"),
      section = document.createElement("section");
    section.className = "detail-feature";
    section.innerHTML =
      '<h3>Explore the focus areas</h3><div class="feature-pills" role="group" aria-label="Choose a feature">' +
      d.features
        .map(
          (f, i) =>
            '<button class="feature-pill ' +
            (i === 0 ? "active" : "") +
            '" data-feature="' +
            i +
            '" aria-pressed="' +
            (i === 0) +
            '">' +
            f +
            "</button>",
        )
        .join("") +
      '</div><div class="feature-readout" aria-live="polite"><span class="feature-glyph" aria-hidden="true">◇</span><div><strong id="feature-name">' +
      d.features[0] +
      '</strong><p id="feature-desc">' +
      (featureDetails[id]?.[0] || d.features[0]) +
      "</p></div></div>";
    a.after(section);
    if (d.gallery) {
      const gallery = document.createElement("section");
      gallery.className = "detail-screenshots";
      gallery.innerHTML = '<h3>Project screenshots</h3><p>Captured demo interface; sample data shown, not actual user or usage statistics.</p><div class="screen-grid">' + d.gallery.map((g,i)=>'<button class="screen-card" data-screen="'+i+'"><img loading="lazy" src="'+import.meta.env.BASE_URL+g.image+'" alt="'+g.title+'"><span>'+g.title+' ↗</span></button>').join("") + '</div>';
      section.after(gallery);
      function openScreen(i) {
        const g=d.gallery[i];
        content.innerHTML='<div class="kicker">CampusFlow screenshot '+(i+1)+' / '+d.gallery.length+'</div><h2>'+g.title+'</h2><img class="credential-full" src="'+import.meta.env.BASE_URL+g.image+'" alt="'+g.title+'"><div class="actions"><button class="btn" id="screen-prev">Previous</button><button class="btn" id="screen-next">Next</button><a class="btn" target="_blank" rel="noopener noreferrer" href="'+import.meta.env.BASE_URL+g.image+'">Full size ↗</a></div>';
        content.querySelector("#screen-prev").onclick=()=>openScreen((i+d.gallery.length-1)%d.gallery.length);
        content.querySelector("#screen-next").onclick=()=>openScreen((i+1)%d.gallery.length);
        if(!modal.open) modal.showModal();
      }
      gallery.querySelectorAll("[data-screen]").forEach(b=>b.onclick=()=>openScreen(Number(b.dataset.screen)));
    }
    section.querySelectorAll("[data-feature]").forEach(
      (b) =>
        (b.onclick = () => {
          const i = Number(b.dataset.feature);
          section.querySelectorAll("[data-feature]").forEach((x) => {
            x.classList.toggle("active", x === b);
            x.setAttribute("aria-pressed", String(x === b));
          });
          section.querySelector("#feature-name").textContent = d.features[i];
          section.querySelector("#feature-desc").textContent =
            featureDetails[id]?.[i] || d.features[i];
        }),
    );
  }
  window.addEventListener("hashchange", decorateDetail);
  decorateDetail();
  function terminalOpen() {
    if (modal.open) modal.close();
    content.innerHTML =
      '<div class="kicker">Interactive terminal</div><h2>Explore with commands.</h2><p class="terminal-description">A local, playful way to navigate this portfolio. It does not execute system commands.</p><div class="term-window"><div class="term-top"><span>jaya@portfolio</span><span class="term-dots" aria-hidden="true"><b></b><b></b><b></b></span></div><div class="term-output" id="term-output" role="log" aria-live="polite">Welcome! Type help to see available commands.</div><form class="term-input" id="term-form"><span aria-hidden="true">&gt;</span><input id="term-command" aria-label="Portfolio command" autocomplete="off" spellcheck="false" placeholder="help"><button type="submit">Run</button></form></div><div class="term-shortcuts">' +
      [
        "help",
        "about",
        "skills",
        "projects",
        "journey",
        "resume",
        "contact",
        "clear",
      ]
        .map((x) => '<button data-command="' + x + '">' + x + "</button>")
        .join("") +
      "</div>";
    const output = document.getElementById("term-output"),
      input = document.getElementById("term-command"),
      cmds = {
        help: "Available commands: about, skills, projects, journey, resume, contact, clear. Use open work, open skills, or open aspira to jump to a section.",
        about: "Jaya Wankhede • Second-year B.Tech IT student at MITAOE, Pune.",
        skills:
          "C++, C and Python fundamentals; React, TypeScript, HTML, CSS, Git, DSA and Supabase exposure.",
        projects:
          "Aspira • CampusFlow • TriageFlow AI • RescueNet — HeatWatch • Supplier Sathi. Type open work to explore.",
        journey:
          "B.Tech IT (2025–2029). Academic project work and ongoing learning.",
        resume: "Use the Resume button in the header to open or download the PDF.",
        contact:
          "Type open contact to find my email, GitHub and LinkedIn.",
      };
    function line(text, kind) {
      const el = document.createElement("div");
      el.className = "term-line";
      el.textContent = text;
      if (kind) el.style.color = "#bba7ff";
      output.appendChild(el);
      output.scrollTop = output.scrollHeight;
    }
    function run(command) {
      const cmd = command.trim().toLowerCase();
      if (!cmd) return;
      if (cmd === "clear") {
        output.textContent = "";
        return;
      }
      line("> " + command, "command");
      if (cmd.startsWith("open ")) {
        const page = cmd.slice(5);
        const routes = {
          work: "#/projects",
          skills: "#/skills",
          about: "#/about",
          journey: "#/journey",
          credentials: "#/credentials",
          contact: "#/contact",
          aspira: "#/project/aspira",
          campusflow: "#/project/campusflow",
          supplier: "#/project/supplier",
          triageflow: "#/project/triageflow",
          rescuenet: "#/project/rescuenet",
        };
        if (routes[page]) {
          modal.close();
          location.hash = routes[page];
          return;
        }
      }
      line(cmds[cmd] || "Unknown command. Try help or open work.");
    }
    document.getElementById("term-form").onsubmit = (e) => {
      e.preventDefault();
      run(input.value);
      input.value = "";
    };
    content
      .querySelectorAll("[data-command]")
      .forEach((b) => (b.onclick = () => run(b.dataset.command)));
    modal.showModal();
    input.focus();
  }
  document.getElementById("terminal-open").onclick = terminalOpen;

  initializeScene({
    projectView: () => projectView,
    activePage: () => activePage,
    reduced: () => reduced,
  });
  initializeOpening(readRoute);
  initializeDestinations(art);
  initializeMotion();
  initializeCredentials();
  initializeSkills();
}

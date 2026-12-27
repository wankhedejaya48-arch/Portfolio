// Home destination previews and scroll navigation.
export function initializeDestinations(art) {
  const data = {
    projects: [
      "Selected work",
      "From ideas to interfaces.",
      "Explore five academic, hackathon and venture projects — their problems, approaches and contributions.",
      "Explore projects",
    ],
    skills: [
      "Technical toolkit",
      "Always learning.",
      "Explore the technologies I am learning, from C++ and problem solving to frontend development.",
      "Explore skills",
    ],
    about: [
      "Introduction",
      "The person behind the work.",
      "A student who is curious about technology and how it can make everyday experiences better.",
      "About me",
    ],
    journey: [
      "My path",
      "Learning by doing.",
      "Explore my ongoing B.Tech education, academic projects and next steps as a developer.",
      "Explore journey",
    ],
    credentials: [
      "Milestones",
      "Progress, not perfection.",
      "A dedicated place for verified certifications and achievements as my journey continues.",
      "View credentials",
    ],
    contact: [
      "Get in touch",
      "Let’s make something.",
      "Connect about learning, projects, collaboration or opportunities.",
      "Get in touch",
    ],
  };
  const preview = document.getElementById("destination-preview"),
    artBox = document.getElementById("preview-art"),
    links = [...document.querySelectorAll(".destination")];
  const sculpt=(kind,html)=>'<div class="portal-object portal-'+kind+'"><div class="portal-aura"></div><div class="portal-body">'+html+'</div></div>';
  const orbit=(mark,chips)=>sculpt("orbit",'<div class="portal-sphere"><b>'+mark+'</b><i></i><i></i></div>'+chips.map((c,i)=>'<span class="portal-chip c'+i+'">'+c+'</span>').join(""));
  const visual = {
    projects: () => sculpt("projects",art("aspira")+'<div class="portal-project-satellite">CampusFlow</div>'),
    skills: () => orbit("&lt;/&gt;",["C++","HTML","DSA","Python"]),
    about: () => sculpt("identity",'<div class="portal-sphere"><b>JW.</b><i></i><i></i></div>'),
    journey: () => sculpt("journey",'<div class="portal-step"><b>2025—2029</b><span>B.Tech IT</span></div><div class="portal-step"><b>Academic projects</b><span>Research & development</span></div><div class="portal-step"><b>Next steps</b><span>Learn · collaborate · build</span></div>'),
    credentials: () => sculpt("credentials",'<div class="portal-award a"></div><div class="portal-award b"></div><div class="portal-award main"><span>✧</span><b>18 credentials</b><small>Learning & achievements</small></div>'),
    contact: () => sculpt("contact",'<div class="portal-sphere"><b>↗</b><i></i><i></i></div>'),
  };
  function select(key) {
    if (!data[key] || (preview.dataset.preview===key && artBox.hasChildNodes())) return;
    links.forEach((a) =>
      a.classList.toggle("active", a.dataset.destination === key),
    );
    preview.dataset.preview = key;
    let [eyebrow, title, desc, label] = data[key];
    document.getElementById("preview-eyebrow").textContent = eyebrow;
    document.getElementById("preview-title").textContent = title;
    document.getElementById("preview-description").textContent = desc;
    let cta = document.getElementById("preview-link");
    cta.href = "#/" + key;
    cta.innerHTML = label + ' <span aria-hidden="true">↗</span>';
    artBox.innerHTML = visual[key]();
  }
  links.forEach((a) => {
    a.addEventListener("pointerenter", () => {
      if (matchMedia("(hover: hover)").matches) select(a.dataset.destination);
    });
    a.addEventListener("focus", () => select(a.dataset.destination));
  });
  select("projects");
  document.getElementById("hero-scroll").onclick = () =>
    document
      .getElementById("home-hub")
      .scrollIntoView({
        behavior:
          document.documentElement.dataset.motion === "off" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        block: "start",
      });
  // Both the highlighted menu and its 3D preview react to the same pointer.
  const layout=preview.closest(".destination-layout");
  const enabled=()=>document.documentElement.dataset.motion!=="off"&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  layout.addEventListener("pointermove",e=>{if(!enabled()||e.pointerType==="touch")return;const r=layout.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;preview.style.setProperty("--px",x*24+"deg");preview.style.setProperty("--py",-y*20+"deg");preview.style.setProperty("--light-x",(x+.5)*100+"%");preview.style.setProperty("--light-y",(y+.5)*100+"%");const card=e.target.closest(".destination");if(card){const c=card.getBoundingClientRect();card.style.setProperty("--spot-x",(e.clientX-c.left)/c.width*100+"%");card.style.setProperty("--spot-y",(e.clientY-c.top)/c.height*100+"%");}});
  layout.addEventListener("pointerleave",()=>{preview.style.removeProperty("--px");preview.style.removeProperty("--py");preview.style.removeProperty("--light-x");preview.style.removeProperty("--light-y");});
}

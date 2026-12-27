// Small, motion-preference-aware polish. No network or animation libraries needed.
export function initializeMotion() {
  const enabled = () =>
    document.documentElement.dataset.motion !== "off" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scheduled = false;
  const art = document.querySelector(".identity-art");
  const stack = document.querySelector(".identity-stack");
  function update() {
    scheduled = false;
    if (!art || !stack) return;
    const box = art.getBoundingClientRect();
    const inView = box.top < innerHeight && box.bottom > 0;
    const offset =
      enabled() && inView
        ? Math.max(
            -1,
            Math.min(
              1,
              (box.top + box.height / 2 - innerHeight / 2) / (innerHeight / 2),
            ),
          )
        : 0;
    art.style.setProperty("--identity-tilt", (offset * 8).toFixed(2) + "deg");
    stack.style.setProperty("--float-scroll", (offset * 23).toFixed(2) + "px");
  }
  function requestUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  window.addEventListener("hashchange", requestUpdate);
  window.addEventListener("jaya-motion-change", requestUpdate);
  const journeyPath=document.getElementById("journey-path"),journeyFill=document.getElementById("journey-fill");
  function updateJourney(){
    if(!journeyPath||!journeyFill||journeyPath.closest("[hidden]"))return;
    const r=journeyPath.getBoundingClientRect();
    const ratio=Math.max(0,Math.min(1,(innerHeight*.62-r.top)/Math.max(1,r.height)));
    journeyFill.style.height=(enabled()?ratio*100:100)+"%";
  }
  window.addEventListener("scroll",updateJourney,{passive:true});
  window.addEventListener("hashchange",()=>requestAnimationFrame(updateJourney));
  window.addEventListener("jaya-motion-change",updateJourney);
  updateJourney();
  requestUpdate();
  if (matchMedia("(pointer:fine)").matches) {
    document
      .querySelectorAll(".hero .btn.primary, .home-outro .btn.primary, .contact-links .btn")
      .forEach((button) => {
        function clear() {
          button.style.removeProperty("--mag-x");
          button.style.removeProperty("--mag-y");
        }
        button.addEventListener("pointermove", (event) => {
          if (!enabled()) return clear();
          const r = button.getBoundingClientRect();
          button.style.setProperty(
            "--mag-x",
            Math.max(
              -8,
              Math.min(8, (event.clientX - r.left - r.width / 2) * 0.1),
            ) + "px",
          );
          button.style.setProperty(
            "--mag-y",
            Math.max(
              -5,
              Math.min(5, (event.clientY - r.top - r.height / 2) * 0.15),
            ) + "px",
          );
        });
        button.addEventListener("pointerleave", clear);
        button.addEventListener("blur", clear);
      });
    const halo=document.createElement("div"),dot=document.createElement("div"),ring=document.createElement("div");
    halo.className="cursor-halo";dot.className="cursor-dot";ring.className="cursor-ring";
    for(const e of [halo,dot,ring]){e.setAttribute("aria-hidden","true");document.body.append(e);}
    let px=0,py=0,rx=0,ry=0,visible=false,raf=0;
    const hide=()=>{visible=false;for(const e of [halo,dot,ring])e.classList.remove("visible");document.documentElement.classList.remove("cursor-live");cancelAnimationFrame(raf);raf=0;};
    function follow(){raf=0;rx+=(px-rx)*.24;ry+=(py-ry)*.24;ring.style.transform="translate("+rx+"px,"+ry+"px)";if(visible&&Math.abs(px-rx)+Math.abs(py-ry)>.2)raf=requestAnimationFrame(follow);}
    window.addEventListener("pointermove",e=>{if(!enabled()||e.pointerType!=="mouse"||e.target.closest("dialog,input,textarea,select,[contenteditable],#opening,canvas,.galaxy-stage,.credential-stage")){hide();return;}px=e.clientX;py=e.clientY;if(!visible){rx=px;ry=py;visible=true;}for(const n of [halo,dot])n.style.transform="translate("+px+"px,"+py+"px)";const action=e.target.closest("a,button,summary,[role=button]");ring.classList.toggle("action",!!action);for(const n of [halo,dot,ring])n.classList.add("visible");document.documentElement.classList.add("cursor-live");if(!raf)raf=requestAnimationFrame(follow);},{passive:true});
    window.addEventListener("pointerdown",()=>ring.classList.add("pressed"),{passive:true});window.addEventListener("pointerup",()=>ring.classList.remove("pressed"),{passive:true});
    document.addEventListener("mouseleave",hide);window.addEventListener("blur",hide);window.addEventListener("hashchange",hide);window.addEventListener("jaya-motion-change",hide);
    const eclipse=document.getElementById("theme-toggle");eclipse?.addEventListener("pointermove",e=>{if(!enabled())return;const r=eclipse.getBoundingClientRect();eclipse.style.setProperty("--eclipse-x",((e.clientX-r.left)/r.width-.5)*40+"deg");eclipse.style.setProperty("--eclipse-y",(.5-(e.clientY-r.top)/r.height)*35+"deg");});eclipse?.addEventListener("pointerleave",()=>{eclipse.style.removeProperty("--eclipse-x");eclipse.style.removeProperty("--eclipse-y");});
    for(const [container,shape,x,y] of [
      [document.querySelector(".home-outro"),document.querySelector(".sculpture-shape"),"--outro-x","--outro-y"],
      [document.querySelector(".contact-grid"),document.querySelector(".contact-orb"),"--orb-x","--orb-y"]
    ]){
      if(!container||!shape)continue;
      container.addEventListener("pointermove",e=>{if(!enabled())return;const r=container.getBoundingClientRect();shape.style.setProperty(x,((.5-(e.clientY-r.top)/r.height)*25)+"deg");shape.style.setProperty(y,(((e.clientX-r.left)/r.width-.5)*30)+"deg");});
      container.addEventListener("pointerleave",()=>{shape.style.removeProperty(x);shape.style.removeProperty(y);});
    }

  }
}

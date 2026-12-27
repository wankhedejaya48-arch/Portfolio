import { credentials } from "../data/credentials.js";
const asset = path => import.meta.env.BASE_URL + path;
function node(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function image(item, full = false) {
  const el = node("img", "", full ? "credential-full" : "");
  el.src = asset(item.image); el.alt = item.title;
  if (!full) el.loading = "lazy";
  return el;
}
export function showCredential(container, item) {
  const gallery=node("div","","certificate-reveal"),head=node("div","","certificate-heading"),frame=node("div","","certificate-frame");
  head.append(node("div",item.category,"kicker"),node("h2",item.title),node("p",[item.issuer,item.date].filter(Boolean).join(" · ")));
  frame.append(image(item,true),node("i","","certificate-shine"));
  gallery.append(head,frame);container.replaceChildren(gallery);
  const reduce=()=>document.documentElement.dataset.motion==="off"||matchMedia("(prefers-reduced-motion: reduce)").matches;
  frame.addEventListener("pointermove",e=>{if(reduce()||e.pointerType==="touch")return;const r=frame.getBoundingClientRect();frame.style.setProperty("--doc-x",((e.clientX-r.left)/r.width-.5)*9+"deg");frame.style.setProperty("--doc-y",(.5-(e.clientY-r.top)/r.height)*7+"deg");frame.style.setProperty("--doc-light",(e.clientX-r.left)/r.width*100+"%");});
  frame.addEventListener("pointerleave",()=>{frame.style.removeProperty("--doc-x");frame.style.removeProperty("--doc-y");});
  if(item.description) container.append(node("p",item.description));
  const actions=node("div","","actions");
  const open=node("a","Open full-size document ↗","btn");open.href=asset(item.image);open.target="_blank";open.rel="noopener noreferrer";actions.append(open);
  if(item.verifyUrl){const verify=node("a","View issuer verification ↗","btn primary");verify.href=item.verifyUrl;verify.target="_blank";verify.rel="noopener noreferrer";actions.append(verify);}
  container.append(actions);
}
export function showCredentials(container, kind) {
  const items=credentials.filter(c=>kind==="certs"? !["Experience","Achievement"].includes(c.category):c.category===(kind==="internship"?"Experience":"Achievement"));
  if(items.length===1){showCredential(container,items[0]);return;}
  container.replaceChildren(node("h2",kind==="certs"?"Course certificates":"Milestones"));
  const grid=node("div","","credential-gallery");items.forEach(item=>grid.append(card(item,()=>showCredential(container,item))));container.append(grid);
}
function card(item, action){
  const button=node("button","","credential-preview credential-card");button.type="button";
  const imgBox=node("div","","credential-thumb");imgBox.append(image(item));button.append(imgBox);
  const body=node("div","","credential-body");body.append(node("small",item.category,"credential-category"),node("strong",item.title),node("small",item.issuer),node("small",item.date||"Completion certificate"),node("span","View certificate ↗","credential-link"));
  button.append(body);button.addEventListener("click",action);return button;
}
export function initializeCredentials(){
  const grid=document.getElementById("credential-grid"), stage=document.getElementById("credential-stage"), search=document.getElementById("credential-search"),count=document.getElementById("credential-count"),modal=document.getElementById("modal"),content=document.getElementById("modal-content");
  const prev=document.getElementById("credential-prev"),next=document.getElementById("credential-next"),progress=document.getElementById("credential-progress");
  let category="All", items=credentials, selected=0, start=null, suppressClick=false;
  const icons={"Programming":"</>","AI":"✳","Data":"▥","Networking":"◎","Professional development":"✧","Experience":"✦","Achievement":"✶"};
  const hues={"Programming":"#b69aff","AI":"#8aceff","Data":"#ef9ce0","Networking":"#9eb6ff","Professional development":"#efc794","Experience":"#b9e0ff","Achievement":"#e8baff"};
  const enabled=()=>document.documentElement.dataset.motion!=="off"&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  function open(item){showCredential(content,item);modal.style.setProperty("--cert-color",hues[item.category]||"#b69aff");modal.showModal();}
  function redraw(){
    const n=items.length;
    grid.classList.toggle("empty",!n);
    if(!n){count.textContent="No matches";progress.style.width="0%";prev.disabled=next.disabled=true;return;}
    count.textContent=(selected+1)+" / "+n+(n===1?" credential":" credentials");
    progress.style.width=(selected+1)/n*100+"%";
    prev.disabled=next.disabled=n<2;
    const spacing=Math.min(306, stage.clientWidth*.34);
    stage.style.setProperty("--cert-color",hues[items[selected].category]||"#b69aff");
    [...grid.children].forEach((b,i)=>{
      let d=i-selected;if(d>n/2)d-=n;if(d< -n/2)d+=n;
      const a=Math.abs(d);
      b.style.setProperty("--cx",d*spacing+"px");
      b.style.setProperty("--cz",(-a*140)+"px");
      b.style.setProperty("--cr",(-Math.sign(d)*Math.min(a*33,62))+"deg");
      b.style.zIndex=String(20-a);
      b.style.opacity=a>2?"0":a===0?"1":a===1?".96":".62";
      b.style.visibility=a>2?"hidden":"visible";
      b.style.pointerEvents=a>2?"none":"auto";
      b.classList.toggle("selected",i===selected);
      b.setAttribute("aria-pressed",String(i===selected));
      b.tabIndex=i===selected?0:-1;
    });
  }
  function build(){
    const q=search.value.trim().toLowerCase();
    items=credentials.filter(c=>(category==="All"||c.category===category)&&[c.title,c.issuer,c.category,c.date].join(" ").toLowerCase().includes(q));
    selected=0;grid.replaceChildren();
    for(const [i,item] of items.entries()){
      const b=node("button","","credential-orbit-card");b.type="button";b.style.setProperty("--card-color",hues[item.category]||"#b69aff");
      const mark=node("span",icons[item.category]||"✧","credential-mark");mark.setAttribute("aria-hidden","true");
      b.append(mark,node("small",item.category,"credential-category"),node("strong",item.title,"credential-title"),node("span",item.issuer,"credential-issuer"),node("span",item.date||"Completion certificate","credential-date"),node("span","View certificate ↗","credential-open"));
      b.addEventListener("click",()=>{if(suppressClick)return;if(selected===i)open(item);else{selected=i;redraw();b.focus({preventScroll:true});}});
      grid.append(b);
    }
    if(!items.length)grid.append(node("p","No matching credentials. Try another search.","credential-empty"));
    redraw();
  }
  function move(step){if(items.length){const hadFocus=grid.contains(document.activeElement);selected=(selected+step+items.length)%items.length;redraw();if(hadFocus)grid.children[selected]?.focus({preventScroll:true});}}
  document.querySelectorAll("[data-credential-filter]").forEach(b=>b.addEventListener("click",()=>{
    category=b.dataset.credentialFilter;
    document.querySelectorAll("[data-credential-filter]").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b));});build();
  }));
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);
  search.addEventListener("input",build);
  stage.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}});
  stage.addEventListener("pointermove",e=>{if(!enabled()||e.pointerType==="touch")return;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;stage.style.setProperty("--cx-tilt",x*27+"deg");stage.style.setProperty("--cy-tilt",-y*21+"deg");stage.style.setProperty("--stage-x",(x+.5)*100+"%");stage.style.setProperty("--stage-y",(y+.5)*100+"%");if(start){const dx=Math.max(-150,Math.min(150,e.clientX-start.x));grid.style.setProperty("--drag-x",dx+"px");}});
  function resetStage(){grid.style.removeProperty("--drag-x");stage.style.removeProperty("--cx-tilt");stage.style.removeProperty("--cy-tilt");}
  stage.addEventListener("pointerleave",()=>{if(!start)resetStage();});
  stage.addEventListener("pointerdown",e=>{if(e.button!==0)return;start={x:e.clientX,y:e.clientY};suppressClick=false;});
  window.addEventListener("pointerup",e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;resetStage();if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){suppressClick=true;move(dx<0?1:-1);setTimeout(()=>suppressClick=false,250);}});
  stage.addEventListener("pointercancel",()=>{start=null;resetStage();});
  if("ResizeObserver" in window)new ResizeObserver(redraw).observe(stage);
  window.addEventListener("hashchange",()=>requestAnimationFrame(redraw));
  build();
}

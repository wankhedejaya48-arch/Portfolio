import {skillGroups} from "../data/skills.js";
import {credentials} from "../data/credentials.js";
import {projects} from "../data/projects.js";
import {showCredential} from "./credentials.js";
export function initializeSkills(){
  const stage=document.getElementById("galaxy-stage"), canvas=document.getElementById("galaxy-lines"), ctx=canvas.getContext("2d"),nodes=document.getElementById("galaxy-nodes"),choices=document.getElementById("skill-choices"),pause=document.getElementById("galaxy-pause"),detail=document.getElementById("skill-detail");
  let group=0,selected=0,angle=-.85,paused=false,down=null,suppress=false,last=0,frame=0;
  const motion=()=>document.documentElement.dataset.motion!=="off"&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  const list=()=>skillGroups[group].items;
  function select(i){
    selected=i;const s=list()[i];
    for(const [id,value] of Object.entries({icon:s.mark,name:s.name,state:s.state,desc:s.description}))document.getElementById("skill-"+id).textContent=value;
    document.getElementById("skill-icon").style.setProperty("--skill-color",s.color);
    const tags=document.getElementById("skill-tags");tags.replaceChildren(...s.tags.map(t=>{const e=document.createElement("span");e.className="tag";e.textContent=t;return e;}));
    const ev=document.getElementById("skill-evidence");ev.replaceChildren();
    if(s.projectIds.length||s.credentialIds.length){
      const title=document.createElement("h4");title.textContent="Related work & learning";ev.append(title);
      for(const id of s.projectIds){if(!projects[id])continue;const a=document.createElement("a");a.className="evidence-link";a.href="#/project/"+id;a.textContent=projects[id].name+" ↗";ev.append(a);}
      for(const id of s.credentialIds){const item=credentials.find(x=>x.id===id);if(!item)continue;const b=document.createElement("button");b.type="button";b.className="evidence-link";b.textContent=item.title+" ↗";b.onclick=()=>{showCredential(document.getElementById("modal-content"),item);document.getElementById("modal").showModal();};ev.append(b);}
    }else{const p=document.createElement("p");p.className="skill-note";p.textContent="Part of my ongoing foundational learning.";ev.append(p);}
    [...nodes.children,...choices.children].forEach(b=>{const active=Number(b.dataset.index)===selected;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});
    if(motion())detail.animate([{opacity:.55,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:220});
    draw();
  }
  function build(){
    nodes.replaceChildren();choices.replaceChildren();
    for(const [i,s] of list().entries()){
      const b=document.createElement("button");b.type="button";b.className="galaxy-node";b.dataset.index=i;b.style.setProperty("--skill-color",s.color);b.setAttribute("aria-label",s.name);
      const mark=document.createElement("strong");mark.textContent=s.mark;const title=document.createElement("small");title.textContent=s.name;b.append(mark,title);
      b.onclick=()=>{if(!suppress){paused=true;syncPause();select(i);}};nodes.append(b);
      const chip=document.createElement("button");chip.className="skill-choice";chip.type="button";chip.textContent=s.name;chip.dataset.index=i;chip.onclick=()=>{paused=true;syncPause();select(i);};choices.append(chip);
    }
    angle=-.85;select(Math.min(group===0?1:0,list().length-1));
  }
  function draw(){
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    const cx=w*.5,cy=h*.49,rx=Math.max(64,w*.35),ry=Math.max(62,h*.32);
    if(ctx){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const light=document.documentElement.dataset.theme==="light";ctx.lineWidth=1;ctx.strokeStyle=light?"#a695d24f":"#a28bee40";ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,-.18,0,Math.PI*2);ctx.stroke();}
    [...nodes.children].forEach((b,i)=>{
      const t=angle+i/list().length*Math.PI*2, x=Math.cos(t)*rx, y=Math.sin(t)*ry, z=Math.sin(t);
      const px=cx+x*Math.cos(-.18)-y*Math.sin(-.18),py=cy+x*Math.sin(-.18)+y*Math.cos(-.18);
      const scale=.87+(z+1)*.105;
      b.style.left=px+"px";b.style.top=py+"px";b.style.transform="translate(-50%,-50%) scale("+scale+")";b.style.zIndex=String(i===selected?25:Math.round(8+z*5));b.style.opacity=i===selected?"1":String(.78+(z+1)*.11);
      if(ctx){ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,py);ctx.strokeStyle=i===selected?"#ae92f1b0":"#9d89d82a";ctx.stroke();}
    });
  }
  function syncPause(){pause.textContent=paused||!motion()?"Play":"Pause";pause.setAttribute("aria-pressed",String(paused||!motion()));pause.disabled=!motion();}
  function adjust(step){paused=true;angle+=step;syncPause();draw();}
  function tick(t){frame=requestAnimationFrame(tick);if(!last)last=t;const dt=Math.min(50,t-last);last=t;if(!document.getElementById("skills").hidden&&!paused&&motion()&&!down&&!stage.matches(":focus-within")){angle+=dt*.00015;draw();}}
  pause.onclick=()=>{paused=!paused;syncPause();};
  document.getElementById("galaxy-left").onclick=()=>adjust(-.48);document.getElementById("galaxy-right").onclick=()=>adjust(.48);
  stage.addEventListener("pointerdown",e=>{if(e.button===0){down={x:e.clientX,y:e.clientY,angle};suppress=false;}});
  window.addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-down.x;if(Math.abs(dx)>5){suppress=true;paused=true;syncPause();angle=down.angle+dx*.009;draw();}});
  window.addEventListener("pointerup",()=>{down=null;if(suppress)setTimeout(()=>suppress=false,200);});
  window.addEventListener("pointercancel",()=>down=null);
  stage.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();adjust(e.key==="ArrowLeft"?-.48:.48);}});
  document.querySelectorAll("[data-skill-group]").forEach(b=>b.onclick=()=>{group=Number(b.dataset.skillGroup);document.querySelectorAll("[data-skill-group]").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b));});build();});
  document.querySelectorAll("[data-skill-jump]").forEach(b=>b.onclick=()=>{const g=skillGroups.findIndex(x=>x.items.some(s=>s.id===b.dataset.skillJump));if(g<0)return;group=g;document.querySelectorAll("[data-skill-group]").forEach(x=>{const active=Number(x.dataset.skillGroup)===g;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active));});build();paused=true;syncPause();select(list().findIndex(s=>s.id===b.dataset.skillJump));});
  window.addEventListener("jaya-motion-change",()=>{syncPause();draw();});window.addEventListener("hashchange",()=>requestAnimationFrame(draw));
  if("ResizeObserver" in window)new ResizeObserver(draw).observe(stage);
  window.addEventListener("jaya-theme-change",draw);build();syncPause();frame=requestAnimationFrame(tick);
}

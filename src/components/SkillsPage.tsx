import { skillGroups } from "../data/skills.js";
export function SkillsPage(){
  return <section hidden data-page="skills" id="skills" className="section skills-galaxy">
    <div className="wrap">
      <div className="page-crumb"><a href="#/home">Home</a><span>/</span><span>Skills</span></div>
      <div className="section-head reveal"><div><div className="kicker">Technical toolkit</div><h2>Skills in <span>motion.</span></h2></div><p>Explore my evolving toolkit. Each skill connects to what I’m learning, building or studying.</p></div>
      <div className="skill-shortcuts reveal" aria-label="Highlighted skills"><button type="button" data-skill-jump="html"><strong>HTML</strong><span>Web foundations ↗</span></button><button type="button" data-skill-jump="visualization"><strong>Data Visualization</strong><span>Course foundations ↗</span></button></div>
      <div className="skill-category-tabs work-filters reveal" role="group" aria-label="Skill categories">{skillGroups.map((g,i)=><button key={g.name} className={"filter "+(i===0?"active":"")} data-skill-group={i} aria-pressed={i===0}>{g.name}</button>)}</div>
      <div className="galaxy-layout reveal">
        <div className="galaxy-shell">
          <div id="galaxy-stage" className="galaxy-stage" tabIndex={0} aria-label="3D skill galaxy. Drag or use left and right arrows to rotate. Select a skill to view evidence.">
            <div className="galaxy-light" aria-hidden="true"/><canvas id="galaxy-lines" aria-hidden="true"/>
            <div className="galaxy-core" aria-hidden="true"><span>JW.</span><small>TOOLKIT</small></div><div id="galaxy-nodes"/>
          </div>
          <div className="galaxy-tools"><span>Drag to rotate · Select a skill</span><div><button className="round-control" id="galaxy-left" aria-label="Rotate skills left">‹</button><button className="round-control galaxy-play" id="galaxy-pause" aria-pressed="false">Pause</button><button className="round-control" id="galaxy-right" aria-label="Rotate skills right">›</button></div></div>
          <div id="skill-choices" className="skill-choices" aria-label="Choose skill"/>
        </div>
        <div className="skill-detail" id="skill-detail" aria-live="polite">
          <div className="skill-detail-icon" id="skill-icon"/><div className="skill-state" id="skill-state"/><h3 id="skill-name"/><p id="skill-desc"/><div className="tags" id="skill-tags"/>
          <div id="skill-evidence" className="skill-evidence"/>
        </div>
      </div>
      <div className="learning reveal"><strong className="accent">Currently learning</strong><p>C++ and data structures, strengthening independent problem solving and preparing for advanced data structures and Java.</p></div>
      <div className="skill-level-key reveal"><h3>How I describe my skills</h3><div><strong>Foundations</strong><p>Basic knowledge and practice.</p></div><div><strong>Course foundations</strong><p>Learning supported by course completions.</p></div><div><strong>Project exposure</strong><p>Hands-on experience using a technology in projects.</p></div><div><strong>Currently learning</strong><p>Active work in progress, not an expertise claim.</p></div></div>
    </div>
  </section>
}

const milestones = [
  {date:"2023",title:"Class X",place:"Purushottamdas Bagla Convent, Chimur",symbol:"✦",description:"Completed secondary education, establishing the foundation for further studies.",more:"My journey into science and technology began with the knowledge and habits developed during school."},
  {date:"2025",title:"Class XII",place:"Disha Science, Commerce and Arts Junior College, Warora",symbol:"◇",description:"Completed higher secondary education before pursuing engineering.",more:"This stage led to the decision to study Information Technology."},
  {date:"2025–2029 · Ongoing",title:"B.Tech Information Technology",place:"MIT Academy of Engineering, Alandi, Pune",symbol:"</>",description:"Second year · Building foundations in programming, data structures, computer graphics and data communication.",more:"Applying classroom concepts through academic projects, collaborative development and research.",href:"#/projects",link:"Explore academic projects"},
  {date:"2026",title:"Research & project development",place:"Academic and entrepreneurship projects",symbol:"✧",description:"Aspira research and documentation, CampusFlow frontend development, and Supplier Sathi venture planning.",more:"From understanding problems and reviewing existing approaches to translating ideas into working interfaces with a team.",href:"#/projects",link:"Explore project case studies"},
  {date:"Jun–Aug 2026",title:"Virtual internship in AI",place:"Cisco Networking Academy · AICTE",symbol:"✳",description:"Completed the virtual internship program in Artificial Intelligence.",more:"A structured learning experience in AI. The completion certificate documents the internship.",dialog:"internship",link:"View internship certificate"},
  {date:"Hackathons & participation",title:"Learning through collaboration",place:"Agentic AI Hackathon · Meet India Hackathon · SIP",symbol:"↗",description:"Participated in collaborative technical challenges and project activities.",more:"Explore the TriageFlow AI and RescueNet prototype case studies. Individual contributions are not claimed beyond confirmed details.",href:"#/projects",link:"Explore hackathon projects"},
  {date:"Next chapter",title:"Growing as a developer",place:"C++ · DSA · Software development",symbol:"✶",description:"Strengthen independent programming and problem solving, explore software and IT internship opportunities.",more:"Continue applying fundamentals to projects, collaborating with others and developing practical skills.",href:"#/skills",link:"Explore my current skills"},
];
export function JourneyPage(){
  return <section hidden data-page="journey" id="journey" className="section">
    <div className="wrap">
      <div className="page-crumb"><a href="#/home">Home</a><span>/</span><span>Journey</span></div>
      <div className="section-head reveal"><div><div className="kicker">Education &amp; experience</div><h2>My <span>journey.</span></h2></div><p>From school foundations to engineering, hands-on projects, collaboration and a world of continuous learning.</p></div>
      <div className="journey-overview reveal"><div><small>Education</small><strong>B.Tech IT</strong><span>2025–2029</span></div><div><small>Experience</small><strong>AI internship</strong><span>June–August 2026</span></div><div><small>Current focus</small><strong>Learning by building</strong><span>Projects &amp; problem solving</span></div></div>
      <div className="journey-path" id="journey-path">
        <div className="journey-rail" aria-hidden="true"><i id="journey-fill"/></div>
        {milestones.map((m,i)=><article className={"journey-milestone reveal "+(i%2?"milestone-right":"milestone-left")} key={m.title}>
          <div className="milestone-node" aria-hidden="true"><span>{m.symbol}</span></div>
          <details className="milestone-card" open={i===2}>
            <summary><span className="milestone-date">{m.date}</span><h3>{m.title}</h3><p>{m.place}</p><span className="milestone-expand" aria-hidden="true">+</span></summary>
            <div className="milestone-content"><p>{m.description}</p><p>{m.more}</p>{m.href&&<a className="btn" href={m.href}>{m.link}</a>}{m.dialog&&<button className="btn" data-dialog={m.dialog}>{m.link}</button>}</div>
          </details>
        </article>)}
      </div>
      <div className="journey-close reveal"><h3>Always a work in progress.</h3><p>See the courses and achievements that accompany this journey.</p><a className="btn primary" href="#/credentials">Browse credentials</a></div>
    </div>
  </section>;
}

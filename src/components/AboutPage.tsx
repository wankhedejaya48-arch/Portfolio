export function AboutPage() {
  return (
    <section hidden data-page="about" id="about" className="section">
      <div className="wrap">
        <div className="page-crumb">
          <a href="#/home">{"Home"}</a>
          <span>{"/"}</span>
          <span>{"About me"}</span>
        </div>
        <div className="section-head reveal">
          <div>
            <div className="kicker">{"About"}</div>
            <h2>
              {"Curious by nature."}
              <br />
              <span>{"Driven by learning."}</span>
            </h2>
          </div>
        </div>
        <div className="about-grid reveal">
          <div>
            <p className="about-text">
              {
                "I’m Jaya — an IT student on a journey from understanding the fundamentals to creating "
              }
              <em>{"meaningful digital experiences."}</em>
            </p>
            <p className="about-sub">
              {
                "I enjoy exploring how software can solve everyday problems. My current focus is strengthening my programming logic, understanding data structures, and turning ideas into projects I can explain, improve and share."
              }
            </p>
            <button className="terminal-trigger" id="terminal-open">
              <span className="terminal-mini" aria-hidden="true">
                {">_"}
              </span>
              <span>{"Explore my portfolio with a terminal"}</span>
            </button>
          </div>
          <div className="about-facts">
            <div className="about-identity"><div className="identity-sphere" aria-hidden="true"><span>JW.</span></div><div><h3>Jaya Wankhede</h3><p>Second-year IT student · MITAOE</p></div></div>
            <div className="fact">
              <span>{"Degree"}</span>
              <strong>{"B.Tech — Information Technology"}</strong>
            </div>
            <div className="fact">
              <span>{"Institution"}</span>
              <strong>{"MIT Academy of Engineering"}</strong>
            </div>
            <div className="fact">
              <span>{"Location"}</span>
              <strong>{"Pune, Maharashtra"}</strong>
            </div>
            <div className="fact"><span>Languages</span><strong>English · Hindi · Marathi</strong></div>
            <div className="fact"><span>Strengths</span><strong>Teamwork · Research · Documentation</strong></div>
            <div className="fact">
              <span>{"Current focus"}</span>
              <strong>{"C++ · DSA · Web development"}</strong>
            </div>
          </div>
        </div>
        <div className="about-path reveal"><h3>What I’m building toward.</h3><div className="about-path-grid"><a href="#/skills"><h4>Stronger foundations</h4><p>Programming logic, C++ and data structures.</p></a><a href="#/projects"><h4>Practical problem solving</h4><p>Explore academic projects, prototypes and team contributions.</p></a><a href="#/journey"><h4>Continuous learning</h4><p>Follow my education, internship and learning milestones.</p></a></div></div>
      </div>
    </section>
  );
}

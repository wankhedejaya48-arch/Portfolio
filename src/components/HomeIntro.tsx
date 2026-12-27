export function HomeIntro() {
  return (
    <section className="home-hub" id="home-hub">
      <div className="home-intro">
        <div className="wrap intro-layout reveal">
          <div className="home-story">
            <div className="kicker">{"A little about me"}</div>
            <h2>
              {"Curiosity."}
              <br />
              {"Code."}
              <br />
              <span>{"Creation."}</span>
            </h2>
            <p>
              {
                "I'm Jaya, a second-year Information Technology student exploring the space between technology, creativity and everyday problems. I’m learning by building, one project at a time."
              }
            </p>
            <a className="story-link" href="#/about">
              {"Get to know me "}
              <span aria-hidden="true">{"↗"}</span>
            </a>
          </div>
          <div
            className="identity-art"
            aria-label="My interests: problem solving, frontend development and building projects"
          >
            <div className="identity-glow" />
            <div className="identity-orbit one" />
            <div className="identity-orbit two" />
            <div className="identity-orbit three" />
            <div className="identity-stack" aria-hidden="true">
              <div className="identity-layer layer-back">
                <span>{"BUILD"}</span>
                <b>{"↗"}</b>
              </div>
              <div className="identity-layer layer-mid">
                <span>{"DESIGN"}</span>
                <b>{"◇"}</b>
              </div>
              <div className="identity-layer layer-front">
                <span>{"THINK"}</span>
                <b>{"</>"}</b>
              </div>
            </div>
            <div className="identity-caption">
              <span>{"Currently exploring"}</span>
              <strong>{"C++ · DSA · Web development"}</strong>
            </div>
          </div>
        </div>
      </div>
      <div className="home-explore">
        <div className="wrap">
          <div className="explore-heading reveal">
            <div>
              <div className="kicker">{"Explore my portfolio"}</div>
              <h2>
                {"More than"}
                <br />
                <span>{"meets the eye."}</span>
              </h2>
            </div>
            <p>
              {
                "Choose a destination. Each opens its own space, with the details that matter."
              }
            </p>
          </div>
          <div className="destination-layout reveal" id="destinations">
            <div
              className="destination-list"
              aria-label="Portfolio destinations"
            >
              <a
                className="destination active"
                href="#/projects"
                data-destination="projects"
              >
                <span className="dest-name">{"Projects"}</span>
                <span className="dest-arrow" aria-hidden="true">
                  {"↗"}
                </span>
                <small>{"Ideas put into practice"}</small>
              </a>
              <a
                className="destination"
                href="#/skills"
                data-destination="skills"
              >
                <span className="dest-name">{"Skills"}</span>
                <span className="dest-arrow" aria-hidden="true">
                  {"↗"}
                </span>
                <small>{"My evolving toolkit"}</small>
              </a>
              <a
                className="destination"
                href="#/about"
                data-destination="about"
              >
                <span className="dest-name">{"About"}</span>
                <span className="dest-arrow" aria-hidden="true">
                  {"↗"}
                </span>
                <small>{"The person behind the work"}</small>
              </a>
              <a
                className="destination"
                href="#/journey"
                data-destination="journey"
              >
                <span className="dest-name">{"Journey"}</span>
                <span className="dest-arrow" aria-hidden="true">
                  {"↗"}
                </span>
                <small>{"Education and experience"}</small>
              </a>
              <a
                className="destination"
                href="#/credentials"
                data-destination="credentials"
              >
                <span className="dest-name">{"Credentials"}</span>
                <span className="dest-arrow" aria-hidden="true">
                  {"↗"}
                </span>
                <small>{"Certifications and achievements"}</small>
              </a>
              <a
                className="destination"
                href="#/contact"
                data-destination="contact"
              >
                <span className="dest-name">{"Contact"}</span>
                <span className="dest-arrow" aria-hidden="true">
                  {"↗"}
                </span>
                <small>{"Start a conversation"}</small>
              </a>
            </div>
            <div
              className="destination-preview"
              id="destination-preview"
              data-preview="projects"
            >
              <div
                className="preview-art"
                id="preview-art"
                aria-hidden="true"
              />
              <div className="preview-info">
                <span className="preview-eyebrow" id="preview-eyebrow">
                  {"Selected work"}
                </span>
                <h3 id="preview-title">{"From ideas to interfaces."}</h3>
                <p id="preview-description">
                  {
                    "Explore five academic, hackathon and venture projects — their problems, approaches and contributions."
                  }
                </p>
                <a className="preview-link" id="preview-link" href="#/projects">
                  {"Explore projects "}
                  <span aria-hidden="true">{"↗"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="home-outro">
        <div className="wrap outro-layout reveal">
          <div className="outro-sculpture" aria-hidden="true"><div className="sculpture-shape"><i/><i/><i/><i/><i/></div></div>
          <div>
            <div className="kicker">{"Let’s connect"}</div>
            <h2>
              {"Let’s create"}
              <br />
              <span>{"what’s next."}</span>
            </h2>
          </div>
          <div>
            <p>
              {
                "I'm interested in opportunities to learn, collaborate and create."
              }
            </p>
            <div className="actions">
              <a href="#/contact" className="btn primary">
                {"Get in touch ↗"}
              </a>
              <button type="button" className="btn" data-dialog="resume">
                {"View resume"}
              </button>
            </div>
            <button className="replay-intro" id="replay-intro">
              {"Replay opening "}
              <span aria-hidden="true">{"↻"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

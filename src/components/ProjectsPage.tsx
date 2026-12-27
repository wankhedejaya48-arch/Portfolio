import { projects } from "../data/projects.js";

export function ProjectsPage() {
  return (
    <section hidden data-page="work" id="work" className="section work">
      <div className="wrap">
        <div className="page-crumb">
          <a href="#/home">{"Home"}</a>
          <span>{"/"}</span>
          <span>{"Projects"}</span>
        </div>
        <div className="section-head reveal">
          <div>
            <div className="kicker">{"Selected work"}</div>
            <h2>
              {"My "}
              <span>{"projects."}</span>
            </h2>
          </div>
          <p>
            {
              "Academic projects, hackathon prototypes and venture concepts that reflect what I’m learning and building."
            }
          </p>
        </div>
        <div className="work-toolbar reveal">
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects"
          >
            <button
              className="filter active"
              data-filter="all"
              aria-pressed="true"
            >
              {"All projects"}
            </button>
            <button
              className="filter"
              data-filter="academic"
              aria-pressed="false"
            >
              {"Academic"}
            </button>
            <button className="filter" data-filter="hackathon" aria-pressed="false">Hackathons</button>
            <button
              className="filter"
              data-filter="concept"
              aria-pressed="false"
            >
              {"Venture concept"}
            </button>
          </div>
          <div
            className="view-options"
            role="group"
            aria-label="Project display mode"
          >
            <button
              className="view-option"
              data-view="showcase"
              aria-pressed="false"
            >
              {"Showcase"}
            </button>
            <button
              className="view-option active"
              data-view="grid"
              aria-pressed="true"
            >
              {"Zigzag"}
            </button>
          </div>
        </div>
        <div className="showcase reveal" id="showcase" hidden>
          <div
            className="showcase-stage"
            id="showcase-stage"
            tabIndex={0}
            aria-label="Project showcase. Use left and right arrows to browse."
            aria-live="polite"
          />
          <div className="showcase-footer">
            <div
              className="showcase-tabs"
              id="showcase-tabs"
              aria-label="Choose a project"
            />
            <div className="showcase-arrows">
              <button id="show-prev" aria-label="Previous project">
                {"‹"}
              </button>
              <span id="show-position" />
              <button id="show-next" aria-label="Next project">
                {"›"}
              </button>
            </div>
          </div>
        </div>
        <div className="work-grid" id="work-grid">
          {Object.entries(projects).map(([id, project], index) => (
            <article
              key={id}
              className={`project wide ${index % 2 ? "project-reverse " : ""}reveal`}
              data-project={id}
              data-type={project.category}
            >
              <div className={`project-art ${project.art}`} data-art={id} />
              <div className="project-info">
                <div className="meta">{project.cardMeta}</div>
                <h3>{project.name}</h3>
                <p>{project.cardDescription}</p>
                <div className="tags">
                  {project.cardTags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <a className="project-link" href={`#/project/${id}`}>
                  Explore project
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

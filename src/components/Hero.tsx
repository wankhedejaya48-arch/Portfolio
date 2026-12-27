export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="intro mono">
            <span className="bar" />
            {" B.Tech IT · Aspiring developer"}
          </div>
          <h1>
            {"Jaya"}
            <span>
              {"Wankhede"}
              <span className="period">{"."}</span>
            </span>
          </h1>
          <p className="hero-desc">
            {"Learning to code. Thinking creatively. "}
            <strong>{"Building solutions that make a difference."}</strong>
            {" I’m a second-year IT student at MITAOE, Pune."}
          </p>
          <div className="actions">
            <a className="btn primary" href="#/projects">
              {"Explore my work"}
            </a>
            <a className="btn" href="#/contact">
              {"Let’s connect"}
            </a>
          </div>
          <div className="hero-meta">
            <span className="hero-meta-line" />
            <span>{"Building my foundation in C++ and DSA"}</span>
          </div>
        </div>
      </div>
      <div className="hero-stage" id="stage">
        <div className="stage-label">
          <div className="stage-live">
            <i />
            {" LIVE 3D SCENE"}
          </div>
          <strong id="scene-title">{"Prism"}</strong>
          <span id="scene-caption">{"A core of creative energy."}</span>
        </div>
        <canvas
          id="sculpture"
          aria-label="Interactive 3D scene. Drag or use arrow keys to rotate, use plus and minus to zoom."
          tabIndex={0}
        />
        <div className="fallback" id="fallback" />
        <div className="fallback-note" id="fallback-note">
          {"3D unavailable on this device"}
        </div>
        <div
          className="stage-modes"
          role="group"
          aria-label="Choose 3D sculpture"
        >
          <button
            className="scene-mode active"
            data-scene="prism"
            aria-pressed="true"
          >
            {"Prism"}
          </button>
          <button
            className="scene-mode"
            data-scene="orbit"
            aria-pressed="false"
          >
            {"Orbit"}
          </button>
          <button
            className="scene-mode"
            data-scene="network"
            aria-pressed="false"
          >
            {"Network"}
          </button>
        </div>
        <div className="stage-help mono">
          {"Drag to rotate · choose a scene"}
        </div>
        <div className="stage-controls">
          <button className="control" id="material" aria-pressed="false">
            {"Wireframe"}
          </button>
          <button className="control" id="pause" aria-pressed="false">
            {"Pause"}
          </button>
          <button className="control" id="zoom-out" aria-label="Zoom out">
            {"−"}
          </button>
          <button className="control" id="zoom-in" aria-label="Zoom in">
            {"+"}
          </button>
          <button className="control" id="reset">
            {"Reset"}
          </button>
        </div>
      </div>
      <div className="hero-foot">
        <div className="wrap mono">
          <span>{"MITAOE · PUNE, INDIA"}</span>
          <button type="button" className="hero-scroll" id="hero-scroll">
            {"Scroll to discover "}
            <span aria-hidden="true">{"↓"}</span>
          </button>
          <span>{"2025 — 2029"}</span>
        </div>
      </div>
    </section>
  );
}

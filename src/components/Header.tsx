export function Header() {
  return (
    <header className="top">
      <div className="wrap nav">
        <a href="#/home" className="brand" aria-label="Jaya Wankhede home">
          {"JW"}
          <i>{"."}</i>
        </a>
        <nav id="nav" aria-label="Main navigation">
          <a href="#/home">{"Home"}</a>
          <a href="#/about">{"About"}</a>
          <a href="#/projects">{"Projects"}</a>
          <a href="#/skills">{"Skills"}</a>
          <a href="#/journey">{"Journey"}</a>
          <a href="#/credentials">{"Credentials"}</a>
          <a href="#/contact">{"Contact"}</a>
        </nav>
        <div className="nav-actions">
          <button
            className="quick-nav"
            id="quick-nav"
            aria-label="Open quick navigation"
          >
            {"Quick find "}
            <kbd>{"Ctrl K"}</kbd>
          </button>
          <button
            className="theme-toggle"
            id="theme-toggle"
            aria-label="Switch to light mode"
            aria-pressed="false"
          >
            <span className="eclipse-control" aria-hidden="true"><i className="eclipse-orb"/><i className="eclipse-ring"/></span>
            <span className="sr-only" id="theme-label">Light</span>
          </button>
          <button className="btn" data-dialog="resume">
            {"Resume"}
          </button>
        </div>
        <button
          className="menu"
          id="menu"
          aria-expanded="false"
          aria-controls="nav"
        >
          {"Menu"}
        </button>
      </div>
    </header>
  );
}

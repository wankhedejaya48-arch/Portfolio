export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a className="brand" href="#/home">
          {"JW"}
          <i>{"."}</i>
        </a>
        <span>{"Jaya Wankhede · Portfolio"}</span>
        <div className="footer-controls">
          <button
            className="motion-toggle"
            id="motion-toggle"
            aria-pressed="false"
          >
            {"Motion: on"}
          </button>
          <a href="#/home">{"Home"}</a>
        </div>
      </div>
    </footer>
  );
}

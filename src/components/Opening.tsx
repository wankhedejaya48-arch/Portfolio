export function Opening() {
  return (
    <div
      className="opening"
      id="opening"
      hidden
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening animation"
    >
      <canvas id="opening-canvas" aria-hidden="true" />
      <div className="opening-vignette" />
      <div className="opening-brand">
        <span>{"JAYA WANKHEDE"}</span>
        <small>{"PORTFOLIO"}</small>
      </div>
      <div className="opening-caption">
        <span id="opening-status">{"Opening portfolio"}</span>
        <div className="opening-track">
          <i id="opening-progress" />
        </div>
      </div>
      <button className="opening-skip" id="opening-skip">
        {"Skip intro"}
      </button>
    </div>
  );
}

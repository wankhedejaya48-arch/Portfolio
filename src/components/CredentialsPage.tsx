export function CredentialsPage() {
  return (
    <section hidden data-page="credentials" id="credentials" className="section credential-exhibit">
      <div className="wrap">
        <div className="page-crumb"><a href="#/home">Home</a><span>/</span><span>Credentials</span></div>
        <div className="section-head reveal"><div><div className="kicker">Certifications &amp; achievements</div><h2>Proof of <span>progress.</span></h2></div>
          <p>Explore the skills and milestones behind my learning journey. Select a card to reveal the original certificate.</p>
        </div>
        <div className="exhibit-meter reveal"><span><strong>16</strong> course certificates</span><span><strong>1</strong> virtual internship</span><span><strong>1</strong> competition recognition</span></div>
        <div className="credential-controls reveal">
          <div className="work-filters" role="group" aria-label="Filter credentials" id="credential-filters">
            {["All","Programming","AI","Data","Networking","Professional development","Experience","Achievement"].map(c=><button key={c} className={"filter "+(c==="All"?"active":"")} data-credential-filter={c} aria-pressed={c==="All"}>{c}</button>)}
          </div>
          <label className="cred-search-label" htmlFor="credential-search">Find a credential</label>
          <input id="credential-search" type="search" placeholder="Search course or issuer…"/>
        </div>
        <div className="credential-carousel reveal" id="credential-carousel">
          <div id="credential-stage" className="credential-stage" tabIndex={0} aria-label="3D credential carousel. Drag to browse or use left and right arrow keys.">
            <div className="exhibit-glow" aria-hidden="true"/><div id="credential-grid" className="credential-coverflow"/>
          </div>
          <div className="carousel-nav">
            <button className="round-control" id="credential-prev" aria-label="Previous credential">‹</button>
            <div className="carousel-position"><div id="credential-count" role="status"/><div className="carousel-track"><i id="credential-progress"/></div></div>
            <button className="round-control" id="credential-next" aria-label="Next credential">›</button>
          </div>
          <p className="carousel-hint">Drag or swipe to explore · Select a card to view its certificate</p>
        </div>
      </div>
    </section>
  );
}

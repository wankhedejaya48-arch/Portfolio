export function ContactPage() {
  return (
    <section
      hidden
      data-page="contact"
      id="contact"
      className="section contact"
    >
      <div className="wrap">
        <div className="page-crumb">
          <a href="#/home">{"Home"}</a>
          <span>{"/"}</span>
          <span>{"Contact"}</span>
        </div>
      </div>
      <div className="wrap contact-grid reveal">
        <div>
          <div className="kicker">{"Contact"}</div>
          <h2>
            {"Let’s build"}
            <br />
            <span>{"something."}</span>
          </h2>
          <p>
            {
              "Interested in learning together, collaborating on a project or discussing an opportunity? Let’s connect."
            }
          </p>
          <div className="contact-orb" aria-hidden="true"><i/><span>✦</span></div>
          <div className="contact-links">
            <a className="btn primary" href="mailto:wankhedejaya48@gmail.com">Email me</a>
            <a className="btn" href="https://github.com/wankhedejaya48-arch" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <button type="button" className="btn" id="copy-email">Copy email</button>
            <a className="btn" href="https://www.linkedin.com/in/jaya-wankhede-4a628b386/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
          <p className="copy-feedback" id="copy-feedback" role="status"/>
        </div>
        <form id="contact-form">
          <h3>{"Write a message"}</h3>
          <p>{"Open a draft in your email app to review and send."}</p>
          <label htmlFor="sender">{"Your name"}</label>
          <input id="sender" name="name" placeholder="Name" required />
          <label htmlFor="email">{"Your email"}</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            required
          />
          <label htmlFor="message">{"Message"}</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell me about your idea..."
            required
          />
          <button className="btn primary" type="submit">
            {"Open email draft"}
          </button>
          <div className="form-status" id="form-status" role="status" />
        </form>
      </div>
    </section>
  );
}

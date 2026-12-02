export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact"
      aria-labelledby="contact-title"
    >
      <div className="page-width contact__inner">
        <div className="contact__copy">
          <h2 id="contact-title">
            Let’s talk
            about what’s next.
          </h2>
          <p>
            Have a role, project, or idea in mind? I’d be glad to hear from you.
          </p>
        </div>
        <div className="contact__details">
          <a href="mailto:gosegosebaetse@gmail.com">
            <span>Email</span>
            <span>gosegosebaetse@gmail.com</span>
          </a>
          <a href="tel:+27631223386">
            <span>Phone</span>
            <span>+27 63 122 3386</span>
          </a>
          <a
            href="https://www.linkedin.com/in/gosegosebaetse"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <span>Connect with me</span>
          </a>
          <div className="contact__actions">
            <a
              className="button button--light"
              href="GosegoSebaetseCV_latest.pdf"
              download
            >
              Download CV
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M10 3v9m0 0 4-4m-4 4L6 8M4 14v3h12v-3" />
              </svg>
            </a>
            <a
              className="contact__github"
              href="https://github.com/g00dwill47ch0ppas"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M5 15 15 5M6 5h9v9" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

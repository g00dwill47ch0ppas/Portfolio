"use client";

import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="page-width about__inner">
        <Reveal>
          <h2 className="section-title" id="about-title">
            Curious by nature.
            <br />
            Practical by design.
          </h2>
        </Reveal>
        <div className="about__grid">
          <Reveal className="about__copy" delay={0.06}>
            <p>
              I am a software developer from Mahikeng with a background in
              Computer Science and Information Technology. My Honours year is
              complete, and I bring a curious, hands-on approach to building
              useful applications.
            </p>
            <p>
              I enjoy working across programming, databases, and engineering
              design—learning what a problem needs, then shaping that into
              something people can use.
            </p>
          </Reveal>
          <Reveal variant="fade" delay={0.12}>
            <dl className="about__facts">
              <div>
                <dt>Based in</dt>
                <dd>Mahikeng, South Africa</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>English, Setswana</dd>
              </div>
              <div>
                <dt>Background</dt>
                <dd>Computer Science &amp; IT</dd>
              </div>
              <div>
                <dt>Current focus</dt>
                <dd>Software development</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

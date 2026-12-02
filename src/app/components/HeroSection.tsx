"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-width hero__inner">
        <Reveal className="hero__copy">
          <h1 id="hero-title">
            <span>Gosego</span>
            <span>Sebaetse</span>
          </h1>
          <p className="hero__statement">
            Building useful software, one thoughtful detail at a time.
          </p>
          <p className="hero__description">
            I recently completed my Honours year in Computer Science and IT at
            North-West University. I enjoy turning thoughtful ideas into useful
            software.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">
              Explore pinned projects
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </a>
            <a className="button button--outline" href="#contact">
              Get in touch
            </a>
          </div>
        </Reveal>

        <motion.figure
          className="hero__portrait"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
        >
          <img
            src="portrait.jpeg"
            alt="Portrait of Gosego Sebaetse"
            width={768}
            height={768}
            fetchPriority="high"
          />
          <figcaption>Mahikeng, South Africa</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

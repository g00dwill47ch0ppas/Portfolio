"use client";

import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";
import Lanyard from "./Lanyard";

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [lanyardReady, setLanyardReady] = useState(false);
  const handleLanyardReady = useCallback(() => setLanyardReady(true), []);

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

        <figure className="hero__portrait">
          <img
            className={`hero__portrait-fallback${lanyardReady ? " is-hidden" : ""}`}
            src="/Portfolio/portrait.jpeg"
            alt="Portrait of Gosego Sebaetse"
            width={768}
            height={768}
            fetchPriority="high"
          />
          <Lanyard
            className="hero__lanyard"
            frontImage="/Portfolio/portrait.jpeg"
            imageFit="contain"
            cardColor="#1d3a59"
            orientation="portrait"
            finish="glossy"
            strapColor="#f8d9e5"
            anchor="right"
            size={0.78}
            strapLength={0.45}
            gravity={0.85}
            damping={0.62}
            elasticity={0.4}
            breeze={0}
            interactive={!reduceMotion}
            intro={!reduceMotion}
            onReady={handleLanyardReady}
          />
          <figcaption>Mahikeng, South Africa</figcaption>
        </figure>
      </div>
    </section>
  );
}

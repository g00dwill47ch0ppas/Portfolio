"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type ProjectArtworkVariant = "cipher" | "dara" | "scraper" | "monitor";

const projects = [
  {
    title: "Computer Security & Cryptography Project",
    category: "Security · Cryptography",
    description:
      "A coursework project exploring computer security and cryptographic concepts.",
    href: "https://github.com/g00dwill47ch0ppas/Computer-Security-Cryptography-Project",
    artwork: "cipher",
  },
  {
    title: "Dara Game Intelligent Agent",
    category: "Artificial intelligence · Games",
    description:
      "An intelligent agent built to make strategic decisions in the game of Dara.",
    href: "https://github.com/g00dwill47ch0ppas/Artificial-Intelligence-Mini-Project---Dara",
    artwork: "dara",
  },
  {
    title: "Johnos Skate Shop Web Scraper",
    category: "Web scraping",
    description:
      "A scraper for collecting product listings from the Johnos Skate Shop website.",
    href: "https://github.com/g00dwill47ch0ppas/Johnos-Skate-Shop-Webscrapper",
    artwork: "scraper",
  },
  {
    title: "Academic Performance Monitor",
    category: "Academic software",
    description:
      "A project focused on tracking and understanding academic performance.",
    href: "https://github.com/g00dwill47ch0ppas/Academic-Performance-Monitor",
    artwork: "monitor",
  },
] satisfies Array<{
  title: string;
  category: string;
  description: string;
  href: string;
  artwork: ProjectArtworkVariant;
}>;

function ProjectArtwork({ variant }: { variant: ProjectArtworkVariant }) {
  const illustrations = {
    cipher: (
      <>
        <path className="project-art__grid" d="M30 70h580M30 120h580M30 170h580M30 220h580M90 35v230M150 35v230M210 35v230M270 35v230M330 35v230M390 35v230M450 35v230M510 35v230M570 35v230" />
        <rect className="project-art__surface" x="58" y="58" width="200" height="184" rx="12" />
        <path className="project-art__line" d="M84 94h72m-72 26h116m-116 26h88m-88 26h104m-104 26h60" />
        <circle className="project-art__surface" cx="426" cy="150" r="87" />
        <circle className="project-art__accent-outline" cx="426" cy="150" r="62" />
        <path className="project-art__accent-fill" d="M426 103a29 29 0 0 0-29 29v13h-10v42h78v-42h-10v-13a29 29 0 0 0-29-29Zm-17 42v-13a17 17 0 1 1 34 0v13h-34Zm17 12a8 8 0 0 1 4 15v7h-8v-7a8 8 0 0 1 4-15Z" />
      </>
    ),
    dara: (
      <>
        <rect className="project-art__surface" x="48" y="38" width="292" height="224" rx="14" />
        <path className="project-art__grid" d="M106 48v204M164 48v204M222 48v204M280 48v204M58 82h272M58 126h272M58 170h272M58 214h272" />
        <circle className="project-art__accent-fill" cx="106" cy="82" r="13" />
        <circle className="project-art__ink-fill" cx="222" cy="126" r="13" />
        <circle className="project-art__accent-fill" cx="280" cy="170" r="13" />
        <circle className="project-art__ink-fill" cx="164" cy="214" r="13" />
        <rect className="project-art__surface" x="384" y="68" width="204" height="164" rx="14" />
        <path className="project-art__line" d="M414 104h144m-144 34h94m-94 34h122" />
        <circle className="project-art__accent-fill" cx="544" cy="176" r="9" />
      </>
    ),
    scraper: (
      <>
        <rect className="project-art__surface" x="42" y="48" width="344" height="204" rx="14" />
        <path className="project-art__grid" d="M42 84h344" />
        <circle className="project-art__accent-fill" cx="68" cy="66" r="5" />
        <circle className="project-art__ink-fill" cx="86" cy="66" r="5" />
        <circle className="project-art__ink-fill" cx="104" cy="66" r="5" />
        <rect className="project-art__soft" x="66" y="108" width="88" height="116" rx="8" />
        <rect className="project-art__soft" x="170" y="108" width="88" height="116" rx="8" />
        <rect className="project-art__soft" x="274" y="108" width="88" height="116" rx="8" />
        <path className="project-art__line" d="M76 190h66m-66 16h48m-48-78h34m70 62h66m-66 16h48m-48-78h34m70 62h66m-66 16h48m-48-78h34" />
        <path className="project-art__accent-line" d="M402 150h48m-15-15 15 15-15 15" />
        <rect className="project-art__surface" x="466" y="78" width="132" height="144" rx="12" />
        <path className="project-art__accent-line" d="M488 112h88m-88 28h68m-68 28h80m-80 28h50" />
      </>
    ),
    monitor: (
      <>
        <rect className="project-art__surface" x="44" y="44" width="552" height="212" rx="14" />
        <path className="project-art__grid" d="M44 88h552" />
        <circle className="project-art__accent-fill" cx="72" cy="66" r="6" />
        <path className="project-art__line" d="M96 66h110" />
        <rect className="project-art__soft" x="70" y="112" width="214" height="116" rx="10" />
        <path className="project-art__line" d="M92 142h126m-126 28h156m-156 28h98" />
        <rect className="project-art__soft" x="308" y="112" width="260" height="116" rx="10" />
        <path className="project-art__grid" d="M334 198h208M334 174h208M334 150h208" />
        <path className="project-art__accent-line" d="M344 190h34v-25h36v14h38v-40h36v25h38" />
        <circle className="project-art__accent-fill" cx="526" cy="164" r="6" />
      </>
    ),
  } satisfies Record<ProjectArtworkVariant, ReactNode>;

  return (
    <svg
      className={`project-art project-art--${variant}`}
      viewBox="0 0 640 300"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="project-art__background" width="640" height="300" />
      {illustrations[variant]}
    </svg>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-title"
    >
      <div className="page-width">
        <Reveal className="section-heading">
          <h2 className="section-title" id="projects-title">
            Projects with a purpose.
          </h2>
          <p className="section-intro">
            A selection of work shaped by coursework, curiosity, and practical
            problem-solving.
          </p>
        </Reveal>
        <div className="projects__grid">
          {projects.map((project, index) => (
            <Reveal
              className="project-card"
              key={project.title}
              delay={index * 0.06}
            >
              <a
                className="project-card__link"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
              >
                <Reveal
                  className="project-card__art"
                  delay={index * 0.05}
                  variant="wipe"
                >
                  <ProjectArtwork variant={project.artwork} />
                </Reveal>
                <span className="project-card__content">
                  <span className="project-card__category">{project.category}</span>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__description">{project.description}</p>
                  <span className="project-card__action">
                    View on GitHub
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                      <path d="M5 15 15 5M6 5h9v9" />
                    </svg>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="projects__more" variant="fade">
          <a
            className="text-link"
            href="https://github.com/g00dwill47ch0ppas"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore all projects on GitHub
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

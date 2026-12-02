"use client";

import { Reveal } from "./Reveal";

const projects = [
  {
    title: "Computer Security & Cryptography Project",
    category: "Security · Cryptography",
    description:
      "A coursework project exploring computer security and cryptographic concepts.",
    href: "https://github.com/g00dwill47ch0ppas/Computer-Security-Cryptography-Project",
  },
  {
    title: "Dara Game Intelligent Agent",
    category: "Artificial intelligence · Games",
    description:
      "An intelligent agent built to make strategic decisions in the game of Dara.",
    href: "https://github.com/g00dwill47ch0ppas/Artificial-Intelligence-Mini-Project---Dara",
  },
  {
    title: "Johnos Skate Shop Web Scraper",
    category: "Web scraping",
    description:
      "A scraper for collecting product listings from the Johnos Skate Shop website.",
    href: "https://github.com/g00dwill47ch0ppas/Johnos-Skate-Shop-Webscrapper",
  },
  {
    title: "Academic Performance Monitor",
    category: "Academic software",
    description:
      "A project focused on tracking and understanding academic performance.",
    href: "https://github.com/g00dwill47ch0ppas/Academic-Performance-Monitor",
  },
];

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
                <span className="project-card__category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-card__action">
                  View on GitHub
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                    <path d="M5 15 15 5M6 5h9v9" />
                  </svg>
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

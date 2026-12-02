"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

type GitHubRepository = {
  id: string;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
};

function isGitHubRepository(value: unknown): value is GitHubRepository {
  if (typeof value !== "object" || value === null) return false;

  const repository = value as Record<string, unknown>;

  return (
    typeof repository.id === "string" &&
    typeof repository.name === "string" &&
    typeof repository.full_name === "string" &&
    typeof repository.html_url === "string" &&
    repository.html_url.startsWith("https://github.com/") &&
    (typeof repository.description === "string" || repository.description === null) &&
    (typeof repository.language === "string" || repository.language === null) &&
    typeof repository.stargazers_count === "number" &&
    typeof repository.fork === "boolean" &&
    typeof repository.archived === "boolean"
  );
}

function formatStarCount(count: number) {
  const formattedCount = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);

  return `${formattedCount} ${count === 1 ? "star" : "stars"}`;
}

async function fetchPinnedRepositories(signal: AbortSignal) {
  const response = await fetch(
    new URL("pinned-repositories.json", window.location.href),
    { cache: "no-store", signal },
  );

  if (!response.ok) {
    throw new Error(
      `The pinned project list could not be loaded (${response.status}). Please try again.`,
    );
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload) || !payload.every(isGitHubRepository)) {
    throw new Error("The pinned project list is invalid. Please try again.");
  }

  return payload;
}

function ProjectArtwork({ language }: { language: string | null }) {
  return (
    <svg
      className="project-art"
      data-language={language ?? "Other"}
      viewBox="0 0 640 300"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="project-art__background" width="640" height="300" />
      <path
        className="project-art__grid"
        d="M32 54h576M32 108h576M32 162h576M32 216h576M96 30v240M160 30v240M224 30v240M288 30v240M352 30v240M416 30v240M480 30v240M544 30v240"
      />
      <rect
        className="project-art__surface"
        x="54"
        y="48"
        width="360"
        height="204"
        rx="14"
      />
      <circle className="project-art__accent-fill" cx="82" cy="76" r="6" />
      <circle className="project-art__ink-fill" cx="102" cy="76" r="6" />
      <circle className="project-art__ink-fill" cx="122" cy="76" r="6" />
      <path className="project-art__line" d="M78 116h126m-126 30h196m-196 30h154m-154 30h212" />
      <rect
        className="project-art__soft"
        x="438"
        y="66"
        width="148"
        height="168"
        rx="14"
      />
      <path
        className="project-art__accent-line"
        d="M464 108h96m-96 30h70m-70 30h88m-88 30h56"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m10 2.8 2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.5 5-.7L10 2.8Z" />
    </svg>
  );
}

export function ProjectsSection() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);

  const loadPinnedRepositories = useCallback(async () => {
    request.current?.abort();

    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError(null);

    try {
      const nextRepositories = await fetchPinnedRepositories(controller.signal);
      if (!controller.signal.aborted) {
        setRepositories(nextRepositories);
      }
    } catch (reason) {
      if (!controller.signal.aborted) {
        setError(
          reason instanceof Error
            ? reason.message
            : "Could not load pinned projects. Please try again.",
        );
      }
    } finally {
      if (request.current === controller) {
        request.current = null;
        if (!controller.signal.aborted) setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadPinnedRepositories();
    return () => request.current?.abort();
  }, [loadPinnedRepositories]);

  return (
    <section
      id="projects"
      className="section projects"
      aria-labelledby="projects-title"
    >
      <div className="page-width">
        <Reveal className="section-heading">
          <h2 className="section-title" id="projects-title">
            Projects I’ve pinned.
          </h2>
          <p className="section-intro">
            Public repositories pinned on my GitHub profile. New pins sync
            during the daily portfolio build.
          </p>
        </Reveal>

        <div className="projects__toolbar">
          <p className="projects__status" aria-live="polite">
            {loading
              ? "Loading pinned projects…"
              : error && repositories.length === 0
                ? "Projects are temporarily unavailable."
                : `${repositories.length} public pinned ${
                    repositories.length === 1 ? "project" : "projects"
                  }`}
          </p>
          {error && (
            <button
              className="button button--small button--outline projects__retry"
              type="button"
              onClick={() => void loadPinnedRepositories()}
              disabled={loading}
            >
              {loading ? "Loading" : "Retry"}
            </button>
          )}
        </div>

        {error && (
          <p className="projects__error" role="alert">
            {repositories.length > 0
              ? `${error} Showing the last loaded list.`
              : error}
          </p>
        )}

        {loading && repositories.length === 0 ? (
          <div
            className="projects__grid projects__grid--loading"
            aria-label="Loading pinned projects"
          >
            {[0, 1].map((item) => (
              <div className="project-card project-card--skeleton" key={item} />
            ))}
          </div>
        ) : repositories.length > 0 ? (
          <div className="projects__grid" aria-busy={loading}>
            {repositories.map((repository, index) => (
              <Reveal
                className="project-card"
                key={repository.id}
                delay={Math.min(index, 3) * 0.04}
              >
                <a
                  className="project-card__link"
                  href={repository.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${repository.full_name} on GitHub`}
                >
                  <div className="project-card__art">
                    <ProjectArtwork language={repository.language} />
                  </div>
                  <span className="project-card__content">
                    <span className="project-card__category">
                      {repository.full_name}
                    </span>
                    <span className="project-card__title">{repository.name}</span>
                    <span className="project-card__description">
                      {repository.description ?? "No description provided."}
                    </span>
                    <span className="project-card__meta">
                      <span>
                        {repository.language ?? "Language not specified"}
                        {repository.archived && " · Archived"}
                        {repository.fork && " · Fork"}
                      </span>
                      <span className="project-card__stars">
                        <StarIcon />
                        {formatStarCount(repository.stargazers_count)}
                      </span>
                    </span>
                    <span className="project-card__action">
                      View repository
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                        <path d="M5 15 15 5M6 5h9v9" />
                      </svg>
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        ) : error ? null : (
          <div className="projects__empty">
            <p>
              No public projects are pinned yet. Pin a repository on GitHub and
              it will appear here after the next portfolio sync.
            </p>
            <a
              className="text-link"
              href="https://github.com/g00dwill47ch0ppas"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open my GitHub profile
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M5 15 15 5M6 5h9v9" />
              </svg>
            </a>
          </div>
        )}

        {!loading && repositories.length > 0 && (
          <Reveal className="projects__more" variant="fade">
            <a
              className="text-link"
              href="https://github.com/g00dwill47ch0ppas"
              target="_blank"
              rel="noopener noreferrer"
            >
              View pinned projects on GitHub
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}

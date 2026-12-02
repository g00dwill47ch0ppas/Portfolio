import { writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const username = "g00dwill47ch0ppas";
const outputPath = fileURLToPath(
  new URL("../public/pinned-repositories.json", import.meta.url),
);
const query = `
  query PinnedRepositories($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            id
            name
            nameWithOwner
            url
            description
            isPrivate
            isFork
            isArchived
            stargazerCount
            primaryLanguage {
              name
            }
            owner {
              login
            }
          }
        }
      }
    }
  }
`;

function isRepository(value) {
  if (typeof value !== "object" || value === null) return false;

  const repository = value;
  const language = repository.primaryLanguage;
  let url;

  try {
    url = new URL(repository.url);
  } catch {
    return false;
  }

  return (
    typeof repository.id === "string" &&
    typeof repository.name === "string" &&
    typeof repository.nameWithOwner === "string" &&
    url.protocol === "https:" &&
    url.hostname === "github.com" &&
    url.pathname.toLowerCase() === `/${repository.nameWithOwner}`.toLowerCase() &&
    (typeof repository.description === "string" ||
      repository.description === null) &&
    typeof repository.isPrivate === "boolean" &&
    typeof repository.isFork === "boolean" &&
    typeof repository.isArchived === "boolean" &&
    Number.isInteger(repository.stargazerCount) &&
    repository.stargazerCount >= 0 &&
    (language === null ||
      (typeof language === "object" && typeof language.name === "string")) &&
    typeof repository.owner === "object" &&
    repository.owner !== null &&
    typeof repository.owner.login === "string"
  );
}

export function normalizePinnedRepositories(payload) {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("GitHub returned an invalid response.");
  }

  const response = payload;
  if (Array.isArray(response.errors) && response.errors.length > 0) {
    throw new Error("GitHub could not return the pinned repositories.");
  }

  const nodes = response.data?.user?.pinnedItems?.nodes;
  if (!Array.isArray(nodes) || !nodes.every(isRepository)) {
    throw new Error("GitHub returned an unexpected pinned repository list.");
  }

  return nodes
    .filter(
      (repository) =>
        !repository.isPrivate &&
        repository.owner.login.toLowerCase() === username.toLowerCase() &&
        repository.nameWithOwner.toLowerCase() ===
          `${username}/${repository.name}`.toLowerCase(),
    )
    .map((repository) => ({
      id: repository.id,
      name: repository.name,
      full_name: repository.nameWithOwner,
      html_url: repository.url,
      description: repository.description,
      language: repository.primaryLanguage?.name ?? null,
      stargazers_count: repository.stargazerCount,
      fork: repository.isFork,
      archived: repository.isArchived,
    }));
}

export async function fetchPinnedRepositories(token) {
  if (!token) {
    throw new Error("GITHUB_TOKEN is required to fetch profile pins.");
  }

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL request failed (${response.status}).`);
  }

  return normalizePinnedRepositories(await response.json());
}

async function main() {
  const repositories = await fetchPinnedRepositories(process.env.GITHUB_TOKEN);
  await writeFile(outputPath, `${JSON.stringify(repositories, null, 2)}\n`);
  console.log(`Wrote ${repositories.length} public pinned repositories.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}

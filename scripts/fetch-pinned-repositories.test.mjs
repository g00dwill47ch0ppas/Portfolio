import assert from "node:assert/strict";
import test from "node:test";
import {
  fetchPinnedRepositories,
  normalizePinnedRepositories,
} from "./fetch-pinned-repositories.mjs";

function repository(overrides = {}) {
  return {
    id: "R_123",
    name: "portfolio",
    nameWithOwner: "g00dwill47ch0ppas/portfolio",
    url: "https://github.com/g00dwill47ch0ppas/portfolio",
    description: "My portfolio",
    isPrivate: false,
    isFork: false,
    isArchived: false,
    stargazerCount: 12,
    primaryLanguage: { name: "TypeScript" },
    owner: { login: "g00dwill47ch0ppas" },
    ...overrides,
  };
}

function response(nodes) {
  return {
    data: {
      user: {
        pinnedItems: { nodes },
      },
    },
  };
}

test("normalizes the public pinned repositories owned by the profile", () => {
  assert.deepEqual(normalizePinnedRepositories(response([repository()])), [
    {
      id: "R_123",
      name: "portfolio",
      full_name: "g00dwill47ch0ppas/portfolio",
      html_url: "https://github.com/g00dwill47ch0ppas/portfolio",
      description: "My portfolio",
      language: "TypeScript",
      stargazers_count: 12,
      fork: false,
      archived: false,
    },
  ]);
});

test("excludes private and other-owner repositories", () => {
  assert.deepEqual(
    normalizePinnedRepositories(
      response([
        repository({ isPrivate: true }),
        repository({
          name: "project",
          nameWithOwner: "another-user/project",
          url: "https://github.com/another-user/project",
          owner: { login: "another-user" },
        }),
      ]),
    ),
    [],
  );
});

test("rejects malformed repository data instead of publishing it", () => {
  assert.throws(
    () =>
      normalizePinnedRepositories(
        response([repository({ url: "https://example.com/repo" })]),
      ),
    /unexpected pinned repository list/,
  );
});

test("rejects repository links that do not match the repository name", () => {
  assert.throws(
    () =>
      normalizePinnedRepositories(
        response([
          repository({
            url: "https://github.com/another-user/portfolio",
          }),
        ]),
      ),
    /unexpected pinned repository list/,
  );
});

test("rejects GraphQL errors", () => {
  assert.throws(
    () =>
      normalizePinnedRepositories({
        errors: [{ message: "Unauthorized" }],
        data: response([]).data,
      }),
    /could not return the pinned repositories/,
  );
});

test("queries GitHub for pinned repositories using the build token", async (t) => {
  const originalFetch = globalThis.fetch;
  let request;

  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return {
      ok: true,
      json: async () => response([repository()]),
    };
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const repositories = await fetchPinnedRepositories("test-token");
  const body = JSON.parse(request.options.body);

  assert.equal(request.url, "https://api.github.com/graphql");
  assert.equal(request.options.method, "POST");
  assert.equal(request.options.headers.Authorization, "Bearer test-token");
  assert.equal(body.variables.login, "g00dwill47ch0ppas");
  assert.match(body.query, /pinnedItems\(first: 6, types: \[REPOSITORY\]\)/);
  assert.equal(repositories.length, 1);
});
